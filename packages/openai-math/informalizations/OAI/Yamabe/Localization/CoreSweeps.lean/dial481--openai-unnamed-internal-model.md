---
{
  "module": "OAI/Yamabe/Localization/CoreSweeps.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CoreSweeps.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CoreSweeps.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Geometry and sweeps



## Core ball geometry and straight strips

The pocket at tangential scale h. Centers in a bounded box; uniform
injective-ball radius linear in h. The short periods y and z swept
straight to twice-a and b have straight physical lifts in this box.


### `short`

 The period a·y+b·z, based at o. 

### `target`

 At the core this represents p.nat times a and b. 


Straight sweeps at both endpoints via polar annulus chart.



## Straight sweeps give cheap homotopies

Cost density is curvature size times both speeds. Conditions on a
covering map, a limit on its speed scale and pointwise curvature control
give homotopy bounds over both endpoint and path application.


### `BoundedHomotopies`

 Homotopies from short loops to core powers with bounded cost density. 

### `end_threshold`

 A threshold for pointwise curvature, sufficient that every
endpoint sweep is cheap. 


## End slices and paths


### `angular`

 Tangential solder restriction along a constant-radius slice. 


## Trails from core to seam

The input for holonomy control is a cheap sweep with a corridor attached to
the sweep's starting slice. Attachment is metric-independent and only
requires matching solder on angular directions.

