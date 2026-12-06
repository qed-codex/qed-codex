---
{
  "module": "OAI/Yamabe/Elliptic/FirstOrderBasic.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/FirstOrderBasic.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/FirstOrderBasic.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 ### Shared helpers 

 ### Operator algebra 

### `firstOrder_mul`

 Order-zero multiplication (application of a bundle morphism). 

### `of_eq`

 Replace an operator if it agrees on C¹ germs. 

### `left`

 Operator on left input component, ignoring right component. 

### `familyOn`

 Constant family on a set. 

### `family`

 Constant family. 

### `va_slice`

 Restrict a parameter-dependent section to a slice. 

### `of_eq`

 Replace a family if it agrees on C¹ germs. 

### `pre_const`

 Precompose with a fixed bundle morphism. See also `.pre` (Family). 

### `compose`

 Reparametrize along a smooth map. 

 ### Linear algebra 

### `rankOne_induction`

 Induction by writing a map as a sum of rank-one terms. 

### `symbolLift`

 Lift a symbol to a linear map on first derivatives. Defined without
hypotheses; agrees on elementary tensors for the symbol of an operator
(`FirstOrder.symbolLift_apply`). 

### `symbolBilinear`

 Bilinear repackaging of the symbol. 

### `opMap`

 Apply an operator to the columns of a matrix of sections. The derivative
simply extracts the linear map when the function is linear. 

 ### Locality and linearity 

### `congr`

 Locality. 

 ### Symbol and `opMap` 

### `sym_unique`

 At each point, the symbol is determined by the operator on smooth germs. 

### `symbolLift_apply`

 Characterizing equation for the lifted symbol. 

### `leibniz_clm`

 Coordinate formula, or matrix-valued Leibniz rule. The field `g` takes
values in matrices of columns in `P`; `w` takes values in vectors. 

 ### Expression in frames 

### `opMap_smooth_fixed`

 Applying a smooth operator family to a fixed smooth matrix of sections. 

### `frame`

 Expression in frames and coordinates, with smooth coefficients.

The frames in source and target are `g` and `k`; used with `φ` a
local chart. 
