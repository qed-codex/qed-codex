---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/IsCompactInvariantOrthogonalInf.lean"
declarations: ["Formalism.REAL.mem_compactSpan_self", "Formalism.REAL.compactSpan_le_of_mem", "Formalism.REAL.compactSpan_isCompactInvariant", "Formalism.REAL.kWtBound_of", "Formalism.REAL.kDecomp_of", "Formalism.REAL.compactSpan_le_isotypicPart", "Formalism.REAL.isotypicPart_le", "Formalism.REAL.kIsoSplit_of", "Formalism.REAL.abs_compactHalfSum_le", "Formalism.REAL.compactCasimirValue_le", "Formalism.REAL.kCasBound_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ecc3f4b4f9e9f63c94b6e3cc95e8c3c910c0a134a0c5507c9be19c58dbc01299", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 1, "verified": 11, "wrong": 2}
---

# Setting

All declarations are in the namespace `Formalism.REAL`. The module is a noncomputable section and opens scoped notation for inner product spaces and finite sets. There are no global variables or global hypotheses: each theorem introduces its own variables.

Throughout, $n$ is a natural number, $\varepsilon : \mathrm{Fin}(n)\to \mathrm{Bool}$, and $F$ is a family $F_{ab}$ of complex linear endomorphisms of $V$. In the algebraic statements, $V$ is an arbitrary-universe type with an additive commutative group structure and a complex module structure. In the analytic statements, $V$ is an arbitrary-universe type with a normed additive commutative group structure and a complex inner-product-space structure, except that D7 quantifies over $V:\mathrm{Type}$ (universe $0$). The propositions `Formalism.REAL.KWtBound`, `Formalism.REAL.KCasBound`, `Formalism.REAL.KHiExist`, `Formalism.REAL.KOrth`, `Formalism.REAL.KDecomp`, `Formalism.REAL.KIsoSplit`, and `Formalism.REAL.KCasSpan` also quantify over $V:\mathrm{Type}$ in their reference definitions. Notation used below includes $\langle x,y\rangle_{\mathbb C}$ for the complex inner product, $\|x\|$ for the norm, $K^\perp$ for orthogonal complement, $\sqcap,\sqcup$ for infimum/supremum of submodules, $\bigsqcup_i$ for suprema, and $T^c$ for set complement.

The module introduces no new definitions; all listed declarations are theorems.

---

## D1. `Formalism.REAL.mem_compactSpan_self`

Let $V$ be an additive commutative group and a complex module. Let $n$, $\varepsilon$, $F$, and $x\in V$. Then

$$
x\in \operatorname{kSpan}\,\varepsilon\,F\,x .
$$

Proof: By definition, $\operatorname{kSpan}\,\varepsilon\,F\,x$ is the infimum of all complex submodules $S\le V$ such that $x\in S$ and $S$ is stable under $\varepsilon,F$. Membership in this infimum means membership in every such $S$. For any such $S$, the required condition is exactly the first part of its defining property, namely $x\in S$.

---

## D2. `Formalism.REAL.compactSpan_le_of_mem`

Let $V$ be an additive commutative group and a complex module. Let $n$, $\varepsilon$, $F$, $x\in V$, and let $S\le V$ be a complex submodule. Assume

$$
x\in S
\qquad\text{and}\qquad
\operatorname{KStable}\,\varepsilon\,F\,S .
$$

Then

$$
\operatorname{kSpan}\,\varepsilon\,F\,x \le S .
$$

Proof: The submodule $S$ satisfies the two defining conditions used in the infimum defining $\operatorname{kSpan}\,\varepsilon\,F\,x$. Therefore the infimum of all such submodules is contained in $S$.

---

## D3. `Formalism.REAL.compactSpan_isCompactInvariant`

Let $V$ be an additive commutative group and a complex module. Let $n$, $\varepsilon$, $F$, and $x\in V$. Then

$$
\operatorname{KStable}\,\varepsilon\,F\,\bigl(\operatorname{kSpan}\,\varepsilon\,F\,x\bigr).
$$

