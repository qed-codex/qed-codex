---
module: "src/Development/AbelianVarietyTheory/Proofs/TwistedOperators/JhMultSubAddQuot.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $F$ be a field, let $G$ be a group, and let all representations below be $F$-linear representations of $G$ on $F$-vector spaces. A subrepresentation is a $G$-stable linear subspace, and an intertwining map is a $G$-equivariant linear map. For subrepresentations $S,T$ of a representation $\rho$, write $S/T$ for the quotient of $S$ by $S\cap T$, with the induced action; when $T\subseteq S$, this is the usual quotient $S/T$. Two representations are equivalent if there is an intertwining linear isomorphism between them. A representation is irreducible if it is nonzero and has no subrepresentations other than $0$ and itself.

For representations $\sigma$ and $\rho$, let $\operatorname{Occ}_r(\sigma,\rho)$ mean that there exist subrepresentations $S_0,\ldots,S_{r-1}$ and $T_0,\ldots,T_{r-1}$ of $\rho$ such that $T_i\subseteq S_i$ for all $i$, $S_i\subseteq T_j$ whenever $i<j$, and $S_i/T_i\cong\sigma$ for all $i$. For $r=0$ this condition is vacuous. Define the multiplicity

$$
\mu_\sigma(\rho)
=\sup\{\,r\in\mathbb{N}:\operatorname{Occ}_r(\sigma,\rho)\,\}
$$

in $\mathbb{N}\cup\{\infty\}$. We say that $\sigma$ is a subquotient of $\rho$ if there is a subrepresentation $S\subseteq\rho$ and a surjective intertwining map $S\to\sigma$. A representation $\rho$ has finite length if it has finite length as a module over the monoid algebra $F[G]$; equivalently, it admits a finite composition series of subrepresentations. Its module length is denoted $\ell(\rho)$.

The main results compute $\mu_\sigma(\rho)$ through short exact sequences and subquotients when $\sigma$ is irreducible. The central device is a dichotomy: under an exact sequence, a subquotient isomorphic to an irreducible $\sigma$ must be detected either in the subrepresentation or in the quotient.

<!-- lean: GlobalTheory.JHMult.exists_factor -->
**Lemma 1 (Factorization through the range).** Let $V,V_1,U$ be vector spaces over $F$, and let $L:V\to V_1$ and $M:V\to U$ be linear maps. If $\ker L\subseteq\ker M$, then there is a linear map $K:V_1\to U$ such that

$$
K(L(v))=M(v)
$$

for every $v\in V$.

*Proof.* Since $M$ vanishes on $\ker L$, it descends to a linear map $V/\ker L\to U$. The first isomorphism theorem identifies $V/\ker L$ with the subspace $\operatorname{im}L\subseteq V_1$. Extending this linear map from the subspace $\operatorname{im}L$ to all of $V_1$ gives $K$. The field structure is used here for quotient vector spaces and for linear extension from a subspace. $\square$

<!-- lean: GlobalTheory.JHMult.subMap -->
**Definition 2 (Image of a subrepresentation).** Let $\phi:\rho\to\rho_1$ be an intertwining map and let $S\subseteq\rho$ be a subrepresentation. The image $\phi(S)\subseteq\rho_1$ is the image of $S$ under the underlying linear map. It is a subrepresentation of $\rho_1$: if $v\in S$ and $g\in G$, then $\phi(\rho(g)v)=\rho_1(g)\phi(v)$, so $\phi(S)$ is $G$-stable.

<!-- lean: GlobalTheory.JHMult.subComap -->
**Definition 3 (Preimage of a subrepresentation).** Let $\phi:\rho\to\rho_1$ be an intertwining map and let $S\subseteq\rho_1$ be a subrepresentation. The preimage $\phi^{-1}(S)\subseteq\rho$ is the inverse image of $S$ under the underlying linear map. It is a subrepresentation of $\rho$: if $v\in\phi^{-1}(S)$, then $\phi(\rho(g)v)=\rho_1(g)\phi(v)\in S$.

