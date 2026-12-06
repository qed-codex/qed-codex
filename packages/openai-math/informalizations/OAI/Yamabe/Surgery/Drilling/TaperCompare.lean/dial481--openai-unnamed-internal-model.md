---
{
  "module": "OAI/Yamabe/Surgery/Drilling/TaperCompare.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/TaperCompare.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/TaperCompare.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Comparing profile germs

Every taper germ (at positive radius) compares to one in the fixed family
R=1 by an elementary radial reparametrization and two angular rescalings.
Either the scaling is favorable for curvature cost, or the model germ is
the nonnegative scalar curvature cigar.

This file is just functions of real variables. The geometry file interprets
`Comparison` as a local homothety.


### `Comparison`

 A germ comparison with `R=1`. The last field gives:
* radial line element agrees with z times the model radial line element at g(x);
* torus matrix agrees with d times the model torus matrix;
* blends agree and so do meridian lengths (either radius was unchanged, or
  both lengths are 1 by cigar collar).

Scaling angular coordinates by z and z/d thus matches metrics up to z.

