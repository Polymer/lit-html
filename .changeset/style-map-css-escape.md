---
'lit-html': patch
'lit-element': patch
'lit': patch
---

`styleMap` now escapes property names with `CSS.escape()` in the first-render (and SSR) style text, so names that need escaping, like `'--$size'`, set the same property on first render as on updates. Pass such names unescaped; a name escaped by hand (`'--\\$size'`) is now escaped again. Server rendering needs the `CSS.escape()` shim from `@lit-labs/ssr-dom-shim`.
