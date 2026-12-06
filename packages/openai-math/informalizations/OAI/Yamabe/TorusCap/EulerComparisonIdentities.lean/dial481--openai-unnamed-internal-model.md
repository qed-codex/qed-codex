---
{
  "module": "OAI/Yamabe/TorusCap/EulerComparisonIdentities.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/EulerComparisonIdentities.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/EulerComparisonIdentities.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Euler law

For the finite-dimensional flag case, use compactness to lift
a deformation from downstairs, then choose the extra equation
conveniently. The explicit section on the flag manifold now
ensures regularity in flag directions and computes the degree
multiplier.



## Compactness after flagging

H\G compact implies that upstairs quotient maps properly to
downstairs quotient. Thus after adding any row we have an upstairs
island over the downstairs island (also for families).



## Rows realizing the Euler section

If on each orbit in S, in some choice of base point, the added row
is exactly the model section, its zero set is positively transverse
in vertical directions. More precisely:
* the vertical derivative at every zero is a positive identification
  of the gauge quotient with V, in the sense of `Rotate`;
* on each orbit there are exactly N zeros up to the new gauge group.


### `Realizes`

 On each orbit, in some gauge, our row is the model section. 


## Extending the model section

On finitely many free orbits one can extend the model section to a
smooth row on all of X, equivariant under H. Use a slice near each
orbit to pull back the section and then invariant cutoffs.



## Euler law

* Arbitrary oriented problem downstairs, arbitrary row upstairs.
* Deform downstairs to a transverse problem, lifting the deformation
  and changing the row at will.
* Only finitely many orbits remain downstairs; choose the row to
  realize the Euler section on them.
* Then apply the regular vertical derivative case.


 ## Comparison theorems 
