<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Imported church site lives in `src/site/` as JSX (pages, components, data); route files in `src/routes/` only wire head() + page. Why: keeps the original content files editable as-is.
- `src/site/router.jsx` adapts react-router-style Link/NavLink to TanStack Router. Why: imported components keep their original API.
- Society emblems share `SocietyEmblem.jsx` and inherit the semantic gold token through SVG currentColor. Why: both presentations stay consistent across themes without raster gradients or embedded labels.
- VideoCarousel reads the official channel feed through the rss2json API, validates video IDs, and falls back to its local array with inactive empty links; playback mounts in a body portal. Why: keeps the latest videos automatic and the modal outside transformed page sections without fake fallback playback.
- Video and photo strips share `useHorizontalScroll`, consuming wheel events only in range and retaining native mobile snapping. Why: keeps edge release and cleanup consistent without interfering with Lenis page scrolling.
- Small groups use an editable array in `src/site/data/pequenos-grupos.ts`; empty participation URLs stay inactive. Why: adding groups stays straightforward without sending visitors to unconfirmed contacts.
- Events live in the Programações calendar section; `/eventos` only redirects to `/programacoes#eventos`. Why: preserves one event source and existing bookmarks without a separate page.
- Ministry modal photos are keyed by ministry slug in `fotos-ministerios.js` and rendered by `MinistryPhotoCarousel` using `useHorizontalScroll`. Why: photos remain independently editable and modal strips share the existing bidirectional wheel behavior without nested dialogs.
- Social project modal photos are keyed by project slug in `fotos-projetos.js` and reuse `MinistryPhotoCarousel`. Why: project photos stay editable while both modal types retain the same bidirectional scrolling.
- Society modals share `SocietyInviteVideo`, a non-interactive 16:9 invitation placeholder sized to modal content. Why: keeps all five pending video panels consistent without suggesting unavailable playback.
- The former Endereço page is `EnderecoSection` inside Quero Visitar (`#endereco`), with the only map in `#localizacao`; `/endereco` and `/contato` redirect there. Why: one visit page without duplicate maps while old links keep working.

- Reformed doctrine lives in `DoutrinaSection` after leadership in Quem Somos; `/nossa-fe` redirects to `/quem-somos#nossa-doutrina`. Why: preserves the complete doctrine content and old bookmarks without a separate page.
- Events come live from the church public Google Calendar .ics via `/api/public/agenda` (5-min server cache), parsed in `src/site/utils/ical.ts` and shared through `useAgenda`. Why: avoids browser CORS and keeps calendar and home preview on one source.
- The full agenda reuses the upcoming-event rows and renders only the selected page from the shared agenda; its native scroll area opts out of Lenis. Why: preserves visual consistency and avoids extra requests or mounting the entire list.
- Site-wide compact mobile overrides live in one unlayered `max-width: 767px` block in `src/styles.css`; new mobile-only header links use `md:hidden`. Why: keeps all existing computed desktop styles and breakpoint classes untouched.
