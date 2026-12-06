---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/DegreeComparison.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/DegreeComparison.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/DegreeComparison.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Closed-to-transmission joint

Specialize the abstract trace-slice comparison.



# Closed-to-transmission joint

Degree comparison through a partial gauge fixing at the boundary.


### `joint`

 Compare closed and transmission degrees and get orientation reflection.

Here `t` indexes the boundary flat. `c` is the closed problem, `e` the exterior,
`p` the cap; `cfg` and `gau` are restrictions. `U` is the closed **island**
and `V` the transmission **guard**.

* `hm`: compatibility from closing the transmission seam.
* `hext`: any gauge component includes an exterior-supported gauge.
* `hin`: any closed solution has a boundary-Coulomb representative
  restricting into the guard.
* `hout`: such representatives are in the closed island, with small trace. 
