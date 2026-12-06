---
{
  "module": "OAI/Yamabe/Degree/IsolatedClusters.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/IsolatedClusters.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/IsolatedClusters.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Persistence of isolated clusters: upper compactness at a parameter

`UpperCompact k p` is upper semicontinuity of the set-valued function `k` at
`p`, together with compactness of the fiber `k p`. This notion describes
compactness for variable solution sets. For sequences in metric spaces it says
any sequence of elements of the moving fiber, at parameters converging to `p`,
has a subsequential limit in the fiber at `p`.

Together with the tube lemmas below, this lets one perturb or run homotopies
without controlling the whole solution space: compactness only has to hold in an
isolating neighborhood of the cluster being counted.


### `UpperCompact`

 "Compact and upper semicontinuous" at a single parameter value. 
