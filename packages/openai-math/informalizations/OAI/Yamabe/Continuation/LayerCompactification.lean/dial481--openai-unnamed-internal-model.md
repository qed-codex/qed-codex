---
{
  "module": "OAI/Yamabe/Continuation/LayerCompactification.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/LayerCompactification.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/LayerCompactification.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `EquationLayer`

 A path problem on one stratum; we work on the quotient of `U`. 

### `index`

 Virtual dimension with time parameter, no forcing parameters. 

### `eval`

 Equation in layer, at stage and parameter. 

### `Configuration`

 Configuration quotient restricted to `U`. 

### `Regular`

 Regularity with all parameters allowed (also defined away from solutions). 

### `roots`

 Solutions in `U`, time parameter only. 

### `LayerFamily`

 Countably many layer problems on a common parameter set.
Observations topologize the compactification of their union. 

### `SolutionSpace`

 Solutions across all strata, forming a coarse compactification. 

### `j`

 Inclusion of a layer. 

### `SolutionSpace.observe`

 Read off parameters and observations. This defines the topology on `Z`. 

### `ProperFamily`

 Topological assumptions at each stage. 

### `SolutionSpace.cfg`

 Read a solution's orbit in a specified stratum. 

### `SolutionSpace.eq_of_config_eq`

 Extensionality at fixed stratum. 

### `ProperFamily.isEmbedding_config`

 Embedding the stratum into the parameter × configuration space. 

### `M`

 Regular locus in stratum k. 

### `pq`

 The map to the parameter × full configuration quotient,
used to give the regular locus oriented charts. 

### `jr`

 Inclusion of regular solutions. 

### `enlarge`

 Pass to a larger stage via zero section. 
