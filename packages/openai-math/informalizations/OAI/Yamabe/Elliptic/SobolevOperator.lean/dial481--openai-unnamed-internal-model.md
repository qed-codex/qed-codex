---
{
  "module": "OAI/Yamabe/Elliptic/SobolevOperator.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/SobolevOperator.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/SobolevOperator.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Sobolev theory of a differential operator

For mixed regularity, use the local expression (`leibniz_clm`) in a frame.
Spatial differentiation has cost one derivative; all other operations
preserve mixed regularity, since the operator coefficients are smooth.

This implies the desired global statements (on compact base) quite easily.
We use the bridge between Mix and smooth families with values in H.

If zero symbol, compactness follows by factoring as an order zero operator
followed by a compact inclusion.


### `sm_action`

 On a family, unrestricted parameter set. 

### `FirstOrderFamilyOn.mix`

 The operator acts on mixed-regularity families of germs. 

### `FirstOrderFamilyOn.sobolevOperator_smooth`

 Smoothness of the Sobolev realization of a smooth family. 

### `FirstOrder.sobolevOperator_apply`

 Pointwise action of the Sobolev realization. 

### `FirstOrder.sobolevOperator_compact`

 Compactness for zero symbol. 

### `FirstOrder.sobolevOperator_compact_sub`

 Compact difference for two operators with the same symbol. 
