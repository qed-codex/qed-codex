---
module: "src/Development/AbelianVarietyTheory/Definitions/TwistedInnerProducts/NotInSupportOfSubsingleton.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

The central results of this module compute Jacquet modules and supports for determinant characters of general linear groups over a nonarchimedean local field. The main tool is an elementary form of Jacquet reciprocity: evaluation at the identity gives a natural bijection between intertwining maps from a smooth representation into a normalized parabolic induction and intertwining maps from its Jacquet module to the inducing Levi representation. Once this is available, determinant representations become completely explicit, because they are one-dimensional and their Jacquet modules are one-dimensional characters. From this one obtains the full support of a determinant representation, the cuspidal support of a determinant representation, the vanishing of support for cuspidal representations in rank at least two, and the uniqueness of the Satake parameter for spherical representations of $GL_1$. The module also gives a concrete completion example for $GL_2$ over a number field.

## Setting and notation

Let $K$ be a nonarchimedean local field, with ring of integers $\mathcal O_K$, residue cardinality

$$
q_K=\#(\mathcal O_K/\mathfrak m_K),
$$

normalized absolute value $\lvert x\rvert_K$, and normalized valuation exponent $\operatorname{ord}_K\colon K^\times\to\mathbb Z$, so that a uniformizer has order $1$ and absolute value $q_K^{-1}$.

For a finite set $X$, write $G_X=GL_X(K)$. A standard parabolic is described by a finite ordered set $A$ of blocks and finite sets $B_a$, together with an equivalence

$$
\varepsilon\colon \coprod_{a\in A}B_a\;\cong\;X.
$$

The corresponding standard parabolic subgroup $P_\varepsilon \subseteq G_X$ consists of block upper triangular matrices $g \in G_X$ satisfying $g_{\varepsilon(a,i),\,\varepsilon(b,j)} = 0$ whenever $b < a$. Its Levi subgroup is

$$
L_\varepsilon=\prod_{a\in A}GL_{B_a}(K),
$$

with Levi projection $\pi_\varepsilon\colon P_\varepsilon\to L_\varepsilon$ extracting the diagonal blocks and block-diagonal embedding $\iota_\varepsilon\colon L_\varepsilon\hookrightarrow G_X$. The unipotent radical $U_\varepsilon \subseteq P_\varepsilon$ is the kernel of $\pi_\varepsilon$, consisting of matrices in $P_\varepsilon$ whose diagonal blocks are all identity matrices.

All representations below are complex representations. For representations $\mathcal R$ on $V$ and $\mathcal S$ on $W$ of a group $G$, $\operatorname{Intertwining}(\mathcal R,\mathcal S)$ denotes the space of $\mathbb C$-linear maps $f\colon V\to W$ satisfying $f(\mathcal R(g)v)=\mathcal S(g)f(v)$ for all $g\in G$ and $v\in V$. We say $\mathcal R$ is a **subquotient** of $\mathcal S$ if there exist a subrepresentation $T$ of $\mathcal S$ and a surjective intertwining map $T\to\mathcal R$. A representation is **irreducible** if its lattice of subrepresentations is simple (in particular, $0$ and the whole space are distinct and are its only subrepresentations).

A representation is **smooth** if every vector has open stabilizer; a character $\chi\colon K^\times\to\mathbb C^\times$ is **smooth** if $\ker\chi$ is open in $K^\times$. The modulus character of $P_\varepsilon$ is the homomorphism $\delta_\varepsilon\colon L_\varepsilon\to\mathbb R_{>0}$ defined by

$$
\delta_\varepsilon(g)=\prod_{a\in A}\lvert\det(g_a)\rvert_K^{\,m_a},
\qquad
m_a=\sum_{b>a}\lvert B_b\rvert-\sum_{b<a}\lvert B_b\rvert.
$$

For a representation $\Pi$ of $G_X$ on $V$, the normalized Jacquet module

$$
\operatorname{Jac}_\varepsilon(\Pi)
$$

is the quotient space $V/U_\varepsilon V$, where $U_\varepsilon V = \operatorname{span}_{\mathbb C}\{\Pi(u)v-v : u\in U_\varepsilon,\ v\in V\}$, equipped with the $L_\varepsilon$-action

$$
g\cdot (v + U_\varepsilon V) = \delta_\varepsilon(g)^{-1/2}\bigl(\Pi(\iota_\varepsilon(g))v + U_\varepsilon V\bigr).
$$

For a representation $\Sigma$ of $L_\varepsilon$ on $W$, the normalized parabolic induction

