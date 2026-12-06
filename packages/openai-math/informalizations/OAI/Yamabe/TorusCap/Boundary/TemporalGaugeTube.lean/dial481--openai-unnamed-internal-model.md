---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/TemporalGaugeTube.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/TemporalGaugeTube.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/TemporalGaugeTube.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Temporal gauge representatives

* temporal gauge representatives are C⁵ on the measurement slab.
* The temporal gauging construction intertwines arbitrary changes of
  gauge with tangentially-dependent (constant in time) changes of gauge:
  the new gauge is just restriction to the seam extended constantly.


### `GaugeEquivalence`

 Two fields related by a gauge on the measuring slab. 


# Size and changes of gauge

Given a change of gauge, the temporal waves match after undoing
one fixed tangential gauge: the change at the initial time.
When this matches the reference fields, this relation gives equal
sizes; it respects each covariant derivative entering the size and
the norm used to measure these.

Furthermore size controls the initial difference from reference.


### `temp_start`

 Temporal gauge gauge is based at the seam and does not change its tangential data. 

 ## Gauge invariance 

### `GaugeEquivalence.same_size`

 Comparing two changes of gauge that agree on the seam.
No assumption on action on references. 

### `size_local`

 Locality on the closed slab; handles irregular fields using the cut
in the definition of size. 


Transition from tubes to the fixed temporal slab. Helper lemmas for
regularity, flatness, and gauge invariance.

