---
{
  "module": "OAI/Yamabe/Uhlenbeck/LpDefs.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/LpDefs.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/LpDefs.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Lp bounds without measurability assumptions

`LpBound μ p f C` bounds a possibly non-measurable field by a measurable
majorant of Lp norm ≤ C. Useful for vector bundle sections described via
arbitrary pointwise trivializations: asserting `MemLp` of the raw field
would not work. Avoids repetition of measurability side goals during
estimation; only when integrating do we need measurability.

The wrapper `UniformLpBound l μ p f` for a family asks for a single real constant C
which works eventually.


### `LpBound`

 Bounded in Lp by C (via an a.e. measurable majorant). 

### `UniformLpBound`

 Eventual uniform Lp bound. 

### `region`

 Ball about zero, punctured iff requested. 

### `InteriorLpBound`

 Interior-uniform Lp bounds on a ball (or punctured ball). 
