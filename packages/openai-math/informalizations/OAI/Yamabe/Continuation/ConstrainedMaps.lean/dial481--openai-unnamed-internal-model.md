---
{
  "module": "OAI/Yamabe/Continuation/ConstrainedMaps.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/ConstrainedMaps.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/ConstrainedMaps.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Maps pinned on a subspace

This file defines `RelativeMap S G` and its specializations `BasedMap`, `BasedPath` and
`Loop`. These function spaces will occur as topological *groups*. They
allow the rational cohomology calculation around the based gauge group
to exploit ordinary principal bundles.


### `RelativeMap`

 Continuous maps sending `S` to the identity; compact-open topology below. 

### `BasedMap`

 Based continuous maps to a group. 

### `BasedPath`

 Paths from 1. 

### `Loop`

 Based loops at 1. 

### `continuous_of_uncurry`

 Continuity into a pinned mapping space. 

### `eval`

 Evaluation homomorphism. 

### `BasedPath.endpoint`

 Evaluation at the free endpoint. 

### `Loop.incl`

 Forget one of the two loop endpoint conditions. 

### `Loop.equivKer`

 The kernel of the path fibration homomorphism is the loop group. 
