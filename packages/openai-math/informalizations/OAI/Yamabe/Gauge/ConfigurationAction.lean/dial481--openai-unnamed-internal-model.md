---
{
  "module": "OAI/Yamabe/Gauge/ConfigurationAction.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/ConfigurationAction.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/ConfigurationAction.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Linear actions on section spaces

Suppose a group with smooth-space structure acts linearly on raw sections.
To get a smooth representation on Sobolev sections, i.e. a homomorphism
to the general linear group smooth in operator norm, it suffices to check
mixed regularity of one family of sections: namely the action as both group
and Sobolev section inputs vary.

This follows from the local/global mixed regularity criterion, and from
joint smoothness implying operator-norm smoothness for a family of linear
maps, by taking a partial derivative.


 ## Linear actions on section spaces 


# Construction of the Sobolev gauge actions

First package the induced linear representation (at the same Sobolev
level). It suffices to know the representation formulas on raw sections,
and that they are mixed as families when gauges and sections are mixed.

Both linear actions of interest then arise by pullback along smooth gauge
level change. The derivative of level change is compact, giving compact
infinitesimal orbit maps for those representations.

Build the full affine action using the shift furnished by gauge action
on the reference configuration. The orbit velocity formula descends
from its raw version since bounded evaluation commutes with differentiation.


 ## Same-level representations 

 ## Shift 

 ## Velocity formula 

 ## Output representation 


# Gauge action on Sobolev configurations and outputs

Smooth affine action and smooth representation, respectively.


### `configurationAction`

 Gauge action on configurations. 

### `exists_configurationAction_rep`

 Linear part extends to gauges of one less derivative. 

### `outputRepresentation`

 Gauge representation on the equation space. 
