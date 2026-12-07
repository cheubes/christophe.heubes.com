# Screen: Thought Figure detail

## Goal

Present an illustration in detail: the technical drawing (SVG) and the explanatory text of the concept.

## Content and structure

- Sidebar: identical to `screens/home.md`.
- Breadcrumb: back link to the gallery ("← Thought Figures" / "← Figures de pensée" in French), see `_layouts/illustration.html`.
- Illustration SVG (`assets/illustrations/<slug>[-en].svg`), displayed full width. The SVG itself carries the title, tagline and category (see `style-guide.md`), so the page does not repeat them visually: the title stays in a visually hidden `<h1>` (`ill-title`) for screen readers and SEO.
- Explanatory content (Markdown of the file), structured by convention in sections: Definition, Why it matters, Examples, then two optional sections, Limits (for laws that are contested or whose scope is narrower than commonly assumed) and Countermeasures ("Définition", "Pourquoi c'est important", "Exemples", "Limites", "Contre-mesures" in French; see `_illustrations/loi-gall.md` for the template). The Definition section states the law, who formulated it and in what context; illustrative examples are not developed there but in the Examples section.
- Writing conventions for the explanatory content:
  - Every paragraph of Why it matters, Examples, Limits and Countermeasures starts with a bold lead followed by a colon (`**Lead**: text`; `**Titre** : texte` in French, with a non-breaking space before the colon). No introductory sentence before the first lead, no bullet lists, no tables.
  - The Definition ends with a single punchline in a blockquote. The blockquote is used for nothing else: quotations from sources are written inline, between straight quotes.
  - Examples are documented cases, with their authors and year written in the sentence ("in 1981, Tversky and Kahneman…"), not in parentheses after the lead. No invented figures or hypothetical anecdotes.
  - Reservations about a law (statistical artifacts, failed replications, contested scope) go in Limits, not in the Definition or in Why it matters.
  - Impersonal style: the French text never addresses the reader ("tu", "vous"); the English text may use the generic "you".
- Footer: identical to `screens/home.md`.

## Interactions

- Click on the breadcrumb: back to the gallery (`screens/gallery.md`).
- Language change via the switcher: navigates to the translated version of the same illustration if it exists (same `ref`, see `data-model.md`); otherwise, the switcher must not offer that language (see "Bilingualism" in `functional-specifications.md`).

## States (loading, error, empty)

- Static page: no loading or empty state.
- Nonexistent illustration (invalid slug): standard GitHub Pages 404 behavior, not specific to this screen.

## Responsive

The SVG and the text content adapt to the full width of the available content area, with no column layout at this level. Sidebar → horizontal bar with hamburger below 767px, as on every screen (see `style-guide.md`).
