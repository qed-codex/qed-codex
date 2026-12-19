---
module: "src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/IsRecTOfIsRec.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result of this module is a refinement of the local Langlands correspondence for $\mathrm{GL}_n$ over a nonarchimedean local field. Assuming the published depth-zero type inertia statement, every ordinary recursive local Langlands correspondence satisfies a stronger list of local laws, called the refined laws. The central idea is to isolate a class of “good” representations, whose cuspidal support consists of characters or of smooth character twists of depth-zero representations when the local field is isomorphic to $\mathbb Q_\ell$, and to add a “type law” describing depth-zero types. The module proves that the ordinary local Langlands laws together with this type law imply the refined laws, and then derives the refined laws from the depth-zero type inertia hypothesis.

## Setting and notation

Let $k$ be a nonarchimedean local field. Write $\mathcal I(k)$ for the disjoint union, over $n\ge 0$, of isomorphism classes of irreducible smooth complex representations of $\mathrm{GL}_n(k)$. For $x\in\mathcal I(k)$, let $d(x)$ be its dimension $n$, and let $x_{\mathrm{rep}}$ be its underlying representation. A smooth character is a continuous homomorphism $k^\times\to\mathbb C^\times$. For a smooth character $\chi$, let $\operatorname{ofChar}(\chi)\in\mathcal I(k)$ be the corresponding one-dimensional representation of $\mathrm{GL}_1(k)$, and let $x.\mathrm{tw}\chi$ denote the twist of $x$ by $\chi$. Also let $x.\nu(s)$ denote the twist by the real power $|\det|^s$ of the absolute value, for $s\in\mathbb R$.

Let $E$ be a number field, $\Omega$ an algebraic closure of $E$, $A\subset\Omega$ a valuation subring, and $\mathfrak p$ a height-one prime of $\mathcal O_E$ lying under $A$, with completion $k = E_{\mathfrak p}$. Write $\mathcal W_{\mathfrak p}$ for the Weil group of $E$ at the place determined by $A$ over $\mathfrak p$, and $\mathcal{WD}_{\mathfrak p}$ for the isomorphism classes of complex Weil–Deligne representations of $\mathcal W_{\mathfrak p}$. A local Artin map is a continuous surjective homomorphism $\alpha:\mathcal W_{\mathfrak p}\to k^\times$ satisfying the usual order, character-factorization, and global compatibility conditions. For $\eta\in\mathcal{WD}_{\mathfrak p}$, write:
- $\dim(\eta)$ for its dimension;
- $\eta\otimes|\cdot|^s$ for its real twist;
- $\eta\otimes\zeta$ for its tensor product with a character $\zeta$;
- $\eta^\vee$ for its contragredient;
- $\operatorname{eig}(\eta,\gamma)$ for the multiset of eigenvalues of $\gamma\in\mathcal W_{\mathfrak p}$;
- $\operatorname{charPol}_\eta(\gamma)$ for the characteristic polynomial;
- $\operatorname{mono0}(\eta)$ for the assertion that its monodromy is zero;
- $\operatorname{inePol}_\eta(\gamma)$ for the inertia polynomial, equal to the characteristic polynomial when $\gamma$ lies in the Weil group and equal to $1$ otherwise;
- $\operatorname{tame}(\eta)$ for tameness, meaning that wild inertia acts trivially;
- $\operatorname{Irr}(\eta)$ for irreducibility of the underlying Weil–Deligne representation.

For a smooth character $\zeta$ of the Weil group, $\operatorname{lpOfChar}(\zeta)$ denotes the one-dimensional Weil–Deligne representation on $\mathbb C$ with Weil-group action $\gamma\cdot z=\zeta(\gamma)z$ and zero monodromy.

