---
{
  "module": "OAI/Yamabe/Surgery/BlockGeometry/Germs.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockGeometry/Germs.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockGeometry/Germs.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Working at the limiting block stratification

We construct families indexed by `R` large (and the freely varying threshold D).
The topology of the blocks does not change, and we do not need a geometric
subdivision at every intermediate pin scale: we glue along the *limiting*
stratification of fixed block points. Every verification can be made separately
at interior points, face points, and corners with R large and the variable
point close enough (`near`).

Our formulas specify **ambient germs** along closed sets; this matters because
we later descend through seam maps identifying ambient neighborhoods. Agreement
on a region always means agreement of these germs (`Same`, `Agrees`).


### `near`

 With the first variable R large and second variable in K near z. 

### `on_map`

 Transport an eventual statement from the target chart. 

### `via`

 Transport from the source through a local homeomorphism. 

### `global`

 Compactness extracts the uniform eventual global conclusion. 

### `global_bound`

 Variant with an existential loss constant. 

### `Same`

 Agreement as ambient germs, uniformly in the threshold. 

### `Agrees`

 Limiting germ agreement. 

### `glue`

 Glue formulas specified at limiting points. 

### `agree_nbhd`

 Conclusion when formulas coincide for all parameters near z. 
