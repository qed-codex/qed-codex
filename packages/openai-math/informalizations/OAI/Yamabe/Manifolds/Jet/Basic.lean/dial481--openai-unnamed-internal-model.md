---
{
  "module": "OAI/Yamabe/Manifolds/Jet/Basic.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Jet/Basic.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Jet/Basic.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Jet tactic

 This file equips the generic engine with strategies for
smoothness SmoothWithin. We automate composition and weakening (regularity and set).


### `pi_rule`

 Introduction into function spaces; eta-expanded conclusion to ensure
this rule only matches lambda bodies. 

### `weaken`

 Weaken regularity of the matched rule. 

### `finish`

 Finish inference and obtain proof (possibly weakened).
Most instances needed in SmoothWithin follow from simple metavariable matching.
Some diamonds require synthesizing missing instances before final unification. 

### `solve`

 Run the jet tactic on goals. 

### `jet`

 Smoothness automation. 

### `jet!`

 `jet` with stronger defeq (can be expensive). 

### `jet_all`

 Run `jet` on all goals with shared cache. 
