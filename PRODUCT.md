# PRODUCT.md — ETHITH Reality

## Product Truth
- **Name:** ETHITH Reality
- **Category:** Universal Next-Gen Web Constructor & Visual CMS Engine (No-Code convenience + Pro-Code clean output).
- **Platform:** 100% Browser Web App (hosted on GitHub Pages; zero local desktop installer).
- **Target Sites:** Any site type — Corporate Portals, E-Commerce Stores, SaaS Apps, EdTech Academies, Gaming Portals, Portfolios, Landing Pages.
- **Audience:** Builders, educators, founders, and developers (primary language: Uzbek, with instant English toggle) who want Unreal/Blender-grade precision control with Figma-like canvas fluidity and 1-click GitHub Pages publishing.

## Core Architecture (3-Pillar Unified Engine)
1. **Engine Core & Visual Page Builder (Payload CMS / Figma / Webflow):**
   - Infinite Canvas (wheel zoom, pan, rulers, responsive artboards: Desktop/Tablet/Mobile).
   - Parametric Block Library (clean HTML + Tailwind CSS, inspired by Shadcn UI, Flowbite, Meraki UI, Tailblocks, HTMLRev/FreeFrontend patterns + full-page starter templates).
   - Drag-and-Drop (`@dnd-kit`) with physical spring feedback (`framer-motion`), deep live property + Tailwind + raw HTML code inspector, Undo/Redo, multi-page support, and instant `⌘K` Command Palette.
2. **EdTech Module — Interactive PDF Overlay Studio:**
   - Render real PDF textbooks (`pdfjs-dist`) or built-in interactive worksheets on canvas.
   - Layer draggable/resizable interactive fields over PDF pages: text `input` (auto-graded), `circle` markers, `cross` (X) markers, `check` / `audio` hotspots.
   - Switch seamlessly between Authoring Mode and Student Interactive Mode; embed directly into canvas pages or export standalone interactive HTML.
3. **Data Engine (Directus-style SQL / Multi-Tenant) + RBAC & Webhooks (Strapi-style):**
   - Multi-Tenant site isolation with unique Tenant IDs.
   - Visual SQL/Collection & Field Modeler (PostgreSQL / SQLite DDL, live tabular data editor, live REST API & GraphQL explorer).
   - RBAC Permissions Matrix (`Super Admin`, `O‘qituvchi`, `O‘quvchi`, `Mijoz`).
   - Webhooks & Integrations Hub: **Eskiz.uz SMS**, **24/7 Telegram Bot**, **Click / Payme / Stripe** payment webhooks, plus downloadable Node.js + TypeScript backend blueprint for Render / Railway / Uzcloud deployment.
4. **Publishing Engine (Headless / Jamstack):**
   - Clean, zero-bloat HTML5 + Tailwind CSS + vanilla JS site compiler.
   - Real 1-click **Publish to GitHub Pages** via GitHub REST API (user supplies their own PAT in browser storage — never committed to repo) + 1-click HTML/ZIP export.

## Brand & Visual Commitments (Pinned by Brief)
- **Dark Mode Studio Surface:** Deep Cyber Charcoal foundation with precision neon signal accents and Unreal Engine / Blender / Linear studio instrument authority.
- **No Generic Slop:** Purposeful typography, crisp 1px architectural grid lines, calibrated contrast (≥4.5:1), tactile press physics (`scale(0.97)`), instant keyboard actions (no lag on `⌘K`), authentic Uzbek + English copy.

## Labeled Assumptions
- App frontend will be built with **Vite + React + TypeScript + Tailwind CSS v4**, ensuring instant client-side boot and seamless static hosting on GitHub Pages (`https://joraboymuhammad-code.github.io/ethith-reality/`).
- Because GitHub Pages serves static files only, client-side persistence uses `localStorage` + JSON import/export, live site deployment uses the GitHub REST API directly from the browser, and backend database/webhook runtime is exported as a ready-to-deploy Node.js/TypeScript server package for Render/Railway/Uzcloud.
