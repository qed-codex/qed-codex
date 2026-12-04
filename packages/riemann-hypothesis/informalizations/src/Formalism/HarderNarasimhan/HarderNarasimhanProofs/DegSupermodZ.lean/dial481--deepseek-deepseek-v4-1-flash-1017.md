---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/DegSupermodZ.lean"
declarations: ["Formalism.RankSupermodularCovolume.cast_rank_eq_moduleRank", "Formalism.RankSupermodularCovolume.rk_sup_add_rk_inf", "Formalism.RankSupermodularCovolume.mem_span_inf_of_mem_span", "Formalism.RankSupermodularCovolume.covol_eq_relIndex_mul_covol", "Formalism.RankSupermodularCovolume.orthogonal_starProjection_comp_of_le", "Formalism.RankSupermodularCovolume.mem_of_orthogonal_starProjection_eq_zero", "Formalism.RankSupermodularCovolume.covol_le_of_contraction", "Formalism.HN.degree_supermodular_integral"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "641ef744228aa035be6508017f48175498806e689563cc1d1e93584c00a396aa", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 0, "verified": 8, "wrong": 0}
---

# Setting

This module is a noncomputable section. It globally opens `Module` and `Submodule`.

The first seven declarations live in the namespace `Formalism.RankSupermodularCovolume`, and within their section the namespace `Formalism.F` is opened. There is an ambient type variable $E$, universe-polymorphic and not restricted to the special universe `Type`, with the assumptions that $E$ is a normed additive commutative group, a real inner product space, and finite-dimensional over $\mathbb R$. Thus throughout D1–D7, $E$ has

$$
[\text{NormedAddCommGroup }E],\quad [\text{InnerProductSpace }\mathbb R\,E],\quad [\text{FiniteDimensional }\mathbb R\,E].
$$

The notation $\operatorname{rk}$, $\operatorname{covol}$, and $\deg$ refers to `Formalism.F.rk`, `Formalism.F.covol`, and `Formalism.F.deg`. Submodules written $A,B,L,N$ are $\mathbb Z$-submodules of $E$ unless explicitly real submodules. The expression $\operatorname{span}_{\mathbb R}(A)$ means the real span of the underlying set of $A$. Orthogonal complements and star projections are taken with respect to the real inner product.

There is also a private lemma used in the proofs: if $L$ is a $\mathbb Z$-submodule with discrete topology and $A\le L$, then $A$ is discrete.

The eighth declaration lives in the namespace `Formalism.HN`, which opens both `Formalism.F` and `Formalism.RankSupermodularCovolume`. Its statement is the named proposition `Formalism.HN.DegSupermodZ`.

---

## D1. `Formalism.RankSupermodularCovolume.cast_rank_eq_moduleRank`

Let $N$ be a $\mathbb Z$-submodule of $E$, with the additional assumption that $N$ is discrete. Then the natural number $\operatorname{rk}N$ cast to a cardinal is equal to the cardinal module rank of $N$ over $\mathbb Z$:

$$
((\operatorname{rk}N:\mathbb N):\mathrm{Cardinal})
=
\operatorname{Module.rank}_{\mathbb Z}N .
$$

The proof unfolds $\operatorname{rk}$ to $\operatorname{finrank}_{\mathbb Z}N$ and applies `Module.finrank_eq_rank`. The discreteness assumption is not used in the proof.

---

## D2. `Formalism.RankSupermodularCovolume.rk_sup_add_rk_inf`

Let $L,A,B$ be $\mathbb Z$-submodules of $E$, assume $L$ is discrete, and assume $A\le L$ and $B\le L$. Then

$$
\operatorname{rk}(A\sqcup B)+\operatorname{rk}(A\sqcap B)
=
\operatorname{rk}A+\operatorname{rk}B .
$$

The proof first uses the private discreteness lemma to obtain discreteness of $A$, $B$, $A\sqcup B$, and $A\sqcap B$ from discreteness of $L$. It then invokes `Submodule.rank_sup_add_rank_inf_eq` for $A$ and $B$, giving the analogous equality for cardinal module ranks. Casting that equality to natural numbers via injectivity of the natural-number cast into cardinals, rewriting each cast rank using D1, and simplifying casts gives the stated natural-number equality.

