# Design notes

**Theme: Brochure navy and gold.** Colors are sampled from the Ankaa brochures so print and web match.

| Token | Value | Use |
| --- | --- | --- |
| `navy` | `#052341` | Hero, dark sections, text, main buttons on light |
| `royal` | `#0d3a66` | Button hover, "Online" table header |
| `gold` | `#e3ae45` | Main action on navy, accents, closing band |
| `bronze` | `#8a5e0f` | Gold-toned text and icons on light backgrounds |
| `cream` / `sand` | `#fbf6ee` / `#f3e8d6` | Page background / highlighted panels |
| `muted` / `mist` | `#43546b` / `#cbd6e4` | Secondary text on light / on navy |

Do not set `gold` text on a light background; use `bronze`. All tokens live in `src/app/globals.css`.

**Type:** Plus Jakarta Sans for everything. Extra bold, tightly tracked headings; 16px or larger body text.

**Signature:** the slanted, gold-edged photo in each hero follows the angle of a compass blade in the logo.

**Density:** use the `section` utility for vertical spacing. Give every wide section two columns or a list
rather than adding padding.

**Avoid:** small labels above headings, rows of identical icon cards, scroll animation on every section, and
claims that Ankaa has not confirmed (results, tutor credentials, testimonials).