$$
\operatorname{Ind}_\varepsilon(\Sigma)
$$

is the smooth part (under right translation $(g\cdot f)(x)=f(xg)$) of the space of functions $f\colon G_X\to W$ satisfying

$$
f(px)=\delta_\varepsilon(\pi_\varepsilon(p))^{1/2}\,\Sigma(\pi_\varepsilon(p))f(x)
\qquad (p\in P_\varepsilon,\ x\in G_X).
$$

For a character $\chi\colon K^\times\to\mathbb C^\times$, the determinant representation $\Delta_{X,\chi}$ on $\mathbb C$ is defined by

$$
\Delta_{X,\chi}(g)=\chi(\det g).
$$

When $X=\{1,\dots,M\}$, we write $\Delta_{M,\chi}$. The Levi determinant character for $\varepsilon$ and $\chi$ is

$$
\operatorname{detLevi}_{\varepsilon,\chi}(g)
=
\chi\bigl(\det(\iota_\varepsilon(g))\bigr)\,
\delta_\varepsilon(g)^{-1/2}.
$$

For a character $\psi\colon K^\times\to\mathbb C^\times$, we say that $\psi$ lies in the support of a representation $\Pi$ of $G_X$ if there exist parabolic data $\varepsilon\colon\coprod_{a\in A}B_a\cong X$, an index $a_0$ with $\lvert B_{a_0}\rvert=1$, and an irreducible representation $\Xi$ of $L_\varepsilon$ on a complex vector space $Y$ such that $\Xi$ is a subquotient of $\operatorname{Jac}_\varepsilon(\Pi)$ and, on the $a_0$-th $GL_1(K)$-factor (with $\iota_{a_0}\colon GL_{B_{a_0}}(K)\hookrightarrow L_\varepsilon$ denoting the inclusion of the $a_0$-th factor),

$$
\Xi(\iota_{a_0}(g))y=\psi(\det g)y
\qquad
(g\in GL_{B_{a_0}}(K),\ y\in Y).
$$

The support of $\Pi$ is written $\operatorname{Supp}(\Pi)$.

A representation $\Pi$ of $G_X$ is **cuspidal** if it is smooth and for every parabolic data $\varepsilon$ with $U_\varepsilon\neq \{1\}$, the Jacquet module $\operatorname{Jac}_\varepsilon(\Pi)$ is the zero vector space. Given representations $\Upsilon_a$ of $GL_{d_a}(K)$ and an equivalence $\varepsilon\colon\coprod_a \{1,\dots,d_a\}\cong X$, their **normalized parabolic product** is $\operatorname{Ind}_\varepsilon(\bigotimes_a \Upsilon_a)$, where $\bigotimes_a \Upsilon_a$ is the external tensor product representation of $L_\varepsilon=\prod_a GL_{d_a}(K)$. A **cuspidal support** of an irreducible representation $\Pi$ consists of positive integers $d_a$, irreducible cuspidal representations $\Upsilon_a$ of $GL_{d_a}(K)$, and an equivalence $\varepsilon\colon\coprod_a \{1,\dots,d_a\}\cong X$ such that $\Pi$ is a subquotient of $\operatorname{Ind}_\varepsilon(\bigotimes_a \Upsilon_a)$.

A representation of $G_X$ is **spherical** if it has a nonzero vector fixed by $GL_X(\mathcal O_K)$. For $\alpha\in\mathbb C^\times$, the unramified character $\operatorname{unr}_K(\alpha)\colon K^\times\to\mathbb C^\times$ is

$$
\operatorname{unr}_K(\alpha)(x)=\alpha^{\operatorname{ord}_K(x)}.
$$

For a finite linearly ordered set $X$, the **principal series** induced from characters $\chi_i\colon K^\times\to\mathbb C^\times$ ($i\in X$) is $\operatorname{Ind}_{\varepsilon_B}(\operatorname{ofChar}(\prod_{i\in X}\chi_i))$, where $\varepsilon_B\colon \coprod_{i\in X}\{*\}\cong X$ is the Borel parabolic into one-element blocks and $\prod_{i\in X}\chi_i$ acts on the diagonal torus $L_{\varepsilon_B}\cong (K^\times)^X$ by $(t_i)\mapsto \prod_i \chi_i(t_i)$. A representation $\Pi$ of $G_X$ has **Satake parameter** $a\colon X\to\mathbb C^\times$ if it is irreducible, spherical, and is a subquotient of the principal series induced from the unramified characters $\operatorname{unr}_K(a_i)$.

