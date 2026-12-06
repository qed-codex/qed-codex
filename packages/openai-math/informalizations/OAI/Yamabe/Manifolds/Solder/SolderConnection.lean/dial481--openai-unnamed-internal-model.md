---
{
  "module": "OAI/Yamabe/Manifolds/Solder/SolderConnection.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Solder/SolderConnection.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Solder/SolderConnection.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Soldered Levi-Civita connection

The tangent LC connection can be transported to the vector bundle via
solder. It then lifts to the structure group: because transport is
metric-compatible, pointwise the connection in the centered bundle frame
is skew, and the full action gives the lift. This connection is canonical,
characterized by making solder parallel.


### `SmoothGroupHom.dLie_skew`

 Infinitesimal action in an orthogonal representation. 
