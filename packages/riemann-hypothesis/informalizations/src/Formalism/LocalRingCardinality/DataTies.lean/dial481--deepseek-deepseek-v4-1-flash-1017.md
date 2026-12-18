---
module: "src/Formalism/LocalRingCardinality/DataTies.lean"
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

The module defines three compatibility properties for a large arithmetic–analytic configuration $D$: a measure-scaling tie, a formal-degree normalization tie, and a twisted covering-pair property. It then bundles these with a base-period condition, a Galois condition on the base field, and a finite-type occurrence condition into a tie package. Finally, it defines a good-row condition for all finite-type parameters. The only theorem is a direct implication: if the twisted local data cover all split places, then the twisted covering-pair property holds. The proof simply extracts the first local embedding alternative supplied by the covering hypothesis.

## Setup and notation

Let $D$ be a configuration. It contains a rank datum with natural numbers $\kappa,m$ (with $m$ even and $m\ge 2$); we set $r_S=m/2-1$ and $r=\kappa+m-1$. It also contains a row field $L$, an intermediate field $K_0$, a finite set of parameters $\mathcal T$, a base tuple $\mu_0$, a finite place set $\mathcal P$ with valuation $v_w$ on $L$ for each $w\in\mathcal P$, and a map $w\mapsto \mu(w)$ into the tuple set. For each $\tau\in\mathcal T$, the configuration gives an HC parameter with vectors $v_\tau$ of length $\kappa-1$ and $b_\tau$ of length $m$, and a real number $\delta_D(\tau)$.

The configuration further provides:

- a positive scaling factor $c_D(n,\varepsilon)$ for every natural number $n$ and sign vector $\varepsilon\in\{\mathrm{true},\mathrm{false}\}^n$;
- for each pair of natural numbers $(P,Q)$, a Haar measure $\nu_D(P,Q)$ on the indefinite unitary group $U(P,Q)$ equipped with its Borel $\sigma$-algebra (normalized to be a probability measure when $Q=0$);
- a twisted local index set $\mathcal I$, with residue characteristic $\ell_\iota$ for $\iota\in\mathcal I$, a coefficient ring $O_\iota$, and two embeddings $j_\iota,j'_\iota:K_0\to\operatorname{Frac}(O_\iota)$;
- two finite-dimensional complex inner product spaces $EE$ and $EE_0$ of dimensions $D_{\mathrm{rows}}$ and $D_0$, respectively, together with a finite-type set $\Phi$ and maps $\mathrm{ft}:\{1,\ldots,D_{\mathrm{rows}}\}\to\Phi$ and $\mathrm{ft}_0:\{1,\ldots,D_0\}\to\Phi$;
- two host primes $\gamma_0,\gamma_1$, finite index sets $\mathcal V_0,\mathcal V_1$, for each $k\in\{0,1\}$ a character table $\chi_k:\mathcal V_k\times\{0,\ldots,m-1\}\to(\mathbb Z/\gamma_k\mathbb Z)^\times$, and for each finite-type parameter $\sigma\in\Phi$ and each $k\in\{0,1\}$ a polynomial family $\mathrm{lab}_{k,\sigma}:\mathcal V_k\to\mathbb Z/\gamma_k\mathbb Z[X]$.

For a sign vector $\varepsilon$ on $n$ coordinates, let $J_\varepsilon$ be the diagonal matrix with diagonal entry $1$ where $\varepsilon$ is true and $-1$ where it is false. Let $UJ_\varepsilon$ be the subgroup of $GL_n(\mathbb C)$ consisting of matrices $G$ satisfying $G^*J_\varepsilon G=J_\varepsilon$, equipped with its Haar measure $\mu_G^\varepsilon$. For natural numbers $P,Q$, let $J_{P,Q}=\operatorname{diag}(I_P,-I_Q)$ and let $U(P,Q)$ be the indefinite unitary group of matrices $G\in GL_{P+Q}(\mathbb C)$ satisfying $G^*J_{P,Q}G=J_{P,Q}$. We write $\mathrm{mat}(G)$ for the underlying $(P+Q)\times(P+Q)$ complex matrix of $G\in U(P,Q)$ and $\mathrm{umat}(a)$ for the underlying $n\times n$ complex matrix of $a\in UJ_\varepsilon$.

