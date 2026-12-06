---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLogSpace/QueryModelBudgets.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLogSpace/QueryModelBudgets.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLogSpace/QueryModelBudgets.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `serialized_model_values_le`

 The serializer changes only two previously empty numeric ports. 

### `serialized_model_lengths_le`

 Physical serialized length caps also bound every pre-serialization word;
no numeric value is used as a replacement for a padded word length. 

### `produced_layout_scalars_le`

 Every literal packing scalar is read from the actual guarded bank.
This statement is independent of a supplied packing problem or layout. 

### `produced_ring_scalars_le`

 Nonempty-query precision, extension dimension and jet order are the
actual public bank outputs. Their values, rather than word lengths, control
all dense ring-array dimensions. 
