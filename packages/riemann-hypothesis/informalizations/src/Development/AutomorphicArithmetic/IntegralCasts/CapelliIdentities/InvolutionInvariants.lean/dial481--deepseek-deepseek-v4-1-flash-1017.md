---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/CapelliIdentities/InvolutionInvariants.lean"
declarations: ["UpperTheory.Reformulated.B.InvolutionInvariants.Jm", "UpperTheory.Reformulated.B.InvolutionInvariants.inUJ", "UpperTheory.Reformulated.B.InvolutionInvariants.aux4"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a7f28476d510eb3a68fb6497d5c4b404f7553440e4a9189b1ed015e2f6244eba", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 11, "verified": 3, "wrong": 0}
---

# Setting

The module works in the namespace `UpperTheory.Reformulated.B.InvolutionInvariants`. For each natural number `n`, write

$$
M_n(\mathbb C)=\operatorname{Matrix}(\operatorname{Fin} n,\operatorname{Fin} n,\mathbb C),
$$

the type of square complex matrices indexed by `Fin n`. This is a concrete `Type`, not a universe-polymorphic type. Its group of units is denoted $M_n(\mathbb C)^\times$. The topology on $M_n(\mathbb C)$ is the usual entrywise topology on finite products of $\mathbb C$, and units and subgroups carry the inherited subspace topologies.

For a matrix $A$, $A^\dagger$ denotes the conjugate transpose. The symbol `Bool` has values `true` and `false`. The listed definitions `Jm`, `inUJ`, `UJ`, `instMeasurableSpaceUJ`, `muG`, `Unimodular`, and `InvInvariant` are noncomputable; `instMeasurableSpaceUJ` is additionally reducible. After `instMeasurableSpaceUJ` is defined, it is installed as a local instance, so later declarations use that measurable-space structure on the subtype `UJ n ε`. There are no ambient variables or assumptions beyond the parameters shown below. The private auxiliary lemma used in the last theorem is universe-polymorphic in its group variable, but all listed declarations use concrete `Type`-valued objects.

## D1. `UpperTheory.Reformulated.B.InvolutionInvariants.Jm`

For an implicit natural number `n` and an explicit function $\varepsilon:\operatorname{Fin} n\to\operatorname{Bool}$, the definition `Jm` is the diagonal $n\times n$ complex matrix whose diagonal entries are

$$
(Jm(\varepsilon))_{a,a}=
\begin{cases}
1, & \varepsilon(a)=\mathrm{true},\\
-1, & \varepsilon(a)=\mathrm{false},
\end{cases}
$$

and whose off-diagonal entries are $0$. Thus $Jm(\varepsilon)$ is a diagonal matrix of signs determined by $\varepsilon$. The parameter `n` is implicit, and `ε` is explicit.

## D2. `UpperTheory.Reformulated.B.InvolutionInvariants.inUJ`

For an implicit natural number `n`, an explicit $\varepsilon:\operatorname{Fin} n\to\operatorname{Bool}$, and an explicit complex matrix $g\in M_n(\mathbb C)$, the definition `inUJ` is the proposition

$$
(g^\dagger * Jm(\varepsilon)) * g = Jm(\varepsilon),
$$

where multiplication is matrix multiplication. Equivalently, by associativity,

$$
g^\dagger\, Jm(\varepsilon)\, g = Jm(\varepsilon).
$$

The matrix $g$ is not assumed to be invertible in this definition.

## D3. `UpperTheory.Reformulated.B.InvolutionInvariants.aux3`

Let `n` be implicit, let $\varepsilon:\operatorname{Fin} n\to\operatorname{Bool}$ be explicit, and let $g,h\in M_n(\mathbb C)^\times$ be implicit units. The theorem states that if

$$
\operatorname{inUJ}(\varepsilon,\uparrow g)
\quad\text{and}\quad
\operatorname{inUJ}(\varepsilon,\uparrow h),
$$

then

$$
\operatorname{inUJ}(\varepsilon,\uparrow (g*h)).
$$

In other words, the set of units

$$
\{u\in M_n(\mathbb C)^\times : \operatorname{inUJ}(\varepsilon,\uparrow u)\}
$$

is closed under multiplication. The proof unfolds `inUJ`, rewrites the underlying matrix of the product using `Units.val_mul`, rewrites the conjugate transpose of a product using `Matrix.conjTranspose_mul`, reassociates matrix products, and substitutes the two hypotheses to reduce to $Jm(\varepsilon)=Jm(\varepsilon)$.

## D4. `UpperTheory.Reformulated.B.InvolutionInvariants.aux4`

Let `n` be implicit and $\varepsilon:\operatorname{Fin} n\to\operatorname{Bool}$ be explicit. The theorem states

$$
\left((\uparrow(1:M_n(\mathbb C)^\times))^\dagger * Jm(\varepsilon)\right)
* \uparrow(1:M_n(\mathbb C)^\times)
= Jm(\varepsilon).
$$

Equivalently, the identity unit of $M_n(\mathbb C)^\times$ belongs to the set defined by `inUJ` at $\varepsilon$. The proof is by simplification, since the underlying matrix of the identity unit is the identity matrix.

## D5. `UpperTheory.Reformulated.B.InvolutionInvariants.aux5`

Let `n` be implicit, $\varepsilon:\operatorname{Fin} n\to\operatorname{Bool}$ be explicit, and $g\in M_n(\mathbb C)^\times$ be implicit. The theorem states that if

$$
\operatorname{inUJ}(\varepsilon,\uparrow g),
$$

then

$$
\operatorname{inUJ}(\varepsilon,\uparrow(g^{-1})).
$$

Thus the set of units satisfying `inUJ` is closed under inverse. The proof unfolds `inUJ`, uses the identity

$$
\uparrow g * \uparrow(g^{-1})=1
$$

from `Units.mul_inv`, rewrites the conjugate transpose of a product, reassociates, and substitutes the hypothesis $\uparrow g^\dagger Jm(\varepsilon)\uparrow g=Jm(\varepsilon)$. The final step uses that the conjugate transpose and multiplication of the identity matrix simplify to the identity.

## D6. `UpperTheory.Reformulated.B.InvolutionInvariants.UJ`

For an implicit natural number `n` and an explicit $\varepsilon:\operatorname{Fin} n\to\operatorname{Bool}$, the definition `UJ` is the subgroup of $M_n(\mathbb C)^\times$ whose carrier is

$$
\{g\in M_n(\mathbb C)^\times : \operatorname{inUJ}(\varepsilon,\uparrow g)\}.
$$

The subgroup structure is built as follows: multiplication closure is `aux3`, the identity element is supplied by `aux4`, and inverse closure is supplied by `aux5`. The group operation, identity, and inverse are inherited from the unit group $M_n(\mathbb C)^\times$. The definition is noncomputable.

## D7. `UpperTheory.Reformulated.B.InvolutionInvariants.instMeasurableSpaceUJ`

For explicit `n : Nat` and explicit $\varepsilon:\operatorname{Fin} n\to\operatorname{Bool}$, the definition `instMeasurableSpaceUJ` gives a measurable-space structure on the subtype $\uparrow(UJ\,n\,\varepsilon)$. It is defined as the Borel measurable space of the subtype topology inherited from the units of $M_n(\mathbb C)$, where $M_n(\mathbb C)$ carries its standard finite-dimensional complex matrix topology. This definition is reducible and noncomputable. After its declaration, it is made a local instance, so later declarations use it as the measurable-space structure on `UJ n ε`.

## D8. `UpperTheory.Reformulated.B.InvolutionInvariants.aux8`

For an implicit natural number `n` and explicit $\varepsilon:\operatorname{Fin} n\to\operatorname{Bool}$, the theorem states that the subtype $\uparrow(UJ\,n\,\varepsilon)$, equipped with the subtype topology inherited from $M_n(\mathbb C)^\times$ and the subgroup group structure from `UJ`, is a topological group:

$$
\operatorname{IsTopologicalGroup}\bigl(\uparrow(UJ\,n\,\varepsilon)\bigr).
$$

The proof is by typeclass inference: the units of the finite complex matrix algebra form a topological group, and the subgroup subtype inherits the topological group structure.

## D9. `UpperTheory.Reformulated.B.InvolutionInvariants.aux9`

For explicit `n : Nat` and explicit $\varepsilon:\operatorname{Fin} n\to\operatorname{Bool}$, the theorem states that the subtype $\uparrow(UJ\,n\,\varepsilon)$, with its subtype topology and the measurable-space structure `instMeasurableSpaceUJ n ε`, is a Borel space:

$$
\operatorname{BorelSpace}\bigl(\uparrow(UJ\,n\,\varepsilon)\bigr).
$$

The proof is by reflexivity, because `instMeasurableSpaceUJ n ε` was defined to be exactly the Borel measurable space of the subtype topology.

## D10. `UpperTheory.Reformulated.B.InvolutionInvariants.laurent_T_neg_one_mul_T_one`

For explicit `n : Nat` and explicit $\varepsilon:\operatorname{Fin} n\to\operatorname{Bool}$, the theorem states that the subtype $\uparrow(UJ\,n\,\varepsilon)$, with its subtype topology, is locally compact:

$$
\operatorname{LocallyCompactSpace}\bigl(\uparrow(UJ\,n\,\varepsilon)\bigr).
$$

Despite its name, the statement is precisely this local compactness assertion. The proof first uses that $M_n(\mathbb C)$ is locally compact, since it is a finite product of copies of $\mathbb C$. It then observes that the set

$$
\{g\in M_n(\mathbb C)^\times : \uparrow g^\dagger\, Jm(\varepsilon)\, \uparrow g = Jm(\varepsilon)\}
$$

is closed, because it is the equality locus of continuous maps from $M_n(\mathbb C)^\times$ to matrices. This set is exactly the underlying set of `UJ n ε`. A closed subset of a locally compact space is locally compact, giving the result.

## D11. `UpperTheory.Reformulated.B.InvolutionInvariants.muG`

For an implicit natural number `n` and explicit $\varepsilon:\operatorname{Fin} n\to\operatorname{Bool}$, the definition `muG` is the canonical Haar measure on the locally compact topological group $\uparrow(UJ\,n\,\varepsilon)$. Its type is

$$
\operatorname{Measure}\bigl(\uparrow(UJ\,n\,\varepsilon)\bigr)
$$

with the measurable-space structure `instMeasurableSpaceUJ n ε`. The Haar measure is formed using the subgroup group structure on `UJ`, the subtype topology, the topological-group instance `aux8`, the Borel-space instance `aux9`, and the local compactness instance `laurent_T_neg_one_mul_T_one`. The definition is noncomputable.

## D12. `UpperTheory.Reformulated.B.InvolutionInvariants.Unimodular`

The definition `Unimodular` is the proposition

$$
\forall (n:\mathbb N)\,(\varepsilon:\operatorname{Fin} n\to\operatorname{Bool})
\,(g:\uparrow(UJ\,n\,\varepsilon)),\quad
\operatorname{map}(x\mapsto x*g)(\mu_{n,\varepsilon})=\mu_{n,\varepsilon},
$$

where $\mu_{n,\varepsilon}$ denotes `muG n ε`, and the pushforward is taken with respect to the measurable-space structure `instMeasurableSpaceUJ n ε` on both source and target. Thus it asserts that the Haar measure `muG n ε` is invariant under every right translation $x\mapsto x*g$ of the subgroup $UJ\,n\,\varepsilon$. The definition is noncomputable.

## D13. `UpperTheory.Reformulated.B.InvolutionInvariants.InvInvariant`

The definition `InvInvariant` is the proposition

$$
\forall (n:\mathbb N)\,(\varepsilon:\operatorname{Fin} n\to\operatorname{Bool}),\quad
\operatorname{map}(x\mapsto x^{-1})(\mu_{n,\varepsilon})=\mu_{n,\varepsilon},
$$

where $\mu_{n,\varepsilon}$ is `muG n ε`, inversion is the group inverse in the subgroup $UJ\,n\,\varepsilon$, and the pushforward uses the measurable-space structure `instMeasurableSpaceUJ n ε`. Thus it asserts that the Haar measure `muG n ε` is invariant under inversion. The definition is noncomputable.

## D14. `UpperTheory.Reformulated.B.InvolutionInvariants.invInvariant_of`

The theorem states

$$
\text{Unimodular}\longrightarrow \text{InvInvariant}.
$$

That is, if the Haar measures `muG n ε` are invariant under all right translations, then they are invariant under inversion.

The proof assumes `Unimodular`, introduces arbitrary `n` and $\varepsilon$, and installs the local instances `aux8 ε` (topological group), `aux9 n ε` (Borel space), and `laurent_T_neg_one_mul_T_one n ε` (local compactness). It then applies the private auxiliary lemma `UpperTheory.Reformulated.B.InvolutionInvariants.haar_map_inv` to the group $\uparrow(UJ\,n\,\varepsilon)$, using the hypothesis `h n ε` as the right-invariance assumption. The private lemma says: for a group $G$ with topological-group, Borel-space, and locally-compact-space structures, if the canonical Haar measure on $G$ is invariant under every right translation $x\mapsto x*g$, then it is invariant under the inversion map $x\mapsto x^{-1}$. Its proof uses regularity of Haar measure and a scalar factor $c$ with inversion measure equal to $c$ times the Haar measure; applying this relation twice to a positive compact set with finite nonzero measure gives $c^2=1$, hence $c=1$, so the inversion pushforward equals the original Haar measure. Applying this lemma in the present setting gives exactly `InvInvariant`.
