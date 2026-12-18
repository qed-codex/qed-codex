---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/PrincipalCongruenceFixedVectorsLeSmoothVectors.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves a factorization theorem for a polynomial-valued invariant of irreducible complex representations of the groups $\mathrm{GL}_n(\mathbb{Q}_p)$. The central result says that, under a parabolic-support compatibility hypothesis, a depth-zero cuspidality hypothesis, and a pinning hypothesis, the invariant of an irreducible smooth representation is the product over the roots of a polynomial of linear factors determined by a Teichmüller-type map. A second main result removes the separate smoothness hypothesis by proving that an irreducible representation with a nonzero principal congruence fixed vector is automatically smooth. The technical heart is the construction, from a nonzero vector fixed by a central idempotent in a finite group algebra, of a simple finite-dimensional subrepresentation on which that idempotent acts as the identity.

Throughout, fix a prime $p$. Let $\mathbb{F}=\mathbb{Z}/p\mathbb{Z}$, let $\overline{\mathbb{F}}$ be an algebraic closure of $\mathbb{F}$, let $Q=\mathbb{Q}_p$, and let $Z=\mathbb{Z}_p$. For $n\ge 0$ write

$$
G_n=\mathrm{GL}_n(Q),\qquad K_n=\mathrm{GL}_n(Z),\qquad \overline{G}_n=\mathrm{GL}_n(\mathbb{F}).
$$

Let $K_n^1$ be the kernel of the reduction map $K_n\to \overline{G}_n$. A global representation datum is a pair $\varrho=(n,\pi)$ consisting of an integer $n\ge 0$ and a complex representation $\pi$ of $G_n$ on a complex vector space $V$. We write $\mathcal R$ for the collection of such data. A representation is irreducible if its space is nonzero and it has no invariant submodule other than $0$ and the whole space. It is smooth if the stabilizer of every vector is open. It is supercuspidal if it is smooth and, for every vector $v$ and every element $\lambda$ of the smooth dual, there is a compact subset $D$ of $G_n$ such that $\lambda(gv)\ne 0$ implies $g$ lies in the product of the center of $G_n$ with $D$.

For a representation $\pi$ of $G_n$ on $V$, let

$$
V^{K^1}=\{v\in V:\pi(k)v=v\text{ for all }k\in K_n^1\}
$$

be the space of principal congruence fixed vectors. Since $K_n^1$ is normal in $K_n$, the action of $K_n$ on $V^{K^1}$ factors through $\overline{G}_n$; we denote the resulting representation of $\overline{G}_n$ by $\pi_{K^1}$. The smooth part $V_{\mathrm{sm}}$ is the submodule of vectors whose stabilizer in $G_n$ is open.

For a polynomial $F\in\mathbb{F}[X]$, let $\operatorname{Roots}(F)$ be the multiset of roots of $F$ in $\overline{\mathbb{F}}$, counted with multiplicity, after scalar extension to $\overline{\mathbb{F}}$.

<!-- lean: GlobalTheory.SerSys.TameGen.liftPoly -->
**Definition (Polynomial lifting).** For a map $\theta:\overline{\mathbb{F}}\to\mathbb{C}$ and a polynomial $F\in\mathbb{F}[X]$, define

$$
\operatorname{Lift}_\theta(F)=\prod_{\alpha\in\operatorname{Roots}(F)}(X-\theta(\alpha))\in\mathbb{C}[X].
$$

The product is taken over the multiset of roots.

<!-- lean: GlobalTheory.SerSys.TameGen.IsSC -->
**Definition (Supercuspidal global data).** A global datum $\varrho=(n,\pi)$ is called supercuspidal, written $\mathrm{SC}$, if $n>0$, the representation $\pi$ is irreducible, and $\pi$ is supercuspidal.

<!-- lean: GlobalTheory.SerSys.TameGen.Inflates -->
**Definition (Inflation).** Let $\pi$ be a representation of $G_n$ on $V$ and let $\tau$ be a finite-dimensional complex representation of $\overline{G}_n$. We say that $\pi$ inflates $\tau$ if there is a nonzero $\mathbb{C}$-linear map $\phi:\tau\to V$ such that, for every $k\in K_n$ and every $w\in\tau$,

