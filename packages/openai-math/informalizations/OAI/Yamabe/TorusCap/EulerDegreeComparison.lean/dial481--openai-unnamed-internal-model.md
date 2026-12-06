---
{
  "module": "OAI/Yamabe/TorusCap/EulerDegreeComparison.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/EulerDegreeComparison.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/EulerDegreeComparison.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


The Euler law for a pair of gauge problems. For a local degree,
the count after flagging is the count before flagging times
the Euler number of an associated bundle on H\G.

Compare the flag-Gysin step at walls in the manuscript.


### `absDegree?_eq`

 If r picks each orbit uniquely and its derivative is compatible
with p (nonsingular on gauge quotient along the segment),
then the counts agree. 

### `FlagSplit.pull_flag`

 Passing to the subgroup raises the index by dim V. 

### `global_flag`

 Flagging (passing to the subgroup and adding a V-valued
equation) preserves the index. 

### `absDegree?_flag`

 The flagged count (with an arbitrary smooth equivariant
V-valued row) is N times the original count. 
