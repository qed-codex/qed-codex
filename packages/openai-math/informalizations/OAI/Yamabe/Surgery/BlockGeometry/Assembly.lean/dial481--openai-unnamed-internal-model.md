---
{
  "module": "OAI/Yamabe/Surgery/BlockGeometry/Assembly.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockGeometry/Assembly.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockGeometry/Assembly.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `shrink`

 Choose a slowly shrinking overlap cutoff, keeping an eventual existence
result known individually for each fixed cutoff. 


## Transition across the first edge, in corner coordinates



## Seam compatibility of the assembled geometry

We extract this using compactness at the limiting first face, applying the
toric fit near corners and thick seam fit elsewhere.


### `fits`

 Agreement up to sign across seams, as ambient germs. 


## Transferring estimates to raw blocks

Everything but the Hardy estimate is invariant under coordinate changes:
we use product coordinates on block interiors, edge and sector coordinates
on the thinner strata and their neighborhoods. For Hardy we have specific
chart transfer theorems.


### `tiny_bound`

 Small weighted torsion as measured on test vectors gives an
Twisted almost Kähler bound (in particular the P bound). 

### `side_at`

 Side estimate at a single point. 

### `corner_at`

 Corner estimate at a single point. 

### `BulkBound`

 Uniform estimates at all points using the bulk recipe. 


## Uniform estimates

Given transfer lemmas, take the estimates from the corner, seam and limiting
bulk constructions into the glued recipe. We have one global weight bound,
but can allow the secondary bounds to be local on standard charts; we use
compactness for those.


### `Control`

 Estimates, including ramp alternative. 


## Completing the package


### `Parameters.finish`

 Any compatible choices give the block package. 

### `block_construction`

 Choose the constants. The toric overlap cutoff can be taken to shrink
since it only appears in a hypothesis with individual R thresholds. 