A cuspidal class $x$ is one whose dimension is positive and whose underlying representation is cuspidal. A multiset $\mathfrak s$ of classes is a cuspidal support for $x$ if the underlying representation has cuspidal support described by $\mathfrak s$; this relation is denoted $\operatorname{HasSupport}(x,\mathfrak s)$. A segment is a cuspidal class together with a positive length. For a correspondence $R$ and a list $\mathfrak l$ of segments, $\operatorname{segSum}(R,\mathfrak l)$ is the direct sum, over the segments $\Delta$ of length $\ell=\Delta.\mathrm{len}$ in $\mathfrak l$, of $\bigl(R(\Delta.\mathrm{first})\otimes|\cdot|^{(\ell-1)/2}\bigr)\otimes\operatorname{sp}(\ell)$, where $\operatorname{sp}(\ell)$ is the $\ell$-dimensional special Weil–Deligne representation with diagonal Weil-group action $\sigma\mapsto \operatorname{diag}\bigl(q^{(i-(\ell-1)/2)\deg\sigma}\bigr)_{i=0}^{\ell-1}$ (where $q=\operatorname{Norm}(\mathfrak p)$) and shift monodromy operator $N$. A class $x$ has $L$-parameter $\mathfrak l$, written $\operatorname{IsL}(\mathfrak l,x)$, if the underlying multiset of $\mathfrak l$ can be ordered as segments $\Delta_1,\dots,\Delta_h$ such that $\Delta_i$ does not precede $\Delta_j$ whenever $i<j$, and $x$ is the cosocle of the parabolic product of irreducible representations $x_1,\dots,x_h$, where each $x_i$ is the cosocle of the parabolic product of the terms $\Delta_i.\mathrm{first}.\nu(a)$ ($0\le a<\Delta_i.\mathrm{len}$).

For $n\ge1$, let $U_1\subset \mathrm{GL}_n(\mathcal O_k)$ be the principal congruence subgroup of matrices congruent to the identity modulo the maximal ideal. Let $\operatorname{fixed}(x_{\mathrm{rep}},U_1)$ denote the space of $U_1$-fixed vectors. For a prime $\ell$, set $\mathrm{Gn}(\ell,n)=\mathrm{GL}_n(\mathbb Z/\ell\mathbb Z)$. A character $\theta$ of $K^\times$ is regular of type $(\ell,n)$ if $\theta^{\ell^i}$ for $i=0,\dots,n-1$ are pairwise distinct. For a place $\mathfrak p'$, $\operatorname{Norm}(\mathfrak p')$ denotes the cardinality of the residue field $\mathcal O_{E'}/\mathfrak p'$. Let $\operatorname{Ine}(A)$ be the inertia subgroup of $\operatorname{Gal}(\Omega/E)$ relative to the valuation subring $A$, and let $\operatorname{ineIncl}$ be its inclusion into the Weil group.

A representation has central character $\omega$ if central scalar matrices act by $\omega$. The contragredient of an irreducible representation $\pi$ is the dual representation on the smooth part of the dual space.

<!-- lean: UpperTheory.Zero.LLC.GoodCusp -->
**Definition (Good cuspidal type).** For $y\in\mathcal I(k)$, call $y$ a good cuspidal type if either $d(y)=1$, or there exist a prime $\ell$, a continuous field isomorphism $\mathbb Q_\ell\cong k$, a class $y_0\in\mathcal I(k)$, and a smooth character $\chi$ such that $y_0$ has nonzero $U_1$-fixed vectors and $y=y_0.\mathrm{tw}\chi$. Denote this property by $\operatorname{GoodCusp}(y)$.

<!-- lean: UpperTheory.Zero.LLC.Good -->
**Definition (Good representation).** A class $x\in\mathcal I(k)$ is good if there exists a cuspidal support multiset $\mathfrak s$ for $x$ such that every member of $\mathfrak s$ is a good cuspidal type. Denote this property by $\operatorname{Good}(x)$.

<!-- lean: UpperTheory.Zero.LLC.Toral -->
**Definition (Toral representation).** A class $x\in\mathcal I(k)$ is toral if there exists a cuspidal support multiset $\mathfrak s$ for $x$ such that every member of $\mathfrak s$ has dimension $1$. Denote this property by $\operatorname{Toral}(x)$.

<!-- lean: UpperTheory.Zero.LLC.TypeLaw -->
**Definition (Type law).** Fix a place $\mathfrak p$, a local field $k=E_{\mathfrak p}$, and a correspondence $R:\mathcal I(k)\to\mathcal{WD}_{\mathfrak p}$. The type law $\operatorname{TypeLaw}(R)$ is the following assertion. For every finite extension $E'/E$ inside $\Omega$, every prime $\ell$, every place $\mathfrak p'$ of $E'$ lying under $A$, every continuous isomorphism $i:\mathbb Q_\ell\to k$, every $n>0$, and every local Artin map $\alpha'$ for $E'$ at $\mathfrak p'$, suppose that the image of $\ell$ in $\mathcal O_{E'}$ is not in $(\mathfrak p')^2$ and that $\operatorname{Norm}(\mathfrak p')=\ell^n$. Let $K$ be a field with a $\mathbb Z/\ell\mathbb Z$-algebra structure and a surjective ring homomorphism $\operatorname{red}:\mathcal O_{E'}\to K$ with kernel $\mathfrak p'$ (so $K\cong \mathcal O_{E'}/\mathfrak p'$), and let $\theta:K^\times\to\mathbb C^\times$ be a regular character of type $(\ell,n)$. Let $\tau$ be a finite-dimensional complex representation of $\mathrm{GL}_n(\mathbb Z/\ell\mathbb Z)$ with cuspidal character $\chi_\tau$ satisfying the following condition: for every $y\in\mathrm{GL}_n(\mathbb Z/\ell\mathbb Z)$ whose characteristic polynomial is irreducible and every $z\in K^\times$ that is a root of that characteristic polynomial,

