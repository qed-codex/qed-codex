---
{
  "module": "OAI/Yamabe/Monopole/QuaternionBasic.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/QuaternionBasic.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/QuaternionBasic.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Unit quaternions and their Lie algebra

Concrete coordinate convention Z,X,Y ←→ i,k,j.


### `ImaginaryQuaternion`

 Axis space of imaginary quaternions / infinitesimal Sp(1).
Axes `Z,X,Y` correspond to `i,k,j` as quaternions.


### `quat`

 Axis coordinates `Z,X,Y` as imaginary quaternion, on basis `i,k,j`. 

### `im`

 Imaginary quaternion part, in axis coordinates. 

### `Sp1`

 The group of unit quaternions. 

### `i`

 Quaternionic unit i=Z. 

### `j`

 Quaternionic unit j=Y. 

### `k`

 Quaternionic unit k=X. 

### `qa`

 Quaternion projection a for q=a+bj. 

### `qb`

 Quaternion projection b for q=a+bj. 

### `ofAB`

 A pair of complex coordinates of unit norm viewed as a unit quaternion. 

### `diag`

 Inclusion of the standard maximal torus. 

### `qmat`

 Fundamental complex doublet representation at the quaternion algebra level. 
