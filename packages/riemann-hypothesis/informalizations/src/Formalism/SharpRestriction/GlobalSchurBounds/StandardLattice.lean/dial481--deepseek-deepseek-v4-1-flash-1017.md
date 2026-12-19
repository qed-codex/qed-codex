---
module: "src/Formalism/SharpRestriction/GlobalSchurBounds/StandardLattice.lean"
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

This module sets up a large-scale reduction for a global Kudla–Rallis type mass and lattice theorem. The central proved assembly results are:

- **Theorem (assembly of the global statement).** Assuming the integrality, mass–volume, representation-theoretic, Chern-theta, section-B, and irreducibility inputs, one obtains the global statement $\mathrm{Stmt}$ for a fixed parameter package, level datum, scale, and constants $C_3,C_0,C$.
- **Theorem (assembly of the family statement).** Under the corresponding family-level inputs and a fixed real constant $C_3$, one obtains the family statement $\mathrm{KudlaFamilyStatement}$.

The module also proves several concrete auxiliary facts: a Vandermonde product identity, the identification of a formal degree with a Vandermonde quotient, the deduction of the standard mass-ratio identity from the general Siegel mass-ratio statement, the computation of a level rank from trivial stabilisers, and two family tie facts identifying two formal degree parameters with their explicit standard-lattice expressions. Most of the remaining declarations are named propositions encoding intermediate stages; they are stated, not proved, in this module.

## Notation and standing objects

For a number field $F$ we write $A_F$ for its adele ring, $A_{F,\infty}$ for the infinite part, $A_{F,\mathrm{fin}}$ for the finite part, and $F_v$ for the completion at a finite place $v$. For a finite extension $E/F$ with an $F$-algebra involution $\sigma$ and a Hermitian matrix $J$, we write $G_J$ for the corresponding unitary group over $A_F\otimes_F E$. We write $G_{J,\mathrm{fin}}$ for the finite-level subgroup used in fundamental-domain statements, and $G_{J,x}$ for the stabiliser of a tuple $x$. A CM extension $(F,E,\sigma)$ means that $F$ is totally real, $E$ is totally complex, $[E:F]=2$, and $\tau(\sigma(x))=\overline{\tau(x)}$ for every complex embedding $\tau:E\to\mathbb C$; a matrix $J\in M_M(E)$ is Hermitian nondegenerate if $\sigma(J_{ji})=J_{ij}$ for all $i,j$ and $\det J\ne 0$. Associated to $(\sigma,J)$ are the Hermitian form $h_E(x,y)=\sum_{i,j}\sigma(x_i)J_{ij}y_j$ on $E^M$ and, for an $n$-tuple $X=(X_0,\dots,X_{n-1})$ in $(E^M)^n$, the Gram matrix $\mathrm{gram}_E(X)\in M_n(E)$ with entries $\mathrm{gram}_E(X)_{ab}=h_E(X_a,X_b)$. For any commutative $F$-algebra $R$ (such as $A_F$, $A_{F,\infty}$, or $F_v$), base change via $\mathrm{id}_R\otimes\sigma$ yields the Hermitian form $h_R$ on $(R\otimes_F E)^M$, the quadratic map $q_R(x)=\frac12\operatorname{Tr}_{R\otimes_F E/R}\bigl(h_R(x,x)\bigr)\in R$, and the Gram map $\mathrm{gram}_R(X)_{ab}=h_R(X_a,X_b)$.

An *admissible additive character* $\psi$ of $A_F$ (written $\mathrm{IsCharAF}_F(\psi)$) is a continuous homomorphism $\psi:A_F\to\mathbb C^\times$ with $|\psi(x)|=1$ for all $x\in A_F$, $\psi(a)=1$ for all $a\in F$, and $\psi\not\equiv 1$. On a topological abelian group $V$ with a complex pairing $\chi:V\times V\to\mathbb C$, a measure $\mu$ on $V$ is *self-dual* with respect to $\chi$ (written $\mathrm{SelfDual}(\mu,\chi)$) if $\mu$ is an additive Haar measure on $V$ and, for every continuous compactly supported $\Phi:V\to\mathbb C$ whose Fourier transform $y\mapsto \int_V \Phi(x)\chi(x,y)\,d\mu(x)$ is $\mu$-integrable, the inversion identity $\int_V\bigl(\int_V \Phi(x)\chi(x,y)\,d\mu(x)\bigr)\chi(y,z)\,d\mu(y)=\Phi(-z)$ holds for all $z\in V$. Given a measure $\mu$ on a measurable space $G$ and a subset $\mathfrak F\subseteq G$, the complex mean of $f:G\to\mathbb C$ is $\operatorname{mean}_C(\mu,\mathfrak F,f)=\mu(\mathfrak F)^{-1}\int_{\mathfrak F} f\,d\mu$, and the extended-nonnegative Lebesgue mean of $f:G\to\mathbb R_{\ge 0}\cup\{\infty\}$ is $\operatorname{mean}_L(\mu,\mathfrak F,f)=\mu(\mathfrak F)^{-1}\int_{\mathfrak F}^{-} f\,d\mu\in\mathbb R_{\ge 0}\cup\{\infty\}$.

Given an $F$-basis $b$ of $E$, the archimedean size $\mathrm{size}_b(X)$ of a tuple $X\in(A_{F,\infty}\otimes_F E)^{n\times M}$ is the sum of the absolute values of all coordinates of the entries $X_{a,i}$ with respect to $b$ across all infinite places of $F$. A function $\Phi_i:(A_{F,\infty}\otimes_F E)^{n\times M}\to\mathbb C$ has *rapid decay* ($\mathrm{RapidDecay}_b(\Phi_i)$) if for every $N\in\mathbb N$ there exists $C\in\mathbb R$ such that $|\Phi_i(X)|(1+\mathrm{size}_b(X))^N\le C$ for all $X$. A finite-adelic function $\Phi_f:(A_{F,\mathrm{fin}}\otimes_F E)^{n\times M}\to\mathbb C$ and local functions $\Phi_v:(F_v\otimes_F E)^{n\times M}\to\mathbb C$ satisfy *pure finite factorisation* ($\mathrm{IsPureFin}_b(\Phi_f,(\Phi_v)_v)$) if each $\Phi_v$ is Schwartz–Bruhat (locally constant with compact support), $\Phi_v$ equals the indicator function of the local integral lattice (tuples with $b$-coordinates in $\mathcal O_{F_v}$) for all but finitely many finite places $v$, and $\Phi_f(X)=\prod_v \Phi_v(\mathrm{proj}_v(X))$ for all $X$.

Given measures $\mu$ on $V$ and $\nu$ on $X$, maps $f:V\to Y$ and $\iota:X\to Y$, and functions $\Phi:V\to\mathbb C$ and $g:X\to\mathbb C$: $g$ is a *continuous density* for $\Phi$ along $(f,\iota)$ ($\mathrm{IsContDensity}(\mu,f,\iota,\nu,\Phi,g)$) if $g$ is continuous on $X$ and $\int_{f^{-1}(\iota(S))}\Phi\,d\mu=\int_S g\,d\nu$ for every compact $S\subseteq X$; for a subset $B\subseteq X$, $g$ is a *continuous density on $B$* ($\mathrm{IsContDensityOn}(\mu,f,\iota,\nu,B,\Phi,g)$) if $g$ is continuous on $B$ and the same integral identity holds for every compact $S\subseteq B$. For subsets $U\subseteq V$ and $B\subseteq X$, a family of measures $\mathrm{fib}:X\to\mathrm{Measure}(V)$ is a *fibre family* ($\mathrm{IsFibreFamily}(\mu,f,\iota,U,\nu,B,\mathrm{fib})$) if: (i) for every $b\in X$, $\mathrm{fib}(b)$ is supported on $f^{-1}(\{\iota(b)\})\cap U$ (the complement has measure $0$); (ii) for every measurable $\varphi:V\to\mathbb R_{\ge 0}\cup\{\infty\}$, $\int_U^{-}\varphi\,d\mu=\int_X^{-}\bigl(\int_V^{-}\varphi\,d\mathrm{fib}(b)\bigr)\,d\nu(b)$; and (iii) for every continuous compactly supported $\varphi:V\to\mathbb R$ with support in $U$, $\varphi$ is $\mathrm{fib}(b)$-integrable for every $b\in B$ and $b\mapsto\int_V\varphi\,d\mathrm{fib}(b)$ is continuous on $B$.

For integers $P,Q\ge 0$, write $J_{P,Q}=\mathrm{diag}(I_P,-I_Q)$ for the $(P+Q)\times(P+Q)$ signature matrix. For a Hermitian space $W$ over $E_{\mathcal D}$ with Gram matrix $G_W$ and assigned signature function $\mathrm{sig}_W(\tau)=(p_\tau,q_\tau)$ over complex embeddings $\tau:E_{\mathcal D}\to\mathbb C$, the *signature-validity condition* $\mathrm{SigOK}(W)$ asserts that $\tau(G_W)$ has signature $(p_\tau,q_\tau)$ for every $\tau:E_{\mathcal D}\to\mathbb C$.

A parameter package is denoted $\mathcal D$. Its rank data consist of integers $k,m,r,r_S,f$ and primes $g_0,g_1$. Its host CM field is $E_{\mathcal D}$ with maximal totally real subfield $F_{\mathcal D}$ and conjugation $\sigma_{\mathcal D}$. Its word set is $\mathcal W_{\mathcal D}$ (with elements $u$) and its place-parameter set is $\mathcal T_{\mathcal D}$ (with elements $\rho$). For each word $u\in\mathcal W_{\mathcal D}$, the package supplies a zero-th class set $\mathrm{Cl}_0(u)$ with stabilisers $\mathrm{Stab}_0(u,c)$ ($c\in\mathrm{Cl}_0(u)$), a level prime $T_u$, a finite-dimensional zero-weight space $M_{u,0}$, and a real parameter $\mathrm{duStar}_u$. We write $\mathrm{StabZero}(u)$ for the condition that every $c\in\mathrm{Cl}_0(u)$ has a subsingleton stabiliser $\mathrm{Stab}_0(u,c)$. The Harish-Chandra parameter tuples at $\rho$ and $(u,\rho)$ have rational entries $v_i(\rho)$, $b_j(\rho)$ and $u_i(u,\rho)$, respectively, and $d_\sigma(\mathcal D,\rho)\in\mathbb R$ is the formal-degree parameter assigned to $\rho$. Each $\rho\in\mathcal T_{\mathcal D}$ determines a host place $\pi_{\mathcal D}(\rho)$ and a complex embedding $\tau_{\mathcal D,\rho}:E_{\mathcal D}\to\mathbb C$. The package also carries a host top-place set $\mathcal T_{\mathrm{top}}(\mathcal D)$, a real archimedean parameter $v_{\mathcal D}$, a volume functional $\mathrm{vol}_{\mathcal D}(W)$ on Hermitian spaces $W$ over $E_{\mathcal D}$ (with standard space $Y_0$ and $\mathrm{vol}_{Y_0}(\mathcal D):=\mathrm{vol}_{\mathcal D}(Y_0)$), a real parameter $D^*_{\mathcal D}$, compact-dual Haar measures $\mathrm{cd}_{\mathcal D}(P,Q)$ on $U(P,Q)$, and Haar-measure scaling constants $c_{\mathrm{cd}}(n,\varepsilon)\in\mathbb R_{\ge 0}$ for sign vectors $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$.

