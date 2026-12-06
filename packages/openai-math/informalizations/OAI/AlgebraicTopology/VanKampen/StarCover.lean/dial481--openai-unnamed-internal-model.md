---
{
  "module": "OAI/AlgebraicTopology/VanKampen/StarCover.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/VanKampen/StarCover.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/VanKampen/StarCover.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Fundamental group of a star

A star of open sets with possible multiple edges to each satellite. The sets interpolating the
edges will be disjoint components of the intersections. We give the universal mapping property
in groups, with specified base paths (see `OAI.AlgebraicTopology.VanKampen.UniversalProperty`).


### `stableLetter`

 Go out on the given leg and back on the preferred one. 

 Agreement of transports on overlaps. 

### `AgreesOnOverlaps`

 Transport agrees on an edge if its *whole pullback* to the overlap is equal (not just the one
basepointed homomorphism). 