For a group $G$, a character $\lambda\colon G\to\mathbb C^\times$ gives a one-dimensional representation $\operatorname{ofChar}(\lambda)$ on $\mathbb C$ by $g\cdot z=\lambda(g)z$. The **generalized Jordan–Hölder multiplicity** $\operatorname{mult}(\mathcal R,\mathcal S)\in \mathbb N\cup\{\infty\}$ of a representation $\mathcal R$ in a representation $\mathcal S$ is the supremum over all $r\in\mathbb N$ for which there exist subrepresentations $T_0\subseteq S_0\subseteq T_1\subseteq S_1\subseteq\cdots\subseteq T_{r-1}\subseteq S_{r-1}$ of $\mathcal S$ such that each quotient $S_i/T_i$ is isomorphic to $\mathcal R$.

## Jacquet reciprocity

<!-- lean: GlobalTheory.SmGL.Model.evalOne -->
Let $\varepsilon\colon\coprod_{a\in A}B_a\cong X$ be parabolic data, let $\Pi$ be a representation of $G_X$ on $V$, and let $\Sigma$ be a representation of $L_\varepsilon$ on $W$. Given an intertwining map

$$
f\colon \Pi\longrightarrow \operatorname{Ind}_\varepsilon(\Sigma),
$$

define its evaluation at the identity by

$$
E(f)(v+U_\varepsilon V)=f(v)(1).
$$

This is well defined: for $u\in U_\varepsilon$, the vector $\Pi(u)v-v$ lies in the Jacquet kernel, while $f(v)(u)=f(v)(1)$, because $u$ maps trivially to the Levi and the modulus factor is $1$ on the unipotent radical. Moreover $E(f)$ intertwines the Jacquet module with $\Sigma$. Indeed, for $g\in L_\varepsilon$, the induced representation satisfies

$$
f(v)(\iota_\varepsilon(g))=\delta_\varepsilon(g)^{1/2}\Sigma(g)f(v)(1),
$$

while the Jacquet action is normalized by $\delta_\varepsilon(g)^{-1/2}$; the two modulus factors cancel.

<!-- lean: GlobalTheory.SmGL.Model.evalOne_bijective -->
**Theorem (Jacquet reciprocity).** If $\Pi$ is smooth, then for every representation $\Sigma$ of $L_\varepsilon$, the evaluation map

$$
E\colon \operatorname{Intertwining}(\Pi,\operatorname{Ind}_\varepsilon(\Sigma))
\longrightarrow
\operatorname{Intertwining}(\operatorname{Jac}_\varepsilon(\Pi),\Sigma)
$$

is bijective.

Injectivity is immediate from the identity

$$
f(v)(x)=E(f)\bigl(\Pi(x)v+U_\varepsilon V\bigr),
$$

so $E(f)=0$ forces $f=0$. For surjectivity, let

$$
\varphi\colon \operatorname{Jac}_\varepsilon(\Pi)\to \Sigma
$$

be an intertwining map. Define

$$
F(v)(x)=\varphi\bigl(\Pi(x)v+U_\varepsilon V\bigr).
$$

The quotient relation in the Jacquet module and the intertwining property of $\varphi$ show that $F(v)$ lies in the induced space and satisfies the correct parabolic transformation law. The smoothness of $\Pi$ is used exactly here: if $g$ fixes $v$, then $g$ fixes $F(v)$, so the stabilizer of $F(v)$ is open. Thus $F(v)$ is smooth and defines an element of the normalized induction. The resulting map is a section of $E$, proving bijectivity.

## Subquotients and irreducibility

<!-- lean: GlobalTheory.SmGL.Model.scalar_of_isSubquotient -->
**Lemma (scalar action passes to subquotients).** Let $\mathcal R$ be a subquotient of a complex representation $\mathcal S$ of a group $G$. If $g\in G$ and $c\in\mathbb C$ satisfy $\mathcal S(g)s=cs$ for every $s$, then $\mathcal R(g)r=cr$ for every $r$. Indeed, $\mathcal R$ is a quotient of a subrepresentation of $\mathcal S$; choosing a lift to that subrepresentation and using intertwining gives the claim.

<!-- lean: GlobalTheory.SmGL.Model.nontrivial_of_isIrreducible -->
**Lemma (irreducible representations are nonzero).** If a complex representation $\mathcal T$ of a group is irreducible, then its underlying vector space is nonzero. If the vector space were zero, the zero subrepresentation would coincide with the whole representation, contradicting irreducibility.