<!-- lean: GlobalTheory.JHMult.subMap_mono -->
**Lemma 4 (Monotonicity of images).** Let $\phi:\rho\to\rho_1$ be an intertwining map and let $S\subseteq T$ be subrepresentations of $\rho$. Then $\phi(S)\subseteq\phi(T)$.

*Proof.* Immediate from the definition of the image. $\square$

<!-- lean: GlobalTheory.JHMult.subComap_mono -->
**Lemma 5 (Monotonicity of preimages).** Let $\phi:\rho\to\rho_1$ be an intertwining map and let $S\subseteq T$ be subrepresentations of $\rho_1$. Then $\phi^{-1}(S)\subseteq\phi^{-1}(T)$.

*Proof.* Immediate from the definition of the preimage. $\square$

<!-- lean: GlobalTheory.JHMult.Step -->
**Definition 6 (Step).** Let $\sigma$ be a representation on $W$, let $\rho$ be a representation on $V$, and let $S,T\subseteq\rho$ be subrepresentations. We say that $S$ steps to $T$ for $\sigma$, written $\operatorname{Step}_\sigma(S,T)$, if there exists a linear map $f:V\to W$ such that:
1. $f(S)=W$, that is, the restriction of $f$ to $S$ is surjective;
2. $f(\rho(g)v)=\sigma(g)f(v)$ for all $g\in G$ and $v\in S$;
3. for every $v\in S$, one has $f(v)=0$ if and only if $v\in T$.

Equivalently, $f$ identifies $S/(S\cap T)$ with $\sigma$ when $T\subseteq S$.

<!-- lean: GlobalTheory.JHMult.step_iff -->
**Theorem 7 (Step criterion).** For subrepresentations $S,T\subseteq\rho$, the subquotient $S/T$ is equivalent to $\sigma$ if and only if $\operatorname{Step}_\sigma(S,T)$.

*Proof.* If $e:S/(S\cap T)\to\sigma$ is an intertwining linear isomorphism, compose the quotient map $S\to S/(S\cap T)$ with $e$, then extend the resulting linear map from $S$ to a linear map $f:V\to W$. The map $f$ is surjective on $S$, is equivariant on $S$, and has kernel $S\cap T$ on $S$, so it witnesses the step.

Conversely, if $f$ witnesses $\operatorname{Step}_\sigma(S,T)$, restrict $f$ to $S$. This restriction is surjective and equivariant, and its kernel is $S\cap T$ by condition 3. The first isomorphism theorem for vector spaces gives an equivariant linear isomorphism $S/(S\cap T)\cong W$, hence $S/T\cong\sigma$. $\square$

<!-- lean: GlobalTheory.JHMult.occurs_of_finset -->
**Lemma 8 (Occurrences from a finite family).** Let $r$ be a natural number, let $A\subseteq\{0,\ldots,r-1\}$, and let $S_i,T_i$, $i<r$, be subrepresentations of $\rho$ such that $T_i\subseteq S_i$ for all $i$, $S_i\subseteq T_j$ whenever $i<j$, and $\operatorname{Step}_\sigma(S_i,T_i)$ for all $i\in A$. Then $\operatorname{Occ}_{|A|}(\sigma,\rho)$.

*Proof.* Enumerate $A$ in increasing order as $i_0<\cdots<i_{|A|-1}$. The families $S_{i_k}$ and $T_{i_k}$ inherit the required nesting inequalities from the original families, and each quotient $S_{i_k}/T_{i_k}$ is equivalent to $\sigma$ by Theorem 7. Hence they give an occurrence of size $|A|$. $\square$

<!-- lean: GlobalTheory.JHMult.occurs_zero -->
**Lemma 9 (Zero occurrences).** For any representations $\sigma$ and $\rho$, one has $\operatorname{Occ}_0(\sigma,\rho)$.

*Proof.* The empty family of subrepresentations satisfies the defining conditions vacuously. $\square$

<!-- lean: GlobalTheory.JHMult.step_dichotomy -->
**Theorem 10 (Dichotomy of a step under an exact sequence).** Let $\sigma$ be irreducible. Let $\iota:\rho_1\to\rho$ and $\pi:\rho\to\rho_2$ be intertwining maps such that

