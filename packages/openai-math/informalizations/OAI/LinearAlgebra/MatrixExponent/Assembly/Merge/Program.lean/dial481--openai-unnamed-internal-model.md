---
{
  "module": "OAI/LinearAlgebra/MatrixExponent/Assembly/Merge/Program.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/MatrixExponent/Assembly/Merge/Program.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/MatrixExponent/Assembly/Merge/Program.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Concatenating spans at one station

The channel and direction identify the new lane. The two ends of
each contact order old spans by the lane at the source. Exposed spans
retain their old relative order on each side.


 # Short labels for merging spans. 

### `distinct`

 On the destination side the source lane is unique by reciprocity. 

 # Matching the two ordered lists of spans on a contact 

 # Reciprocal contacts and payload offsets after merging 

### `Across`

 Every nonempty internal span crosses to a different host. 

 # Local pin bijections and table values after merging 

### `seat_ends`

 All offsets refer to the original source lane, including at a
destination with a different local lane enumeration. 

 # Merging the bundles of a loopless board 

 # Preparing the reciprocal channel array once per host 

 # Local relabeling after reciprocal channels have been computed 

### `record_net`

 Long-address comparisons are shared by all blocks. Per occurrence
only the old label and the short reciprocal array are copied. 


# Merged exterior payloads

Each old span is one fragment. At the sending end use the old order.
At the receiving end group by destination lane, then old lane. Both
lists name each fragment by its sending index.

