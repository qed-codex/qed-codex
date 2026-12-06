---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/Rigidity.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/Rigidity.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/Rigidity.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Implementation of principal bundle rigidity by patch upgrades.


### `patch`

 On a compactum K, suppose that for each point one can locally
add goodness to any admissible candidate (preserving its goodness locus).
Then get a solution over K. Points where goodness already holds at the
starting candidate can be skipped (assuming localness there). 

### `mixing`

 Total endpoint-preserving interpolation to 1. Smoothness only
needed at inputs (r, 1). The global kernel and endpoint properties make
it usable to correct an existing partial stabilization, even though it
may be wild away from the slice. 


# Local rigidity of a family of principal bundles

 Near `{t₀}×K`, K compact, a principal bundle family
admits a stabilization: an iso to its `t₀` slice which restricts to the
identity there. For bundles projecting to a fixed bundle along a structure-group
homomorphism we obtain an iso trivial on the projection factor. The stabilization
can be arranged to agree near a relative set with prescribed data.