Proof: Let $a,b$ satisfy $\varepsilon(a)=\varepsilon(b)$, and let $y\in \operatorname{kSpan}\,\varepsilon\,F\,x$. One must show $F_{ab}y\in \operatorname{kSpan}\,\varepsilon\,F\,x$. By definition of the infimum, it suffices to show $F_{ab}y\in S$ for every complex submodule $S$ with $x\in S$ and $\operatorname{KStable}\,\varepsilon\,F\,S$. Since $y\in \operatorname{kSpan}\,\varepsilon\,F\,x$, the membership $y\in S$ holds for every such $S$. The stability of $S$, together with $\varepsilon(a)=\varepsilon(b)$, gives $F_{ab}y\in S$. Hence $F_{ab}y$ lies in every defining $S$, so it lies in the compact span.

---

## D4. `Formalism.REAL.inner_compactCasimir_self`

Let $V$ be a normed additive commutative group and a complex inner-product space. Let $n$, $\varepsilon$, $F$, assume

$$
\operatorname{KUnit}\,\varepsilon\,F,
$$

and let $y\in V$. Then

$$
\langle y,\operatorname{CasK}\,\varepsilon\,F\,y\rangle_{\mathbb C}
=
\left(
\sum_{a\in \mathrm{Fin}(n)}
\sum_{b\in \mathrm{Fin}(n)}
\begin{cases}
\|F_{ba}y\|^2, & \varepsilon(a)=\varepsilon(b),\\
0, & \varepsilon(a)\ne \varepsilon(b)
\end{cases}
\right)_{\mathbb C}.
$$

Here the right-hand side is a real sum, cast into $\mathbb C$.

Proof: Expand $\operatorname{CasK}$. For each pair $(a,b)$, if $\varepsilon(a)\ne \varepsilon(b)$, the corresponding summand is zero. If $\varepsilon(a)=\varepsilon(b)$, the unitarity assumption `KUnit` applied to the indices $b,a$, using the symmetry of equality, gives

$$
\langle y, F_{ab}(F_{ba}y)\rangle_{\mathbb C}
=
\langle F_{ba}y, F_{ba}y\rangle_{\mathbb C}.
$$

The latter equals $\|F_{ba}y\|^2$ as a complex number. Summing over $a,b$ gives the stated identity.

---

## D5. `Formalism.REAL.kWtBound_of`

Assume `Formalism.REAL.KCasSpan`. Then `Formalism.REAL.KWtBound` holds.

Explicitly, let $V:\mathrm{Type}$ be a normed additive commutative group and a complex inner-product space. Let $n$, $\varepsilon$, $F$, $\mu,\nu:\mathrm{Fin}(n)\to\mathbb R$, and $x,y\in V$. Assume

$$
\operatorname{KRel}\,\varepsilon\,F,\qquad
\operatorname{KUnit}\,\varepsilon\,F,\qquad
\operatorname{KHighest}\,\varepsilon\,F\,\mu\,x,
$$

$$
y\in \operatorname{kSpan}\,\varepsilon\,F\,x,\qquad
y\ne 0,\qquad
\operatorname{IsWeight}\,F\,\nu\,y.
$$

Then

$$
\operatorname{nsq}(\nu)\le \operatorname{ckv}\,\varepsilon\,\mu .
$$

Proof: Use the assumed `KCasSpan` with $y\in \operatorname{kSpan}\,\varepsilon\,F\,x$ and `KHighest` to obtain

$$
\operatorname{CasK}\,\varepsilon\,F\,y
=
(\operatorname{ckv}\,\varepsilon\,\mu)_{\mathbb C}\cdot y.
$$

Then use D4, `Formalism.REAL.inner_compactCasimir_self`, to compute

$$
\langle y,\operatorname{CasK}\,\varepsilon\,F\,y\rangle_{\mathbb C}
$$

as the complex cast of

$$
\sum_{a,b}\begin{cases}
\|F_{ba}y\|^2,&\varepsilon(a)=\varepsilon(b),\\
0,&\varepsilon(a)\ne\varepsilon(b).
\end{cases}
$$

Combining these gives the real identity

$$
\operatorname{ckv}\,\varepsilon\,\mu\,\|y\|^2
=
\sum_{a,b}\begin{cases}
\|F_{ba}y\|^2,&\varepsilon(a)=\varepsilon(b),\\
0,&\varepsilon(a)\ne\varepsilon(b).
\end{cases}
$$

On the other hand, since $y$ is a weight vector of weight $\nu$, for each $a$,

$$
F_{aa}y=(\nu(a))_{\mathbb C}\cdot y,
$$

so

$$
\|F_{aa}y\|^2=(\nu(a))^2\|y\|^2.
$$

Each diagonal term is one summand in the nonnegative double sum, hence

