---
{
  "module": "OAI/Yamabe/Continuation/PathFibration.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/PathFibration.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/PathFibration.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Path fibrations of topological groups

The trail (path) space is contractible. Evaluation has local sections on
the path component under local contractibility. Strong local
contractibility also transfers to the loop group; contractions do not need
to fix 1 if we whisker on both sides by the path of 1. Since the basis
from `StronglyLocallyContractibleSpace` can use non-open contractible sets,
we state existence of sections on these sets too.


### `contractible_stays`

 If U contains 1 and is contractible then so is the space of loops
lying in U. We cannot assume the contraction fixes 1, so use whiskers. 
