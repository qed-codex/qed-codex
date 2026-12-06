---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/VectorSections.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/VectorSections.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/VectorSections.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Vector bundle sections

The predicate `P.SmoothSectionWithin n f s x` literally asks for `SmoothWithin` on the vector of section coefficients
in local frame `P.frame x`; see `SmoothSectionWithin.smoothWithin` and `smoothSectionWithin_iff`. One can also test in any other regular
frame: `SmoothSectionWithin.coord`, `SmoothFrameWithin.smoothSectionWithin_iff`. Most operations work without hypotheses about the bundle:
the `RegularWithin` property that the bundle is regular is used only to derive locality (`SmoothSectionWithin.eventually`).
Other basic lemmas follow naming as in Space and Bundle.


 ## Basics 

 ## The trivial bundle 

 ## Changing frame 

 ## Locality 

 ## Module operations 

 ## Convenience simp lemmas for evaluating frame expressions 
