---
{
  "module": "OAI/Yamabe/Surgery/Hardy/OppositeSeams.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Hardy/OppositeSeams.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Hardy/OppositeSeams.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Opposite seam bridges

Through the exceptional corner we can move between the blocks at
moderate metric cost in two ways: with a sign flip or without. Use
both seam bands:

* false → true at 2→7, without flip;
* true → false at k→5, with flip.

In each case use paths starting just on the seam and running normally
to it; we can vary that start point in a three-dimensional region of
fixed coordinate volume. Use the ribbon measure calculation for both
blocks (the change of seam parameters preserves measure).


 ## Rays into the two sectors 

### `ray`

 Radial paths in either momentum direction (second if i=true). 

### `patch_domain`

 The little corner avoids the slit (away even from the slit band
in the second pants of each reordered block). 

 ## Joining at the seams 
