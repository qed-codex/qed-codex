---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/CollarCompatibility.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CollarCompatibility.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CollarCompatibility.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Composition helpers for pull-and-gauge operations

For example, a collar restriction followed by a global pullback in fact
transports along the composite base map and composite change-of-frame.
If those composite maps are *known on the collar*, we can compute the
result there. We need this to identify the left/right restrictions after
cutting as simply the cut fields restricted to a half tube.


### `DomainMap`

 A smooth base map with smooth gauge for transport from Q to P. 

### `passQ`

 Pull and reframe an equation. 

### `passX`

 Pull and gauge a configuration. 


# Compatibility of collar restriction with framed inclusion

A collar restriction has the base map `t.embedding` along with gauge `fr⁻¹`.
A gluing inclusion has its own gauge, and the gluing compatibility
laws say composing first with the collar restriction just gives the
collar map and gauge of the glued manifold, on that half of the tube.
Therefore these compositions induce the same transport of equations
and configurations there.


### `DegreeComparison`

 A bundle map compatible with the collars. Used for left and right inclusions. 
