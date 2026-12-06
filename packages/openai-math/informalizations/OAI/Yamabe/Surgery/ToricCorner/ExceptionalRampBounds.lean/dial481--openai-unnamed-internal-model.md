---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/ExceptionalRampBounds.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/ExceptionalRampBounds.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/ExceptionalRampBounds.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Diagonal ramp geometry

In model coordinates z=x/s and speed d=d log s/d log y. We compute the
torsion and log-weight-gradient costs here. All derivatives are in the
frame scaled by s,y.



# Ramp estimates

All formulas are continuous functions on a fixed compact parameter domain,
except the coordinate z may be unbounded; we use exact tail identities in z.


### `target`

 Pointwise size objective. A common upper bound gives the requested
bounds for weight and its derivative, for Q, and for balance at scale y. 
