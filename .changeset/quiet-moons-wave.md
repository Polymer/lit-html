---
'lit-html': patch
'lit-element': patch
'lit': patch
---

Make the `_$litDirective$` and `values` fields of `DirectiveResult` public, so they're no longer stripped from the published type declarations. Previously `DirectiveResult` was an empty interface for consumers, so any value was assignable to it.
