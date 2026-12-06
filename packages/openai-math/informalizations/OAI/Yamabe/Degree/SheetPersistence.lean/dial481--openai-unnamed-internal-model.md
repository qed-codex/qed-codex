---
{
  "module": "OAI/Yamabe/Degree/SheetPersistence.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/SheetPersistence.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/SheetPersistence.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Counting persisting sheets

The local inverses on root orbits will be produced separately using the IFT.
Here we combine them to get constant finite multiplicity under perturbation.


### `card_persists`

 If a finite multisection has a local inverse at each point, upper
compactness ensures the cardinal persists. `r` limits which fibers count. 

### `widespread`

 Quotient upper compactness plus stable local predicate. 

### `Branch`

 Branch of the inverse on roots at `(p,x)`, unique locally modulo gauge. 

### `covers_persists`

 The topological part of the persistence proof. A branch
through each point at the reference parameter ensures that if
root orbits are covered with uniform multiplicity, this remains
so under perturbation. 

 ## Signed counting once transverse 

### `Tracks`

 Fiberwise sign matching: enough to check this for one
representative, thanks to equivariance. 


## Persist quasi-isomorphism, orientation, and sheets in a family

This core of the argument takes the necessary slice geometry as input.


### `Perturbs`

 Holds after we lift the perturbation family. 

### `sign`

 Near each root of the initial source problem, at nearby roots in
the perturbed family we retain a quasi-isomorphism and moreover the sign of
the induced map is retained (computed in the given problem orientations).
Thus we can pull transversality and sign weight back from the target. 

### `branch`

 Local branches from the inverse germ. In a slice we can uniquely
solve for a preimage and intervening small gauge. The slice geometry lets
us conclude uniqueness on nearby root orbits. 
