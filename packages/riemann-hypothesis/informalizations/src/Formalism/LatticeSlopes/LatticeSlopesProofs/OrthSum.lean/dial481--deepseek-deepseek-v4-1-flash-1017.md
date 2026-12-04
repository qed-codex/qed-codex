---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/OrthSum.lean"
declarations: ["Formalism.F.discreteTopology_span_range_and_covol", "Formalism.F.discreteTopology_sup_and_covol_sup", "Formalism.F.degree_le_rank_mul_maxSlope", "Formalism.F.degree_le_rank_mul_maxSlope_of_injective", "Formalism.F.orthogonal_sum_slope"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "734c50825c5a8416808cf607401068bac5f127a6228a3e130ac931ffebc3a808", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 1, "verified": 5, "wrong": 0}
---

# Setting

The module is in a noncomputable section, inside the namespace `Formalism.F`, with `Module` and `Submodule` opened. The ambient field is $\mathbb R$. The main ambient type is universe-polymorphic $E$, carrying the structures of a normed additive commutative group, a real inner-product space, and a finite-dimensional real vector space. No type in the module is forced to lie in `Type 0`; all ambient and index types are universe-polymorphic. The symbols $\sqcup$, $\bot$, and $\operatorname{span}_{\mathbb Z}$ refer to the usual supremum, zero submodule, and integer span of submodules. The module uses the earlier notions `covol`, `rk`, `deg`, `slope`, `slopes`, `muMax`, `IsSaturated`, `quot`, and the proposition-valued definitions `CovolEqGram`, `CovolPos`, `CovolBasic`, `GramDetLe`, `SlopeLeMuMax`, `SlopeInequality`, `DegQuot`, `MuMaxMono`, `OrthSum`, etc., as given in the reference material. All topology on a submodule is the subtype topology inherited from $E$.

## D1. `Formalism.F.discreteTopology_span_range_and_covol`

Let $E$ be a finite-dimensional real inner-product space. Let $\iota$ be a finite index type with decidable equality, and let $u:\iota\to E$. Assume that the family $u$ is linearly independent over $\mathbb R$. Then the $\mathbb Z$-submodule

$$
\operatorname{span}_{\mathbb Z}(\operatorname{range} u)
$$

has discrete topology as a subtype of $E$, and

$$
\operatorname{covol}\bigl(\operatorname{span}_{\mathbb Z}(\operatorname{range} u)\bigr)
=
\sqrt{\det\bigl((\langle u_i,u_j\rangle_{\mathbb R})_{i,j\in\iota}\bigr)}.
$$

The theorem has no other hypotheses.

Proof: it first applies `discreteTopology_span_range_of_linearIndependent` to $u$ and the real linear-independence hypothesis to obtain discreteness of the $\mathbb Z$-span. Then it restricts the real linear independence of $u$ to $\mathbb Z$, obtaining a $\mathbb Z$-basis of the $\mathbb Z$-span via `Basis.span`. The universal statement `covol_eq_gram` is applied to this basis, giving `covol` as the square root of the determinant of the Gram matrix of the basis elements. Finally `Basis.span_apply` identifies the chosen basis elements with the original vectors $u_i$, yielding the displayed Gram determinant.

## D2. `Formalism.F.discreteTopology_sup_and_covol_sup`

Let $E$ be as above, and let $L_1,L_2\le E$ be $\mathbb Z$-submodules. Assume $L_1$ has discrete topology and $L_2$ has discrete topology; these are instance arguments. Assume the orthogonality condition

$$
\forall x\in L_1,\ \forall y\in L_2,\qquad \langle x,y\rangle_{\mathbb R}=0.
$$

Then

$$
\operatorname{DiscreteTopology}(L_1\sqcup L_2)
$$

and

$$
\operatorname{covol}(L_1\sqcup L_2)
=
\operatorname{covol}(L_1)\operatorname{covol}(L_2).
$$