$$
\operatorname{nsq}(\nu)\|y\|^2
\le
\sum_{a,b}\begin{cases}
\|F_{ba}y\|^2,&\varepsilon(a)=\varepsilon(b),\\
0,&\varepsilon(a)\ne\varepsilon(b).
\end{cases}
$$

Thus $\operatorname{nsq}(\nu)\|y\|^2\le \operatorname{ckv}\,\varepsilon\,\mu\,\|y\|^2$. Since $y\ne 0$, $\|y\|^2>0$, and the desired inequality follows by division.

---

## D6. `Formalism.REAL.isCompactInvariant_orthogonal_inf`

Let $V$ be a normed additive commutative group and a complex inner-product space. Let $n$, $\varepsilon$, $F$, assume

$$
\operatorname{KUnit}\,\varepsilon\,F,
$$

and let $K,S\le V$ be complex submodules. Assume

$$
\operatorname{KStable}\,\varepsilon\,F\,K
\qquad\text{and}\qquad
\operatorname{KStable}\,\varepsilon\,F\,S.
$$

Then

$$
\operatorname{KStable}\,\varepsilon\,F\,(K^\perp \sqcap S).
$$

Proof: Let $a,b$ satisfy $\varepsilon(a)=\varepsilon(b)$, and let $y\in K^\perp\sqcap S$. One must show $F_{ab}y\in K^\perp\sqcap S$. The component $F_{ab}y\in S$ follows immediately from stability of $S$. For the orthogonal component, take $z\in K$. Using `KUnit` with indices $a,b$ and the equality $\varepsilon(a)=\varepsilon(b)$, we have

$$
\langle F_{ab}y,z\rangle_{\mathbb C}
=
\langle y,F_{ba}z\rangle_{\mathbb C}.
$$

Stability of $K$ gives $F_{ba}z\in K$. Since $y\in K^\perp$, the inner product with $F_{ba}z$ is zero. Hence $\langle F_{ab}y,z\rangle_{\mathbb C}=0$ for every $z\in K$, so $F_{ab}y\in K^\perp$. Therefore $F_{ab}y\in K^\perp\sqcap S$.

---

## D7. `Formalism.REAL.compactDecomposition_of_finrank`

Assume `Formalism.REAL.KHiExist`. Let $V:\mathrm{Type}$ be a normed additive commutative group and a complex inner-product space. Let $n$, $\varepsilon$, $F$, and assume

$$
\operatorname{KRel}\,\varepsilon\,F,
\qquad
\operatorname{KUnit}\,\varepsilon\,F.
$$

Then for every $d:\mathbb N$ and every complex submodule $S\le V$, if

$$
\operatorname{finrank}_{\mathbb C}(S)=d,
\qquad
\operatorname{FiniteDimensional}_{\mathbb C}(S),
\qquad
\operatorname{KStable}\,\varepsilon\,F\,S,
$$

then there exist $m:\mathbb N$, $x:\mathrm{Fin}(m)\to V$, and $\mu:\mathrm{Fin}(m)\to \mathrm{Fin}(n)\to\mathbb R$ such that:

1. For every $i\in\mathrm{Fin}(m)$,
   

$$
x_i\in S,\qquad x_i\ne 0,\qquad
   \operatorname{KHighest}\,\varepsilon\,F\,(\mu_i)\,x_i.
$$

2. For every $i\ne i'$, every $y\in \operatorname{kSpan}\,\varepsilon\,F\,x_i$, and every $z\in \operatorname{kSpan}\,\varepsilon\,F\,x_{i'}$,
   

$$
\langle y,z\rangle_{\mathbb C}=0.
$$

3. The span equality
   

$$
\bigsqcup_{i\in\mathrm{Fin}(m)}
   \operatorname{kSpan}\,\varepsilon\,F\,x_i
   =
   S
$$

   holds.

Proof: Strong induction on $d$. If $S=0$, take $m=0$; the empty supremum is $0=S$. Otherwise use `KHiExist` to find a nonzero $x\in S$ with some highest weight $\mu$. Let

$$
K=\operatorname{kSpan}\,\varepsilon\,F\,x.
$$

By D2, $K\le S$. The submodule $K$ is finite-dimensional because it is contained in the finite-dimensional $S$. Consider

$$
W=K^\perp\sqcap S.
$$

