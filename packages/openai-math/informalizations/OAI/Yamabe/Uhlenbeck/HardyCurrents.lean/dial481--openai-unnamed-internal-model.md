---
{
  "module": "OAI/Yamabe/Uhlenbeck/HardyCurrents.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/HardyCurrents.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/HardyCurrents.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Hardy estimate: currents, cutoff and pointwise inequality 


## The weighted Hardy-Dirac inequality, pointwise algebra

The key inequality is strict in the radial Hardy term because if the
square remainder vanishes and the Dirac equation holds, the radial Dirac
symbol must kill the vector. It still works when inserting a squared norm as
weight.


### `Jet`

 Algebraic bounds on the currents of the pointwise inequality.
`u,v,d` are squared norms of section, derivative, Dirac resp.;
`p` is the radial current (section paired with each derivative)
and `q` is the current in the divergence identity. The strict
gap 0.78 < 1 in `kato` drives our puncture estimate. 

### `estimate`

 Weighted Hardy-Dirac inequality. Here `x` is the radial multiplier
(position divided by radius squared), `t` the cutoff, `y` its gradient,
`w` an optional squared-norm weight, `dw` its gradient. `Q` is
the divergence of the current q, and in an application the sum of the
first two terms on the right is a divergence too. The forcing `f`
and error data are in squared units as in `Jet`. 

 ## Integrating a divergence inequality 

### `bound_of_diverg`

 Integrate a pointwise divergence inequality, without measurability
requirements on the quantities being estimated. 

 ## Radial cutoff with derivative control 

### `radial`

 Radial vector field. 

### `cutoffs`

 The derivative error bound is independent of the test compact. 

 ## Applying the Hardy algebra to fields on a punctured ball 

### `Currents`

 Abstract scalar assumptions behind the Hardy estimate. Everything
is on the scale of squared norms: `u` squared section, `v` squared
derivative, `f` squared forcing, `k` curvature bound. Also useful in
other settings, e.g. when `u` constant, as a standard Caccioppoli
estimate. No measurability required on `v,f,k`. 
