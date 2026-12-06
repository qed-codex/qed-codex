---
{
  "module": "OAI/Yamabe/Fredholm/SignIsomorphism.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/SignIsomorphism.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/SignIsomorphism.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Isomorphisms and tensor products of sign torsors

Signs are `ℤˣ`; a sign torsor `A` has action `(s : ℤˣ) • a` and comparison
`a /ₛ a'`. `A →ₛ B` denotes `SignEquiv A B`, the type of equivariant maps; they are
automatically equivalences. It is itself a sign torsor. Since signs are self-inverse,
this internal hom also works as tensor product: `SignEquiv.pair` is the universal
map, equivariant in both inputs.

See this file for the basic API (in `SignEquiv`); `SignEquiv.of`, `SignEquiv.of₂` and
`SignEquiv.mk₂` let one construct maps. `SignEquiv.ext_at` says that equality may be
checked at a single point.


### `SignEquiv`

 Equivariant isomorphisms of sign torsors. 

### `→ₛ`

 Equivariant isomorphisms of sign torsors. 

### `single`

 The unique isomorphism sending `a` to `b`. See also `pair`. 

### `mk₂`

 Constructor for maps equivariant in both arguments. 

### `pair`

 The tensor pairing. `pair a b` maps `a` to `b`. 

### `tlift`

 Descend to the tensor product. 

### `of`

 Totalization of a candidate isomorphism on sign torsors.
Intended to be used when equivariance only holds under side conditions. 