By D3, $K$ is stable; by D6, $W$ is stable. Also $W<S$: if $W=S$, then $x\in W$ and $x\in K$, so $x$ would be orthogonal to itself, contradicting $x\ne 0$. Hence $\operatorname{finrank}_{\mathbb C}(W)<d$. Apply the induction hypothesis to $W$, obtaining a family $x_j$ and weights $\mu_j$ satisfying the three properties inside $W$. Then append $x$ to this family and prepend $\mu$ to the weights. The nonzero/highest-weight conditions follow from the choice of $x$ and the induction hypothesis. Orthogonality follows because all old $x_j$ lie in $W=K^\perp\sqcap S$, hence their compact spans are orthogonal to $K$, while the old spans are pairwise orthogonal by induction. Finally, the induction hypothesis gives that the supremum of the old compact spans is $W$. Since $K\le S$, the orthogonal projection identity

$$
S=K\sqcup (K^\perp\sqcap S)
$$

holds, so the new supremum is $K\sqcup W=S$. This proves the decomposition.

---

## D8. `Formalism.REAL.kDecomp_of`

Assume `Formalism.REAL.KHiExist` and `Formalism.REAL.KOrth`. Then `Formalism.REAL.KDecomp` holds.

Explicitly, for every $V:\mathrm{Type}$ with a normed additive commutative group and complex inner-product-space structure, every $n$, $\varepsilon$, $F$, and every complex submodule $S\le V$, if

$$
\operatorname{FiniteDimensional}_{\mathbb C}(S),
\qquad
\operatorname{KRel}\,\varepsilon\,F,
\qquad
\operatorname{KUnit}\,\varepsilon\,F,
\qquad
\operatorname{KStable}\,\varepsilon\,F\,S,
$$

then there exist $m:\mathbb N$, $x:\mathrm{Fin}(m)\to V$, and $\mu:\mathrm{Fin}(m)\to \mathrm{Fin}(n)\to\mathbb R$ satisfying exactly the three conditions stated in D7, with the final span equality

$$
\bigsqcup_i \operatorname{kSpan}\,\varepsilon\,F\,x_i = S.
$$

Proof: Apply D7, `Formalism.REAL.compactDecomposition_of_finrank`, with $d=\operatorname{finrank}_{\mathbb C}(S)$. The equality $\operatorname{finrank}_{\mathbb C}(S)=d$ is definitional for this choice, and the other hypotheses are exactly those given. The hypothesis `KOrth` is not used in the proof.

---

## D9. `Formalism.REAL.compactSpan_le_isotypicPart`

Let $V$ be an additive commutative group and a complex module. Let $n$, $\varepsilon$, $F$, let $T\subseteq \mathrm{Fin}(n)\to\mathbb R$, let $S\le V$ be a complex submodule, let $y\in V$, and let $\mu:\mathrm{Fin}(n)\to\mathbb R$. Assume

$$
y\in S,\qquad
\mu\in T,\qquad
\operatorname{KHighest}\,\varepsilon\,F\,\mu\,y.
$$

Then

$$
\operatorname{kSpan}\,\varepsilon\,F\,y
\le
\operatorname{isoPart}\,\varepsilon\,F\,T\,S.
$$

Proof: By definition, $\operatorname{isoPart}\,\varepsilon\,F\,T\,S$ is the supremum of all $\operatorname{kSpan}\,\varepsilon\,F\,z$ where $z\in S$ and there exists a weight $\nu\in T$ for which $\operatorname{KHighest}\,\varepsilon\,F\,\nu\,z$. The pair consisting of $y$ and the weight $\mu$, together with the three assumptions, is exactly such a witness. Hence the compact span of $y$ is one of the submodules in the supremum, so it is contained in the supremum.

---

## D10. `Formalism.REAL.isotypicPart_le`

Let $V$ be an additive commutative group and a complex module. Let $n$, $\varepsilon$, $F$, $T\subseteq \mathrm{Fin}(n)\to\mathbb R$, and $S\le V$. Assume

$$
\operatorname{KStable}\,\varepsilon\,F\,S.
$$

Then

$$
\operatorname{isoPart}\,\varepsilon\,F\,T\,S \le S.
$$

Proof: The isotypic part is a supremum of compact spans $\operatorname{kSpan}\,\varepsilon\,F\,y$ for generators $y\in S$. For each such $y$, D2, `Formalism.REAL.compactSpan_le_of_mem`, applied to $y\in S$ and to the stability of $S$, gives

$$
\operatorname{kSpan}\,\varepsilon\,F\,y\le S.
$$

