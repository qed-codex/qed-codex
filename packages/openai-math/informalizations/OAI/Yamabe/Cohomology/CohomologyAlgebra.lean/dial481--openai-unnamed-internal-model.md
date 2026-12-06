---
{
  "module": "OAI/Yamabe/Cohomology/CohomologyAlgebra.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/CohomologyAlgebra.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/CohomologyAlgebra.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Alexander–Spanier cohomology algebra

- `H X`: shorthand for `(A X).H` (total cohomology);
- `(cochainComplex X).ClassHasDegree n`: homogeneous of integer degree n;
- `(A X).π n`: projector to degree n;
- `H.pull`, `H.σ`, `H.point`: as on cochains.

`(A X).cl` is the ℚ-linear class map (defined arbitrarily on non-cocycles).
`A.cl_mul`, `H.pull_cl`, etc. let one compute on cocycle reps.


### `desc`

 Descend any linear map killing boundaries and preserving multiplication
on cocycles. 

### `point`

 Evaluate on singleton strings. 

### `cochainComplex.local_exact`

 Cocycles are locally exact up to a constant. Primitive by inserting the basepoint
as initial entry. 
