---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/SobolevSpace.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/SobolevSpace.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/SobolevSpace.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Global Sobolev spaces at high integer regularity, definitions.


### `SobolevSection`

 Sobolev predicate. Agrees with the local Sobolev predicate in
our range (high order, valid bundle, compact base); see
`Bundle.sob_iff`. A fallback makes the predicate define a Hilbert space
even in unsupported cases. 

### `SobolevSections`

 Sobolev space with a noncanonical Hilbert norm and continuous evaluation.
Subtype-like: `u.val : X → E`, `u.property : V.SobolevSection m u`.
Linear operations pointwise by definition. 

### `toSobolev`

 Pack a section; zero if the predicate fails. 

### `lower`

 Lowering map (or zero if undefined). 

### `pullSobolev`

 Pullback (or zero if undefined). 

### `mapSobolev`

 Map on Sobolev spaces induced by a section of Hom (or zero if undefined). 

### `sumSobolev`

 Pair, totalized. 

### `splitSobolev`

 Split, totalized. 
