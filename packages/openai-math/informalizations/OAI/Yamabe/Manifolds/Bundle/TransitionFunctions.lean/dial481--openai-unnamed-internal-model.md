---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/TransitionFunctions.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/TransitionFunctions.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/TransitionFunctions.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Two-chart principal bundles from a transition function. 

### `clutch`

 Transition u on the overlap of s with a second open t.

The s frame is our raw (generally discontinuous) reference frame 1.
The t frame is the function u⁻¹. Our transition convention is thus

    s frame = t frame * u

where the multiplication is in G (geometrically the right action on frames). 