## Determinant representations and Jacquet modules

<!-- lean: GlobalTheory.SmGL.Model.jac_detRep -->
**Theorem (Jacquet action on determinant representations).** For parabolic data $\varepsilon$, a character $\chi\colon K^\times\to\mathbb C^\times$, an element $g\in L_\varepsilon$, and a vector $x$ in the Jacquet module of $\Delta_{X,\chi}$,

$$
g\cdot x=\operatorname{detLevi}_{\varepsilon,\chi}(g)\,x.
$$

The determinant representation is one-dimensional, and every unipotent radical element has determinant $1$, so $U_\varepsilon$ acts trivially and the Jacquet module is again one-dimensional. The Levi action is the determinant character of the block-diagonal image, multiplied by the normalization factor $\delta_\varepsilon(g)^{-1/2}$. This is precisely $\operatorname{detLevi}_{\varepsilon,\chi}(g)$.

<!-- lean: GlobalTheory.SmGL.Model.inSupport_detRep_iff -->
**Theorem (support of a determinant representation).** Let $M\ge 0$. For characters $\chi,\psi\colon K^\times\to\mathbb C^\times$,

$$
\psi\in\operatorname{Supp}(\Delta_{M,\chi})
\iff
\exists j\in\{0,1,\dots,M-1\}
\quad
\psi=\chi\cdot \operatorname{absPow}_{j-(M-1)/2},
$$

where

$$
\operatorname{absPow}_s(x)=\lvert x\rvert_K^s
\qquad (s\in\mathbb C,\ x\in K^\times).
$$

Indeed, by the previous theorem, the Jacquet module of $\Delta_{M,\chi}$ along any parabolic is the one-dimensional character $\operatorname{detLevi}_{\varepsilon,\chi}$. Any subquotient of it is isomorphic to either zero or the whole line, and an irreducible subquotient must be nonzero (hence isomorphic to the whole line). If a one-dimensional block occurs at position $a$, with $j=\sum_{b<a}\lvert B_b\rvert$, the restriction of $\operatorname{detLevi}_{\varepsilon,\chi}$ to that block is

$$
g\longmapsto \chi(g)\lvert g\rvert_K^{\,j-(M-1)/2}.
$$

The scalar-subquotient lemma transfers this scalar action to any irreducible subquotient, and the irreducibility lemma ensures that such a subquotient is nonzero. Conversely, taking the partition into $M$ one-dimensional blocks realizes every $j=0,\dots,M-1$. For $M=0$, the right-hand side is empty and the support is empty.

<!-- lean: GlobalTheory.SmGL.Model.inSupport_one_iff -->
**Corollary (rank one).** For every character $\chi\colon K^\times\to\mathbb C^\times$,

$$
\operatorname{Supp}(\Delta_{1,\chi})=\{\chi\}.
$$

This is the case $M=1$ of the support formula.

<!-- lean: GlobalTheory.SmGL.Model.not_inSupport_zero -->
**Proposition (rank zero).** For any representation of $GL_0(K)$ on a complex vector space and any character $\psi\colon K^\times\to\mathbb C^\times$, $\psi\notin\operatorname{Supp}(\Pi)$. A support datum would require an equivalence from a nonempty disjoint union containing a block of size $1$ to the empty set, which is impossible.

<!-- lean: GlobalTheory.SmGL.Model.not_inSupport_of_subsingleton -->
**Proposition (zero vector space).** If $V$ is the zero vector space, then every representation of $G_X$ on $V$ has empty support. Any Jacquet module of such a representation is zero, so it cannot have a nonzero irreducible subquotient, by the irreducibility lemma.

## Cuspidality

<!-- lean: GlobalTheory.SmGL.Model.not_inSupport_of_isCuspidal -->
**Theorem (cuspidal representations have empty support).** Let $X$ be a finite set with at least two elements. If $\Pi$ is a cuspidal representation of $G_X$, then $\operatorname{Supp}(\Pi)$ is empty.

Suppose $\psi\in\operatorname{Supp}(\Pi)$. Then there are parabolic data $\varepsilon$, a one-dimensional block, and an irreducible representation $\Xi$ of $L_\varepsilon$ occurring as a subquotient of $\operatorname{Jac}_\varepsilon(\Pi)$, with $\Xi$ nontrivial by the irreducibility lemma. Since $X$ has at least two elements and one block has size $1$, there is another element of $X$ in a distinct block, so the corresponding off-diagonal transvection lies in $U_\varepsilon$ and $U_\varepsilon\neq \{1\}$. Cuspidality forces $\operatorname{Jac}_\varepsilon(\Pi)=0$, contradicting the existence of the nonzero irreducible subquotient $\Xi$. Thus no such $\psi$ exists.

