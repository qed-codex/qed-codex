---
{
  "module": "OAI/Yamabe/Surgery/BlockQuotientStars.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockQuotientStars.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockQuotientStars.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Local certificates for the closed block quotient

The stars have:

* one petal in the block interior
* two petals along a single-face seam
* a full developed fan of petals at a corner.

In all cases we check that the face identifications match the petal germs,
that petals locally tile after restricting to the closed blocks, and that
overlaps at a parameter are identified by the face gluings.


 ### Single-face seams 

 ### Corners

Take one developed point with zero momenta, and an entire fan.
Each member of the fan gives our petal map (develop, then sector
coordinates). The fan development theorem says the sectors of
the fan tile the normal plane. Doubled sectors in the exceptional
fan do not identify any centers, since deck is free.


### `developedSector_step_all`

 Compatibility with all incident seam generators, in either direction. 

### `developedSector_rel_center`

 Overlaps right on the corner are handled by walking around the fan. 

### `developedSector_rel`

 Near the center, any overlap of different petals at y in our developed coordinates lies
on a seam or on the corner itself, and is identified by the gluings. 

### `full`

 Every closed-block point now has a certificate. 

 ### Consequences for the corner charts 
