---
{
  "module": "OAI/Yamabe/Localization/EnergySpliceCalculus.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/EnergySpliceCalculus.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/EnergySpliceCalculus.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Splicing calculus

The two cutoff lemmas, `Cut.current` for a local defect current
and `Cut.heat` for the global heat quantity, using Stokes and
integration of divergence respectively. The Leibniz rule produces
a controlled error `CurrentProductRule`.

We separate out the local product formula `GradientRule`, supplied in
the final file; this keeps the dependencies on Laplacian calculus
there.


### `Cut`

 Cutoff data used in the splice calculus. 

### `Cut.slip`

 If the Leibniz error is bounded by a multiple of the derivative norm,
recover the two slip criteria needed by the scalar calculation. 

 The cutoff of a local current. 

### `correction_dr`

 For a global current supported in the interior, the scalar coefficient of
its exterior derivative is an integrable correction of total integral zero. 

### `Cut.current`

 Extend a current by multiplying by the cutoff, producing a correction. 

 The cutoff on heat. 

### `GradientRule`

 Smooth divergence product formula used here. 

### `slip_grad`

 Leibniz error control in the heat correction. 