A level datum for $\mathcal D$ is denoted $\mathcal L$. For each word $u\in\mathcal W_{\mathcal D}$, it assigns a level subgroup $U_u$, class representatives $y_u(c)$ ($c\in\mathrm{Cl}_0(u)$), and a pro-group condition $\mathrm{ProG}(\mathcal L,u)$.

A scale datum is denoted $\mathrm{sc}$. It consists of a real scale $x_{\mathrm{sc}}>1$ and an exponent $\varepsilon_{\mathrm{sc}}\in(0,1/52)$, with derived quantities $L_{\mathrm{sc}}=x_{\mathrm{sc}}^{\varepsilon_{\mathrm{sc}}}$, $b_{\mathrm{sc}}=\exp(L_{\mathrm{sc}})$, and $a_{\mathrm{sc}}=x_{\mathrm{sc}}\,b_{\mathrm{sc}}$.

For a Hermitian lattice we write $\mathrm{mass}(h,L)$ for its mass. The standard rank-$M$ lattice over a number field $K$ is $\mathrm{stdLat}(K,M)$, and its standard Hermitian form is $\mathrm{stdForm}(K,M)$. The standard mass over $\mathcal D$ is
\[
\mathrm{massI}_{\mathcal D}(M)
=
\mathrm{mass}\bigl(\mathrm{stdForm}(E_{\mathcal D},M),\mathrm{stdLat}(E_{\mathcal D},M)\bigr).
\]
The explicit right-hand side of the Hermitian mass-ratio formula is written $\mathrm{RHS}_K(M)=\mathrm{massRatioRightSide}(K,M)$. The Euler product in the mass formula is $l_\eta(K,M)=\mathrm{lValEta}(K,M)$, and $f_{\deg}(K)$ is the number of infinite places of $K$. We write $\zeta_R(M)=\sum_{n\ge0}(n+1)^{-M}$ and $\mathrm{facProd}(N)=\prod_{i=0}^{N-1}i!$.

