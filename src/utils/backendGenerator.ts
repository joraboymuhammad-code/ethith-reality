import JSZip from 'jszip';
import { DataCollection, FieldType, SiteProject } from '../types/studio';

function mapSqlType(type: FieldType, engine: 'postgresql' | 'sqlite'): string {
  if (engine === 'sqlite') {
    switch (type) {
      case 'uuid':
      case 'text':
      case 'timestamp':
      case 'jsonb':
      case 'relation':
        return 'TEXT';
      case 'integer':
      case 'boolean':
        return 'INTEGER';
    }
  }
  switch (type) {
    case 'uuid':
      return 'UUID DEFAULT gen_random_uuid()';
    case 'text':
      return 'TEXT';
    case 'integer':
      return 'INTEGER';
    case 'boolean':
      return 'BOOLEAN DEFAULT FALSE';
    case 'timestamp':
      return 'TIMESTAMPTZ DEFAULT NOW()';
    case 'jsonb':
      return "JSONB DEFAULT '{}'::jsonb";
    case 'relation':
      return 'UUID';
  }
}

export function generateSqlSchema(project: SiteProject): string {
  const header = `-- ETHITH Reality // Directus-Grade Transparent SQL Schema\n-- Tenant ID: ${project.tenantId}\n-- Engine: ${project.dbEngine.toUpperCase()}\n\n`;
  const tables = project.collections.map((col: DataCollection) => {
    const cols: string[] = [];
    if (col.tenantScoped) {
      cols.push(
        `  tenant_id ${project.dbEngine === 'postgresql' ? 'VARCHAR(64)' : 'TEXT'} NOT NULL DEFAULT '${project.tenantId}'`
      );
    }
    col.fields.forEach((f, idx) => {
      const sqlType = mapSqlType(f.type, project.dbEngine);
      const pk = idx === 0 && f.name === 'id' ? ' PRIMARY KEY' : '';
      const req = f.required && !pk ? ' NOT NULL' : '';
      const uniq = f.unique && !pk ? ' UNIQUE' : '';
      cols.push(`  ${f.name} ${sqlType}${pk}${req}${uniq}`);
    });
    cols.push(
      `  created_at ${project.dbEngine === 'postgresql' ? 'TIMESTAMPTZ DEFAULT NOW()' : 'TEXT DEFAULT CURRENT_TIMESTAMP'}`
    );
    return `CREATE TABLE IF NOT EXISTS "${col.name}" (\n${cols.join(',\n')}\n);`;
  });

  return header + tables.join('\n\n') + '\n';
}

export function generateGraphqlSchema(project: SiteProject): string {
  const mapGql = (type: FieldType) => {
    switch (type) {
      case 'uuid':
      case 'relation':
        return 'ID';
      case 'integer':
        return 'Int';
      case 'boolean':
        return 'Boolean';
      case 'jsonb':
        return 'JSON';
      default:
        return 'String';
    }
  };

  const types = project.collections
    .map((col) => {
      const typeName = col.name.charAt(0).toUpperCase() + col.name.slice(1);
      const fields = col.fields
        .map((f) => `  ${f.name}: ${mapGql(f.type)}${f.required ? '!' : ''}`)
        .join('\n');
      return `type ${typeName} {\n  tenantId: String!\n${fields}\n}`;
    })
    .join('\n\n');

  const queries = project.collections
    .map((col) => {
      const typeName = col.name.charAt(0).toUpperCase() + col.name.slice(1);
      return `  ${col.name}(tenantId: String!, limit: Int = 25): [${typeName}!]!`;
    })
    .join('\n');

  return `scalar JSON\n\n${types}\n\ntype Query {\n${queries}\n}\n`;
}

export function generateBackendServerTs(project: SiteProject): string {
  const routes = project.collections
    .map(
      (col) => `app.get('/api/v1/${col.name}', requireRole(['super_admin', 'teacher', 'student', 'client']), async (req, res) => {
  // Tenant-isolated transparent query for "${col.name}"
  res.json({ tenantId: '${project.tenantId}', collection: '${col.name}', data: [] });
});`
    )
    .join('\n\n');

  return `// ETHITH Reality — Production Backend Blueprint (Render / Railway / Uzcloud)
// Generated for Tenant: ${project.tenantId}
import express from 'express';

const app = express();
app.use(express.json());

const RBAC_MATRIX = ${JSON.stringify(project.rbac, null, 2)};

function requireRole(allowed: string[]) {
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const role = (req.headers['x-ethith-role'] as string) || 'client';
    if (!allowed.includes(role)) return res.status(403).json({ error: 'Forbidden for role: ' + role });
    next();
  };
}

// --- Transparent REST API Endpoints ---
${routes}

// --- Eskiz.uz SMS Gateway Webhook ---
app.post('/webhooks/eskiz-sms', async (req, res) => {
  const { phone, message } = req.body;
  // Call https://notify.eskiz.uz/api/message/sms/send with process.env.ESKIZ_TOKEN
  res.json({ ok: true, provider: 'eskiz.uz', phone, queued: Boolean(message) });
});

// --- 24/7 Telegram Bot Webhook ---
app.post('/webhooks/telegram', async (req, res) => {
  const { text, chatId } = req.body;
  // Forward to https://api.telegram.org/bot\${process.env.TELEGRAM_BOT_TOKEN}/sendMessage
  res.json({ ok: true, provider: 'telegram', chatId, text });
});

// --- Click / Payme / Stripe Payment Callbacks ---
app.post('/webhooks/payments/:provider', async (req, res) => {
  res.json({ ok: true, provider: req.params.provider, tenantId: '${project.tenantId}' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('ETHITH Reality Engine API running on :' + PORT));
`;
}

export async function downloadBackendBlueprintZip(project: SiteProject): Promise<void> {
  const zip = new JSZip();
  zip.file('schema.sql', generateSqlSchema(project));
  zip.file('schema.graphql', generateGraphqlSchema(project));
  zip.file('src/server.ts', generateBackendServerTs(project));
  zip.file('rbac.json', JSON.stringify(project.rbac, null, 2));
  zip.file('webhooks.json', JSON.stringify(project.integrations, null, 2));
  zip.file(
    'package.json',
    JSON.stringify(
      {
        name: `${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-backend`,
        version: '1.0.0',
        type: 'module',
        scripts: { dev: 'tsx watch src/server.ts', start: 'node dist/server.js' },
        dependencies: { express: '^5.0.0' },
        devDependencies: { tsx: '^4.19.0', typescript: '^5.8.0', '@types/express': '^5.0.0' },
      },
      null,
      2
    )
  );
  zip.file(
    '.env.example',
    `PORT=4000\nDATABASE_URL=postgres://user:pass@host:5432/ethith\nTENANT_ID=${project.tenantId}\nESKIZ_TOKEN=\nTELEGRAM_BOT_TOKEN=\nCLICK_SECRET_KEY=\nPAYME_MERCHANT_KEY=\n`
  );

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ethith-backend-${project.tenantId}.zip`;
  a.click();
  URL.revokeObjectURL(url);
}
