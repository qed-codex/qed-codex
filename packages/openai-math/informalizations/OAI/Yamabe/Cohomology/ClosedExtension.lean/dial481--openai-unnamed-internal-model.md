---
{
  "module": "OAI/Yamabe/Cohomology/ClosedExtension.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/ClosedExtension.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/ClosedExtension.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Extension near closed subsets

For a closed embedding `i : X → Y` with metrizable target.

* `A.extend`: extend an arbitrary cochain, with control on supports both of the
  extension itself and of its coboundary.
* `A.extend_d`: extend a cochain such that near X, the extension has a prescribed
  (compatible) coboundary.
* `H.taut_{inj, surj}`: cohomology of X is the colimit over neighbourhoods.

Proof: choose a possibly discontinuous retraction (assuming X nonempty) that tends to
each point of X along its neighbourhood filter in Y. On raw Alexander–Spanier cochains take
pullback and prism homotopy against the identity. This works modulo locally-zero
near X. Finally cut off near the desired support.


### `extend_d`

 Extend a cochain such that near X, it has prescribed (compatible)
coboundary. With support control. 

### `extend`

 Extend a cochain, controlling support of both the extension and its
coboundary. In particular a cocycle extends to a cochain closed near X. 

### `taut_injective`

 If a cohomology class pulls back to zero, then it is zero in
some neighbourhood of the closed subspace. 

### `taut_surjective`

 Every cohomology class extends to a neighbourhood. 
