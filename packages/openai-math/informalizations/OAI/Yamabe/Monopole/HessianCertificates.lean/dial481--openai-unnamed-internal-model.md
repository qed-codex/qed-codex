---
{
  "module": "OAI/Yamabe/Monopole/HessianCertificates.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/HessianCertificates.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/HessianCertificates.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A small checker for inequalities between quadratic forms

This file defines the computation; correctness is proved in `PositivityCertificates`.
The checker uses dyadic interval arithmetic with denominator `denominator` and
a sparse representation of linear/quadratic forms. It verifies a strict
PSD inequality by subtracting an explicit sum of squares to leave a
quadratic form with provably small coefficients.


### `DyadicInterval`

 Interval with midpoint `(p−n)/den` and radius `r/den`. 

### `RealCoefficient`

 `none` represents exactly zero. 

### `Form`

 Polynomials; monomial tags are sorted during additions to capture cancellation.
Tags are pairs (`lower key`, `upper key`); linear forms ignore the upper key. 

### `sq`

 Square uses `(m + f)² = m (m + 2f) + f²`; fast because linear forms are sparse. 

### `residual`

 Subtract squares of linear forms to leave small coefficients. 

### `check`

 True if `p` plus `1/16` times squared norm has passed our PSD test. 


# Interval formulas for Hessians

Coordinates and actions as in `Yamabe.MomentMap`, evaluated formally to
produce bounds on the quadratic forms of interest. The output consists of
`base` (all three orbit models) and `sharp` (side estimate for the regular model).


### `ComplexInterval`

 Complex interval. 


# Certificates

Columns of approximate Cholesky factors. Each column is a sparse list
of pairs (row index, coefficient scaled by `2^22`) in the real basis
indexed by `xr`, `xi`. Top-level entries ordered as in `W`, real coordinates
first. Numerical Cholesky on the forms (including the reserve) evaluated
in floating point suffices to find these; only exact kernel checks are used.

