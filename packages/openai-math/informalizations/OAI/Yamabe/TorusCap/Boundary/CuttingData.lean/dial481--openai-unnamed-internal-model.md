---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/CuttingData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CuttingData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CuttingData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Interface for the cut-open comparison.

We compare a closed problem (already slice-fixed on the seam) and the endpoint of transmission
on the two pieces (where tangential trace matches). The completion includes high derivatives:
this comparison handles all normal-jet jumps, both in closed-solution detection and in matching
determinant signs and absolute degrees.


### `InteriorProblem.cut`

 Restrict group by a cut on gauge components. 

### `Rows`

 The two rows fit a commuting square over diagonal trace inclusion, with
cokernel identified with tangential trace via the difference. 

### `DegreeComparison`

 Conclusions for fixed row pair. 

### `Match`

 Match between closed and cut-open interior, along restriction on fields and gauges. 
