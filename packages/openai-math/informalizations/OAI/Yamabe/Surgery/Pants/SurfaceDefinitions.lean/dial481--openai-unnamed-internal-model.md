---
{
  "module": "OAI/Yamabe/Surgery/Pants/SurfaceDefinitions.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Pants/SurfaceDefinitions.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Pants/SurfaceDefinitions.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Doubling the Klein hexagon: definitions

`Pants` models an open pair of pants with three marked closed cuffs.
It has a compact core bounded by the cuffs, plus short open collars
beyond the cuffs. This slight extension permits working throughout with
manifolds without boundary. Concretely it consists of two copies of
`Klein.half` glued along their boundary (the three negative edges);
here `half` already extends across the positive edges. Likewise the
compact core consists of two copies of `Klein.hex`.

To implement the double and get its topology economically, use a pair
of graphs over `half` coinciding precisely on the negative edges. The
graphs do *not* define the smooth structure. That will use two charts:
"panels" extending the two sides across their negative edges by
hyperbolic reflection.


### `Pants.height`

 Fold height distinguishing sides of the double. 

### `Pants`

 Open extension of a compact pair of pants. 

### `Pants.coordinate`

 Projection onto the model half. 

### `side`

 Front (`false`) or rear (`true`) closed half. 

### `edge`

 Negative edge (doubling seam) with label i. 

### `core`

 Compact pair of pants. 

### `W`

 Extended chart domain: allow overrun along any negative edge. 

### `panel`

 Panel chart on W. Direct projection on half; reflected projection to the
other side beyond a negative edge. 

### `symm`

 Panel permutation symmetry. If `f`, also exchange sides.
Here σ acts on edge labels by i ↦ σ i. 
