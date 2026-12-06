---
{
  "module": "OAI/Yamabe/Continuation/LayerLift.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/LayerLift.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/LayerLift.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Stabilizing a layer of equations

Apply the lifting lemma to the product of the parameter and configuration
spaces. Gauge slices supply local sections and Fredholm augmentation gives
the derivative splitting.



# Stable lifting in one layer

The stabilized family admits a continuous lift preserving the prescribed data.


### `liftReg`

 Fill a compact family in parameter × configuration space by regular
solutions after extending the stage; agree by inclusion on solutions. 
