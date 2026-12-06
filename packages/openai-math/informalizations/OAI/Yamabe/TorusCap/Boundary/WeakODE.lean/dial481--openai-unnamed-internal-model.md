---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/WeakODE.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/WeakODE.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/WeakODE.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Recovering Banach ODEs from weak tests

For families over a topological space, prove joint continuity and
strong time derivatives, starting with the equation tested on a
separating family at a dense set of parameters. Also provides `derivative_pair`
for parameter derivatives of Hartley coefficients.


### `joint_of_weak`

 Joint continuity from horizontal continuity, compact containment,
and a bounded weak vertical derivative over dense parameters. 

### `derivative_of_weak`

 Upgrade weak vertical derivatives at dense parameters to genuine
derivatives at all parameters when both sides are jointly continuous. 

### `derivative_cf`

 Differentiate a Hartley coefficient along the time interval. 

### `derivative_pair`

 Differentiate a Hartley coefficient pair along time. 
