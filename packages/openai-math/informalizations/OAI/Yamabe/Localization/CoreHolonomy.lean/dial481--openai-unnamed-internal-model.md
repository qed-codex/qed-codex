---
{
  "module": "OAI/Yamabe/Localization/CoreHolonomy.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CoreHolonomy.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CoreHolonomy.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# From corridor and trail to holonomy power control



## From tap holonomies to core power control

Use global-frame holonomy on disk bundle. The corridor ends at a tap (slice).
To read tap holonomies in the periodic frame a twist occurs on the
first short loop. Homotopic loops at the core translate to powers.


### `NearbySliceHolonomy.of_periodic`

 Read periodic-frame holonomies in global frame. 


## Universal strip control constant


### `HolonomyConstant`

 Universal cost-to-holonomy constant. 


## Tap conversion

A corridor estimate concerns the two short periods on its terminal seam in
the periodic (untwisted) frame. Convert to global-frame holonomies in disk bundle
via a belt reference.


### `Samples`

 Enough to find a tap basepoint: small holonomy in the frame untwisted
from disk bundle. 


## Core control

Combines corridor transport with tap conversion and strip cost.



Pull a smooth solder to Euclidean source; no injectivity assumed.



The endpoint estimate.


 Core holonomy bounds from the estimates in the rescaled chart. 


# Core window via corridor and pocket

In both applications the corridor carries short holonomies to an outer
torus of the core region. Straight strips carry these to powers of core
holonomies. At the endpoints this region has fixed geometry; along the
path we first apply small energy regularity in physical pocket charts.

