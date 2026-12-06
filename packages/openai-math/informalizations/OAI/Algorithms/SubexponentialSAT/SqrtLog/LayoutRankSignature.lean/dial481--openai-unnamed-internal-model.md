---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/LayoutRankSignature.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LayoutRankSignature.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LayoutRankSignature.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Runtime signatures may retain every raw integer row.  A row basis is
used only in this cardinality proof, never computed by the bucket program. 

### `card_range_boolSignature_le_rank`

 Rank-sensitive bound for the FULL attained raw-signature set.  The
existential basis contributes no runtime selection or minor enumeration. 
