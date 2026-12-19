---
module: "src/Development/AbelianVarietyTheory/Definitions/Foundations/MatrixMeasurableSpace.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This is a foundational definitions module for a split Weil representation over a nonarchimedean local field. The content is a set of exact constructions: the Schwartz–Bruhat space of locally constant compactly supported functions, smooth complex representations, the normalized absolute value and residue cardinal, standard integral subgroups of general linear groups, conductor and ramification conditions for characters, a normalized action on functions on rectangular matrices, product measures on matrix spaces, unit-volume and self-dual Haar measures on the additive field, a determinant-weighted measure on the general linear group, and a Hermitian pairing on matrix functions.

Throughout, $k$ denotes a nonarchimedean local field when that structure is needed. Let $v_k$ be its multiplicative valuation (taking values in a linearly ordered commutative group with zero, with $v_k(0)=0$, $v_k(xy)=v_k(x)v_k(y)$, and $v_k(x+y)\le\max(v_k(x),v_k(y))$), $\mathcal O_k=\{x\in k:v_k(x)\le 1\}$ its valuation ring, $\mathfrak m_k=\{x\in k:v_k(x)<1\}$ its maximal ideal (so $\mathcal O_k^\times=\{x\in k^\times:v_k(x)=1\}$), and $\kappa_k=\mathcal O_k/\mathfrak m_k$ its residue field. Write $q_k=|\kappa_k|$. For finite index sets $I,J$, write $M_{I,J}(k)$ for matrices with row index $I$ and column index $J$, and $\operatorname{GL}_I(k)$ for the invertible $I\times I$ matrices over $k$. The unit circle in $\mathbb C$ is denoted $\mathbb T$.

## Function spaces and representations

<!-- lean: GlobalTheory.SplitWeil.SB -->
For any topological space $X$, the Schwartz–Bruhat space $\mathcal S(X)$ is the complex vector subspace of all functions $X\to\mathbb C$ that are locally constant and have compact support. Here compact support means that the closure of the set where the function is nonzero is compact. Addition and complex scalar multiplication are pointwise. This is the space used for locally constant compactly supported test functions.

<!-- lean: GlobalTheory.SplitWeil.IsSmoothRep -->
For a group $G$ equipped with a topology, a complex vector space $V$, and a representation $\rho:G\to \operatorname{GL}_{\mathbb C}(V)$, one says that $\rho$ is smooth if for every $v\in V$ the stabilizer

$$
\{g\in G:\rho(g)v=v\}
$$

is open in $G$.

## Local-field invariants and characters

<!-- lean: GlobalTheory.SplitWeil.nabs -->
For a unit $u\in k^\times$, the normalized absolute value is

$$
\operatorname{mod}_k(u)\in\mathbb R_{>0},
$$

the Haar modulus of multiplication by $u$ on the additive group of $k$. Equivalently, it is the normalized absolute value of the local field.

<!-- lean: GlobalTheory.SplitWeil.resCard -->
The residue cardinal is the natural number

$$
q_k=|\kappa_k|.
$$

<!-- lean: GlobalTheory.SplitWeil.HasConductor -->
Let $\psi:k\to\mathbb T$ be an additive character. An element $c\in k^\times$ is called a conductor for $\psi$ if, for every $s\in k$,

$$
\Bigl(\forall t\in k,\ v_k(t)\le v_k(s)\Rightarrow \psi(t)=1\Bigr)
\iff
v_k(s)\le v_k(c).
$$

Thus the conductor condition records exactly the largest valuation threshold on which $\psi$ is trivial, in the precise sense of this equivalence.

<!-- lean: GlobalTheory.SplitWeil.IsTame -->
A multiplicative character $\chi:k^\times\to\mathbb C^\times$ is tame if

$$
v_k(w-1)<1 \quad\Longrightarrow\quad \chi(w)=1
$$

for every $w\in k^\times$. Equivalently, $\chi$ is trivial on the principal units $1+\mathfrak m_k$.

<!-- lean: GlobalTheory.SplitWeil.IsUnram -->
A multiplicative character $\omega:k^\times\to\mathbb C^\times$ is unramified if

$$
v_k(z)=1 \quad\Longrightarrow\quad \omega(z)=1
$$

for every $z\in k^\times$. Equivalently, $\omega$ is trivial on the units of the valuation ring.

## Standard integral subgroups

<!-- lean: GlobalTheory.SplitWeil.KO -->
For a finite index set $I$, let $U_I\subset \operatorname{GL}_I(k)$ be the image of $\operatorname{GL}_I(\mathcal O_k)$ under the coefficient inclusion $\mathcal O_k\hookrightarrow k$. Thus $U_I$ consists of the invertible matrices over $k$ that come from invertible matrices over the valuation ring.

<!-- lean: GlobalTheory.SplitWeil.KOne -->
For a finite index set $J$, let $U_J^1\subset \operatorname{GL}_J(k)$ be the image in $\operatorname{GL}_J(k)$ of the kernel of the reduction map