Proof: choose finite $\mathbb Z$-bases $b_1$ and $b_2$ of $L_1$ and $L_2$, and let $v_1,v_2$ be their images in $E$. By `linearIndependent_coe_basis'''`, each $v_i$ is linearly independent over $\mathbb R$. The orthogonality hypothesis makes the real spans of $v_1$ and $v_2$ orthogonal, hence disjoint. Therefore the combined family $\operatorname{Sum.elim} v_1 v_2$ is real-linearly independent, using `LinearIndependent.sum_type`. By `span_range_coe_basis'`, the $\mathbb Z$-span of $v_1$ is $L_1$ and the $\mathbb Z$-span of $v_2$ is $L_2$, so the $\mathbb Z$-span of the combined family is $L_1\sqcup L_2$. Applying D1 to the combined family gives discreteness of $L_1\sqcup L_2$ and expresses its covolume as the square root of the determinant of the combined Gram matrix. The combined Gram matrix is block diagonal with diagonal blocks the Gram matrices of $v_1$ and $v_2$, because of orthogonality. The determinant of the first block is positive by `det_gram_basis_pos`. Using `covol_eq_gram` for $L_1$ and $L_2$, and the determinant formula for a block-diagonal matrix together with $\sqrt{\det A\det B}=\sqrt{\det A}\sqrt{\det B}$ when $\det A\ge 0$, one obtains the product formula.

## D3. `Formalism.F.degree_le_rank_mul_maxSlope`

Let $E$ be as above, and let $L,N\le E$ be $\mathbb Z$-submodules. Suppose $L$ has discrete topology, and suppose $N\le L$. Then

$$
\deg(N)\le \operatorname{rk}(N)\cdot \operatorname{muMax}(L),
$$

where $\operatorname{rk}(N)$ is regarded as a real number. The hypotheses $L$ discrete and $N\le L$ are explicit.

Proof: first make the discreteness of $L$ available as an instance. If $N=\bot$, use the first part of `covol_basic_properties` to get $\operatorname{covol}(\bot)=1$, and $\operatorname{rk}(\bot)=0$; hence both sides are $0$. Otherwise $N\ne\bot$. Since $N\le L$, `discreteTopology_of_le` gives discreteness of $N$. The inequality

$$
\operatorname{slope}(N)\le \operatorname{muMax}(L)
$$

is obtained from `slopeLeMuMax_of` applied to `slopesBdd_of gram_det_le`. Since $N\ne\bot$, the rank $\operatorname{rk}(N)$ is positive, and so is its real coercion. Unfolding $\operatorname{slope}(N)=\deg(N)/\operatorname{rk}(N)$, multiplying the slope inequality by the positive real number $\operatorname{rk}(N)$, and simplifying gives the desired inequality.

## D4. `Formalism.F.degree_le_rank_mul_maxSlope_of_injective`

Let $E$ be as above, and let $Q,M\le E$ be $\mathbb Z$-submodules. Suppose $Q$ has discrete topology and $M$ has discrete topology. Let

$$
\psi:Q\to_{\mathbb Z} M
$$

be a $\mathbb Z$-linear map. Assume $\psi$ is injective and satisfies the norm bound

$$
\forall x:Q,\qquad \|(\psi x:M)\|_E\le \|x\|_E.
$$

Then

$$
\deg(Q)\le \operatorname{rk}(Q)\cdot \operatorname{muMax}(M).
$$

The discreteness proofs for $Q$ and $M$, the map $\psi$, injectivity, and the norm bound are explicit hypotheses.

Proof: if $Q=\bot$, use `covol_basic_properties` and $\operatorname{rk}(\bot)=0$, as in D3. Otherwise $Q\ne\bot$. Apply `slopeInequality_of` to `slopeLeMuMax_of (slopesBdd_of gram_det_le)`, with ambient spaces both $E$, with submodules $Q$ and $M$, with the given discreteness assumptions, with the map $\psi$, and with constant $C=1$. The hypothesis of that result is exactly the norm bound on $\psi$, up to the factor $1$. The resulting inequality is

$$
\operatorname{slope}(Q)\le \operatorname{muMax}(M)+\log 1.
$$

