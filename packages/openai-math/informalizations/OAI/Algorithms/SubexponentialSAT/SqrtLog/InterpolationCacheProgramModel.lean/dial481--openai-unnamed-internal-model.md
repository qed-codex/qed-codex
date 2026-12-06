---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/InterpolationCacheProgramModel.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/InterpolationCacheProgramModel.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/InterpolationCacheProgramModel.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Values computed by the physical interpolation-cache producer. Every
entry is a typed output of an executable ring program. The uniform inverse
routine has an explicit zero-diagonal interpretation. 

### `differenceValue_diagonal`

 The actual total inverse computation returns zero on equal nodes. It
therefore implements the required diagonal convention without a branch. 
