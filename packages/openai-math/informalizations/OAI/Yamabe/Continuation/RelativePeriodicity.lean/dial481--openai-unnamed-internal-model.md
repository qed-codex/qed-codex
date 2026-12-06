---
{
  "module": "OAI/Yamabe/Continuation/RelativePeriodicity.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/RelativePeriodicity.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/RelativePeriodicity.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


For a continuous map E → X, compare Alexander–Spanier complexes on
X and E, locally on X. We give an application of detection on windows:
if E is contractible and X has cohomology of a point (resp. polynomial
on a degree-2 generator), and there is a neighbourhood basis of
contractible windows such that the cohomology of their preimages is
constant, then these preimages have no cohomology above degree 0
(resp. degree 1).

In the polynomial case, compare the complex on X (shifted) with the
relative cone for E → X by multiplication against a relative lift of
the degree-2 generator. By hypothesis this gives an isomorphism on
cohomology globally; thus by detection it does so also on windows.
This determines relative cohomology on windows, giving the result via
the cone sequence.


### `VanishesAbove`

 No cohomology above d. 

### `PolynomialGenerator`

 Periodicity by multiplication by a class of degree two. 

### `period`

 Left multiplication by a relative cocycle of degree two. 

### `period_exists`

 A relative generator giving a quasi-isomorphism. 

### `DiscreteCopy`

 Discrete copy. 

### `LocallyStable`

 Constancy of cohomology over windows with contractible bases. 
