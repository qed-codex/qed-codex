---
{
  "module": "OAI/Yamabe/Clutching/FillingCharge.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/FillingCharge.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/FillingCharge.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Relative charge and gluing


 ## Connection in seam frame 

 Pull a connection along a seam-compatible inclusion, via an
isomorphism compatible with the framings. The seam connection agrees
strictly in these frames. 

 ## Independence of connection 

### `relativeCharge_formula`

 Relative charge formula using any C² connection.

Independence follows by transgression, Stokes applied to tube,
triangle law for integrated Chern-Simons on closed seam, and
simultaneous gauge invariance of Chern-Simons. 

 ## Additivity 

### `Fits.add_charge`

 Closed charge equals sum of relative charges. In applications,
the cap term is zero.

Use any smooth closed connection, pull and gauge to both sides of
fill witness. The seam connections in frame match, so boundary terms
cancel; the bulk terms add via change of variables (seam null). 
