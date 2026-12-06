---
{
  "module": "OAI/Yamabe/Index/DoubletSymmetries.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Index/DoubletSymmetries.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Index/DoubletSymmetries.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Multiplicity two witnesses on matter

| gauge factor | J | K |
|-|-|-|
| A | i_B i_C swapD | j_C i_D |
| B | i_A i_C i_D | j_A |
| CD | i_A i_B i_D | j_A |

Here `J` is an involution, `K` an element of the lifted gauge group. Both
commute with that gauge factor, but they anti-commute with each other. Thus the
gauge representation on matter at each gauge factor is duplicated (both eigenspaces of J).


### `swapDoublet`

 Swaps the two charged components. 

### `J`

 Quaternionic-linear involution distinguishing the two copies at a gauge factor. 

### `K`

 Gauge element interchanging the copies. 
