---
{
  "module": "OAI/Yamabe/Degree/OrientedCobordism.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/OrientedCobordism.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/OrientedCobordism.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Invariance along paths of a transverse link

Pull the link back to the real line along a fold map. This avoids manifolds with
boundary: the moduli space is now an oriented 1-manifold with proper time map `p`.
At either endpoint the signed count equals, over the rationals,

    tr (p* (thom t))

by local compatibility of orientations. The Thom cochains for the two times
are cohomologous with compact support (as are their pullbacks by `p`), so these
counts agree. Here we reuse the trace and Alexander–Spanier API also used in
higher dimensions elsewhere in the proof.

For finiteness at a single regular isolated solution set we apply part of the same argument to
the constant link.