$$
\chi_\tau(y)=(-1)^{n-1}\sum_{j=0}^{n-1}\theta\bigl(z^{\ell^j}\bigr).
$$

Let $\pi\in\mathcal I(k)$ be an irreducible smooth representation of $\mathrm{GL}_n(k)$ that inflates from $\tau$ through $i$ (meaning there is a nonzero $\mathbb C$-linear map from the space of $\tau$ to the space of $\pi$ intertwining the reduction-mod-$\ell$ action of $\mathrm{GL}_n(\mathbb Z_\ell)$ on $\tau$ with its action on $\pi$ via $i$). Then $\operatorname{mono0}(R(\pi))$ holds, and for every inertia element $t\in\operatorname{Ine}(A)$ of $E'$, every $u\in\mathcal O_{E'}$, and every $z\in K^\times$ with $\operatorname{red}(u)=z$ and $v(\alpha'(\operatorname{ineIncl}(t))-u)<1$ (where $v$ is the multiplicative $\mathfrak p'$-adic valuation on the completion $E'_{\mathfrak p'}$, so $v(y)<1$ means $y$ lies in the maximal ideal, i.e., $\alpha'(\operatorname{ineIncl}(t))\equiv u\pmod{\mathfrak p'}$),

$$
\operatorname{inePol}_{R(\pi)}\bigl(t|_{\operatorname{Gal}(\Omega/E)}\bigr)
=
\prod_{j=0}^{n-1}\bigl(X-\theta(z^{\ell^j})\bigr).
$$

<!-- lean: UpperTheory.Zero.LLC.LawsT -->
**Definition (Refined laws).** Fix a local Artin map $\alpha:\mathcal W_{\mathfrak p}\to k^\times$ and a correspondence $R:\mathcal I(k)\to\mathcal{WD}_{\mathfrak p}$. We say that $R$ satisfies the refined laws for $\alpha$, written $\operatorname{LawsT}(\alpha,R)$, if the following properties hold.

