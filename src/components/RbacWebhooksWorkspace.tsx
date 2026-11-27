import React, { useState } from 'react';
import { ShieldCheck, Webhook, Send, CreditCard, MessageSquare, Radio, CheckCircle2 } from 'lucide-react';
import { Locale, RoleId, RolePermission, SiteProject, WebhookIntegration } from '../types/studio';

interface RbacWebhooksWorkspaceProps {
  locale: Locale;
  project: SiteProject;
  onChangeProject: (patch: Partial<SiteProject>) => void;
}

const ROLES: { id: RoleId; labelUz: string; labelEn: string }[] = [
  { id: 'super_admin', labelUz: 'Super Admin', labelEn: 'Super Admin' },
  { id: 'teacher', labelUz: 'O‘qituvchi', labelEn: 'Teacher' },
  { id: 'student', labelUz: 'O‘quvchi', labelEn: 'Student' },
  { id: 'client', labelUz: 'Mijoz', labelEn: 'Client' },
];

const PERM_KEYS: (keyof RolePermission)[] = ['create', 'read', 'update', 'delete', 'publish'];

export const RbacWebhooksWorkspace: React.FC<RbacWebhooksWorkspaceProps> = ({
  locale,
  project,
  onChangeProject,
}) => {
  const [selectedRole, setSelectedRole] = useState<RoleId>('teacher');
  const [testLogs, setTestLogs] = useState<string[]>([]);

  const resources = Array.from(
    new Set(['pages', ...project.collections.map((c) => c.name)])
  );

  const togglePerm = (resource: string, key: keyof RolePermission) => {
    const rolePerms = project.rbac[selectedRole] ?? {};
    const current = rolePerms[resource] ?? {
      create: false,
      read: true,
      update: false,
      delete: false,
      publish: false,
    };
    onChangeProject({
      rbac: {
        ...project.rbac,
        [selectedRole]: {
          ...rolePerms,
          [resource]: {
            ...current,
            [key]: !current[key],
          },
        },
      },
    });
  };

  const updateIntegration = (id: string, patch: Partial<WebhookIntegration>) => {
    onChangeProject({
      integrations: project.integrations.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    });
  };

  const simulateWebhook = (item: WebhookIntegration) => {
    const ts = new Date().toLocaleTimeString();
    const line = `[${ts}] 200 OK · ${item.name} (${item.eventTrigger}) -> ${item.endpoint}`;
    setTestLogs((prev) => [line, ...prev].slice(0, 8));
  };

  const providerIcon = (provider: WebhookIntegration['provider']) => {
    switch (provider) {
      case 'eskiz_sms':
        return <MessageSquare className="w-4 h-4 text-[#00E5FF]" />;
      case 'telegram_bot':
        return <Send className="w-4 h-4 text-[#38BDF8]" />;
      case 'click_pay':
      case 'payme':
      case 'stripe':
        return <CreditCard className="w-4 h-4 text-[#22C55E]" />;
      default:
        return <Webhook className="w-4 h-4 text-[#A78BFA]" />;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#07090D] p-6 space-y-8">
      {/* SECTION 1: STRAPI-GRADE RBAC MATRIX */}
      <section className="max-w-6xl mx-auto space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#00E5FF]" />
            <div>
              <h2 className="text-base font-semibold text-[#EDF1F7]">
                {locale === 'uz' ? 'RBAC Rollar va Ruxsatlar Matritsasi' : 'RBAC Roles & Permissions Matrix'}
              </h2>
              <p className="text-xs text-[#9AA5B8]">
                {locale === 'uz'
                  ? 'Har bir rol uchun jadval va sahifalar ustida aniq CRUD + Publish huquqlarini belgilang.'
                  : 'Configure fine-grained CRUD and Publish permissions per role across all collections.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-[#0B0E14] border border-[#212836] p-1 rounded">
            {ROLES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRole(r.id)}
                className={`studio-btn px-3 py-1 text-xs rounded cursor-pointer ${
                  selectedRole === r.id
                    ? 'bg-[#EDF1F7] text-[#07090D] font-semibold'
                    : 'text-[#9AA5B8] hover:text-[#EDF1F7]'
                }`}
              >
                {locale === 'uz' ? r.labelUz : r.labelEn}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#0B0E14] border border-[#212836] rounded overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#10141C] border-b border-[#212836] font-mono uppercase text-[10px] text-[#9AA5B8]">
              <tr>
                <th className="px-4 py-3">Resource / Collection</th>
                {PERM_KEYS.map((k) => (
                  <th key={k} className="px-4 py-3 text-center">
                    {k}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#212836]">
              {resources.map((res) => {
                const perm = project.rbac[selectedRole]?.[res] ?? {
                  create: false,
                  read: false,
                  update: false,
                  delete: false,
                  publish: false,
                };
                return (
                  <tr key={res} className="hover:bg-[#10141C]/60">
                    <td className="px-4 py-3 font-mono font-semibold text-[#EDF1F7]">{res}</td>
                    {PERM_KEYS.map((k) => {
                      const on = perm[k];
                      return (
                        <td key={k} className="px-4 py-3 text-center">
                          <button
                            type="button"
                            onClick={() => togglePerm(res, k)}
                            className={`studio-btn w-7 h-7 rounded border inline-flex items-center justify-center cursor-pointer ${
                              on
                                ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-[#00E5FF]'
                                : 'bg-[#07090D] border-[#212836] text-[#647087] hover:border-[#2E384B]'
                            }`}
                          >
                            {on ? <CheckCircle2 className="w-3.5 h-3.5" /> : <span className="text-[10px]">—</span>}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 2: WEBHOOKS & LOCAL INTEGRATIONS (ESKIZ, TELEGRAM, CLICK, PAYME, STRIPE) */}
      <section className="max-w-6xl mx-auto space-y-4">
        <div className="flex items-center gap-2.5">
          <Radio className="w-5 h-5 text-[#22C55E]" />
          <div>
            <h2 className="text-base font-semibold text-[#EDF1F7]">
              {locale === 'uz'
                ? 'Avtomatik Hodisalar va Mahalliy Integratsiyalar'
                : 'Automated Webhooks & Payment/SMS Gateways'}
            </h2>
            <p className="text-xs text-[#9AA5B8]">
              Eskiz.uz SMS, 24/7 Telegram Bot, Click, Payme va Stripe webhooklarini sozlang va sinab ko‘ring.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {project.integrations.map((item) => (
            <div
              key={item.id}
              className="bg-[#0B0E14] border border-[#212836] rounded p-4 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-[#10141C] border border-[#212836] rounded">
                      {providerIcon(item.provider)}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#EDF1F7]">{item.name}</div>
                      <div className="text-[10px] font-mono text-[#647087]">{item.eventTrigger}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => updateIntegration(item.id, { enabled: !item.enabled })}
                    className={`px-2 py-0.5 text-[10px] font-mono rounded border cursor-pointer ${
                      item.enabled
                        ? 'bg-[#22C55E]/15 border-[#22C55E] text-[#22C55E]'
                        : 'bg-[#10141C] border-[#212836] text-[#647087]'
                    }`}
                  >
                    {item.enabled ? 'ACTIVE' : 'OFF'}
                  </button>
                </div>

                <label className="block space-y-1">
                  <span className="text-[10px] font-mono text-[#647087]">WEBHOOK ENDPOINT</span>
                  <input
                    value={item.endpoint}
                    onChange={(e) => updateIntegration(item.id, { endpoint: e.target.value })}
                    className="w-full px-2.5 py-1.5 text-[11px] font-mono bg-[#10141C] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#EDF1F7]"
                  />
                </label>
              </div>

              <button
                type="button"
                onClick={() => simulateWebhook(item)}
                className="studio-btn w-full py-1.5 text-[11px] font-medium bg-[#151B26] hover:bg-[#1B2230] border border-[#2E384B] text-[#EDF1F7] rounded cursor-pointer"
              >
                {locale === 'uz' ? 'Test signal yuborish' : 'Dispatch Test Webhook'}
              </button>
            </div>
          ))}
        </div>

        {/* Live Dispatch Log */}
        {testLogs.length > 0 && (
          <div className="bg-[#0B0E14] border border-[#212836] rounded p-3 space-y-1">
            <div className="text-[10px] font-mono uppercase text-[#22C55E]">WEBHOOK EVENT LOG</div>
            {testLogs.map((l, i) => (
              <div key={i} className="text-[11px] font-mono text-[#9AA5B8]">
                {l}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
