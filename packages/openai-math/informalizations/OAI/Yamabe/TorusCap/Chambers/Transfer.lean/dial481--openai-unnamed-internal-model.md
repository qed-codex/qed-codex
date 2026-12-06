---
{
  "module": "OAI/Yamabe/TorusCap/Chambers/Transfer.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Chambers/Transfer.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Chambers/Transfer.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Certified arithmetic transport

## Certificate format for the lifted-alcove calculation

The wall law implies the following rule: if every sector except one
has the property "degree vanishes if defined", then that sector too
has the property. Our certificate builds a finite list of chambers
with this property. Some entries are initialized from degree-two
labels; each further entry uses one application of the rule to
earlier entries. This suffices for the degree-three goal labels.

Everything is checked in units 1/24 turn. We specify each chamber
by a single explicit interior sample (specifying also its floors).


 ## Small universal loops 

 ## Point checks 

 ## Wall checks 

### `sameWeight`

 Avoid relying on exposure of the library's sum-type equality. 

 ## WallTable 


## Lifted-alcove certificate

Found by searching walls at centers on the 1/12 grid and propagating the vanishing
rule. Only verification of the displayed data is needed.

Rows are in construction order. First comes the interior sample.
* leaf: gives an incident initial label.
* wall: center sample, simple axis, length and weights of string;
  current cut index in 0..length; list of sector row numbers in cut order
  (all but current already established).

Goal table indexed by (A,B,C,D) labels, each coordinate in increasing order.
Entry for the active label is ignored.



## Soundness of the lifted-alcove check; transport


 ## Samples to real chambers 

 ## Extracting a valid Wall 

 ## Soundness 


# Arithmetic transport


### `transport`

 Transport vanishing (if defined) to all non-active end labels.
The finite wall certificate lives in the implementation. 

### `active_transfer`

 Transport between active labels within a single chamber. 
