# UI/UX Design Skill

DEVBYAI's built-in `ui-ux` skill guides the Builder when a task creates or changes a web interface. It combines accessibility and responsive-design requirements with a selectable visual direction.

## Presets

| Preset | Request wording | Design direction |
|---|---|---|
| `simple` | simple, minimal, basic | Minimal layout, restrained palette, clear hierarchy, and one primary action |
| `professional` | professional, or no style specified | Polished, trustworthy, production-ready interface |
| `pro-dashboard` | pro dashboard, professional dashboard, dashboard | Productivity-focused navigation and information-dense sections |
| `premium` | premium, luxury, high-end | Refined typography, deliberate composition, and restrained visual detail |
| `ultra` | ultra, immersive, bold | Distinctive, high-impact visual direction with purposeful motion |

When multiple style words appear, the earliest matching style is used. Dashboard wording takes precedence over a separate `professional` match. The default is `professional`.

## Requirements shared by every preset

- Use semantic HTML and layouts responsive across mobile, tablet, and desktop.
- Preserve accessible contrast, keyboard focus, descriptive labels, and reduced-motion support.
- Keep spacing, typography, and interaction patterns consistent.
- Do not sacrifice accessibility, legibility, or performance for visual polish.

The selected preset's instructions are included in the Builder prompt for web pages, websites, landing pages, dashboards, frontends, and interface requests. For an empty workspace, the Builder is instructed to generate a complete responsive `index.html` with accessible markup, embedded CSS, and content tailored to the user's subject.
