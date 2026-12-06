---
{
  "module": "OAI/Yamabe/TorusCap/FlagEuler.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/FlagEuler.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/FlagEuler.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Euler coefficient for the boundary flag

For an exterior group comparison whose quotient is the product of flags from
some active factors, and a stabilizing equation with one character per active
factor, get an Euler certificate of power-of-weight multiplicity. We treat
weights with magnitude m = 1 or 2 on their own factor, zero on other active
factors. This covers root rows (m = 2), and at one-wall matter jumps also
the extreme matter row.


### `FlagSide.eulerLine`

 Euler comparison for one character row. 
