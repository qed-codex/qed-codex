---
{
  "module": "OAI/Yamabe/Continuation/InvariantCocycles.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/InvariantCocycles.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/InvariantCocycles.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Making a cocycle simultaneously invariant

Algebraic ingredient in surjectivity of cohomology pullback for abelian deck
covers where translations admit equivariant chain homotopies to the identity.
See `exists_invariant` and, for the application to Alexander–Spanier cochains, `invariant`.

Here is the idea. For an abelian deck group D, write M for the rational Alexander–Spanier
cochains upstairs. Think of M as an injective module: we use only that
systems of pure difference equations (g-1)b = z_g solvable after embedding
into the coinduced module are solvable already in M. This is given by a
diagonal evaluation trick using the sheet labels of the first points of Alexander–Spanier
tuples.

For a cocycle c, `step` makes c invariant under one more g, modifying it by
the coboundary of a cochain invariant under everything that already fixed c.
Indeed, equivariant homotopy gives a cochain z (also invariant under all
those h fixing c) with d z = (g-1)c. In the case c has infinite orbit under
g, we integrate z by solving (g-1)w = z, (h-1)w = 0. These can be solved in
the coinduced module by ordinary recursion along g-orbits on D/Stab(c)
(we use chosen integer-valued heights on these free orbits), so can be
solved in M. In the finite orbit case we use rational averaging instead.

How to iterate such a step through possibly infinitely many elements?
We want (g-1)b satisfying d ((g-1)b) = (g-1)c simultaneously. The strong
compatibility of `step` is precisely what ensures values of (g-1)b need
not be disturbed once attained. Then at limit stages, realizing the stable
values of the differences by a single b again reduces to doing it in the
coinduced module; there we take pointwise "limits" (`limitDifferences`).
`allDifferences` organizes this using Zorn's lemma.


### `IntegratesDiff`

 Consequence of being a summand of a coinduced module. For a system of
equations `g b - b = z`, if there is a solution in `D → M` for the
right-hand sides `x ↦ x z`, then there is a solution in `M` itself. 

### `limitDifferences`

 An arbitrary "limit" preserving differences that eventually stabilize. 

### `heights`

 In the nonperiodic case, choose origins in the ℤ-orbits. 

### `recursion`

 Bi-infinite recursion. 

### `step`

 Successor step: arrange invariance of `c` modulo a coboundary `d w` for one
new `g`, choosing `w` itself invariant under all `h` already stabilizing `c`. 

### `allDifferences`

 Zorn on difference constraints. A partial solution `a` solves the `g`-constraint
whenever `P g (g•a-a)` holds. Seek a solution to all constraints, assuming any
one extra constraint can always be solved by modifying `a` compatibly (preserving
the values of differences where `a` is already a solution). 

### `exists_invariant`

 An action of an abelian group on a rational cochain complex whose cochains
are a summand of a coinduced module, such that each element acts equivariantly
chain homotopic to the identity, leaves representatives of all cohomology classes
strictly invariant. We use just the weaker difference-solvability hypothesis
`hd` and the consequence `hom` of equivariant chain homotopies. 


# Labeling sheets


### `central`

 The kernel of a locally trivial covering homomorphism is central in a
connected covering group. 

### `labels`

 Equivariant (not continuous) labels with finite range near each point. 

 # Applying invariant representatives to Alexander–Spanier cochains 

### `integrates`

 Integrate the differences by diagonal evaluation: use the label of
the first point to select the translated cochain. Local finiteness allows
us to check the required identities simultaneously near each point for
all the labels occurring there, despite potentially infinitely many sheets. 

 # A complementary degree-one observation 

### `one_injective`

 Pullback for an open surjection with connected fibers is injective
on degree-one Alexander–Spanier cohomology: upstairs primitives of pullbacks are constant
on fibers, so descend. Stated for homomorphisms for convenience. 