<!-- lean: Formalism.BasicNotions.cdScaleTie -->
**Definition (Measure-scaling tie).** For a configuration $D$, the measure-scaling tie is the following property. Let $n$ be a natural number, let $\varepsilon\in\{\mathrm{true},\mathrm{false}\}^n$ be a sign vector, let $P,Q$ be natural numbers, and let $e:\{1,\ldots,P\}\sqcup\{1,\ldots,Q\}\to\{1,\ldots,n\}$ be a bijection such that $\varepsilon(e(\alpha))=\mathrm{true}$ for all $\alpha\in\{1,\ldots,P\}$ and $\varepsilon(e(\beta))=\mathrm{false}$ for all $\beta\in\{1,\ldots,Q\}$. Then for every measurable subset $A\subset UJ_\varepsilon$,
$$
\bigl(c_D(n,\varepsilon)\mu_G^\varepsilon\bigr)(A)
=
\nu_D(P,Q)\Bigl(\bigl\{G:\ \exists a\in A,\ \mathrm{umat}(a)=\operatorname{reindex}_{e,e}(\mathrm{mat}(G))\bigr\}\Bigr).
$$
Here $\operatorname{reindex}_{e,e}$ reindexes rows and columns of a matrix by $e$.

For the next definition we use two standard representation-theoretic conditions. Let $\varepsilon$ be a sign vector and $\lambda$ a real vector on the same number of coordinates, and let $K_\varepsilon\subseteq UJ_\varepsilon$ be the maximal compact subgroup of block-diagonal unitary matrices preserving the $+1$ and $-1$ eigenspaces of $J_\varepsilon$. Given a unitary representation $\varrho$ of $UJ_\varepsilon$ on a complex Hilbert space $H$, a $K$-type of highest weight $\mu\in\mathbb R^n$ is a finite-dimensional irreducible $K_\varepsilon$-invariant subspace $S\subseteq H$ that contains a nonzero weight vector of weight $\mu$ for the diagonal torus of $K_\varepsilon$ and whose weights are all dominated by $\mu$ in the compact root order. Define
$$
\rho_N(\varepsilon)_a=\frac12\bigl(\#\{b>a:\varepsilon_b\ne\varepsilon_a\}-\#\{b<a:\varepsilon_b\ne\varepsilon_a\}\bigr),
$$
$$
\rho_C(\varepsilon)_a=\frac12\bigl(\#\{b>a:\varepsilon_b=\varepsilon_a\}-\#\{b<a:\varepsilon_b=\varepsilon_a\}\bigr),
$$
$$
\mathrm{lowK}(\varepsilon,\lambda)_a=\lambda_a+\rho_N(\varepsilon)_a-\rho_C(\varepsilon)_a,
$$
and the shifted squared norm of a weight $\mu\in\mathbb R^n$ by
$$
\mathrm{vNormSq}(\varepsilon,\mu)=\sum_a(\mu_a+2\rho_C(\varepsilon)_a)^2.
$$
The discrete-series condition for $(\varepsilon,\lambda)$ means: $H$ is a complete nontrivial complex Hilbert space; $\varrho$ is a continuous unitary representation of $UJ_\varepsilon$ on $H$; it is irreducible; all matrix coefficients $g\mapsto\langle w,\varrho(g)v\rangle$ are square-integrable with respect to $\mu_G^\varepsilon$; $\varrho$ admits a $K$-type $S$ of highest weight $\mathrm{lowK}(\varepsilon,\lambda)$; and every $K$-type of $\varrho$ of highest weight $\mu$ satisfies $\mathrm{vNormSq}(\varepsilon,\mathrm{lowK}(\varepsilon,\lambda))\le\mathrm{vNormSq}(\varepsilon,\mu)$.
For a measure $\mu$ on $UJ_\varepsilon$, a map $\varrho$ from matrices to bounded operators on $H$, and a real number $d>0$, the formal-degree condition says that for all $v,w,v',w'\in H$, the function
$$
g\mapsto \langle w,\varrho(g)v\rangle\,\overline{\langle w',\varrho(g)v'\rangle}
$$
is integrable with respect to $\mu$, and its integral is
$$
\frac{\langle v',v\rangle\,\langle w,w'\rangle}{d}.
$$

<!-- lean: Formalism.BasicNotions.dsigTie -->
**Definition (Formal-degree normalization tie).** For a configuration $D$, the formal-degree normalization tie is the following property. Put $N_\sharp=2r_S+\kappa+1$, which equals $r=\kappa+m-1$. For $\tau\in\mathcal T$, define the sign vector $\varepsilon^\sharp\in\{\mathrm{true},\mathrm{false}\}^{N_\sharp}$ by declaring the first $\kappa-1$ entries true, and for $j=0,\ldots,m-1$ declaring the entry at position $\kappa-1+j$ true exactly when $j$ is even. Define the real vector $\lambda^\sharp_\tau\in\mathbb R^{N_\sharp}$ by concatenating $v_\tau$ of length $\kappa-1$ with $-b_\tau$ of length $m$. Let $H$ be a complex Hilbert space, let $\varrho$ be a map from $N_\sharp\times N_\sharp$ complex matrices to bounded operators on $H$, and let $d$ be a real number. If $\varrho$ satisfies the discrete-series condition for $(\varepsilon^\sharp,\lambda^\sharp_\tau)$, and if $d$ is the formal degree of $\varrho$ with respect to the scaled Haar measure $c_D(N_\sharp,\varepsilon^\sharp)\mu_G^{\varepsilon^\sharp}$, then $d=\delta_D(\tau)$.

<!-- lean: Formalism.BasicNotions.TwCoverPair -->
**Definition (Twisted covering pair).** Let $\mathcal O_{K_0}$ be the ring of integers of the intermediate field $K_0$, and let $\mathcal P$ be the finite place set of the row field $L$, with valuation $v_{w'}$ and tuple $\mu(w')$ for each $w'\in\mathcal P$, and base tuple $\mu_0$. The twisted covering-pair property is: for every prime $p$ and every height-one prime $\mathfrak w$ of $\mathcal O_{K_0}$, if $p\in\mathfrak w$ and there exists $w'\in\mathcal P$ such that $\mu(w')\ne\mu_0$ and, for every $x\in\mathcal O_{K_0}$,
$$
x\in\mathfrak w \quad\Longleftrightarrow\quad 0<v_{w'}(x),
$$
then there exists a twisted index $\iota\in\mathcal I$ such that $\ell_\iota=p$ and either
$$
\forall x\in\mathcal O_{K_0},\quad
x\in\mathfrak w
\Longleftrightarrow
\exists y\in\mathfrak m_{O_\iota},\ \operatorname{algMap}_\iota(y)=j_\iota(x),
$$
or the same statement with $j'_\iota$ in place of $j_\iota$. Here $\mathfrak m_{O_\iota}$ is the maximal ideal of $O_\iota$ and $\operatorname{algMap}_\iota:O_\iota\to\operatorname{Frac}(O_\iota)$ is the natural map.

The covering-at-split-places hypothesis is the same statement with the conclusion only the first alternative: under the same hypotheses on $p$, $\mathfrak w$, and $w'$, there exists $\iota$ with $\ell_\iota=p$ and the first displayed equivalence holding for all $x$.

<!-- lean: Formalism.BasicNotions.twCoverPair_of -->
**Theorem (Covering at split places implies the twisted covering pair).** Let $D$ be a configuration. If the twisted local data satisfy the covering-at-split-places hypothesis, then the twisted covering-pair property holds for $D$.

Proof. Assume the covering-at-split-places hypothesis. Let $p$ be a prime, let $\mathfrak w$ be a height-one prime of $\mathcal O_{K_0}$, suppose $p\in\mathfrak w$, and suppose there is $w'\in\mathcal P$ with $\mu(w')\ne\mu_0$ and $x\in\mathfrak w\iff 0<v_{w'}(x)$ for all $x\in\mathcal O_{K_0}$. By the covering hypothesis, there is a twisted index $\iota$ with $\ell_\iota=p$ and
$$
x\in\mathfrak w
\Longleftrightarrow
\exists y\in\mathfrak m_{O_\iota},\ \operatorname{algMap}_\iota(y)=j_\iota(x)
$$
for all $x\in\mathcal O_{K_0}$. Taking the same $\iota$ and choosing the left disjunct in the definition of the twisted covering-pair property gives the required conclusion. $\square$

For the tie package below, the configuration also provides a set $\mathcal W$ of words; for each word $u\in\mathcal W$, a finite-dimensional complex inner product space $\operatorname{Mu}(u)$; and for each tuple $\mu$, a finite-dimensional complex inner product space $\operatorname{Amb}(\mu)$ equipped with a linear map $\iota_\mu:\operatorname{Amb}(\mu)\to EE$ and a subspace $V_0(\mu)\subseteq\operatorname{Amb}(\mu)$. Setting $U_\mu=V_0(\mu)\cap\ker(\iota_\mu)$ and $Q_\mu=V_0(\mu)\cap U_\mu^\perp$, the restriction $\iota_\mu|_{Q_\mu}:Q_\mu\to EE$ is injective; the section map $\operatorname{sec}_\mu:EE\to\operatorname{Amb}(\mu)$ is defined by orthogonal projection onto $\iota_\mu(Q_\mu)$ followed by $(\iota_\mu|_{Q_\mu})^{-1}$. The configuration further provides complex-valued bilinear-type pairings $B_u:\operatorname{Mu}(u)\times EE\to\mathbb C$ and $\operatorname{perCol}(u,\mu,\cdot,\cdot):\operatorname{Mu}(u)\times\operatorname{Amb}(\mu)\to\mathbb C$.

<!-- lean: Formalism.BasicNotions.Ties -->
**Definition (Tie package).** A tie package for a configuration $D$ consists of the following six properties:

1. the measure-scaling tie for $D$;
2. the formal-degree normalization tie for $D$;
3. the base-period condition: for every word $u\in\mathcal W$, every $\phi\in\operatorname{Mu}(u)$, and every $x\in EE$,
$$
B_u(\phi,x)=\operatorname{perCol}(u,\mu_0,\phi,\operatorname{sec}_{\mu_0}(x));
$$
4. the twisted covering-pair property for $D$;
5. the base field $K_0$ is Galois over $\mathbb Q$;
6. every finite-type parameter $\pi\in\Phi$ occurs either in the image of $\mathrm{ft}$ or in the image of $\mathrm{ft}_0$.

For the final definition, let $N$ be a natural number, let $\wp$ be a prime, let $\mathcal V$ be a finite set, let $f:\mathcal V\to\mathbb Z/\wp\mathbb Z[X]$, and let $\chi:\mathcal V\times\{0,\ldots,m-1\}\to(\mathbb Z/\wp\mathbb Z)^\times$. Let $F_\wp$ be an algebraic closure of $\mathbb Z/\wp\mathbb Z$. For $v\in\mathcal V$, write $f_v=f(v)$ and let $\operatorname{roots}(f_v)$ be the multiset of roots of $f_v$ in $F_\wp$. For a prime $\ell$, the prime-to-$\ell$ part of an element $x\in F_\wp^\times$ is the unique element $y$ in the cyclic subgroup generated by $x$ whose order is coprime to $\ell$ and such that $x=yz$ for some $z$ in that cyclic subgroup of $\ell$-power order. Let $B(N,\wp)$ be the set consisting of $\wp$ and all primes $\ell$ for which there is an integer $s$ with $1\le s\le N$ and
$$
\wp^s<\ell^{4v_\ell(\wp^s-1)},
$$
where $v_\ell$ is the $\ell$-adic valuation. The cyclotomic-norm goodness condition $\mathrm{IsGood}(N,\wp,f,\chi)$ means:

- each $f_v$ is monic of degree $N$ with nonzero constant term and is squarefree;
- for every prime $\ell\notin B(N,\wp)$ and all roots $x,y\in\operatorname{roots}(f_v)$, if their prime-to-$\ell$ parts are equal, then $x=y$;
- for every prime $\ell\ne\wp$, every $v$, every $j$, and every $x\in\operatorname{roots}(f_v)$, the prime-to-$\ell$ part of $x$ is not equal to the prime-to-$\ell$ part of $\chi_{v,j}$;
- for every integer $a$ with $1\le a$ and $2a\le N$, there is $v$ such that $f_v$ has no factor of degree $a$;
- there are $v$ and an irreducible factor $q$ of $f_v$ such that $q$ has prime degree, $N<2\deg q$, and $\deg q+3\le N$.

<!-- lean: Formalism.BasicNotions.GoodFTAll -->
**Definition (Good finite-type rows).** For a configuration $D$, the good finite-type rows property is: for every finite-type parameter $\sigma\in\Phi$, and for both $k\in\{0,1\}$, the polynomial family $\mathrm{lab}_{k,\sigma}$ together with the character table $\chi_k$ satisfies $\mathrm{IsGood}(r,\gamma_k,\mathrm{lab}_{k,\sigma},\chi_k)$, and the same polynomial family together with the inverse character table $\chi_k^{-1}$ also satisfies $\mathrm{IsGood}(r,\gamma_k,\mathrm{lab}_{k,\sigma},\chi_k^{-1})$. Here $r=\kappa+m-1$, $\gamma_0,\gamma_1$ are the two host primes, $\mathrm{lab}_{k,\sigma}:\mathcal V_k\to\mathbb Z/\gamma_k\mathbb Z[X]$, and $\chi_k:\mathcal V_k\times\{0,\ldots,m-1\}\to(\mathbb Z/\gamma_k\mathbb Z)^\times$.
