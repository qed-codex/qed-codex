---
{
  "module": "OAI/Yamabe/Continuation/BundleComparison.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/BundleComparison.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/BundleComparison.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The associated bundle with fiber a second topological group. 

### `AssociatedBundle`

 Associated bundle: `(X × T) / G`, diagonal action via `i` on the right. 

### `associatedBundle_frame`

 The associated bundle is locally a product, by applying the
principal frame and absorbing the group coordinate. 

### `kernel`

 When `i` is locally split, divide first by its kernel. 

### `second`

 If `i` lands in the kernel of `q`, the associated bundle maps to the second base `Y`. 

### `hom_box`

 Trivialization of a continuous homomorphism by a local section. 


# Comparing via the associated bundle

Given a principal `G`-bundle `X → B` with contractible total space,
another model `q : T → Y` (a locally split topological group homomorphism)
with contractible total space and AS-acyclic base, and a continuous
homomorphism `G → ker q` which is a homotopy equivalence,
we show that `B` too is AS-acyclic.

The associated space `W = (X × T)/G` maps both to `B` and to `Y`.
* `W → B` induces an isomorphism: locally a product with `T`.
* For `W → Y` work locally over `Y`, say over `V` with section of `q`.
  Compare with `X × V → V`: a map `X × V → W|V` is induced by
  `X × V → X × T` along this section. This comparison is an isomorphism
  too: test it locally over `B`. There it is, in suitable charts, just
  the given homotopy equivalence times identities.

The locality here uses stalk comparison for flabby complexes, via `cohomologyEquiv_local`.

