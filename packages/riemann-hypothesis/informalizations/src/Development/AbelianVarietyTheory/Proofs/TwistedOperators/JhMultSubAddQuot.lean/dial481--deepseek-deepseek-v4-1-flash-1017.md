---
module: "src/Development/AbelianVarietyTheory/Proofs/TwistedOperators/JhMultSubAddQuot.lean"
declarations: ["GlobalTheory.JHMult.subMap", "GlobalTheory.JHMult.subComap", "GlobalTheory.JHMult.subMap_mono", "GlobalTheory.JHMult.subComap_mono", "GlobalTheory.JHMult.Step", "GlobalTheory.JHMult.step_iff", "GlobalTheory.JHMult.occurs_of_finset", "GlobalTheory.JHMult.occurs_zero", "GlobalTheory.JHMult.jhMult_sub_add_quot", "GlobalTheory.JHMult.Step.not_le", "GlobalTheory.JHMult.jhMult_ne_top", "GlobalTheory.JHMult.jhMult_ne_zero_iff"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2af57ac90e5bc92b09a8f82826bb7ef2fc396ebf42a19bd6d02a33ab9072c4c6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 6, "verified": 12, "wrong": 0}
---

# Setting

Throughout the module, $F$ is a field, $G$ is a group, and $V,W,V_1,V_2$ are additive commutative groups equipped with $F$-module structures. The types $F,G,V,W,V_1,V_2$ all lie in Lean’s `Type` (the lowest non-proposition universe), not in an arbitrary universe. The module is noncomputable and is contained in the namespace `GlobalTheory.JHMult`.

A representation of $G$ on an $F$-vector space is denoted by symbols such as $\rho,\sigma,\rho_1,\rho_2$. An intertwining map $\rho \to \rho'$ means a $G$-equivariant $F$-linear map. A subrepresentation is a $G$-stable $F$-submodule, ordered by inclusion. The reference notions `OccursTimes`, `jhMult`, `subQuot`, `HasFiniteLength`, and `IsSubquotient` are used as in the reference material. The symbol $\mathbb N_\infty$ denotes the extended natural numbers.

---

## D1. `GlobalTheory.JHMult.exists_factor`

Let $g:V\to V_1$ and $h:V\to W$ be $F$-linear maps. Suppose that the kernel of $g$ is contained in the kernel of $h$, equivalently

$$
\forall v\in V,\quad g(v)=0 \implies h(v)=0.
$$

Then there exists an $F$-linear map $k:V_1\to W$ such that

$$
\forall v\in V,\quad k(g(v))=h(v).
$$

For the proof, the map $h$ descends to the quotient $V/\ker g$. Using the quotient-kernel equivalence $V/\ker g\simeq \operatorname{range} g$, this gives an $F$-linear map on the range of $g$. It is then extended to a linear map $k:V_1\to W$ by `LinearMap.exists_extend`. The resulting extension satisfies $k(g(v))=h(v)$ for all $v$.

---

## D2. `GlobalTheory.JHMult.subMap`

Let $\rho$ and $\rho_1$ be representations on $V$ and $V_1$, and let $p:\rho\to\rho_1$ be an intertwining map. For a subrepresentation $S\le \rho$, the definition produces a subrepresentation

$$
\operatorname{subMap}(p,S)\le \rho_1
$$

whose underlying submodule is the image of $S$ under the underlying linear map of $p$:

$$
(\operatorname{subMap}(p,S)).\text{toSubmodule}
= S.\text{toSubmodule}.\operatorname{map}(p.\text{toLinearMap}).
$$

It is well-defined because, for $v\in S$,

$$
p(\rho(g)v)=\rho_1(g)(p(v)),
$$

so the image is stable under $\rho_1$.

The parameters $\rho,\rho_1$ are implicit. The parameters $p$ and $S$ are explicit.

---

## D3. `GlobalTheory.JHMult.subComap`

Let $p:\rho\to\rho_1$ be an intertwining map and let $S\le \rho_1$ be a subrepresentation. The definition produces a subrepresentation

$$
\operatorname{subComap}(p,S)\le \rho
$$

whose underlying submodule is the preimage of $S$ under the underlying linear map of $p$:

$$
(\operatorname{subComap}(p,S)).\text{toSubmodule}
= S.\text{toSubmodule}.\operatorname{comap}(p.\text{toLinearMap}).
$$

It is stable under $\rho$ because if $p(v)\in S$, then

