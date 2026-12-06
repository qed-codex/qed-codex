---
{
  "module": "OAI/LinearAlgebra/MatrixExponent/Spectral/Rule.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/MatrixExponent/Spectral/Rule.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/MatrixExponent/Spectral/Rule.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Local table expansions of simultaneous wire demands 

### `Packet`

 Each demand leg has a named bit. A summand may introduce independent
supply bits. Each local table reads only the incident bits. 


# Keeping the local factors of a wire identity

An existence proof can be used to choose a single basic gadget.
Composing gadgets needs the actual factors, since the label of a
derived table can only depend on its own local history.


### `Rule.congr`

 Change endpoint notation without transporting the factor array. 
