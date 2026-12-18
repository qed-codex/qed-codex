---
module: "src/ReciprocityTheory/GaloisValuations/GlobalB.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module studies the action of the absolute Galois group of a number field on valuation subrings of an algebraic closure, and on the integral closure of the ring of integers. The two main results are: any two valuation subrings inducing the same prime ideal on the ring of integers are conjugate under the Galois action, and every valuation over a given prime admits a Frobenius lift fixing it and inducing the Frobenius on the residue field. The central idea is to compare valuations through their behavior on elements integral over $\mathbb Z$, and to package the prime below a valuation as a prime ideal in the integral closure of the ring of integers. The profinite Galois action on this integral closure then allows profinite conjugation and residue-field arguments to be applied.

Throughout, $F$ is a number field with ring of integers $\mathcal O_F$, and $\Omega$ is an algebraic closure of $F$ when required. A valuation subring $A$ of a field is a subring such that every nonzero element or its inverse lies in $A$; we write $v_A$ for its valuation, normalized so that $x\in A$ exactly when $v_A(x)\le 1$. Its maximal ideal is $\mathfrak m_A=\{z\in A:v_A(z)<1\}$. For a valuation subring $A$, we write $\gamma\cdot A=\{\gamma a:a\in A\}$ for the pointwise action of a Galois automorphism $\gamma$.

<!-- lean: ReciprocityTheory.Gal.isIntegral_int_of_isIntegral -->
**Lemma 1 (Integrality over the ring of integers implies integrality over the integers).** Let $F$ be a number field with ring of integers $\mathcal O_F$, let $\Omega$ be a field with an $F$-algebra structure, and let $b\in\Omega$. If $b$ is integral over $\mathcal O_F$, then $b$ is integral over $\mathbb Z$.

Proof. The ring of integers $\mathcal O_F$ is integral over $\mathbb Z$. Since $b$ is integral over $\mathcal O_F$, transitivity of integrality implies that $b$ is integral over $\mathbb Z$.

<!-- lean: ReciprocityTheory.Gal.mem_of_isIntegral_int -->
**Lemma 2 (Integral elements over the integers lie in every valuation subring).** Let $\Omega$ be a field, let $A$ be a valuation subring of $\Omega$, and let $b\in\Omega$. If $b$ is integral over $\mathbb Z$, then $b\in A$.

Proof. An element integral over $\mathbb Z$ is integral over $A$. A valuation subring is integrally closed in its fraction field $\Omega$, so every element of $\Omega$ integral over $A$ belongs to $A$.

<!-- lean: ReciprocityTheory.Gal.exists_den -->
**Theorem 3 (Denominator with integral numerator and denominator).** Let $F$ be a number field, let $\Omega$ be an algebraic closure of $F$, let $A$ be a valuation subring of $\Omega$, and let $x\in\Omega$ satisfy $v_A(x)\le 1$. Then there exist $s,t\in\Omega$, both integral over $\mathbb Z$, such that $v_A(s)=1$ and $sx=t$.

Proof. Since $x$ is algebraic over $F$, it is algebraic over $\mathbb Q$, and the subfield $E=\mathbb Q(x)$ is a number field. Write $x_E$ for the image of $x$ in $E$, and let $\mathcal O_E$ be the ring of integers of $E$. In $E$, consider the fractional ideal
$$M=\mathcal O_E+\mathcal O_E x_E.$$
Since $M$ contains $1$, it is nonzero, so its inverse $M^{-1}$ satisfies $M M^{-1}=1$. Because $1\in M$ and $x_E\in M$, the equality $M M^{-1}=M^{-1}+x_E M^{-1}$ and $1\in M M^{-1}$ give $\alpha,\beta\in M^{-1}$ with
$$\alpha+x_E\beta=1.$$
For every $u\in M^{-1}$, the inclusions $1\in M$ and $x_E\in M$ give $u\in\mathcal O_E$ and $u x_E\in\mathcal O_E$. Hence $u$ and $u x_E$ are integral over $\mathbb Z$ by Lemma 1. By Lemma 2 all these elements lie in $A$, so their $v_A$-valuations are at most $1$. If $v_A(\alpha)=1$ or $v_A(\beta)=1$, one takes $(s,t)=(\alpha,\alpha x)$ or $(s,t)=(\beta,\beta x)$. Otherwise both valuations are $<1$; then the nonarchimedean triangle inequality and $v_A(x)\le 1$ give $v_A(\alpha+x\beta)<1$, contradicting $\alpha+x\beta=1$.