$$
\ker\pi\subseteq\operatorname{im}\iota.
$$

Let $S,T\subseteq\rho$ be subrepresentations with $T\subseteq S$ and suppose $\operatorname{Step}_\sigma(S,T)$. Then either

$$
\operatorname{Step}_\sigma(\iota^{-1}S,\iota^{-1}T)
$$

or

$$
\operatorname{Step}_\sigma(\pi(S),\pi(T)).
$$

*Proof.* Let $f:V\to W$ witness $\operatorname{Step}_\sigma(S,T)$. Consider

$$
R=f\bigl(\iota(\iota^{-1}S)\bigr)\subseteq W.
$$

This is a subrepresentation of $\sigma$: for $u\in\iota^{-1}S$ and $g\in G$,

$$
f(\iota(\rho_1(g)u))=f(\rho(g)\iota(u))=\sigma(g)f(\iota(u)).
$$

Since $\sigma$ is irreducible, $R=0$ or $R=W$.

If $R=W$, then $f\circ\iota$ is surjective on $\iota^{-1}S$. For $u\in\iota^{-1}S$, the condition $f(\iota(u))=0$ is equivalent to $\iota(u)\in T$, hence to $u\in\iota^{-1}T$. Equivariance follows from the intertwining property of $\iota$ and condition 2 for $f$. Thus $f\circ\iota$ witnesses $\operatorname{Step}_\sigma(\iota^{-1}S,\iota^{-1}T)$.

If $R=0$, then for every $v\in S$ with $\pi(v)=0$, the hypothesis $\ker\pi\subseteq\operatorname{im}\iota$ gives $u$ with $\iota(u)=v$. Since $v\in S$, we have $u\in\iota^{-1}S$, hence $f(v)=f(\iota(u))\in R=0$. Therefore $f$ vanishes on $S\cap\ker\pi$. By Lemma 1 applied to the maps $v\mapsto\pi(v)$ and $v\mapsto f(v)$ on $S$, there is a linear map $K:V_2\to W$ such that $K(\pi(v))=f(v)$ for all $v\in S$. Then $K$ witnesses $\operatorname{Step}_\sigma(\pi(S),\pi(T))$. Surjectivity follows from that of $f$ on $S$; equivariance follows from the intertwining property of $\pi$ and condition 2; the kernel condition uses $T\subseteq S$ to compare $v\in T$ with $\pi(v)\in\pi(T)$. $\square$

<!-- lean: GlobalTheory.JHMult.step_map -->
**Theorem 11 (Pushing a step forward along an injective map).** Let $\iota:\rho_1\to\rho$ be an injective intertwining map. If $\operatorname{Step}_\sigma(S,T)$ for subrepresentations $S,T\subseteq\rho_1$, then

$$
\operatorname{Step}_\sigma(\iota(S),\iota(T)).
$$

*Proof.* Let $f$ witness $\operatorname{Step}_\sigma(S,T)$. Since $\iota$ is injective, $\ker\iota=0\subseteq\ker f$. Lemma 1 gives a linear map $K:V\to W$ with $K(\iota(v))=f(v)$ for all $v\in V_1$. Then $K$ is surjective on $\iota(S)$, is equivariant there because $\iota$ is intertwining, and has kernel $\iota(T)$ on $\iota(S)$ because $\iota$ is injective and $f$ has kernel $T$ on $S$. $\square$

<!-- lean: GlobalTheory.JHMult.step_comap -->
**Theorem 12 (Pulling a step back along a surjective map).** Let $\pi:\rho\to\rho_2$ be a surjective intertwining map. If $\operatorname{Step}_\sigma(S,T)$ for subrepresentations $S,T\subseteq\rho_2$, then

$$
\operatorname{Step}_\sigma(\pi^{-1}S,\pi^{-1}T).
$$