1. For every $x\in\mathcal I(k)$, $\dim R(x)=d(x)$.
2. For every smooth character $\chi$ of $k^\times$, $R(\operatorname{ofChar}\chi)=\operatorname{lpOfChar}(\chi\circ\alpha)$.
3. For every list $\mathfrak l$ of segments and every $x\in\mathcal I(k)$, if $\operatorname{IsL}(\mathfrak l,x)$, then $R(x)=\operatorname{segSum}(R,\mathfrak l)$.
4. For every cuspidal $x\in\mathcal I(k)$, $R(x)$ is irreducible as a Weil–Deligne representation.
5. For every $x\in\mathcal I(k)$ and every real $s$, $R(x.\nu(s))=R(x)\otimes|\cdot|^s$.
6. For every $x\in\mathcal I(k)$ with central character $\omega$ and every $\gamma\in\mathcal W_{\mathfrak p}$,

$$
\left\lVert \prod_{\lambda\in\operatorname{eig}(R(x),\gamma)} \lambda \right\rVert
=
\left\lVert \omega(\alpha(\gamma)) \right\rVert .
$$

7. For every good $x\in\mathcal I(k)$ and every smooth character $\chi$,

$$
R(x.\mathrm{tw}\chi)=R(x)\otimes R(\operatorname{ofChar}\chi).
$$

8. For every good $x\in\mathcal I(k)$ with central character $\omega$ and every $\gamma\in\mathcal W_{\mathfrak p}$,

$$
\prod_{\lambda\in\operatorname{eig}(R(x),\gamma)} \lambda
=
\omega(\alpha(\gamma)).
$$

9. For every $n$, every irreducible smooth $\pi$ of $\mathrm{GL}_n(k)$ with good class, and every irreducible smooth $\pi'$ of $\mathrm{GL}_n(k)$ equivalent to the contragredient of $\pi$, one has $R(\pi')=R(\pi)^\vee$.
10. For all $x,y\in\mathcal I(k)$, if $y$ is good and $R(x)=R(y)$, then $x=y$.
11. For every good $x\in\mathcal I(k)$, if the space of $U_1$-fixed vectors in $x_{\mathrm{rep}}$ is nonzero, then $R(x)$ is tame.
12. The type law $\operatorname{TypeLaw}(R)$ holds.

<!-- lean: UpperTheory.Zero.LLC.LawsT.dim -->
**Lemma (Dimension law).** If $\operatorname{LawsT}(\alpha,R)$ holds, then for every $x\in\mathcal I(k)$,

$$
\dim R(x)=d(x).
$$

<!-- lean: UpperTheory.Zero.LLC.LawsT.one -->
**Lemma (Character law).** If $\operatorname{LawsT}(\alpha,R)$ holds, then for every smooth character $\chi$ of $k^\times$,

$$
R(\operatorname{ofChar}\chi)=\operatorname{lpOfChar}(\chi\circ\alpha).
$$

<!-- lean: UpperTheory.Zero.LLC.LawsT.langlands -->
**Lemma (Langlands parameter law).** If $\operatorname{LawsT}(\alpha,R)$ holds, then for every list $\mathfrak l$ of segments and every $x\in\mathcal I(k)$, if $\mathfrak l$ is an $L$-parameter for $x$, then

$$
R(x)=\operatorname{segSum}(R,\mathfrak l).
$$

<!-- lean: UpperTheory.Zero.LLC.LawsT.cusp -->
**Lemma (Cuspidal law).** If $\operatorname{LawsT}(\alpha,R)$ holds, then for every cuspidal $x\in\mathcal I(k)$, the Weil–Deligne representation $R(x)$ is irreducible.

<!-- lean: UpperTheory.Zero.LLC.LawsT.nu -->
**Lemma (Real twist law).** If $\operatorname{LawsT}(\alpha,R)$ holds, then for every $x\in\mathcal I(k)$ and every real $s$,

