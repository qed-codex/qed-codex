---
{
  "module": "OAI/Yamabe/Surgery/Klein/BasicDefinitions.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Klein/BasicDefinitions.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Klein/BasicDefinitions.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Regular right hexagon and collar coordinates

Klein model background for the pairs of pants in blocks. Work in a
Euclidean coordinate plane with symmetric linear coordinates `q`:
the hyperbolic plane occupies the elliptical disk `D` and its metric
is `g`. The three positive edges (`q i = 1`) of `hex` face out along
the cuffs; we double along the three negative edges. `half` includes
an open collar along the positive edges of fixed width 1/8.

Each edge yields an oriented Fermi coordinate system: `tf` for the
positive edges, `te` for negative. The inverse maps `fc` and `ec` go
from (momentum p, angle t) coordinates to Klein model points, and
are defined globally (they map the plane diffeomorphically onto `D`).
p increases inwards and the corresponding edge is parametrized by
p=0, |t| ≤ 1/4. The metric in these coordinates is
dp²/(p²+C²)+(p²+C²)dt². Here C is twice the edge length.

The explicit formulas are obtained in Lorentz coordinates. For cuff i,
`S` is the signed spacelike coordinate along the inward normal (p=C S),
`H` is the timelike coordinate using the edge midpoint as origin,
and `Y` is the other spacelike coordinate
(-√(1+S²) sinh(C t)).

