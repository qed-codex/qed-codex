---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/BundleMetric.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/BundleMetric.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/BundleMetric.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A metric on a vector bundle is represented by a field of bilinear forms.
Local metric hypotheses are bundled in the predicate `P.SmoothFiberMetricWithin n g s x`: a section
of `P.gram` of regularity n within s at x, which is a metric near x within s
(and at x itself, even if x ∉ s). 
