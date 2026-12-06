---
{
  "module": "OAI/Yamabe/Gauge/ExactCone.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/ExactCone.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/ExactCone.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Inverse germ from an exact cone

`OperatorPair.QuasiIso` has an exact cone. Crucially this exactness splits in our
Fredholm context (`QuasiIso.rightInverse_cokernelCone`). We first prove these
linear facts, and then a nonlinear local solvability statement
(`inverse_germ`), with an extra parameter to allow us to perturb the
equations later.

Schematically: suppose we are comparing root problems for equations
`f` and `g` by `F` with `g∘F = b·f`; we are at a pair of corresponding
roots; the linearization gives a quasi-isomorphism. Choose a right
inverse `r=(R,S)` of the final arrow in the cone. To invert `F` on
nearby `y` in a gauge slice we solve

    f(x) = Rz,   F(x) = k.y + Sz

for `(x,k,z)`. Local existence and uniqueness by the implicit function
theorem. Now, if `y` (hence `k.y`) is a root, then

    g(F(x)-Sz) - g(F(x)) + b(x)Rz = 0.

By choice of `r`, the LHS has derivative identity in `z` at the
reference point. Thus `z=0` by implicit uniqueness, as needed
to lift the root (`no_error`).


### `cokernelCone`

 Last arrow in the mapping cone. 

### `QuasiIso.surjective_cokernelCone`

 On a quasi-isomorphism the last arrow is surjective. 

### `QuasiIso.bijective_cone`

 Cone inverse criterion used for local implicit function arguments. 

### `QuasiIso.rightInverse_cokernelCone`

 Surjectivity splits thanks to the Fredholm operator sitting inside. 

### `implicitWeak`

 Local continuous germ inverse for solving the equation at zero. 

### `no_error`

 A zero near the germ has zero error coordinate. 

### `inverse_germ`

 Weak chart for lifting solutions and controlling all near solutions that map to them. 