Taking the supremum over all these submodules gives $\operatorname{isoPart}\,\varepsilon\,F\,T\,S\le S$.

---

## D11. `Formalism.REAL.kIsoSplit_of`

Assume `Formalism.REAL.KDecomp` and `Formalism.REAL.KOrth`. Then `Formalism.REAL.KIsoSplit` holds.

Explicitly, let $V:\mathrm{Type}$ be a normed additive commutative group and a complex inner-product space. Let $n$, $\varepsilon$, $F$, $S\le V$, and $T\subseteq \mathrm{Fin}(n)\to\mathbb R$. Assume

$$
\operatorname{FiniteDimensional}_{\mathbb C}(S),\qquad
\operatorname{KRel}\,\varepsilon\,F,\qquad
\operatorname{KUnit}\,\varepsilon\,F,\qquad
\operatorname{KStable}\,\varepsilon\,F\,S.
$$

Then:

1. For every $y\in \operatorname{isoPart}\,\varepsilon\,F\,T\,S$ and every $z\in \operatorname{isoPart}\,\varepsilon\,F\,T^c\,S$,
   

$$
\langle y,z\rangle_{\mathbb C}=0.
$$

2. The supremum equality
   

$$
\operatorname{isoPart}\,\varepsilon\,F\,T\,S
   \sqcup
   \operatorname{isoPart}\,\varepsilon\,F\,T^c\,S
   =
   S
$$

   holds.

Proof: For orthogonality, both isotypic parts are suprema of compact spans of highest-weight vectors. A generator for the first has weight $\mu\in T$, and a generator for the second has weight $\nu\in T^c$. Hence $\mu\ne\nu$. The assumed `KOrth` then gives that every element of the first compact span is orthogonal to every element of the second compact span. Passing to the suprema over all generators gives orthogonality of the two isotypic parts.

For the span equality, use `KDecomp` to write $S$ as the finite supremum of pairwise orthogonal compact spans $\operatorname{kSpan}\,\varepsilon\,F\,x_i$, where each $x_i$ has a highest weight $\mu_i$. For each $i$, either $\mu_i\in T$ or $\mu_i\in T^c$. In the first case D9 gives

$$
\operatorname{kSpan}\,\varepsilon\,F\,x_i
\le
\operatorname{isoPart}\,\varepsilon\,F\,T\,S,
$$

and in the second case D9 gives the analogous inclusion into $\operatorname{isoPart}\,\varepsilon\,F\,T^c\,S$. Therefore

$$
S=\bigsqcup_i \operatorname{kSpan}\,\varepsilon\,F\,x_i
\le
\operatorname{isoPart}\,\varepsilon\,F\,T\,S
\sqcup
\operatorname{isoPart}\,\varepsilon\,F\,T^c\,S.
$$

Conversely, D10 applied to the stable submodule $S$ gives both isotypic parts contained in $S$, so their supremum is contained in $S$. Hence the desired equality holds.

---

## D12. `Formalism.REAL.abs_compactHalfSum_le`

Let $n:\mathbb N$, $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, and $a\in\mathrm{Fin}(n)$. Then

$$
|\operatorname{rhoC}\,\varepsilon\,a|\le n.
$$

Here $n$ on the right is regarded as a real number.

Proof: By definition,

$$
\operatorname{rhoC}\,\varepsilon\,a
=
\frac{p-q}{2},
$$

where

$$
p=\#\{b\mid a<b\ \text{and}\ \varepsilon(b)=\varepsilon(a)\},
$$

$$
q=\#\{b\mid b<a\ \text{and}\ \varepsilon(b)=\varepsilon(a)\}.
$$

Both $p$ and $q$ are cardinalities of subsets of $\mathrm{Fin}(n)$, hence $0\le p,q\le n$. Therefore $p-q$ lies between $-n$ and $n$, so

$$
\left|\frac{p-q}{2}\right|\le n.
$$

---

## D13. `Formalism.REAL.compactCasimirValue_le`

Let $n:\mathbb N$, $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, $\mu:\mathrm{Fin}(n)\to\mathbb R$, and $R:\mathbb R$. Assume

$$
\forall a\in\mathrm{Fin}(n),\qquad |\mu(a)|\le R.
$$

Then

$$
\operatorname{ckv}\,\varepsilon\,\mu
\le
n\,(R+n)^2,
$$

where $n$ on the right is regarded as a real number.

Proof: By definition,