$$
p(\rho(g)v)=\rho_1(g)(p(v))\in S.
$$

The parameters $\rho,\rho_1$ are implicit. The parameters $p$ and $S$ are explicit.

---

## D4. `GlobalTheory.JHMult.subMap_mono`

Let $p:\rho\to\rho_1$ be an intertwining map and let $S,T\le \rho$ be subrepresentations. If $S\le T$, then

$$
\operatorname{subMap}(p,S)\le \operatorname{subMap}(p,T).
$$

The proof is direct from the monotonicity of images: any element of the image of $S$ is $p(v)$ with $v\in S\subseteq T$, hence lies in the image of $T$.

---

## D5. `GlobalTheory.JHMult.subComap_mono`

Let $p:\rho\to\rho_1$ be an intertwining map and let $S,T\le \rho_1$ be subrepresentations. If $S\le T$, then

$$
\operatorname{subComap}(p,S)\le \operatorname{subComap}(p,T).
$$

The proof is direct from monotonicity of preimages: if $p(v)\in S\subseteq T$, then $v\in \operatorname{subComap}(p,T)$.

---

## D6. `GlobalTheory.JHMult.Step`

Let $\sigma$ be a representation on $W$, and let $S,T\le \rho$ be subrepresentations of a representation $\rho$ on $V$. The proposition

$$
\operatorname{Step}(\sigma,S,T)
$$

means that there exists an $F$-linear map $f:V\to W$ such that:

1. $f$ maps $S$ onto $W$:
   

$$
\forall w\in W,\ \exists v\in S,\quad f(v)=w.
$$

2. $f$ is $G$-equivariant on $S$:
   

$$
\forall g\in G,\ \forall v\in S,\quad
   f(\rho(g)v)=\sigma(g)(f(v)).
$$

3. On $S$, the kernel of $f$ is exactly $T$:
   

$$
\forall v\in S,\quad f(v)=0 \iff v\in T.
$$

No assumption $T\le S$ is built into the definition; the kernel condition only concerns elements of $S$. The parameter $\sigma$ is explicit, the parameter $\rho$ is implicit, and $S,T$ are explicit.

---

## D7. `GlobalTheory.JHMult.step_iff`

Let $\sigma,\rho$ be representations and let $S,T\le \rho$ be subrepresentations. Then there exists an equivalence of representations

$$
\operatorname{subQuot}(S,T)\cong \sigma
$$

if and only if

$$
\operatorname{Step}(\sigma,S,T)
$$

holds.

For the forward direction, an equivalence of representations from $\operatorname{subQuot}(S,T)$ to $\sigma$ is composed with the quotient map $S\to S/(S\cap T)$ and extended to a linear map $V\to W$ using `LinearMap.exists_extend`. The resulting map has the required surjectivity, equivariance, and kernel condition on $S$.

For the reverse direction, a map $f$ witnessing $\operatorname{Step}(\sigma,S,T)$ is restricted to $S$. Its kernel on $S$ is $S\cap T$, and the quotient by this kernel is identified with the image of the restriction, which is all of $W$. The equivariance condition makes the resulting quotient map an intertwining map, so it gives an equivalence $\operatorname{subQuot}(S,T)\cong\sigma$.

---

## D8. `GlobalTheory.JHMult.occurs_of_finset`

Let $r$ be a natural number, let $A$ be a finite subset of $\{0,\dots,r-1\}$, and let

$$
S,T:\{0,\dots,r-1\}\to \operatorname{Subrepresentation}(\rho)
$$

be two indexed families of subrepresentations. Assume:

1. $T_i\le S_i$ for every $i$;
2. if $i<j$, then $S_i\le T_j$;
3. for every $i\in A$, $\operatorname{Step}(\sigma,S_i,T_i)$.

Then

$$
\operatorname{OccursTimes}(\sigma,\rho,|A|).
$$

The proof uses the increasing enumeration of the finite set $A$ as a strictly increasing embedding

$$
\{0,\dots,|A|-1\}\to \{0,\dots,r-1\}.
$$

Restricting the families $S,T$ along this embedding preserves the first two inequalities, and the third hypothesis gives a `Step` for every selected index. Applying `step_iff` converts these `Step` witnesses into equivalences, yielding an occurrence of $\sigma$ in $\rho$ of length $|A|$.

---

## D9. `GlobalTheory.JHMult.occurs_zero`

For any representations $\sigma$ and $\rho$,