For a sequence $\lambda$ of length $N$, set
\[
\mathrm{vand}(\lambda)=\prod_{a<b}(\lambda_a-\lambda_b),
\qquad
\mathrm{dimV}(\lambda)=\frac{\mathrm{vand}(\lambda)}{\mathrm{facProd}(N)}.
\]
For a sign vector $s:\mathrm{Fin}(N)\to\mathrm{Bool}$, let $n_+(s)$ and $n_-(s)$ be the numbers of true and false entries. Set
\[
\rho_N(s,c)=
\frac{\#\{b>c:s_b\ne s_c\}-\#\{b<c:s_b\ne s_c\}}2,
\]
\[
\mathrm{dTau}(s,\lambda)=
\frac{\prod_{a<b,\ s_a=s_b}\bigl((\lambda_a+\rho_N(s,a))-(\lambda_b+\rho_N(s,b))\bigr)}
{\mathrm{facProd}(n_+(s))\mathrm{facProd}(n_-(s))},
\]
and $\mathrm{lamAbs}(\lambda)=\sup_{a,b}|\lambda_a-\lambda_b|$. For a sign vector $s$, a sequence $\lambda$, and $h\in\mathbb R$, $\mathrm{GapAtLeast}(s,\lambda,h)$ means $h\le|\lambda_a-\lambda_b|$ whenever $s_a\ne s_b$.

For $\mathcal D$, set
\[
\mathrm{rowSgn}(\mathcal D)=\mathrm{append}(\mathrm{true},\; j\mapsto (j\bmod 2=0)),
\]
\[
\mathrm{rowLam}(\mathcal D,\rho)=\mathrm{append}(i\mapsto v_i(\rho),\; j\mapsto -b_j(\rho)),
\]
and for a word $u$, $\mathrm{uColR}(\mathcal D,u,\rho)(i)=u_i(u,\rho)$. For primes $g_1,g_2$ and a family $u_{\mathrm{col}}$ of real $k$-tuples indexed by $\rho\in\mathcal T_{\mathcal D}$, set
\[
\mathrm{duStarP}(\mathcal D,g_1,g_2,u_{\mathrm{col}})=
\mathrm{massI}_{\mathcal D}(k)\,
\mathrm{idxPi}(\mathcal D,g_1,g_2)\,
\prod_\rho \mathrm{dimV}\bigl(u_{\mathrm{col}}(\rho)\bigr),
\]
and define
\[
\mathrm{duStarU}(\mathcal D,u)=
\mathrm{duStarP}\bigl(\mathcal D,g_0,g_1,\mathrm{uColR}(\mathcal D,u)\bigr)=
\mathrm{massI}_{\mathcal D}(k)\,
\mathrm{idxPi}(\mathcal D,g_0,g_1)\,
\prod_\rho \mathrm{dimV}(\mathrm{uColR}(\mathcal D,u,\rho)),
\]
\[
\mathrm{DstarD}(\mathcal D)=
\mathrm{vol}_{Y_0}(\mathcal D)\,
\mathrm{idxSig}(\mathcal D,g_0,g_1)\,
\prod_\rho d_\sigma(\mathcal D,\rho),
\]
where $\mathrm{vol}_{Y_0}(\mathcal D)=\mathrm{vol}_{\mathcal D}(Y_0)$, and
\[
\log X_u(\mathcal D)=
\frac{1}{f k}\log\frac{\mathrm{DstarD}(\mathcal D)}{\mathrm{duStarU}(\mathcal D,u)}.
\]
The quantities $\mathrm{idxColLoc}(g,k)$, $\mathrm{idxRowLoc}(g,k,m)$, $\mathrm{idxPi}(\mathcal D,g_0,g_1)$, and $\mathrm{idxSig}(\mathcal D,g_0,g_1)$ are the explicit cardinality ratios defined by
\[
\mathrm{idxLoc}(F,n,P)=\frac{|\mathrm{GL}_n(F)|}{|\{A:P(A)\}|},
\]
with
\[
\mathrm{idxColLoc}(g,k)=\mathrm{idxLoc}(\mathbb Z/g\mathbb Z,k,\mathrm{IsUnitri}),
\]
\[
\mathrm{idxRowLoc}(g,k,m)=\mathrm{idxLoc}(\mathbb Z/g\mathbb Z,k+m-1,\mathrm{IsRowLev}(k,m/2-1)),
\]
\[
\mathrm{idxPi}(\mathcal D,g_0,g_1)=
\mathrm{idxColLoc}(g_0,k)^f\,\mathrm{idxColLoc}(g_1,k)^f,
\]
\[
\mathrm{idxSig}(\mathcal D,g_0,g_1)=
\mathrm{idxRowLoc}(g_0,k,m)^f\,\mathrm{idxRowLoc}(g_1,k,m)^f.
\]
Here $\mathrm{IsUnitri}$ is the upper-unitriangular predicate on $n\times n$ matrices ($A_{ij}=0$ for $j<i$ and $A_{ii}=1$). For integers $k,r_S$ and $i\in\mathbb N$, put $\mathrm{blk}(r_S,k,i)=i$ if $i<r_S$, $r_S$ if $r_S\le i<r_S+k+1$, and $i-k$ otherwise; then $\mathrm{IsRowLev}(k,r_S)$ holds for an $n\times n$ matrix $A$ when $A_{ij}=0$ whenever $\mathrm{blk}(r_S,k,j)<\mathrm{blk}(r_S,k,i)$, $A_{ii}=1$ for all $i$, $A_{ij}=0$ whenever $\mathrm{blk}(r_S,k,i)=\mathrm{blk}(r_S,k,j)$ and $j<i$, and $A_{ij}=0$ whenever $j=r_S+k$, $i\ne j$, and $\mathrm{blk}(r_S,k,i)=r_S$. We also set
\[
\dim_N(k,m)=\#\bigl\{(i,j)\in\mathbb N^2 : 0\le i<j<k+m-1,\ \mathrm{blk}(m/2-1,k,i)\ne\mathrm{blk}(m/2-1,k,j)\bigr\}.
\]

The scale tie $\mathrm{cdScaleTie}(\mathcal D)$ asserts that for every $n$, sign vector $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, integers $P,Q$, and bijection $e:\mathrm{Fin}(P)\sqcup\mathrm{Fin}(Q)\simeq\mathrm{Fin}(n)$ matching true entries to $\mathrm{Fin}(P)$ and false entries to $\mathrm{Fin}(Q)$, the scaled Haar measure $c_{\mathrm{cd}}(n,\varepsilon)\cdot\mu_G(\varepsilon)$ on $U(\varepsilon)$ equals the compact-dual measure $\mathrm{cd}_{\mathcal D}(P,Q)$ on $U(P,Q)$ under matrix reindexing by $e$.

---

## Adelic smoothness and distribution statements

<!-- lean: Formalism.MainNotions.StandardLattice.OnH -->
**Definition (Haar measure and fundamental-domain selection).** Let $P$ be a property of a Haar measure $\mu$ on $G_J$ and a fundamental domain $\mathfrak F$ for $G_{J,\mathrm{fin}}$. The statement $\mathrm{OnH}(P)$ says that a Haar measure exists, and that for every Haar measure $\mu$ there is a fundamental domain $\mathfrak F$ such that every fundamental domain for $\mu$ satisfies $P(\mu,\mathfrak F)$.

<!-- lean: Formalism.MainNotions.StandardLattice.thSum -->
**Definition (theta sum over a set of rational tuples).** Let $\Phi$ be a function on the set of $n$-tuples of $M$-dimensional vectors over $A_F\otimes_F E$, that is, on functions $\mathrm{Fin}(n)\to\mathrm{Fin}(M)\to A_F\otimes_F E$. For a set $S$ of $n$-tuples of $M$-dimensional vectors over $E$ and $h\in G_J$, the theta sum is
\[
\sum_{X\in S}\Phi\bigl(h^{-1}\cdot \mathrm{ratTup}(X)\bigr),
\]
where $\mathrm{ratTup}$ maps an $n$-tuple of $M$-dimensional vectors over $E$ into the corresponding tuple over $A_F\otimes_F E$.

<!-- lean: Formalism.MainNotions.StandardLattice.OnSD -->
**Definition (self-dual measure package).** Let $\psi$ be an additive character of $A_F$, with infinite component $\psi_\infty:A_{F,\infty}\to\mathbb C$ and local components $\psi_v:F_v\to\mathbb C$, and write $B_R(X,Y)=\sum_{a=0}^{n-1}\operatorname{Tr}_{R\otimes_F E/R}\bigl(h_R(X_a,Y_a)\bigr)$ for the trace pairing on $(R\otimes_F E)^{n\times M}$ induced by the Hermitian form. Given a tuple length $n\in\mathbb N$, topological measurable additive abelian groups $Y_i$ and $(Y_v)_v$, kernels $\chi_i:Y_i\times Y_i\to\mathbb C$ and $\chi_v:Y_v\times Y_v\to\mathbb C$, and a property $Q$ of measure families, the statement $\mathrm{OnSD}(Q)$ says that there exist self-dual measures $\mu_i$ on $(A_{F,\infty}\otimes_F E)^{n\times M}$ (with respect to $(X,Y)\mapsto\psi_\infty(B_{A_{F,\infty}}(X,Y))$), $\nu_i$ on $Y_i$ (with respect to $\chi_i$), $\mu_v$ on $(F_v\otimes_F E)^{n\times M}$ for each $v$ (with respect to $(X,Y)\mapsto\psi_v(B_{F_v}(X,Y))$), and $\nu_v$ on $Y_v$ for each $v$ (with respect to $\chi_v$), and that every such self-dual family satisfies $Q$.

<!-- lean: Formalism.MainNotions.StandardLattice.SW1a1 -->
**Definition (finite Haar volume).** The statement $\mathrm{SW1a1}$ is the specialization of the Haar/fundamental-domain statement to the condition that the Haar measure of the chosen fundamental domain is finite.

<!-- lean: Formalism.MainNotions.StandardLattice.SW1a2 -->
**Definition (absolute convergence of a theta integral).** For $M\ge 3$, a basis $b$ of $E/F$, a Schwartz–Bruhat finite function $\Phi_f$, a measurable rapid-decay infinite function $\Phi_i$, and a global function $\Phi$ which factors as $\Phi=\Phi_i\circ \mathrm{proj}_{\infty}\cdot \Phi_f\circ \mathrm{proj}_{\mathrm{fin}}$, the statement says that for every Haar measure and fundamental domain the integral
\[
\int_{\mathfrak F}\sum_{x\in E^{1\times M}}
\bigl\lVert \Phi\bigl(h^{-1}\cdot \mathrm{ratTup}(x)\bigr)\bigr\rVert
\]
is finite.

<!-- lean: Formalism.MainNotions.StandardLattice.SW1b1 -->
**Definition (factorisation of a theta mean on a nonzero quadratic fibre).** For $M\ge 3$, $\beta\in F$, and test data $\Phi,\Phi_i,\Phi_f,\Phi_v$ with $\Phi_i$ continuous and of rapid decay ($\mathrm{RapidDecay}_b(\Phi_i)$), $\mathrm{IsPureFin}_b(\Phi_f,(\Phi_v)_v)$, and $\Phi$ factoring through the infinite and finite projections, the statement says: there exists an admissible additive character $\psi$ of $A_F$ ($\mathrm{IsCharAF}_F(\psi)$), and for every such $\psi$, the Haar/fundamental-domain package $\mathrm{OnH}$ and self-dual-measure package $\mathrm{OnSD}$ hold, and for every such $(\mu,\mathfrak F)$ and every self-dual measure family $(\mu_i,\nu_i,\mu_v,\nu_v)$ there exist continuous densities $F_i$ (along $q_{A_{F,\infty}}$) and $F_v$ (along $q_{F_v}$) such that $v\mapsto F_v(\beta)$ is multipliable and
\[
\operatorname{mean}_C\!\left(\mu,\mathfrak F,\mathrm{thSum}\bigl(\Phi,\{x:\ x_0\ne 0,\ h_E(x_0,x_0)=\beta\}\bigr)\right)
=
F_i(\beta)\prod_v F_v(\beta).
\]

<!-- lean: Formalism.MainNotions.StandardLattice.SW1b2 -->
**Definition (nonnegative theta mean on a nonzero quadratic fibre).** For $M\ge 3$, nonzero $\beta\in F$, an $F$-basis $b$ of $E$, extended-nonnegative functions $\Phi:(A_F\otimes_F E)^{1\times M}\to\mathbb R_{\ge 0}\cup\{\infty\}$ and $\Phi_i:(A_{F,\infty}\otimes_F E)^{1\times M}\to\mathbb R_{\ge 0}\cup\{\infty\}$, and complex functions $\Phi_f,(\Phi_v)_v$ such that $\Phi_i$ is measurable, $\mathrm{IsPureFin}_b(\Phi_f,(\Phi_v)_v)$ holds, $\operatorname{Re}\Phi_v(Y)\ge 0$ and $\operatorname{Im}\Phi_v(Y)=0$ for all $v$ and $Y$, and $\Phi(X)=\Phi_i(\mathrm{proj}_\infty(X))\cdot\operatorname{Re}\Phi_f(\mathrm{proj}_{\mathrm{fin}}(X))$ (in $\mathbb R_{\ge 0}\cup\{\infty\}$) for all $X$, the statement says: there exists an admissible additive character $\psi$ of $A_F$, and for every such $\psi$, the Haar/fundamental-domain package $\mathrm{OnH}$ and self-dual-measure package $\mathrm{OnSD}$ hold; for every such $(\mu,\mathfrak F)$ and self-dual family $(\mu_i,\nu_i,\mu_v,\nu_v)$, fibre families $f_i$ (over $\{c\in A_{F,\infty}:\forall w,\,c_w\ne 0\}$) and $f_v$ (over $F_v\setminus\{0\}$) exist, and for every such pair of fibre families $(f_i,f_v)$ the local Lebesgue integrals $v\mapsto \int^{-}\operatorname{Re}\Phi_v\,df_v(\beta)$ in $\mathbb R_{\ge 0}\cup\{\infty\}$ are multipliable and
\[
\operatorname{mean}_L\!\left(\mu,\mathfrak F,\,h\mapsto \sum_{\substack{x\in E^{1\times M}\\ x_0\ne 0,\ h_E(x_0,x_0)=\beta}}\Phi\bigl(h^{-1}\cdot\mathrm{ratTup}(x)\bigr)\right)
=
\left(\int^{-}\Phi_i\,df_i(\beta)\right)\cdot
\prod_v \int^{-}\operatorname{Re}\Phi_v\,df_v(\beta),
\]
where all integrals and sums are taken in $\mathbb R_{\ge 0}\cup\{\infty\}$.

<!-- lean: Formalism.MainNotions.StandardLattice.SW1c1 -->
**Definition (Hermitian-matrix fibre formula).** For $n+2\le M$, an invertible Hermitian $n\times n$ matrix $B$ over $E$ (with $\det B\ne 0$), and test data as in $\mathrm{SW1b1}$, the statement says: there exists an admissible additive character $\psi$ of $A_F$, and for every such $\psi$, the Haar/fundamental-domain package $\mathrm{OnH}$ and self-dual-measure package $\mathrm{OnSD}$ hold for the Hermitian-matrix target spaces, and for every such $(\mu,\mathfrak F)$ and every self-dual family $(\mu_i,\nu_i,\mu_v,\nu_v)$ there exist continuous densities $g_i$ and $g_v$ on the determinant-unit sets ($\mathrm{IsContDensityOn}$) such that $v\mapsto g_v(B)$ is multipliable and
\[
\operatorname{mean}_C\!\left(\mu,\mathfrak F,\mathrm{thSum}\bigl(\Phi,\{X:\ \mathrm{gram}_E(X)=B\}\bigr)\right)
=
g_i(B)\prod_v g_v(B).
\]

<!-- lean: Formalism.MainNotions.StandardLattice.SW1c2 -->
**Definition (linearly independent zero-Gram formula).** For $p$ with $2p+1\le M$ and test data as in $\mathrm{SW1b1}$, the statement says: there exists an admissible additive character $\psi$ of $A_F$, and for every such $\psi$, the Haar/fundamental-domain package $\mathrm{OnH}$ and self-dual-measure package $\mathrm{OnSD}$ hold for the Hermitian-matrix target spaces; for every such $(\mu,\mathfrak F)$ and self-dual family, fibre families $f_i$ and $f_v$ over the Gram map restricted to linearly independent $p$-tuples exist, and for every such pair of fibre families $(f_i,f_v)$ the local integrals $v\mapsto \int \Phi_v\,df_v(0)$ are multipliable and
\[
\operatorname{mean}_C\!\left(\mu,\mathfrak F,\mathrm{thSum}\bigl(\Phi,\{X:\ X\text{ linearly independent over }E,\ \mathrm{gram}_E(X)=0\}\bigr)\right)
=
\left(\int \Phi_i\,df_i(0)\right)\cdot
\prod_v\int \Phi_v\,df_v(0).
\]

<!-- lean: Formalism.MainNotions.StandardLattice.IsDxDq -->
**Definition (measure on a quadratic fibre).** For an additive character $\psi$ of $A_F$, $\beta\in F$, and a measure $\nu$ on $(A_F\otimes_F E)^{1\times M}$, the statement $\mathrm{IsDxDq}(\psi,\beta,\nu)$ says that $\nu(\{y:q_{A_F}(y_0)\ne\beta\})=0$, that $\mathrm{OnSD}$ holds for $n=1$, $Y_i=A_{F,\infty}$, $Y_v=F_v$, and the multiplication pairings $(s,t)\mapsto\psi_\infty(st)$ and $(s,t)\mapsto\psi_v(st)$, and that for every self-dual family $(\mu_i,\nu_i,\mu_v,\nu_v)$: fibre families $f_i$ (along $X\mapsto q_{A_{F,\infty}}(X_0)$ on the full space, continuous on $\{c\in A_{F,\infty}:\forall w,\,c_w\ne 0\}$) and $f_v$ (along $X\mapsto q_{F_v}(X_0)$ on the full space, continuous on $F_v\setminus\{0\}$) exist; and for every choice of such fibre families $(f_i,f_v)$, every $F$-basis $b$ of $E$, and all test data $\Phi,\Phi_i,\Phi_f,(\Phi_v)_v$ with $\Phi_i$ continuous and compactly supported, $\mathrm{IsPureFin}_b(\Phi_f,(\Phi_v)_v)$, and $\Phi=(\Phi_i\circ\mathrm{proj}_\infty)\cdot(\Phi_f\circ\mathrm{proj}_{\mathrm{fin}})$, the function $\Phi$ is $\nu$-integrable, $v\mapsto\int \Phi_v\,df_v(\beta)$ is multipliable, and $\int \Phi\,d\nu = (\int \Phi_i\,df_i(\beta))\prod_v\int \Phi_v\,df_v(\beta)$.

<!-- lean: Formalism.MainNotions.StandardLattice.Carries -->
**Definition (disintegration along an orbit map).** For a tuple $x$, a Haar measure $\mu$ on $G_J$, a measure $\mu'$ on the stabiliser $G_{J,x}$, and a measure $\nu$ on global tuples, the statement $\mathrm{Carries}(x,\mu,\mu',\nu)$ says that for every measurable $f$ and every section $s$ of the orbit map through $x$,
\[
\int f\,d\mu
=
\int\!\!\int f\bigl(s(y)h'\bigr)\,d\mu'(h')\,d\nu(y).
\]
Thus $\mu$ is obtained by integrating the stabiliser measure along the orbit measure.

<!-- lean: Formalism.MainNotions.StandardLattice.SW1c3 -->
**Definition (stabiliser volume formula).** For $M\ge 3$, $x\in E^{1\times M}$ with $h_E(x_0,x_0)=\beta\ne 0$, and assuming the orbit map $g\mapsto g\cdot\mathrm{ratTup}(x)$ from $G_J$ onto the fibre $\{y:q_{A_F}(y_0)=\beta\}$ is surjective, the statement says: there exists an admissible additive character $\psi$ of $A_F$, and for every such $\psi$, the Haar/fundamental-domain package $\mathrm{OnH}$ holds; for every such $(\mu,\mathfrak F)$, there exists a measure $\nu$ satisfying $\mathrm{IsDxDq}(\psi,\beta,\nu)$, and for every such $\nu$, there exists a Haar measure $\mu'$ on $G_{J,x}$ satisfying the orbit-disintegration compatibility $\mathrm{Carries}(x,\mu,\mu',\nu)$, and for every such $\mu'$, there exists a fundamental domain $\mathfrak F'$ for $G_{J,x,\mathrm{fin}}$ with respect to $\mu'$, and for every such $\mathfrak F'$, one has $\mu'(\mathfrak F')=\mu(\mathfrak F)$.

