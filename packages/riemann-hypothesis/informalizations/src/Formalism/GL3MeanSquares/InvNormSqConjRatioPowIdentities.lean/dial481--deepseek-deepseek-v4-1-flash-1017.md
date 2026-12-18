---
module: "src/Formalism/GL3MeanSquares/InvNormSqConjRatioPowIdentities.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module states nineteen named propositions (without proving them) used in global bound refinements: short-interval lower bounds for primes, absorption of prime-divisor errors, passage from short intervals to primes in arithmetic progressions, Lipschitz estimates for weighted sums, parallelogram rigidity, cycle-valuation cancellation, a lower bound for totally complex algebraic integers, Euler-product bounds, and several rank, dimension, discriminant, tableau, character, and complex-conjugation estimates. Each definition below packages a mathematical proposition rather than proving it here.

Throughout, write
\[
\operatorname{Li}(x) = \int_2^x \frac{dt}{\log t}
\]
for the logarithmic integral from \(2\), and for an integer \(\theta\) and real numbers \(\beta,x\), set
\[
E_{\mathrm{main}}(\theta,\beta,x)=\operatorname{Li}(x)-\theta\operatorname{Li}(x^{\beta}).
\]
Also, for real \(C_r,c_r,B,x\), write
\[
R(C_r,c_r,B,x)=C_r e^{-c_r\log x/\log B}+C_r e^{-c_r\sqrt{\log x}}.
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.ShortIntervalLowerBound -->
**Definition 1 (Short-interval lower bound).** This proposition asserts that for every positive real \(C_0,C_r,c_r,c_b\), there exist reals \(C'_0,c\) with \(C_0\le C'_0\) and \(0<c\), such that for all real \(B,G,\beta\), every integer \(\theta\in\{-1,0,1\}\), every pair of functions \(\pi_1,\pi_2:\mathbb R\to\mathbb N\), and every function \(\eta':\mathbb R\to\mathbb R\), if
- \(4\le B\), \(1\le G\), and \(G\le B\);
- whenever \(\theta\ne0\), one has \(1/2\le\beta<1\) and
  \[
  \frac{c_b}{B^2\log B}\le 1-\beta;
  \]
- \(\pi_2(Y)\le 2\sqrt{Y}\) for all \(Y\ge1\);
- \(0\le\eta'(Y)\le 3\log B\) for all \(Y\);
- for all \(Y\ge B^{C_0}\),
  \[
  \left|G\bigl(\pi_1(Y)+\pi_2(Y)+\eta'(Y)\bigr)-E_{\mathrm{main}}(\theta,\beta,Y)\right|
  \le R(C_r,c_r,B,Y)E_{\mathrm{main}}(\theta,\beta,Y),
  \]
then for every real \(X\ge B^{C'_0}\),
\[
c B^{-5}\frac{X}{\log X}\le E_{\mathrm{main}}(\theta,\beta,X),
\]
and for every real \(h\le1\) satisfying
\[
R(C_r,c_r,B,X)\le \frac{h}{100},
\qquad
B^7\le h X^{1/3},
\]
one has
\[
c h B^{-6}\frac{X}{\log X}
\le \pi_1(X(1+h))-\pi_1(X).
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.PrimeDivisorCountAbsorption -->
**Definition 2 (Prime-divisor count absorption).** This proposition asserts that for every positive real \(C_0,C_r,c_r,c_b\), there exists \(C'_0\ge C_0\) such that for all real \(B,G,\beta\), every integer \(\theta\in\{-1,0,1\}\), and all functions \(P,\eta':\mathbb R\to\mathbb R\), if
- \(4\le B\), \(1\le G\), and \(G\le B\);
- whenever \(\theta\ne0\), one has \(1/2\le\beta<1\) and
  \[
  \frac{c_b}{B^2\log B}\le 1-\beta;
  \]
- \(0\le\eta'(Y)\le 3\log B\) for all \(Y\);
- for all \(Y\ge B^{C_0}\),
  \[
  \left|G\bigl(P(Y)+\eta'(Y)\bigr)-E_{\mathrm{main}}(\theta,\beta,Y)\right|
  \le R(C_r,c_r,B,Y)E_{\mathrm{main}}(\theta,\beta,Y),
  \]
then for all \(Y\ge B^{C'_0}\),
\[
\left|G P(Y)-E_{\mathrm{main}}(\theta,\beta,Y)\right|
\le R(2C_r,c_r,B,Y)E_{\mathrm{main}}(\theta,\beta,Y).
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.PrimeCountAsymptoticInProgressions -->
**Definition 3 (Prime-count asymptotic in progressions).** For real parameters \(C_0,C_r,c_r,c_b\), the property asserts: for every pair of natural numbers \(m,a\) with \(3\le m\) and \(\gcd(a,m)=1\), there exist an integer \(\theta\in\{-1,0,1\}\), a real \(\beta\), and a function \(\eta':\mathbb R\to\mathbb R\) such that
- if \(\theta\ne0\), then \(1/2\le\beta<1\) and
  \[
  \frac{c_b}{(4m)^2\log(4m)}\le 1-\beta;
  \]
- \(0\le\eta'(Y)\le 3\log(4m)\) for all \(Y\);
- for all \(Y\ge(4m)^{C_0}\),
  \[
  \left|
  \varphi(m)\left(
  \#\{p\in[1,\lfloor Y\rfloor]: p\text{ prime},\ p\equiv a\pmod{m}\}
  +\eta'(Y)
  \right)
  -E_{\mathrm{main}}(\theta,\beta,Y)
  \right|
  \le R(C_r,c_r,4m,Y)E_{\mathrm{main}}(\theta,\beta,Y),
  \]
where \(\varphi\) is Euler’s totient function.

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.ShortIntervalImpliesProgressions -->
**Definition 4 (Short intervals imply progressions).** First define \(P_{\mathrm{AP}}(C_0,C_r,c_r,c)\) to mean: for all natural numbers \(m,a\) with \(3\le m\) and \(\gcd(a,m)=1\), and all real \(Y,h\), if
\[
(4m)^{C_0}\le Y,
\quad
h\le1,
\quad
R(C_r,c_r,4m,Y)\le \frac{h}{100},
\quad
(4m)^7\le h Y^{1/3},
\]
then
\[
c h(4m)^{-6}\frac{Y}{\log Y}
\le
\#\{p\in(\lfloor Y\rfloor,\lfloor Y(1+h)\rfloor]:
p\text{ prime},\ p\equiv a\pmod{m}\}.
\]
The property then asserts that if the short-interval lower bound of Definition 1 holds, then for every positive \(C_0,C_r,c_r,c_b\), the prime-count asymptotic property of Definition 3 for these parameters implies that there exist real \(C'_0,c\) with \(C'_0>0\) and \(c>0\) such that
\[
P_{\mathrm{AP}}(C'_0,C_r,c_r,c)
\]
holds.

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.LipschitzWeightedSums -->
**Definition 5 (Lipschitz weighted sums).** For a complex sequence \(a:\mathbb N\to\mathbb C\), a complex number \(S\), and a real \(y\), set
\[
G_\chi(a,S,y)=\sum_{n=1}^{\lfloor y\rfloor}a(n)\left(\frac{y}{n}-1\right)-y S.
\]
For a real sequence \(b:\mathbb N\to\mathbb R\) and a real \(y\), set
\[
G_{\mathrm{one}}(b,y)=\sum_{n=1}^{\lfloor y\rfloor}b(n)\left(\frac{y}{n}-1\right)
-y(\log y-1-\gamma),
\]
where \(\gamma\) is the Euler–Mascheroni constant. The property is the conjunction of two assertions.

First, if \(a:\mathbb N\to\mathbb C\) satisfies
\[
\sum_{n=1}^{\lfloor y\rfloor}\lVert a(n)\rVert\le 2y
\qquad\text{for all }y\ge0,
\]
then for all real \(A,w_0,w_1,w_2\) with
\[
0<w_0\le w_1\le w_2\le A,
\]
one has
\[
\left\lVert
w_2 G_\chi\!\left(a,S,\frac{A}{w_2}\right)
-w_1 G_\chi\!\left(a,S,\frac{A}{w_1}\right)
\right\rVert
\le \frac{3A}{w_0}(w_2-w_1).
\]

Second, if \(b:\mathbb N\to\mathbb R\) satisfies \(b(n)\ge0\) for all \(n\) and
\[
\sum_{n=1}^{\lfloor y\rfloor}b(n)\le 2y
\qquad\text{for all }y\ge0,
\]
then for all real \(A,w_0,w_1,w_2\) with
\[
0<w_0\le w_1\le w_2\le A,
\]
one has
\[
\left|
w_2 G_{\mathrm{one}}\!\left(b,\frac{A}{w_2}\right)
-w_1 G_{\mathrm{one}}\!\left(b,\frac{A}{w_1}\right)
\right|
\le \frac{3A}{w_0}(w_2-w_1).
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.ParallelogramMax -->
**Definition 6 (Parallelogram maximum).** Let \(T\) be a finite abelian group, and let \(M_0,m:T\to\mathbb R\). If
\[
M_0(P+Q)+M_0(P-Q)-2M_0(P)=2m(Q)
\]
for all \(P,Q\in T\) with \(Q\ne0\), and if \(M_0(0)=0\), then
\[
m(Q)=0\quad(Q\ne0),
\qquad
M_0(P)=0\quad(P\in T).
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.BRValuation -->
**Definition 7 (Cycle-valuation identity).** Let \(E\) be a finite set, let \(\phi,c\) be permutations of \(E\), let \(\kappa:E\to\mathbb Z/2\mathbb Z\), and let \(\tau_0\in E\). Let
\[
C=\{\tau\in E:\tau\text{ lies in the same }\phi\text{-cycle as }\tau_0\}.
\]
Assume \(C\cap c(C)=\varnothing\). Then for every integer \(i\) and every pair of functions \(v,s':E\to\mathbb Z\), if
\[
v(\tau)=i\quad(\tau\in C),
\qquad
v(\tau)=-i\quad(\tau\in c(C)),
\]
and \(v(\tau)=0\) whenever \(\tau\notin C\cup c(C)\), then
\[
\sum_{\substack{\tau\in E\\ \kappa(\tau)=0}}-s'(\tau)v(\tau)
=
-i\left(
\sum_{\substack{\tau\in C\\ \kappa(\tau)=0}}s'(\tau)
-
\sum_{\substack{\tau\in c(C)\\ \kappa(\tau)=0}}s'(\tau)
\right).
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.Ms_min -->
**Definition 8 (Minimum mass bound).** For every totally complex number field \(K\), and every nonzero algebraic integer \(x\in\mathcal O_K\),
\[
\#\{\text{infinite places of }K\}
\le
\sum_{w}|w(x)|^2,
\]
where the left-hand side is regarded as a real number, the sum is over all infinite places \(w\) of \(K\), and \(|w(x)|\) denotes the archimedean absolute value of \(x\) at the infinite place \(w\).

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.LogLFunctionEulerBound -->
**Definition 9 (Euler-product bound for the \(L\)-function).** Let \(K\) be a number field with a star involution \(\star\) and ring of integers \(\mathcal O_K\). Call \(K\) CM-unramified if it is totally complex; the involution satisfies
\[
\phi(\star a)=\overline{\phi(a)}
\]
for every complex embedding \(\phi:K\to\mathbb C\) and every \(a\in K\); and for every maximal ideal \(\mathfrak p\subset\mathcal O_K\), there exist \(\theta,t\in\mathcal O_K\) whose images in \(K\) satisfy
\[
t=\star(\theta),
\qquad
\theta-t\notin\mathfrak p.
\]
For an integer \(M\ge2\) and a maximal ideal \(\mathfrak p\subset\mathcal O_K\), set
\[
e(\mathfrak p)=
\begin{cases}
\left(1-(-1)^{M}\operatorname{Nm}(\mathfrak p)^{-M/2}\right)^{-1},
& \text{if }\overline{\mathfrak p}=\mathfrak p,\\[1ex]
\left(1-\operatorname{Nm}(\mathfrak p)^{-M}\right)^{-1/2},
& \text{otherwise},
\end{cases}
\]
where \(\operatorname{Nm}\) is the absolute ideal norm and \(\overline{\mathfrak p}\) denotes the conjugate ideal of \(\mathfrak p\) under \(\star\). Let
\[
L(M)=\prod_{\mathfrak p}e(\mathfrak p)
\]
over all maximal ideals \(\mathfrak p\), let \(d\) be the number of infinite places of \(K\), and let
\[
\zeta(M)=\sum_{n=1}^{\infty}n^{-M}.
\]
The property asserts that for every CM-unramified \(K\) and every integer \(M\ge2\), the product defining \(L(M)\) is multipliable, \(L(M)>0\), and
\[
\left|\log L(M)\right|
\le d\log\zeta(M).
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.RankThresholdInequalityEventually -->
**Definition 10 (Rank-threshold inequality).** For all real \(C,L\) and all natural numbers \(f,m,k\), if
\[
0\le C,\quad 1\le L,\quad 1\le f,\quad 2\le m,
\]
\(m\) is even, and \(m\le k\), then with
\[
r=k+m-1,\qquad
p=k+\frac{m}2-1,\qquad
q=\frac{m}2,
\]
one has
\[
e^{-r}\le \frac13,
\qquad
p+q=r,
\qquad
\min(p,q)=q,
\]
and
\[
\frac{C q(p q)^3 r\log r}{(1/3)^2}
\le
9C r^{19}f^5 L.
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.RankMulPowThreeHalvesLeFourthPower -->
**Definition 11 (Rank times three-halves power bound).** For all natural numbers \(f,m,k\) and real \(L\), if
\[
2\le m,\qquad 1\le f,\qquad 1\le k,\qquad 1\le L,
\]
then
\[
120\,(k+m-1)\left\lfloor\frac{m}2\right\rfloor^{3/2}
\le
120\,(k+m-1)^{19}f^5 L.
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.DimensionMassJointBound -->
**Definition 12 (Dimension-mass joint bound).** For every natural number \(f\), every real \(D^\star,\mu,I\), and every pair of functions \(d_\sigma,\dim:\mathbb N\to\mathbb R\), if
\[
\mu>0,\qquad I>0,
\]
\[
\dim(\rho)\ge0\quad(\rho<f),
\qquad
\frac23\dim(\rho)\le d_\sigma(\rho)\quad(\rho<f),
\]
and
\[
D^\star=\mu I\prod_{\rho=0}^{f-1}d_\sigma(\rho),
\]
then
\[
\left(\frac23\right)^{f}\mu I
\prod_{\rho=0}^{f-1}\dim(\rho)
\le D^\star.
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.DiscriminantTermBound -->
**Definition 13 (Discriminant term bound).** For all natural numbers \(k,m\) and all real \(L,v_E\), if
\[
1\le m\le k,
\qquad
\pi\le v_E,
\qquad
\log v_E\le L,
\]
then
\[
-\frac{L+\log2}{2}
\le
-\frac{m-1}{2k}\log(2v_E)
\le 0.
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.TableauExponentRange -->
**Definition 14 (Tableau exponent range).** Let \(\mu\) be a Young diagram, let \(T\) be a semistandard Young tableau of shape \(\mu\), let \(j\in\mathbb N\), and let \(\mathit{last},\mathit{first},s,\nu_1\in\mathbb Z\). If
\[
\mathit{first}=\mathit{last}+\mu(0),
\qquad
\nu_1=\mathit{first}+s,
\qquad
0\le s,
\qquad
0\le\nu_1,
\]
where \(\mu(0)\) is the length of the first row of \(\mu\), then, writing \(N_j(T)\) for the number of cells of \(T\) containing \(j\),
\[
\mathit{last}\le \mathit{last}+N_j(T)
\le \mathit{first},
\]
and
\[
\max(\mathit{first},0)\le \nu_1.
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.IndicatorKernelSum -->
**Definition 15 (Indicator kernel sum).** Let \(q\) be prime, let \(n,n'\in\mathbb N\), let
\[
f^{W}:\{1,\ldots,n'\}\to\mathbb Z,
\qquad
x^{0}:\{1,\ldots,n\}\to\mathbb Z,
\]
and let \(X\) be an \(n'\times n\) matrix with rational entries. Assume that the vector \((x^{0}(j)\bmod q)_j\) is not zero in \((\mathbb Z/q\mathbb Z)^{n}\). Put
\[
e_1(j)=\frac{x^{0}(j)}{q}\in\mathbb Q.
\]
Let \(\operatorname{int}(X)\) mean that every entry of \(X\) is an integer. Let \(\operatorname{RHS}\) mean that \(\operatorname{int}(X)\) holds and there exists \(z\in\mathbb Z\) such that
\[
\sum_i f^{W}(i)\,(X x^{0})_i=z,
\qquad
z\equiv1\pmod{q}.
\]
For \(x^{W}:\{1,\ldots,n'\}\to\mathbb Z/q\mathbb Z\), let \(U(x^{W})\) mean
\[
\sum_i f^{W}(i)x^{W}_i=1,
\qquad
\operatorname{int}(X),
\qquad
\forall i,\quad
(X e_1)_i-\frac{\operatorname{lift}(x^{W}_i)}{q}\in\mathbb Z,
\]
where \(\operatorname{lift}\) is the representative in \(\{0,\ldots,q-1\}\). For \(f:\{1,\ldots,n\}\to\mathbb Z/q\mathbb Z\), let \(K(f)\) mean
\[
\sum_j f_j\,(x^{0}(j)\bmod q)=1,
\qquad
\operatorname{int}(X),
\]
and for every \(j\) there exists \(z_j\in\mathbb Z\) such that
\[
\sum_i f^{W}(i)X(i,j)=z_j,
\qquad
z_j\equiv f_j\pmod{q}.
\]
The property asserts that if \(\operatorname{RHS}\) holds, then the set of \(x^{W}\) satisfying \(U\) has cardinality \(1\), and the set of \(f\) satisfying \(K\) has cardinality \(1\); if \(\operatorname{RHS}\) fails, then both sets have cardinality \(0\).

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.CharactersCancelScalar -->
**Definition 16 (Character scalar cancellation).** This proposition asserts that for any commutative groups \(A,H\), group homomorphisms \(\chi,\mu:A\to H\), integers \(M,M',g\in\mathbb Z\), and element \(\varpi\in A\), if \(M'-M=g\), then
\[
\left(
(\mu\chi^{-M'})(\varpi)
(\mu^{-1}\chi^{M})(\varpi)
\right)^{-1}
=
\chi(\varpi)^{g},
\]
and
\[
\chi(\varpi)^{-g}
\left(
(\mu\chi^{-M'})(\varpi)
(\mu^{-1}\chi^{M})(\varpi)
\right)^{-1}
=1.
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.TriangularSumExponentBound -->
**Definition 17 (Triangular-sum exponent bound).** For all natural numbers \(m,n_T\) and all real \(t,f,N,\mathit{sumW},e_1\), if
\[
e_1\le 2\mathit{sumW}+f N,
\]
then
\[
m e_1
+n_T\frac{t+1}{2}\frac{m(m+1)}2
\le
\sum_{j=1}^{m}
\left(
2\mathit{sumW}+f N
+n_T\frac{(t+1)(m+1)}4
\right).
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.ExponentBudgetLogBound -->
**Definition 18 (Exponent budget logarithmic bound).** Let \(\iota\) be a finite set, let \(W:\iota\to\mathbb R\), let \(n_T,m,t\in\mathbb N\), and let \(N,b,L,\log T,C_0\in\mathbb R\). Assume
\[
0\le W(\tau)\le 2b\quad(\tau\in\iota),
\]
\[
n_T\le|\iota|,
\qquad
1\le m,
\qquad
1\le t,
\]
\[
0\le N\le b,
\qquad
t m\le b,
\]
and
\[
0\le\log T\le C_0 m L.
\]
Set
\[
Q
=
2\sum_{\tau\in\iota}W(\tau)
+|\iota|N
+n_T\frac{(t+1)(m+1)}4.
\]
Then
\[
0\le Q\log T
\]
and
\[
Q\log T
\le
6C_0|\iota|b m L.
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.InvNormSqConjRatioPowIdentities -->
**Definition 19 (Norm-square and conjugation ratio identities).** For every nonzero complex number \(z\) and every \(g\in\mathbb N\), put
\[
N(z)=z\overline{z}=|z|^2.
\]
Then
\[
\left\lVert
\bigl(N(z)^{g}\bigr)^{-1}
\left(\frac{z}{\overline{z}}\right)^{g}
\right\rVert
=
\bigl(N(z)^{g}\bigr)^{-1},
\]
\[
\bigl(N(z)^{g}\bigr)^{-1}
\left(\frac{z}{\overline{z}}\right)^{g}
=
\left((\overline{z})^{2g}\right)^{-1},
\]
and
\[
\bigl(N(z)^{g}\bigr)^{-1}
\left(\frac{\overline{z}}{z}\right)^{g}
=
\left(z^{2g}\right)^{-1}.
\]
