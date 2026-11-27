import React, { useState } from 'react';
import { Database, Plus, Trash2, Table2, Code2, Download, KeyRound, Check } from 'lucide-react';
import { DataCollection, FieldType, Locale, SiteProject } from '../types/studio';
import {
  downloadBackendBlueprintZip,
  generateGraphqlSchema,
  generateSqlSchema,
} from '../utils/backendGenerator';

interface DataEngineWorkspaceProps {
  locale: Locale;
  project: SiteProject;
  onChangeProject: (patch: Partial<SiteProject>) => void;
}

export const DataEngineWorkspace: React.FC<DataEngineWorkspaceProps> = ({
  locale,
  project,
  onChangeProject,
}) => {
  const [activeColId, setActiveColId] = useState(project.collections[0]?.id ?? '');
  const [subTab, setSubTab] = useState<'rows' | 'schema' | 'sql' | 'api'>('rows');
  const [newColName, setNewColName] = useState('');
  const [newFieldName, setNewFieldName] = useState('');
  const [newFieldType, setNewFieldType] = useState<FieldType>('text');
  const [copiedSql, setCopiedSql] = useState(false);

  const activeCol =
    project.collections.find((c) => c.id === activeColId) ?? project.collections[0];

  const updateCollection = (colId: string, updater: (col: DataCollection) => DataCollection) => {
    onChangeProject({
      collections: project.collections.map((c) => (c.id === colId ? updater(c) : c)),
    });
  };

  const addCollection = () => {
    const clean = newColName.trim().toLowerCase().replace(/[^a-z0-9_]/g, '_');
    if (!clean) return;
    const id = `col_${Date.now().toString(36)}`;
    const next: DataCollection = {
      id,
      name: clean,
      label: clean.charAt(0).toUpperCase() + clean.slice(1),
      tenantScoped: true,
      fields: [
        { id: `f_${Date.now()}`, name: 'id', type: 'uuid', required: true, unique: true },
        { id: `f_${Date.now() + 1}`, name: 'name', type: 'text', required: true, unique: false },
      ],
      rows: [{ id: `${clean}_01`, name: 'Sample entry' }],
    };
    onChangeProject({ collections: [...project.collections, next] });
    setActiveColId(id);
    setNewColName('');
  };

  const addField = () => {
    if (!activeCol) return;
    const clean = newFieldName.trim().toLowerCase().replace(/[^a-z0-9_]/g, '_');
    if (!clean) return;
    updateCollection(activeCol.id, (col) => ({
      ...col,
      fields: [
        ...col.fields,
        { id: `f_${Date.now().toString(36)}`, name: clean, type: newFieldType, required: false, unique: false },
      ],
    }));
    setNewFieldName('');
  };

  const addRow = () => {
    if (!activeCol) return;
    const row: Record<string, string | number | boolean> = {};
    activeCol.fields.forEach((f, idx) => {
      if (idx === 0) row[f.name] = `${activeCol.name.slice(0, 3)}_${Math.floor(100 + Math.random() * 900)}`;
      else if (f.type === 'integer') row[f.name] = 0;
      else if (f.type === 'boolean') row[f.name] = true;
      else row[f.name] = '';
    });
    updateCollection(activeCol.id, (col) => ({ ...col, rows: [...col.rows, row] }));
  };

  const sqlCode = generateSqlSchema(project);
  const gqlCode = generateGraphqlSchema(project);

  return (
    <div className="flex-1 flex min-h-0 bg-[#07090D]">
      {/* Left Collections Sidebar */}
      <aside className="w-[260px] bg-[#0B0E14] border-r border-[#212836] flex flex-col shrink-0">
        <div className="p-3 border-b border-[#212836] space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#EDF1F7]">Directus SQL Engine</span>
            <span className="text-[10px] font-mono text-[#22C55E]">TRANSPARENT</span>
          </div>
          <div className="grid grid-cols-2 gap-1">
            {(['postgresql', 'sqlite'] as const).map((eng) => (
              <button
                key={eng}
                type="button"
                onClick={() => onChangeProject({ dbEngine: eng })}
                className={`py-1 text-[10px] font-mono uppercase rounded border cursor-pointer ${
                  project.dbEngine === eng
                    ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-[#00E5FF]'
                    : 'bg-[#10141C] border-[#212836] text-[#9AA5B8]'
                }`}
              >
                {eng}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#9AA5B8] bg-[#10141C] border border-[#212836] px-2 py-1 rounded">
            <KeyRound className="w-3 h-3 text-[#00E5FF] shrink-0" />
            <span className="truncate">{project.tenantId}</span>
          </div>
        </div>

        {/* Collection List */}
        <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-[#647087] px-1 pb-1">
            {locale === 'uz' ? 'Jadvallar (Collections)' : 'SQL Collections'}
          </div>
          {project.collections.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => setActiveColId(col.id)}
              className={`w-full flex items-center justify-between px-2.5 py-2 rounded text-xs cursor-pointer border ${
                activeCol?.id === col.id
                  ? 'bg-[#151B26] border-[#00E5FF]/60 text-[#EDF1F7]'
                  : 'border-transparent text-[#9AA5B8] hover:bg-[#10141C]'
              }`}
            >
              <span className="flex items-center gap-2 truncate">
                <Database className="w-3.5 h-3.5 text-[#00E5FF] shrink-0" />
                <span className="font-mono">{col.name}</span>
              </span>
              <span className="text-[10px] font-mono text-[#647087] tabular-nums">
                {col.rows.length}
              </span>
            </button>
          ))}
        </div>

        {/* New Collection Input */}
        <div className="p-2.5 border-t border-[#212836] space-y-2">
          <div className="flex gap-1.5">
            <input
              value={newColName}
              onChange={(e) => setNewColName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addCollection()}
              placeholder={locale === 'uz' ? 'yangi_jadval' : 'new_table'}
              className="flex-1 min-w-0 px-2 py-1.5 text-xs font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
            />
            <button
              type="button"
              onClick={addCollection}
              className="studio-btn px-2.5 bg-[#00E5FF] text-[#07090D] rounded font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => downloadBackendBlueprintZip(project)}
            className="studio-btn w-full py-1.5 text-[11px] font-medium bg-[#151B26] hover:bg-[#1B2230] border border-[#2E384B] text-[#EDF1F7] rounded flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span>{locale === 'uz' ? 'Node.js Backend ZIP' : 'Export Backend ZIP'}</span>
          </button>
        </div>
      </aside>

      {/* Main Data & Schema Panel */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="h-10 bg-[#0B0E14] border-b border-[#212836] px-4 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-1">
            {(
              [
                { id: 'rows', label: locale === 'uz' ? 'Ma’lumotlar' : 'Records', icon: <Table2 className="w-3.5 h-3.5" /> },
                { id: 'schema', label: locale === 'uz' ? 'Ustunlar (Schema)' : 'Fields', icon: <Database className="w-3.5 h-3.5" /> },
                { id: 'sql', label: 'SQL DDL', icon: <Code2 className="w-3.5 h-3.5" /> },
                { id: 'api', label: 'REST & GraphQL', icon: <Code2 className="w-3.5 h-3.5" /> },
              ] as const
            ).map((tItem) => (
              <button
                key={tItem.id}
                type="button"
                onClick={() => setSubTab(tItem.id)}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs rounded cursor-pointer ${
                  subTab === tItem.id
                    ? 'bg-[#EDF1F7] text-[#07090D] font-semibold'
                    : 'text-[#9AA5B8] hover:text-[#EDF1F7]'
                }`}
              >
                {tItem.icon}
                <span>{tItem.label}</span>
              </button>
            ))}
          </div>
          {activeCol && subTab === 'rows' && (
            <button
              type="button"
              onClick={addRow}
              className="studio-btn flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-[#00E5FF] text-[#07090D] rounded cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{locale === 'uz' ? 'Qator qo‘shish' : 'Add Row'}</span>
            </button>
          )}
        </div>

        <div className="flex-1 overflow-auto p-5">
          {subTab === 'rows' && activeCol && (
            <div className="bg-[#0B0E14] border border-[#212836] rounded overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#10141C] border-b border-[#212836] font-mono text-[11px] text-[#9AA5B8]">
                  <tr>
                    <th className="px-3 py-2.5 text-[#00E5FF]">tenant_id</th>
                    {activeCol.fields.map((f) => (
                      <th key={f.id} className="px-3 py-2.5">
                        {f.name} <span className="text-[#647087]">({f.type})</span>
                      </th>
                    ))}
                    <th className="px-3 py-2.5 w-10" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#212836]">
                  {activeCol.rows.map((row, rowIdx) => (
                    <tr key={rowIdx} className="hover:bg-[#10141C]/60">
                      <td className="px-3 py-2 font-mono text-[10px] text-[#647087]">
                        {project.tenantId}
                      </td>
                      {activeCol.fields.map((f) => (
                        <td
                          key={f.id}
                          className={`px-2 py-1.5 ${f.type === 'text' ? 'min-w-[240px]' : 'min-w-[110px]'}`}
                        >
                          <input
                            value={String(row[f.name] ?? '')}
                            onChange={(e) => {
                              const raw = e.target.value;
                              const nextVal =
                                f.type === 'integer'
                                  ? Number(raw) || 0
                                  : f.type === 'boolean'
                                    ? raw === 'true'
                                    : raw;
                              updateCollection(activeCol.id, (col) => ({
                                ...col,
                                rows: col.rows.map((r, i) =>
                                  i === rowIdx ? { ...r, [f.name]: nextVal } : r
                                ),
                              }));
                            }}
                            className="w-full px-2 py-1 bg-transparent hover:bg-[#151B26] focus:bg-[#151B26] border border-transparent focus:border-[#00E5FF] rounded text-xs font-mono text-[#EDF1F7] focus:outline-none"
                          />
                        </td>
                      ))}
                      <td className="px-2 py-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateCollection(activeCol.id, (col) => ({
                              ...col,
                              rows: col.rows.filter((_, i) => i !== rowIdx),
                            }))
                          }
                          className="p-1 text-[#647087] hover:text-[#EF4444] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {subTab === 'schema' && activeCol && (
            <div className="max-w-3xl space-y-4">
              <div className="flex gap-2">
                <input
                  value={newFieldName}
                  onChange={(e) => setNewFieldName(e.target.value)}
                  placeholder="field_name"
                  className="flex-1 px-3 py-2 text-xs font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                />
                <select
                  value={newFieldType}
                  onChange={(e) => setNewFieldType(e.target.value as FieldType)}
                  className="px-3 py-2 text-xs font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                >
                  <option value="text">text</option>
                  <option value="integer">integer</option>
                  <option value="boolean">boolean</option>
                  <option value="uuid">uuid</option>
                  <option value="timestamp">timestamp</option>
                  <option value="jsonb">jsonb</option>
                  <option value="relation">relation</option>
                </select>
                <button
                  type="button"
                  onClick={addField}
                  className="studio-btn px-4 py-2 text-xs font-semibold bg-[#00E5FF] text-[#07090D] rounded cursor-pointer"
                >
                  + Field
                </button>
              </div>
              <div className="bg-[#0B0E14] border border-[#212836] rounded divide-y divide-[#212836]">
                {activeCol.fields.map((f) => (
                  <div key={f.id} className="px-4 py-3 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-semibold text-[#EDF1F7]">{f.name}</span>
                      <span className="px-2 py-0.5 text-[10px] font-mono bg-[#151B26] text-[#00E5FF] rounded">
                        {f.type}
                      </span>
                      {f.required && (
                        <span className="text-[10px] font-mono text-[#F59E0B]">NOT NULL</span>
                      )}
                    </div>
                    {f.name !== 'id' && (
                      <button
                        type="button"
                        onClick={() =>
                          updateCollection(activeCol.id, (col) => ({
                            ...col,
                            fields: col.fields.filter((x) => x.id !== f.id),
                          }))
                        }
                        className="text-[#647087] hover:text-[#EF4444] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {subTab === 'sql' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#9AA5B8]">
                  Transparent {project.dbEngine.toUpperCase()} Migration DDL
                </span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(sqlCode);
                    setCopiedSql(true);
                    setTimeout(() => setCopiedSql(false), 1400);
                  }}
                  className="studio-btn flex items-center gap-1.5 px-2.5 py-1 text-xs bg-[#151B26] border border-[#2E384B] text-[#EDF1F7] rounded cursor-pointer"
                >
                  {copiedSql ? <Check className="w-3.5 h-3.5 text-[#22C55E]" /> : null}
                  <span>{copiedSql ? 'Nusxalandi' : 'Copy SQL'}</span>
                </button>
              </div>
              <pre className="p-4 bg-[#0B0E14] border border-[#212836] rounded text-xs font-mono text-[#9AE6FF] overflow-x-auto leading-relaxed">
                {sqlCode}
              </pre>
            </div>
          )}

          {subTab === 'api' && activeCol && (
            <div className="grid lg:grid-cols-2 gap-5">
              <div className="space-y-2">
                <div className="text-xs font-mono text-[#00E5FF]">
                  GET /api/v1/{activeCol.name}?tenant_id={project.tenantId}
                </div>
                <pre className="p-4 bg-[#0B0E14] border border-[#212836] rounded text-xs font-mono text-[#A7F3D0] overflow-x-auto leading-relaxed">
                  {JSON.stringify(
                    {
                      tenantId: project.tenantId,
                      engine: project.dbEngine,
                      collection: activeCol.name,
                      count: activeCol.rows.length,
                      data: activeCol.rows,
                    },
                    null,
                    2
                  )}
                </pre>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-mono text-[#A78BFA]">Auto-Generated GraphQL SDL</div>
                <pre className="p-4 bg-[#0B0E14] border border-[#212836] rounded text-xs font-mono text-[#DDD6FE] overflow-x-auto leading-relaxed">
                  {gqlCode}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
