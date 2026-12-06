---
{
  "module": "OAI/Yamabe/Manifolds/ExtensionGlobal.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/ExtensionGlobal.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/ExtensionGlobal.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Seeley extension and space smoothness



# Global smooth-family extension from a ray

For `f : ℝ × Y → F`, smooth within `[a,∞) × Y`, the Seeley formula in the
first variable gives a smooth extension. At `(a,y)`, for a required finite
order, apply the same formula to an ambient representative. By germ locality
this gives a representative for the extension; thus no hypotheses at all
on `Y` beyond `Space`.

