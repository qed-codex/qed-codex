---
{
  "module": "OAI/AlgebraicTopology/SimplexHomotopy/FaceRelations.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/SimplexHomotopy/FaceRelations.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/SimplexHomotopy/FaceRelations.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A face relation with unique horn fillers gives compatible relations on a simplex boundary. 


# Alternating-sum shell law

For the topological application (HE of simply connected closed smooth homology sphere), we need a
small part of Hurewicz argument. Develop a purely algebraic way of obtaining the boundary law
on the first not-yet-known-to-vanish sphere-map classes, then show it in genuine singular chain
geometries in another file. Following thoughts of Kan horn proof but using `Face` classes with
honest relative topological homotopy.

`ShellRelation Y k` for a *fixed k*, entries at `0,1,..,k-1`. The assumptions on the filling relation
must be proved (not typeclass inference). Missing one index can be filled uniquely. A complete
graph on k+1 vertices with a label in Y at each edge and each vertex relation reads all other
vertices in natural order skipping self (so exactly the simplicial high horn). Axiom-like
requirement: any such graph with all rows except one filling, that last row automatically fills. No
$k$ assumed yet. Also filling for degenerate prescriptions, which have 2 adjacent common values
and all others zero.

Derive operation at **every** block of 3 consecutive entries, gives group law. For k≥4 the group
law is commutative, and filling $\implies$ alternating sum equals zero in that group. We use this
to make deduction about existence of rel-bd nullhomotopy from homological equality in later files
(not general statement relating to Mathlib's cube homotopy groups).

