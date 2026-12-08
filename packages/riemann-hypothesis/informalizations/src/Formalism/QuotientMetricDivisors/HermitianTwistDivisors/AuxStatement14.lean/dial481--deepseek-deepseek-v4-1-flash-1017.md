---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/AuxStatement14.lean"
declarations: ["Formalism.DivisionValues.projection_dual_lattice", "Formalism.DivisionValues.sectioned_dual_lattice", "Formalism.DivisionValues.exponent_index_local", "Formalism.DivisionValues.ValuationLatticeDual", "Formalism.DivisionValues.bounds_fourth", "Formalism.DivisionValues.divisor_bounds_first", "Formalism.DivisionValues.bounds_fourth_general", "Formalism.DivisionValues.projection_integral", "Formalism.DivisionValues.orthogonal_projection_exists"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6483386a80095cfe8451447f963c46c86dcc7ed93a6c8cb660ee690da8422112", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 41, "undecided": 20, "verified": 9, "wrong": 12}
---

# Setting

This module is a noncomputable section inside the namespace `Formalism.DivisionValues`. Many declarations live in the inner namespace `Formalism.DivisionValues.exponent_index_lattice`; the top-level declarations are named accordingly below. The module opens `Module`, `NumberField`, and `IsDedekindDomain`, and uses the scoped notations `Matrix` and `ComplexOrder`.

The ambient objects used below are ordinary Lean types with their universe parameters. The ring of integers of a number field $K$ is written $\mathcal O_K$. The symbol $H^{\mathsf H}$ denotes conjugate transpose. For a matrix $H$, `hform H` denotes the sesquilinear form associated to $H$ in `Formalism.DivisionValues.hform`. The operations `dual`, `loc`, `localization₂`, `locLen`, `lidx`, `jIdx`, `vw`, `idx`, `jw`, `matLat`, `cutLat`, `gramR`, and `quotGram` are the reference notions with those exact names. A statement that a submodule is a $K$-lattice means `Submodule.IsLattice K` for the relevant ambient $K$-vector space.

There are several variable blocks. In the abstract section, $R,K,V,W$ are types with $R$ a commutative ring, $K$ a field with star ring structure, $V,W$ additive commutative groups with $K$- and $R$-module structures and scalar tower $R\to K$, and sesquilinear forms on $V,W$. In the number-field sections, $K$ is a number field with a star ring structure and $\mathcal O_K$ is its ring of integers. In the invariant-subspace section, $V$ is a $K$-vector space with an $\mathcal O_K$-module structure and scalar tower, $\Gamma$ is a finite group, and $\rho:\Gamma\to \operatorname{End}_K(V)$ is a representation. Implicit section variables are not repeated as explicit arguments in the descriptions; the explicitly listed parameters are those shown in the declaration.

## D1. `Formalism.DivisionValues.exponent_index_lattice.dual_map`

Assume $R,K,V,W$ are as in the abstract setting. Let

$$
h_V:V\to_{\star K} V\to_K K,\qquad h_W:W\to_{\star K} W\to_K K
$$

be sesquilinear forms. Let $E:W\to_K V$ and $P:V\to_K W$ be $K$-linear maps satisfying the adjointness relation

$$
h_W(Px)(z)=h_V(x)(Ez)
$$

for all $x\in V$, $z\in W$. Let $A\le_R V$ be an $R$-submodule. Then

$$
\operatorname{dual}_{h_W}\bigl(P(A)\bigr)
=
\operatorname{dual}_{h_V}(A)\text{ pulled back along }E.
$$

Here $P(A)$ means the image of $A$ under $P$, viewed as an $R$-submodule of $W$.

Proof: membership on both sides is reduced by extensionality and the definition of `dual` as an intersection of kernels. The adjointness hypothesis converts the condition “$h_W(P y)(x)=0$ for all $y\in A$” into “$h_V(y)(E x)=0$ for all $y\in A$”.

## D2. `Formalism.DivisionValues.exponent_index_lattice.map_isLattice`

Assume $R,K,V,W$ as above. Let $P:V\to_K W$ be $K$-linear and suppose $P$ is surjective. Let $B\le_R V$ and suppose $B$ is a $K$-lattice in $V$. Then the image $P(B)$, viewed as an $R$-submodule of $W$, is a $K$-lattice in $W$.

Proof: finite generation is preserved by taking images. For spanning, one computes the $K$-span of $P(B)$ as $P$ of the $K$-span of $B$; the latter is all of $V$, and surjectivity gives all of $W$.

## D3. `Formalism.DivisionValues.exponent_index_lattice.dual_comap`

Assume now that $R$ is a Dedekind domain, $K$ is its fraction field, and $V,W$ are finite-dimensional over $K$. Let

$$
h_V:V\to_{\star K} V\to_K K,\qquad h_W:W\to_{\star K} W\to_K K
$$

be sesquilinear forms. Assume $h_V$ is symmetric and nondegenerate, and $h_W$ is symmetric. Assume that for every $r\in R$, $\operatorname{star}(\operatorname{alg}(r))$ is again in the image of $R$ in $K$. Let $E:W\to_K V$, $P:V\to_K W$ satisfy

$$
h_W(Px)(z)=h_V(x)(Ez)
$$

for all $x\in V$, $z\in W$. Assume $E$ is injective and $P$ is surjective. Let $A\le_R V$ be a $K$-lattice. Then

$$
\operatorname{dual}_{h_W}\bigl(A\text{ pulled back along }E\bigr)
=
P\bigl(\operatorname{dual}_{h_V}(A)\bigr).
$$

Proof: first use the reference double-dual theorem for $h_V$ to get that $\operatorname{dual}_{h_V}(A)$ is a lattice and that $h_V$ applied twice returns $A$. Apply D1 to the lattice $\operatorname{dual}_{h_V}(A)$. The injectivity of $E$ and nondegeneracy of $h_V$ imply nondegeneracy of $h_W$. Then D2 gives that the relevant image is again a lattice, and the reference double-dual theorem for $h_W$ identifies the desired dual with that image.

## D4. `Formalism.DivisionValues.exponent_index_lattice.hstar`

Let $K$ be a number field with star ring structure. For every $r\in\mathcal O_K$,

$$
\operatorname{star}\bigl(\operatorname{alg}_{\mathcal O_K\to K}(r)\bigr)
$$

belongs to the image of $\mathcal O_K$ in $K$.

Proof: an algebraic integer is integral over $\mathbb Z$. Applying the conjugation automorphism of $K$ preserves integrality, so the conjugate is again in the integral closure $\mathcal O_K$.

## D5. `Formalism.DivisionValues.exponent_index_lattice.herm_entry'`

Let $n$ be a natural number, $H$ an $n\times n$ matrix over $K$, and assume $H^{\mathsf H}=H$. Then for all $i,j$,

$$
H_{j i}=\operatorname{star}(H_{i j}).
$$

Proof: read the $(j,i)$-entry of the equality $H^{\mathsf H}=H$, using the definition of conjugate transpose.

## D6. `Formalism.DivisionValues.exponent_index_lattice.herm_cut`

Let $H$ be an $n\times n$ matrix over $K$ with $H^{\mathsf H}=H$, and let $E$ be an $n\times d$ matrix over $K$. Then

$$
(E^{\mathsf H} H E)^{\mathsf H}=E^{\mathsf H} H E.
$$

Proof: expand the conjugate transpose of a product, use $(E^{\mathsf H})^{\mathsf H}=E$, and replace $H^{\mathsf H}$ by $H$.

## D7. `Formalism.DivisionValues.exponent_index_lattice.orth_eq`

Let $H$ be an $n\times n$ matrix over $K$ with $H^{\mathsf H}=H$. Let $E$ be $n\times d$ and $P$ be $d\times n$, and assume `IsOrthProj H E P`, i.e.

$$
P E=1,\qquad E^{\mathsf H}H(1-E P)=0.
$$

Then

$$
H E=P^{\mathsf H}(E^{\mathsf H}H E).
$$

Proof: the second orthogonality condition gives $E^{\mathsf H}H=E^{\mathsf H}H E P$. Taking conjugate transpose and using $H^{\mathsf H}=H$ gives $H E=P^{\mathsf H}E^{\mathsf H}H E$, which is the claim after reassociation.

## D8. `Formalism.DivisionValues.exponent_index_lattice.adj`

Let $H$ be $n\times n$ with $H^{\mathsf H}=H$. Let $E$ be $n\times d$, $P$ be $d\times n$, and assume `IsOrthProj H E P`. For all $x\in K^n$ and $z\in K^d$,

$$
\operatorname{hform}(E^{\mathsf H} H E)(P x)(z)
=
\operatorname{hform}(H)(x)(E z).
$$

Proof: use the formula $\operatorname{hform}(M)(u)(v)=\operatorname{star}(u)\cdot (M v)$. Rewrite both sides using conjugate transpose and matrix-vector multiplication, then apply D7 to replace $H E$.

## D9. `Formalism.DivisionValues.exponent_index_lattice.E_inj`

Let $H$ be $n\times n$, $E$ be $n\times d$, $P$ be $d\times n$, and assume `IsOrthProj H E P`. Then the linear map $x\mapsto E x$ is injective.

Proof: if $E x=E y$, apply $P$ to both sides. Using $P E=1$, obtain $x=y$.

## D10. `Formalism.DivisionValues.exponent_index_lattice.Pr_surj`

Under the same hypotheses as D9, the linear map $z\mapsto P z$ is surjective.

Proof: for any $z\in K^d$, the vector $E z$ maps to $P(E z)=z$ because $P E=1$.

## D11. `Formalism.DivisionValues.exponent_index_lattice.isOrthProj_formula`

Let $H$ be $n\times n$, $E$ be $n\times d$, and assume the determinant of $E^{\mathsf H} H E$ is a unit. Then

$$
\operatorname{IsOrthProj} H E \bigl((E^{\mathsf H} H E)^{-1}(E^{\mathsf H} H)\bigr).
$$

Proof: verify the two defining equations of `IsOrthProj`. The product condition follows from the identity $(E^{\mathsf H} H E)^{-1}(E^{\mathsf H} H E)=1$; the second condition follows from the same inverse identity after inserting $E$ and $E^{\mathsf H}$.

## D12. `Formalism.DivisionValues.exponent_index_lattice.isOrthProj_unique`

Let $H,E$ be as above and assume the determinant of $E^{\mathsf H} H E$ is a unit. If $P$ satisfies `IsOrthProj H E P`, then

$$
P=(E^{\mathsf H} H E)^{-1}(E^{\mathsf H} H).
$$

Proof: the second `IsOrthProj` condition gives

$$
E^{\mathsf H}H=E^{\mathsf H}H E P.
$$

Multiply both sides on the left by the inverse of $E^{\mathsf H}H E$.

## D13. `Formalism.DivisionValues.projection_dual_lattice`

The theorem establishes the proposition `Formalism.DivisionValues.ProjDualLat`.

Proof: introduce the data of `ProjDualLat`: a number field $K$, $n,d$, an $n\times n$ matrix $H$ with $H^{\mathsf H}=H$, matrices $E$ of size $n\times d$ and $P$ of size $d\times n$ with `IsOrthProj H E P`, and a submodule $A$. Apply D1 to the forms `hform H` and `hform (Eᴴ * H * E)`, the linear maps given by multiplication by $E$ and by $P$, and the adjointness relation D8. This yields exactly the equality asserted by `ProjDualLat`.

## D14. `Formalism.DivisionValues.sectioned_dual_lattice`

The theorem establishes the proposition `Formalism.DivisionValues.CutDualLat`.

Proof: introduce the data of `CutDualLat`: $K,n,d,H,E,P,A$, with $H^{\mathsf H}=H$, $H$ invertible, `IsOrthProj H E P`, and $A$ a lattice. Use D5 and D6 to show the relevant forms are symmetric. Use the reference theorem `hform_nondeg` and the invertibility of $H$ to get nondegeneracy of `hform H`. Apply D3 with $h_V=$ `hform H`, $h_W=$ `hform (Eᴴ * H * E)`, $E$ and $P$ given by matrix multiplication, adjointness from D8, injectivity from D9, surjectivity from D10, and the hstar property D4. This gives the equality required by `CutDualLat`.

## D15. `Formalism.DivisionValues.exponent_index_lattice.idxB`

Let $w$ be a height-one prime of $\mathcal O_K$, and let $A,B,C\le \mathcal O_K^D$ be $K$-lattices. Then

$$
\operatorname{idx}_w(A,B)=-\operatorname{idx}_w(B,A),
$$

$$
\operatorname{idx}_w(A,C)=\operatorname{idx}_w(A,B)+\operatorname{idx}_w(B,C),
$$

and if $B\le A$, then

$$
\operatorname{idx}_w(A,B)=\operatorname{locLen}_w(A,B).
$$

Proof: apply the reference theorem `Formalism.HermitianLatticesTheory.indexBasic` to the identity form `hform 1` on $K^D$. That form is symmetric and nondegenerate, and $w$ is maximal. Extract the corresponding three parts of the `IndexBasic` conclusion.

## D16. `Formalism.DivisionValues.exponent_index_lattice.sm`

For a natural number $D$ and a scalar $a\in K$, the definition `sm D a` is the $K$-linear endomorphism of $K^D$ given by

$$
x\mapsto a\cdot x.
$$

Equivalently, it is scalar multiplication by $a$ composed with the identity map.

## D17. `Formalism.DivisionValues.exponent_index_lattice.sm_surj`

For a natural number $D$ and $a\in K$ with $a\ne 0$, the map `sm D a` is surjective.

Proof: for any $y$, the vector $a^{-1}y$ is a preimage, since $a(a^{-1}y)=y$.

## D18. `Formalism.DivisionValues.exponent_index_lattice.smLat`

For $D$, $a\in K$, and an $\mathcal O_K$-submodule
$A\le \mathcal O_K^D$, the definition `smLat a A` is the image of $A$ under the scalar multiplication map `sm D a`, viewed as an $\mathcal O_K$-linear map by restriction of scalars:

$$
\operatorname{smLat}_a(A)=\{x\mid \exists y\in A,\ a\cdot y=x\}.
$$

## D19. `Formalism.DivisionValues.exponent_index_lattice.mem_smLat`

For $a\in K$, a submodule $A\le \mathcal O_K^D$, and $x\in K^D$,

$$
x\in \operatorname{smLat}_a(A)
\iff
\exists y\in A,\ a\cdot y=x.
$$

Proof: unfold `smLat` as a submodule image and use the membership criterion for images.

## D20. `Formalism.DivisionValues.exponent_index_lattice.loc_smLat_le`

Let $a\in K$, let $p$ be an ideal of $\mathcal O_K$, and let $L,L'\le \mathcal O_K^D$. If

$$
\operatorname{loc}_p(L)\le \operatorname{loc}_p(L'),
$$

then

$$
\operatorname{loc}_p(\operatorname{smLat}_a(L))
\le
\operatorname{loc}_p(\operatorname{smLat}_a(L')).
$$

Here $\operatorname{loc}_p$ is `Formalism.HermitianLatticesTheory.loc (K:=K) p`.

Proof: take $x$ in the left localization. There is $s\in \operatorname{hcompl}(p)$ with $s x\in \operatorname{smLat}_a(L)$. If $a=0$, the result is immediate. If $a\ne 0$, choose $y\in L$ with $a y=s x$; then $a^{-1}x$ lies in the localization of $L$. The assumed inclusion gives $t\in \operatorname{hcompl}(p)$ with $t a^{-1}x\in L'$. Then $t x$ is in $\operatorname{smLat}_a(L')$, proving the claim.

## D21. `Formalism.DivisionValues.exponent_index_lattice.idx_smLat`

Let $w$ be a height-one prime of $\mathcal O_K$, let $A\le \mathcal O_K^D$ be a $K$-lattice, and let $a\in K$ with $a\ne 0$. Then

$$
\operatorname{idx}_w(A,\operatorname{smLat}_a(A))
=
D\cdot \operatorname{vw}_w(a).
$$

Proof: choose a local basis $f$ of $A$ at $w$ using the reference theorem `semilocal_basis_exists`. The scalar image $\operatorname{smLat}_a(A)$ is again a lattice by D2 and D17. Apply the reference index-change formula twice: first to the identity matrix $1$, which gives a zero index contribution, and then to the matrix $a\cdot 1$, whose determinant is $a^D$. Use D15 to add and subtract the intermediate lattice generated by the basis $f$. The determinant computation gives $D\cdot \operatorname{vw}_w(a)$.

## D22. `Formalism.DivisionValues.exponent_index_local`

The theorem establishes the proposition `Formalism.DivisionValues.ExpIndexLoc`.

Proof: introduce the data of `ExpIndexLoc`: a number field $K$, a natural number $D$, two lattices $A,B\le \mathcal O_K^D$, a height-one prime $w$, a nonzero $a\in\mathcal O_K$, and the hypothesis that every $x\in A$ has $a x$ in the localization of $B$ at $w$. Let $a_K$ be the image of $a$ in $K$. The image $\operatorname{smLat}_{a_K}(A)$ is a lattice by D2 and D17. D15 gives

$$
\operatorname{idx}_w(A,B)
=
\operatorname{idx}_w(A,\operatorname{smLat}_{a_K}(A))
+
\operatorname{idx}_w(\operatorname{smLat}_{a_K}(A),B).
$$

The first term is $D\cdot \operatorname{vw}_w(a_K)$ by D21. For the second term, use the localization hypothesis to show that the localization of $\operatorname{smLat}_{a_K}(A)\cap B$ inside the localization of $\operatorname{smLat}_{a_K}(A)$ is everything. Hence the corresponding `locLen` is zero, so the second index is nonpositive. Therefore the total index is at most $D\cdot \operatorname{vw}_w(a_K)$.

## D23. `Formalism.DivisionValues.exponent_index_lattice.nondeg_of_adj`

Let $h_V$ be a nondegenerate sesquilinear form on $V$, and let $h_W$ be a symmetric sesquilinear form on $W$. Let $E:W\to_K V$, $P:V\to_K W$ satisfy

$$
h_W(Px)(z)=h_V(x)(Ez)
$$

for all $x,z$. If $E$ is injective, then $h_W$ is nondegenerate.

Proof: first prove right-separating. If $z$ is right-orthogonal to all of $W$, then for every $x\in V$,

$$
h_V(x)(Ez)=h_W(Px)(z)=0.
$$

Nondegeneracy of $h_V$ gives $Ez=0$, and injectivity of $E$ gives $z=0$. Since $h_W$ is symmetric, right-separating implies nondegeneracy.

## D24. `Formalism.DivisionValues.exponent_index_lattice.mem_cutLat`

For an $n\times d$ matrix $E$, a submodule $A\le \mathcal O_K^n$, and $z\in K^d$,

$$
z\in \operatorname{cutLat}_E(A)
\iff
E z\in A.
$$

Proof: this is the definition of `cutLat` as the preimage under the linear map $z\mapsto E z$.

## D25. `Formalism.DivisionValues.exponent_index_lattice.mem_matLat`

For a $d\times n$ matrix $P$, a submodule $A\le \mathcal O_K^n$, and $z\in K^d$,

$$
z\in \operatorname{matLat}_P(A)
\iff
\exists x\in A,\ P x=z.
$$

Proof: this is the definition of `matLat` as the image under the linear map $x\mapsto P x$.

## D26. `Formalism.DivisionValues.exponent_index_lattice.mulVec_osmul`

For an $n\times d$ matrix $E$ over $K$, $r\in\mathcal O_K$, and $z\in K^d$,

$$
E(r z)=r(E z),
$$

where the scalar action is the $\mathcal O_K$-action through the algebra map to $K$.

Proof: this is the standard linearity of matrix-vector multiplication over the base ring.

## D27. `Formalism.DivisionValues.exponent_index_lattice.cut_isLattice`

Let $E$ be an $n\times d$ matrix over $K$ such that $z\mapsto E z$ is injective. Let $A\le \mathcal O_K^n$ be a $K$-lattice. Then $\operatorname{cutLat}_E(A)$ is a $K$-lattice in $K^d$.

Proof: finite generation follows because the image of $\operatorname{cutLat}_E(A)$ under $E$ is $A$, and $A$ is finitely generated; injectivity allows finite generation to be pulled back. For spanning, take $z\in K^d$. Since $E z$ lies in the $K$-span of $A$, use the characterization of the $K$-span via a nonzero denominator to find $r\in\mathcal O_K\setminus\{0\}$ and $y\in A$ with $r(E z)=y$. Then $r z\in \operatorname{cutLat}_E(A)$. Since $z=r^{-1}(r z)$, $z$ lies in the $K$-span of $\operatorname{cutLat}_E(A)$. Hence the span is all of $K^d$.

## D28. `Formalism.DivisionValues.exponent_index_lattice.coe_natCast`

For every natural number $m$,

$$
((m:\mathcal O_K):K)=(m:K).
$$

Here the first cast is the natural-number cast in $\mathcal O_K$, followed by the algebra map to $K$, and the second is the natural-number cast in $K$.

Proof: immediate from compatibility of natural-number casts with the algebra map.

## D29. `Formalism.DivisionValues.ValuationLatticeDual`

The theorem establishes the proposition `Formalism.DivisionValues.BoundsIVGen`.

Proof: introduce the data of `BoundsIVGen`. Let $H$ be Hermitian and invertible, and let $E,P$ satisfy `IsOrthProj H E P`. Let $A$ be a lattice, let $B$ be a submodule, and assume $D_G>0$ and that $D_G B$ is contained in the dual of $A$. Let $w$ be a height-one prime, $a\in\mathcal O_K$ nonzero, and assume that $a\cdot \operatorname{cutLat}_E(A)$ is contained in the localization at $w$ of $\operatorname{cutLat}_E(B)$. The theorem proves three structural facts and one inequality.

First, D2 gives that `matLat P A` is a lattice. D27 gives that `cutLat E A` is a lattice. The inclusion `cutLat E A ≤ matLat P A` follows from $P E=1$. For the inequality, use the reference double-dual theorem to see that the dual of `matLat P A` with respect to $E^{\mathsf H}H E$ is a lattice. D13 identifies that dual with `cutLat E (dual hform H A)`. Apply D22 to the lattice `cutLat E A` and the multiplier $a D_G$; the required localization hypothesis is obtained from the assumed localization of $a\cdot \operatorname{cutLat}_E(A)$ into `cutLat E B` and the assumption $D_G B\subseteq \operatorname{dual}(A)$. This gives an upper bound by $d(\operatorname{vw}_w(a)+\operatorname{vw}_w(D_G))$. Finally D15 rewrites the relevant `jw` index as the `locLen` term plus the index of `cutLat E A` inside the dual, yielding the stated inequality.

## D30. `Formalism.DivisionValues.bounds_fourth`

The theorem establishes the proposition `Formalism.DivisionValues.BoundsIV`.

Proof: introduce the data of `BoundsIV`. Let $w$ be a height-one prime, let $\varpi\in\mathcal O_K$ satisfy $\operatorname{vw}_w(\varpi)=1$, and let $J$ be a natural number. The assumed localization statement with $\varpi^J$ is converted into the corresponding statement for the element $a=\varpi^J$. Since $\operatorname{vw}_w(\varpi)=1$, one has

$$
\operatorname{vw}_w(\varpi^J)=J.
$$

Apply D29 (`ValuationLatticeDual`) with this $a$. Replacing $\operatorname{vw}_w(\varpi^J)$ by $J$ gives exactly the inequality required by `BoundsIV`.

## D31. `Formalism.DivisionValues.divisor_bounds_first`

The theorem establishes the proposition `Formalism.DivisionValues.BoundsI`.

Proof: introduce the data of `BoundsI`. D27 gives that `cutLat E A` is a lattice. Let $x$ lie in the dual of `cutLat E A` with respect to $E^{\mathsf H}H E$. By D14 (`sectioned_dual_lattice`) this dual equals `matLat P (dual hform H A)`, so $x=P y$ for some $y$ in the dual of $A$. The hypothesis on $B$ gives $s y\in B$, and the hypothesis on $A$ and $B$ gives

$$
G(E P)(s y)\in A.
$$

Since $P E=1$, this is the same as $(G s) E y = E((G s)P y)=E((G s)x)$. Hence $(G s)x\in \operatorname{cutLat}_E(A)$, as required.

## D32. `Formalism.DivisionValues.bounds_fourth_general`

The theorem establishes the proposition `Formalism.DivisionValues.BoundsIVal`.

Proof: introduce the data of `BoundsIVal`. Apply D31 (`divisor_bounds_first`) to get that `cutLat E A` is a lattice and that the dual of `cutLat E A` with respect to $E^{\mathsf H}H' E$ is carried by the multiplier $G s$ into `cutLat E A`. Then apply the reference theorem `reduction_lemma_first` to the matrix $E^{\mathsf H}H' E$, the lattice `cutLat E A`, the multiplier $G s$, and exponent $1$. This gives the desired valuation bound with $D\cdot \operatorname{vw}_w(G s)$. Finally use the multiplicativity of $\operatorname{vw}_w$ to rewrite

$$
\operatorname{vw}_w(G s)=\operatorname{vw}_w(G)+\operatorname{vw}_w(s),
$$

which is the stated inequality.

## D33. `Formalism.DivisionValues.projection_integral`

The theorem establishes the proposition `Formalism.DivisionValues.ProjIntegral`.

Proof: introduce the data of `ProjIntegral`: a finite type of indices $G_0$, matrices $r_s$, scalars $c_s$, a natural number $G$, a submodule $B$ stable under all $r_s$, and $x\in B$. The hypothesis gives, for each $s$, an algebraic integer $a_s$ whose image in $K$ is $G c_s$. First rewrite

$$
\Bigl(\sum_s c_s r_s\Bigr)x=\sum_s c_s (r_s x).
$$

Multiplying by $G$ turns the $s$-th summand into $a_s(r_s x)$. Since $B$ is stable under $r_s$, each $r_s x$ lies in $B$, and since $B$ is an $\mathcal O_K$-submodule, each $a_s(r_s x)$ lies in $B$. The sum lies in $B$.

## D34. `Formalism.DivisionValues.exponent_index_lattice.invSub`

Let $V$ be a $K$-vector space with an $\mathcal O_K$-module structure and scalar tower, let $\Gamma$ be a finite group, and let $\rho:\Gamma\to\operatorname{End}_K(V)$ be a representation. The definition `invSub ρ` is the $K$-subspace of $V$ consisting of all vectors fixed by every element of $\Gamma$:

$$
\operatorname{invSub}(\rho)=\{v\in V\mid \forall \gamma\in\Gamma,\ \rho(\gamma)v=v\}.
$$

It is a submodule: sums of fixed vectors are fixed, zero is fixed, and scalar multiples of fixed vectors are fixed.

## D35. `Formalism.DivisionValues.exponent_index_lattice.tr_inv`

For $v\in V$ and $\gamma\in\Gamma$,

$$
\rho(\gamma)\Bigl(\sum_{\delta\in\Gamma}\rho(\delta)v\Bigr)
=
\sum_{\delta\in\Gamma}\rho(\delta)v.
$$

In other words, the sum over the group is fixed by every $\gamma$.

Proof: apply $\rho(\gamma)$ to the sum, use linearity, and rewrite $\rho(\gamma)\rho(\delta)v=\rho(\gamma\delta)v$. The map $\delta\mapsto\gamma\delta$ is a bijection of $\Gamma$, so the sum is unchanged.

## D36. `Formalism.DivisionValues.exponent_index_lattice.avg_mem`

For every $v\in V$, the averaged vector

$$
\frac{1}{|\Gamma|}\sum_{\delta\in\Gamma}\rho(\delta)v
$$

belongs to `invSub ρ`.

Proof: apply D35 to see that the sum is fixed by every $\gamma$, and scalar multiplication preserves fixedness.

## D37. `Formalism.DivisionValues.exponent_index_lattice.avg`

The definition `avg ρ` is the $K$-linear map

$$
V\longrightarrow \operatorname{invSub}(\rho),\qquad
v\longmapsto \frac{1}{|\Gamma|}\sum_{\delta\in\Gamma}\rho(\delta)v.
$$

It is defined by restricting the codomain of the averaging linear map to the invariant subspace, using D36 to prove that the image lies there.

## D38. `Formalism.DivisionValues.exponent_index_lattice.avg_coe`

For every $v\in V$, the underlying vector of `avg ρ v` is

$$
((\operatorname{avg}\rho)(v):V)
=
\frac{1}{|\Gamma|}\sum_{\delta\in\Gamma}\rho(\delta)v.
$$

Proof: unfold the codomain restriction and simplify the coerced linear map.

## D39. `Formalism.DivisionValues.exponent_index_lattice.card_ne`

The natural number $|\Gamma|$, regarded as an element of $K$, is nonzero:

$$
(|\Gamma|:K)\ne 0.
$$

This uses that $K$ is a number field, hence has characteristic zero, and that a finite group has nonzero cardinality.

## D40. `Formalism.DivisionValues.exponent_index_lattice.inv_dual`

Assume $V$ is finite-dimensional over $K$. Let

$$
\operatorname{pair}:V\to_{\star K} V\to_K K
$$

be symmetric and nondegenerate, and assume it is invariant under the representation:

$$
\operatorname{pair}(\rho(\gamma)x)(\rho(\gamma)y)=\operatorname{pair}(x)(y)
$$

for all $\gamma,x,y$. Let $A\le \mathcal O_K V$ be a $K$-lattice. Then

$$
\operatorname{dual}_{\operatorname{pair}|_{\operatorname{invSub}(\rho)}}
\bigl(A\cap \operatorname{invSub}(\rho)\bigr)
=
(\operatorname{avg}\rho)\bigl(\operatorname{dual}_{\operatorname{pair}}(A)\bigr),
$$

where the left side is the dual in the invariant subspace (pulling $A$ back along the inclusion) and the right side is the image under the averaging map.

Proof: apply D3 with $R=\mathcal O_K$, $V$ the original space, $W=\operatorname{invSub}(\rho)$, $h_V=\operatorname{pair}$, $h_W$ the restriction of `pair` to the invariant subspace, $E$ the inclusion of the invariant subspace into $V$, and $P=\operatorname{avg}\rho$. The adjointness relation is checked by averaging: for $x\in V$ and $z\in\operatorname{invSub}(\rho)$,

$$
\operatorname{pair}((\operatorname{avg}\rho)x)(z)
=
\frac{1}{|\Gamma|}\sum_\gamma \operatorname{pair}(\rho(\gamma)x)(z)
=
\operatorname{pair}(x)(z),
$$

using invariance and the fact that $z$ is fixed. The map $\operatorname{avg}\rho$ is surjective onto the invariant subspace because for fixed $z$, its average is again $z$. D3 then gives the stated equality.

## D41. `Formalism.DivisionValues.orthogonal_projection_exists`

The theorem establishes the proposition `Formalism.DivisionValues.OrthProjExists`. Its content is: let $K$ be a number field with star ring structure, let $v_0$ be an infinite place that is conjugation-compatible, and let $H$ be an $n\times n$ matrix over $K$. Assume the embedded matrix $H$ at $v_0$ is positive definite. Let $E$ be an $n\times d$ matrix whose multiplication map is injective. Then

$$
H^{\mathsf H}=H,
$$

the determinant of $H$ is a unit,
the determinant of $E^{\mathsf H} H E$ is a unit,

$$
\operatorname{IsOrthProj} H E \bigl((E^{\mathsf H} H E)^{-1}(E^{\mathsf H} H)\bigr),
$$

and any $P$ satisfying `IsOrthProj H E P` is equal to

$$
(E^{\mathsf H} H E)^{-1}(E^{\mathsf H} H).
$$

Proof: the conjugation compatibility of $v_0$ gives

$$
v_0(\operatorname{star}(a))=\overline{v_0(a)}.
$$

Using the positivity of the embedded form, one first proves that $H$ is Hermitian, $H^{\mathsf H}=H$. The positive definiteness also implies $\det H\ne 0$, so $\det H$ is a unit. Next, suppose $E^{\mathsf H} H E$ had zero determinant. Then there is a nonzero vector $z$ with $(E^{\mathsf H} H E)z=0$. Since $E$ is injective, $E z\ne 0$. On the other hand, the embedded positive-definite form evaluated at $E z$ would have to be both positive and equal to zero, a contradiction. Thus $\det(E^{\mathsf H} H E)$ is a unit. The existence of the orthogonal projection now follows from D11 (`isOrthProj_formula`), and uniqueness follows from D12 (`isOrthProj_unique`).
