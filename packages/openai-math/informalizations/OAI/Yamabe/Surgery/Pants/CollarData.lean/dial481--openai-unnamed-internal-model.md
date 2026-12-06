---
{
  "module": "OAI/Yamabe/Surgery/Pants/CollarData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Pants/CollarData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Pants/CollarData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Collar coordinates 

### `mark`

 Angular origin measured in turns from the midpoint of the front
cuff segment, chosen to put ear 0 at the half turns. 

### `cAngle`

 Angle on panel b if positive-edge Fermi coordinate is t. 

### `cuff`

 Darboux coordinates at cuff i; valid on |p|<width.
Second coordinate is turns. Use cuff_panel to compute. 

### `depth`

 Smooth signed boundary coordinate near cuff i.
Band membership is simply `depth i y < width`. 

### `seamChart`

 Ear i runs in the second coordinate from cuff i+1 to cuff i-1.
The closed surface portion has |x.2|≤1/4. 

### `dev`

 Small angle displacement in the ear-cuff corner. 
