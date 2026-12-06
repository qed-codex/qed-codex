---
{
  "module": "OAI/Yamabe/Continuation/StratumInduction.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/StratumInduction.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/StratumInduction.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Cohomology by induction on strata


 ## Restrictions to regular strata 

### `higherStrata`

 Closed set of codes ≥ k. 

### `SupportedBelow`

 Support on codes ≤ k. 

### `RegularSupport`

 On codes ≥ k, support has code k and is regular. 

### `RegularSupport.slice`

 Fiber support control needed by trace cut and killing via PD. 

 ## Positions and their transport 

### `SupportedClass`

 A compactly supported cochain of degree n whose coboundary is supported
in the regular stratum 0 and has nonzero trace there. 

### `exists_extension`

 Extend using Alexander–Spanier extension with local support. 

### `SupportedClass.susp`

 Transport along a move. 

### `SupportedClass.away`

 On sufficiently high codes db has no support. 

 ## Lowering the bound on support by a correction 

### `SupportedClass.lower`

 Excision of support from codes ≥k + 1 using compactly supported
primitive on M(k + 1). 

 ## Induction through the strata 

### `step`

 Suspension along a move (chosen to kill a class), then correction. 

### `stabilize_supportedClass`

 If k bounds the support's codes, we can put the position in ready form for k. 

### `trace_zero`

 The induction on strata theorem. If a compactly supported cochain of degree n
has coboundary supported in the regular stratum 0, then the trace there
of this coboundary vanishes, as if there were no lower strata. 
