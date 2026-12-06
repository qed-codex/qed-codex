---
{
  "module": "OAI/Yamabe/Clutching/BackgroundGluing.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/BackgroundGluing.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/BackgroundGluing.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Bundle gluing over fixed background data

The structure group G comes with a smooth homomorphism onto H
and a smooth section (for some of the statements it would suffice
that the section be smooth near the identity).
We show how to glue over an existing gluing diagram for H-bundles.


### `ExtendedFrame`

 Projection having a smooth section through the identity. 

### `choose_identification`

 Choose compatible raw identification on a side. 

### `correct_frame`

 Correct a frame upstairs to project to the desired frame downstairs.
At points already projecting correctly there is no change. 

### `exists_glue_over`

 Given compatible sides, glue over the background. 

### `exists_glue_over_of_right`

 Given whole and right side (and identification), lift the left side. 

### `exists_glue_of_right_unframed`

 Given whole bundle (without frame), right framed bundle and
identification, lift a gluing, assuming extension of frames. 

### `rebase_over`

 Rebase a gluing over the background to an isomorphic whole bundle. 