$$
\operatorname{GL}_J(\mathcal O_k)\longrightarrow \operatorname{GL}_J(\kappa_k).
$$

Concretely, this is the principal congruence subgroup of matrices over $\mathcal O_k$ congruent to the identity modulo $\mathfrak m_k$, viewed inside $\operatorname{GL}_J(k)$.

## Normalized action on rectangular matrix functions

<!-- lean: GlobalTheory.SplitWeil.om -->
Let $A$ and $B$ be finite index sets. Let $\mu:k^\times\to\mathbb C^\times$ be a multiplicative character. For $g\in \operatorname{GL}_A(k)$, $h\in \operatorname{GL}_B(k)$, and a function $\Phi:M_{B,A}(k)\to\mathbb C$, define a new function $\Omega_{\mu,g,h}\Phi:M_{B,A}(k)\to\mathbb C$ by

$$
(\Omega_{\mu,g,h}\Phi)(Y)
=
\mu(\det g)\,\mu(\det h)^{-1}\,
\operatorname{mod}_k(\det g)^{|B|/2}\,
\operatorname{mod}_k(\det h)^{-|A|/2}\,
\Phi(h^{-1}Yg).
$$

Here $Y\in M_{B,A}(k)$, the product $h^{-1}Yg$ means: multiply on the left by $h^{-1}$ and on the right by $g$. The real powers of the normalized absolute values are regarded as positive real numbers and then embedded into $\mathbb C$. The determinants are those of the general linear matrices, hence are units of $k$, so the modulus factors are well defined.

## Measurable structures and measures

<!-- lean: GlobalTheory.SplitWeil.matrixMeasurableSpace -->
For any index sets $I,J$ and any coefficient type $R$ with a measurable space, the matrix space $M_{I,J}(R)$ is given the product measurable structure under the identification of a matrix with a function $I\to J\to R$. Thus the measurable sets are generated by all coordinate projections. This measurable structure is defined for arbitrary index sets $I$ and $J$.

<!-- lean: GlobalTheory.SplitWeil.volM -->
Let $\nu$ be a measure on $k$. For finite index sets $I,J$, the matrix product measure $\nu^{\mathrm{mat}}_{I,J}$ on $M_{I,J}(k)$ is the product of copies of $\nu$ over all entries:

$$
\nu^{\mathrm{mat}}_{I,J}
=
\prod_{i\in I}\prod_{j\in J}\nu
$$

under the identification $M_{I,J}(k)\cong k^{I\times J}$.

<!-- lean: GlobalTheory.SplitWeil.IsUnitVol -->
A measure $\nu$ on the additive group of $k$ is unit-volume if it is an additive Haar measure and

$$
\nu(\mathcal O_k)=1.
$$

Thus the valuation ring has measure one.

<!-- lean: GlobalTheory.SplitWeil.IsSelfDual -->
An additive Haar measure $\nu$ on $k$ is self-dual with respect to an additive character $\psi:k\to\mathbb T$ if, for every $f\in\mathcal S(k)$,

$$
\int_k \left(\int_k f(x)\psi(xy)\,d\nu(x)\right)d\nu(y)=f(0).
$$

Here $\psi(xy)$ is regarded as a complex number via $\mathbb T\subset\mathbb C$, and the same measure $\nu$ is used in both integrations.

<!-- lean: GlobalTheory.SplitWeil.volGL -->
For a nonarchimedean local field $k$, a measure $\nu$ on $k$, and a finite index set $L$, the determinant-weighted measure $\nu^{\mathrm{GL}}_L$ on $\operatorname{GL}_L(k)$ is defined as follows. First pull back the matrix product measure $\nu^{\mathrm{mat}}_{L,L}$ along the inclusion $\operatorname{GL}_L(k)\hookrightarrow M_{L,L}(k)$; denote this pullback by $\nu^{\mathrm{mat},*}_{L,L}$. Then multiply by the density

$$
g\longmapsto \operatorname{mod}_k(\det g)^{-|L|},
$$

interpreted as an extended nonnegative real density. Equivalently, for a function $F$ on $\operatorname{GL}_L(k)$,

$$
\int F\,d\nu^{\mathrm{GL}}_L
=
\int_{\operatorname{GL}_L(k)}
F(g)\,\operatorname{mod}_k(\det g)^{-|L|}
\,d\nu^{\mathrm{mat},*}_{L,L}(g).
$$

<!-- lean: GlobalTheory.SplitWeil.ip -->
Finally, for finite index sets $I,J$, a measure $\nu$ on $k$, and complex-valued functions $\Phi_1,\Phi_2:M_{I,J}(k)\to\mathbb C$, the Hermitian pairing is

$$
\langle \Phi_1,\Phi_2\rangle_{\nu,I,J}
=
\int_{M_{I,J}(k)}
\Phi_1(Z)\,\overline{\Phi_2(Z)}
\,d\nu^{\mathrm{mat}}_{I,J}(Z).
$$

It is complex-valued.