$$
\phi\bigl(\tau(\overline{k})w\bigr)=\pi(k)\phi(w),
$$

where $\overline{k}$ is the image of $k$ under reduction modulo $p$.

Given global representation data $\varrho=(n,\pi)$, $\varrho_1=(a,\sigma)$, and $\varrho_2=(b,\tau)$ on spaces $V,W,W'$, we say that $\varrho$ maps to the product of $\varrho_1$ and $\varrho_2$ if $n=a+b$ and there exist unramified characters $\nu_1,\nu_2:Q^\times\to\mathbb{C}^\times$ (trivial on $Z^\times$) and a nonzero $\mathbb{C}$-linear map $\Lambda:V\to W\otimes_{\mathbb{C}} W'$ such that for every block upper-triangular $p\in G_n$ with $a\times a$ top-left block $x\in G_a$ and $b\times b$ bottom-right block $y\in G_b$ and every $v\in V$, $\Lambda(\pi(p)v)=\nu_1(\det x)\nu_2(\det y)(\sigma(x)\otimes\tau(y))(\Lambda v)$. The parabolic-induction chain relation $\operatorname{InInd}(\varrho,\Lambda)$ between a datum $\varrho$ and a list $\Lambda$ of data is defined inductively: (i) $\operatorname{InInd}(\varrho,[])$ whenever $n=0$ and $\pi$ is irreducible; (ii) $\operatorname{InInd}(\varrho,\varrho_2::\Lambda')$ whenever $\varrho$ and $\varrho_2$ are irreducible, $\operatorname{InInd}(\varrho_1,\Lambda')$, and $\varrho$ maps to the product of $\varrho_1$ and $\varrho_2$.