<!-- lean: ReciprocityTheory.Gal.le_of_valuation_lt_one_iff -->
**Theorem 4 (Comparison of valuation subrings by their integral elements).** Let $F$ be a number field, let $\Omega$ be an algebraic closure of $F$, and let $A,A'$ be valuation subrings of $\Omega$. Suppose that for every $b\in\Omega$ integral over $\mathbb Z$,
$$v_A(b)<1 \quad\Longleftrightarrow\quad v_{A'}(b)<1.$$
Then $A\subseteq A'$.

Proof. Let $x\in A$, so $v_A(x)\le 1$. By Theorem 3 choose $s,t$ integral over $\mathbb Z$ with $v_A(s)=1$ and $sx=t$. Then $s\ne0$. Since $s$ and $t$ are integral over $\mathbb Z$, Lemma 2 gives $s,t\in A'$, hence $v_{A'}(s)\le1$ and $v_{A'}(t)\le1$. The comparison hypothesis applied to $s$, together with $v_A(s)=1$ and hence $v_A(s)\not<1$, implies $v_{A'}(s)\not<1$. Thus $v_{A'}(s)=1$. Therefore
$$v_{A'}(x)=v_{A'}(t)/v_{A'}(s)\le1,$$
so $x\in A'$.

<!-- lean: ReciprocityTheory.Gal.eq_of_valuation_lt_one_iff -->
**Corollary 5 (Equality of valuation subrings).** Let $F$ be a number field, let $\Omega$ be an algebraic closure of $F$, and let $A,A'$ be valuation subrings of $\Omega$. If for every $b\in\Omega$ integral over $\mathbb Z$ one has $v_A(b)<1$ if and only if $v_{A'}(b)<1$, then $A=A'$.

Proof. Theorem 4 gives $A\subseteq A'$. Applying Theorem 4 to the reverse equivalence gives $A'\subseteq A$.

<!-- lean: ReciprocityTheory.Gal.smul_valuation_lt_one_iff -->
**Theorem 6 (Effect of Galois action on valuations).** Let $F$ be a number field, let $\Omega$ be an algebraic closure of $F$, and let $G=\operatorname{Gal}(\Omega/F)$. For $\gamma\in G$, a valuation subring $A$ of $\Omega$, and $y\in\Omega$,
$$v_{\gamma\cdot A}(y)<1 \quad\Longleftrightarrow\quad v_A(\gamma^{-1}y)<1.$$

Proof. For any valuation subring $B$ and any $z\in\Omega$, the inequality $v_B(z)<1$ is equivalent to $z\in\mathfrak m_B$. The automorphism $\gamma$ carries $\mathfrak m_A$ onto $\mathfrak m_{\gamma\cdot A}$. Hence $y$ lies in $\mathfrak m_{\gamma\cdot A}$ exactly when $\gamma^{-1}y$ lies in $\mathfrak m_A$. Translating back through the valuation characterization gives the stated equivalence.

<!-- lean: ReciprocityTheory.Gal.smul_le_one_of_isIntegral -->
**Lemma 7 (Integral elements lie in every Galois conjugate when they lie in one).** Let $F$ be a field, let $\Omega$ be a field with an $F$-algebra structure, and let $G=\operatorname{Gal}(\Omega/F)$. Let $\gamma\in G$ and let $A$ be a valuation subring of $\Omega$. Suppose every element of $\Omega$ integral over $\mathbb Z$ belongs to $A$. Then every element of $\Omega$ integral over $\mathbb Z$ belongs to $\gamma\cdot A$.

Proof. If $b$ is integral over $\mathbb Z$, then $\gamma^{-1}b$ is also integral over $\mathbb Z$, since $\gamma^{-1}$ is a ring automorphism fixing the image of $\mathbb Z$. By assumption $\gamma^{-1}b\in A$, so $b=\gamma(\gamma^{-1}b)\in\gamma\cdot A$.

<!-- lean: ReciprocityTheory.Gal.IntCl -->
**Definition 8 (Integral closure of the ring of integers).** For a field $F$ and a field $\Omega$ with an $F$-algebra structure, let $\mathcal I$ be the integral closure of $\mathcal O_F$ in $\Omega$, regarded as an $\mathcal O_F$-subalgebra of $\Omega$. Thus $b\in\mathcal I$ if and only if $b$ is integral over $\mathcal O_F$.

<!-- lean: ReciprocityTheory.Gal.valuation_le_one_intCl -->
**Theorem 9 (Elements of the integral closure have valuation at most one).** Let $F$ be a number field, let $\Omega$ be an algebraic closure of $F$, let $A$ be a valuation subring of $\Omega$, and let $b\in\mathcal I$. Then $v_A(b)\le1$.

Proof. By definition $b$ is integral over $\mathcal O_F$. Lemma 1 shows that $b$ is integral over $\mathbb Z$, and Lemma 2 then gives $b\in A$, equivalently $v_A(b)\le1$.

<!-- lean: ReciprocityTheory.Gal.primeBelow -->
**Definition 10 (Ideal below a valuation subring).** Let $F$ be a number field, let $\Omega$ be an algebraic closure of $F$, and let $A$ be a valuation subring of $\Omega$. Define
$$P_A=\{b\in\mathcal I: v_A(b)<1\}.$$
This is an ideal of $\mathcal I$: it contains $0$ because $v_A(0)=0<1$, it is closed under addition by the nonarchimedean triangle inequality, and it is closed under multiplication by elements of $\mathcal I$ because Theorem 9 gives $v_A(c)\le1$ for every $c\in\mathcal I$.

<!-- lean: ReciprocityTheory.Gal.mem_primeBelow -->
**Lemma 11 (Membership in the ideal below).** With the notation of Definition 10, for every $b\in\mathcal I$,
$$b\in P_A \quad\Longleftrightarrow\quad v_A(b)<1.$$

Proof. This is the defining condition of $P_A$.

<!-- lean: ReciprocityTheory.Gal.isPrime_primeBelow -->
**Proposition 12 (The ideal below is prime).** Let $F$ be a number field, let $\Omega$ be an algebraic closure of $F$, and let $A$ be a valuation subring of $\Omega$. Then $P_A$ is a prime ideal of $\mathcal I$.

Proof. The ideal is not the unit ideal because $1\notin P_A$, since $v_A(1)=1$ is not $<1$. If $ab\in P_A$ and neither $a$ nor $b$ lies in $P_A$, then Lemma 11 and Theorem 9 imply $v_A(a)=v_A(b)=1$. Multiplicativity gives $v_A(ab)=1$, contradicting $ab\in P_A$. Hence at least one factor lies in $P_A$.

<!-- lean: ReciprocityTheory.Gal.under_primeBelow -->
**Theorem 13 (Contraction of the ideal below).** Let $F$ be a number field, let $\Omega$ be an algebraic closure of $F$, let $A$ be a valuation subring of $\Omega$, and let $\mathfrak p$ be a height-one (nonzero) prime ideal of $\mathcal O_F$. Let $\iota:\mathcal O_F\to\Omega$ be the canonical map, the composite of the inclusion $\mathcal O_F\subseteq F$ with the algebra map $F\to\Omega$. Suppose that for every $x\in\mathcal O_F$,
$$v_A(\iota(x))<1 \quad\Longleftrightarrow\quad x\in\mathfrak p.$$
Then the contraction of $P_A$ to $\mathcal O_F$ equals $\mathfrak p$.

Proof. For $x\in\mathcal O_F$, the element $x$ lies in the contraction exactly when $\iota(x)\in P_A$. By Lemma 11 this is equivalent to $v_A(\iota(x))<1$, which by hypothesis is equivalent to $x\in\mathfrak p$.

<!-- lean: ReciprocityTheory.Gal.primeBelow_smul -->
**Theorem 14 (Galois equivariance of the ideal below).** Let $F$ be a number field, let $\Omega$ be an algebraic closure of $F$, let $G=\operatorname{Gal}(\Omega/F)$, let $\gamma\in G$, and let $A$ be a valuation subring of $\Omega$. Then
$$P_{\gamma\cdot A}=\gamma\cdot P_A$$
as ideals of $\mathcal I$, where the action on ideals is pointwise.

Proof. For $b\in\mathcal I$, Theorem 6 gives that $b\in P_{\gamma\cdot A}$ if and only if $v_{\gamma\cdot A}(b)<1$, which is equivalent to $v_A(\gamma^{-1}b)<1$, and hence to $\gamma^{-1}b\in P_A$. Since $\gamma$ preserves $\mathcal I$, this is equivalent to $b\in\gamma\cdot P_A$.

<!-- lean: ReciprocityTheory.Gal.continuousSMul_intCl -->
**Theorem 15 (Continuity of the Galois action on the integral closure).** Let $F$ be a number field, let $\Omega$ be an algebraic closure of $F$, and let $G=\operatorname{Gal}(\Omega/F)$. Equip $G$ with its profinite topology and $\mathcal I$ with the discrete topology. Then the action $G\times\mathcal I\to\mathcal I$, $(\gamma,b)\mapsto\gamma b$, is continuous.

Proof. With the discrete topology on $\mathcal I$, it suffices to show that the preimage of every singleton $\{c\}$ is open. For $c\in\mathcal I$,
$$\{(\gamma,b)\in G\times\mathcal I:\gamma b=c\}
=\bigcup_{b\in\mathcal I}\{\gamma\in G:\gamma b=c\}\times\{b\}.$$
For each $b\in\mathcal I$, the set $\{\gamma\in G:\gamma b=c\}$ is open because evaluation at $b$ is continuous for the Krull topology and $\{c\}$ is open in the discrete space $\mathcal I$. The singleton $\{b\}$ is open in $\mathcal I$. Hence each slice is open, and their union is open. Therefore the action is continuous.

<!-- lean: ReciprocityTheory.Gal.isInvariant_intCl -->
**Theorem 16 (Invariants of the integral closure).** Let $F$ be a number field and let $\Omega$ be an algebraic closure of $F$. The fixed subalgebra of $\mathcal I$ under $G=\operatorname{Gal}(\Omega/F)$ is exactly the image of $\mathcal O_F$; equivalently, the invariant subalgebra is $\mathcal O_F$.

Proof. If $b\in\mathcal I$ is fixed by every element of $G$, then as an element of $\Omega$ it is fixed by the whole Galois group. Since $\Omega$ is an algebraic closure of the number field $F$, the fixed field of $G$ is $F$, so $b$ is the image of some $c\in F$. But $b$ is integral over $\mathcal O_F$, so $c$ is integral over $\mathcal O_F$. Since $\mathcal O_F$ is integrally closed in $F$, we have $c\in\mathcal O_F$. Thus $b$ lies in the image of $\mathcal O_F$. Conversely, elements of $\mathcal O_F$ are fixed because $G$ acts over $F$.

<!-- lean: ReciprocityTheory.Gal.exists_smul_eq_of_over -->
**Theorem 17 (Transitivity of the Galois action on valuations over a fixed prime).** Let $F$ be a number field, let $\Omega$ be an algebraic closure of $F$, let $G=\operatorname{Gal}(\Omega/F)$, and let $A,A'$ be valuation subrings of $\Omega$. Let $\mathfrak p$ be a height-one (nonzero) prime ideal of $\mathcal O_F$. Suppose that for every $x\in\mathcal O_F$,
$$v_A(\iota(x))<1 \iff x\in\mathfrak p
\quad\text{and}\quad
v_{A'}(\iota(x))<1 \iff x\in\mathfrak p.$$
Then there exists $\gamma\in G$ such that $\gamma\cdot A=A'$.

Proof. By Theorem 13, both $P_A$ and $P_{A'}$ contract to $\mathfrak p$ in $\mathcal O_F$. By profinite Galois transitivity on prime ideals of a ring with a continuous profinite group action and given invariant subring, applied to the continuous action of $G$ on $\mathcal I$ (Theorem 15), the invariant subalgebra $\mathcal O_F$ (Theorem 16), and the equality of contractions just obtained, there is $\gamma\in G$ with $\gamma\cdot P_A=P_{A'}$. For $b\in\Omega$ integral over $\mathbb Z$, the element $b$ is integral over $\mathcal O_F$, so $b\in\mathcal I$. Using Theorem 14 and Lemma 11,
$$v_{\gamma\cdot A}(b)<1
\iff b\in P_{\gamma\cdot A}
\iff b\in\gamma\cdot P_A
\iff b\in P_{A'}
\iff v_{A'}(b)<1.$$
Corollary 5 then gives $\gamma\cdot A=A'$.

<!-- lean: ReciprocityTheory.Gal.exists_frob_over -->
**Theorem 18 (Existence of a Frobenius lift at a valuation).** Let $F$ be a number field, let $\Omega$ be an algebraic closure of $F$, let $G=\operatorname{Gal}(\Omega/F)$, let $A$ be a valuation subring of $\Omega$, and let $\mathfrak p$ be a height-one (nonzero) prime ideal of $\mathcal O_F$. Suppose that for every $x\in\mathcal O_F$,
$$v_A(\iota(x))<1 \iff x\in\mathfrak p.$$
Put $q=\#(\mathcal O_F/\mathfrak p)$, the cardinality of the residue field. Then there exists $\sigma\in G$ such that
$$\sigma\cdot A=A$$
and, for every $x\in\Omega$ with $v_A(x)\le1$,
$$v_A(\sigma x-x^q)<1.$$

Proof. Let $P=P_A$. By Theorem 13, $P$ contracts to $\mathfrak p$. A nonzero prime ideal of the Dedekind domain $\mathcal O_F$ is maximal, so $\mathfrak p$ is maximal. Since $\mathcal I$ is integral over $\mathcal O_F$, the ideal $P$ is maximal, and the residue field $\mathcal I/P$ is an algebraic extension of the finite field $\mathcal O_F/\mathfrak p$. Let $\varphi$ be the Frobenius $(\mathcal O_F/\mathfrak p)$-algebra automorphism of the algebraic extension $\mathcal I/P$ over the finite field $\mathcal O_F/\mathfrak p$; on residue classes it sends $y$ to $y^q$.

By surjectivity of the reduction homomorphism from the stabilizer of $P$ in the profinite Galois group $G$ onto $\operatorname{Aut}_{\mathcal O_F/\mathfrak p}(\mathcal I/P)$, there is $\sigma\in G$ stabilizing $P$ and inducing $\varphi$ on $\mathcal I/P$. Thus for every $b\in\mathcal I$,
$$\sigma b-b^q\in P,$$
so $v_A(\sigma b-b^q)<1$ by Lemma 11.

Since $\sigma$ stabilizes $P$, Theorem 14 gives $P_{\sigma\cdot A}=\sigma\cdot P_A=P_A$. Hence for every $b\in\mathcal I$, the inequalities $v_{\sigma\cdot A}(b)<1$ and $v_A(b)<1$ are equivalent. Every element of $\Omega$ integral over $\mathbb Z$ lies in $\mathcal I$, so Corollary 5 gives $\sigma\cdot A=A$.

Now take $x\in\Omega$ with $v_A(x)\le1$. By Theorem 3 choose $s,t$ integral over $\mathbb Z$ with $v_A(s)=1$ and $sx=t$. Since integrality over $\mathbb Z$ implies integrality over $\mathcal O_F$, we have $s,t\in\mathcal I$. From the congruence for integral elements,
$$v_A(\sigma s-s^q)<1
\quad\text{and}\quad
v_A(\sigma t-t^q)<1.$$
Also $v_A(\sigma s)=1$: since $s$ is integral over $\mathbb Z$ and $\sigma$ fixes $\mathbb Z$, the element $\sigma s$ is integral over $\mathbb Z$, so Lemma 2 gives $v_A(\sigma s)\le1$; if $v_A(\sigma s)<1$, then $v_{\sigma\cdot A}(\sigma s)<1$ because $\sigma\cdot A=A$, and Theorem 6 gives $v_A(\sigma^{-1}(\sigma s))=v_A(s)<1$, a contradiction. Moreover $v_A(t)\le1$ by Lemma 2.

Using $\sigma(sx)=\sigma t$, i.e. $(\sigma s)(\sigma x)=\sigma t$, together with $sx=t$, the identity
$$s^q(\sigma s)(\sigma x-x^q)=s^q(\sigma t-t^q)+t^q(s^q-\sigma s)$$
holds. The first summand on the right has valuation $<1$ because $v_A(s)=1$ and $v_A(\sigma t-t^q)<1$. The second summand has valuation $<1$ because $v_A(t)\le1$ and $v_A(s^q-\sigma s)=v_A(\sigma s-s^q)<1$. By the nonarchimedean triangle inequality, the right-hand side has valuation $<1$. The left-hand side has a factor $s^q(\sigma s)$ of valuation $1$, so $v_A(\sigma x-x^q)<1$.
