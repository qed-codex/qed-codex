---
{
  "module": "OAI/Yamabe/Uhlenbeck/LimitTransport.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/LimitTransport.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/LimitTransport.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# local limiting frames for small anti-self-dual energy

This transports both local estimates to manifolds. The local estimates of
`LocalCompactness` apply on balls in E4 (possibly punctured) with the background
rotation bundle trivialized and the solder normalized to identity at the
center of the problem. We choose such coordinates and frames, show the
hypotheses (including energy smallness) transform correctly, and transport
the output frames back. The conclusions are in the frame condition of
`ContractionData`, i.e., exhibiting gauges usable to build a smooth extension.
Here the gauges and configuration bundles must project to the prescribed
data on the rotation side.



## Normalizing coordinates

Given an invertible solder value at an interior point of a manifold, choose
an inverse chart centered there so its derivative is the inverse of that value.


### `norm_chart`

 Choose an inverse chart at `x` taking the given solder value to identity. 


## Solution packets for global compactness

Group inputs to the various transformations. There are two open sets:
the larger supports the equation coefficients, the smaller also
the solution. Thus all geometry remains smooth near the boundary points
of interest, while the solution itself may need regularization across them.


### `EquationSolution`

 Raw data for an augmented equation and solution. 

### `BoundedSolutionOn`

 Validity on opens s (coefficients) and u (solution). 

### `slice`

 Restrict all data to a parameter slice. 

### `Compare`

 A map preserving densities, for changing variables. 


## Energies

Lemmas on compact-set energies of solution packets, including for slices
of a continuously parameterized packet. The `Compare` certificate
(found later by covariance) is what we use to compare energies under
coordinate and frame changes.



## Transport to a normalized chart

We pull everything back along a chart, then trivialize the rotation bundle
and transport the packet by the corresponding bundle isomorphism. This is
done on general Manifolds manifolds (including parameter families as foliated
spaces) so that, in particular, energy density is pulled back as an actual
scalar on an entire parameterized open. That way we apply the same procedure
for both concentration-compactness and removal of point singularities.


### `lim_of_pull`

 Descend frame convergence through a local coordinate map. 

### `trivialize`

 Trivialize the rotation bundle using its frame at the chart center.
The rotation map (`SpinGaugeGroup.rot ∘ k`) extends smoothly on the larger open set;
only the combined bundle and lifted transformation need to be restricted
to the smaller solution domain for regularity. 


## local limiting frames

Both small-energy arguments now reduce to the local theorem, via the
transport and energy lemmas.


### `cell`

 Inputs to the local theorem on a ball, or a punctured ball.
Comparison map transports the energy bound. 

### `BoundedSolutionOn.lim_puncture`

 Across an isolated puncture, given small energy we have a limiting
frame. Only compact tests in the punctured domain are needed. 

### `lim_normal`

 On the normalized cloud chart, the gauges given at finite parameters
by the local theorem assemble into a gauge witnessing the frame condition.
This just uses that those parameters are isolated. 

### `BoundedSolutionOn.lim_cloud`

 Existence of a limiting frame at any interior point where energy
is small on a compact neighborhood. 
