---
{
  "module": "OAI/Yamabe/Cohomology/LocalGenerators.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/LocalGenerators.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/LocalGenerators.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Positive local generators, trace and signed count



## From positive local generators to global trace

Relative to a spread of compactly supported cochain spaces, we formulate
an orientation via 'local generators': a local generator at a point is a fixed normalized choice
of top compactly supported class, supported at the point, generating locally.
We prove abstractly that local generators yield a trace by patching traces on top
cycles. No chain/simplicial model or orientability covers are needed.

This section is independent of the geometric realization
of local generators.


### `Fundamental`

 Over this open, compactly supported cohomology has one generator,
represented by any local generator. 

### `generate`

 The local generators and boundaries span all top cycles on every open. 


## Positive local generators and signed count


### `exists_localGenerator_chart`

 Every positive chart gives a local generator. 

### `finite_add`

 Additivity for a cochain supported on finitely many points when its germs
can be split off individually. 

### `exact_point`

 A coboundary comparison supported at one point can be proved in
an open neighborhood. 

### `extend_near`

 Local extension preserving control on support. 


## Compatibility of local generators at the same point



## Applying abstract trace gluing to Alexander–Spanier


### `Oriented`

 Proof obligation for Alexander–Spanier trace construction. 


## Transferring local generator computations