Since $\log 1=0$, this gives $\operatorname{slope}(Q)\le \operatorname{muMax}(M)$. Because $Q\ne\bot$, $\operatorname{rk}(Q)>0$. Unfolding $\operatorname{slope}$ and multiplying by the positive real $\operatorname{rk}(Q)$ gives the stated degree bound.

## D5. `Formalism.F.slope_le_max_maxSlope`

Let $E$ be as above, and let $L_1,L_2,N\le E$ be $\mathbb Z$-submodules. Assume:
1. $L_1$ has discrete topology;
2. $L_2$ has discrete topology;
3. $L_1$ and $L_2$ are orthogonal, i.e.
   

$$
\forall x\in L_1,\ \forall y\in L_2,\qquad \langle x,y\rangle_{\mathbb R}=0;
$$

4. $L_1\sqcup L_2$ has discrete topology;
5. $N\le L_1\sqcup L_2$;
6. $N\ne\bot$.

Then

$$
\operatorname{slope}(N)
\le
\max\bigl(\operatorname{muMax}(L_1),\operatorname{muMax}(L_2)\bigr).
$$

Proof: let $P$ be the orthogonal projection of $E$ onto the real span of $L_2$. The orthogonality of $L_1$ and $L_2$ implies that the real span of $L_1$ is contained in the orthogonal complement of the real span of $L_2$. Consequently:
- $P$ vanishes on the real span of $L_1$;
- $P$ fixes every element of $L_2$;
- for every $x\in L_1\sqcup L_2$, one has $P x\in L_2$ and $x-Px\in L_1$;
- $P$ is norm-nonincreasing: $\|P x\|\le \|x\|$.

Set

$$
K=N\cap L_1.
$$

The proof shows that $K$ is saturated in $N$ in the sense of `IsSaturated N K`. Indeed, $K\le N$, and if $x\in N$ lies in the real span of $K$, then $P x=0$ because the real span of $K$ is contained in the real span of $L_1$. Since $x\in N\le L_1\sqcup L_2$, the earlier projection property gives $x-Px\in L_1$. With $P x=0$, this yields $x\in L_1$, hence $x\in N\cap L_1=K$.

Applying `degree_quotient` to $N$ and $K$ gives, with $Q=\operatorname{quot}(N,K)$:

$$
\operatorname{DiscreteTopology}(Q),\qquad
\operatorname{rk}(N)=\operatorname{rk}(K)+\operatorname{rk}(Q),\qquad
\deg(N)=\deg(K)+\deg(Q).
$$

For $x\in N$, the projection identity

$$
P\bigl(\operatorname{proj}_{(\operatorname{span}_{\mathbb R}K)^\perp} x\bigr)=P x
$$

holds: writing this projection as $x-\operatorname{proj}_{\operatorname{span}_{\mathbb R}K}x$, the subtracted term lies in the real span of $K\subseteq \operatorname{span}_{\mathbb R}L_1$, where $P$ vanishes. This identity implies that $P$ maps $Q$ into $L_2$. The proof defines a $\mathbb Z$-linear map

$$
\psi:Q\to_{\mathbb Z} L_2,\qquad \psi(y)=P(y),
$$

using this containment. This map is injective: if $P(y)=0$, write $y$ as the projection of some $x\in N$ onto $(\operatorname{span}_{\mathbb R}K)^\perp$. Then $P x=0$, so $x\in L_1$ as above, hence $x\in K$, and therefore $y=0$. The map $\psi$ is norm-nonincreasing because $P$ is.

Now apply D3 to $K\le L_1$:

$$
\deg(K)\le \operatorname{rk}(K)\operatorname{muMax}(L_1).
$$

Apply D4 to the injective norm-nonincreasing map $\psi:Q\to L_2$:

$$
\deg(Q)\le \operatorname{rk}(Q)\operatorname{muMax}(L_2).
$$

Since $N\ne\bot$, $\operatorname{rk}(N)>0$. The rank and degree decompositions give

$$
\deg(N)=\deg(K)+\deg(Q)
\le \operatorname{rk}(K)\operatorname{muMax}(L_1)
  +\operatorname{rk}(Q)\operatorname{muMax}(L_2).
$$

Using the nonnegativity of the natural ranks and the elementary inequalities

