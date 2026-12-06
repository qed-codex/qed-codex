---
{
  "module": "OAI/Yamabe/Sobolev/Atlas/SectionGenerators.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/Atlas/SectionGenerators.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/Atlas/SectionGenerators.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A partition of unity and local frames over torus charts express Sobolev sections as sums of localized Fourier expansions. 


A finite generator of a high Sobolev space.
Choose a finite atlas of coordinates valued in tori, and frames.
The generator of sections pulls back tuples in Modes, multiplies by
a partition of unity and sums. For varying exponents it is given by
the same formula; upon pullback by embeddings in equal dimension
it restricts to the generator for the pulled back atlas.

