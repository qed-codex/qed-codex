---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/SectionTests.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/SectionTests.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/SectionTests.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Finite-dimensional section tests

A hom section is regular iff its values on a regular frame of the source
are regular. One can also test against all regular sections of the
source, or test regularity of a vector section by all dual sections.
These are local tests: near a point in a bundle's chosen frame. Hence
they do not require bundle regularity (`RegularWithin`).

