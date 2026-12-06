---
{
  "module": "OAI/Yamabe/Continuation/CompactDetection.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/CompactDetection.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/CompactDetection.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Detection on compact carriers

Suppose Alexander–Spanier cohomology of a metrizable locally contractible
space vanishes in degree n. A cycle functional pushed from a compact space
annihilates every degree n cocycle; we show this is witnessed on some
larger compact subset.

Proof: apply abstract duality to the complex of functionals carried on compact
subsets (i.e. factoring through restriction there). This shows that in the
corresponding degree this complex has zero homology. Its local computation
uses compact restrictions of local contractions.


### `detect`

 Finite (compact) detection of vanishing for a cycle functional pushed
from a compact space. 