$$
R(x.\nu(s))=R(x)\otimes|\cdot|^s.
$$

<!-- lean: UpperTheory.Zero.LLC.LawsT.absCentral -->
**Lemma (Absolute central character law).** If $\operatorname{LawsT}(\alpha,R)$ holds, then for every $x\in\mathcal I(k)$ with central character $\omega$ and every $\gamma\in\mathcal W_{\mathfrak p}$,

$$
\left\lVert \prod_{\lambda\in\operatorname{eig}(R(x),\gamma)} \lambda \right\rVert
=
\left\lVert \omega(\alpha(\gamma)) \right\rVert .
$$

<!-- lean: UpperTheory.Zero.LLC.LawsT.twist -->
**Lemma (Twisting good representations).** If $\operatorname{LawsT}(\alpha,R)$ holds, then for every good $x\in\mathcal I(k)$ and every smooth character $\chi$,

$$
R(x.\mathrm{tw}\chi)=R(x)\otimes R(\operatorname{ofChar}\chi).
$$

<!-- lean: UpperTheory.Zero.LLC.LawsT.central -->
**Lemma (Central character on good representations).** If $\operatorname{LawsT}(\alpha,R)$ holds, then for every good $x\in\mathcal I(k)$ with central character $\omega$ and every $\gamma\in\mathcal W_{\mathfrak p}$,

$$
\prod_{\lambda\in\operatorname{eig}(R(x),\gamma)} \lambda
=
\omega(\alpha(\gamma)).
$$

<!-- lean: UpperTheory.Zero.LLC.LawsT.dual -->
**Lemma (Contragredient law on good representations).** If $\operatorname{LawsT}(\alpha,R)$ holds, then for every $n$, every irreducible smooth representation $\pi$ of $\mathrm{GL}_n(k)$ whose class is good, and every irreducible smooth representation $\pi'$ of $\mathrm{GL}_n(k)$ equivalent to the contragredient of $\pi$, one has

