---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/Basic.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/Basic.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/Basic.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Basic principal bundle calculus

API convention: `mul` stays with the kind of the left factor (SmoothFrameWithin * SmoothWithin, SmoothBundleMapWithin * SmoothBundleMapWithin).
Use `act` for SmoothBundleMapWithin * SmoothFrameWithin. Use `.inv_mul`, `.mul_inv` to compare frames (output SmoothWithin and SmoothBundleMapWithin
respectively). For SmoothBundleMapWithin one can also use `.inv`. `coord` explicitly gives SmoothWithin in other
frames. The group operations don't need good bundles at all.
`eventually` of SmoothFrameWithin, SmoothBundleMapWithin needs good bundles.

Statements written in pointwise form (`fun x => f x * g x`) or `∘` for pullback.


 ## Local predicates 

 ## Basic algebra 

 ## Pullback 

 ## Products and change of group 

 ## Smooth group operations 

 ## Eventual regularity and constructing good bundles 

### `RegularWithin.of_eventually_smoothFrameWithin`

 A single local frame suffices. 

 ## Agreement of bundles

For congruence (e.g., of raw connection formulas) it is useful to record when two
frames agree. `P.AgreesWithin Q s x` says the chosen frames at x agree near x within s, and
likewise at y near x. Thus it's a genuine germ condition. Use `agreesWithin_pull` e.g. to
identify pullbacks along two maps whose germs agree.