$$
\operatorname{OccursTimes}(\sigma,\rho,0).
$$

The proof uses the empty families indexed by the empty finite type: all required inequalities and occurrence conditions are vacuous.

---

## D10. `GlobalTheory.JHMult.step_dichotomy`

Fix representations $\sigma,\rho,\rho_1,\rho_2$ on $W,V,V_1,V_2$, respectively, and intertwining maps

$$
\iota:\rho_1\to \rho,\qquad p:\rho\to\rho_2.
$$

Assume that $\sigma$ is irreducible and that the kernel of $p$ is contained in the image of $\iota$:

$$
\forall v\in V,\quad p(v)=0 \implies \exists u\in V_1,\ \iota(u)=v.
$$

Let $S,T\le \rho$ be subrepresentations with $T\le S$. If

$$
\operatorname{Step}(\sigma,S,T),
$$

then

$$
\operatorname{Step}\bigl(\sigma,\operatorname{subComap}(\iota,S),\operatorname{subComap}(\iota,T)\bigr)
$$

or

$$
\operatorname{Step}\bigl(\sigma,\operatorname{subMap}(p,S),\operatorname{subMap}(p,T)\bigr).
$$

For the proof, take a linear map $f:V\to W$ witnessing $\operatorname{Step}(\sigma,S,T)$. Consider the subrepresentation $R\le \sigma$ which is the image under $f\circ\iota$ of the preimage $\operatorname{subComap}(\iota,S)$. Since $\sigma$ is irreducible, $R$ is either $0$ or the whole representation.

If $R=0$, then the kernel condition on $p$ is used to show that $f|_S$ factors through $p|_S$. More precisely, if $p(v)=0$ for $v\in S$, the exactness hypothesis gives $v=\iota(u)$, and $f(v)=f(\iota(u))\in R=0$. Hence `exists_factor` gives a linear map $k$ with $k(p(v))=f(v)$ on $S$. This $k$ witnesses the second alternative, for the images under $p$.

If $R$ is the whole representation, then $f\circ\iota$ directly witnesses the first alternative, for the preimages under $\iota$, using the equivariance of $f$ and $\iota$ and the kernel condition transferred through $\iota$.

---

## D11. `GlobalTheory.JHMult.step_map`

Fix representations $\sigma,\rho,\rho_1$ and an intertwining map

$$
\iota:\rho_1\to\rho.
$$

Assume $\iota$ is injective. Let $S,T\le \rho_1$ be subrepresentations. If

$$
\operatorname{Step}(\sigma,S,T),
$$

then

$$
\operatorname{Step}\bigl(\sigma,\operatorname{subMap}(\iota,S),\operatorname{subMap}(\iota,T)\bigr).
$$

The proof takes a witnessing map $f$ on the space of $\rho_1$. Since $\iota$ is injective, if $\iota(v)=0$, then $v=0$, hence $f(v)=0$. Thus `exists_factor` applied to $\iota$ and $f$ gives a linear map $k$ on the space of $\rho$ such that $k(\iota(v))=f(v)$ for all $v$. This $k$ witnesses the `Step` condition on the images under $\iota$. Injectivity is used to transfer the kernel condition: an element of the image of $\iota$ lies in the image of $T$ exactly when its preimage lies in $T$.

---

## D12. `GlobalTheory.JHMult.step_comap`

Fix representations $\sigma,\rho,\rho_2$ and an intertwining map

$$
p:\rho\to\rho_2.
$$

Assume $p$ is surjective. Let $S,T\le \rho_2$ be subrepresentations. If

$$
\operatorname{Step}(\sigma,S,T),
$$

then

$$
\operatorname{Step}\bigl(\sigma,\operatorname{subComap}(p,S),\operatorname{subComap}(p,T)\bigr).
$$

The proof takes a witnessing map $f$ on the space of $\rho_2$ and uses $f\circ p$ as the linear map on the space of $\rho$. Surjectivity of $p$ gives surjectivity onto $S$ from the preimage of $S$. The equivariance follows from the intertwining property of $p$ and the equivariance of $f$. The kernel condition is exactly the preimage condition defining `subComap`.

---

## D13. `GlobalTheory.JHMult.occurs_add`

Fix representations $\sigma,\rho,\rho_1,\rho_2$ and intertwining maps

$$
\iota:\rho_1\to\rho,\qquad p:\rho\to\rho_2.
$$

Assume:

