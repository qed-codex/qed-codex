---
{
  "module": "OAI/Yamabe/Continuation/FrameSpanning.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/FrameSpanning.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/FrameSpanning.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Spanning a bundle by fixed probes: the frame argument

Generic algebra/analysis for verifying the scalar span criterion on sections.
Suppose that in a vector bundle with involution `s` we have a family of
invariant sections ("probes") generating each fixed fiber pointwise.
For finitely many probes `u i`, consider the fiber operator

`y ↦ y - s y + ∑ i, g (u i) y • u i`

(`g` a bundle metric). It is bijective if and only if the `u i` span
the fixed subspace. Thus, by compactness, there are finitely many probes
making this operator bijective on all fibers. Inverting on sections
gives continuous coefficient maps from fixed sections to scalar fields,
making the probe map split surjective as required.

The hypotheses on section spaces are packaged in `Frame.Sections`;
we verify them separately using the Sobolev spaces API.


### `Sections`

 Hypotheses on the section spaces. 