$$
R(\pi')=R(\pi)^\vee.
$$

<!-- lean: UpperTheory.Zero.LLC.LawsT.depth -->
**Lemma (Depth-zero good representations are tame).** If $\operatorname{LawsT}(\alpha,R)$ holds, then for every good $x\in\mathcal I(k)$, if the space of $U_1$-fixed vectors in $x_{\mathrm{rep}}$ is nonzero, then $R(x)$ is tame.

<!-- lean: UpperTheory.Zero.LLC.LawsT.type -->
**Lemma (Type law from refined laws).** If $\operatorname{LawsT}(\alpha,R)$ holds, then $\operatorname{TypeLaw}(R)$ holds.

<!-- lean: UpperTheory.Zero.LLC.IsRecT -->
**Definition (Refined recursive correspondence).** A correspondence $R:\mathcal I(k)\to\mathcal{WD}_{\mathfrak p}$ is refined recursive if there exists a local Artin map $\alpha:\mathcal W_{\mathfrak p}\to k^\times$ such that $\operatorname{LawsT}(\alpha,R)$ holds. Denote this property by $\operatorname{IsRecT}(R)$.

<!-- lean: UpperTheory.Zero.LLC.RecTExists -->
**Definition (Existence of refined recursive correspondences).** The assertion $\operatorname{RecTExists}$ states that for every number field $E$, algebraic closure $\Omega$, valuation subring $A\subset\Omega$, and finite place $\mathfrak p$ of $E$ lying under $A$, there exists a correspondence $R:\mathcal I(E_{\mathfrak p})\to\mathcal{WD}_{\mathfrak p}$ satisfying $\operatorname{IsRecT}(R)$.

<!-- lean: UpperTheory.Zero.LLC.RecTUnique -->
**Definition (Uniqueness on good representations).** The assertion $\operatorname{RecTUnique}$ states that for every such data and any two correspondences $R,R':\mathcal I(E_{\mathfrak p})\to\mathcal{WD}_{\mathfrak p}$ satisfying $\operatorname{IsRecT}$, one has $R(x)=R'(x)$ for every good $x\in\mathcal I(E_{\mathfrak p})$.

<!-- lean: UpperTheory.Zero.LLC.AbConverse -->
**Definition (Abelian converse condition).** For $\eta\in\mathcal{WD}_{\mathfrak p}$ and $x\in\mathcal I(k)$, the condition $\operatorname{AbConverse}(\eta,x)$ is the following: for every family of characters $\xi_j:\mathcal W_{\mathfrak p}\to\mathbb C^\times$, $j=1,\dots,d(x)$, if for every inertia element $t\in\operatorname{Ine}(A)$ one has

$$
\operatorname{charPol}_\eta(\operatorname{ineIncl}(t))
=
\prod_{j=1}^{d(x)}\bigl(X-\xi_j(\operatorname{ineIncl}(t))\bigr),
$$

then $x$ is toral.

<!-- lean: UpperTheory.Zero.LLC.lawsT_of_laws -->
**Theorem (Ordinary laws plus type law imply refined laws).** Let $\alpha$ be a local Artin map, let $\varepsilon$ be a family of local epsilon factors, and let $R:\mathcal I(k)\to\mathcal{WD}_{\mathfrak p}$ be a correspondence. If $R$ satisfies the ordinary local Langlands laws for $\alpha$ and $\varepsilon$, and if $\operatorname{TypeLaw}(R)$ holds, then $\operatorname{LawsT}(\alpha,R)$ holds.

**Proof.** The refined dimension, character, Langlands, twisting, central-character, and contragredient laws are the corresponding components of the ordinary local Langlands laws, and the cuspidal law is the forward direction of the cuspidal equivalence. The real-twist law follows from the twisting and character laws together with the compatibility of the local Artin map with $|\cdot|^s$: $R(x.\nu(s))=R(x)\otimes R(\operatorname{ofChar}|\cdot|^s)=R(x)\otimes\operatorname{lpOfChar}(|\cdot|^s\circ\alpha)=R(x)\otimes|\cdot|^s$. The absolute central-character law follows from the central-character law by taking complex absolute values. Injectivity on good representations follows from bijectivity of the ordinary correspondence: if $R(x)=R(y)$, then bijectivity gives $x=y$. The depth-zero tameness law is the forward depth assertion included in the ordinary laws. Finally, the type law is the hypothesis. Hence all twelve components of the refined laws hold. $\square$

<!-- lean: UpperTheory.Zero.LLC.isRecT_of_isRec -->
**Theorem (Depth-zero type inertia implies refined recursivity).** Assume the published depth-zero type inertia statement, which asserts that every ordinary recursive local Langlands correspondence satisfies the type law above. If $R:\mathcal I(k)\to\mathcal{WD}_{\mathfrak p}$ is a recursive local Langlands correspondence—that is, there exist a local Artin map $\alpha$, an epsilon family $\varepsilon$, Deligne epsilon factors, and the ordinary local Langlands laws—then $R$ is refined recursive. In other words, $\operatorname{IsRec}(R)$ implies $\operatorname{IsRecT}(R)$.

**Proof.** Let $R$ be recursive, with local Artin map $\alpha$, epsilon family $\varepsilon$, and ordinary local Langlands laws. The depth-zero type inertia hypothesis gives exactly $\operatorname{TypeLaw}(R)$: for every depth-zero type described by the extension $E'$, the prime $\ell$, the place $\mathfrak p'$, the regular character $\theta$, the cuspidal finite representation $\tau$, and the inflated representation $\pi$, the corresponding Weil–Deligne representation has zero monodromy and its inertia polynomial is the stated product. Applying the previous theorem to the ordinary laws and this type law yields $\operatorname{LawsT}(\alpha,R)$. Therefore $R$ is refined recursive. $\square$
