---
{
  "module": "OAI/Yamabe/Clutching/BundleGluing.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/BundleGluing.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/BundleGluing.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Constructing bundles by gluing

Given framed bundles on the two sides of a smooth gluing, we build a bundle
on the whole space together with compatible frames and isomorphisms on
restriction to either side. This file treats general structure group;
a subsequent file addresses the prescribed projection of structure group.


 ## Local criteria 

### `ho_descend`

 Descending an isomorphism regularity claim. 

### `whole_unique`

 Compatible gluings with the same halves, tube frame, and identifications,
may have chosen different local frames on the whole, but the identity
between the resulting bundles is a smooth isomorphism. 

 ## Free choice of local bundle frames 

### `smoothBundleMap_of_transport`

 The isomorphism on a side is automatically smooth on its tube,
by compatibility of framings; outside the tube it suffices that local
frames were transported explicitly. 

### `choose_local_frame`

 Choose a local frame at a single center, respecting the
transport requirements for that center. On the tube we use the
given tube frame itself (normalized at the center); outside we use
the frame from the relevant half (transported by u or v). 

### `exists_whole`

 Bundle gluing with given tube frame and given compatible raw
identifications at every point. 

### `rebase_ok`

 Replace the whole bundle by a smoothly isomorphic bundle. 
