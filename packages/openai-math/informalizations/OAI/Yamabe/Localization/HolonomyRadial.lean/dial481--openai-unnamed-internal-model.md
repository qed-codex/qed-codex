---
{
  "module": "OAI/Yamabe/Localization/HolonomyRadial.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/HolonomyRadial.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/HolonomyRadial.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Reflections 

### `iso_fix_high_smallEnergy`

 A positive orthogonal map fixing a hyperplane is identity. 

 # Extending frame tests along an interval 

### `fixing`

 A rotation fixing the angular directions is identity. 

### `extend_correct`

 Correct a plain extension with a `SpinGaugeGroup.split` factor so as to have
the prescribed coframe exactly. To check that the endpoint frame is
unchanged, use that the coframes agree tangentially there. 

 # Radial extension of annular frames 

### `extend_radial`

 Extend an endpoint frame to the whole annulus in a prescribed solder.
The compatibility hypothesis on the endpoint only uses tangential
directions. Configuration and equation supply a smooth connection
for the extension, and the equation specifies the solder on X. 
