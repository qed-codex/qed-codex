---
{
  "module": "OAI/AlgebraicTopology/HomotopySphere/PolyhedralExtension.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/HomotopySphere/PolyhedralExtension.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/HomotopySphere/PolyhedralExtension.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# ANE-type extension for a compact map into a manifold

Useful for proving contraction via finite carrier approximation. All spaces appear with
standard topologies; for a closed subset of a (T2,Normal) space, charts in the target and real
Tietze suffice, using a finite patching argument if the subset is compact. We deliberately prove
this only for target covered by open partial homeomorphisms to real planes.



# Polyhedral-domain contraction maps out of any acyclic simply connected target
Use the compatible homotopies on standard simplices; no triangulation assertion needed! Domain
here is a finite "subcomplex" of a simplex: every point in it lies on a closed face contained in
it (possibly a vertex). This builds coherence at **all** intersections in arbitrary finite dimension.

