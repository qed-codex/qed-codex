---
module: "src/Formalism/ThetaLiftIndependence/ThetaOrbitSums/OrbitSum.lean"
declarations: ["Formalism.ThetaLiftIndependence.orbitSum"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "85e7f79ee495f54410b544eb7bd8a4d60a92f32f72a21667791dda2cbd476e07", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module lies in the namespace `Formalism.ThetaLiftIndependence`. It contains a single theorem, `Formalism.ThetaLiftIndependence.orbitSum`, whose statement is the proposition `Formalism.ThetaLiftIndependence.OrbitSum`. There are no module-level variables or assumptions; the theorem is a closed proof of the universal proposition `OrbitSum`.

The theorem is written with `open MulAction in`, so inside its statement and proof the `MulAction` namespace is opened. The proof also begins with classical logic. The proposition `OrbitSum` quantifies over types in `Type` (universe 0): the group `H`, the acted-on type `X`, and the field `k` are all in `Type`, not in arbitrary universes. The group `H` is assumed finite, `X` is assumed finite, and `k` is assumed a field of characteristic zero.

## D1. `Formalism.ThetaLiftIndependence.orbitSum`

The theorem `Formalism.ThetaLiftIndependence.orbitSum` has type `Formalism.ThetaLiftIndependence.OrbitSum`. Unfolding `OrbitSum`, it states the following.

Let `H` be a type with a group structure and a `Fintype` instance, so `H` is a finite group. Let `X` be a type with a `Fintype` instance and with a multiplicative action of `H`, so `X` is a finite `H`-set. Let `k` be a field of characteristic zero. Let `F : X → k` be a function invariant under the action, meaning

$$
F(a\cdot x)=F(x)
$$

for all `a : H` and all `x : X`. Then, in `k`,

$$
(\operatorname{card}(H):k)^{-1}\sum_{x:X}F(x)
=
\sum_{o\in X/H}
\bigl(\operatorname{Nat.card}(\operatorname{Stab}_H(\operatorname{out}(o))):k\bigr)^{-1}
F(\operatorname{out}(o)).
$$

Here:

- `X/H` is the orbit quotient `MulAction.orbitRel.Quotient H X`, whose elements are the orbits of the action.
- `Quotient.out o` is the chosen representative of the orbit `o`.
- `MulAction.stabilizer H (Quotient.out o)` is the stabilizer subgroup of that representative.
- The left cardinal is `Fintype.card H`; the right cardinal is `Nat.card` of the stabilizer subgroup. Both natural numbers are cast into `k`.
- The right-hand sum is a finite sum over the orbit quotient; the statement uses `finsum`, and because `X` is finite the quotient is finite.

The theorem has no explicit parameters of its own: it is a proof of the closed proposition `OrbitSum`. The variables `H`, `X`, `k`, and `F` are introduced by the universal quantifiers inside `OrbitSum`, with the assumptions `[Group H]`, `[Fintype H]`, `[MulAction H X]`, `[Fintype X]`, `[Field k]`, and `[CharZero k]`, followed by the invariance hypothesis on `F`.

### Proof

The proof introduces arbitrary `H`, `X`, `k`, and an invariant function `F`, and works classically. It first rewrites the finite sum over the orbit quotient as an ordinary finite sum, using that the orbit quotient is finite because `X` is finite.

Next, it uses the canonical equivalence between `X` and the disjoint union of the orbits of chosen representatives, `MulAction.selfEquivSigmaOrbits H X`, in the appropriate direction, together with `Fintype.sum_equiv`, to rewrite the sum over `X` as a sum over pairs consisting of an orbit `o` and an element of the orbit of `Quotient.out o`. It then splits this sigma-type sum using `Fintype.sum_sigma`, and distributes the scalar factor $(|H|)^{-1}$ over the outer sum using `Finset.mul_sum`.

The problem is thereby reduced to proving the equality separately for each orbit `o`. For a fixed orbit, the invariance hypothesis shows that `F` is constant on the orbit of `Quotient.out o`: every element of that orbit has the form `a • Quotient.out o`, so its value under `F` equals `F (Quotient.out o)`. Therefore the inner sum over the orbit is the cardinality of the orbit times `F (Quotient.out o)`. This uses `Finset.sum_congr`, `Finset.sum_const`, `Finset.card_univ`, and `nsmul_eq_mul`.

Then the proof applies the orbit-stabilizer theorem in the form

$$
|\operatorname{Orb}_H(x)|\cdot |\operatorname{Stab}_H(x)|=|H|,
$$

namely `MulAction.card_orbit_mul_card_stabilizer_eq_card_group H x` for `x = Quotient.out o`. It casts this identity into `k`, uses `Nat.card_eq_fintype_card` to compare the `Nat.card` of the stabilizer with its `Fintype.card`, and proves that both the orbit cardinality and the stabilizer cardinality are nonzero in `k`. The positivity of these finite cardinalities is obtained from `Fintype.card_pos_iff` and `Fintype.card_pos`, and their casts are nonzero because `k` has characteristic zero. Finally, after pushing casts through products and inverses, `field_simp` simplifies the orbit term to

$$
(|H|)^{-1}\bigl(|\operatorname{Orb}_H(x)|\,F(x)\bigr)
=
|\operatorname{Stab}_H(x)|^{-1}F(x).
$$

Summing these equalities over all orbits gives the required identity.
