---
{
  "module": "OAI/Yamabe/Fredholm/SignLocalSystem.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/SignLocalSystem.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/SignLocalSystem.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A local system of signs

Over the good subset of the base (need not be open), identify nearby torsors
coherently. Packed convergence and section terminology, also for filters.
No bundled topology on a total space is needed.


### `SignBundle`

 Data for a sign local system. Use `SignBundle.Coherent` for the laws. 

### `Converges`

 Convergence in a local system along a convergent family in the good locus. 

### `ContinuousSection`

 Continuity over an entire domain. 

### `ContinuousSectionOn`

 Continuity over a subset. 

### `lc_constant`

 Locally constant on connected set implies constant. 

### `Chart`

 The triangle identity in the chart centered at `a`, as a germ at `b`. 