*Proof.* Let $f$ witness $\operatorname{Step}_\sigma(S,T)$. Then $f\circ\pi$ witnesses the step for the preimages. Surjectivity on $\pi^{-1}S$ uses surjectivity of $\pi$ to lift target vectors into $S$. Equivariance uses that $\pi$ is intertwining. Finally, for $v\in\pi^{-1}S$, one has $f(\pi(v))=0$ if and only if $\pi(v)\in T$, which is exactly $v\in\pi^{-1}T$. $\square$

<!-- lean: GlobalTheory.JHMult.occurs_add -->
**Theorem 13 (Additivity of occurrences across a short exact sequence).** Let $\iota:\rho_1\to\rho$ be injective, let $\pi:\rho\to\rho_2$ be surjective, and suppose $\pi(\iota(u))=0$ for all $u\in V_1$. If $\operatorname{Occ}_a(\sigma,\rho_1)$ and $\operatorname{Occ}_b(\sigma,\rho_2)$, then

$$
\operatorname{Occ}_{a+b}(\sigma,\rho).
$$

*Proof.* Take a chain $S_i,T_i$ in $\rho_1$ witnessing $\operatorname{Occ}_a$ and a chain $S'_j,T'_j$ in $\rho_2$ witnessing $\operatorname{Occ}_b$. In $\rho$, put the first $a$ subrepresentations equal to $\iota(S_i),\iota(T_i)$, and the next $b$ subrepresentations equal to $\pi^{-1}(S'_j),\pi^{-1}(T'_j)$. The step conditions hold by Theorems 11 and 12, and monotonicity gives $T\subseteq S$ within each block. For an index $i$ in the first block and $j$ in the second, the inclusion $\iota(S_i)\subseteq\pi^{-1}(T'_j)$ follows from $\pi(\iota(S_i))=0\subseteq T'_j$. The ordering inside each block is inherited from the original occurrences. Thus the combined chain witnesses $\operatorname{Occ}_{a+b}(\sigma,\rho)$. $\square$

<!-- lean: GlobalTheory.JHMult.jhMult_exact -->
**Theorem 14 (Multiplicity is additive in a short exact sequence).** Let $\sigma$ be irreducible. Let $\iota:\rho_1\to\rho$ be injective, let $\pi:\rho\to\rho_2$ be surjective, suppose $\pi\circ\iota=0$, and suppose $\ker\pi=\operatorname{im}\iota$. Then

$$
\mu_\sigma(\rho)=\mu_\sigma(\rho_1)+\mu_\sigma(\rho_2).
$$

*Proof.* For the inequality $\mu_\sigma(\rho)\le \mu_\sigma(\rho_1)+\mu_\sigma(\rho_2)$, take an occurrence of size $r$ in $\rho$, with chain $S_i,T_i$. For each index $i$, Theorem 10, applied to the irreducible $\sigma$ and the exactness hypothesis $\ker\pi\subseteq\operatorname{im}\iota$, says that either the step holds after pulling back along $\iota$ or after pushing forward along $\pi$. Let $A$ be the set of indices of the first kind. Lemma 8 applied to $A$ gives an occurrence of size $|A|$ in $\rho_1$, and Lemma 8 applied to the complement of $A$ gives an occurrence of size $r-|A|$ in $\rho_2$. Hence $r\le \mu_\sigma(\rho_1)+\mu_\sigma(\rho_2)$. Taking the supremum over all $r$ gives the desired inequality.

For the reverse inequality, let $a$ be such that $\operatorname{Occ}_a(\sigma,\rho_1)$ and let $b$ be such that $\operatorname{Occ}_b(\sigma,\rho_2)$. Theorem 13, whose hypotheses are exactly the injectivity of $\iota$, the surjectivity of $\pi$, and $\pi\circ\iota=0$, gives $\operatorname{Occ}_{a+b}(\sigma,\rho)$. Therefore $a+b\le \mu_\sigma(\rho)$. Taking suprema over $a$ and $b$ yields $\mu_\sigma(\rho_1)+\mu_\sigma(\rho_2)\le \mu_\sigma(\rho)$. $\square$

<!-- lean: GlobalTheory.JHMult.jhMult_sub_add_quot -->
**Theorem 15 (Multiplicity of a representation and a quotient).** Let $\sigma$ be irreducible and let $S\subseteq\rho$ be a subrepresentation. Then

$$
\mu_\sigma(\rho)=\mu_\sigma(S)+\mu_\sigma(\rho/S).
$$

*Proof.* Apply Theorem 14 to the short exact sequence

$$
0\longrightarrow S\longrightarrow \rho\longrightarrow \rho/S\longrightarrow 0,
$$

where the first map is the inclusion and the second is the quotient map. The inclusion is injective, the quotient map is surjective, their composite is zero, and the kernel of the quotient map is exactly $S$. Irreducibility of $\sigma$ is precisely the hypothesis needed in Theorem 14. $\square$

<!-- lean: GlobalTheory.JHMult.Step.not_le -->
**Lemma 16 (A step is not an inclusion).** Let $\sigma$ be irreducible. If $\operatorname{Step}_\sigma(S,T)$, then $S\nsubseteq T$.

*Proof.* Suppose $S\subseteq T$. Let $f$ witness the step. For every $v\in S$, the inclusion $S\subseteq T$ gives $v\in T$, so $f(v)=0$ by condition 3. Thus $f$ vanishes on all of $S$, so $f(S)=0$. But condition 1 says $f(S)=W$. Hence $W=0$. Since $\sigma$ is irreducible, it is nonzero, so $W\ne0$, a contradiction. $\square$

<!-- lean: GlobalTheory.JHMult.jhMult_ne_top -->
**Theorem 17 (Finiteness of multiplicity for finite length).** Let $\sigma$ be irreducible and suppose $\rho$ has finite length. Then

$$
\mu_\sigma(\rho)\ne\infty.
$$

*Proof.* Let an occurrence of size $r>0$ be given by $S_i,T_i$. For $i<j$, the defining inequalities give $S_i\subseteq T_j\subseteq S_j$. By Lemma 16 applied to the step at $j$, $S_j\nsubseteq T_j$. Hence $S_i\subsetneq S_j$. Therefore

$$
S_0\subsetneq S_1\subsetneq\cdots\subsetneq S_{r-1}
$$

is a strictly increasing chain of subrepresentations of $\rho$. Since $\rho$ has finite length, the length of such a chain is bounded by $\ell(\rho)$. Thus the possible sizes $r$ of occurrences are bounded. The multiplicity $\mu_\sigma(\rho)$ is the supremum of these sizes, so it is not $\infty$. Irreducibility of $\sigma$ was used in Lemma 16 to force the strictness of the chain; finite length was used to bound its length. $\square$

<!-- lean: GlobalTheory.JHMult.jhMult_ne_zero_iff -->
**Theorem 18 (Nonzero multiplicity equals subquotient occurrence).** For any representations $\sigma$ and $\rho$,

$$
\mu_\sigma(\rho)\ne0
$$

if and only if $\sigma$ is a subquotient of $\rho$.

*Proof.* Suppose first that $\mu_\sigma(\rho)\ne0$. Then the supremum defining $\mu_\sigma(\rho)$ is positive, so there is an occurrence of some size $r>0$. Taking the first index in such an occurrence and applying Theorem 7 gives a step $\operatorname{Step}_\sigma(S_0,T_0)$. The witness $f$ restricts to a surjective equivariant map $S_0\to\sigma$. Hence $\sigma$ is a quotient of the subrepresentation $S_0$ of $\rho$, so it is a subquotient of $\rho$.

Conversely, suppose $\sigma$ is a subquotient of $\rho$. Then there is a subrepresentation $S\subseteq\rho$ and a surjective intertwining map $q:S\to\sigma$. On $S$, the map $q$ witnesses a step from the whole subrepresentation $S$ to its kernel $K=\ker q$, because $q(S)=\sigma$, $q$ is equivariant, and $q(v)=0$ exactly when $v\in K$. The inclusion $S\hookrightarrow\rho$ is injective, so Theorem 11 pushes this step forward to a step in $\rho$. Thus $\operatorname{Occ}_1(\sigma,\rho)$ holds. Hence $\mu_\sigma(\rho)\ge1$, and in particular $\mu_\sigma(\rho)\ne0$. $\square$