1. $\iota$ is injective;
2. $p$ is surjective;
3. $p(\iota(u))=0$ for every $u$ in the space of $\rho_1$.

Let $a,b$ be natural numbers. If

$$
\operatorname{OccursTimes}(\sigma,\rho_1,a)
$$

and

$$
\operatorname{OccursTimes}(\sigma,\rho_2,b),
$$

then

$$
\operatorname{OccursTimes}(\sigma,\rho,a+b).
$$

For the proof, choose occurrence data $(S_i,T_i)$ of length $a$ in $\rho_1$ and $(S'_j,T'_j)$ of length $b$ in $\rho_2$. Form new families of length $a+b$ by concatenation: the first $a$ subrepresentations are the images under $\iota$, and the last $b$ are the preimages under $p$. The inequalities $T_i\le S_i$ and the separation inequalities are checked using `subMap_mono` and `subComap_mono`. The mixed case uses $p(\iota(u))=0$, so the image under $p$ of an element of the first block lands in the zero submodule, which is contained in every $T'_j$. The `Step` conditions are transported by `step_map` on the first block and by `step_comap` on the second block. Finally `step_iff` converts these `Step` witnesses into equivalences.

---

## D14. `GlobalTheory.JHMult.jhMult_exact`

Fix representations $\sigma,\rho,\rho_1,\rho_2$ and intertwining maps

$$
\iota:\rho_1\to\rho,\qquad p:\rho\to\rho_2.
$$

Assume:

1. $\sigma$ is irreducible;
2. $\iota$ is injective;
3. $p$ is surjective;
4. $p(\iota(u))=0$ for every $u$ in the space of $\rho_1$;
5. the kernel of $p$ is contained in the image of $\iota$:
   

$$
\forall v,\quad p(v)=0 \implies \exists u,\ \iota(u)=v.
$$

Then

$$
\operatorname{jhMult}(\sigma,\rho)
=
\operatorname{jhMult}(\sigma,\rho_1)
+
\operatorname{jhMult}(\sigma,\rho_2).
$$

The proof establishes two inequalities.

For the inequality

$$
\operatorname{jhMult}(\sigma,\rho)
\le
\operatorname{jhMult}(\sigma,\rho_1)
+
\operatorname{jhMult}(\sigma,\rho_2),
$$

take an occurrence of $\sigma$ in $\rho$ of length $r$, with families $S_i,T_i$. Let $A$ be the set of indices $i$ for which

$$
\operatorname{Step}\bigl(\sigma,\operatorname{subComap}(\iota,S_i),\operatorname{subComap}(\iota,T_i)\bigr)
$$

holds. On $A$, `occurs_of_finset` gives an occurrence of $\sigma$ in $\rho_1$ of length $|A|$. On the complement of $A$, `step_dichotomy` shows that the pushed-forward step

$$
\operatorname{Step}\bigl(\sigma,\operatorname{subMap}(p,S_i),\operatorname{subMap}(p,T_i)\bigr)
$$

holds; then `occurs_of_finset` gives an occurrence of $\sigma$ in $\rho_2$ of length $|A^c|$. Since $r=|A|+|A^c|$, the desired inequality follows by taking suprema.

For the reverse inequality, take occurrences in $\rho_1$ and $\rho_2$ of lengths $a$ and $b$. The previous theorem `occurs_add` gives an occurrence in $\rho$ of length $a+b$, so $a+b\le \operatorname{jhMult}(\sigma,\rho)$. Taking the supremum over all such $a,b$, and using the empty occurrence of length $0$, gives

$$
\operatorname{jhMult}(\sigma,\rho_1)
+
\operatorname{jhMult}(\sigma,\rho_2)
\le
\operatorname{jhMult}(\sigma,\rho).
$$

---

## D15. `GlobalTheory.JHMult.jhMult_sub_add_quot`

Let $\sigma$ be irreducible, let $\rho$ be a representation, and let $S\le \rho$ be a subrepresentation. Then

$$
\operatorname{jhMult}(\sigma,\rho)
=
\operatorname{jhMult}(\sigma,S)
+
\operatorname{jhMult}(\sigma,\rho/S),
$$

where the second summand is written as $\operatorname{jhMult}(\sigma,\operatorname{subQuot}(\top,S))$, i.e. the quotient of $\rho$ by $S$.

The proof applies the exactness theorem `jhMult_exact` to the exact sequence