$$
\operatorname{muMax}(L_1)\le \max(\operatorname{muMax}(L_1),\operatorname{muMax}(L_2)),
\qquad
\operatorname{muMax}(L_2)\le \max(\operatorname{muMax}(L_1),\operatorname{muMax}(L_2)),
$$

one bounds the right-hand side by

$$
(\operatorname{rk}(K)+\operatorname{rk}(Q))
\max(\operatorname{muMax}(L_1),\operatorname{muMax}(L_2))
=
\operatorname{rk}(N)\max(\operatorname{muMax}(L_1),\operatorname{muMax}(L_2)).
$$

Finally, unfolding $\operatorname{slope}(N)=\deg(N)/\operatorname{rk}(N)$ and using positivity of $\operatorname{rk}(N)$ gives the stated inequality.

## D6. `Formalism.F.orthogonal_sum_slope`

This theorem is the assertion that the proposition `Formalism.F.OrthSum` holds. Explicitly, for every finite-dimensional real inner-product space $E$, for all $\mathbb Z$-submodules $L_1,L_2\le E$, if $L_1$ has discrete topology, $L_2$ has discrete topology, and $L_1$ is orthogonal to $L_2$, then:

$$
\operatorname{DiscreteTopology}(L_1\sqcup L_2),
$$

$$
\deg(L_1\sqcup L_2)=\deg(L_1)+\deg(L_2),
$$

and, if $L_1\ne\bot$ and $L_2\ne\bot$, then

$$
\operatorname{muMax}(L_1\sqcup L_2)
=
\max\bigl(\operatorname{muMax}(L_1),\operatorname{muMax}(L_2)\bigr).
$$

Proof: apply D2 to $L_1,L_2$ and the orthogonality hypothesis, obtaining discreteness of $L_1\sqcup L_2$ and

$$
\operatorname{covol}(L_1\sqcup L_2)
=
\operatorname{covol}(L_1)\operatorname{covol}(L_2).
$$

For the degree additivity, use `covol_pos_of_discrete` to know $\operatorname{covol}(L_1)$ and $\operatorname{covol}(L_2)$ are positive, hence nonzero. Unfolding $\deg=-\log(\operatorname{covol})$, rewriting the covolume of the supremum as a product, and using $\log(ab)=\log a+\log b$ for positive $a,b$, gives

$$
\deg(L_1\sqcup L_2)=\deg(L_1)+\deg(L_2).
$$

For the $\operatorname{muMax}$ equality, assume $L_1\ne\bot$ and $L_2\ne\bot$. First prove

$$
\operatorname{muMax}(L_1\sqcup L_2)\le
\max(\operatorname{muMax}(L_1),\operatorname{muMax}(L_2)).
$$

Since $\operatorname{muMax}(L_1\sqcup L_2)$ is the supremum of the set of slopes of nonzero submodules of $L_1\sqcup L_2$, it suffices to show every such slope is at most the maximum. For any $N\le L_1\sqcup L_2$ with $N\ne\bot$, D5 gives

$$
\operatorname{slope}(N)\le
\max(\operatorname{muMax}(L_1),\operatorname{muMax}(L_2)).
$$

Taking the supremum over all such $N$ gives the first inequality. The set of slopes used here is nonempty because $L_1\ne\bot$ and $L_1\le L_1\sqcup L_2$.

For the reverse inequality, use the monotonicity result `muMaxMono_of` applied to `slopesBdd_of gram_det_le`. Since $L_1\le L_1\sqcup L_2$ and $L_1\ne\bot$, monotonicity gives

$$
\operatorname{muMax}(L_1)\le \operatorname{muMax}(L_1\sqcup L_2).
$$

Similarly, since $L_2\le L_1\sqcup L_2$ and $L_2\ne\bot$,

$$
\operatorname{muMax}(L_2)\le \operatorname{muMax}(L_1\sqcup L_2).
$$

Therefore

$$
\max(\operatorname{muMax}(L_1),\operatorname{muMax}(L_2))
\le
\operatorname{muMax}(L_1\sqcup L_2).
$$

Combining the two inequalities gives the required equality.