<!-- lean: Formalism.MainNotions.StandardLattice.Conclusion1 -->
**Definition (first global conclusion).** For every CM extension $F\subset E$, every $F$-algebra involution $\iota$, every $M$, and every nondegenerate Hermitian matrix $J$, the first conclusion asserts all seven statements $\mathrm{SW1a1},\mathrm{SW1a2},\mathrm{SW1b1},\mathrm{SW1b2},\mathrm{SW1c1},\mathrm{SW1c2},\mathrm{SW1c3}$.

---

## Lattices, volumes, and mass ratios

<!-- lean: Formalism.MainNotions.StandardLattice.intAf -->
**Definition (integral finite adeles).** The set of integral finite adeles consists of those $a\in A_{F,\mathrm{fin}}$ whose image in every finite completion $F_v$ lies in the adic integer ring.

<!-- lean: Formalism.MainNotions.StandardLattice.latHat -->
**Definition (adelic tensor lattice).** For a lattice $L\subseteq E^M$, the associated additive subgroup of $(A_{F,\mathrm{fin}}\otimes_F E)^M$ is generated by elements $a\otimes x$ with $a$ integral and $x\in L$.

<!-- lean: Formalism.MainNotions.StandardLattice.finMat -->
**Definition (finite component matrix).** For $h\in G_J$, take its matrix in $\mathrm{GL}_M(A_F\otimes_F E)$ and project the adele factor to the finite adeles. This gives an $M\times M$ matrix over $A_{F,\mathrm{fin}}\otimes_F E$.

<!-- lean: Formalism.MainNotions.StandardLattice.infMat -->
**Definition (infinite component matrix).** For a complex character $\theta$ of $A_{F,\infty}\otimes_F E$ and $h\in G_J$, project the adele factor to the infinite adeles, then apply $\theta$ entrywise. This gives a complex $M\times M$ matrix.

<!-- lean: Formalism.MainNotions.StandardLattice.IsInfEmb -->
**Definition (infinite embedding extending a complex embedding).** For $\tau:E\to\mathbb C$ and $\theta:A_{F,\infty}\otimes_F E\to\mathbb C$, the statement says $\theta(1\otimes x)=\tau(x)$ for all $x\in E$ and that $\theta(a\otimes 1)$ is continuous in $a$.

<!-- lean: Formalism.MainNotions.StandardLattice.embOf -->
**Definition (embedding determined by a parameter).** For a parameter package $\mathcal D$ and $\rho\in\mathcal T_{\mathcal D}$, the embedding $\mathrm{embOf}(\mathcal D,\rho):E_{\mathcal D}\to\mathbb C$ is the host complex embedding $\tau_{\mathcal D,\rho}$ at the place $\pi_{\mathcal D}(\rho)$.

<!-- lean: Formalism.MainNotions.StandardLattice.L0c -->
**Definition (coordinate description of the standard lattice).** For a Hermitian space $W$ over $E_{\mathcal D}$ with rank $r_W$, frame $(e_{W,i})_{i=1}^{r_W}$, and standard lattice $L_0(W)$, the set $L_{0,c}(W)$ consists of coordinate vectors $x\in E_{\mathcal D}^{r_W}$ whose coordinate sum $\sum_i x_i e_{W,i}$ lies in $L_0(W)$.

<!-- lean: Formalism.MainNotions.StandardLattice.IsVolMeas -->
**Definition (volume measure from local unitary data).** For a Hermitian space $W$ with Gram matrix $G_W$ and integers $P,Q$, a measure $\mu$ on $G_{G_W}$ is a volume measure if: $\mu$ is a Haar measure on $G_{G_W}$; there exists a family of infinite embeddings $(\theta_\rho)_{\rho\in\mathcal T_{\mathcal D}}$ with each $\theta_\rho$ extending $\mathrm{embOf}(\mathcal D,\rho)$, and for every such family $(\theta_\rho)_\rho$, there exists a family of complex $(P+Q)\times r_W$ matrices $(A_\rho)_{\rho\in\mathcal T_{\mathcal D}}$ satisfying
\[
A_\rho^* J_{P,Q} A_\rho = \tau_{\mathcal D,\rho}(G_W)
\]
for every $\rho$, and for every such family $(A_\rho)_\rho$ and every measurable family of local unitary sets $B_\rho\subseteq U(P,Q)$, the $\mu$-measure of the set of $h\in G_{G_W}$ preserving the adelic lattice $\widehat{L_{0,c}(W)}$ and satisfying $b_\rho A_\rho=A_\rho\,\mathrm{infMat}(\theta_\rho,h)$ for some $b_\rho\in B_\rho$ equals the product $\prod_\rho \mathrm{cd}_{\mathcal D}(P,Q)(B_\rho)$.

<!-- lean: Formalism.MainNotions.StandardLattice.VolTie -->
**Definition (volume tie).** For every Hermitian space $W$ of constant signature $(P,Q)$ satisfying $\mathrm{SigOK}(W)$, there exists a volume measure $\mu$ (satisfying $\mathrm{IsVolMeas}(W,P,Q,\mu)$), and for every such $\mu$ there exists a fundamental domain $\mathfrak F$ for the finite-level subgroup $G_{G_W,\mathrm{fin}}$, and for every such $\mathfrak F$,
\[
\mu(\mathfrak F)=\mathrm{vol}_{\mathcal D}(W).
\]

