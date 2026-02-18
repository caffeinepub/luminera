# Specification

## Summary
**Goal:** Build the initial LUMINERA clothing e-commerce experience with browseable catalog, product details, body-type/skin-tone personalization, explainable recommendations, and a mannequin-style virtual try-on—usable without sign-in.

**Planned changes:**
- Create core information architecture and navigation with pages: Catalog, Product detail, Personalized Recommendations, Virtual Try-On.
- Add a personalization flow to collect body type and skin tone, store in app state, and persist across refresh; show the selected context in Recommendations and Try-On.
- Implement a seeded product catalog in the Motoko backend with query methods to list products and fetch product details (including colors, thumbnail path, and try-on asset reference).
- Add an explainable recommendation API (body type + skin tone in, ordered products out) and a Recommendations UI that updates when inputs change.
- Build a mannequin-style virtual try-on with body-shape selector and deterministic garment switching when a user clicks an item.
- Apply a consistent LUMINERA visual theme (neutral + warm accents; avoid blue/purple primary styling).
- Add and use generated static image assets (logo + minimal UI imagery) from `frontend/public/assets/generated`.

**User-visible outcome:** Users can browse products, view product details, enter/update body type and skin tone (persisted), see explainable personalized recommendations, and preview items on a selectable mannequin body shape via click-to-try-on—without needing to sign in.
