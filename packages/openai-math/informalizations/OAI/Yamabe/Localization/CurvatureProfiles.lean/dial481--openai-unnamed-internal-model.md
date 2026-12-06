---
{
  "module": "OAI/Yamabe/Localization/CurvatureProfiles.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CurvatureProfiles.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CurvatureProfiles.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Energy accounting and curvature size classes



## Small energy bookkeeping

A compactness principle: under a qualitative local continuity conclusion
for bounded-energy sequences, energy smallness implies pointwise smallness.


### `SmallEnergy`

 Energy bound on all compact subsets of a domain. 

### `smallEnergy_limit`

 A light sequence with a well-defined local limit can't stay bounded
below at the center. 

### `unit_threshold`

 Uniform pointwise threshold from local compactness. 


## Leakage estimate

Localize the ambient damped energy estimate (with loss of SD energy where
the coefficient χ is positive). On cold balls χ vanishes. On hot balls,
pay the volume of the ball for this loss.



## Compactness to regularity, with rescaling

Abstract format: a family of classes of curvature size functions.
For a given equation these are witnessed by smooth solutions with
bounded spinor.


### `CurvatureProfiles`

 CurvatureProfiles of candidate curvature size functions on a domain. 

### `ScaleInvariantEstimate`

 Uniform small-energy estimate at arbitrary scales, parameters in
compacts. 

### `Bounded`

 Compactness conclusion at unit scale. 


## Curvature sizes from solutions


### `curv`

 Ambient curvature cost density. 

### `CurvatureRealization`

 CurvatureRealization that d could be curvature size at x, via solution fields z. 

### `cand`

 CurvatureProfiles of curvature sizes coming from solutions on the trivial bundle. 