---

## D3. `Formalism.RankSupermodularCovolume.mem_span_inf_of_mem_span`

Let $L,A,B$ be $\mathbb Z$-submodules of $E$, assume $L$ is discrete, and assume $A\le L$ and $B\le L$. Let $b\in E$. If

$$
b\in B
\quad\text{and}\quad
b\in \operatorname{span}_{\mathbb R}(A),
$$

then

$$
b\in \operatorname{span}_{\mathbb R}(A\sqcap B).
$$

The proof uses `saturProps` for the saturation $S=\operatorname{satur}(L,A)$: one obtains that $A\le S$, that $S$ is saturated in $L$, and that $\operatorname{rk}S=\operatorname{rk}A$. Since $b\in B\le L$ and $b\in \operatorname{span}_{\mathbb R}(A)$, one has $b\in S$.

Let $N$ be the preimage of $A$ inside $S$. Using the canonical equivalence between this preimage and $A$, together with $\operatorname{rk}S=\operatorname{rk}A$, one gets $\operatorname{finrank}_{\mathbb Z}N=\operatorname{finrank}_{\mathbb Z}S$. Hence the quotient $S/N$ is finite; let $n>0$ be its cardinality. The class of $b$ in $S/N$ is killed by $n$, so $n\cdot b\in A$. Also $n\cdot b\in B$ because $b\in B$. Therefore $n\cdot b\in A\sqcap B$. Since $n>0$, $b$ is a real scalar multiple of $n\cdot b$, so $b$ lies in the real span of $A\sqcap B$.

---

## D4. `Formalism.RankSupermodularCovolume.covol_eq_relIndex_mul_covol`

Let $N,N'$ be $\mathbb Z$-submodules of $E$, assume $N'$ is discrete, and assume

$$
N\le N',\qquad \operatorname{rk}N=\operatorname{rk}N'.
$$

Then

