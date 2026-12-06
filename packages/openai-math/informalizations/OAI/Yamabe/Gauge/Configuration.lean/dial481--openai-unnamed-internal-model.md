---
{
  "module": "OAI/Yamabe/Gauge/Configuration.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/Configuration.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/Configuration.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Sobolev configurations

A configuration in `ConfigurationSpace B m` is stored as its deviation from a reference
`referenceConfig B`: a default smooth connection and zero spinor. Thus `ConfigurationSpace B m` is
simply the Hilbert space of Sobolev sections of the configuration bundle.
Use `configuration` to get the actual (raw affine) configuration.

Typically the equation has source `ConfigurationSpace B (m+1)` and target `OutputSpace B m`.


### `referenceConfig`

 Reference configuration. 

### `configuration`

 Actual field represented by this Sobolev configuration.

By contrast `z.val` (or function coercion) is the deviation from `referenceConfig B`. 

### `configDifference`

 Deviation from reference. 

### `toConfigurationSpace`

 Pack a configuration; 0 if not Sobolev. 

### `trilinearLocus`

 Configurations with trilinear spinor nonzero as a section. 

### `freeLocus`

 Configurations with both trilinear spinor and charged spinor nonzero.

Freeness of the gauge action here will be proved under further assumptions. 