<!-- lean: GlobalTheory.SmGL.Model.isCuspSupport_detRep -->
**Theorem (cuspidal support of a determinant representation).** Let $N\ge 0$ and let $\chi\colon K^\times\to\mathbb C^\times$ be a smooth character. Then $\Delta_{N,\chi}$ has cuspidal support given by the $N$ one-dimensional characters

$$
\Upsilon_j=\Delta_{1,\ \chi\cdot \operatorname{absPow}_{j-(N-1)/2}},
\qquad
j=0,1,\dots,N-1,
$$

all with block size $1$.

Each $\Upsilon_j$ is one-dimensional, hence irreducible, and it is cuspidal because $GL_1(K)$ has no proper unipotent radical. The smoothness of $\chi$ is used to ensure that each $\Upsilon_j$ is smooth; the factor $\operatorname{absPow}_{j-(N-1)/2}$ is unramified and therefore smooth. For the partition into $N$ one-dimensional blocks, the Levi determinant character is exactly the product of the characters $\Upsilon_j$, and the determinant representation is a subquotient of the corresponding normalized parabolic product. This gives the required cuspidal support.

## Modulus, completion, and Satake uniqueness

<!-- lean: GlobalTheory.SmGL.Model.modulus_two -->
**Theorem (modulus in $GL_2$).** Let $\varpi\in\mathcal O_K$ be irreducible and let $x\in K^\times$ have underlying element $\varpi$. For the Levi torus of the two-block parabolic $1+1$ in $GL_2(K)$,

$$
\delta_\varepsilon\bigl(\operatorname{diag}(x,1)\bigr)=q_K^{-1}.
$$

The modulus character of the Borel in $GL_2$ at $\operatorname{diag}(x,1)$ is $\lvert x\rvert_K$. Since an irreducible element of $\mathcal O_K$ is a uniformizer up to a unit, $\lvert x\rvert_K=q_K^{-1}$.

<!-- lean: GlobalTheory.SmGL.Model.completion -->
**Theorem (completion example).** Let $F$ be a number field and let $\mathfrak p$ be a height-one prime of its ring of integers. Let $K=F_{\mathfrak p}$ be the completion, equipped with its induced nonarchimedean local field structure. Then the determinant representation $\Delta_{2,1}$ of $GL_2(K)$ is spherical and is not cuspidal. It is spherical because the constant vector $1$ is fixed by $GL_2(\mathcal O_K)$. It is not cuspidal by the rank-two determinant non-cuspidality theorem: its Jacquet module along the Borel unipotent radical is one-dimensional, since $\Delta_{2,1}$ is the trivial one-dimensional representation and the unipotent radical acts trivially; hence this Jacquet module is not a subsingleton, so the cuspidality condition fails.

<!-- lean: GlobalTheory.SmGL.Model.hasSatake_one_unique -->
**Theorem (Satake parameter for $GL_1$).** Let $\Pi$ be a representation of $GL_1(K)$ on a complex vector space. Suppose $a,b\colon \{1\}\to\mathbb C^\times$ are two Satake parameters for $\Pi$. If $\varpi\in K^\times$ is a uniformizer, then $a=b$.

For a representation with Satake parameter $a$, the scalar-subquotient lemma and the definition of the principal series show that the element $\varpi$ acts on $\Pi$ by the scalar $a_1$, because $\operatorname{unr}_K(a_1)(\varpi)=a_1$. Since $\Pi$ is irreducible, its underlying space is nonzero, so choose a nonzero vector and compare the scalar actions coming from $a$ and from $b$. This gives $a_1=b_1$, hence $a=b$.

## Multiplicity of distinct characters

<!-- lean: GlobalTheory.SmGL.Model.jhMult_ofChar_ne -->
**Distinct characters have zero multiplicity.** Let $\lambda,\mu\colon G\to\mathbb C^\times$ be characters of a group $G$. If $\lambda\neq\mu$, then

$$
\operatorname{mult}\bigl(\operatorname{ofChar}(\lambda),\operatorname{ofChar}(\mu)\bigr)=0.
$$

The representation $\operatorname{ofChar}(\mu)$ is one-dimensional, so its only irreducible Jordan–Hölder constituent is $\mu$ itself. If $\lambda$ occurred with positive multiplicity, one would obtain $\lambda=\mu$, contrary to the hypothesis.
