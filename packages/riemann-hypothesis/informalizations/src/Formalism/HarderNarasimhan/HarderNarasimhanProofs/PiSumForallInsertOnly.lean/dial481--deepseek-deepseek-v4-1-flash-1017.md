---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/PiSumForallInsertOnly.lean"
declarations: ["Formalism.HN.piSum_emb", "Formalism.HN.piSum_emb_inner", "Formalism.HN.piSum_zl_single", "Formalism.HN.piSumS", "Formalism.HN.piSum_forall_insert", "Formalism.HN.piSum_forall_insert_neg", "Formalism.HN.piSum_forall_insert_only", "Formalism.HN.piSum_of", "Formalism.HN.product_slope_sum"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "eda5c167e7d174819d73c155b4087e5394bdf256df46d250963236b74b1ac884", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 10, "verified": 9, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.HN`, opens the module and submodule namespaces, and is noncomputable throughout. All type parameters are universe-polymorphic; no type is required to lie specifically in `Type` rather than in a higher universe. The reference definitions and theorems named below are assumed available, in particular `Formalism.HN.piReal`, `Formalism.HN.zl`, `Formalism.HN.IsLat`, `Formalism.HN.rk`, `Formalism.HN.deg`, `Formalism.HN.muMax`, `Formalism.HN.muMin`, `Formalism.HN.HNSum`, `Formalism.HN.PiSum`, `Formalism.HN.polygon_slope_sum`, `Formalism.HN.hnSum_mem_zl`, `Formalism.HN.hnSum_isLat_mono`, `Formalism.HN.slope_characterization`, `Formalism.HN.saturation_basic_properties`, `Formalism.HN.satBasic_zl_bot`, `Formalism.HN.degree_supermodular`, and the covolume results from `Formalism.F`.

In the first main context, `R` is a ring, `ι` is a finite type with decidable equality, each `V i` is an additive commutative group and an `R`-module, each `E i` is a real normed vector space with a real inner product, and later each `E i` is finite-dimensional over `ℝ`. A family `ρ` of additive homomorphisms from `V i` to `E i` is often present. The L2-product of the family `E` is written $\prod^{(2)} E$. The coordinate inclusion $e_i : E_i \to \prod^{(2)} E$ sends $v$ to the tuple whose $i$-th coordinate is $v$ and whose other coordinates are zero. The map $P_\rho$ denotes `Formalism.HN.piReal ρ`, and $Z_\rho(N)$ denotes `Formalism.HN.zl ρ N`. The terms `IsLat`, `rk`, `deg`, `muMax`, and `muMin` are those of the reference material.

In the second main context, only a ring `R`, a type `ι` with decidable equality, and a family `V i` of `R`-modules are assumed. No finiteness or inner product is present. In the third context, finiteness and inner products on the `E i` are present but finite-dimensionality is not.

## D1. `Formalism.HN.piSum_emb`

For an index type `ι` with decidable equality, a family `E` of real inner-product spaces, and an index `i`, this defines the real-linear map

$$
e_i \colon E_i \longrightarrow \prod^{(2)} E
$$

obtained by composing the inverse of the standard linear equivalence between the L2-product and the ordinary product with the coordinate inclusion at `i`. Thus it is the L2-product version of the single-coordinate embedding.

Explicit parameters are the family `E` and the index `i`. The type `ι` and the decidable-equality instance are implicit. The normed-group and inner-product-space structures on each `E i` are instance arguments. The definition is noncomputable.

## D2. `Formalism.HN.piSum_emb_apply`

In the same context, for every `i`, every $v \in E_i$, and every `j`,

$$
(e_i(v))_j =
\begin{cases}
v, & j=i,\\
0, & j\ne i.
\end{cases}
$$

The proof is by definitional equality. Explicit parameters are `i`, `v`, and `j`; the family `E` and the index type are implicit.

## D3. `Formalism.HN.piSum_emb_inner`

Assume additionally that `ι` is finite. For every `i` and all $u,v \in E_i$,

$$
\left\langle e_i(u), e_i(v) \right\rangle = \langle u,v\rangle.
$$

Thus $e_i$ preserves the real inner product. The proof expands the inner product on the L2-product as a finite sum over coordinates, uses D2 to see that all summands except the `i`-th vanish, and evaluates the remaining summand. Explicit parameters are `i`, `u`, and `v`.

## D4. `Formalism.HN.piSum_emb_injective`

In the context of D1, for every `i`, the map $e_i$ is injective. The proof compares the `i`-th coordinates of two equal images and uses D2. Explicit parameter is `i`.

## D5. `Formalism.HN.piSum_piReal_single`

Assume `ι` is finite and has decidable equality, families `V` and `E` are as in the first context, and `ρ` is a family of additive homomorphisms $V_i \to E_i$. Let $s_i(x)$ denote the tuple in $\prod_i V_i$ supported at `i` with value $x$. For every `i` and $x \in V_i$,

$$
P_\rho(s_i(x)) = e_i(\rho_i(x)).
$$

The proof is coordinatewise: at coordinate `i` both sides are $\rho_i(x)$, and at every other coordinate both sides are zero. It uses D2. Explicit parameters are `ρ`, `i`, and `x`.

## D6. `Formalism.HN.piSum_zl_single`

In the context of D5, for every `i` and every submodule $N \le V_i$,

$$
Z_{P_\rho}(s_i(N))
=
e_i(Z_{\rho_i}(N)),
$$

where $e_i$ on the right is regarded as a $\mathbb Z$-linear map. Both sides are $\mathbb Z$-submodules of the L2-product.

The proof proves equality by membership. It uses the reference characterization `Formalism.HN.hnSum_mem_zl`, which says that an element belongs to $Z_\rho(M)$ exactly when it is the image under $\rho$ of an element of $M$. In the forward direction, an element of the left side comes from a single tuple supported at `i` whose `i`-th coordinate lies in $N$; D5 identifies its image with $e_i(\rho_i(v))$. In the backward direction, an element of the right side comes from $\rho_i(v)$ with $v \in N$; D5 again supplies the corresponding single tuple. Explicit parameters are `ρ`, `i`, and `N`.

## D7. `Formalism.HN.piSum_transfer`

Assume each `E i` is finite-dimensional over `ℝ`. Let `i` be an index and let $M$ be a $\mathbb Z$-submodule of $E_i$ with discrete topology. Put

$$
M' = e_i(M),
$$

the image of $M$ under the $\mathbb Z$-restriction of $e_i$. Then

$$
\operatorname{DiscreteTopology}(M'),\qquad
\operatorname{F.rk}(M') = \operatorname{F.rk}(M),\qquad
\operatorname{F.covol}(M') = \operatorname{F.covol}(M).
$$

The proof uses D4 to get injectivity of $e_i$, hence a $\mathbb Z$-linear equivalence between $M$ and $M'$. The inverse is continuous because its `i`-th coordinate is the continuous coordinate projection and equals the ambient coordinate by D2; this gives discreteness. Rank equality follows from equality of finitely generated free ranks under this linear equivalence. Covolume equality follows from the reference theorem `Formalism.F.covol_eq_of_linearEquiv_inner`, using D3 to show that the equivalence preserves the real inner product. Explicit parameters are `i` and `M`; the discreteness assumption on `M` is an instance argument.

## D8. `Formalism.HN.piSum_single`

In the full first context, including finite-dimensionality of each `E i`, let $N \le V_i$ be a submodule such that $N$ is a lattice for $\rho_i$, i.e. $\operatorname{IsLat}(\rho_i,N)$. Put $N' = s_i(N)$. Then

$$
\operatorname{IsLat}(P_\rho,N'),\qquad
\operatorname{rk}(P_\rho,N') = \operatorname{rk}(\rho_i,N),\qquad
\operatorname{deg}(P_\rho,N') = \operatorname{deg}(\rho_i,N).
$$

The proof uses D6 to rewrite $Z_{P_\rho}(N')$ as $e_i(Z_{\rho_i}(N))$. Injectivity of $P_\rho$ on $N'$ reduces, via D5 and D4, to injectivity of $\rho_i$ on $N$. Discreteness comes from D7 applied to $Z_{\rho_i}(N)$. Rank and degree are then read off from D7 after unfolding the definitions of `rk` and `deg`. Explicit parameters are `ρ`, `i`, `N`, and the hypothesis `hN : IsLat (ρ i) N`.

## D9. `Formalism.HN.piSumS`

For a ring `R`, a type `ι` with decidable equality, a family `V i` of `R`-modules, a family of submodules $L_i \le V_i$, and an index `i`, define

$$
S_i(L) = s_i(L_i) \le \prod_i V_i.
$$

This is the submodule of the product consisting of tuples supported at `i` whose `i`-th coordinate lies in $L_i$. Explicit parameters are the family `L` and the index `i`; `R`, `ι`, and `V` are implicit.

## D10. `Formalism.HN.piSumT`

In the context of D9, for a finite set $s \subseteq \iota$, define

$$
T_s(L) = \bigsqcup_{i \in s} S_i(L) \le \prod_i V_i.
$$

This is the submodule of tuples supported in `s` whose `i`-th coordinate lies in $L_i$ for each $i \in s$. Explicit parameters are the family `L` and the finite set `s`; `R`, `ι`, and `V` are implicit.

## D11. `Formalism.HN.piSum_single_mu`

In the full first context, let $L_i \le V_i$, assume $\operatorname{IsLat}(\rho_i,L_i)$, and assume $L_i \ne \bot$. Then

$$
S_i(L) \ne \bot,
$$

and for every real number $\theta$,

$$
\operatorname{muMax}(P_\rho,S_i(L)) \le \theta
\iff
\operatorname{muMax}(\rho_i,L_i) \le \theta,
$$

$$
\theta \le \operatorname{muMin}(P_\rho,S_i(L))
\iff
\theta \le \operatorname{muMin}(\rho_i,L_i).
$$

The proof first applies D8 to see that $S_i(L)$ is a lattice and has the same rank and degree as $L_i$. It shows $S_i(L) \ne \bot$ because if the image of $L_i$ under the injective single map were bottom, then $L_i$ would be bottom. It then applies the reference slope-characterization theorem `Formalism.HN.slope_characterization` twice: once to $P_\rho$ on $S_i(L)$, and once to $\rho_i$ on $L_i$. To compare the resulting characterizations, it uses that every submodule of $S_i(L)$ is the image under $s_i$ of a submodule of $L_i$ (obtained by taking a preimage), and every submodule of $L_i$ maps into $S_i(L)$; D8 gives equality of rank and degree for these corresponding submodules. Explicit parameters are `ρ`, `L`, `i`, the hypothesis `hL : IsLat (ρ i) (L i)`, and the nonzero hypothesis `hL0 : L i ≠ ⊥`.

## D12. `Formalism.HN.piSum_T_vanish`

In the second context, let $L_i \le V_i$, let $s$ be a finite set, let $x \in T_s(L)$, let $j$ be an index, and assume $j \notin s$. Then

$$
x_j = 0.
$$

The proof shows that $T_s(L)$ is contained in the kernel of the coordinate projection at `j`. Since $T_s(L)$ is the supremum over $i \in s$ of $S_i(L)$, it suffices to check each $S_i(L)$ with $i \in s$. An element of $S_i(L)$ is supported at `i`, and $i \ne j$ because $j \notin s$, so its `j`-th coordinate is zero. Explicit parameters are `L`, `s`, `hx`, `j`, and `hj`; `x` is implicit.

## D13. `Formalism.HN.piSum_inf`

In the second context, for every $a$ and finite set $s$ with $a \notin s$,

$$
S_a(L) \sqcap T_s(L) = \bot.
$$

The proof takes $x$ in the intersection. From $x \in S_a(L)$, $x$ is the single tuple at `a` with some $v \in L_a$. From $x \in T_s(L)$ and $a \notin s$, D12 gives $x_a = 0$, hence $v=0$, so $x=0$. Explicit parameters are `L`, `a`, `s`, and `ha`.

## D14. `Formalism.HN.piSum_forall_insert`

Let `ι` be a type with decidable equality, $s$ a finite set, $a$ an index, and $q,p$ predicates on `ι`. If $q(a)$ holds, then

$$
\bigl(\forall i \in \operatorname{insert}(a,s),\ q(i) \to p(i)\bigr)
\iff
p(a) \land \bigl(\forall i \in s,\ q(i) \to p(i)\bigr).
$$

The proof splits on whether an index in `insert(a,s)` is equal to `a` or belongs to `s`. Explicit parameters are `s`, `a`, `q`, `p`, and the hypothesis `q a`.

## D15. `Formalism.HN.piSum_forall_insert_neg`

In the same context, if $q(a)$ is false, then

$$
\bigl(\forall i \in \operatorname{insert}(a,s),\ q(i) \to p(i)\bigr)
\iff
\bigl(\forall i \in s,\ q(i) \to p(i)\bigr).
$$

The forward direction restricts to `s`. The backward direction checks an index in `insert(a,s)`: if it is `a`, then $q(a)$ is false; otherwise it lies in `s`. Explicit parameters are `s`, `a`, `q`, `p`, and the hypothesis $\neg q(a)$.

## D16. `Formalism.HN.piSum_forall_insert_only`

In the same context, if $q(a)$ holds and no element of `s` satisfies `q`, then

$$
\bigl(\forall i \in \operatorname{insert}(a,s),\ q(i) \to p(i)\bigr)
\iff
p(a).
$$

The proof uses D14; the condition on `s` is vacuous because no element of `s` satisfies `q`. Explicit parameters are `s`, `a`, `q`, `p`, the hypothesis `q a`, and the hypothesis that no element of `s` satisfies `q`.

## D17. `Formalism.HN.piSum_orth`

In the third context, with finite `ι`, families `V` and `E`, and a family `ρ` of additive homomorphisms, let $L_i \le V_i$, let $a$ be an index, and let $s$ be a finite set with $a \notin s$. For every $x \in S_a(L)$ and every $y \in T_s(L)$,

$$
\left\langle P_\rho(x), P_\rho(y) \right\rangle = 0.
$$

The proof writes $x = s_a(v)$. Since $a \notin s$, D12 gives $y_a = 0$. Expanding the inner product in the L2-product as a finite sum over coordinates, the summand at `a` vanishes because $y_a=0$, and every summand at $j \ne a$ vanishes because $x$ is supported at `a`. Explicit parameters are `ρ`, `L`, `a`, `s`, and `ha`.

## D18. `Formalism.HN.piSum_of`

Let $u_R,u_\iota,u_V,u_E,u_S$ be universes. If `HNSum` holds at universe levels

$$
u_R,\quad \max(u_\iota,u_V),\quad \max(u_\iota,u_E),\quad u_S,
$$

then `PiSum` holds at universe levels

$$
u_R,\quad u_\iota,\quad u_V,\quad u_E.
$$

The only explicit argument is the hypothesis $h_S$ of type `HNSum` at the stated universes.

The proof assumes $h_S$ and proves `PiSum`. Fix a ring `R`, a finite index type `ι` with decidable equality, families `V` and finite-dimensional real inner-product spaces `E`, a family `ρ`, and submodules $L_i \le V_i$ such that each $(\rho_i,L_i)$ is a lattice. The proof establishes, by induction on a finite set $s$, the following statement for $T_s(L)$:

- $T_s(L)$ is a lattice for $P_\rho$;
- its rank equals the sum over $i \in s$ of $\operatorname{rk}(\rho_i,L_i)$;
- its degree equals the sum over $i \in s$ of $\operatorname{deg}(\rho_i,L_i)$;
- if some $L_i$ with $i \in s$ is nonzero, then $T_s(L) \ne \bot$, and for every real $\theta$,
  

$$
\operatorname{muMax}(P_\rho,T_s(L)) \le \theta
  \iff
  \forall i \in s,\ L_i \ne \bot \to \operatorname{muMax}(\rho_i,L_i) \le \theta,
$$

  

$$
\theta \le \operatorname{muMin}(P_\rho,T_s(L))
  \iff
  \forall i \in s,\ L_i \ne \bot \to \theta \le \operatorname{muMin}(\rho_i,L_i).
$$

The base case $s=\varnothing$ uses $T_\varnothing(L)=\bot$. The bottom submodule is a lattice using `Formalism.HN.satBasic_zl_bot` and injectivity on a singleton; its rank and degree are zero using `Formalism.HN.saturation_basic_properties`. The muMax and muMin conditions are vacuous.

For the inductive step, write $s' = \operatorname{insert}(a,s)$ with $a \notin s$. Then

$$
T_{s'}(L) = S_a(L) \sqcup T_s(L).
$$

D8 and D11 handle the single factor $S_a(L)$; the induction hypothesis handles $T_s(L)$; D17 gives orthogonality of the two factors. The second conjunct of $h_S$, the binary orthogonal-additivity part, gives that the supremum is a lattice, that degrees add, and, when both factors are nonzero, that the muMax and muMin of the supremum are respectively the maximum and minimum of those of the factors. Rank additivity for the supremum and intersection comes from the reference theorem `Formalism.HN.degree_supermodular`. D13 shows the intersection is bottom, and the rank of bottom is zero. The sums are combined with the standard finite-set insertion sum formula. The muMax and muMin characterizations are obtained by splitting into cases according to whether $L_a$ is bottom and whether some $L_i$ with $i \in s$ is nonzero, using D11, the induction hypothesis, and the finite-set logic lemmas D14–D16.

Finally, taking $s$ to be the full finite set of all indices, one has

$$
T_{\operatorname{univ}}(L) = \operatorname{Submodule.pi}(\operatorname{Set.univ},L),
$$

using the reference identity that a product submodule is the supremum of its coordinate images. Substituting this equality into the induction statement gives exactly the four conclusions of `PiSum`: that $P_\rho$ on the full product submodule is a lattice, the rank sum, the degree sum, and the stated equivalences for muMax and muMin under the assumption that some coordinate is nonzero.

## D19. `Formalism.HN.product_slope_sum`

For every choice of universes $u_R,u_\iota,u_V,u_E$, the proposition `PiSum` holds at those universes. There are no explicit parameters. The proof applies D18 with the last universe chosen to be $0$ to the reference theorem `Formalism.HN.polygon_slope_sum`, which provides the required instance of `HNSum`.