A system of idempotents $\mathcal S$ assigns to each $n\ge 0$ and each $F\in\mathbb{F}[X]$ a central idempotent $e_n(F)\in\mathbb{C}[\overline{G}_n]$ such that: (i) $e_n(F)e_n(F')=0$ for $F\ne F'$; (ii) if $e_n(F)\ne 0$, then $F$ is monic of degree $n$ with nonzero constant term; (iii) for each $n$, there is a finite set $T\subset\mathbb{F}[X]$ with $\sum_{F\in T}e_n(F)=1$; and (iv) for $n=a+b$, $F,F'\in\mathbb{F}[X]$, any representation $\rho$ of $\overline{G}_n$, and any vector $v$ fixed by the unipotent radical of the standard $(a,b)$-parabolic and by the embedded idempotents $\sum_{x\in\overline{G}_a}e_a(F)_x\,\rho(\operatorname{diag}(x,1))$ and $\sum_{y\in\overline{G}_b}e_b(F')_y\,\rho(\operatorname{diag}(1,y))$, the idempotent $e_n(FF')$ fixes $v$. We say that $\mathcal S$ has nonzero action for a polynomial $F$ on a representation $\pi$ of $G_n$ if there exists $v\in V^{K^1}$ such that $e_n(F)$ acts on $v$, through the quotient representation $\pi_{K^1}$, by a nonzero vector.

<!-- lean: GlobalTheory.SerSys.TameGen.SupportCompat -->
**Definition (Support compatibility).** Let $LP$ be an arbitrary type, let $r:\mathcal R\to LP$ be a recording map, and let $\Phi:LP\to\mathbb{C}[X]$ be a polynomial-valued invariant. The pair $(\Phi,r)$ is support-compatible if for every irreducible smooth global datum $\varrho=(n,\pi)$ there is an induction chain $\Lambda$ for $\varrho$ such that every member of $\Lambda$ is supercuspidal and

$$
\Phi(r(\varrho))=\prod_{\omega\in\Lambda}\Phi(r(\omega)).
$$

Thus the invariant of an irreducible smooth representation factors over its supercuspidal support.

For a representation $\tau$ of $\overline{G}_N$, cuspidality means that no nonzero vector is fixed by the unipotent radical of any proper standard parabolic subgroup. Equivalently, for every nonconstant monotone block function $b:\{1,\dots,N\}\to\mathbb{N}$, any vector fixed by the unipotent radical $U_b$ is zero.

<!-- lean: GlobalTheory.SerSys.TameGen.DepthZeroCuspidal -->
**Definition (Depth-zero cuspidal condition).** The depth-zero cuspidal condition holds if for every supercuspidal global datum $\varrho=(n,\pi)$ with $V^{K^1}\ne 0$, the representation $\pi_{K^1}$ of $\overline{G}_n$ on $V^{K^1}$ is cuspidal.

<!-- lean: GlobalTheory.SerSys.TameGen.Pinned -->
**Definition (Pinned data).** Let $\mathcal S$ be a system of idempotents, let $\theta:\overline{\mathbb{F}}\to\mathbb{C}$ be a map, let $r:\mathcal R\to LP$ be a recording map, and let $\Phi:LP\to\mathbb{C}[X]$ be an invariant. The data $(\mathcal S,\theta,\Phi,r)$ are pinned if for every supercuspidal datum $\varrho=(n,\pi)$, every simple finite-dimensional cuspidal representation $\tau$ of $\overline{G}_n$, and every polynomial $F\in\mathbb{F}[X]$, the following holds: if $\pi$ inflates $\tau$ and the idempotent $e_n(F)$ acts as the identity on $\tau$, then

$$
\Phi(r(\varrho))=\operatorname{Lift}_\theta(F).
$$

<!-- lean: GlobalTheory.SerSys.TameGen.liftPoly_one -->
**Lemma (Lifting one).** For every map $\theta:\overline{\mathbb{F}}\to\mathbb{C}$,

$$
\operatorname{Lift}_\theta(1)=1.
$$

Indeed, the constant polynomial $1$ has no roots, so the product is empty.

<!-- lean: GlobalTheory.SerSys.TameGen.liftPoly_mul -->
**Lemma (Lifting products).** For every map $\theta:\overline{\mathbb{F}}\to\mathbb{C}$ and nonzero polynomials $F,F'\in\mathbb{F}[X]$,

$$
\operatorname{Lift}_\theta(FF')=\operatorname{Lift}_\theta(F)\operatorname{Lift}_\theta(F').
$$

The nonzero hypotheses ensure that the multiset of roots of $FF'$ is the sum of the multisets of roots of $F$ and $F'$.

<!-- lean: GlobalTheory.SerSys.TameGen.Has.monic -->
**Lemma (Monicity of a polynomial supporting a nonzero vector).** Let $\mathcal S$ be a system of idempotents, let $\pi$ be a representation of $G_n$, and let $F\in\mathbb{F}[X]$. If there is a principal congruence fixed vector $v$ such that $e_n(F)v\ne 0$, then $F$ is monic. Indeed, the nonzero action forces $e_n(F)\ne 0$, and the labelling axiom for the system of idempotents then gives that $F$ is monic.

<!-- lean: GlobalTheory.SerSys.TameGen.exists_simple -->
**Lemma (A central idempotent selects a simple subrepresentation).** Let $\Gamma$ be a finite group, let $\sigma$ be a complex representation of $\Gamma$ on $W$, and let $\varepsilon$ be a central element of the complex group algebra of $\Gamma$. Suppose $w\in W$ is nonzero and $\varepsilon w=w$. Then there exist a simple finite-dimensional complex representation $\tau$ of $\Gamma$ and an injective $\Gamma$-equivariant linear map $\phi:\tau\to W$ such that $\varepsilon$ acts as the identity on $\tau$.

The proof chooses a nonzero finite-dimensional invariant subspace on which $\varepsilon$ acts as the identity and which has minimal dimension. Minimality forces irreducibility; centrality of $\varepsilon$ is used to see that the orbit of $w$ is fixed by $\varepsilon$.

<!-- lean: GlobalTheory.SerSys.TameGen.exists_simple_of_has -->
**Lemma (Simple factor in the principal congruence fixed space).** Let $\mathcal S$ be a system of idempotents, let $\pi$ be a representation of $G_n$, and let $F\in\mathbb{F}[X]$. If $e_n(F)$ acts nontrivially on some principal congruence fixed vector, then there exist a simple finite-dimensional representation $\tau$ of $\overline{G}_n$ and an injective $\overline{G}_n$-equivariant linear map

$$
\phi:\tau\to V^{K^1}
$$

such that $e_n(F)$ acts as the identity on $\tau$. Here $V^{K^1}$ carries the representation $\pi_{K^1}$.

The proof applies the preceding finite-group lemma to the finite group $\overline{G}_n$, the representation $\pi_{K^1}$, the central idempotent $e_n(F)$, and the vector $e_n(F)v$, where $v$ is a principal congruence fixed vector with $e_n(F)v\ne 0$. The idempotence of $e_n(F)$ gives $e_n(F)(e_n(F)v)=e_n(F)v$.

<!-- lean: GlobalTheory.SerSys.TameGen.ine_eq_of_isSC -->
**Theorem (Invariant on supercuspidal data).** Let $\mathcal S$ be a system of idempotents, let $\theta:\overline{\mathbb{F}}\to\mathbb{C}$, let $r:\mathcal R\to LP$, and let $\Phi:LP\to\mathbb{C}[X]$. Assume the depth-zero cuspidal condition and the pinning condition. If $\varrho=(n,\pi)$ is supercuspidal and $F\in\mathbb{F}[X]$ is a polynomial whose idempotent acts nontrivially on a principal congruence fixed vector, then

$$
\Phi(r(\varrho))=\operatorname{Lift}_\theta(F).
$$

The proof uses the simple factor lemma to obtain a simple representation $\tau$ of $\overline{G}_n$ and an injective equivariant map into $V^{K^1}$. Since the idempotent acts nontrivially, $V^{K^1}\ne 0$. The depth-zero cuspidal condition therefore gives that $\pi_{K^1}$ is cuspidal. Injectivity transfers cuspidality to $\tau$. The pinning condition then applies to $\tau$ and $F$, giving the desired identity.

<!-- lean: GlobalTheory.SerSys.TameGen.ine_eq_of_has -->
**Theorem (Factorization for smooth irreducible representations).** Let $\mathcal S$ be a system of idempotents, let $\theta:\overline{\mathbb{F}}\to\mathbb{C}$, let $r:\mathcal R\to LP$, and let $\Phi:LP\to\mathbb{C}[X]$. Assume support compatibility, the depth-zero cuspidal condition, and the pinning condition. Let $\varrho=(n,\pi)$ be an irreducible smooth global datum and let $F\in\mathbb{F}[X]$. If the idempotent $e_n(F)$ acts nontrivially on some principal congruence fixed vector, then

$$
\Phi(r(\varrho))=\operatorname{Lift}_\theta(F).
$$

The proof uses support compatibility to write $\Phi(r(\varrho))$ as a product over an induction chain of supercuspidal data. A standard induction-chain factorization theorem expresses $F$ as a product of polynomials $F_1,\dots,F_m$, one for each member of the chain, with the property that the corresponding idempotent acts nontrivially on a principal congruence fixed vector for that member. The supercuspidal theorem gives the identity for each factor. The product formula for $\operatorname{Lift}_\theta$ multiplies the factors; monicity from the idempotent-labelling lemma ensures the relevant polynomials are nonzero, so the product formula applies.

Before the next definition, recall that a label datum $\mathcal L=(\theta_{\mathcal L},(\gamma_d)_{d\ge 1})$ for $p$ consists of a monoid homomorphism $\theta_{\mathcal L}:\overline{\mathbb{F}}\to\mathbb{C}$ that is injective on nonzero elements, together with elements $\gamma_d\in\overline{\mathbb{F}}$ for $d\ge 1$ such that $\gamma_d$ has order $p^d-1$ and $\gamma_{de}^{(p^{de}-1)/(p^d-1)}=\gamma_d$ for all $d,e>0$. Set $\Theta_{\mathcal L,d}(x,z)=\theta_{\mathcal L}(x)^k$ if $z=\gamma_d^k$ for some $k\in\mathbb{N}$ (choosing a witness $k$) and $0$ otherwise. A polynomial $P\in\mathbb{F}[X]$ is a prime label of degree $d$ if it is monic, irreducible, of degree $d$, with nonzero constant term. A function $\chi:\overline{G}_d\to\mathbb{C}$ is a cuspidal character if $d>0$, $\chi$ is the character of a simple finite-dimensional complex representation of $\overline{G}_d$, and for every $0<a<d$, $p^{-a(d-a)}\sum_{x\in U_{b_{d,a}}}\chi(x)=0$ (where $U_{b_{d,a}}$ is the two-block unipotent radical defined below). We say that $\chi$ is cuspidal of label $P$ (with respect to $\mathcal L$) if $P$ is a prime label of degree $d$, $\chi$ is cuspidal, and for every root $x\in\overline{\mathbb{F}}$ of $P$, every $y\in\overline{G}_d$ with irreducible characteristic polynomial, and every root $z\in\overline{\mathbb{F}}$ of that characteristic polynomial,

$$
\chi(y)=(-1)^{d-1}\sum_{i=0}^{d-1}\Theta_{\mathcal L,d}(x,z^{p^i}).
$$

<!-- lean: GlobalTheory.SerSys.TameGen.TameParam -->
**Definition (Tame parameter condition).** Let $\mathcal L$ be a label datum, let $r:\mathcal R\to LP$, and let $\Phi:LP\to\mathbb{C}[X]$. The tame parameter condition holds if for every supercuspidal datum $\varrho=(n,\pi)$, every finite-dimensional representation $\tau$ of $\overline{G}_n$, and every polynomial $P\in\mathbb{F}[X]$, the following holds: if the character of $\tau$ is cuspidal of label $P$ and $\pi$ inflates $\tau$, then

$$
\Phi(r(\varrho))=\operatorname{Lift}_{\theta_{\mathcal L}}(P).
$$

<!-- lean: GlobalTheory.SerSys.TameGen.LabelsCusp -->
**Definition (Label separation for cuspidal representations).** Let $\mathcal S$ be a system of idempotents and let $\mathcal L$ be a label datum. Label separation holds if for every $d\ge 0$, every finite-dimensional representation $\tau$ of $\overline{G}_d$, and every polynomial $P\in\mathbb{F}[X]$, whenever the character of $\tau$ is cuspidal of label $P$, the idempotent $e_d(P)$ acts nontrivially on $\tau$.

For the next lemma, let $U_b$ denote the unipotent radical of the standard parabolic subgroup determined by a block function $b$. Thus a matrix $u\in\mathrm{GL}_N(\mathbb{F})$ lies in $U_b$ exactly when $u-1$ has zero entries in positions where the block index of the row is at least the block index of the column. For $0\le a\le d$, let $b_{d,a}$ be the two-block function on $\{1,\dots,d\}$ which is $0$ on the first $a$ indices and $1$ on the remaining $d-a$ indices. Let $\mathrm{InPar}_a$ denote the condition that a $d\times d$ matrix has zero lower-left block below the first $a$ rows and columns. Let $\operatorname{tl}_a$ be the top-left $a\times a$ block and let $\operatorname{br}_{a,d-a}$ be the bottom-right $(d-a)\times(d-a)$ block.

<!-- lean: GlobalTheory.SerSys.TameGen.mem_unipRadical_iff -->
**Lemma (Membership in a two-block unipotent radical).** Let $0\le a<d$ and let $x\in\mathrm{GL}_d(\mathbb{F})$. Then $x$ lies in the unipotent radical $U_{b_{d,a}}$ if and only if the following three conditions hold:
1. the lower-left $(d-a)\times a$ block of $x$ is zero;
2. the top-left $a\times a$ block of $x$ is the identity matrix;
3. the bottom-right $(d-a)\times(d-a)$ block of $x$ is the identity matrix.

Equivalently, $x$ is block upper triangular with respect to the two-block decomposition, and its two diagonal blocks are identities.

<!-- lean: GlobalTheory.SerSys.TameGen.isCusp_character -->
**Lemma (Cuspidal representations have cuspidal characters).** Let $d>0$, let $\tau$ be a simple finite-dimensional complex representation of $\overline{G}_d$, and suppose $\tau$ is cuspidal. Then its character is a cusp form: $d>0$, the character is irreducible, and for every $0<a<d$ the normalized sum of the character over the unipotent radical of the standard parabolic with block sizes $a$ and $d-a$ vanishes.

The proof uses the cuspidality of $\tau$ to show that the sum of the operators $\tau(u)$ over the unipotent radical is zero. Taking traces gives the vanishing of the corresponding sum of character values, which is exactly the cusp condition.

Green's hypothesis is the following global assertion. For every prime $p$, every label datum $\mathcal L$ for $p$, and every $d>0$, there is a family of functions $\chi_P$ on $\overline{G}_d$, indexed by polynomials $P$, such that:
1. for every prime label $P$, the function $\chi_P$ is cuspidal of label $P$ and $\chi_P(1)=\prod_{i=1}^{d-1}(p^i-1)$;
2. the assignment $P\mapsto\chi_P$ is injective on prime labels;
3. every cuspidal character of $\overline{G}_d$ is equal to $\chi_P$ for some prime label $P$.

<!-- lean: GlobalTheory.SerSys.TameGen.pinned_of_green -->
**Theorem (Green implies pinned).** Let $\mathcal S$ be a system of idempotents, let $\mathcal L$ be a label datum, let $r:\mathcal R\to LP$, and let $\Phi:LP\to\mathbb{C}[X]$. Assume Green's hypothesis, the tame parameter condition, and label separation. Then the data $(\mathcal S,\theta_{\mathcal L},\Phi,r)$ are pinned.

The proof is as follows. Let $\varrho=(n,\pi)$ be supercuspidal, let $\tau$ be a simple finite-dimensional cuspidal representation of $\overline{G}_n$, suppose $\pi$ inflates $\tau$, and suppose $e_n(F)$ acts as the identity on $\tau$. Green's hypothesis provides a prime label $P$ such that the character of $\tau$ is $\chi_P$, hence is cuspidal of label $P$. Label separation says that $e_n(P)$ acts nontrivially on $\tau$. If $F\ne P$, orthogonality of the idempotents gives $e_n(F)e_n(P)=0$. Since $e_n(F)$ is the identity on $\tau$, this would force $e_n(P)$ to act as zero on $\tau$, a contradiction. Hence $F=P$. The tame parameter condition now gives $\Phi(r(\varrho))=\operatorname{Lift}_{\theta_{\mathcal L}}(F)$.

<!-- lean: GlobalTheory.SerSys.TameGen.ine_eq_of_has_green -->
**Theorem (Factorization under Green's hypothesis).** Let $\mathcal S$ be a system of idempotents, let $\mathcal L$ be a label datum, let $r:\mathcal R\to LP$, and let $\Phi:LP\to\mathbb{C}[X]$. Assume support compatibility, the depth-zero cuspidal condition, Green's hypothesis, the tame parameter condition, and label separation. Let $\varrho=(n,\pi)$ be an irreducible smooth global datum and let $F\in\mathbb{F}[X]$. If the idempotent $e_n(F)$ acts nontrivially on some principal congruence fixed vector, then

$$
\Phi(r(\varrho))=\operatorname{Lift}_{\theta_{\mathcal L}}(F).
$$

This follows by combining the previous theorem, which gives the pinning condition, with the factorization theorem for smooth irreducible representations.

<!-- lean: GlobalTheory.SerSys.TameGen.principalCongruenceFixedVectors_le_smoothVectors -->
**Theorem (Principal congruence fixed vectors are smooth).** For every representation $\pi$ of $G_n$ on a complex vector space $V$,

$$
V^{K^1}\subseteq V_{\mathrm{sm}}.
$$

That is, every vector fixed by the principal congruence subgroup is a smooth vector.

The proof shows that the stabilizer of such a vector contains an open neighborhood of the identity. Consider the neighborhood of the identity in $G_n$ consisting of matrices $x$ for which every entry of $x-1$ has $p$-adic norm strictly less than $1$. For such an $x$, the matrix $N=x-1$ has entries in $Z$. Then $N+1$ lies in $K_n$ and reduces to the identity modulo $p$, so $N+1\in K_n^1$. Its image under the inclusion $K_n\hookrightarrow G_n$ is exactly $x$. Since the vector is fixed by $K_n^1$, it is fixed by $x$. Thus the stabilizer contains an open neighborhood of the identity and is open.

<!-- lean: GlobalTheory.SerSys.TameGen.isSmooth_of_fixK1 -->
**Theorem (Nonzero principal congruence fixed vectors imply smoothness).** Let $\pi$ be an irreducible representation of $G_n$. If $V^{K^1}\ne 0$, then $\pi$ is smooth.

The proof uses the fact that the smooth part $V_{\mathrm{sm}}$ is an invariant submodule. Since $\pi$ is irreducible, $V_{\mathrm{sm}}$ is either $0$ or $V$. If it were $0$, the previous theorem would give $V^{K^1}\subseteq 0$, contradicting $V^{K^1}\ne 0$. Hence $V_{\mathrm{sm}}=V$, so every vector is smooth.

For a character $\chi:\mathbb{F}^\times\to\mathbb{C}^\times$, let $\widetilde\chi:Q^\times\to\mathbb{C}^\times$ be the tame character obtained by taking the unit part of an element of $Q^\times$, reducing it modulo $p$, and applying $\chi$. Let $\pi_\chi$ be the one-dimensional representation of $G_1=Q^\times$ on $\mathbb{C}$ given by $g\mapsto\widetilde\chi(g)$. The resulting global datum is $(1,\pi_\chi)$.

<!-- lean: GlobalTheory.SerSys.TameGen.isSC_tameRep -->
**Theorem (Tame characters are supercuspidal).** For every character $\chi:\mathbb{F}^\times\to\mathbb{C}^\times$, the global datum $(1,\pi_\chi)$ is supercuspidal and has nonzero principal congruence fixed vectors.

The dimension is $1>0$, and the representation is clearly irreducible. It has a nonzero vector fixed by $K_1^1$, because the tame character is trivial on $1+pZ$. The previous theorem then gives smoothness. For supercuspidality, note that $G_1=Q^\times$ is abelian, so every element is central. Given a vector and a smooth dual element, one may take the compact set $D=\{1\}$ and write any $g$ as $g\cdot 1$ with $g$ central.

<!-- lean: GlobalTheory.SerSys.TameGen.inflates_tameRep -->
**Theorem (Tame characters are inflated from the residue field).** For every character $\chi:\mathbb{F}^\times\to\mathbb{C}^\times$, the representation $\pi_\chi$ of $G_1$ inflates the one-dimensional representation of $\overline{G}_1=\mathbb{F}^\times$ on $\mathbb{C}$ given by $x\mapsto\chi(\det x)$.

The intertwining map is the identity on $\mathbb{C}$. For $k\in K_1=Z^\times$, the reduction of $k$ modulo $p$ is its residue class, and the tame character of $k$ is exactly $\chi$ evaluated at that residue class. Hence the identity map intertwines the finite and $p$-adic actions.

<!-- lean: GlobalTheory.SerSys.TameGen.ine_eq_of_has' -->
**Theorem (Factorization without a separate smoothness hypothesis).** Let $\mathcal S$ be a system of idempotents, let $\theta:\overline{\mathbb{F}}\to\mathbb{C}$, let $r:\mathcal R\to LP$, and let $\Phi:LP\to\mathbb{C}[X]$. Assume support compatibility, the depth-zero cuspidal condition, and the pinning condition. Let $\varrho=(n,\pi)$ be an irreducible global datum and let $F\in\mathbb{F}[X]$. If the idempotent $e_n(F)$ acts nontrivially on some principal congruence fixed vector, then

$$
\Phi(r(\varrho))=\operatorname{Lift}_\theta(F).
$$

Indeed, the nontrivial action supplies a nonzero principal congruence fixed vector, so $V^{K^1}\ne 0$. By the theorem above, the irreducible representation $\pi$ is smooth. The smooth factorization theorem then applies and gives the identity.
