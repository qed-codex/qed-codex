---
{
  "module": "OAI/Yamabe/Degree/ClusterPersistence.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/ClusterPersistence.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/ClusterPersistence.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Persistence of isolated clusters 


## Isolating tubes

A topological lemma used to perturb compact isolated clusters despite uncontrolled
noncompactness elsewhere. If solutions have a local compactness property, an isolated
compact cluster extends (uniquely as a germ) to such a cluster at nearby parameters,
with upper semicontinuity jointly. We do this also for externally-parametrized clusters,
e.g., when perturbing a path of equations.


### `Capture`

 All solutions in a neighborhood are in the given cluster. 

### `Cluster`

 An upper-compact isolated cluster at one parameter. 

### `Tight`

 A local compactness property: there exist arbitrarily small neighborhoods in which
all solutions belong to a controlled upper-compact cluster. This cluster need not be
isolated! 

### `Carrier`

 Candidate controlled subfamilies, to union. 

### `extend`

 Persistence of compact isolated clusters for small changes in parameter. 


## Local parameter-compactness for equations with left parametrices


### `tight_graph`

 Writing every solution as a graph evaluated at some compact-moving parameter
gives local compactness. 

### `tight_equation`

 If an equation admits a left parametrix at the center, it has the local compactness
property needed for the tube lemma. Indeed, with parametrix c and compact remainder L, at a
solution y of f(q,·) we have (cf - L) y = - L y. The LHS is locally invertible, and the RHS
lies in a compact set. Here we center the linear term at x. 


## Applying the tube lemma in the gauge quotient

We find tight neighborhoods upstairs via slice and parametrix, transfer to the quotient,
apply the abstract tube lemma, then transfer back to isolated solution sets upstairs.



## Orientations of persistent clusters

Off-solution orientation data, as a germ, behaves equivariantly over the
free quotient. Reorient by straight-segment transport (segments are good
near base solutions). This local data suffices: nearby, thanks to compactness
and equivariance, one has germs everywhere along the perturbed cluster.


 First uniqueness, simpler. 

 Gauge invariance of orientation data as a germ. 

 Straight-line reorientation 

 The deformation theorem 
