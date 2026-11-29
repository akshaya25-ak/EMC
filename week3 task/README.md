# NEXUS 2026 — Responsive Tech Conference Landing Page

A dark-mode responsive conference landing page built with semantic HTML5 and CSS3 to demonstrate practical layout and interaction patterns.

## Layout & Technical Highlights
- **Color System:** Dark navy base (`#0f172a` / `#111c33`), slate-gray cards and chrome (`#1e293b`), and sky-blue accents (`#38bdf8`).
- **Sticky Navigation & Smooth Scroll:** `position: sticky` top bar with anchor navigation (`#features`, `#speakers`, `#schedule`, `#register`) and `scroll-behavior: smooth`.
- **Flexbox Layouts:** Used for the navigation bar, responsive event highlight cards, registration form stacking, and footer alignment.
- **CSS Grid Layouts:** Used for the speakers grid and 2-column schedule rows (`130px 1fr`), collapsing to a single column on mobile viewports (`@media (max-width: 650px)`).
- **Transitions & Transforms:** Smooth hover lift (`translateY(-6px)`), schedule row nudge (`translateX(4px)`), button lift, border color transitions, and input `:focus` highlights.

## Project Structure
- `index.html` — Page markup and section structure
- `style.css` — Styling, layout grids, animations, and responsive rules
- `image/` — Event logo and visual assets