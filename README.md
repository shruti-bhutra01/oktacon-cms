# Oktacon CMS

A standalone Next.js CMS admin dashboard, designed for Oktacon's Black × Purple × Cyan visual identity. The existing public blog is not modified.

## Local setup (Windows / VS Code)

1. Keep your existing scaffold as a backup. Stop any running dev server with Ctrl+C in its terminal.
2. In File Explorer, rename the existing `D:\Oktacon CMS\oktacon-cms` folder to `oktacon-cms-backup`.
3. Extract the downloaded ZIP into `D:\Oktacon CMS`. It contains its own `oktacon-cms` folder. Open that folder in VS Code. The file `package.json` must be directly inside it.
4. In the terminal, run:

```powershell
npm install
npm run dev -- --port 3001
```

Visit http://localhost:3001. Your public blog can continue to run on port 3000. If PowerShell blocks the npm script, use `npm.cmd install` and `npm.cmd run dev -- --port 3001`.

## Build checks

```bash
npm run lint
npm run build
```

## Structure

- `app/layout.js` — root metadata and global layout.
- `app/globals.css` — CSS design tokens and responsive design system.
- `app/[[...segments]]/page.js` — App Router entry.
- `components/` — shared shell, UI controls and module screens.
- `lib/data.js` — sample records and formatting helpers.
- `public/media/` — sample media assets.

## Scope

This is the first frontend phase of a separate CMS project, implemented with Next.js, React, JavaScript, Lucide icons, Recharts and CSS. It includes a responsive sidebar/header, dashboard, content management and editors, local media management, categories, menu builder, user/role management, SEO settings, analytics, notifications, and settings.

Content edits and settings persist in this browser's localStorage. Sample content and analytics are illustrative. Local file uploads are restricted to 1 MB per file; browser storage capacity is limited. The demo supports backup export and reset. It does not implement secure authentication, actual role enforcement, database storage, server-side uploads, automated scheduled publishing, website analytics collection, email delivery, or live SEO deployment. No credentials should be entered. The CMS is not yet integrated with the public blog.

The next phase should implement a PostgreSQL schema, secure authentication and role-based authorization, backend APIs (including file storage), and public blog API consumers. Confirm API contracts and deployment architecture with your team before connecting production systems.

Do not commit node_modules, .next, or credentials to Git.
