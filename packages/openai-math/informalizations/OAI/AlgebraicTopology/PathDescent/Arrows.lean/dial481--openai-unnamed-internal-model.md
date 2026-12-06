---
{
  "module": "OAI/AlgebraicTopology/PathDescent/Arrows.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/PathDescent/Arrows.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/PathDescent/Arrows.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Fundamental group in path order, rebasing lemmas 

### `basedLoop`

 Basing nomenclature: take an arrow observation `x→y` and parents at the same base `o`, and
report the loop. 

### `pathClass`

 Turn an element of the path-order group into an arrow. 

### `mk`

 Turn an arrow into an element of the group. 

### `mapLoops`

 Map of fundamental groups, opposite convention (encoded using actual opposite group).
The lemma `map_apply_pathClass` identifies the arrow behind its output. 

### `changeBasepoint`

 Change base **backwards** along an arrow `x → y` in the fundamental groupoid. 

### `mapBasedLoops`

 Include a based loop using the indicated basepoints and path. 