<!-- lean: Formalism.MainNotions.StandardLattice.Conclusion2 -->
**Definition (orthogonal complement and volume ratio).** For every Hermitian space $W$ of constant signature $(P,Q)$ satisfying $\mathrm{SigOK}(W)$ with rank $r_W\ge 3$, and for each sign choice $\pm 1$ with $P\ge 1$ (for $+1$) or $Q\ge 1$ (for $-1$), there is a vector $x\in W$ of norm $\pm 1$ and an isometric embedding $W'\to W$ whose image is the orthogonal complement of $x$, such that $W'$ satisfies $\mathrm{SigOK}(W')$, has constant signature $(P-1,Q)$ or $(P,Q-1)$ respectively, and
\[
\frac{\mathrm{vol}_{\mathcal D}(W)}{\mathrm{vol}_{\mathcal D}(W')}=\mathrm{RHS}_{E_{\mathcal D}}(r_W).
\]

<!-- lean: Formalism.MainNotions.StandardLattice.VolumeEqMass₂ -->
**Definition (volume equals mass).** For every Hermitian space $W$ satisfying $\mathrm{SigOK}(W)$ of constant signature $(r_W,0)$, $\mathrm{vol}_{\mathcal D}(W)=\mathrm{massI}_{\mathcal D}(r_W)$. For every $W$ satisfying $\mathrm{SigOK}(W)$ of constant signature $(P,Q)$ with $P\ge 2$, $\mathrm{vol}_{\mathcal D}(W)=\mathrm{massI}_{\mathcal D}(P+Q)$.

<!-- lean: Formalism.MainNotions.StandardLattice.SiegelMassRatioCM -->
**Definition (Siegel mass ratio in the CM case).** For every CM number field $K$ with unramified CM structure and every $M\ge 3$,
\[
\frac{\mathrm{mass}(\mathrm{stdForm}(K,M),\mathrm{stdLat}(K,M))}
{\mathrm{mass}(\mathrm{stdForm}(K,M-1),\mathrm{stdLat}(K,M-1))}
=
\mathrm{RHS}_K(M).
\]

<!-- lean: Formalism.MainNotions.StandardLattice.SiegelMassRatioModels -->
**Definition (model form of the Siegel mass ratio).** For every unramified CM number field $K$, every $M\ge 3$, and any Hermitian spaces $(V,h)$ and $(V',h')$ over $K$ with orthonormal $\mathcal O_K$-lattices $L\subseteq V$ of rank $M$ and $L'\subseteq V'$ of rank $M-1$,
\[
\frac{\mathrm{mass}(h,L)}{\mathrm{mass}(h',L')}=\mathrm{RHS}_K(M).
\]

<!-- lean: Formalism.MainNotions.StandardLattice.MassRatio₂ -->
**Definition (standard mass ratio for the parameter package).** For every $M\ge 3$,
\[
\frac{\mathrm{massI}_{\mathcal D}(M)}{\mathrm{massI}_{\mathcal D}(M-1)}
=
\mathrm{RHS}_{E_{\mathcal D}}(M).
\]

<!-- lean: Formalism.MainNotions.StandardLattice.LogLValueZetaBound -->
**Definition (logarithmic zeta bound for the Euler product).** For every CM number field $K$ with unramified CM structure and every $M\ge 2$,
\[
\bigl|\log l_\eta(K,M)\bigr|
\le f_{\deg}(K)\log \zeta_R(M),
\]
where $l_\eta$ is the Euler product in the mass formula and $f_{\deg}(K)$ is the number of infinite places.

<!-- lean: Formalism.MainNotions.StandardLattice.gram_det_kernel_dual_lattice -->
**Definition (host-field logarithmic Euler-product zeta bound).** For the parameter package $\mathcal D$ and every $M\ge 2$,
\[
\bigl|\log l_\eta(E_{\mathcal D},M)\bigr|
\le f_{\mathcal D}\log \zeta_R(M),
\]
where $f_{\mathcal D}=f$ is the degree parameter of $\mathcal D$.

<!-- lean: Formalism.MainNotions.StandardLattice.mass_ratio_of_general -->
**Theorem (mass ratio from the general Siegel statement).** If the general CM Siegel mass-ratio statement holds, then the standard mass ratio $\mathrm{MassRatio}_2(\mathcal D)$ holds for every parameter package $\mathcal D$.

Indeed, apply the general statement to the host CM field $E_{\mathcal D}$ using its unramified CM structure; this is exactly the standard mass ratio for $\mathcal D$.

<!-- lean: Formalism.MainNotions.StandardLattice.prod_gap_eq_facProd -->
**Theorem (Vandermonde product equals the factorial product).** For every natural number $n$,
\[
\prod_{a\in\mathrm{Fin}(n)}\prod_{\substack{b\in\mathrm{Fin}(n)\\ a<b}}\bigl(b-a\bigr)
=
\prod_{i=0}^{n-1} i! .
\]
The proof identifies the left side with the Vandermonde determinant of the ordered real numbers $0,1,\dots,n-1$ and compares it with the superfactorial identity.

<!-- lean: Formalism.MainNotions.StandardLattice.dimV_eq_fdegHC -->
**Theorem (formal degree as a Vandermonde quotient).** If $\lambda:\mathrm{Fin}(n)\to\mathbb R$ is strictly antitone, then
\[
\dim_V(\lambda)
=
\mathrm{fdegHC}(\lambda).
\]
Here $\dim_V(\lambda)$ is the Vandermonde product divided by the factorial product, and $\mathrm{fdegHC}(\lambda)$ is the quotient of $\prod_{a<b}|\lambda_a-\lambda_b|$ by $\prod_{a<b}(b-a)$. The proof uses the preceding Vandermonde identity and the positivity of the gaps.

---

## Quantum-determinant and Bessel statements

For a sign vector $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, let $J(\varepsilon)=\mathrm{diag}\bigl(a\mapsto(+1\text{ if }\varepsilon_a=\mathrm{true},\,-1\text{ if }\varepsilon_a=\mathrm{false})\bigr)$, and let $U(\varepsilon)$ be the indefinite unitary group of signature $(n_+(\varepsilon),n_-(\varepsilon))$ preserving $J(\varepsilon)$, with maximal compact subgroup $K(\varepsilon)$, standard Haar measure $\mu_G(\varepsilon)$ on $U(\varepsilon)$, and normalised Haar probability measure $\mu_K=\mu_K(\varepsilon)$ on $K(\varepsilon)$ (total mass $1$). Write $\mathfrak p(\varepsilon)=\{X\in M_n(\mathbb C):X^*J(\varepsilon)+J(\varepsilon)X=0\text{ and }XJ(\varepsilon)=-J(\varepsilon)X\}$ for the Cartan-orthogonal subspace of the Lie algebra of $U(\varepsilon)$. For an $n\times n$ complex matrix $A$ and $1\le l\le n$, write $\operatorname{minor}_l(A)$ for its $l$-th leading principal minor (the determinant of the top-left $l\times l$ submatrix of $A$). Given a unitary representation $\sigma$ of $U(\varepsilon)$ on a complex Hilbert space $H$, write $c_{v,w}(g)=\langle w,\sigma(g)v\rangle$ for its matrix coefficients. For a measure $\mu$ on $U(\varepsilon)$, a positive real $d>0$ is the formal degree of $\sigma$ with respect to $\mu$ if every product $c_{v,w}\overline{c_{v',w'}}$ is $\mu$-integrable and
\[
\int_{U(\varepsilon)} c_{v,w}(g)\overline{c_{v',w'}(g)}\,d\mu(g)=\frac{\langle v',v\rangle\langle w,w'\rangle}{d}
\]
for all $v,w,v',w'\in H$. For a nonzero vector $w\in H$, its formal-degree quotient is
\[
\mathrm{fdeg}(\mu,\sigma,w)=\frac{\|w\|^4}{\int_{U(\varepsilon)}|c_{w,w}(g)|^2\,d\mu(g)}.
\]
Let $\rho_C(\varepsilon,a)=\frac12\bigl(\#\{b>a:\varepsilon_b=\varepsilon_a\}-\#\{b<a:\varepsilon_b=\varepsilon_a\}\bigr)$ be the compact half-sum of positive roots. For a Harish-Chandra parameter $\lambda$, define the lowest-$K$-type parameter $\Lambda_{\mathrm{low}}(\varepsilon,\lambda)=\lambda+\rho_N(\varepsilon)-\rho_C(\varepsilon)$, and let $V_{\mathrm{low}}(\varepsilon,\lambda,\sigma)\subseteq H$ denote the lowest-$K$-type subspace of $\sigma$, defined as the supremum of all irreducible finite-dimensional $K(\varepsilon)$-invariant subspaces of $H$ whose highest weight is $\Lambda_{\mathrm{low}}(\varepsilon,\lambda)$.

<!-- lean: Formalism.MainNotions.StandardLattice.wtF -->
**Definition (matrix weight).** For $\lambda:\mathrm{Fin}(n)\to\mathbb R$ and complex matrices $X$ and $K_m$ with $K_m$ invertible, the weight is
\[
\prod_{i=0}^{n-2}
\left(
\operatorname{Re}\operatorname{minor}_{i+1}
\bigl(K_m^{-1}e^X K_m\bigr)
\right)^{-\left(\lambda_i-\lambda_{i+1}+1\right)}.
\]

<!-- lean: Formalism.MainNotions.StandardLattice.rank1 -->
**Definition (rank-one operator).** For a Hilbert-space vector $x$, the rank-one operator is
\[
v\mapsto \langle x,v\rangle x.
\]

<!-- lean: Formalism.MainNotions.StandardLattice.SmallPrimeLengthBound -->
**Definition (small-prime length bound).** For every $n$, sign vector $\varepsilon$, Harish-Chandra parameter $\lambda$, discrete-series unitary representation $\sigma$ of $U(\varepsilon)$ on a complex Hilbert space $H$, orthogonal projection $E$ onto $V_{\mathrm{low}}(\varepsilon,\lambda,\sigma)$, unit highest-weight vector $w\in V_{\mathrm{low}}(\varepsilon,\lambda,\sigma)$, spectral gap $h\ge 120\,n\min(n_+(\varepsilon),n_-(\varepsilon))^{3/2}$ satisfying $\mathrm{GapAtLeast}(\varepsilon,\lambda,h)$, and Cartan-orthogonal matrix $X\in\mathfrak p(\varepsilon)$, one has
\[
E\sigma(e^X)E=\dim_{\mathbb C}\bigl(V_{\mathrm{low}}(\varepsilon,\lambda,\sigma)\bigr)\int_{K(\varepsilon)}\mathrm{wt}_F(\lambda,X,k)\,\mathrm{rank}_1(\sigma(k)w)\,d\mu_K(k)
\]
and the operator $E\sigma(e^X)E$ is positive.

<!-- lean: Formalism.MainNotions.StandardLattice.NonvanishingBesselPeriod -->
**Definition (nonvanishing Bessel period).** For every $n$, sign vector $\varepsilon$, Harish-Chandra parameter $\lambda$, and discrete-series unitary representation $\sigma$ of $U(\varepsilon)$, there exists a positive real $d$ that is the formal degree of $\sigma$ with respect to the standard Haar measure $\mu_G(\varepsilon)$.

<!-- lean: Formalism.MainNotions.StandardLattice.FamilyMassLastLine -->
**Definition (lowest-$K$ mass formula).** For every $n$, sign vector $\varepsilon$, Harish-Chandra parameter $\lambda$, and discrete-series unitary representation $\sigma$ of $U(\varepsilon)$, the subspace $V_{\mathrm{low}}(\varepsilon,\lambda,\sigma)$ is an irreducible $K(\varepsilon)$-type of highest weight $\Lambda_{\mathrm{low}}(\varepsilon,\lambda)$, and its complex dimension equals $\mathrm{dTau}(\varepsilon,\lambda)$.

<!-- lean: Formalism.MainNotions.StandardLattice.RepresentationDimensionGeneral -->
**Definition (general representation-dimension bound).** Let $p=n_+(\varepsilon)$ and $q=n_-(\varepsilon)$. For every $N$, sign vector $\varepsilon:\mathrm{Fin}(N)\to\mathrm{Bool}$, Harish-Chandra parameter $\lambda$, small parameter $\varepsilon_0\in[e^{-N},1/2)$, spectral gap $h_0$ satisfying $\mathrm{GapAtLeast}(\varepsilon,\lambda,h_0)$ and
\[
C_3\min(p,q)(pq)^3 N\log N/\varepsilon_0^2\le h_0,
\]
discrete-series representation $\sigma$ of $U(\varepsilon)$, and nonzero vector $w$, the formal-degree quotient for the scaled Haar measure $c_{\mathrm{cd}}(N,\varepsilon)\cdot\mu_G(\varepsilon)$ satisfies
\[
(1-\varepsilon_0)\mathrm{fdegHC}(\lambda)
\le
\mathrm{fdeg}\bigl(c_{\mathrm{cd}}(N,\varepsilon)\cdot \mu_G(\varepsilon),\,\sigma,\,w\bigr)
\le
4\dim_{\mathbb C}\bigl(V_{\mathrm{low}}(\varepsilon,\lambda,\sigma)\bigr)\bigl(C_3pqN\,\mathrm{lamAbs}(\lambda)\bigr)^{pq}.
\]

<!-- lean: Formalism.MainNotions.StandardLattice.DsigEx -->
**Definition (existence of discrete-series realisations).** For every $\rho\in\mathcal T_{\mathcal D}$, there exists a Hilbert space $H$ and a discrete-series unitary representation $\sigma$ for the parameter at $\rho$ whose formal degree with respect to the scaled Haar measure equals $d_\sigma(\mathcal D,\rho)$.

---

## Standard row data and point bounds

<!-- lean: Formalism.MainNotions.StandardLattice.pY -->
**Definition (first row signature component).** For the parameter package $\mathcal D$, $p_Y$ is the first component of the row signature, namely $k+r_S$.

<!-- lean: Formalism.MainNotions.StandardLattice.qY -->
**Definition (second row signature component).** For the parameter package $\mathcal D$, $q_Y$ is the second component of the row signature, namely $r_S+1$.

<!-- lean: Formalism.MainNotions.StandardLattice.gap3 -->
**Definition (third spectral gap).** For $C$ and $\varepsilon_0$,
\[
\mathrm{gap3}
=
C\min(p_Y,q_Y)(p_Yq_Y)^3\,r\,\log r/\varepsilon_0^2.
\]

<!-- lean: Formalism.MainNotions.StandardLattice.PointsLemma -->
**Definition (pointwise lower and upper bounds for the degree parameter).** For every $\varepsilon_0$ with
\[
e^{-r}\le \varepsilon_0<1/2
\]
and every $\rho$, if the row data satisfy the gap condition with gap $\mathrm{gap3}$, then
\[
(1-\varepsilon_0)\dim_V(\mathrm{rowLam}(\rho))
\le
d_\sigma(\mathcal D,\rho)
\le
4\,\mathrm{dTau}(\mathrm{rowSgn},\mathrm{rowLam}(\rho))
\bigl(Cp_Yq_Yr\,\mathrm{lamAbs}(\mathrm{rowLam}(\rho))\bigr)^{p_Yq_Y}.
\]

<!-- lean: Formalism.MainNotions.StandardLattice.Conclusion4a -->
**Definition (column and row index bounds).** For each $i\in\{0,1\}$ with $g_i\ge 3$,
\[
\frac{g_i^{k(k+1)/2}}{2}
\le
\mathrm{idxColLoc}(g_i,k)
\le
g_i^{k(k+1)/2},
\]
and
\[
\frac{g_i^{(r^2+3k+1+2r_S)/2}}{2}
\le
\mathrm{idxRowLoc}(g_i,k,m)
\le
g_i^{(r^2+3k+1+2r_S)/2}.
\]
The indices are the explicit cardinality ratios of unitriangular and row-levelled matrix groups.

<!-- lean: Formalism.MainNotions.StandardLattice.Conclusion4b -->
**Definition (rank and dimension identities).** The following identities hold:
\[
r=k+1+2r_S,
\]
\[
2\dim_N(k,m)=r^2-(k+1)^2-2r_S,
\]
and
\[
r^2+3k+1+2r_S-k(k+1)=m(2k+m-1).
\]

<!-- lean: Formalism.MainNotions.StandardLattice.PrimeSumLogBound -->
**Definition (prime order bound).** For every prime $g$ and every automorphism $A$ of the first standard space preserving the Hermitian form, if $A^g=1$ and $A\ne 1$, then
\[
g-1\le 2fk.
\]

<!-- lean: Formalism.MainNotions.StandardLattice.GBig -->
**Definition (existence of a large prime).** There exists $i\in\{0,1\}$ such that
\[
2fk<g_i-1.
\]

<!-- lean: Formalism.MainNotions.StandardLattice.SplitsF -->
**Definition (complete splitting condition).** For a natural number $p$, $\mathrm{SplitsF}(\mathcal D,p)$ holds if the number of finite places $v$ of the maximal totally real subfield $F_{\mathcal D}$ containing $p$ equals $f$, and for every such place $v$ the residue field $\mathcal O_{F_{\mathcal D}}/v$ has cardinality $p$.

<!-- lean: Formalism.MainNotions.StandardLattice.adm17 -->
**Definition (admissibility condition at level).** For a parameter package $\mathcal D$ and level datum $\mathcal L$, if the large-prime condition $\mathrm{GBig}(\mathcal D)$ holds, then for every word $u\in\mathcal W_{\mathcal D}$ satisfying the pro-group property $\mathrm{ProG}(\mathcal L,u)$ and every class $c\in\mathrm{Cl}_0(u)$, the intersection of the rational-points unitary subgroup over $A_{F_{\mathcal D},\mathrm{fin}}$ with the conjugate $y_u(c)U_u y_u(c)^{-1}$ of the level subgroup $U_u$ is trivial.

<!-- lean: Formalism.MainNotions.StandardLattice.Conclusion4p -->
**Definition (pro-group level property).** For a parameter package $\mathcal D$ and level datum $\mathcal L$, every word $u\in\mathcal W_{\mathcal D}$ satisfies $\mathrm{ProG}(\mathcal L,u)$.

<!-- lean: Formalism.MainNotions.StandardLattice.SmallOrderPrimeLogSumBound -->
**Definition (small-order prime stabiliser condition).** For a parameter package $\mathcal D$ and level datum $\mathcal L$, if the large-prime condition $\mathrm{GBig}(\mathcal D)$ holds, then every word $u\in\mathcal W_{\mathcal D}$ satisfies $\mathrm{StabZero}(u)$.

<!-- lean: Formalism.MainNotions.StandardLattice.LevelIndexAtPlace -->
**Definition (level index at a place).** For every word $u$, every place $v$ in the place-index set $v_T(u)$ above $T_u$ with associated finite residue field $\mathbb F_v$ of cardinality $T_u$, and every nonzero vector $\varphi\in \mathbb F_v^k$, the cardinality of $\mathrm{GL}_k(\mathbb F_v)$ equals the cardinality of the stabiliser of $\varphi$ under the right action $\varphi\mapsto\varphi A$ times
\[
T_u^k-1,
\]
where $T_u$ is the level prime of $u$.

<!-- lean: Formalism.MainNotions.StandardLattice.ClassNumberFormula₂ -->
**Definition (class number formula at level).** For a parameter package $\mathcal D$ and level datum $\mathcal L$, if the large-prime condition holds and both $g_0,g_1$ split completely, then for every word $u\in\mathcal W_{\mathcal D}$ whose level prime $T_u$ splits completely, the number of zero-th classes $|\mathrm{Cl}_0(u)|$ equals
\[
\mathrm{massI}_{\mathcal D}(k)\cdot \mathrm{idxPi}(\mathcal D,g_0,g_1)\cdot (T_u^k-1)^f.
\]

<!-- lean: Formalism.MainNotions.StandardLattice.Mu0Tie -->
**Definition (dimension of the zero-weight space).** For a word $u\in\mathcal W_{\mathcal D}$, if the zero-th stabiliser condition $\mathrm{StabZero}(u)$ holds, then the dimension of the zero-weight space $M_{u,0}$ equals the number of zero-th classes times
\[
\prod_{\rho}\dim_V(\mathrm{uColR}(\mathcal D,u,\rho)).
\]

<!-- lean: Formalism.MainNotions.StandardLattice.Conclusion4f -->
**Definition (final level-rank formula).** For a parameter package $\mathcal D$ and level datum $\mathcal L$, if the large-prime condition holds and both $g_0,g_1$ split completely, then for every word $u\in\mathcal W_{\mathcal D}$ such that the level prime $T_u$ splits completely and the zero-weight tie $\mathrm{Mu0Tie}(\mathcal D,u)$ holds,
\[
\dim_{\mathbb C}(M_{u,0})
=
\mathrm{duStarU}(\mathcal D,u)\,(T_u^k-1)^f.
\]

<!-- lean: Formalism.MainNotions.StandardLattice.level_rank_of_trivial_stabilisers -->
**Theorem (level rank from trivial stabilisers).** Assume the small-order prime stabiliser condition and the class number formula at level. Then the final level-rank formula holds.

The proof substitutes the zero-weight tie (using $\mathrm{StabZero}(u)$ from the small-order prime stabiliser condition) and the class number formula into the desired identity, then unfolds the expressions for $\mathrm{duStarU}$ and $\mathrm{duStarP}$ and rearranges terms.

---

## Lower bounds for the standard degree parameter

<!-- lean: Formalism.MainNotions.StandardLattice.OrthonormalLatticeRankK -->
**Definition (orthonormal lattice of rank $k$).** There exists a lattice $L$ in the first standard space which is orthonormal of rank $k$ with respect to the Hermitian form.

<!-- lean: Formalism.MainNotions.StandardLattice.DstarLow -->
**Definition (lower bound for the standard degree parameter).** The following inequality holds:
\[
\left(\frac{2}{3}\right)^f
\mathrm{massI}_{\mathcal D}(r)\,
\mathrm{idxSig}(g_0,g_1)\,
\prod_{\rho}\dim_V(\mathrm{rowLam}(\rho))
\le
\mathrm{DstarD}(\mathcal D).
\]

<!-- lean: Formalism.MainNotions.StandardLattice.DstarLowerFromGap -->
**Definition (lower bound from the row gap).** If every $\rho$ satisfies the row gap condition with gap $\mathrm{gap3}(C_3,1/3)$, then the preceding lower bound $\mathrm{DstarLow}$ holds.

<!-- lean: Formalism.MainNotions.StandardLattice.uN -->
**Definition (real sequence from the word parameters).** For a word $u$, tau parameter $\rho$, and integer $i$, $u_N(u,\rho,i)$ is the real value of the $i$-th entry of the word parameter if $i<k$, and $0$ otherwise.

<!-- lean: Formalism.MainNotions.StandardLattice.vN -->
**Definition (real sequence from the tau parameters).** For a tau parameter $\rho$ and integer $i$, $v_N(\rho,i)$ is the real value of the $i$-th entry of the $v$-parameter if $i<k-1$, and $0$ otherwise.

<!-- lean: Formalism.MainNotions.StandardLattice.bN -->
**Definition (real sequence from the $b$-parameters).** For a tau parameter $\rho$ and integer $j$, $b_N(\rho,j)$ is the real value of the $j$-th entry of the $b$-parameter if $j<m$, and $0$ otherwise.

<!-- lean: Formalism.MainNotions.StandardLattice.IsTop -->
**Definition (top tau parameter).** A parameter $\rho\in\mathcal T_{\mathcal D}$ is top if its host place $\pi_{\mathcal D}(\rho)$ lies in the host top-place set $\mathcal T_{\mathrm{top}}(\mathcal D)$.

<!-- lean: Formalism.MainNotions.StandardLattice.GapA -->
**Definition (gap condition A).** For every $\rho$ and every $j$ with $j+1<m$,
\[
\frac{r^{19}f^5 L_{\mathrm{sc}}}{C_0}
\le
b_N(\rho,j+1)-b_N(\rho,j).
\]

<!-- lean: Formalism.MainNotions.StandardLattice.DataB -->
**Definition (section-B scale data).** The data $(C_0,\Delta,w)$ satisfy $\mathrm{DataB}(\mathcal D,\mathrm{sc},C_0,\Delta,w)$ if all of the following hold:
- $\pi\le v_{\mathcal D}$ and $\log v_{\mathcal D}\le L_{\mathrm{sc}}$;
- $f\le x_{\mathrm{sc}}^{C_0}$, $m^2 L_{\mathrm{sc}}\le k$, and $k\le x_{\mathrm{sc}}^{C_0}$;
- for each $i\in\{0,1\}$, $(k\,b_{\mathrm{sc}})^8\le g_i$ and $\log g_i\le C_0 L_{\mathrm{sc}}$;
- $\Delta\ge 1$;
- for every $\rho$ and every $i<k-1$, $0\le v_N(\rho,i)\le 4k\Delta$;
- for every $\rho$ and every $i$ with $i+1<k-1$, $v_N(\rho,i)-v_N(\rho,i+1)=4\Delta$;
- for every $u\in\mathcal W_{\mathcal D}$, every $\rho$, and every $l$ with $1\le l\le k-2$, either $u_N(u,\rho,l)=v_N(\rho,l-1)-\tfrac12$ or $u_N(u,\rho,l)=v_N(\rho,l-1)-\tfrac12-\Delta$;
- for every $u\in\mathcal W_{\mathcal D}$ and every top $\rho$ ($\mathrm{IsTop}(\mathcal D,\rho)$), $u_N(u,\rho,0)\le 2a_{\mathrm{sc}}$ and $-a_{\mathrm{sc}}\le u_N(u,\rho,k-1)$;
- for every $u\in\mathcal W_{\mathcal D}$ and every non-top $\rho$ ($\neg\mathrm{IsTop}(\mathcal D,\rho)$), $4k\Delta\le u_N(u,\rho,0)-v_N(\rho,0)\le 8k\Delta$ and $u_N(u,\rho,k-1)=v_N(\rho,k-2)-\tfrac12$;
- for every $\rho$ and every $j<m$, $0<w_j(\rho)$, $b_N(\rho,j)<w_j(\rho)$, and $|w_j(\rho)-b_N(\rho,j)|\le b_N(\rho,j)/x_{\mathrm{sc}}$;
- for every $\rho$ and every $j$ with $j+1<m$, $w_j(\rho)<b_N(\rho,j+1)$;
- for every $\rho$, $4k\Delta\le b_N(\rho,0)/x_{\mathrm{sc}}$ and $w_{m-1}(\rho)\le 2b_{\mathrm{sc}}$;
- and $\mathrm{GapA}(\mathcal D,\mathrm{sc},C_0)$ holds.

<!-- lean: Formalism.MainNotions.StandardLattice.PartFourSectionBData -->
**Definition (section-B output).** For a parameter package $\mathcal D$, scale $\mathrm{sc}$, and constants $C_3,C_0$, the section-B output says: for every choice of $\Delta$ and $w$ satisfying the section-B scale data, both primes satisfy the large-prime inequality $2fk<g_i-1$, every row satisfies the row gap condition with gap $\mathrm{gap3}(C_3,1/3)$, every word $u\in\mathcal W_{\mathcal D}$ satisfies $\mathrm{StabZero}(u)$, and the lower bound $\mathrm{DstarLow}$ holds.

<!-- lean: Formalism.MainNotions.StandardLattice.lowB -->
**Definition (lower bound quantity B).** The quantity is
\[
\sum_{j=0}^{m-1}\frac{1}{f}\sum_{\rho}\log\!\left(\frac{w_j(\rho)\,v_{\mathcal D}}{\pi}\right)
+
m\sum_{i=0}^1\log g_i
-
C\left(L_{\mathrm{sc}}+\frac{m^2 L_{\mathrm{sc}}}{k}\right).
\]

<!-- lean: Formalism.MainNotions.StandardLattice.Conclusion5 -->
**Definition (two-sided logarithmic bound).** For every section-B scale datum and every word $u$,
\[
\mathrm{lowB}\le \log X_u(\mathcal D)\le C\,m\,L_{\mathrm{sc}},
\]
where $\log X_u(\mathcal D)$ is the logarithmic standard degree attached to $u$.

<!-- lean: Formalism.MainNotions.StandardLattice.TorusPairsWithVariant -->
**Definition (torus-pair variant).** For every section-B datum, every $\Gamma\ge 1$, and every word $u$, if
\[
e^{\log X_u(\mathcal D)}\Gamma^{-2/(fk)}
\le
T_u
\le
e^{\log X_u(\mathcal D)}\Gamma^{-2/(fk)}
\left(1+\frac{1}{fk}\right),
\]
then
\[
\left|
\log\left(
\frac{\mathrm{duStarU}(u)(T_u^k-1)^f}
{\mathrm{DstarD}(\mathcal D)\,\Gamma^{-2}}
\right)
\right|
\le C,
\]
\[
\log T_u\le C\,m\,L_{\mathrm{sc}},
\]
and
\[
\mathrm{lowB}-\frac{2\log\Gamma}{fk}\le \log T_u.
\]

<!-- lean: Formalism.MainNotions.StandardLattice.VandermondeVariationBound -->
**Definition (Vandermonde variation bound).** For every section-B datum, every pair of words $u,u'$ and every $\rho$,
\[
\left|
\log \mathrm{vand}(\mathrm{uColR}(u,\rho))
-
\log \mathrm{vand}(\mathrm{uColR}(u',\rho))
\right|
\le
Ck\log k,
\]
and for every $u,u'$,
\[
\left|
\log X_u(\mathcal D)-\log X_{u'}(\mathcal D)
\right|
\le
C\log k.
\]

---

## Assembly of the global statement

<!-- lean: Formalism.MainNotions.StandardLattice.IntegralityFromMetric -->
**Definition (integrality from the metric).** For a parameter package $\mathcal D$, $\mathrm{IntegralityFromMetric}(\mathcal D)$ is defined to be the first global conclusion $\mathrm{Conclusion1}(\mathcal D)$.

<!-- lean: Formalism.MainNotions.StandardLattice.MassVolumeBoundsAll -->
**Definition (all mass and volume bounds).** The conjunction of the CM Siegel mass ratio, the general model Siegel mass ratio, and the logarithmic Euler-product zeta bound.

<!-- lean: Formalism.MainNotions.StandardLattice.VolumeMass -->
**Definition (volume–mass package).** The conjunction of the orthogonal-complement volume ratio, the identification of volume with mass, the standard mass ratio, and the host-field logarithmic Euler-product zeta bound.

<!-- lean: Formalism.MainNotions.StandardLattice.AbsoluteConstantSecondPart -->
**Definition (second absolute-constant part).** The first global conclusion implies all mass and volume bounds.

<!-- lean: Formalism.MainNotions.StandardLattice.HodgeTateFromSandwich -->
**Definition (Hodge–Tate from a sandwich).** The first global conclusion together with the volume tie implies the volume–mass package.

<!-- lean: Formalism.MainNotions.StandardLattice.Adm3 -->
**Definition (admissibility package).** The conjunction of the small-prime length bound, the nonvanishing Bessel period, and the family mass last-line formula.

<!-- lean: Formalism.MainNotions.StandardLattice.TheoremThreeCompactDual -->
**Definition (compact-dual representation theorem).** The admissibility package together with the scale tie implies the general representation-dimension bound.

<!-- lean: Formalism.MainNotions.StandardLattice.TowerRallisLemma -->
**Definition (tower Rallis lemma).** The general representation-dimension bound, the family mass last-line formula, and the existence of discrete-series realisations imply the pointwise bounds for the degree parameter.

<!-- lean: Formalism.MainNotions.StandardLattice.StandardLatticeProperties -->
**Definition (standard-lattice properties).** For a parameter package $\mathcal D$, level datum $\mathcal L$, and constant $C_3$, the conjunction of: the column and row index bounds, the rank identities, the prime order bound, the pro-group level property, the small-order prime stabiliser condition, the level index formula, the class number formula, the final level-rank formula, the existence of an orthonormal rank-$k$ lattice, and the lower bound for the standard degree parameter from the row gap.

<!-- lean: Formalism.MainNotions.StandardLattice.ThetaChernBoundOfLastLine -->
**Definition (theta-Chern bound of the last line).** The volume–mass package, the pointwise degree bounds, and the level admissibility condition imply all standard-lattice properties.

<!-- lean: Formalism.MainNotions.StandardLattice.PartFourSectionBStatement -->
**Definition (section-B statement).** For a parameter package $\mathcal D$, level datum $\mathcal L$, scale $\mathrm{sc}$, and constants $C_3,C_0$, all standard-lattice properties imply the section-B output data.

<!-- lean: Formalism.MainNotions.StandardLattice.Conclusion5₂ -->
**Definition (all conclusion-5 bounds).** The conjunction of the two-sided logarithmic bound, the torus-pair variant, and the Vandermonde variation bound.

<!-- lean: Formalism.MainNotions.StandardLattice.GGFromIrreducibility -->
**Definition (from irreducibility to the final bounds).** The volume–mass package, the pointwise degree bounds, the column and row index bounds, the rank identities, and the section-B output data imply all conclusion-5 bounds.

<!-- lean: Formalism.MainNotions.StandardLattice.admitted -->
**Definition (admitted data).** The conjunction of the admissibility package and the level admissibility condition.

<!-- lean: Formalism.MainNotions.StandardLattice.TiesP -->
**Definition (parameter ties).** The conjunction of the volume tie, the scale tie, and the existence of discrete-series realisations.

<!-- lean: Formalism.MainNotions.StandardLattice.Conclusion₂ -->
**Definition (full conclusion package).** For a parameter package $\mathcal D$, level datum $\mathcal L$, scale $\mathrm{sc}$, and constants $C_3,C_0,C$, the conjunction of the first global conclusion, all mass and volume bounds, the volume–mass package, the general representation-dimension bound, the pointwise degree bounds, all standard-lattice properties, the section-B output data, and all conclusion-5 bounds.

<!-- lean: Formalism.MainNotions.StandardLattice.Stmt -->
**Definition (global statement).** For a parameter package $\mathcal D$, level datum $\mathcal L$, scale $\mathrm{sc}$, and constants $C_3,C_0,C$, the global statement says: if the admitted data and the parameter ties hold, then the full conclusion package holds.

<!-- lean: Formalism.MainNotions.StandardLattice.stmt_of_items -->
**Theorem (assembly of the global statement).** For a parameter package $\mathcal D$, level datum $\mathcal L$, scale $\mathrm{sc}$, and constants $C_3,C_0,C$, suppose the first global conclusion, the second absolute-constant part, the Hodge–Tate sandwich, the compact-dual representation theorem, the tower Rallis lemma, the theta-Chern bound, the section-B statement, and the irreducibility-to-bounds statement all hold. Then the global statement $\mathrm{Stmt}(\mathcal D,\mathcal L,\mathrm{sc},C_3,C_0,C)$ holds.

The proof unpacks the admitted data and the parameter ties, applies the Hodge–Tate sandwich to the first global conclusion and the volume tie, applies the compact-dual theorem to the admissibility package and the scale tie, applies the tower Rallis lemma to the representation bound, the family mass last-line formula, and the discrete-series realisation, then applies the theta-Chern bound and the section-B statement. Finally it applies the irreducibility-to-bounds statement and assembles the required conjunction.

---

## Family versions

Let $\mathcal F$ be a parameter family at level $\varepsilon$, which supplies a threshold $x_1\in\mathbb R$, for each $x\in\mathbb R$ an index set $I_x$, for each $i\in I_x$ a parameter package $\mathcal D_{\mathcal F}(x,i)$ and a scale datum $\mathrm{sc}_{\mathcal F}(x,i)$, and for every $x>x_1$ and $i\in I_x$ an extended level datum $\mathcal L_{\mathcal F}(x,i)$ together with the formal-degree identities for $\mathrm{duStar}_u$ and $D^*$.

<!-- lean: Formalism.MainNotions.StandardLattice.FamilyPartOne -->
**Definition (first family conclusion).** For every scale $x$ and every index $i\in I_x$, the first global conclusion holds for the parameter package $\mathcal D_{\mathcal F}(x,i)$.

<!-- lean: Formalism.MainNotions.StandardLattice.FamilyMassVolumeBounds -->
**Definition (family volume–mass bounds).** For every $x$ and $i\in I_x$, the volume–mass package holds for $\mathcal D_{\mathcal F}(x,i)$.

<!-- lean: Formalism.MainNotions.StandardLattice.FamilyTheoremThreeGeneral -->
**Definition (family general representation theorem).** For every $x$ and $i\in I_x$, the general representation-dimension bound holds for $\mathcal D_{\mathcal F}(x,i)$ with constant $C_3$.

<!-- lean: Formalism.MainNotions.StandardLattice.FamilyTheoremThree -->
**Definition (family pointwise degree bounds).** For every $x$ and $i\in I_x$, the pointwise degree bounds hold for $\mathcal D_{\mathcal F}(x,i)$ with constant $C_3$.

<!-- lean: Formalism.MainNotions.StandardLattice.FamilyPartFour -->
**Definition (family standard-lattice properties).** For every $x>x_1$ and every $i\in I_x$, the standard-lattice properties hold for $\mathcal D_{\mathcal F}(x,i)$ with the level datum $\mathcal L_{\mathcal F}(x,i)$ and constant $C_3$.

<!-- lean: Formalism.MainNotions.StandardLattice.FamilyPartFourSectionB -->
**Definition (family section-B output).** For every $C_0$ there is $x_0$ such that for all $x\ge x_0$ with $x>x_1$ and all $i\in I_x$, the section-B output data hold for $\mathcal D_{\mathcal F}(x,i)$ with scale $\mathrm{sc}_{\mathcal F}(x,i)$ and constants $C_3,C_0$.

<!-- lean: Formalism.MainNotions.StandardLattice.PartFiveFamilyBounds -->
**Definition (family part-five bounds).** For every $C_0$ there are $C$ and $x_0$ such that for all $x\ge x_0$ with $x>x_1$ and all $i\in I_x$, all conclusion-5 bounds hold for $\mathcal D_{\mathcal F}(x,i)$ with scale $\mathrm{sc}_{\mathcal F}(x,i)$ and constants $C_0,C$.

<!-- lean: Formalism.MainNotions.StandardLattice.VolTieF -->
**Definition (family volume tie).** For every $x$ and $i\in I_x$, the volume tie holds for $\mathcal D_{\mathcal F}(x,i)$.

<!-- lean: Formalism.MainNotions.StandardLattice.DsigExF -->
**Definition (family discrete-series existence).** For every $x$ and $i\in I_x$, the existence of discrete-series realisations holds for $\mathcal D_{\mathcal F}(x,i)$.

<!-- lean: Formalism.MainNotions.StandardLattice.FamilyTheoremThreeAdmitted -->
**Definition (family admissibility).** For every $x$ and $i\in I_x$, the admissibility package holds for $\mathcal D_{\mathcal F}(x,i)$.

<!-- lean: Formalism.MainNotions.StandardLattice.FamilyLevelConditionAdmitted -->
**Definition (family level admissibility).** For every $x>x_1$ and every $i\in I_x$, the level admissibility condition holds for $\mathcal D_{\mathcal F}(x,i)$ with level datum $\mathcal L_{\mathcal F}(x,i)$.

<!-- lean: Formalism.MainNotions.StandardLattice.PeriodFamilyStatement -->
**Definition (period family statement).** This is exactly the first family conclusion.

<!-- lean: Formalism.MainNotions.StandardLattice.FamilyMassTheoremAll -->
**Definition (family mass theorem).** The first family conclusion implies all mass and volume bounds.

<!-- lean: Formalism.MainNotions.StandardLattice.DeterminantValueFamily -->
**Definition (determinant-value family statement).** The first family conclusion and the family volume tie imply the family volume–mass bounds.

<!-- lean: Formalism.MainNotions.StandardLattice.FamilyTheoremThreeAll -->
**Definition (family theorem three, all scales).** For a fixed $C_3$, the family admissibility statement implies the family general representation theorem with constant $C_3$.

<!-- lean: Formalism.MainNotions.StandardLattice.FlatLineDegreeFamilyStatement -->
**Definition (flat-line degree family statement).** For a fixed $C_3$, the family general representation theorem with constant $C_3$, family admissibility, and family discrete-series existence imply the family pointwise degree bounds with constant $C_3$.

<!-- lean: Formalism.MainNotions.StandardLattice.LiftNormFamilyStatement -->
**Definition (lift-norm family statement).** For a fixed $C_3$, the family volume–mass bounds, family pointwise degree bounds with constant $C_3$, and family level admissibility imply the family standard-lattice properties with constant $C_3$.

<!-- lean: Formalism.MainNotions.StandardLattice.FamilySectionBStatement -->
**Definition (family section-B statement).** For a fixed $C_3$, the family standard-lattice properties with constant $C_3$ imply the family section-B output with constant $C_3$.

<!-- lean: Formalism.MainNotions.StandardLattice.DegreeBoundFamilyStatement -->
**Definition (degree-bound family statement).** For a fixed $C_3$, the family volume–mass bounds, family pointwise degree bounds with constant $C_3$, family standard-lattice properties with constant $C_3$, and family section-B output with constant $C_3$ imply the family part-five bounds.

<!-- lean: Formalism.MainNotions.StandardLattice.AdmF -->
**Definition (family admitted data).** The conjunction of family admissibility and family level admissibility.

<!-- lean: Formalism.MainNotions.StandardLattice.TiesF -->
**Definition (family ties).** The conjunction of the family volume tie and family discrete-series existence.

<!-- lean: Formalism.MainNotions.StandardLattice.ConclusionOnFamily -->
**Definition (full family conclusion).** For a fixed $C_3$, the conjunction of the first family conclusion, all mass and volume bounds, family volume–mass bounds, family general representation theorem with constant $C_3$, family pointwise degree bounds with constant $C_3$, family standard-lattice properties with constant $C_3$, family section-B output with constant $C_3$, and family part-five bounds.

<!-- lean: Formalism.MainNotions.StandardLattice.KudlaFamilyStatement -->
**Definition (Kudla family statement).** For a fixed $C_3$, if the family admitted data and the family ties hold, then the full family conclusion with constant $C_3$ holds.

<!-- lean: Formalism.MainNotions.StandardLattice.stmtF_of_items -->
**Theorem (assembly of the family statement).** For every family parameter $\mathcal F$ and real constant $C_3$, suppose the period family statement, the family mass theorem, the determinant-value family statement, the family theorem three all-scales statement with constant $C_3$, the flat-line degree family statement with constant $C_3$, the lift-norm family statement with constant $C_3$, the family section-B statement with constant $C_3$, and the degree-bound family statement with constant $C_3$ all hold. Then the Kudla family statement with constant $C_3$ holds.

The proof unpacks the family admitted data and family ties, applies the determinant-value statement to the period family statement and the family volume tie, applies the all-scales theorem to family admissibility, applies the flat-line degree statement to the family representation theorem with constant $C_3$, family admissibility, and family discrete-series existence, then applies the lift-norm statement and the family section-B statement. Finally it applies the degree-bound statement and assembles the required conjunction.

---

## Final family tie facts

<!-- lean: Formalism.MainNotions.StandardLattice.FactDuStar -->
**Definition (duStar tie).** For every word $u\in\mathcal W_{\mathcal D}$, the real number $\mathrm{duStar}_u$ equals the explicit standard expression $\mathrm{duStarU}(\mathcal D,u)$.

<!-- lean: Formalism.MainNotions.StandardLattice.FactDstar -->
**Definition (Dstar tie).** The parameter $D^*_{\mathcal D}$ equals the explicit standard expression $\mathrm{DstarD}(\mathcal D)$.

<!-- lean: Formalism.MainNotions.StandardLattice.factDuStar_fam -->
**Theorem (duStar tie in a family).** For every parameter family $\mathcal F$, every $x>x_1$, and every $i\in I_x$, the duStar tie holds for $\mathcal D_{\mathcal F}(x,i)$.

*Proof.* This holds directly from the defining specification of the extended family data at $x>x_1$. \(\square\)

<!-- lean: Formalism.MainNotions.StandardLattice.factDstar_fam -->
**Theorem (Dstar tie in a family).** For every parameter family $\mathcal F$, every $x>x_1$, and every $i\in I_x$, the Dstar tie holds for $\mathcal D_{\mathcal F}(x,i)$.

*Proof.* This holds directly from the defining specification of the extended family data at $x>x_1$. \(\square\)
