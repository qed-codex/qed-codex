---
{
  "module": "OAI/Yamabe/Clutching/GaugeEquivalence.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/GaugeEquivalence.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/GaugeEquivalence.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Filling respects and reflects equivalence

Generic version in terms of a smooth group homomorphism ρ with a continuous
section. Isomorphisms are continuous and project to the identity. On the
left side, the discrepancy at the seam, measured in tube frames, should be
nullhomotopic. On the whole space after gluing, it is the discrepancy over
the right side (measured in the chosen identifications with a trivial bundle)
that should be nullhomotopic. We glue continuous isomorphisms across the
seam by matching values, and extend null maps from seam to right side using
the tube.


 ## Extension of null maps 

### `extend_nil_over`

 If f is in the kernel, arrange the extension in the kernel too,
by composing with a continuous retraction. 

 ## Continuous gluing 

 ## Comparing discrepancies 

### `compare`

 On the seam, isomorphisms of the sides agree (when transported to whole)
iff they have the same expression in tube frames. 

### `whole_left`

 From equivalence of marked whole bundles, get equivalence on the left. 

### `choose_right`

 Given an equivalence on the left, find a null cap automorphism whose
values on the seam agree with it after transporting both to whole. 

### `left_whole`

 From equivalence on the left, get equivalence of marked whole bundles. 
