---
{
  "module": "OAI/Yamabe/Degree/SardSmale.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/SardSmale.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/SardSmale.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Sliced Sard–Smale (local form)

We need upper compactness mod gauge only along the configurations being counted;
no second countability hypothesis on a global space or quotient is wanted.
Here we prove the generic regularity step locally. The gauge layer will combine
it with isolation, compactness of the orbit set, and invariant perturbations
to get transversality for families.


### `smooth_inverse_chart`

 A smooth map with bijective derivative is a diffeomorphism locally. 

### `smooth_foliation_chart`

 Flatten a submersion with finite-dimensional kernel. Use linear functions
for the supplemental coordinates, making this useful also in implicit proofs. 

### `isOpen_surjective`

 Openness; no finiteness or splitting needed. 

### `residual_regular`

 Category version of Sard, using Sard and σ-compactness of the critical image. 

### `transverse_parameters`

 Generic transversality for finitely-parametrized equations near a joint regular point. 

### `sliced`


Local sliced variant. `V` is infinitesimal gauge direction at `x`, `B`
a left inverse. Augment vertical derivative with B for Fredholm.
`S` denotes extra unknowns, e.g. time; transversality is in `S × E`.

