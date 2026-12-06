---
{
  "module": "OAI/Yamabe/Localization/CoreCurvature.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CoreCurvature.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CoreCurvature.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Curvature cost and sweeps on physical pockets



## The constant solder for the physical coreModel



## Curvature cost on the core box

Large-parameter bookkeeping: combine scale-independent regularity of a
fixed family with ambient energy control to bound size times squared
sweep length-scale.


### `SweepBounds`

 Regularity estimate adjusted to pocket sweep scale and available energy. 


## Physical run

Unpack a witness to the pocket geometry. Apply core sweeps and bookkeeping.


### `CoreEmbedding`

 Witnesses to a physical pocket, at one instant in the path. 


## Matched equations imply Euclidean candidacy

A match gives a rotational frame change. Using any combined frame provided
on this chart (later pulled from the cap), we lift the rotational frame to a
combined one; then transfer the solution and pointwise density.



## Physical equation match

Use a single fixed smooth Euclidean family across hot and cold stages.
In cold stages synthesis at the fixed tolerance T remains valid despite
the change of ambient tolerance because the local equation is ordinary.



## Producing the trail on physical pockets

Apply the budget in `CoreEmbedding`, using the equation match and curvature energy.

