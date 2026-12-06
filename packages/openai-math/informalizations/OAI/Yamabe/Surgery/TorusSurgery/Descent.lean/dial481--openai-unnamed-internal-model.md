---
{
  "module": "OAI/Yamabe/Surgery/TorusSurgery/Descent.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/TorusSurgery/Descent.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/TorusSurgery/Descent.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `extend`

 Extension across the cores. On a small neighborhood of each missing
point, the given section and a flat trivialization differ by a constant
on the punctured part (by thinness). Thus that trivialization after
adjusting the constant supplies an extension. Compatible by density. 

### `simply_after_two`

 Simple connectivity after two surgeries reduces to a calculation
of holonomy on the exterior in the original manifold.

`A` gives the flat transport on the exterior. Pullback along each of the
new tubular charts extends as a flat connection even on the filled core.
For convenience, we use an `A` defined even on the core (identified by the
markings), so the pullbacks are just `pull` everywhere.

