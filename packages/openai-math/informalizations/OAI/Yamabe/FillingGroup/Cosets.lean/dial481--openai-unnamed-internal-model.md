---
{
  "module": "OAI/Yamabe/FillingGroup/Cosets.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/FillingGroup/Cosets.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/FillingGroup/Cosets.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Generation of the filled group

We use a right action on an arbitrary set to follow a short chain of
forced coset equalities. The four cyclic translates collapse when the
corner slope is imposed. This bypasses the longer open-exterior subgroup
enumeration and only applies to the specified closed filling.


### `top_of_short`

 The extra corner relation makes the subgroup from the four-cosets argument
equal to the whole group. The calculation uses only the stated relators. 
