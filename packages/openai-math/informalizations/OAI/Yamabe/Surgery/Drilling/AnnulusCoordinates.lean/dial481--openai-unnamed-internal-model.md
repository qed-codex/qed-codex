---
{
  "module": "OAI/Yamabe/Surgery/Drilling/AnnulusCoordinates.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/AnnulusCoordinates.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/AnnulusCoordinates.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # The local half lift
Generic interface for both the flat identification on the cap and the
outer holonomy corridor formulas.


### `Lift`

 A choice of half in cap coordinates over an incoming parametrization. 

### `back`

 Corresponding raw-coordinate lift. 

 Pullback identities allowing local equality of compositions. 

### `Lift.presents`

 Twisted almost Kähler presentation in incoming coordinates by lifting. 

 # Rotation to a single-valued coframe
We use `swivel` both on the cap and in cylindrical coordinates.


### `wave`

 Phase, angles in turns. 

### `swivel`

 Convert the raw output coordinates to cap convention,
including an angle to account for the choice of half lift. 

### `rotate_match`

 Read metric and orientation through change of coframe. 

### `Lift.flat`

 Rotate from the lifted raw coframe to the flat corner coframe. 
