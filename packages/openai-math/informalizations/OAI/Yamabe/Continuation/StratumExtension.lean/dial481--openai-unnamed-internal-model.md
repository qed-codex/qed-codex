---
{
  "module": "OAI/Yamabe/Continuation/StratumExtension.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/StratumExtension.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/StratumExtension.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Stabilization of a stratified space

The regular part of each stratum has a dimension and, when its virtual
dimension is nonnegative, an orientation. Adding parameters shifts the
dimensions and gives an inclusion into the enlarged space.


### `StratifiedSpace`

 `k` bigger means deeper; `gr k` virtual dimension including path time,
before adding `n` parameters. 

### `Stabilization`

 Passing to an enlargement with more parameters.
Trace compatibility is local orientation as tangent then normal.


### `InductionData`

 A system of states `ok`, closed under the two required moves. 
