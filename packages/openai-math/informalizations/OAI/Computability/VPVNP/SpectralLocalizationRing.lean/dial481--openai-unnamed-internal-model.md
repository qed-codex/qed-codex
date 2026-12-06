---
{
  "module": "OAI/Computability/VPVNP/SpectralLocalizationRing.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/SpectralLocalizationRing.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/SpectralLocalizationRing.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Additive group completion for the spectral localization

We pass from a commutative semiring to a ring by forming formal differences.
Multiplication extends by additivity in each variable, even when addition in
the original semiring is noncancellative.


### `G`

 The additive Grothendieck group of a semiring, equipped below with the induced ring structure. 

### `toG`

 The canonical semiring homomorphism to the ring of differences. 

### `toG_eq_iff`

 Two generators agree exactly when adding a common semiring element makes them equal. 

### `exists_sub`

 Every element of the completion is a difference of two generators. 