$$
\operatorname{ckv}\,\varepsilon\,\mu
=
\operatorname{nsq}(\mu+\operatorname{rhoC}\varepsilon)
-
\operatorname{nsq}(\operatorname{rhoC}\varepsilon).
$$

The second term is nonnegative, so it suffices to bound the first term. For each $a$, D12 gives

$$
|\operatorname{rhoC}\,\varepsilon\,a|\le n,
$$

and the hypothesis gives $|\mu(a)|\le R$. Hence

$$
|\mu(a)+\operatorname{rhoC}\,\varepsilon\,a|
\le
|\mu(a)|+|\operatorname{rhoC}\,\varepsilon\,a|
\le
R+n.
$$

Therefore

$$
(\mu(a)+\operatorname{rhoC}\,\varepsilon\,a)^2
\le
(R+n)^2.
$$

Summing over all $a\in\mathrm{Fin}(n)$ gives

$$
\operatorname{nsq}(\mu+\operatorname{rhoC}\varepsilon)
\le
n(R+n)^2.
$$

Subtracting the nonnegative term $\operatorname{nsq}(\operatorname{rhoC}\varepsilon)$ yields the claimed inequality.

---

## D14. `Formalism.REAL.kCasBound_of`

Assume `Formalism.REAL.KDecomp`, `Formalism.REAL.KCasSpan`, and `Formalism.REAL.KOrth`. Then `Formalism.REAL.KCasBound` holds.

Explicitly, let $V:\mathrm{Type}$ be a normed additive commutative group and a complex inner-product space. Let $n$, $\varepsilon$, $F$, $S\le V$, and $R:\mathbb R$. Assume

$$
\operatorname{FiniteDimensional}_{\mathbb C}(S),\qquad
\operatorname{KRel}\,\varepsilon\,F,\qquad
\operatorname{KUnit}\,\varepsilon\,F,\qquad
\operatorname{KStable}\,\varepsilon\,F\,S,
$$

$$
0\le R,
$$

and assume that every weight $\mu$ of every nonzero $y\in S$ satisfies

$$
\forall a\in\mathrm{Fin}(n),\qquad |\mu(a)|\le R.
$$

Then for every $y\in S$,

$$
\operatorname{Re}\langle y,\operatorname{CasK}\,\varepsilon\,F\,y\rangle_{\mathbb C}
\le
n\,(R+n)^2\,\|y\|^2.
$$

Proof: Use `KDecomp` to write $S$ as a finite supremum of pairwise orthogonal compact spans $\operatorname{kSpan}\,\varepsilon\,F\,x_i$, where each $x_i\in S$ is nonzero and has a highest weight $\mu_i$. Since $y\in S$, express $y$ as a finite sum

$$
y=\sum_i v_i,
$$

with $v_i\in \operatorname{kSpan}\,\varepsilon\,F\,x_i$. Using `KCasSpan`, on each compact span we have

$$
\operatorname{CasK}\,\varepsilon\,F\,v_i
=
(\operatorname{ckv}\,\varepsilon\,\mu_i)_{\mathbb C}\cdot v_i.
$$

Therefore

$$
\operatorname{CasK}\,\varepsilon\,F\,y
=
\sum_i (\operatorname{ckv}\,\varepsilon\,\mu_i)_{\mathbb C}\cdot v_i.
$$

The pairwise orthogonality of the compact spans makes all cross terms in the inner product vanish, giving

$$
\langle y,\operatorname{CasK}\,\varepsilon\,F\,y\rangle_{\mathbb C}
=
\sum_i
(\operatorname{ckv}\,\varepsilon\,\mu_i)_{\mathbb C}\cdot
\|v_i\|^2
$$

and

$$
\|y\|^2=\sum_i \|v_i\|^2.
$$

For each $i$, the weight-bound hypothesis applied to the nonzero highest-weight vector $x_i$ gives

$$
\forall a,\qquad |\mu_i(a)|\le R.
$$

Then D13, `Formalism.REAL.compactCasimirValue_le`, gives

$$
\operatorname{ckv}\,\varepsilon\,\mu_i
\le
n(R+n)^2.
$$

Summing over $i$ yields

$$
\operatorname{Re}\langle y,\operatorname{CasK}\,\varepsilon\,F\,y\rangle_{\mathbb C}
\le
n(R+n)^2\sum_i \|v_i\|^2
=
n(R+n)^2\|y\|^2.
$$

The proof does not use the assumptions `KOrth` or $0\le R$.
