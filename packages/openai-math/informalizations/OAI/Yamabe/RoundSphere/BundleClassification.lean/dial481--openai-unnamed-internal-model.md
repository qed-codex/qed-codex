---
{
  "module": "OAI/Yamabe/RoundSphere/BundleClassification.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/RoundSphere/BundleClassification.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/RoundSphere/BundleClassification.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Bundle classification on a topological sphere

For the contradiction we need bundle classification in a situation where
we have *hypothesized* a diffeomorphism to the standard sphere. Here we show
that in fact a homeomorphism suffices for the key steps for computing the
calibrated count.
Indeed `classify_chart` needs a positive chart, a smooth contraction of the
punctured manifold, and a Spin lift. All are available:

* by smoothing, the puncture (contractible) contracts smoothly;
* `Bundle.Regular.exists_lift_spherelike` then produces both chart and lift.


### `classify`

 Charge integrality, and uniqueness given rotation bundle and charge. 
