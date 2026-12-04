---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/SlopeInequality.lean"
declarations: ["Formalism.F.linearIndependent_coe_basis''", "Formalism.F.det_gram_basis_pos", "Formalism.F.covol_pos_of_discrete", "Formalism.F.norm_sum_smul_le_of_int"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2457d017cb1a3a8c2e4816f01cab6d1479e98f689935e0e215c6bbfd09d67e6b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 4, "wrong": 1}
---

# Setting

The module is written inside a noncomputable section, in the namespace `Formalism.F`. It opens the `Module` and `Submodule` namespaces and declares universe variables `u` and `v`. All types appearing below are universe-polymorphic; where a declaration has a type parameter, it is of the form `Type*` (an arbitrary Lean universe), not restricted to `Type 0`.

The declarations concern real normed spaces, real inner-product spaces, finite-dimensional real vector spaces, and integer submodules (lattices) of such spaces. The notation `⊥` denotes the zero submodule. A submodule $L$ is often assumed to have the discrete topology. The symbols `covol`, `rk`, `deg`, `slope`, `slopes`, `muMax`, `IsSaturated`, `quot`, `SlopeLeMuMax`, and `SlopeInequality` are as in the reference material.

---

## D1. `Formalism.F.linearIndependent_coe_basis''`

Let $E$ be a type in an arbitrary universe equipped with a normed additive commutative group structure, a real inner-product-space structure, and finite-dimensionality over $\mathbb R$. Let $L$ be a $\mathbb Z$-submodule of $E$, and assume $L$ has the discrete topology. Let $\iota$ be a finite index type, and let $b$ be a $\mathbb Z$-basis of $L$ indexed by $\iota$. Explicit arguments are $L$ and $b$; $E$, $\iota$, and all typeclass assumptions are implicit.

The theorem states that the family

$$
i \mapsto (b_i : E)
$$

obtained by coercing the basis elements of $L$ into $E$, is $\mathbb R$-linearly independent.

Proof outline. Let $S$ be the range in $E$ of the coerced basis elements. Since $b$ is a $\mathbb Z$-basis of $L$, its $\mathbb Z$-span inside $L$ is all of $L$; mapping this equality through the inclusion $L \hookrightarrow E$ gives

$$
\operatorname{span}_{\mathbb Z}(S)=L.
$$

Consequently, taking the real span does not change:

$$
\operatorname{span}_{\mathbb R}(S)=\operatorname{span}_{\mathbb R}(L).
$$

The proof uses the criterion that a finite family is real-linearly independent exactly when the number of its indices equals the real dimension of its real span. The cardinality of $\iota$ equals the $\mathbb Z$-rank of $L$, because $b$ is a $\mathbb Z$-basis. The module also proves privately the auxiliary fact that, for a discrete $\mathbb Z$-submodule $L$ of a finite-dimensional real inner-product space,

$$
\operatorname{finrank}_{\mathbb Z} L
=
\dim_{\mathbb R}\operatorname{span}_{\mathbb R}(L).
$$

Combining these equalities gives that the cardinality of $\iota$ equals the real dimension of $\operatorname{span}_{\mathbb R}(S)$, hence the family is $\mathbb R$-linearly independent.

---

## D2. `Formalism.F.det_gram_basis_pos`

Let $E$ be a finite-dimensional real inner-product space, let $L$ be a $\mathbb Z$-submodule of $E$, and assume $L$ has the discrete topology. Let $\iota$ be a finite index type with decidable equality, and let $b$ be a $\mathbb Z$-basis of $L$ indexed by $\iota$. Explicit arguments are $L$ and $b$.

The theorem states

$$
0 < \det\bigl(\operatorname{Gram}_{\mathbb R}(b_i)\bigr),
$$

where the Gram matrix has entries $\langle (b_i:E),(b_j:E)\rangle_{\mathbb R}$.

Proof. By D1, the coerced basis elements $(b_i:E)$ are $\mathbb R$-linearly independent. The Gram matrix of a real-linearly independent family is positive definite. A positive-definite real matrix has positive determinant. Thus the determinant is positive.

---

## D3. `Formalism.F.covol_pos_of_discrete`

Let $E$ be a finite-dimensional real inner-product space, let $L$ be a $\mathbb Z$-submodule of $E$, and assume $L$ has the discrete topology. Explicit argument is $L$.

The theorem states

$$
0 < \operatorname{covol}(L).
$$

Proof. By the definition of `covol`, since $L$ is discrete, the first branch of the definition applies:

$$
\operatorname{covol}(L)
=
\sqrt{\det \operatorname{Gram}_{\mathbb R}(\text{a chosen } \mathbb Z\text{-basis of }L)}.
$$

Using the standard finite $\mathbb Z$-basis of $L$, D2 shows that the Gram determinant is positive. The square root of a positive real number is positive, so $\operatorname{covol}(L)>0$.

---

## D4. `Formalism.F.norm_sum_smul_le_of_int`

Let $E$ and $F$ be real normed spaces; precisely, $E$ and $F$ each have a normed additive commutative group structure and a real normed-space structure. Let $\iota$ be a finite index type. Let

$$
v:\iota\to E,\qquad w:\iota\to F,\qquad C:\mathbb R.
$$

The explicit arguments are $v,w,C$. The hypothesis is: for every integer-valued coefficient family $n:\iota\to\mathbb Z$,