$$
0\to S\to \rho\to \rho/S\to 0.
$$

The inclusion map $S\to\rho$ is injective and intertwining. The quotient map $\rho\to\rho/S$ is surjective and intertwining. The composition of the inclusion followed by the quotient map is zero. The kernel of the quotient map is exactly $S$, which is the image of the inclusion. Thus all hypotheses of `jhMult_exact` are satisfied.

---

## D16. `GlobalTheory.JHMult.Step.not_le`

Let $\sigma$ be irreducible, let $S,T\le \rho$ be subrepresentations, and suppose

$$
\operatorname{Step}(\sigma,S,T).
$$

Then

$$
\neg (S\le T).
$$

The proof argues by contradiction. If $S\le T$, take a witnessing linear map $f$ for the `Step` condition. For any $w\in W$, surjectivity gives $v\in S$ with $f(v)=w$. Since $S\le T$, we have $v\in T$. The kernel condition then gives $f(v)=0$, so $w=0$. Hence every element of $W$ is zero, so the subrepresentation lattice of $\sigma$ has bottom equal to top. This contradicts the nontriviality part of irreducibility of $\sigma$.

---

## D17. `GlobalTheory.JHMult.jhMult_ne_top`

Let $\sigma$ be irreducible and suppose $\rho$ has finite length, in the sense of `GlobalTheory.SmGL.HasFiniteLength`. Then

$$
\operatorname{jhMult}(\sigma,\rho)\ne \top.
$$

The proof uses the fact that $\rho$, regarded as a module over the monoid algebra, has finite module length $L$. Hence $L\ne\top$. For an occurrence of $\sigma$ in $\rho$ of length $r$, the case $r=0$ is trivial. If $r=n+1$, the subrepresentations $S_i$ form a strictly increasing chain: for $i<j$,

$$
S_i\le T_j\le S_j,
$$

and $S_j\not\le T_j$ by `Step.not_le`, so $S_i<S_j$. Thus the chain has length $n$, and the general bound on lengths of strictly increasing series in a finite-length module gives $n\le L$. Therefore

$$
r=n+1\le L+1.
$$

Taking the supremum over all occurrences shows

$$
\operatorname{jhMult}(\sigma,\rho)\le L+1,
$$

and $L+1\ne\top$, so $\operatorname{jhMult}(\sigma,\rho)\ne\top$.

---

## D18. `GlobalTheory.JHMult.jhMult_ne_zero_iff`

For any representations $\sigma,\rho$,

$$
\operatorname{jhMult}(\sigma,\rho)\ne 0
\iff
\operatorname{IsSubquotient}(\sigma,\rho).
$$

Here `IsSubquotient` is the reference notion: $\sigma$ is a subquotient of $\rho$ if there exists a subrepresentation $S\le \rho$ and a surjective intertwining map $S\to\sigma$.

For the forward direction, suppose $\operatorname{jhMult}(\sigma,\rho)\ne 0$ but $\sigma$ is not a subquotient of $\rho$. Consider any occurrence of $\sigma$ in $\rho$ of positive length $r=n+1$. At index $0$, `step_iff` gives a `Step` witness for $\sigma,S_0,T_0$. The witnessing linear map restricted to $S_0$ is surjective onto the space of $\sigma$ and intertwining, so $S_0$ has $\sigma$ as a quotient. This makes $\sigma$ a subquotient of $\rho$, a contradiction. Hence every occurrence has length $0$, so the supremum defining $\operatorname{jhMult}(\sigma,\rho)$ is $0$, contradicting nonzero multiplicity.

For the reverse direction, assume $\sigma$ is a subquotient of $\rho$. Choose a subrepresentation $S\le\rho$ and a surjective intertwining map $f:S\to\sigma$. Let $\iota:S\to\rho$ be the inclusion. The map $f$ witnesses

$$
\operatorname{Step}(\sigma,\top,\ker f)
$$

on $S$, where $\top$ is the whole representation $S$ and $\ker f$ is the kernel subrepresentation. Since $\iota$ is injective, `step_map` gives

$$
\operatorname{Step}\bigl(\sigma,\operatorname{subMap}(\iota,\top),\operatorname{subMap}(\iota,\ker f)\bigr)
$$

in $\rho$. Applying `step_iff` produces an occurrence of $\sigma$ in $\rho$ of length $1$. Therefore $1\le \operatorname{jhMult}(\sigma,\rho)$, so the multiplicity is nonzero.
