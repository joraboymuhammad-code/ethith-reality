# DESIGN.md — ETHITH Reality Studio System

## Visual World & Surface Mode
- **Mode:** Operate (Precision Browser Studio — Unreal Engine / Blender / Figma instrument grade).
- **Surface Architecture:** Deep Cyber Charcoal foundation with layered matte obsidian surfaces (`#07090D` void canvas, `#0B0E14` primary chrome, `#10141C` control wells, `#151B26` active elevation) and 1px hairline structural dividers (`#212836` / `#2E384B`).
- **Color Strategy:** Restrained studio neutrals + surgical high-contrast signal accents:
  - Primary Signal / Active Selection / Drop Target: `#00E5FF`
  - Live / Valid / Connected: `#22C55E`
  - Warning / Audio Pin / Dirty State: `#F59E0B`
  - Destructive / Cross Layer: `#EF4444`
  - GraphQL / RBAC Accent: `#A78BFA`
- **Typography:** `Geist` (crisp engineered UI sans) for all navigation, labels, controls, and copy; `JetBrains Mono` strictly for measurements, pixel rulers, coordinates, tenant IDs, SQL DDL, HTML/Tailwind code, and API payloads (`tabular-nums` enforced).

## Signature Studio Craft
- **Architectural Coordinate Rulers & Infinite Canvas:** Live X/Y pixel rulers along top and left viewport edges with pan (`Space + Drag` / middle mouse) and zoom (`Ctrl + Wheel`), plus toggleable construction dot-grid.
- **Tactile Micro-Interactions:** `.studio-btn:active { transform: scale(0.97) }` with `cubic-bezier(0.23, 1, 0.32, 1)` under `150ms`; zero-latency instant `Ctrl+K` Command Palette; Framer Motion spring block reordering on canvas.
- **Browser Surfaces:** Custom slim studio scrollbars, `#00E5FF` caret and text selection tint, crisp keyboard `:focus-visible` outlines, full `prefers-reduced-motion` compliance.
