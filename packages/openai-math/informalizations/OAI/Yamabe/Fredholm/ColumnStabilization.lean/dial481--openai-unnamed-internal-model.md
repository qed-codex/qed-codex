---
{
  "module": "OAI/Yamabe/Fredholm/ColumnStabilization.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/ColumnStabilization.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/ColumnStabilization.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Column stabilization

First on the surjective locus, where determinant convergence should correspond
to convergence of oriented kernels, prove invariance under quasi-isomorphism and
column addition. Then for general Fredholm operators, surjectify by column addition.
The key step is independence of stabilization, proved using double stabilization.


### `KernelOrientationLimit`

 Convergence of orientations via kernel convergence on the surjective locus. 

### `kernelOrientationLimit_map_iff`

 Kernel convergence is invariant under quasi-isomorphisms converging on
kernel vectors. 

### `frameOrientation_kernelOrientation`

 In the surjective case, reading with rows `(r, id)` after adding
columns corresponds to first reading with `r`, then taking product with
the parameter orientation. 

### `ColumnTest`

 Convergence of determinant orientations by adding columns. 

### `test_kernelOrientation`

 After surjectivity has been achieved, further stabilization does not affect the
convergence test. 

### `test_map`

 Invariance of the kernel convergence test under quasi-isomorphisms and a
fixed linear change of parameters. 

### `test_indep`

 Independence of stabilization. 

### `iff_test`

 Characterization of determinant orientation convergence by **any**
stabilization. 

### `surjective_iff`

 On the surjective locus, convergence is equivalent to convergence of
kernel orientations under any continuous trivialization of the kernels. 

### `plus`

 Canonical orientations near an invertible operator. 

### `aug`

 Stabilization is continuous (and reflects convergence). The augmented
operators need not be surjective. 

### `doriCoherent`

 The determinant orientations form a sign local system over the Fredholm locus. 

### `map_joint_iff`

 Convergence is preserved and reflected by a family of quasi-isomorphisms.
It suffices that horizontal maps converge on convergent vectors for the domains,
and pointwise for the codomains. 

### `map`

 Transport by converging quasi-isomorphisms. 
