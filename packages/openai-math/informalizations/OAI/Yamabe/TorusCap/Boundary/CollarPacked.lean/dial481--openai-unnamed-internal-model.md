---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/CollarPacked.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CollarPacked.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CollarPacked.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Choosing an affine origin

An absolute configuration whose restriction is zero on a seam
neighborhood exists: extend the zero local configuration by a cutoff
(that is, patch connections). This eliminates a shift term from the jets.


### `jets_of_linear`

 A linear formula for variation jets also determines absolute jets. 


# Physical and packed configuration jets

By packaging variations (using the solder), we're really just looking
at jets of sections of a bundle associated to the structure group.
This produces an explicit model for the jets. Surjectivity will follow
jointly for all jets, and restriction to pieces can also be analyzed in
this picture.