$$
\left\|\sum_{i\in\iota} (n_i:\mathbb R)\, w_i\right\|_F
\le
C\left\|\sum_{i\in\iota} (n_i:\mathbb R)\, v_i\right\|_E.
$$

The theorem concludes that the same inequality holds for every real-valued coefficient family $c:\iota\to\mathbb R$:

$$
\left\|\sum_{i\in\iota} c_i\, w_i\right\|_F
\le
C\left\|\sum_{i\in\iota} c_i\, v_i\right\|_E.
$$

Proof outline. First one proves the inequality for rational coefficient families $q:\iota\to\mathbb Q$. Choose a positive natural number $m$ that is a common denominator for all $q_i$. For each $i$, write

$$
(q_i:\mathbb R)\,m = (n_i:\mathbb R)
$$

with $n_i\in\mathbb Z$. Applying the integer hypothesis to the family $n$ and using that the sums with coefficients $n_i$ are $m$ times the sums with coefficients $q_i$, one cancels the positive factor $m$ to obtain the rational-coefficient inequality.

Next, the rational points are dense in $\mathbb R^\iota$ coordinatewise. The set of real coefficient families $c$ for which the inequality holds is closed, because both sides are continuous in $c$ and the inequality is a closed condition. Since it contains all rational coefficient families, it contains every real coefficient family. This gives the stated conclusion.

---

## D5. `Formalism.F.slopeInequality_of`

The theorem has one explicit hypothesis

$$
h : \texttt{Formalism.F.SlopeLeMuMax}
$$

in universe $v$. It concludes

$$
\texttt{Formalism.F.SlopeInequality}
$$

in universes $u,v$. Concretely, assuming the proposition `Formalism.F.SlopeLeMuMax` in universe $v$, the following statement holds.

Let $E$ be a finite-dimensional real inner-product space in universe $u$, and let $F$ be a finite-dimensional real inner-product space in universe $v$. Let $L\le E$ and $M\le F$ be $\mathbb Z$-submodules. Assume $L$ and $M$ are discrete, and assume $L\neq \bot$. Let

$$
\varphi:L\to M
$$

be a $\mathbb Z$-linear map, and let $C\in\mathbb R$. Suppose that $\varphi$ is injective and that, for every $x\in L$,

$$
\left\|(\varphi x:M):F\right\|_F
\le
C\,\|(x:L):E\|_E.
$$

Then

$$
\operatorname{slope}(L)
\le
\operatorname{muMax}(M)+\log C.
$$

Proof outline. Define $g:L\to F$ to be the composite of $\varphi$ with the inclusion $M\hookrightarrow F$. Since $\varphi$ and the inclusion $M\hookrightarrow F$ are injective, $g$ is injective. Let

$$
N=\operatorname{range}(g)\subseteq F.
$$

Then $N\le M$. Because $M$ is discrete, its submodule $N$ is discrete via the continuous injective inclusion $N\hookrightarrow M$. Also $N\neq \bot$: since $L\neq\bot$, choose nonzero $x\in L$; injectivity of $\varphi$ and of the inclusion $M\hookrightarrow F$ imply $\varphi(x)\neq 0$ in $F$, so the range $N$ is nonzero.

The norm bound applied to this nonzero $x$ gives $C>0$. Applying the hypothesis `SlopeLeMuMax` to the pair $N\le M$ yields

$$
\operatorname{slope}(N)\le \operatorname{muMax}(M).
$$

Let $r=\operatorname{rk}(L)=\operatorname{finrank}_{\mathbb Z}L$. Since $g$ is injective with range $N$, it induces a $\mathbb Z$-linear equivalence $L\simeq N$, hence $\operatorname{rk}(N)=r$. Since $L\neq\bot$, one has $r>0$.

Choose a $\mathbb Z$-basis $b_i$ of $L$ indexed by a finite set of cardinality $r$. The assumed bound on $\varphi$ gives, for every integer coefficient family $n$,

$$
\left\|\sum_i n_i\,\varphi(b_i)\right\|_F
\le
C\left\|\sum_i n_i\,b_i\right\|_E.
$$

By D4, the same inequality holds for all real coefficient families. Applying the reference result `Formalism.F.gram_det_le` to the two families

$$
v_i=b_i\in E,\qquad w_i=\varphi(b_i)\in F
$$

gives

$$
\det\operatorname{Gram}(w)
\le
C^{2r}\det\operatorname{Gram}(v).
$$

Using the reference result `Formalism.F.covol_eq_gram`, the covolumes of $L$ and $N$ are the square roots of these two Gram determinants, with $N$ represented by the basis obtained from the images of the $b_i$. Taking square roots yields

$$
\operatorname{covol}(N)\le C^r\operatorname{covol}(L).
$$

Both covolumes are positive by D3. Taking logarithms gives

$$
\log\operatorname{covol}(N)
\le
r\log C+\log\operatorname{covol}(L).
$$

Dividing by $r>0$ and rewriting

$$
\operatorname{slope}(L)=-\frac{\log\operatorname{covol}(L)}{r},
\qquad
\operatorname{slope}(N)=-\frac{\log\operatorname{covol}(N)}{r},
$$

one obtains

$$
\operatorname{slope}(L)\le \operatorname{slope}(N)+\log C.
$$

Combining this with $\operatorname{slope}(N)\le \operatorname{muMax}(M)$ gives

$$
\operatorname{slope}(L)\le \operatorname{muMax}(M)+\log C,
$$

as required.
