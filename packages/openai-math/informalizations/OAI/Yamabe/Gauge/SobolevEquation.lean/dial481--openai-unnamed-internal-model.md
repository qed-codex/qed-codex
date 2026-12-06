---
{
  "module": "OAI/Yamabe/Gauge/SobolevEquation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/SobolevEquation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/SobolevEquation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Monopole equation on Sobolev spaces

Global mapping properties, equivariance and derivative.


 ## Two general lemmas 

### `fderiv_val`

 Identify the derivative into a section space via evaluation. 

### `compact_of_remainder`

 If the nonlinear remainder factors through a compact operator,
the derivative differs from the principal part by a compact operator. 


## Local Sobolev regularity of the monopole equation

Semilinearity: after subtracting a linear principal operator at any smooth
reference connection, the residual maps mixed Sobolev germs to mixed
Sobolev germs **of the same order**, even as the equation and reference
connection vary in smooth families.

We use smooth families with *global* regularity throughout. Thus only
the input fields are germ-local.


### `eventually_VA`

 Mixed fields have C¹ regularity on slices locally. 

### `deriv_mix`

 Apply the fiber derivative of a smooth family of bundle maps. 

### `rest_apply`


Expansion of the remainder `rest` at `(A,0)` in spite of the different origin
`referenceConfig` for coordinates. The only extra principal term acts on a smooth
section `d`, the displacement of `referenceConfig` from `(A,0)`.


### `mixedSection_op`

 The full operator loses one derivative. 

### `lin_apply`

 Zeroth-order expansion of the derivative remainder. 

 ## Mapping properties 

 ## Compact remainder 

 ## Linearization 

 ## Equivariance 
