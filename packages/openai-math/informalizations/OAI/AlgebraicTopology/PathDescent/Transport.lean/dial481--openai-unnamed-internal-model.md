---
{
  "module": "OAI/AlgebraicTopology/PathDescent/Transport.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/PathDescent/Transport.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/PathDescent/Transport.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Van Kampen via path transport

Square operators give a convenient way to lift to geometric fundamental groupoid morphisms.


### `LoopGroup`

 Fundamental group *in path order*. 

### `PathClass`

 Read and paste arrows of the fundamental groupoid. 

### `Transport`

 The structure here will descend over open covers just like the usual formulation of the van
Kampen theorem by groupoid maps. No simple-connectedness hypotheses on the patches or gluing
regions. 

### `lift_eq`

 Transport on Paths is invariant under ordinary homotopies relative endpoints. 

### `eval`

 Transport on fundamental groupoid arrows. 

### `rep`

 Homomorphism out of the geometric fundamental group. 

### `coboundary`

 The elementary transport from a trivialization, useful when only the underlying graph should
be read. The `v` can be an arbitrary function. 

### `ofEval`

 Conversely, construct `Transport` from its paths (the image of a groupoid morphism). 

### `pull`

 Pull back along a continuous map. 
