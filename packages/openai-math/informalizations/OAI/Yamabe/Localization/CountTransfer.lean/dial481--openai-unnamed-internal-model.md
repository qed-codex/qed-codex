---
{
  "module": "OAI/Yamabe/Localization/CountTransfer.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CountTransfer.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CountTransfer.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The path on the original manifold supplies compatible monopole equations on the exterior and on both closed fillings. Energy and holonomy estimates isolate the solutions used to transfer the degree across surgery. 


## Localized paths of metrics and equations

All data for a surgery comparison, on both closed spaces and exterior.
From `GeometricInput` we construct these at fixed parameters and variable large `R`;
at large enough `R` we obtain the conclusions needed for `CountTransfer.AdmitsTransfer`.


### `LocalizationParameters`

 Parameters fixed before the large depth parameter `R`. 

### `LocalizedPath`

 Data to be produced from `GeometricInput` for all sufficiently large R. 

### `LocalizedPath.endpointGeometry`

 Endpoint geometry on either closed space. 

 ## Equations on the exterior and both fillings 

### `retune`

 Interpolate the algebraic tolerance near the end of the path on the
pre-surgery manifold, down to the level needed for the endpoint theorem.
The nominal value `exp(-k.t₀)` suffices until the old exceptional corner
has been made standard. 

### `exists_localizedPath`

 Construct a compatible family of monopole equations along the geometric path.
We get compatibly framed rotation bundles on both sides of the cut, for
both slopes. The pre-surgery path has a prescribed cap coframe all along;
the transport of the metric ensures compatibility with this. 

### `eventually_exists_localizedPath`

 Quantifier order:
* Initial calibration parameters (chosen after the coarse bound A)
* Remaining geometry bounds (pocket model and C)
* Nominal tolerance, geometry slack
* Large depth parameter R
* GeometryPath and equations



## Endpoint geometries



## Transplanting costs

A local isometry carrying the illuminated region identifies the geometry
costs on that region. Thus we may transplant `Flat` (energy hypotheses for
releasing the guard) across replacing or cutting away a clean standard cap.


### `integral_match`

 Equality of integrals for invariant functions supported on illuminated overlap. 

### `transplant`

 Transfer flat costs from Y across replacing a dark cap. 


## Transplant flat costs across cap surgery



## Capture estimates

Energy, clamp and core-power bounds on the closed spaces (both slopes at surgery).


### `mass_left`

 Guard measurements match exactly between closed and exterior. 


## Localization implies the count transfer hypotheses


### `eventually_transfer_hypotheses`

 For any sufficiently tight guard radii, all sufficiently deep stages are ready
for the count transfer. 

### `count_transfer_hypotheses`

 The geometric hypotheses on the filling suffice to transfer the monopole count. 