$$
\operatorname{covol}N
=
\bigl(N.\mathrm{toAddSubgroup}.\mathrm{relIndex}\,
N'.\mathrm{toAddSubgroup} : \mathbb R\bigr)
\cdot
\operatorname{covol}N' .
$$

Thus the covolume changes by the relative index of the two additive subgroups.

The proof first obtains discreteness of $N$ from discreteness of $N'$. Let $K$ be the preimage of $N$ inside $N'$. The canonical map $K\to N$ is a $\mathbb Z$-linear equivalence, so $\operatorname{finrank}K=\operatorname{finrank}N$. The rank equality gives $\operatorname{finrank}K=\operatorname{finrank}N'$. Choose a $\mathbb Z$-basis $b$ of $N'$ and a $\mathbb Z$-basis $b_K$ of $K$ indexed by the same finite set. Let $A$ be the integer matrix of coordinates of $b_K$ in the basis $b$. The relative index is the absolute value of $\det A$, using `Submodule.natAbs_det_basis_change`.

Viewing the basis vectors as elements of $E$, the Gram matrix of the $b_K$-vectors is

$$
A^{T} G A,
$$

where $G$ is the Gram matrix of the $b$-vectors. Therefore

$$
\det \operatorname{Gram}(b_K)
=
(\det A)^2\det \operatorname{Gram}(b).
$$

Applying `Formalism.F.covolEqGram` to $N$ and $N'$ and taking square roots gives

$$
\operatorname{covol}N
=
|\det A|\,\operatorname{covol}N'
=
(\text{relative index}:\mathbb R)\,\operatorname{covol}N'.
$$

---

## D5. `Formalism.RankSupermodularCovolume.orthogonal_starProjection_comp_of_le`

Let $U,W$ be real submodules of $E$ with $U\le W$, and let $x\in E$. Let $P_{W^\perp}$ and $P_{U^\perp}$ denote the orthogonal projections onto $W^\perp$ and $U^\perp$, respectively. Then

$$
P_{W^\perp}\bigl(P_{U^\perp}(x)\bigr)
=
P_{W^\perp}(x).
$$

The proof uses the orthogonal decomposition

$$
x=P_U(x)+P_{U^\perp}(x).
$$

Since $P_U(x)\in U\le W$, its projection onto $W^\perp$ is zero. Applying $P_{W^\perp}$ to the decomposition gives

$$
P_{W^\perp}(P_{U^\perp}x)
=
P_{W^\perp}(P_U x)+P_{W^\perp}(P_{U^\perp}x)
=
P_{W^\perp}(x).
$$

The zero-projection fact is obtained from `Submodule.starProjection_apply_eq_zero_iff` and `Submodule.orthogonal_orthogonal`.

---

## D6. `Formalism.RankSupermodularCovolume.mem_of_orthogonal_starProjection_eq_zero`

Let $W$ be a real submodule of $E$, and let $x\in E$. If the orthogonal projection of $x$ onto $W^\perp$ is zero,

$$
P_{W^\perp}(x)=0,
$$

then

$$
x\in W.
$$

The proof rewrites the condition $P_{W^\perp}(x)=0$ using `Submodule.starProjection_apply_eq_zero_iff`, obtaining $x\in (W^\perp)^\perp$. Then `Submodule.orthogonal_orthogonal` gives $(W^\perp)^\perp=W$, hence $x\in W$.

---

## D7. `Formalism.RankSupermodularCovolume.covol_le_of_contraction`

Let $Q_1,Q_2$ be $\mathbb Z$-submodules of $E$, both discrete. Let

$$
\varphi:Q_1\simeq_{\mathbb Z}Q_2
$$

be a $\mathbb Z$-linear equivalence, and let $f:E\to E$ be a continuous real-linear map. Assume:
1. for every $x\in Q_1$, the element of $E$ corresponding to $\varphi(x)\in Q_2$ equals $f(x)$;
2. $f$ is norm-nonincreasing, i.e.

$$
\|f(v)\|\le \|v\|
\quad\text{for all }v\in E.
$$

Then

$$
\operatorname{covol}Q_2\le \operatorname{covol}Q_1.
$$

The proof chooses a $\mathbb Z$-basis $v$ of $Q_1$ and lets $w$ be its image under $\varphi$. Using `Formalism.F.covol_eq_gram`, the two covolumes are expressed as square roots of Gram determinants. It then applies `Formalism.F.gram_det_le` with constant $C=1$ to the vector families $v$ and $w$. The hypothesis of that determinant inequality follows from the contraction property of $f$: for every real coefficient family $c$,

$$
\left\|\sum_i c_i w_i\right\|
=
\left\|f\left(\sum_i c_i v_i\right)\right\|
\le
\left\|\sum_i c_i v_i\right\|.
$$

Thus the Gram determinant for $w$ is at most the Gram determinant for $v$. Taking square roots gives the desired covolume inequality.

---

## D8. `Formalism.HN.degree_supermodular_integral`

This theorem has no explicit parameters and its statement is the named proposition

$$
\texttt{Formalism.HN.DegSupermodZ}.
$$

Unfolding that proposition, the theorem says: for every type $E$ with a normed additive commutative group structure, a real inner product space structure, and finite dimension over $\mathbb R$, and for every $\mathbb Z$-submodules $L,A,B$ of $E$, if $L$ is discrete, $A\le L$, and $B\le L$, then

$$
\operatorname{rk}(A\sqcup B)+\operatorname{rk}(A\sqcap B)
=
\operatorname{rk}A+\operatorname{rk}B
$$

and

$$
\deg A+\deg B
\le
\deg(A\sqcup B)+\deg(A\sqcap B).
$$

The first conjunct is proved directly by D2.

For the second conjunct, assume $L$ is discrete. Every submodule of $L$ is discrete by the private discreteness lemma. Put

$$
S=\operatorname{satur}(A\sqcup B,A),
\qquad
T=\operatorname{satur}(B,A\sqcap B).
$$

Using `saturProps`, one obtains $A\le S$, $S$ is saturated in $A\sqcup B$, $\operatorname{rk}S=\operatorname{rk}A$, and also $A\sqcap B\le T$, $T$ is saturated in $B$, $\operatorname{rk}T=\operatorname{rk}(A\sqcap B)$. The quotient discreteness results from `degQuot` give discreteness of

$$
Q_S=\operatorname{quot}(A\sqcup B,S),
\qquad
Q_T=\operatorname{quot}(B,T).
$$

Using `deg_eq_deg_add_deg_quot` for the two saturated pairs gives

$$
\deg(A\sqcup B)=\deg S+\deg Q_S,
\qquad
\deg B=\deg T+\deg Q_T.
$$

Next one shows $T\le S$. From D4, applied to $A\le S$ and $A\sqcap B\le T$, one obtains

$$
\operatorname{covol}A
=
\operatorname{relIndex}(A,S)\operatorname{covol}S,
$$

$$
\operatorname{covol}(A\sqcap B)
=
\operatorname{relIndex}(A\sqcap B,T)\operatorname{covol}T.
$$

The two relative indices are comparable: $\operatorname{relIndex}(A\sqcap B,T)=\operatorname{relIndex}(A,T)$, and because $T\le S$, this is at most $\operatorname{relIndex}(A,S)$. The relevant relative index is nonzero because otherwise the covolume of $A$ would be zero, contradicting `covol_pos`. Multiplying by positive covolumes gives

$$
\operatorname{covol}S\cdot \operatorname{covol}(A\sqcap B)
\le
\operatorname{covol}A\cdot \operatorname{covol}T.
$$

Taking logarithms yields

$$
\log\operatorname{covol}S+\log\operatorname{covol}(A\sqcap B)
\le
\log\operatorname{covol}A+\log\operatorname{covol}T,
$$

equivalently

$$
\deg S+\deg(A\sqcap B)\ge \deg A+\deg T.
$$

It remains to compare the quotient terms $Q_S$ and $Q_T$. Let $P$ be the orthogonal projection onto

$$
(\operatorname{span}_{\mathbb R}S)^\perp.
$$

Since $T\le S$, one has $\operatorname{span}_{\mathbb R}T\le \operatorname{span}_{\mathbb R}S$. The projection $P$ induces a $\mathbb Z$-linear map

$$
g:Q_T\longrightarrow Q_S.
$$

For an element of $Q_T$ represented by $b\in B$, its image is represented by $P(b)$; the needed compatibility is exactly D5 applied to the inclusion of the two real spans.

This map $g$ is bijective. For injectivity, suppose $g(x)=0$. Write $x$ as the projection of some $b\in B$ modulo $\operatorname{span}_{\mathbb R}T$. Then $P(b)=0$, so D6 gives $b\in \operatorname{span}_{\mathbb R}S$. Since every element of $S$ lies in $\operatorname{span}_{\mathbb R}A$, we get $b\in \operatorname{span}_{\mathbb R}A$. Together with $b\in B$, D3 gives $b\in \operatorname{span}_{\mathbb R}(A\sqcap B)$. Hence the class of $b$ modulo $\operatorname{span}_{\mathbb R}T$ is zero, so $x=0$. For surjectivity, take an element of $Q_S$ represented by $s\in A\sqcup B$. Write $s=a+b$ with $a\in A$ and $b\in B$. Since $a\in A\subseteq \operatorname{span}_{\mathbb R}S$, its projection $P(a)$ is zero. Hence the class of $s$ is the image of the class of $b$ in $Q_T$. Thus $g$ is bijective.

The underlying real map of $g$ is the orthogonal projection $P$, which is norm-nonincreasing. Applying D7 to the $\mathbb Z$-linear equivalence $g$ and the contraction $P$ gives

$$
\operatorname{covol}Q_S\le \operatorname{covol}Q_T.
$$

Taking logarithms gives

$$
\log\operatorname{covol}Q_S\le \log\operatorname{covol}Q_T,
$$

equivalently

$$
\deg Q_S\ge \deg Q_T.
$$

Combining the degree decompositions, the relative-index inequality, and the quotient covolume inequality, one obtains

$$
\deg A+\deg B
\le
\deg(A\sqcup B)+\deg(A\sqcap B).
$$

Together with the rank equality supplied by D2, this proves `Formalism.HN.DegSupermodZ`.
