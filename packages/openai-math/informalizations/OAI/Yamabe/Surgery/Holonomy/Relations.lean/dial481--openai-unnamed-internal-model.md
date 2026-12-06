---
{
  "module": "OAI/Yamabe/Surgery/Holonomy/Relations.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Holonomy/Relations.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Holonomy/Relations.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Assembling the topology

We read off all necessary word relations in the path presentation and assemble the
recognition proof.

* Condense the group calculation in terms of weight relations.
* Non-peripheral relations from the path presentation. (See the imported file
  for the two peripheral relations.)
* Exterior facts.
* Apply the simple connectivity criterion to the double filling.



## Killing the weight system

Bridge from the path presentation's block and jump labels to the group presentation
in the seed. Polarizing all seams first→second reverses the last three
seam generators; otherwise this is the manuscript presentation literally.



## The non-peripheral relations

Apply the path presentation at interior points of seams to get the fiber and
base relations, and at ordinary corner basepoints to get the vertex
compatibility relation.



## Exterior facts

We are in M₀, looking at the exterior: complement of the two original cores.
This section puts points into the exterior. The assembly will transport the set
along markings and use these facts just in M₀.



## Simple connectivity and recognition

Work in M₀ to read off all flat holonomy by the path presentation, but assuming
pullbacks across both twisted tubes extend. This kills all such holonomy
by the weight relations. Thus the simple connectivity criterion for
the twice surgered manifold applies.


### `tube`

 The second surgery's tube expressed in the marking by M₀. 

### `simplyConnected_filling`

 Every flat discrete connection on the double filling admits a horizontal section. 
