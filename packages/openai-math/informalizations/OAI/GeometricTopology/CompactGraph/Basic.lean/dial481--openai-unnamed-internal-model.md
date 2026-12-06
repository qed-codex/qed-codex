---
{
  "module": "OAI/GeometricTopology/CompactGraph/Basic.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/CompactGraph/Basic.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/CompactGraph/Basic.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Compact graphs for point-set algebra of handle constructions

All statements made by pasting such tiles avoid local/global transversality or
existence axioms. This file is just point-set topology.


### `CompactGraph`

 Homeo of compact subspaces given by its graph. Facilitates finite pasting. 

### `Enlarges`

 `p.Enlarges q` says the same mapping on every point of the latter graph. 

### `Agrees`

 Pasting via compatibility of ALL shared points, in both directions. 

### `agrees_compare`

 Can paste if both extend a common mapping of exactly the join. 

### `ofImages`

 Construct from any pair of maps defined on the same compact parameter set, with
source and target hitting exactly the right cells, even if the parametrization is singular
as long as equalities match. 
