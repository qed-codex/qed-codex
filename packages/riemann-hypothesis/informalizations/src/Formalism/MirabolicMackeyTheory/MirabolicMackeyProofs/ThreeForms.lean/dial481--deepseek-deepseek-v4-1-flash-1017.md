---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/ThreeForms.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We develop a quantitative theory of relative lengths of lattices over rings of integers and prove three equivalent formulations of an index bound, together with a ramification formula for lengths under extension of discrete valuation rings. The central objects are the relative length $\operatorname{qlen}$ of two submodules, the localized index $\operatorname{lidx}$ and its place version $\operatorname{lix}_w$, the scaling operation $\operatorname{sc}(a,-)$ by a nonzero element of a number field, and the local ring $\mathcal O_w$ at a height-one place $w$. The main results are the additive three-forms identity, the implication from the index-scale inclusion property to the three-forms equivalence (and hence the unconditional three-forms equivalence), and the ramified base-change length formula.

## Relative lengths of submodules

Let $R$ be a commutative ring and $V$ an $R$-module. Write $\mathbb N_\infty=\mathbb N\cup\{\infty\}$. For $m\in\mathbb N_\infty$, write $m^{\mathrm{nat}}\in\mathbb N$ for its finite part, defined by $n^{\mathrm{nat}}=n$ for $n\in\mathbb N$ and $\infty^{\mathrm{nat}}=0$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen -->
**Definition 1 (Relative length of two submodules).** For submodules $P,Q\subseteq V$, define
$$ \operatorname{qlen}_R(P,Q)=\operatorname{length}_R\bigl(P/(P\cap Q)\bigr)\in\mathbb N_\infty, $$
where the quotient is the quotient of $P$ by the submodule $P\cap Q$ of $P$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_congr -->
**Lemma 2 (Relative length depends only on the intersection).** Let $P,Q,Q'\subseteq V$ be submodules. If for every $x\in P$ one has $x\in Q$ if and only if $x\in Q'$, then
$$ \operatorname{qlen}_R(P,Q)=\operatorname{qlen}_R(P,Q'). $$
Indeed, the hypothesis says exactly that $P\cap Q=P\cap Q'$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_inf_self -->
**Lemma 3 (Replacing the second submodule by its intersection with the first).** For submodules $P,Q\subseteq V$,
$$ \operatorname{qlen}_R(P,P\cap Q)=\operatorname{qlen}_R(P,Q). $$
This follows from Lemma 2 because $P\cap(P\cap Q)=P\cap Q$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_eq_zero -->
**Lemma 4 (Relative length vanishes when the first submodule is contained in the second).** If $P\subseteq Q$, then $\operatorname{qlen}_R(P,Q)=0$. In that case $P\cap Q=P$, so the quotient is zero.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_mono_left -->
**Lemma 5 (Monotonicity in the first submodule).** If $P'\subseteq P$ are submodules of $V$, then for every submodule $Q\subseteq V$,
$$ \operatorname{qlen}_R(P',Q)\le \operatorname{qlen}_R(P,Q). $$
The inclusion $P'\hookrightarrow P$ induces an injective map $P'/(P'\cap Q)\to P/(P\cap Q)$, and module length is monotone under injective maps.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_le_of_sup -->
**Lemma 6 (A covering condition reverses the relative-length inequality).** Let $P'\subseteq P$ and let $Q\subseteq V$ be submodules. If
$$ P\subseteq P'+(P\cap Q), $$
then
$$ \operatorname{qlen}_R(P,Q)\le \operatorname{qlen}_R(P',Q). $$
The covering hypothesis makes the natural map $P'/(P'\cap Q)\to P/(P\cap Q)$ surjective, and length is monotone under surjective maps.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_anti_right -->
**Lemma 7 (Antitonicity in the second submodule).** If $Q\subseteq Q'$ are submodules of $V$, then for every submodule $P\subseteq V$,
$$ \operatorname{qlen}_R(P,Q')\le \operatorname{qlen}_R(P,Q). $$
The natural quotient map $P/(P\cap Q)\to P/(P\cap Q')$ is surjective.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_add -->
**Lemma 8 (Additivity of relative length in a chain).** If $N\subseteq M\subseteq P$ are submodules of $V$, then
$$ \operatorname{qlen}_R(P,N)=\operatorname{qlen}_R(M,N)+\operatorname{qlen}_R(P,M). $$
This is the usual additivity of length for the short exact sequence
$$ 0\to M/N\to P/N\to P/M\to 0. $$

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_map -->
**Lemma 9 (Invariance under linear automorphisms).** Let $f:V\to V$ be an $R$-linear automorphism. For all submodules $P,Q\subseteq V$,
$$ \operatorname{qlen}_R(f(P),f(Q))=\operatorname{qlen}_R(P,Q). $$
Applying $f$ induces an isomorphism $P/(P\cap Q)\cong f(P)/(f(P)\cap f(Q))$.

For a prime ideal $\mathfrak p$ of $R$, let $\mathfrak p^{c}$ be its complement and write
$$ \operatorname{loc}_{\mathfrak p}(L)=\{x\in V:\ \exists s\in \mathfrak p^{c},\ s x\in L\} $$
for a submodule $L\subseteq V$. This is the localization of $L$ at $\mathfrak p$. For submodules $A,B\subseteq V$, set
$$ \operatorname{locLen}_{\mathfrak p}(A,B)=
\bigl(\operatorname{length}_R(\operatorname{loc}_{\mathfrak p}(A)/(\operatorname{loc}_{\mathfrak p}(A)\cap \operatorname{loc}_{\mathfrak p}(B)))\bigr)^{\mathrm{nat}},
$$
and define
$$ \operatorname{lidx}_{\mathfrak p}(A,B)=\operatorname{locLen}_{\mathfrak p}(A,A\cap B)-\operatorname{locLen}_{\mathfrak p}(B,A\cap B)\in\mathbb Z. $$

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.lidx_of_le -->
**Lemma 10 (Localized index as a relative length).** Let $\mathfrak p$ be a prime ideal of $R$ and let $X,Y\subseteq V$ be submodules with $Y\subseteq X$. Then
$$ \operatorname{lidx}_{\mathfrak p}(X,Y)=\bigl(\operatorname{qlen}_R(\operatorname{loc}_{\mathfrak p}(X),\operatorname{loc}_{\mathfrak p}(Y))\bigr)^{\mathrm{nat}}, $$
viewed as an integer. Since $Y\subseteq X$, the second term in the definition of $\operatorname{lidx}$ vanishes.

## Scaling by elements of a number field

Let $K$ be a number field carrying a star-ring structure, let $\mathcal O_K$ be its ring of integers, and let $Z$ be an additive abelian group which is a $K$-vector space, an $\mathcal O_K$-module, and satisfies the scalar tower condition $\mathcal O_K\subseteq K\subseteq \operatorname{End}(Z)$. For a submodule $X\subseteq Z$ over $\mathcal O_K$ and $a\in K$, write $\operatorname{sc}(a,X)$ for the image of $X$ under the $\mathcal O_K$-linear map $z\mapsto a z$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.scE -->
**Definition 11 (Scaling automorphism).** For $a\in K$ with $a\neq 0$, multiplication by $a$ is a $K$-linear automorphism of $Z$, hence an $\mathcal O_K$-linear automorphism after restriction of scalars. Denote this automorphism by $S_a:Z\to Z$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.sc_eq_map -->
**Lemma 12 (Scaling is the image of the scaling automorphism).** For $a\neq 0$ and every $\mathcal O_K$-submodule $X\subseteq Z$,
$$ \operatorname{sc}(a,X)=S_a(X). $$
This is immediate from the definition of $\operatorname{sc}$ as the image under multiplication by $a$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.mem_sc_inv -->
**Lemma 13 (Membership in an inverse scaling).** For $a\neq 0$, every submodule $X\subseteq Z$, and every $x\in Z$,
$$ x\in \operatorname{sc}(a^{-1},X)\quad\Longleftrightarrow\quad a x\in X. $$
The hypothesis $a\neq 0$ is used to invert $a$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.sc_sc_inv -->
**Lemma 14 (Scaling by a nonzero element and its inverse).** For $a\neq 0$ and every submodule $X\subseteq Z$,
$$ \operatorname{sc}(a,\operatorname{sc}(a^{-1},X))=X. $$
Again $a\neq 0$ is used.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.localization_sc -->
**Lemma 15 (Localization commutes with scaling).** Let $\mathfrak p$ be a prime ideal of $\mathcal O_K$, let $a\neq 0$, and let $X\subseteq Z$ be an $\mathcal O_K$-submodule. Then
$$ \operatorname{loc}_{\mathfrak p}(\operatorname{sc}(a,X))
=\operatorname{sc}(a,\operatorname{loc}_{\mathfrak p}(X)). $$
Both sides are described by the same condition: after multiplying by some $s\notin\mathfrak p$, the element lies in the image of $X$ under multiplication by $a$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.localization_inf -->
**Lemma 16 (Localization preserves intersections).** Let $\mathfrak p$ be a prime ideal of $\mathcal O_K$ and let $X,Y\subseteq Z$ be submodules. Then
$$ \operatorname{loc}_{\mathfrak p}(X\cap Y)
=\operatorname{loc}_{\mathfrak p}(X)\cap \operatorname{loc}_{\mathfrak p}(Y). $$
The inclusion from left to right is immediate. For the reverse inclusion, if $s x\in X$ and $t x\in Y$ with $s,t\notin\mathfrak p$, then $s t x\in X\cap Y$ and $s t\notin\mathfrak p$ because $\mathfrak p$ is prime.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.algebraMap_ne_zero_of_notMem -->
**Lemma 17 (Nonmembership in an ideal implies nonzero image).** Let $\mathfrak p$ be an ideal of $\mathcal O_K$ and let $s\in\mathcal O_K$ with $s\notin\mathfrak p$. Then the image of $s$ in $K$ is nonzero. If the image were zero, injectivity of $\mathcal O_K\hookrightarrow K$ would give $s=0$, but $0\in\mathfrak p$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.localization_sup_eq_localization_dnN -->
**Lemma 18 (Localization preserves sums).** Let $\mathfrak p$ be a prime ideal of $\mathcal O_K$ and let $X,Y\subseteq Z$ be submodules. Then
$$ \operatorname{loc}_{\mathfrak p}(X+Y)
=\operatorname{loc}_{\mathfrak p}(X)+\operatorname{loc}_{\mathfrak p}(Y). $$
The inclusion from right to left is clear. For the other inclusion, if $s x=u+v$ with $s\notin\mathfrak p$, $u\in X$, $v\in Y$, then $x=s^{-1}u+s^{-1}v$. Multiplying $s^{-1}u$ by $s$ gives $u\in X$, and $s\notin\mathfrak p$, so $s^{-1}u\in\operatorname{loc}_{\mathfrak p}(X)$; similarly $s^{-1}v\in\operatorname{loc}_{\mathfrak p}(Y)$.

For a $K$-subspace $W\subseteq Z$ and an $\mathcal O_K$-submodule $X\subseteq Z$, write $\operatorname{cut}(W,X)=X\cap W$, where $W$ is regarded as an $\mathcal O_K$-submodule by restriction of scalars.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.cut_mono -->
**Lemma 19 (Cutting is monotone).** If $X\subseteq Y$ are $\mathcal O_K$-submodules of $Z$, then for every $K$-subspace $W\subseteq Z$,
$$ \operatorname{cut}(W,X)\subseteq \operatorname{cut}(W,Y). $$
This is immediate from $X\cap W\subseteq Y\cap W$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.localization_cut -->
**Lemma 20 (Localization commutes with cutting).** Let $\mathfrak p$ be a prime ideal of $\mathcal O_K$, let $W\subseteq Z$ be a $K$-subspace, and let $X\subseteq Z$ be an $\mathcal O_K$-submodule. Then
$$ \operatorname{loc}_{\mathfrak p}(\operatorname{cut}(W,X))
=\operatorname{cut}(W,\operatorname{loc}_{\mathfrak p}(X)). $$
Indeed, $\operatorname{loc}_{\mathfrak p}(W)=W$ because $W$ is a $K$-vector subspace, and localization preserves intersections by Lemma 16.

## Splitting lemmas

Let $O$ be a commutative domain which is a principal ideal domain and a valuation ring, let $K$ be its fraction field, and let $Z$ be a $K$-vector space and $O$-module satisfying the scalar tower condition.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.split_of_snf -->
**Theorem 21 (Splitting from Smith normal form).** Let $N,NB\subseteq Z$ be $O$-submodules, let $a\in O$ with $a\neq 0$, and suppose a Smith normal form datum is given for the submodule $N\cap NB$ inside $N$. Then there exists a $K$-subspace $W\subseteq Z$ such that:

1. every $x\in N$ can be written as $x=y+t$ with $y\in N\cap W$, $t\in N$, and $a t\in NB$;
2. whenever $x\in W$, $a x\in N$, and $a x\in NB$, one has $x\in N$.

The proof chooses a Smith basis of $N$ adapted to $N\cap NB$ with diagonal entries $a_i$. The subspace $W$ is spanned over $K$ by those basis vectors whose diagonal entry does not divide $a$. Coordinates in the remaining directions are sent into $NB$ after multiplication by $a$. The hypothesis $a\neq 0$ is used to cancel $a$ in the fraction field. The second assertion follows from linear independence over $K$ and the divisibility condition.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.split_core -->
**Theorem 22 (Splitting for finitely generated submodules).** Let $N,NB\subseteq Z$ be $O$-submodules with $N$ finitely generated and $NB\subseteq N$. Let $a\in O$ with $a\neq 0$. Then there exists a $K$-subspace $W\subseteq Z$ such that:

1. every $x\in N$ can be written as $x=y+t$ with $y\in N\cap W$, $t\in N$, and $a t\in NB$;
2. whenever $x\in W$ and $a x\in NB$, one has $x\in N$.

Since $N$ is finitely generated over the principal ideal domain $O$, it is free of finite rank, and Smith normal form applies to $N\cap NB$. The condition $NB\subseteq N$ converts the second conclusion of Theorem 21 into the stated form.

## The local ring at a height-one place

Let $K$ be a number field with a star-ring structure, let $\mathcal O_K$ be its ring of integers, and let $Z$ be a $K$-vector space and $\mathcal O_K$-module satisfying the scalar tower condition. A height-one place $w$ corresponds to a nonzero prime ideal $\mathfrak p_w$ of $\mathcal O_K$. For $a\in K$, let $v_w(a)$ be the integer exponent of $\mathfrak p_w$ in the principal fractional ideal generated by $a$ (with $v_w(0)=0$).

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.OO -->
**Definition 23 (Local ring at a height-one place).** For a height-one place $w$, let
$$ \mathcal O_w=\mathcal O_K[\mathfrak p_w^{c}{}^{-1}]\subseteq K $$
be the localization of $\mathcal O_K$ at the complement of $\mathfrak p_w$, regarded as a subalgebra of $K$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.mem_OO -->
**Lemma 24 (Elements of the local ring).** For $x\in K$, one has $x\in\mathcal O_w$ if and only if there exist $a,s\in\mathcal O_K$ with $s\notin\mathfrak p_w$ and
$$ x=\frac{a}{s} $$
inside $K$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.isDVR_OO -->
**Theorem 25 (The local ring is a discrete valuation ring).** For every height-one place $w$, the ring $\mathcal O_w$ is a discrete valuation ring. This is the standard fact that localizing a Dedekind domain at a nonzero prime ideal gives a discrete valuation ring; the nonzero prime condition is part of the height-one spectrum.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.mem_localization_iff_mem_span -->
**Lemma 26 (Localization as a span over the local ring).** Let $w$ be a height-one place, let $M\subseteq Z$ be an $\mathcal O_K$-submodule, and let $x\in Z$. Then
$$ x\in\operatorname{loc}_{\mathfrak p_w}(M)
\quad\Longleftrightarrow\quad
x\in\operatorname{span}_{\mathcal O_w}(M). $$
If $x=s^{-1}m$ with $s\notin\mathfrak p_w$, then $s^{-1}\in\mathcal O_w$. Conversely, any element of the $\mathcal O_w$-span can be written with a common denominator $s\notin\mathfrak p_w$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.mem_OO_of_vw_nonneg -->
**Lemma 27 (Nonnegative valuation implies integrality).** Let $w$ be a height-one place and let $a\in K$ with $a\neq 0$. If $v_w(a)\ge 0$, then $a\in\mathcal O_w$. Since $\mathcal O_w$ is a discrete valuation ring, either $a$ or $a^{-1}$ lies in $\mathcal O_w$. If $a\in\mathcal O_w$, there is nothing to prove. Otherwise $a^{-1}\in\mathcal O_w$. Write $a^{-1}=r/s$ with $r,s\in\mathcal O_K$ and $s\notin\mathfrak p_w$. If $r\notin\mathfrak p_w$, then $a=s/r\in\mathcal O_w$, a contradiction. Hence $r\in\mathfrak p_w$. Since $s\notin\mathfrak p_w$, we have $v_w(s)=0$, and since $r\in\mathfrak p_w$ and $r\neq0$, we have $v_w(r)>0$. Therefore $v_w(a^{-1})=v_w(r)>0$, so $v_w(a)=-v_w(a^{-1})<0$, contradicting $v_w(a)\ge0$. Thus $a\in\mathcal O_w$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.exists_split -->
**Theorem 28 (Splitting a localized lattice).** Let $w$ be a height-one place, let $A,B\subseteq Z$ be $\mathcal O_K$-submodules with $A$ finitely generated and $B\subseteq A$. Let $a\in K$ with $a\neq 0$ and $a\in\mathcal O_w$. Then there exists a $K$-subspace $W\subseteq Z$ such that
$$ \operatorname{loc}_{\mathfrak p_w}(A)
\subseteq
\operatorname{cut}(W,\operatorname{loc}_{\mathfrak p_w}(A))
+
\bigl(\operatorname{loc}_{\mathfrak p_w}(A)
\cap
\operatorname{sc}(a^{-1},\operatorname{loc}_{\mathfrak p_w}(B))\bigr),
$$
and
$$ \operatorname{cut}\bigl(W,\operatorname{sc}(a^{-1},\operatorname{loc}_{\mathfrak p_w}(B))\bigr)
\subseteq
\operatorname{loc}_{\mathfrak p_w}(A). $$
The proof applies Theorem 22 over the discrete valuation ring $\mathcal O_w$ to the finitely generated module $\operatorname{span}_{\mathcal O_w}(A)$ and the submodule $\operatorname{span}_{\mathcal O_w}(B)$, using Lemma 26 to identify these spans with localizations.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.le_sc_inv -->
**Lemma 29 (Scaling by an integral element expands a localized lattice).** Let $w$ be a height-one place, let $L\subseteq Z$ be an $\mathcal O_K$-submodule, and let $a\in K$ with $a\neq 0$ and $a\in\mathcal O_w$. Then
$$ \operatorname{loc}_{\mathfrak p_w}(L)
\subseteq
\operatorname{sc}(a^{-1},\operatorname{loc}_{\mathfrak p_w}(L)). $$
Indeed, if $x\in\operatorname{loc}_{\mathfrak p_w}(L)$, then $a x\in\operatorname{loc}_{\mathfrak p_w}(L)$ because $\mathcal O_w$ acts on the localized lattice; Lemma 13 then gives the claim.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.sc_inv_cut -->
**Lemma 30 (Inverse scaling commutes with cutting).** Let $W\subseteq Z$ be a $K$-subspace, let $X\subseteq Z$ be an $\mathcal O_K$-submodule, and let $a\in K$ with $a\neq 0$. Then
$$ \operatorname{sc}(a^{-1},\operatorname{cut}(W,X))
=
\operatorname{cut}(W,\operatorname{sc}(a^{-1},X)). $$
Both sides consist of those $x\in W$ for which $a x\in X$. The hypothesis $a\neq 0$ is used to pass between $x$ and $a x$.

For a $K$-subspace $W\subseteq Z$ and an $\mathcal O_K$-submodule $B\subseteq Z$, say that $B$ is a lattice in $W$ if $B$ is finitely generated over $\mathcal O_K$ and the $K$-linear span of $B$ is $W$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.isLatIn_cut -->
**Theorem 31 (Cutting a full lattice gives a lattice).** Let $W\subseteq Z$ be a $K$-subspace and let $B\subseteq Z$ be a lattice in the whole space $Z$. Then $\operatorname{cut}(W,B)=B\cap W$ is a lattice in $W$. It is finitely generated because it is a submodule of the finitely generated Noetherian module $B$. To see that it spans $W$, take $x\in W$. Since $B$ spans $Z$ over $K$, after clearing denominators in a finite $K$-linear expression for $x$ there is a nonzero $d\in\mathcal O_K$ with $d x\in B$. Also $d x\in W$, so $d x\in B\cap W$, and hence $x$ lies in the $K$-span of $B\cap W$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_ne_top -->
**Lemma 32 (Relative length is finite under a spanning hypothesis).** Let $\mathfrak p$ be a prime ideal of $\mathcal O_K$, let $X,Y\subseteq Z$ be $\mathcal O_K$-submodules, and assume that $X$ is finitely generated and that the $K$-linear span of $Y$ is all of $Z$. Then
$$ \operatorname{qlen}_{\mathcal O_K}
\bigl(\operatorname{loc}_{\mathfrak p}(X),\operatorname{loc}_{\mathfrak p}(Y)\bigr)
\neq \infty. $$
The finite generation of $X$ and the spanning hypothesis on $Y$ give a nonzero divisor $d\in\mathcal O_K$ with $d X\subseteq Y$; after localization the quotient is a quotient of a finite-length module $(\mathcal O_K/(d))^n$ over the Dedekind domain.

For a height-one place $w$, write
$$ \operatorname{lix}_w(A,B)=\operatorname{lidx}_{\mathfrak p_w}(A,B). $$
For a $K$-subspace $W\subseteq Z$, write $\dim_K W$ for its dimension over $K$. The *index-scale inclusion property* asserts the following: for every finite-dimensional $K$-vector space $Z$, every height-one place $w$, every $K$-subspace $W\subseteq Z$, every pair of $\mathcal O_K$-lattices $A,B$ in $W$, and every nonzero $a\in K$, the module $\operatorname{sc}(a,B)$ is again a lattice in $W$ and
$$ \operatorname{lix}_w(A,\operatorname{sc}(a,B))
=
\operatorname{lix}_w(A,B)
+
\dim_K(W)\,v_w(a). $$

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_scale -->
**Theorem 33 (Relative length under scaling by a prescribed valuation).** Assume the index-scale inclusion property. Let $Z$ be finite-dimensional over $K$, let $w$ be a height-one place, let $W\subseteq Z$ be a $K$-subspace, let $L\subseteq Z$ be an $\mathcal O_K$-lattice in $W$, let $a\in K$ with $a\neq 0$, and let $E\in\mathbb N$ with $v_w(a)=E$. Then
$$ \operatorname{qlen}_{\mathcal O_K}
\bigl(\operatorname{sc}(a^{-1},\operatorname{loc}_{\mathfrak p_w}(L)),
\operatorname{loc}_{\mathfrak p_w}(L)\bigr)
=
E\dim_K(W)
$$
in $\mathbb N_\infty$. Since $v_w(a)=E\ge 0$, Lemma 27 gives $a\in\mathcal O_w$, and Lemma 29 gives $\operatorname{loc}_{\mathfrak p_w}(L)\subseteq \operatorname{sc}(a^{-1},\operatorname{loc}_{\mathfrak p_w}(L))$. Writing $a=r/s$ with nonzero $r,s\in\mathcal O_K$ gives $r\cdot\operatorname{sc}(a^{-1},L)\subseteq L$; since $\operatorname{sc}(a^{-1},L)$ is finitely generated, the relative length $\operatorname{qlen}_{\mathcal O_K}(\operatorname{sc}(a^{-1},\operatorname{loc}_{\mathfrak p_w}(L)),\operatorname{loc}_{\mathfrak p_w}(L))$ is finite. Its finite part equals $-\operatorname{lix}_w(L,\operatorname{sc}(a^{-1},L)) = -(\operatorname{lix}_w(L,\operatorname{sc}(a^{-1},L)) - \operatorname{lix}_w(L,L))$ (since $\operatorname{lix}_w(L,L)=0$). Applying the index-scale inclusion property to $L,L$ and $a^{-1}$ and using $v_w(a^{-1})=-E$ gives the finite part $E\dim_K(W)$, and finiteness lifts this equality to $\mathbb N_\infty$.

## Local ramification lemmas

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.isLocalHom_of_map_eq_pow -->
**Lemma 34 (A ramification condition makes the algebra map local).** Let $O$ and $O'$ be commutative local rings, let $O'$ be an $O$-algebra, and let $e\ge 1$. If the ideal generated by the image of the maximal ideal of $O$ in $O'$ equals the $e$-th power of the maximal ideal of $O'$, then the algebra map $O\to O'$ is local: it sends the maximal ideal of $O$ into the maximal ideal of $O'$. Indeed, if $a$ lies in the maximal ideal of $O$, then its image lies in $\mathfrak m_{O'}^e\subseteq\mathfrak m_{O'}$ because $e\neq 0$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.exists_pow_smul_eq_zero -->
**Lemma 35 (A power of a uniformizer annihilates a finite-length module).** Let $O$ be a commutative local ring, let $\varpi\in O$ lie in the maximal ideal, and let $M$ be an $O$-module of finite length. Then there exists $n\in\mathbb N$ such that $\varpi^n x=0$ for every $x\in M$. The proof proceeds by induction on the finite length, using that each simple quotient is killed by the maximal ideal.

## The three forms

<!-- lean: Formalism.EigenvalueLevelCeiling.three_forms_sum -->
**Theorem 36 (Additive form of the three forms).** For every finite-dimensional $K$-vector space $Z$, every height-one place $w$, every pair of $\mathcal O_K$-lattices $A,B$ in $Z$ with $B\subseteq A$, and every nonzero $a\in K$ with $v_w(a)\ge 0$, one has
$$ \operatorname{lix}_w\bigl(\operatorname{sc}(a,A)+B,\ B\bigr)
=
\operatorname{lix}_w\bigl(A,\ A\cap \operatorname{sc}(a^{-1},B)\bigr). $$
After applying Lemma 10 to both sides and localizing at $\mathfrak p_w$, the identity reduces to relative-length identities. Using Lemma 18 for sums, Lemma 16 for intersections, Lemma 15 for scaling, and Lemma 14 for inverse scaling, the left side becomes
$$ \operatorname{qlen}_{\mathcal O_K}\bigl(\operatorname{sc}(a,A')+B',B'\bigr), $$
where $A'=\operatorname{loc}_{\mathfrak p_w}(A)$ and $B'=\operatorname{loc}_{\mathfrak p_w}(B)$. Lemma 6 and Lemma 5 show that this equals $\operatorname{qlen}(\operatorname{sc}(a,A'),B')$. Lemma 9 with the automorphism $S_a$ and Lemma 14 identify this with $\operatorname{qlen}(A',\operatorname{sc}(a^{-1},B'))$, which is the right side by Lemma 3. The hypothesis $a\neq 0$ is used in the inverse scaling identities.

The *three-forms equivalence* asserts that for every finite-dimensional $K$-vector space $Z$, every height-one place $w$, every pair of $\mathcal O_K$-lattices $A,B$ in $Z$ with $B\subseteq A$, every $a\in K$, $E\in\mathbb N$, and $r\in\mathbb R$ with $a\neq 0$ and $v_w(a)=E$, the following two statements are equivalent:

1. for every $K$-subspace $W\subseteq Z$,
$$ \operatorname{lix}_w(\operatorname{cut}(W,A),\operatorname{cut}(W,B))
\le E\dim_K(W)+r; $$
2. one has
$$ \operatorname{lix}_w\bigl(A,A\cap \operatorname{sc}(a^{-1},B)\bigr)\le r. $$
All $\operatorname{lix}$ values are integers, regarded as real numbers in these inequalities.

<!-- lean: Formalism.EigenvalueLevelCeiling.threeForms_of -->
**Theorem 37 (Index-scale inclusion implies the three forms).** Assume the index-scale inclusion property. Then the three-forms equivalence holds. For fixed data, put \(A'=\operatorname{loc}_{\mathfrak p_w}(A)\), \(B'=\operatorname{loc}_{\mathfrak p_w}(B)\), and \(C'=\operatorname{sc}(a^{-1},B')\). By Lemma 10 and Lemma 20,
\[
\operatorname{lix}_w(\operatorname{cut}(W,A),\operatorname{cut}(W,B))
= \bigl(\operatorname{qlen}(\operatorname{cut}(W,A'),\operatorname{cut}(W,B'))\bigr)^{\mathrm{nat}},
\]
and by Lemma 10, Lemma 16, Lemma 15, and Lemma 3,
\[
\operatorname{lix}_w(A,A\cap \operatorname{sc}(a^{-1},B))
= \bigl(\operatorname{qlen}(A',C')\bigr)^{\mathrm{nat}}.
\]
Since \(v_w(a)=E\ge0\), Lemma 27 gives \(a\in\mathcal O_w\), and Lemma 29 gives \(B'\subseteq C'\). Applying Theorem 33 to the lattice \(\operatorname{cut}(W,B)\) in \(W\), which is a lattice by Theorem 31, and using Lemma 20 and Lemma 30 gives
\[
\operatorname{qlen}(\operatorname{cut}(W,C'),\operatorname{cut}(W,B'))=E\dim_K(W).
\]
Now assume the first condition. By Theorem 28 choose \(W\) with
\[
A'\subseteq \operatorname{cut}(W,A')+(A'\cap C'),\qquad
\operatorname{cut}(W,C')\subseteq A'.
\]
Then \(\operatorname{cut}(W,B')\subseteq \operatorname{cut}(W,C')\subseteq \operatorname{cut}(W,A')\), so Lemma 8 gives
\[
\operatorname{qlen}(\operatorname{cut}(W,A'),\operatorname{cut}(W,B'))
= \operatorname{qlen}(\operatorname{cut}(W,C'),\operatorname{cut}(W,B'))
+ \operatorname{qlen}(\operatorname{cut}(W,A'),\operatorname{cut}(W,C')).
\]
The first summand is \(E\dim_K(W)\). The covering hypothesis, Lemma 6, and Lemma 2 give
\[
\operatorname{qlen}(A',C')\le \operatorname{qlen}(\operatorname{cut}(W,A'),\operatorname{cut}(W,C')).
\]
Hence \(E\dim_K(W)+\operatorname{qlen}(A',C')\le \operatorname{qlen}(\operatorname{cut}(W,A'),\operatorname{cut}(W,B'))\), and the first condition bounds the right side by \(E\dim_K(W)+r\). Thus \(\operatorname{qlen}(A',C')\le r\), which is the second condition.

Conversely assume the second condition. For arbitrary \(W\), \(B'\subseteq A'\cap C'\) because \(B'\subseteq A'\) and \(B'\subseteq C'\). Lemma 8 gives
\[
\operatorname{qlen}(\operatorname{cut}(W,A'),\operatorname{cut}(W,B'))
= \operatorname{qlen}(\operatorname{cut}(W,A'\cap C'),\operatorname{cut}(W,B'))
+ \operatorname{qlen}(\operatorname{cut}(W,A'),\operatorname{cut}(W,A'\cap C')).
\]
The first summand is at most \(\operatorname{qlen}(\operatorname{cut}(W,C'),\operatorname{cut}(W,B'))=E\dim_K(W)\) by Lemma 5. The second summand is at most \(\operatorname{qlen}(A',C')\) by Lemma 5 and Lemma 2. Therefore the second condition gives
\[
\operatorname{qlen}(\operatorname{cut}(W,A'),\operatorname{cut}(W,B'))
\le E\dim_K(W)+r,
\]
which is the first condition. This proves the equivalence. The finite-generation and spanning hypotheses ensure the relative lengths used above are finite, by Lemma 32 and Theorem 31.

<!-- lean: Formalism.EigenvalueLevelCeiling.three_forms -->
**Theorem 38 (Three forms of the eigenvalue level ceiling).** The three-forms equivalence holds unconditionally. This follows from Theorem 37 together with the index-scale inclusion property for lattices over number fields.

<!-- lean: Formalism.EigenvalueLevelCeiling.length_ramified -->
**Theorem 39 (Length change under ramified base change).** Let $O$ and $O'$ be discrete valuation rings, with $O'$ a flat $O$-algebra, and let $e\in\mathbb N$. Suppose the ideal generated by the image of the maximal ideal of $O$ in $O'$ equals the $e$-th power of the maximal ideal of $O'$. Then for every $O$-module $M$ of finite length,
$$ \operatorname{length}_{O'}(O'\otimes_O M)
=
e\,\operatorname{length}_O(M). $$
If $e\neq 0$, Lemma 34 shows that the algebra map is local. The standard length formula for a local homomorphism of discrete valuation rings with ramification index $e$ then gives the stated identity. If $e=0$, the hypothesis says that the image of the maximal ideal generates the unit ideal of $O'$, so the algebra map sends a uniformizer to a unit. Lemma 35 gives a power of that uniformizer annihilating the finite-length module $M$, and hence the tensor product $O'\otimes_O M$ is zero; both sides of the formula are then zero.
