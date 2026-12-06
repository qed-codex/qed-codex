---
{
  "module": "OAI/Analysis/Fredholm/Index.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Analysis/Fredholm/Index.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Analysis/Fredholm/Index.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Real Fredholm operators

Definitions and quasi-isomorphisms. We use the algebraic definition of Fredholmness; on Banach
spaces this implies closed range. All operators act between real normed spaces; no completeness
is needed for the algebraic API. We use Mathlib's quotient `F ⧸ L.range` directly for cokernels.


### `IsFredholm`

 A real bounded linear map is Fredholm if kernel and cokernel are finite dimensional. 

### `index`

 Fredholm index (meaningful if Fredholm). 

### `kerMap`

 Restrict a domain map to kernels. Returns zero if not well-defined. 

### `cokMap`

 Descend a codomain map to cokernels. Returns zero if not well-defined. 

### `IsQuasiIso`

 The square from `L` to `L'` with maps `p` and `q` is a quasi-isomorphism. 

### `kerProdEquiv`

 Canonical equivalence on kernels for a product. 

### `cokProdEquiv`

 Canonical equivalence on cokernels for a product. 
