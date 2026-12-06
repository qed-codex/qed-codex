---
{
  "module": "OAI/Yamabe/Sobolev/ConeSymbol.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/ConeSymbol.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/ConeSymbol.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A one-sided inverse for gradients: symbol estimate

Fix a smooth amplitude supported on a compact set of inward directions in a
halfspace. Translate a function by `t v`, multiply by the amplitude at `v`, and
integrate over `v` and `0<t<1`. This operator gains one derivative and can
reconstruct a function locally from one-sided gradient data.

Here we estimate the cosine and sine multipliers. For fixed `t` the smooth
average kills frequencies ≫ 1/t by integration by parts. Integrating
`C/(1+t‖n‖)²` gives `C/(1+‖n‖)`.


 ### Multiplier identity on absolutely summable series 

### `KernelConditions.synthesis`

 Multiplier action. `c` and `s` are synthesis of diagonal cosine part
and reflected sine part at `x`. 

 ### FTC along rays 
