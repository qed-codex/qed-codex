---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SubexpOrderedTupleProgram.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpOrderedTupleProgram.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpOrderedTupleProgram.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Fixed-depth ordered tuple generation

The programs at depths two and four have fixed finite instruction tables.
Each Cartesian expansion is followed by the actual record reversal routine,
so the output order agrees exactly with QuarticSearch.vectors.


### `selected_runsIn`

 Exact source-vector order, rather than only a permutation of candidates. 
