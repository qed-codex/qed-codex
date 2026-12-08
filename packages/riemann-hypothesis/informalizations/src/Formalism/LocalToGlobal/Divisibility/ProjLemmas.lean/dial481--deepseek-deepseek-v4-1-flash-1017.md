---
module: "src/Formalism/LocalToGlobal/Divisibility/ProjLemmas.lean"
declarations: ["Formalism.L2.DIV.subE_mulVec", "Formalism.L2.DIV.subspace_image_spec", "Formalism.L2.DIV.image_idempotent_spec", "Formalism.L2.DIV.subHasRat_of_span", "Formalism.L2.DIV.subE_rat", "Formalism.L2.DIV.image_idempotent_rational", "Formalism.L2.DIV.CSD.I_actMat", "Formalism.L2.DIV.action_matrix_spec", "Formalism.L2.DIV.group_action_matrix_hom", "Formalism.L2.DIV.mem_valLatF", "Formalism.L2.DIV.action_preserves_lattice", "Formalism.L2.DIV.CSD.actMat_unitary", "Formalism.L2.DIV.CSD.actMat_mul_inv", "Formalism.L2.DIV.CSD.actMat_adj", "Formalism.L2.DIV.group_action_matrix_adjoint", "Formalism.L2.DIV.CSD.actMat_mul_lvlIdem", "Formalism.L2.DIV.CSD.lvlIdem_mulVec_of_mem", "Formalism.L2.DIV.level_part_spec", "Formalism.L2.DIV.coeff_mul_fin", "Formalism.L2.DIV.eq_sum_single", "Formalism.L2.DIV.level_idempotent_bot", "Formalism.L2.DIV.single_mul_lvlIdem", "Formalism.L2.DIV.star_of_pow_eq_one", "Formalism.L2.DIV.mem_cmMax_of_pow_eq_one", "Formalism.L2.DIV.exists_int_of_pow_eq_one", "Formalism.L2.DIV.level_idempotent_spec", "Formalism.L2.DIV.goodAtSpec_of", "Formalism.L2.DIV.chiIdem_comm_single", "Formalism.L2.DIV.idemOf_central", "Formalism.L2.DIV.chiIdem_selfAdj", "Formalism.L2.DIV.idemOfSpec_of", "Formalism.L2.DIV.idemOf_mul_self", "Formalism.L2.DIV.idempotent_spec", "Formalism.L2.DIV.good_at_spec", "Formalism.L2.DIV.range_V0E", "Formalism.L2.DIV.good_part_spec_of_central", "Formalism.L2.DIV.star_mem_cmMax", "Formalism.L2.DIV.map_injective_of_injective", "Formalism.L2.DIV.gaMat_rat", "Formalism.L2.DIV.good_part_hermitian_of_spec", "Formalism.L2.DIV.lvlOpSpec_of", "Formalism.L2.DIV.exists_mul_of_range_le", "Formalism.L2.DIV.cutOrthProj_of", "Formalism.L2.DIV.boundsIHyps_of", "Formalism.L2.DIV.mem_dual_iff", "Formalism.L2.DIV.boundsIAt_of", "Formalism.L2.DIV.lvlDualLe_of", "Formalism.L2.DIV.lvlClassSum_of", "Formalism.L2.DIV.idempotent_central", "Formalism.L2.DIV.orthogonal_projection_spec", "Formalism.L2.DIV.good_part_spec", "Formalism.L2.DIV.good_part_hermitian_spec", "Formalism.L2.DIV.level_class_sum", "Formalism.L2.DIV.level_operator_spec", "Formalism.L2.DIV.level_dual_lattice_le", "Formalism.L2.DIV.level_operator_integral", "Formalism.L2.DIV.local_bounds_first", "Formalism.L2.DIV.Test.stdPair", "Formalism.L2.DIV.Test.mem_dual_one", "Formalism.L2.DIV.Test.rat_isConjAt"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "849266716d2ebe29c9b777c12fa9247699b1399ae000f342ed72317916a105e0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 108, "undecided": 38, "verified": 60, "wrong": 10}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.L2.DIV`, with a final block in `Formalism.L2.DIV.Test`. It opens `Module`, `NumberField`, `IsDedekindDomain`, `Matrix`, and scoped `ComplexOrder`, and opens the namespace `Formalism.DivisionValues`.

Throughout, all ambient types are written in Lean’s ordinary universe `Type`; the `CSD` structure itself is a `Type 1` structure because its fields include types. The basic ambient variables are:

- For the initial submodule section: a type $K$ with field and star-ring structures, and a natural number $n$.
- For the `CSD` sections: a type $K$ with field, number-field, and star-ring structures; a `CSD K` object $S$; a group $G$ with a finite-type structure; and a representation $r$ of $G$ on $S.\text{Forms}$.
- For the coefficient and star sections: a field $K$, a finite group $G$, and sometimes additional characteristic-zero hypotheses.
- For the test namespace: a number field $K$ with star-ring structure and a finite group $G$, except in the final rational example.

I write $\mathcal O_K$ for the ring of integers of $K$, $K^\times$ for its units, and $K[G]$ for the monoid algebra `MonoidAlgebra K G`. The conjugate transpose of a matrix $M$ is written $M^{\mathsf H}$.

---

## D1. `Formalism.L2.DIV.subE_mulVec`

Let $K$ be a field with a star-ring structure, $n$ a natural number, $Z$ a $K$-submodule of $K^n$, and $x\in K^{\operatorname{subDim}(Z)}$. Then

$$
(\operatorname{subE}(Z))\cdot x
=
\bigl((\operatorname{subBasis}(Z).\operatorname{equivFun}^{-1}(x)) : Z\bigr)
$$

viewed as an element of $K^n$.

Proof: Extensionality on coordinates; unfold matrix-vector multiplication and `subE`; rewrite using the basis coordinate expansion of `subBasis`; finish by commutativity of multiplication in $K$.

## D2. `Formalism.L2.DIV.subspace_image_spec`

The theorem proves the proposition `SubESpec`. Explicitly, for every field $K$ with star-ring structure, every $n$, and every $K$-submodule $Z\le K^n$, the map

$$
x\mapsto \operatorname{subE}(Z)\cdot x
$$

is injective, and its range is exactly $Z$.

Proof: Use D1 to identify the matrix-vector map with the canonical inclusion of the submodule $Z$. Injectivity follows from injectivity of the coordinate equivalence of the basis. The range equality is shown by both inclusions: every value lies in $Z$, and every element of $Z$ is obtained from its own coordinate vector.

## D3. `Formalism.L2.DIV.image_idempotent_spec`

The theorem proves `ImESpec`. Explicitly, for every field $K$ with star-ring structure, every $n$, and every square matrix $e$ of size $n$, the map

$$
x\mapsto \operatorname{imE}(e)\cdot x
$$

is injective, and its range is the same as the range of the map $x\mapsto e\cdot x$.

Proof: Apply D2 to the submodule $Z=\operatorname{range}(e.\text{mulVecLin})$. The definition of `imE` is `subE` of that range.

## D4. `Formalism.L2.DIV.subHasRat_of_span`

Let $K$ be a field with a star-ring structure, $n$ a natural number, $Z\le K^n$, and $T\subseteq K^n$. Assume that the $K$-span of $T$ is $Z$, and that every vector in $T$ has all coordinates in `cmMax K`. Then $Z$ satisfies `SubHasRatBasis`.

Proof: Choose a basis of the span of $T$, transfer it across the equality $\operatorname{span}(T)=Z$, reindex it to $\operatorname{Fin}(\operatorname{subDim} Z)$, and use the hypothesis on $T$ to show every coordinate of every basis vector lies in `cmMax K`.

## D5. `Formalism.L2.DIV.subE_rat`

Let $Z\le K^n$ and assume $Z$ has a rational basis, i.e. `SubHasRatBasis Z`. Then for every $i\in\operatorname{Fin} n$ and $j\in\operatorname{Fin}(\operatorname{subDim} Z)$, the entry

$$
\operatorname{subE}(Z)_{ij}
$$

belongs to `cmMax K`.

Proof: Because `SubHasRatBasis Z` holds, the chosen basis `subBasis Z` is the chosen rational basis; apply its defining property.

## D6. `Formalism.L2.DIV.image_idempotent_rational`

The theorem proves `ImERat`. Explicitly, for every field $K$ with star-ring structure, every $n$, and every square matrix $e$ of size $n$, if every entry of $e$ lies in `cmMax K`, then every entry of `imE(e)` also lies in `cmMax K`.

Proof: Apply D4 to the range of $e.\text{mulVecLin}$, using the rows of $e$ (equivalently the transpose) as spanning vectors. The hypothesis gives the required `cmMax` membership, and D5 gives the entries of `subE` of the range.

## D7. `Formalism.L2.DIV.CSD.I_actMat`

Let $S$ be a `CSD K`, $G$ a finite group, $r$ a representation of $G$ on $S.\text{Forms}$, $t\in G$, and $x\in K^{S.\dim}$. Then

$$
S.I\bigl(\operatorname{actMat}_{S,r}(t)\cdot x\bigr)
=
r(t)\bigl(\operatorname{basis}_{S}.\operatorname{equivFun}^{-1}(x)\bigr)
$$

as an element of $S.\text{Cl}\to S.V$.

Proof: Apply the coordinate equivalence of `S.basis` to both sides; the left side becomes the matrix-vector action of the matrix of $r(t)$, and the right side is the corresponding linear-map action.

## D8. `Formalism.L2.DIV.CSD.actHom`

For a `CSD K` object $S$, a finite group $G$, and a representation $r$ of $G$ on $S.\text{Forms}$, this definition gives the group homomorphism

$$
G\longrightarrow \operatorname{Mat}_{S.\dim\times S.\dim}(K)
$$

whose underlying map is $t\mapsto \operatorname{actMat}_{S,r}(t)$. Its `map_one` field states that the identity of $G$ maps to the identity matrix; its `map_mul` field states that

$$
\operatorname{actMat}_{S,r}(s t)
=
\operatorname{actMat}_{S,r}(s)\operatorname{actMat}_{S,r}(t).
$$

## D9. `Formalism.L2.DIV.CSD.gaMat_eq_lift`

For $S$, $G$, $r$, and $a\in K[G]$,

$$
\operatorname{gaMat}_{S,r}(a)
=
\operatorname{lift}_K(\operatorname{actHom}_{S,r})(a),
$$

where the lift is the algebra homomorphism from $K[G]$ to matrices induced by the group homomorphism `actHom`.

Proof: Unfold `gaMat` and the monoid-algebra lift; rewrite the finite sum over the support of $a$ as a finite sum over all of $G$, using that missing coefficients are zero.

## D10. `Formalism.L2.DIV.action_matrix_spec`

The theorem proves `ActMatSpec`. Explicitly, for every $S$, finite group $G$, representation $r$ of $G$ on $S.\text{Forms}$, $t\in G$, and $x\in K^{S.\dim}$,

$$
S.I\bigl(\operatorname{actMat}_{S,r}(t)\cdot x\bigr)
=
r(t)\bigl(\operatorname{basis}_S.\operatorname{equivFun}^{-1}(x)\bigr).
$$

Proof: This is exactly D7.

## D11. `Formalism.L2.DIV.group_action_matrix_hom`

The theorem proves `GaMatHom`. Explicitly, for every $S$, finite group $G$, and representation $r$,

$$
\operatorname{gaMat}_{S,r}(1)=1
$$

and for all $a,b\in K[G]$,

$$
\operatorname{gaMat}_{S,r}(ab)
=
\operatorname{gaMat}_{S,r}(a)\operatorname{gaMat}_{S,r}(b).
$$

Proof: Use D9 to identify `gaMat` with the monoid-algebra lift of `actHom`, and use the homomorphism properties of that lift.

## D12. `Formalism.L2.DIV.mem_valLatF`

Let $K$ be a number field with star-ring structure, $n$ a natural number, $Cl$ and $V$ types, with $V$ an additive commutative group and a $K$-module, also a module over $\mathcal O_K$, satisfying the scalar-tower condition. Let

$$
I:(K^n)\to (Cl\to V)
$$

be $K$-linear, and let $N:Cl\to \operatorname{Submodule}_{\mathcal O_K}(V)$. For $x\in K^n$,

$$
x\in \operatorname{valLatF}(I,N)
\iff
\forall c:Cl,\quad I(x)(c)\in N(c).
$$

Proof: Unfold `valLatF` as the comap of the product submodule $\prod_c N(c)$; membership in the product means membership in every factor.

## D13. `Formalism.L2.DIV.action_preserves_lattice`

The theorem proves `ActLat`. Explicitly, for every $S$, finite group $G$, representation $r$, if $S.\text{ActGood}(r)$ holds, then for every $t\in G$,

$$
\forall x\in S.\text{nabLat},\quad
\operatorname{actMat}_{S,r}(t)\cdot x\in S.\text{nabLat},
$$

and

$$
\forall x\in S.\text{delLat},\quad
\operatorname{actMat}_{S,r}(t)\cdot x\in S.\text{delLat}.
$$

Proof: Use D12 to reduce lattice membership to coordinatewise membership. Rewrite $S.I(\operatorname{actMat}(t)\cdot x)$ using D7, then apply the `nab_stable` and `del_stable` fields of `ActGood`.

## D14. `Formalism.L2.DIV.CSD.actMat_unitary`

Assume $S.\text{ActGood}(r)$. For every $t\in G$,

$$
\bigl(\operatorname{actMat}_{S,r}(t)\bigr)^{\mathsf H}
H_S
\operatorname{actMat}_{S,r}(t)
=
H_S.
$$

Proof: A private dot-product lemma identifies $\langle x,H_S y\rangle$ with the class sum $S.\text{csum}(S.I x)(S.I y)$. The `unitary` field of `ActGood` makes this class sum invariant under $r(t)$. Comparing matrix entries on standard basis vectors gives the matrix identity.

## D15. `Formalism.L2.DIV.CSD.actMat_mul_inv`

For every $t\in G$,

$$
\operatorname{actMat}_{S,r}(t)
\operatorname{actMat}_{S,r}(t^{-1})
=
1.
$$

Proof: Apply `actHom` to $t t^{-1}=1$ and use its multiplicativity and unit-preservation.

## D16. `Formalism.L2.DIV.CSD.actMat_adj`

Assume $S.\text{ActGood}(r)$. For every $t\in G$,

$$
\bigl(\operatorname{actMat}_{S,r}(t)\bigr)^{\mathsf H}H_S
=
H_S\operatorname{actMat}_{S,r}(t^{-1}).
$$

Proof: Insert the identity $\operatorname{actMat}(t)\operatorname{actMat}(t^{-1})=1$ on the right of the left side, reassociate, and use D14.

## D17. `Formalism.L2.DIV.group_action_matrix_adjoint`

The theorem proves `GaMatAdj`. Explicitly, for every $S$, finite group $G$, representation $r$, if $S.\text{ActGood}(r)$, then for every $a\in K[G]$,

$$
\bigl(\operatorname{gaMat}_{S,r}(a)\bigr)^{\mathsf H}H_S
=
H_S\operatorname{gaMat}_{S,r}(\operatorname{gaStar}(a)).
$$

Proof: Use D9 to rewrite `gaMat` as the lift of `actHom`. Expand `gaStar` as a sum over group elements, apply conjugate transpose and multiplicativity, then use D16 termwise.

## D18. `Formalism.L2.DIV.CSD.gaMat_lvlIdem`

For a subgroup $P\le G$ and a character $\psi:P\to K^\times$,

$$
\operatorname{gaMat}_{S,r}(\operatorname{lvlIdem}(P,\psi))
=
\sum_{h\in P}
\left(
|P|^{-1}\cdot (\psi(h^{-1}):K)
\right)
\operatorname{actMat}_{S,r}(h),
$$

where $|P|=\operatorname{Nat.card}(P)$.

Proof: Use D9 and the definition of `lvlIdem`; the lift sends each single term to the corresponding scalar multiple of `actMat`.

## D19. `Formalism.L2.DIV.CSD.actMat_mul_lvlIdem`

For $k\in P$,

$$
\operatorname{actMat}_{S,r}(k)\,
\operatorname{gaMat}_{S,r}(\operatorname{lvlIdem}(P,\psi))
=
(\psi(k):K)\,
\operatorname{gaMat}_{S,r}(\operatorname{lvlIdem}(P,\psi)).
$$

Proof: Write `actMat(k)` as `gaMat` of the single basis element $k$ with coefficient $1$. Apply the private single-times-`lvlIdem` identity, then use D9 to move back to `gaMat`.

## D20. `Formalism.L2.DIV.CSD.lvlIdem_mulVec_of_mem`

If $x\in S.\text{lvlPart}(r,P,\psi)$, then

$$
\operatorname{gaMat}_{S,r}(\operatorname{lvlIdem}(P,\psi))\cdot x = x.
$$

Proof: Expand `gaMat(lvlIdem)` using D18 and distribute the matrix-vector product over sums and scalar multiples. On each $h\in P$, use the defining eigenvalue equation of `lvlPart`; the products $\psi(h^{-1})\psi(h)$ cancel, and the remaining sum of $|P|^{-1}$ over $P$ gives $1$.

## D21. `Formalism.L2.DIV.level_part_spec`

The theorem proves `LvlPartSpec`. Explicitly, for every $S$, finite group $G$, representation $r$, subgroup $P\le G$, and character $\psi:P\to K^\times$,

$$
\operatorname{range}\bigl(
x\mapsto \operatorname{gaMat}_{S,r}(\operatorname{lvlIdem}(P,\psi))\cdot x
\bigr)
=
S.\text{lvlPart}(r,P,\psi).
$$

Proof: For the forward inclusion, use D19 to show that every vector in the range satisfies the eigenvalue conditions. For the reverse inclusion, if $x$ lies in `lvlPart`, D20 gives $x=\operatorname{gaMat}(\operatorname{lvlIdem})\cdot x$, so $x$ is in the range.

## D22. `Formalism.L2.DIV.coeff_mul_fin`

Let $K$ be a field, $G$ a finite group, $a,b\in K[G]$, and $u\in G$. Then

$$
(a b).\operatorname{coeff}(u)
=
\sum_{s\in G}
a.\operatorname{coeff}(s)\,
b.\operatorname{coeff}(s^{-1}u).
$$

Proof: Expand $a$ and $b$ as sums of single terms using D23; multiply the sums and extract the coefficient of $u$. Only the term with $s^{-1}u$ survives.

## D23. `Formalism.L2.DIV.eq_sum_single`

For every $a\in K[G]$,

$$
a=\sum_{t\in G}\operatorname{single}(t,a.\operatorname{coeff}(t)).
$$

Proof: Compare coefficients: for each $u\in G$, only the summand $t=u$ contributes.

## D24. `Formalism.L2.DIV.gaStar_add`

For a star-ring $K$ and $a,b\in K[G]$,

$$
\operatorname{gaStar}(a+b)=\operatorname{gaStar}(a)+\operatorname{gaStar}(b).
$$

Proof: Expand `gaStar` and use additivity of coefficients and of the star operation; distribute the finite sum.

## D25. `Formalism.L2.DIV.gaStar_zero`

$$
\operatorname{gaStar}(0)=0.
$$

Proof: Expand the definition and use that all coefficients of $0$ are zero.

## D26. `Formalism.L2.DIV.gaStar_single`

For $t\in G$ and $x\in K$,

$$
\operatorname{gaStar}(\operatorname{single}(t,x))
=
\operatorname{single}(t^{-1},\star x).
$$

Proof: Expand the sum defining `gaStar`; the only nonzero coefficient is at $t$, and the coefficient is $\star x$.

## D27. `Formalism.L2.DIV.gaStar_sum`

For a finite index set $\iota$, a finite set $s\subseteq\iota$, and a family $f:\iota\to K[G]$,

$$
\operatorname{gaStar}\left(\sum_{i\in s} f_i\right)
=
\sum_{i\in s}\operatorname{gaStar}(f_i).
$$

Proof: Induction on the finite set, using D24 and D25.

## D28. `Formalism.L2.DIV.gaStar_mul`

For $a,b\in K[G]$,

$$
\operatorname{gaStar}(a b)
=
\operatorname{gaStar}(b)\operatorname{gaStar}(a).
$$

Proof: Expand $a$ and $b$ as sums of single terms via D23; apply D27 and D26; use $(s t)^{-1}=t^{-1}s^{-1}$ and $\star(xy)=\star y\,\star x$. Reindex the double sum to match the right-hand side.

## D29. `Formalism.L2.DIV.level_idempotent_bot`

The theorem proves `LvlIdemBot`. Explicitly, for every field $K$, finite group $G$, and character $\psi:(\bot)\to K^\times$ on the trivial subgroup,

$$
\operatorname{lvlIdem}(\bot,\psi)=1.
$$

Proof: The trivial subgroup has a single element; the defining sum reduces to one single term at $1$, whose coefficient is $1$.

## D30. `Formalism.L2.DIV.single_mul_lvlIdem`

For $P\le G$, $\psi:P\to K^\times$, and $h\in P$,

$$
\operatorname{single}(h,1)\operatorname{lvlIdem}(P,\psi)
=
(\psi(h):K)\operatorname{lvlIdem}(P,\psi).
$$

Proof: Expand `lvlIdem` and multiply by the single term. Reindex the sum over $P$ by left multiplication by $h$, then use multiplicativity of $\psi$ and cancellation of $\psi(h)\psi(h^{-1})$.

## D31. `Formalism.L2.DIV.lvlIdem_idem`

Assume $\operatorname{CharZero} K$. For every $P\le G$ and $\psi:P\to K^\times$,

$$
\operatorname{lvlIdem}(P,\psi)^2
=
\operatorname{lvlIdem}(P,\psi).
$$

Proof: Expand the left factor as the defining sum and apply D30 to each summand. The sum over all $h\in P$ produces $|P|\cdot |P|^{-1}$ times `lvlIdem`, which is $1$.

## D32. `Formalism.L2.DIV.coeff_lvlIdem`

For $P\le G$, $\psi:P\to K^\times$, and $t\in G$, either there exists $h\in P$ with $h=t$ (in $G$) and

$$
(\operatorname{lvlIdem}(P,\psi)).\operatorname{coeff}(t)
=
|P|^{-1}(\psi(h^{-1}):K),
$$

or

$$
(\operatorname{lvlIdem}(P,\psi)).\operatorname{coeff}(t)=0.
$$

Proof: Expand `lvlIdem` as a sum of single terms and extract the coefficient of $t$. If $t\in P$, exactly one summand contributes; otherwise none contribute.

## D33. `Formalism.L2.DIV.star_of_pow_eq_one`

Let $v_0$ be an infinite place of a number field $K$, assume `IsConjAt v0`, let $u\in K$, and let $n\neq 0$. If $u^n=1$, then

$$
\star u = u^{-1}.
$$

Proof: Apply the embedding $v_0$ and use `IsConjAt`. The problem reduces to the complex fact that if $z^n=1$, then $\overline z=z^{-1}$, proved by showing $\|z\|=1$.

## D34. `Formalism.L2.DIV.mem_cmMax_of_pow_eq_one`

Under the same hypotheses as D33, if $u^n=1$, then $u\in\operatorname{cmMax} K$.

Proof: Use D33 to compute $\star u=u^{-1}$. For every embedding $\sigma:K\to\mathbb C$, apply the same complex conjugation identity to $\sigma(u)$, whose $n$-th power is also $1$.

## D35. `Formalism.L2.DIV.exists_int_of_pow_eq_one`

If $u\in K$, $n\neq 0$, and $u^n=1$, then there exists $b\in\mathcal O_K$ such that $b=u$ in $K$.

Proof: $u$ is integral over $\mathbb Z$, being a root of $X^n-1$. Hence $u$ lies in the integral closure of $\mathbb Z$ in $K$, namely $\mathcal O_K$.

## D36. `Formalism.L2.DIV.psi_pow`

For $P\le G$, $\psi:P\to K^\times$, and $h\in P$,

$$
((\psi(h):K^\times):K)^{|P|}=1.
$$

Proof: In the finite group $P$, $h^{|P|}=1$. Apply $\psi$ and then the unit-to-field coercion.

## D37. `Formalism.L2.DIV.level_idempotent_spec`

The theorem proves `LvlIdemSpec`. Explicitly, for every number field $K$ with star-ring structure, every infinite place $v_0$ with `IsConjAt v0`, every finite group $G$, every subgroup $P\le G$, and every character $\psi:P\to K^\times$, the element `lvlIdem(P,ψ)` is a projection element in the sense of `IsProjElt` with integer parameter $|P|$, and for every $h\in P$,

$$
\operatorname{single}(h,1)\operatorname{lvlIdem}(P,\psi)
=
(\psi(h):K)\operatorname{lvlIdem}(P,\psi).
$$

Proof: Idempotence is D31. The self-adjointness `gaStar(lvlIdem)=lvlIdem` follows by expanding D18/`gaStar`, reindexing by inverse, and using D33 together with D36. Rationality of coefficients follows from D32 and D34. Integrality of coefficients follows from D32, D35, and D36. The action identity is D30.

## D38. `Formalism.L2.DIV.goodAtSpec_of`

Assume `IdemOfSpec` and `LvlIdemSpec`. Then `GoodAtSpec` holds. Explicitly, for every admissible $K,v_0,G,X,P,\psi$, the product

$$
\operatorname{goodAt}(X,P,\psi)=\operatorname{idemOf}(X)\operatorname{lvlIdem}(P,\psi)
$$

is a projection element with parameter $|G|\cdot |P|$.

Proof: Unpack the two hypotheses. Idempotence uses centrality of `idemOf(X)` to commute it with `lvlIdem(P,ψ)`. Self-adjointness uses D28 and the self-adjointness of both factors. Rationality of coefficients uses D22 and closure of `cmMax` under sums and products. Integrality uses the integrality of the two factors and the product of the scaling parameters.

## D39. `Formalism.L2.DIV.trace_isIntegral_of_pow_eq_one`

Let $k$ be an algebraically closed field, $V$ a finite-dimensional $k$-vector space, and $f:V\to V$ a linear endomorphism. If $N\neq 0$ and $f^N=1$, then the trace of $f$ is integral over $\mathbb Z$.

Proof: The trace is the sum of the roots of the characteristic polynomial. Each eigenvalue $\mu$ satisfies $\mu^N=1$, hence is integral over $\mathbb Z$. A finite sum of integral elements is integral.

## D40. `Formalism.L2.DIV.IsAbsIrrChar.conj`

If $\chi:G\to K$ is an absolute irreducible character, then for all $s,t\in G$,

$$
\chi(s t s^{-1})=\chi(t).
$$

Proof: Realize $\chi$ as the trace character of an irreducible representation over an algebraic closure. Trace is invariant under conjugation by $s$.

## D41. `Formalism.L2.DIV.IsAbsIrrChar.isIntegral`

If $\chi:G\to K$ is an absolute irreducible character, then for every $t\in G$, $\chi(t)$ is integral over $\mathbb Z$.

Proof: For the corresponding representation $\rho$, $\rho(t)^{|G|}=1$. By D39, its trace is integral. The character value $\chi(t)$ is the image of this trace under the embedding into the algebraic closure, and integrality descends through the injective algebra map.

## D42. `Formalism.L2.DIV.chiIdem_comm_single`

Assume $\chi:G\to K$ is conjugation-invariant, i.e.

$$
\forall s,t,\quad \chi(s t s^{-1})=\chi(t).
$$

Then for every $s\in G$ and $x\in K$,

$$
\operatorname{single}(s,x)\operatorname{chiIdem}(\chi)
=
\operatorname{chiIdem}(\chi)\operatorname{single}(s,x).
$$

Proof: Compare coefficients using D22 and the explicit coefficient formula for `chiIdem`. The conjugation invariance of $\chi$ makes the two coefficient expressions equal.

## D43. `Formalism.L2.DIV.idemOf_central`

Let $X$ be a finite set of absolute irreducible characters of $G$. Then for every $b\in K[G]$,

$$
b\,\operatorname{idemOf}(X)
=
\operatorname{idemOf}(X)\,b.
$$

Proof: Expand $b$ as a sum of single terms via D23. For each character $\chi\in X$, use D40 to obtain conjugation invariance and D42 to commute with each single term. Sum over $X$.

## D44. `Formalism.L2.DIV.coeff_chiIdem`

For every $\chi:G\to K$ and $t\in G$,

$$
(\operatorname{chiIdem}(\chi)).\operatorname{coeff}(t)
=
\chi(1)\,|G|^{-1}\,\chi(t^{-1}).
$$

Proof: Expand `chiIdem` as a sum of single terms and extract the coefficient of $t$; only the summand indexed by $t$ contributes.

## D45. `Formalism.L2.DIV.coeff_idemOf`

For every finite set $X$ of characters and $t\in G$,

$$
(\operatorname{idemOf}(X)).\operatorname{coeff}(t)
=
\sum_{\chi\in X}
\chi(1)\,|G|^{-1}\,\chi(t^{-1}).
$$

Proof: Sum D44 over $\chi\in X$.

## D46. `Formalism.L2.DIV.idemOf_integral`

Let $X$ be a finite set of absolute irreducible characters. For every $t\in G$, there exists $b\in\mathcal O_K$ such that

$$
b=(|G|:K)\cdot(\operatorname{idemOf}(X)).\operatorname{coeff}(t).
$$

Proof: Use D45. Each term $|G|\cdot \chi(1)/|G|\cdot \chi(t^{-1})=\chi(1)\chi(t^{-1})$ is a product of two integral elements by D41, hence integral. The sum is integral, so it lies in $\mathcal O_K$.

## D47. `Formalism.L2.DIV.trace_inv_of_pow_eq_one`

Let $B,C$ be complex square matrices of size $n$. If $N\neq 0$, $B^N=1$, and $CB=1$, then

$$
\operatorname{trace}(C)
=
\overline{\operatorname{trace}(B)}.
$$

Proof: Define

$$
H=\sum_{k=0}^{N-1}(B^k)^{\mathsf H}B^k.
$$

Using $B^N=1$, one shows $B^{\mathsf H}HB=H$. The matrix $H$ is positive definite and hence invertible. From $CB=1$ and the identity for $H$, one obtains $C=H^{-1}B^{\mathsf H}H$. Then cyclicity of trace and the conjugate-transpose trace identity give the result.

## D48. `Formalism.L2.DIV.IsAbsIrrChar.map_inv`

If $\chi$ is an absolute irreducible character, $\sigma:K\to\mathbb C$ is a field embedding, and $t\in G$, then

$$
\sigma(\chi(t^{-1}))
=
\overline{\sigma(\chi(t))}.
$$

Proof: Choose a realization of $\chi$ over an algebraic closure of $K$, map it to $\mathbb C$ using a lift of $\sigma$, and apply D47 to the matrices representing $t$ and $t^{-1}$. The trace relation is exactly the claimed identity.

## D49. `Formalism.L2.DIV.IsAbsIrrChar.star_eq`

Assume `IsConjAt v0` and let $\chi$ be an absolute irreducible character. For every $t\in G$,

$$
\star(\chi(t))=\chi(t^{-1}).
$$

Proof: Apply the embedding $v_0$ and use `IsConjAt` together with D48.

## D50. `Formalism.L2.DIV.IsAbsIrrChar.mem_cmMax`

Assume `IsConjAt v0` and let $\chi$ be an absolute irreducible character. For every $t\in G$,

$$
\chi(t)\in\operatorname{cmMax} K.
$$

Proof: Use D49 and D48 to verify the defining condition: for every embedding $\sigma:K\to\mathbb C$,

$$
\sigma(\star\chi(t))=\overline{\sigma(\chi(t))}.
$$

## D51. `Formalism.L2.DIV.chiIdem_selfAdj`

Assume `IsConjAt v0` and let $\chi$ be an absolute irreducible character. Then

$$
\operatorname{gaStar}(\operatorname{chiIdem}(\chi))
=
\operatorname{chiIdem}(\chi).
$$

Proof: Expand `chiIdem`, apply D27 and D26, reindex the sum by inversion, and use D49 to identify the starred coefficients.

## D52. `Formalism.L2.DIV.idemOfSpec_of`

Assume the following hypothesis: for every field $K$ of characteristic zero, every finite group $G$, and every finite set $X$ of absolute irreducible characters of $G$,

$$
\operatorname{idemOf}(X)^2=\operatorname{idemOf}(X).
$$

Then `IdemOfSpec` holds. Explicitly, under this hypothesis, for every number field $K$ with star-ring structure, every `IsConjAt` infinite place $v_0$, every finite group $G$, and every finite set $X$ of absolute irreducible characters, `idemOf(X)` is a projection element with parameter $|G|$, and it is central in $K[G]$.

Proof: Use the assumed idempotence. Self-adjointness follows from D51. Rationality of coefficients follows from D50 and closure of `cmMax`. Integrality follows from D46. Centrality is D43.

## D53. `Formalism.L2.DIV.schur_scalar`

Let $k$ be an algebraically closed field, $G$ a group, $V$ a finite-dimensional $k$-vector space, and $\rho$ an irreducible representation of $G$ on $V$. If $T:V\to V$ is a linear map commuting with the action, i.e.

$$
T(\rho(g)v)=\rho(g)(T(v))
$$

for all $g,v$, then there exists $c\in k$ such that $T=c\cdot\mathrm{id}$.

Proof: Apply Schur’s lemma to the intertwining map determined by $T$; over an algebraically closed field the endomorphism algebra of an irreducible representation is one-dimensional.

## D54. `Formalism.L2.DIV.convA`

Let $k$ be algebraically closed, $G$ finite, $V$ finite-dimensional, and $\rho$ an irreducible representation. Let $\phi:G\to k$ be a class function, i.e.

$$
\phi(g s g^{-1})=\phi(s).
$$

For every $u\in G$,

$$
\left(\sum_{s\in G}\phi(s)\,\chi_\rho(s u)\right)\dim V
=
\left(\sum_{s\in G}\phi(s)\,\chi_\rho(s)\right)\chi_\rho(u).
$$

Proof: Define $T=\sum_s \phi(s)\rho(s)$. The class-function condition makes $T$ intertwine the representation. By D53, $T=c\cdot\mathrm{id}$. Compute $\operatorname{trace}(T\rho(u))$ in two ways; taking $u=1$ determines $c$, yielding the identity.

## D55. `Formalism.L2.DIV.conv_char`

Let $K$ have characteristic zero, and let $\chi,\chi'$ be absolute irreducible characters of the finite group $G$. For every $u\in G$,

$$
\left(\sum_{s\in G}\chi(s^{-1})\chi'(s u)\right)\chi'(1)
=
\begin{cases}
|G|\,\chi'(u), & \chi=\chi',\\
0, & \chi\neq\chi'.
\end{cases}
$$

Proof: Work over an algebraic closure and apply D54 to the representation with character $\chi'$ and the class function $s\mapsto\chi(s^{-1})$. Evaluate the resulting sum using character orthogonality. The equality $\chi=\chi'$ is equivalent to equivalence of the corresponding irreducible representations.

## D56. `Formalism.L2.DIV.chiIdem_mul`

For absolute irreducible characters $\chi,\chi'$,

$$
\operatorname{chiIdem}(\chi)\operatorname{chiIdem}(\chi')
=
\begin{cases}
\operatorname{chiIdem}(\chi'), & \chi=\chi',\\
0, & \chi\neq\chi'.
\end{cases}
$$

Proof: Compare coefficients using D22 and D44. Substitute the convolution identity D55 and simplify.

## D57. `Formalism.L2.DIV.idemOf_mul_self`

If $X$ is a finite set of absolute irreducible characters, then

$$
\operatorname{idemOf}(X)^2=\operatorname{idemOf}(X).
$$

Proof: Expand `idemOf` as a sum over $X$. Apply D56 to each pair of characters and use the finite-sum identity that selects the terms with $\chi=\chi'$.

## D58. `Formalism.L2.DIV.idempotent_spec`

The theorem proves `IdemOfSpec`.

Proof: Apply D52 with the idempotence provided by D57.

## D59. `Formalism.L2.DIV.good_at_spec`

The theorem proves `GoodAtSpec`.

Proof: Apply D38 using D58 (`IdemOfSpec`) and D37 (`LvlIdemSpec`).

## D60. `Formalism.L2.DIV.range_V0E`

Let $S$ be a `CSD K`, $G$ finite, $r$ a representation on $S.\text{Forms}$, $X$ a finite set of characters, $P\le G$, and $\psi:P\to K^\times$. Assume

$$
\operatorname{idemOf}(X)^2=\operatorname{idemOf}(X)
$$

and

$$
\operatorname{lvlIdem}(P,\psi)\operatorname{idemOf}(X)
=
\operatorname{idemOf}(X)\operatorname{lvlIdem}(P,\psi).
$$

Then

$$
\operatorname{range}\bigl(S.V0E(r,X,P,\psi)\bigr)
=
\operatorname{range}\bigl(\operatorname{gaMat}_{S,r}(\operatorname{idemOf}(X))\bigr)
\cap
S.\text{lvlPart}(r,P,\psi).
$$

Proof: Use D3 to replace the range of `cutE` by the range of `gaMat(goodAt)`. Rewrite `goodAt` as the product `idemOf(X) * lvlIdem(P,ψ)`. Use D11 to translate multiplication of algebra elements into matrix multiplication, D21 to identify the level part, and the assumed idempotence and commutation to prove both inclusions.

## D61. `Formalism.L2.DIV.good_part_spec_of_central`

Assume `IdemOfCentral`. Then `GoodPartSpec` holds.

Proof: From `IdemOfCentral`, obtain idempotence and centrality of `idemOf(X)`. Apply D60 with the commutator $\operatorname{lvlIdem}(P,\psi)\operatorname{idemOf}(X)=\operatorname{idemOf}(X)\operatorname{lvlIdem}(P,\psi)$.

## D62. `Formalism.L2.DIV.star_mem_cmMax`

If $a\in\operatorname{cmMax} K$, then $\star a\in\operatorname{cmMax} K$.

Proof: Use the defining condition for all embeddings $\sigma:K\to\mathbb C$ and the fact that complex conjugation is involutive.

## D63. `Formalism.L2.DIV.map_injective_of_injective`

Let $E$ be an $n\times d$ matrix over a field $K$. If $x\mapsto E x$ is injective, then for every field embedding $\sigma:K\to\mathbb C$, the map

$$
x\mapsto (E\text{ mapped by }\sigma)x
$$

is also injective.

Proof: Injectivity of $E$ implies its rank is $d$. Hence the transpose has full row rank and admits a left inverse over $K$. Applying $\sigma$ gives a left inverse of the mapped matrix, hence injectivity.

## D64. `Formalism.L2.DIV.cut_posDef`

Let $H$ be an $n\times n$ matrix, $E$ an $n\times d$ matrix, and $N>0$. Assume $E$ has injective matrix-vector action and all entries of $E$ lie in `cmMax K`. Let $v$ be an infinite place and assume $(H\text{ mapped by }v)$ is positive definite. Then

$$
\left(
N^{-1}\cdot E^{\mathsf H} H E
\text{ mapped by }v
\right)
$$

is positive definite.

Proof: Use D63 to show the embedded $E$ has injective matrix-vector action. The rationality hypothesis on $E$ lets one move the embedding past conjugate transpose. Positive definiteness is preserved by conjugation with an injective matrix and by the positive scalar $N^{-1}$.

## D65. `Formalism.L2.DIV.gaMat_rat`

Assume $S.\text{ActRat}(r)$, meaning all entries of every `actMat` lie in `cmMax K`. If all coefficients of $a\in K[G]$ lie in `cmMax K`, then every entry of

$$
\operatorname{gaMat}_{S,r}(a)
$$

lies in `cmMax K`.

Proof: Expand `gaMat` as a finite sum over $G$ of coefficient times `actMat`. Use closure of `cmMax` under multiplication and finite sums.

## D66. `Formalism.L2.DIV.good_part_hermitian_of_spec`

Assume `GoodAtSpec`. Then `GoodPartHermitianSpec` holds. Explicitly, for every admissible $S,v_0,G,r,X,P,\psi$, if $S.H$ has all entries in `cmMax K` and all its embedded forms are positive definite, and if $S.\text{ActRat}(r)$ holds, then:

1. every entry of $S.V0E(r,X,P,\psi)$ lies in `cmMax K`;
2. every entry of $S.\text{goodPartHermitianForm}(r,X,P,\psi)$ lies in `cmMax K`;
3. for every infinite place $v$, the embedded good-part Hermitian form is positive definite.

Proof: Use `GoodAtSpec` to get rationality of the coefficients of `goodAt`; D6/D65 give rationality of `V0E`. The good-part form is $|P|^{-1}$ times $E^{\mathsf H} H E$; rationality follows from D62 and closure under products and sums. Positive definiteness follows from D64.

## D67. `Formalism.L2.DIV.lvlOpSpec_of`

Assume `CutOrthProj` and `LvlIdemSpec`. Then `LvlOpSpec` holds. Explicitly, for every admissible $S,v_0,G,r,P,\psi,a$ with $a$ commuting with $\operatorname{lvlIdem}(P,\psi)$,

$$
S.\text{lvlE}\, S.\text{lvlOp}(a)
=
S.\text{gaMat}(a)\, S.\text{lvlE},
$$

and for every $b\in K[G]$,

$$
S.\text{lvlOp}(b a)
=
S.\text{lvlOp}(b)\,S.\text{lvlOp}(a).
$$

Proof: Use `LvlIdemSpec` to know that `lvlIdem` is idempotent and self-adjoint. Apply `CutOrthProj` to `lvlIdem(P,ψ)` to get the orthogonal projection relation and the identity $E P_r = \operatorname{gaMat}(\operatorname{lvlIdem})$. The commutation hypothesis with $a$ allows the matrix algebra identities to be rearranged.

## D68. `Formalism.L2.DIV.exists_mul_of_range_le`

Let $A$ be an $m\times n$ matrix and $B$ an $m\times p$ matrix over a field $K$. If

$$
\operatorname{range}(x\mapsto Bx)\subseteq
\operatorname{range}(x\mapsto Ax),
$$

then there exists an $n\times p$ matrix $C$ such that

$$
B=A C.
$$

Proof: For each column of $B$, the range inclusion gives a vector $c_j$ with $A c_j$ equal to that column. Assemble these column vectors into $C$.

## D69. `Formalism.L2.DIV.cutOrthProj_of`

Assume `ImESpec`, `GaMatHom`, and `GaMatAdj`. Then `CutOrthProj` holds. Explicitly, for every admissible $S,v_0,G,r,a$ with $a^2=a$ and $\operatorname{gaStar}(a)=a$,

$$
\operatorname{IsOrthProj}(S.H,S.\text{cutE}(a),S.\text{cutPr}(a))
$$

and

$$
S.\text{cutE}(a)\,S.\text{cutPr}(a)
=
S.\text{gaMat}(a).
$$

Proof: `ImESpec` gives injectivity of `cutE(a)` and identifies its range with the range of `gaMat(a)`. The reference theorem `orthogonal_projection_exists` gives the orthogonal projection onto that range and its explicit formula. Use `GaMatHom`, `GaMatAdj`, idempotence, and self-adjointness to prove that the product of `cutE` and `cutPr` equals `gaMat(a)`.

## D70. `Formalism.L2.DIV.boundsIHyps_of`

Assume `CutOrthProj`, `GoodAtSpec`, and `ActLat`. Then `BoundsIHyps` holds. Explicitly, for every admissible $S,v_0,G,r,X,P,\psi$, one has the orthogonal projection identities for $S.V0E(r,X,P,\psi)$ and $S.\text{goodPartProjection}(r,X,P,\psi)$, the product formula

$$
S.V0E\,S.\text{goodPartProjection}
=
\sum_{t\in G}(\operatorname{goodAt}(X,P,\psi)).\operatorname{coeff}(t)\,
\operatorname{actMat}_{S,r}(t),
$$

the integrality condition

$$
\forall t\in G,\ \exists b\in\mathcal O_K,\quad
b=(|G|\cdot |P|:K)(\operatorname{goodAt}(X,P,\psi)).\operatorname{coeff}(t),
$$

and stability of $S.\text{delLat}$ under every `actMat`.

Proof: `GoodAtSpec` gives the projection-element properties of `goodAt`. Apply `CutOrthProj` to the idempotent and self-adjoint `goodAt` to obtain the first two assertions. Integrality is the `integral` field of `IsProjElt`. Stability is the second half of `ActLat`.

## D71. `Formalism.L2.DIV.mem_dual_iff`

Let $h$ be a sesquilinear form on $K^n$, $L\le\mathcal O_K^n$, and $x\in K^n$. Then

$$
x\in\operatorname{dual}(h,L)
\iff
\forall y\in L,\quad h(y,x)\in(1:\operatorname{Submodule}_{\mathcal O_K}(K)).
$$

Proof: Unfold `dual` as the infimum of the comaps defining the Hermitian dual. Membership in the infimum means membership in every comap, which is exactly the displayed condition.

## D72. `Formalism.L2.DIV.hform_smul`

For $c\in K$, an $n\times n$ matrix $H$, and $y,x\in K^n$,

$$
\operatorname{hform}(cH)(y,x)
=
\operatorname{hform}(H)(y,c x).
$$

Proof: Use the explicit formula $\operatorname{hform}(M)(u,v)=\star u\cdot(Mv)$ and the fact that matrix-vector multiplication is linear in the vector.

## D73. `Formalism.L2.DIV.boundsIAt_of`

Assume `BoundsIHyps`. Then `BoundsIAt` holds. Explicitly, for every admissible $S,v_0,s$ with $S.\text{Good}(s)$, every $G,r,X,P,\psi$, the lattices $S.\text{nabLat}$ and $S.Mt(r,X,P,\psi)$ are lattices, and for every

$$
x\in\operatorname{dual}(\operatorname{hform}(S.\text{goodPartHermitianForm}(r,X,P,\psi)), S.Mt(r,X,P,\psi)),
$$

one has

$$
((|G|\cdot s:\mathbb N):\mathcal O_K)\cdot x\in S.Mt(r,X,P,\psi).
$$

Proof: Use `BoundsIHyps` and the reference class-field bound `bounds_class_field_fixed`. Convert the dual condition for the good-part Hermitian form to one for the cut form by scaling with $|P|^{-1}$; D72 controls the scaling. Cancel the $|P|$ factor to obtain the stated $|G|s$ scaling.

## D74. `Formalism.L2.DIV.lvlDualLe_of`

Assume `CutOrthProj`, `LvlIdemSpec`, and `ActLat`. Then `LvlDualLe` holds. Explicitly, for every admissible $S,v_0,s$ with $S.\text{Good}(s)$, every $G,r,P,\psi$, and every

$$
y\in\operatorname{dual}(\operatorname{hform}(S.\text{lvlH}(r,P,\psi)), S.\text{lvlNab}(r,P,\psi)),
$$

one has

$$
(s:\mathcal O_K)\cdot y\in S.\text{lvlDel}(r,P,\psi).
$$

Proof: Apply `CutOrthProj` to `lvlIdem(P,ψ)` and use `LvlIdemSpec` for its projection-element properties. Use the reference theorem `sectioned_dual_lattice` to identify the dual of the level lattice with a projection of a dual lattice. Apply `class_sum_dual_le_fixed` and `projection_integral`, with `ActLat` giving stability. Scale by $|P|$ to transfer the dual condition.

## D75. `Formalism.L2.DIV.hform_cut`

For an $n\times n$ matrix $H$, an $n\times d$ matrix $E$, and $x,y\in K^d$,

$$
\operatorname{hform}(E^{\mathsf H}HE)(x,y)
=
\operatorname{hform}(H)(E x,E y).
$$

Proof: Use the explicit formula for `hform` and associativity of matrix-vector multiplication, together with the dot-product identity for conjugate transpose.

## D76. `Formalism.L2.DIV.lvlClassSum_of`

Assume `ImESpec`. Then `LvlClassSum` holds. Explicitly, for every $S,G,r,P,\psi$:

1. $S.\text{lvlI}(r,P,\psi)$ is injective;
2. the triple

$$
(S.\text{lvlH}(r,P,\psi), S.\text{lvlI}(r,P,\psi), S.\text{pair})
$$

is a class sum with weights $c\mapsto |P|\cdot S.\text{wt}(c)$;
3. $S.\text{lvlNab}(r,P,\psi)=\operatorname{valLatF}(S.\text{lvlI}(r,P,\psi), S.Nab)$;
4. $S.\text{lvlDel}(r,P,\psi)=\operatorname{valLatF}(S.\text{lvlI}(r,P,\psi), S.Del)$.

Proof: Injectivity follows from `ImESpec` applied to `gaMat(lvlIdem)` together with injectivity of $S.I$. The class-sum identity is obtained by unfolding `lvlH` and `lvlI`, applying D72 and D75, and using the private dot-product identity for $S.H$ and `csum`. The last two equalities are definitional.

## D77. `Formalism.L2.DIV.idempotent_central`

The theorem proves `IdemOfCentral`. Explicitly, for every field $K$ of characteristic zero, finite group $G$, and finite set $X$ of absolute irreducible characters,

$$
\operatorname{idemOf}(X)^2=\operatorname{idemOf}(X)
$$

and for every $b\in K[G]$,

$$
b\,\operatorname{idemOf}(X)=\operatorname{idemOf}(X)\,b.
$$

Proof: Combine D57 (idempotence) and D43 (centrality).

## D78. `Formalism.L2.DIV.orthogonal_projection_spec`

The theorem proves `CutOrthProj`.

Proof: Apply D69 using D3 (`ImESpec`), D11 (`GaMatHom`), and D17 (`GaMatAdj`).

## D79. `Formalism.L2.DIV.good_part_spec`

The theorem proves `GoodPartSpec`.

Proof: Apply D61 using D77 (`IdemOfCentral`).

## D80. `Formalism.L2.DIV.good_part_hermitian_spec`

The theorem proves `GoodPartHermitianSpec`.

Proof: Apply D66 using D59 (`GoodAtSpec`).

## D81. `Formalism.L2.DIV.level_class_sum`

The theorem proves `LvlClassSum`.

Proof: Apply D76 using D3 (`ImESpec`).

## D82. `Formalism.L2.DIV.level_operator_spec`

The theorem proves `LvlOpSpec`.

Proof: Apply D67 using D78 (`CutOrthProj`) and D37 (`LvlIdemSpec`).

## D83. `Formalism.L2.DIV.level_dual_lattice_le`

The theorem proves `LvlDualLe`.

Proof: Apply D74 using D78 (`CutOrthProj`), D37 (`LvlIdemSpec`), and D13 (`ActLat`).

## D84. `Formalism.L2.DIV.level_operator_integral`

The theorem proves `BoundsIHyps`.

Proof: Apply D70 using D78 (`CutOrthProj`), D59 (`GoodAtSpec`), and D13 (`ActLat`).

## D85. `Formalism.L2.DIV.local_bounds_first`

The theorem proves `BoundsIAt`.

Proof: Apply D73 using D84 (`BoundsIHyps`).

---

## D86. `Formalism.L2.DIV.Test.stdPair`

For a number field $K$ with star-ring structure, this definition gives the sesquilinear form

$$
K\times K\to K,\qquad (x,y)\mapsto \star x\cdot y.
$$

It is semilinear in the first variable with respect to the star involution and linear in the second variable.

## D87. `Formalism.L2.DIV.Test.stdPair_apply`

For all $x,y\in K$,

$$
\operatorname{stdPair}(x,y)=\star x\cdot y.
$$

Proof: This is the defining formula.

## D88. `Formalism.L2.DIV.Test.regCSD`

For a number field $K$ with star-ring structure and a finite group $G$, `regCSD K G` is the following `CSD K` datum:

- $Cl:=G$, with the given finite type;
- $V:=K$, with its additive group and its $K$-module and $\mathcal O_K$-module structures;
- $\iota_V:=\mathrm{Unit}$, with its unique finite type and decidable equality;
- $b_V$ is the singleton $K$-basis of $K$;
- $\text{pair}:=\operatorname{stdPair}(K)$;
- for every $c\in G$, $\text{Gam}(c):=\mathrm{Unit}$;
- the representation $\rho(c)$ is the trivial representation on $K$;
- for every $c\in G$, $\text{Nab}(c)$ and $\text{Del}(c)$ are the unit submodule of $K$ over $\mathcal O_K$, i.e. the $\mathcal O_K$-submodule generated by $1_K$.

## D89. `Formalism.L2.DIV.Test.mem_regForms`

For every function $f:G\to K$, $f$ belongs to the fixed-form submodule $(\operatorname{regCSD} K G).\text{Forms}$.

Proof: The action in `regCSD` is trivial, so every function is fixed by every group element.

## D90. `Formalism.L2.DIV.Test.regAct`

For $K$ and finite $G$, this is the representation

$$
G\to \operatorname{End}_K\bigl((\operatorname{regCSD} K G).\text{Forms}\bigr)
$$

whose underlying map sends $t\in G$ and a fixed form $f$ to the function

$$
c\mapsto f(c t).
$$

It is the right regular representation on functions $G\to K$, restricted to the trivial fixed-form submodule.

## D91. `Formalism.L2.DIV.Test.regAct_apply`

For $t\in G$, $f\in(\operatorname{regCSD} K G).\text{Forms}$, and $c\in G$,

$$
\bigl(\operatorname{regAct}(t)(f)\bigr)(c)=f(c t).
$$

Proof: This is the defining formula.

## D92. `Formalism.L2.DIV.Test.reg_wt`

For every $c\in G$,

$$
(\operatorname{regCSD} K G).\text{wt}(c)=1.
$$

Proof: Each $\text{Gam}(c)$ is the one-element group $\mathrm{Unit}$.

## D93. `Formalism.L2.DIV.Test.reg_csum`

For $f,g:G\to K$,

$$
(\operatorname{regCSD} K G).\text{csum}(f,g)
=
\sum_{c\in G}\star(f(c))\cdot g(c).
$$

Proof: Unfold `csum`, use D92, and use the defining formula for `stdPair`.

## D94. `Formalism.L2.DIV.Test.regAct_good`

The representation `regAct K G` satisfies

$$
(\operatorname{regCSD} K G).\text{ActGood}(\operatorname{regAct} K G).
$$

Proof: The `unitary` field follows from D93 by reindexing the sum over $G$ by right multiplication by $t$. The `nab_stable` and `del_stable` fields hold because both $\text{Nab}$ and $\text{Del}$ are constantly the unit submodule, and the action sends $f$ to $c\mapsto f(c t)$.

## D95. `Formalism.L2.DIV.Test.isAbsIrrChar_one`

For every finite group $G$, the constant function

$$
G\to K,\qquad t\mapsto 1
$$

is an absolute irreducible character.

Proof: Take the trivial one-dimensional representation over the algebraic closure of $K$. It is irreducible, and its character is constantly $1$.

## D96. `Formalism.L2.DIV.Test.idemOf_one_coeff`

For the singleton set containing the constant-one character,

$$
(\operatorname{idemOf}(\{1\})).\operatorname{coeff}(t)
=
1/|G|
$$

for every $t\in G$.

Proof: Use D45 and the fact that the sum over the singleton has one term, with $\chi(1)=1$ and $\chi(t^{-1})=1$.

## D97. `Formalism.L2.DIV.Test.lvlIdem_bot`

For every character $\psi:(\bot)\to K^\times$,

$$
\operatorname{lvlIdem}(\bot,\psi)=1.
$$

Proof: This is D29.

## D98. `Formalism.L2.DIV.Test.reg_V0dim_pos`

For every $\psi:(\bot)\to K^\times$,

$$
0<
(\operatorname{regCSD} K G).\text{BaseDimension}
(\operatorname{regAct} K G)
(\{t\mapsto 1\})
(\bot)
(\psi).
$$

Proof: A private positivity lemma says that if the sum of the coefficients of `goodAt(X,P,ψ)` is nonzero, then the base dimension is positive. Here `goodAt` is `idemOf({1}) * lvlIdem(⊥,ψ)`. By D96 and D97, the sum of its coefficients is $1$, hence nonzero.

## D99. `Formalism.L2.DIV.Test.mem_dual_one`

For $y\in K$,

$$
y\in\operatorname{dual}(\operatorname{stdPair} K,(1:\operatorname{Submodule}_{\mathcal O_K}(K)))
\iff
y\in(1:\operatorname{Submodule}_{\mathcal O_K}(K)).
$$

Here the submodule $1$ is the unit submodule generated by $1_K$.

Proof: For the forward direction, test the dual condition against $1$, obtaining $y$ in the unit submodule. For the reverse direction, write $y$ and a test element $z$ as elements of $\mathcal O_K$. Since $\mathcal O_K$ is closed under star and multiplication, the product $\star z\cdot y$ again lies in $\mathcal O_K$, i.e. in the unit submodule.

## D100. `Formalism.L2.DIV.Test.reg_good`

The regular `CSD` object satisfies

$$
(\operatorname{regCSD} K G).\text{Good}(1).
$$

Proof: Check the fields of `Good`. Symmetry and nondegeneracy follow from the formula for `stdPair`. The invariance field is trivial because the group action on the coefficient module is trivial. The submodules $\text{Nab}$ and $\text{Del}$ are constantly the unit submodule, which is a lattice; the inclusion $\text{Del}\le\text{Nab}$ is reflexive, and stability is immediate. The positivity condition is $0<1$. The two dual-lattice conditions with $s=1$ are exactly D99.

## D101. `Formalism.L2.DIV.Test.reg_H_posDef`

For every infinite place $v_0$ of $K$ satisfying `IsConjAt v0`,

$$
\bigl((\operatorname{regCSD} K G).H
\text{ mapped by }v_0\bigr)
$$

is positive definite.

Proof: Let $B$ be the matrix whose rows encode the basis elements as functions on $G$. Then $H=B^{\mathsf H}B$. The map $x\mapsto Bx$ is $S.I$, which is injective. After embedding, `IsConjAt` lets the conjugate transpose pass through the embedding. Thus the embedded $H$ is a Gram matrix of an injective linear map, hence positive definite.

## D102. `Formalism.L2.DIV.Test.aug`

For a field $K$ and finite group $G$, `aug` is the augmentation algebra homomorphism

$$
K[G]\to K
$$

sending every group element $g\in G$ to $1\in K$. Equivalently, it is the algebra lift induced by the trivial group homomorphism $G\to K^\times$.

## D103. `Formalism.L2.DIV.Test.aug_eq_sum`

For every $a\in K[G]$,

$$
\operatorname{aug}(a)=\sum_{t\in G}a.\operatorname{coeff}(t).
$$

Proof: Unfold the monoid-algebra lift and sum over the finite group, using that the group elements map to $1$.

## D104. `Formalism.L2.DIV.Test.aug_idemOf_one`

$$
\operatorname{aug}\bigl(\operatorname{idemOf}(\{1\})\bigr)=1.
$$

Proof: Use D103 and D96. The sum of the constant coefficients $1/|G|$ over $G$ is $|G|\cdot |G|^{-1}=1$.

## D105. `Formalism.L2.DIV.Test.aug_lvlIdem_one`

For every subgroup $P\le G$,

$$
\operatorname{aug}\bigl(\operatorname{lvlIdem}(P,1)\bigr)=1.
$$

Proof: Expand `lvlIdem` as a sum over $P$, apply the augmentation map termwise, and use that the trivial character has value $1$. The sum of $|P|^{-1}$ over $P$ is $1$.

## D106. `Formalism.L2.DIV.Test.reg_V0dim_pos_lvl`

For every subgroup $P\le G$,

$$
0<
(\operatorname{regCSD} K G).\text{BaseDimension}
(\operatorname{regAct} K G)
(\{t\mapsto 1\})
(P)
(1).
$$

Proof: Use the private positivity lemma as in D98. The sum of the coefficients of `goodAt({1},P,1)` is

$$
\operatorname{aug}(\operatorname{idemOf}(\{1\})\operatorname{lvlIdem}(P,1))
=
\operatorname{aug}(\operatorname{idemOf}(\{1\}))\operatorname{aug}(\operatorname{lvlIdem}(P,1))
=
1
$$

by D104 and D105.

## D107. `Formalism.L2.DIV.Test.rat_isConjAt`

For every infinite place $v_0$ of $\mathbb Q$,

$$
\operatorname{IsConjAt}(v_0)
$$

holds.

Proof: The star operation on $\mathbb Q$ is trivial. For every rational $a$, the embedding of $a$ is the rational cast, and complex conjugation fixes rational numbers.

## D108. `Formalism.L2.DIV.Test.hyps_sat`

For every subgroup

$$
P\le \operatorname{Equiv.Perm}(\operatorname{Fin}3),
$$

there exists an infinite place $v_0$ of $\mathbb Q$ such that all of the following hold:

1. `IsConjAt v0`;
2. $(\operatorname{regCSD}\mathbb Q(\operatorname{Equiv.Perm}(\operatorname{Fin}3))).\text{Good}(1)$;
3. the embedded $H$-matrix of this regular `CSD` at $v_0$ is positive definite;
4. $(\operatorname{regCSD}\mathbb Q(\operatorname{Equiv.Perm}(\operatorname{Fin}3))).\text{ActGood}(\operatorname{regAct}\mathbb Q(\operatorname{Equiv.Perm}(\operatorname{Fin}3)))$;
5. every character in the singleton set consisting of the constant-one character is an absolute irreducible character;
6. the corresponding base dimension is positive:

$$
0<
(\operatorname{regCSD}\mathbb Q(\operatorname{Equiv.Perm}(\operatorname{Fin}3))).\text{BaseDimension}
(\operatorname{regAct}\mathbb Q(\operatorname{Equiv.Perm}(\operatorname{Fin}3)))
(\{1\})
(P)
(1).
$$

Proof: Choose any infinite place $v_0$ of $\mathbb Q$. Use D107 for `IsConjAt v0`, D100 for `Good 1`, D101 for positive definiteness of the embedded $H$, D94 for `ActGood`, D95 for the absolute irreducibility of the constant-one character, and D106 for positivity of the base dimension.
