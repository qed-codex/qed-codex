---
{
  "module": "OAI/Yamabe/Continuation/FixedLocusSplitting.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/FixedLocusSplitting.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/FixedLocusSplitting.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Splitting the fixed loci

Here we apply `LayerFamily.Comparison`, splitting each cost into two strata
(called the free and fixed strata). We work abstractly, assuming
a `FixedStratum` layer for the fixed stratum.


 ## Compactness of a family of layers 

 ## Splitting each layer 

### `IsSolutionOrbit`

 Solution in unrestricted quotient. 

 ## Cohomology in two tiers 

### `split_compare`

 Application of the middle theorem, given one ambient layer problem
per cost, the ambient compactness conditions, and partner existence. 
