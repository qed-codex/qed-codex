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

Throughout, for real \(e,\beta_E,x_E\), write
\[
E_{\mathrm{main}}(e,\beta_E,x_E)=\operatorname{Li}(x_E)-e\operatorname{Li}(x_E^{\beta_E}),
\]
where \(\operatorname{Li}\) is the logarithmic integral. Also, for real \(C_R,c_R,B_R,x_R\), write
\[
R(C_R,c_R,B_R,x_R)=C_R e^{-c_R\log x_R/\log B_R}+C_R e^{-c_R\sqrt{\log x_R}}.
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.ShortIntervalLowerBound -->
**Definition 1 (Short-interval lower bound).** This proposition asserts that for every positive real \(C_{0,1},C_{r,1},c_{r,1},c_{b,1}\), there exist reals \(C'_{0,1},c_1\) with \(C_{0,1}\le C'_{0,1}\) and \(0<c_1\), such that for all real \(B_1,G_1,\beta_1\), every integer \(\theta_1\in\{-1,0,1\}\), every pair of functions \(p_{1,1},p_{2,1}:\mathbb R\to\mathbb N\), and every function \(\eta'_1:\mathbb R\to\mathbb R\), if
- \(4\le B_1\), \(1\le G_1\), and \(G_1\le B_1\);
- whenever \(\theta_1\ne0\), one has \(1/2\le\beta_1<1\) and
  \[
  \frac{c_{b,1}}{B_1^2\log B_1}\le 1-\beta_1;
  \]
- \(p_{2,1}(Y_1)\le 2\sqrt{Y_1}\) for all \(Y_1\ge1\);
- \(0\le\eta'_1(Y_1)\le 3\log B_1\) for all \(Y_1\);
- for all \(Y_1\ge B_1^{C_{0,1}}\),
  \[
  \left|G_1\bigl(p_{1,1}(Y_1)+p_{2,1}(Y_1)+\eta'_1(Y_1)\bigr)-E_{\mathrm{main}}(\theta_1,\beta_1,Y_1)\right|
  \le R(C_{r,1},c_{r,1},B_1,Y_1)E_{\mathrm{main}}(\theta_1,\beta_1,Y_1),
  \]
then for every real \(X_1\ge B_1^{C'_{0,1}}\),
\[
c_1B_1^{-5}\frac{X_1}{\log X_1}\le E_{\mathrm{main}}(\theta_1,\beta_1,X_1),
\]
and for every real \(h_1\le1\) satisfying
\[
R(C_{r,1},c_{r,1},B_1,X_1)\le \frac{h_1}{100},
\qquad
B_1^7\le h_1X_1^{1/3},
\]
one has
\[
c_1h_1B_1^{-6}\frac{X_1}{\log X_1}
\le p_{1,1}(X_1(1+h_1))-p_{1,1}(X_1).
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.PrimeDivisorCountAbsorption -->
**Definition 2 (Prime-divisor count absorption).** This proposition asserts that for every positive real \(C_{0,2},C_{r,2},c_{r,2},c_{b,2}\), there exists \(C'_{0,2}\ge C_{0,2}\) such that for all real \(B_2,G_2,\beta_2\), every integer \(\theta_2\in\{-1,0,1\}\), and all functions \(P_2,\eta'_2:\mathbb R\to\mathbb R\), if
- \(4\le B_2\), \(1\le G_2\), and \(G_2\le B_2\);
- whenever \(\theta_2\ne0\), one has \(1/2\le\beta_2<1\) and
  \[
  \frac{c_{b,2}}{B_2^2\log B_2}\le 1-\beta_2;
  \]
- \(0\le\eta'_2(Y_2)\le 3\log B_2\) for all \(Y_2\);
- for all \(Y_2\ge B_2^{C_{0,2}}\),
  \[
  \left|G_2\bigl(P_2(Y_2)+\eta'_2(Y_2)\bigr)-E_{\mathrm{main}}(\theta_2,\beta_2,Y_2)\right|
  \le R(C_{r,2},c_{r,2},B_2,Y_2)E_{\mathrm{main}}(\theta_2,\beta_2,Y_2),
  \]
then for all \(Y_2\ge B_2^{C'_{0,2}}\),
\[
\left|G_2P_2(Y_2)-E_{\mathrm{main}}(\theta_2,\beta_2,Y_2)\right|
\le R(2C_{r,2},c_{r,2},B_2,Y_2)E_{\mathrm{main}}(\theta_2,\beta_2,Y_2).
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.PrimeCountAsymptoticInProgressions -->
**Definition 3 (Prime-count asymptotic in progressions).** For real parameters \(C_{0,3},C_{r,3},c_{r,3},c_{b,3}\), the property asserts: for every pair of natural numbers \(m_3,a_3\) with \(3\le m_3\) and \(\gcd(a_3,m_3)=1\), there exist an integer \(\theta_3\in\{-1,0,1\}\), a real \(\beta_3\), and a function \(\eta'_3:\mathbb R\to\mathbb R\) such that
- if \(\theta_3\ne0\), then \(1/2\le\beta_3<1\) and
  \[
  \frac{c_{b,3}}{(4m_3)^2\log(4m_3)}\le 1-\beta_3;
  \]
- \(0\le\eta'_3(Y_3)\le 3\log(4m_3)\) for all \(Y_3\);
- for all \(Y_3\ge(4m_3)^{C_{0,3}}\),
  \[
  \left|
  \varphi(m_3)\left(
  \#\{p\in[1,\lfloor Y_3\rfloor]: p\text{ prime},\ p\equiv a_3\pmod{m_3}\}
  +\eta'_3(Y_3)
  \right)
  -E_{\mathrm{main}}(\theta_3,\beta_3,Y_3)
  \right|
  \le R(C_{r,3},c_{r,3},4m_3,Y_3)E_{\mathrm{main}}(\theta_3,\beta_3,Y_3),
  \]
where \(\varphi\) is Euler’s totient function.

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.ShortIntervalImpliesProgressions -->
**Definition 4 (Short intervals imply progressions).** First define \(P_{\mathrm{AP}}(C_0^{\mathrm{ap}},C_r^{\mathrm{ap}},c_r^{\mathrm{ap}},c^{\mathrm{ap}})\) to mean: for all natural numbers \(m_{\mathrm{ap}},a_{\mathrm{ap}}\) with \(3\le m_{\mathrm{ap}}\) and \(\gcd(a_{\mathrm{ap}},m_{\mathrm{ap}})=1\), and all real \(Y_{\mathrm{ap}},h_{\mathrm{ap}}\), if
\[
(4m_{\mathrm{ap}})^{C_0^{\mathrm{ap}}}\le Y_{\mathrm{ap}},
\quad
h_{\mathrm{ap}}\le1,
\quad
R(C_r^{\mathrm{ap}},c_r^{\mathrm{ap}},4m_{\mathrm{ap}},Y_{\mathrm{ap}})\le \frac{h_{\mathrm{ap}}}{100},
\quad
(4m_{\mathrm{ap}})^7\le h_{\mathrm{ap}}Y_{\mathrm{ap}}^{1/3},
\]
then
\[
c^{\mathrm{ap}}h_{\mathrm{ap}}(4m_{\mathrm{ap}})^{-6}\frac{Y_{\mathrm{ap}}}{\log Y_{\mathrm{ap}}}
\le
\#\{p\in(\lfloor Y_{\mathrm{ap}}\rfloor,\lfloor Y_{\mathrm{ap}}(1+h_{\mathrm{ap}})\rfloor]:
p\text{ prime},\ p\equiv a_{\mathrm{ap}}\pmod{m_{\mathrm{ap}}}\}.
\]
The property then asserts that if the short-interval lower bound of Definition 1 holds, then for every positive \(C_{0,4},C_{r,4},c_{r,4},c_{b,4}\), the prime-count asymptotic property of Definition 3 for these parameters implies that there exist real \(C'_{0,4},c_4\) with \(C'_{0,4}>0\), \(c_4>0\), and such that
\[
P_{\mathrm{AP}}(C'_{0,4},C_{r,4},c_{r,4},c_4)
\]
holds.

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.LipschitzWeightedSums -->
**Definition 5 (Lipschitz weighted sums).** For a complex sequence \(a_5:\mathbb N\to\mathbb C\), a complex number \(S_5\), and a real \(y_5\), set
\[
G_\chi(a_5,S_5,y_5)=\sum_{n=1}^{\lfloor y_5\rfloor}a_5(n)\left(\frac{y_5}{n}-1\right)-y_5S_5.
\]
For a real sequence \(b_5:\mathbb N\to\mathbb R\) and a real \(y_5\), set
\[
G_{\mathrm{one}}(b_5,y_5)=\sum_{n=1}^{\lfloor y_5\rfloor}b_5(n)\left(\frac{y_5}{n}-1\right)
-y_5(\log y_5-1-\gamma),
\]
where \(\gamma\) is the Euler–Mascheroni constant. The property is the conjunction of two assertions.

First, if \(a_5\) satisfies
\[
\sum_{n=1}^{\lfloor y_5\rfloor}\lVert a_5(n)\rVert\le 2y_5
\qquad\text{for all }y_5\ge0,
\]
then for all real \(A_5,w_{0,5},w_{1,5},w_{2,5}\) with
\[
0<w_{0,5}\le w_{1,5}\le w_{2,5}\le A_5,
\]
one has
\[
\left\lVert
w_{2,5}G_\chi\!\left(a_5,S_5,\frac{A_5}{w_{2,5}}\right)
-w_{1,5}G_\chi\!\left(a_5,S_5,\frac{A_5}{w_{1,5}}\right)
\right\rVert
\le \frac{3A_5}{w_{0,5}}(w_{2,5}-w_{1,5}).
\]

Second, if \(b_5(n)\ge0\) for all \(n\) and
\[
\sum_{n=1}^{\lfloor y_5\rfloor}b_5(n)\le 2y_5
\qquad\text{for all }y_5\ge0,
\]
then for all real \(A'_5,w'_{0,5},w'_{1,5},w'_{2,5}\) with
\[
0<w'_{0,5}\le w'_{1,5}\le w'_{2,5}\le A'_5,
\]
one has
\[
\left|
w'_{2,5}G_{\mathrm{one}}\!\left(b_5,\frac{A'_5}{w'_{2,5}}\right)
-w'_{1,5}G_{\mathrm{one}}\!\left(b_5,\frac{A'_5}{w'_{1,5}}\right)
\right|
\le \frac{3A'_5}{w'_{0,5}}(w'_{2,5}-w'_{1,5}).
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.ParallelogramMax -->
**Definition 6 (Parallelogram maximum).** Let \(T_6\) be a finite abelian group, and let \(M_{0,6},m_6:T_6\to\mathbb R\). If
\[
M_{0,6}(P_6+Q_6)+M_{0,6}(P_6-Q_6)-2M_{0,6}(P_6)=2m_6(Q_6)
\]
for all \(P_6,Q_6\in T_6\) with \(Q_6\ne0\), and if \(M_{0,6}(0)=0\), then
\[
m_6(Q_6)=0\quad(Q_6\ne0),
\qquad
M_{0,6}(P_6)=0\quad(P_6\in T_6).
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.BRValuation -->
**Definition 7 (Cycle-valuation identity).** Let \(E_7\) be a finite set, let \(\phi_7,c_7\) be permutations of \(E_7\), let \(\kappa_7:E_7\to\mathbb Z/2\mathbb Z\), and let \(\tau_{0,7}\in E_7\). Let
\[
C_7=\{\tau\in E_7:\tau\text{ lies in the same }\phi_7\text{-cycle as }\tau_{0,7}\}.
\]
Assume \(C_7\cap c_7(C_7)=\varnothing\). Then for every integer \(i_7\) and every pair of functions \(v_7,s'_7:E_7\to\mathbb Z\), if
\[
v_7(\tau)=i_7\quad(\tau\in C_7),
\qquad
v_7(\tau)=-i_7\quad(\tau\in c_7(C_7)),
\]
and \(v_7(\tau)=0\) whenever \(\tau\notin C_7\cup c_7(C_7)\), then
\[
\sum_{\substack{\tau\in E_7\\ \kappa_7(\tau)=0}}-s'_7(\tau)v_7(\tau)
=
-i_7\left(
\sum_{\substack{\tau\in C_7\\ \kappa_7(\tau)=0}}s'_7(\tau)
-
\sum_{\substack{\tau\in c_7(C_7)\\ \kappa_7(\tau)=0}}s'_7(\tau)
\right).
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.Ms_min -->
**Definition 8 (Minimum mass bound).** For every totally complex number field \(K_8\), and every nonzero algebraic integer \(x_8\in\mathcal O_{K_8}\),
\[
\#\{\text{infinite places of }K_8\}
\le
\sum_{w_8}|w_8(x_8)|^2,
\]
where the left-hand side is regarded as a real number, the sum is over all infinite places \(w_8\) of \(K_8\), and \(|w_8(x_8)|\) denotes the archimedean absolute value of \(x_8\) at the infinite place \(w_8\).

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.LogLFunctionEulerBound -->
**Definition 9 (Euler-product bound for the \(L\)-function).** Let \(K_9\) be a number field with a star involution \(\star_9\) and ring of integers \(\mathcal O_9\). Call \(K_9\) CM-unramified if it is totally complex; the involution satisfies
\[
\phi(\star_9 a)=\overline{\phi(a)}
\]
for every complex embedding \(\phi:K_9\to\mathbb C\) and every \(a\in K_9\); and for every maximal ideal \(\mathfrak p_9\subset\mathcal O_9\), there exist \(\theta_9,t_9\in\mathcal O_9\) whose images in \(K_9\) satisfy
\[
t_9=\star_9(\theta_9),
\qquad
\theta_9-t_9\notin\mathfrak p_9.
\]
For \(M_9\ge2\) and a maximal ideal \(\mathfrak p_9\), set
\[
e_9(\mathfrak p_9)=
\begin{cases}
\left(1-(-1)^{M_9}\operatorname{Nm}(\mathfrak p_9)^{-M_9/2}\right)^{-1},
& \text{if }\overline{\mathfrak p_9}=\mathfrak p_9,\\[1ex]
\left(1-\operatorname{Nm}(\mathfrak p_9)^{-M_9}\right)^{-1/2},
& \text{otherwise},
\end{cases}
\]
where \(\operatorname{Nm}\) is the absolute ideal norm and \(\overline{\mathfrak p_9}\) denotes the conjugate ideal of \(\mathfrak p_9\) under \(\star_9\). Let
\[
L_9(M_9)=\prod_{\mathfrak p_9}e_9(\mathfrak p_9)
\]
over all maximal ideals, let \(d_9\) be the number of infinite places of \(K_9\), and let
\[
\zeta_9(M_9)=\sum_{n=1}^{\infty}n^{-M_9}.
\]
The property asserts that for every CM-unramified \(K_9\) and every integer \(M_9\ge2\), the product defining \(L_9(M_9)\) is multipliable, \(L_9(M_9)>0\), and
\[
\left|\log L_9(M_9)\right|
\le d_9\log\zeta_9(M_9).
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.RankThresholdInequalityEventually -->
**Definition 10 (Rank-threshold inequality).** For all real \(C_{10},L_{10}\) and all natural numbers \(f_{10},m_{10},k_{10}\), if
\[
0\le C_{10},\quad 1\le L_{10},\quad 1\le f_{10},\quad 2\le m_{10},
\]
\(m_{10}\) is even, and \(m_{10}\le k_{10}\), then with
\[
r_{10}=k_{10}+m_{10}-1,\qquad
p_{10}=k_{10}+\frac{m_{10}}2-1,\qquad
q_{10}=\frac{m_{10}}2,
\]
one has
\[
e^{-r_{10}}\le \frac13,
\qquad
p_{10}+q_{10}=r_{10},
\qquad
\min(p_{10},q_{10})=q_{10},
\]
and
\[
\frac{C_{10}q_{10}(p_{10}q_{10})^3r_{10}\log r_{10}}{(1/3)^2}
\le
9C_{10}r_{10}^{19}f_{10}^5L_{10}.
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.RankMulPowThreeHalvesLeFourthPower -->
**Definition 11 (Rank times three-halves power bound).** For all natural numbers \(f_{11},m_{11},k_{11}\) and real \(L_{11}\), if
\[
2\le m_{11},\qquad 1\le f_{11},\qquad 1\le k_{11},\qquad 1\le L_{11},
\]
then
\[
120\,(k_{11}+m_{11}-1)\left\lfloor\frac{m_{11}}2\right\rfloor^{3/2}
\le
120\,(k_{11}+m_{11}-1)^{19}f_{11}^5L_{11}.
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.DimensionMassJointBound -->
**Definition 12 (Dimension-mass joint bound).** For every natural number \(f_{12}\), every real \(D^\star_{12},\mu_{12},I_{12}\), and every pair of functions \(d_{\sigma,12},\dim_{12}:\mathbb N\to\mathbb R\), if
\[
\mu_{12}>0,\qquad I_{12}>0,
\]
\[
\dim_{12}(\rho)\ge0\quad(\rho<f_{12}),
\qquad
\frac23\dim_{12}(\rho)\le d_{\sigma,12}(\rho)\quad(\rho<f_{12}),
\]
and
\[
D^\star_{12}=\mu_{12}I_{12}\prod_{\rho=0}^{f_{12}-1}d_{\sigma,12}(\rho),
\]
then
\[
\left(\frac23\right)^{f_{12}}\mu_{12}I_{12}
\prod_{\rho=0}^{f_{12}-1}\dim_{12}(\rho)
\le D^\star_{12}.
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.DiscriminantTermBound -->
**Definition 13 (Discriminant term bound).** For all natural numbers \(k_{13},m_{13}\) and all real \(L_{13},v_{E,13}\), if
\[
1\le m_{13}\le k_{13},
\qquad
\pi_{13}\le v_{E,13},
\qquad
\log v_{E,13}\le L_{13},
\]
where \(\pi_{13}\) denotes the circle constant, then
\[
-\frac{L_{13}+\log2}{2}
\le
-\frac{m_{13}-1}{2k_{13}}\log(2v_{E,13})
\le 0.
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.TableauExponentRange -->
**Definition 14 (Tableau exponent range).** Let \(\mu_{14}\) be a Young diagram, let \(T_{14}\) be a semistandard Young tableau of shape \(\mu_{14}\), let \(j_{14}\in\mathbb N\), and let \(\mathit{last}_{14},\mathit{first}_{14},s_{14},\nu_{1,14}\in\mathbb Z\). If
\[
\mathit{first}_{14}=\mathit{last}_{14}+\mu_{14}(0),
\qquad
\nu_{1,14}=\mathit{first}_{14}+s_{14},
\qquad
0\le s_{14},
\qquad
0\le\nu_{1,14},
\]
where \(\mu_{14}(0)\) is the length of the first row of \(\mu_{14}\), then, writing \(N_{j_{14}}(T_{14})\) for the number of cells of \(T_{14}\) containing \(j_{14}\),
\[
\mathit{last}_{14}\le \mathit{last}_{14}+N_{j_{14}}(T_{14})
\le \mathit{first}_{14},
\]
and
\[
\max(\mathit{first}_{14},0)\le \nu_{1,14}.
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.IndicatorKernelSum -->
**Definition 15 (Indicator kernel sum).** Let \(q_{15}\) be prime, let \(n_{15},n'_{15}\in\mathbb N\), let
\[
f^{W}_{15}:\{1,\ldots,n'_{15}\}\to\mathbb Z,
\qquad
x^{0}_{15}:\{1,\ldots,n_{15}\}\to\mathbb Z,
\]
and let \(X_{15}\) be an \(n'_{15}\times n_{15}\) matrix with rational entries. Assume that the vector \((x^{0}_{15}(j)\bmod q_{15})_j\) is not zero in \((\mathbb Z/q_{15}\mathbb Z)^{n_{15}}\). Put
\[
e_{1,15}(j)=\frac{x^{0}_{15}(j)}{q_{15}}\in\mathbb Q.
\]
Let \(\operatorname{int}(X_{15})\) mean that every entry of \(X_{15}\) is an integer. Let \(\operatorname{RHS}_{15}\) mean that \(\operatorname{int}(X_{15})\) holds and there exists \(z_{15}\in\mathbb Z\) such that
\[
\sum_i f^{W}_{15}(i)\,(X_{15}x^{0}_{15})_i=z_{15},
\qquad
z_{15}\equiv1\pmod{q_{15}}.
\]
For \(x^{W}:\{1,\ldots,n'_{15}\}\to\mathbb Z/q_{15}\mathbb Z\), let \(U_{15}(x^{W})\) mean
\[
\sum_i f^{W}_{15}(i)x^{W}_i=1,
\qquad
\operatorname{int}(X_{15}),
\qquad
\forall i,\quad
(X_{15}e_{1,15})_i-\frac{\operatorname{lift}(x^{W}_i)}{q_{15}}\in\mathbb Z,
\]
where \(\operatorname{lift}\) is the representative in \(\{0,\ldots,q_{15}-1\}\). For \(f:\{1,\ldots,n_{15}\}\to\mathbb Z/q_{15}\mathbb Z\), let \(K_{15}(f)\) mean
\[
\sum_j f_j\,(x^{0}_{15}(j)\bmod q_{15})=1,
\qquad
\operatorname{int}(X_{15}),
\]
and for every \(j\) there exists \(z_{15,j}\in\mathbb Z\) such that
\[
\sum_i f^{W}_{15}(i)X_{15}(i,j)=z_{15,j},
\qquad
z_{15,j}\equiv f_j\pmod{q_{15}}.
\]
The property asserts that if \(\operatorname{RHS}_{15}\) holds, then the set of \(x^{W}\) satisfying \(U_{15}\) has cardinality \(1\), and the set of \(f\) satisfying \(K_{15}\) has cardinality \(1\); if \(\operatorname{RHS}_{15}\) fails, then both sets have cardinality \(0\).

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.CharactersCancelScalar -->
**Definition 16 (Character scalar cancellation).** This proposition asserts that for any commutative groups \(A_{16},H_{16}\), group homomorphisms \(\chi_{16},\mu_{16}:A_{16}\to H_{16}\), integers \(M_{16},M'_{16},g_{16}\in\mathbb Z\), and element \(\varpi_{16}\in A_{16}\), if \(M'_{16}-M_{16}=g_{16}\), then
\[
\left(
(\mu_{16}\chi_{16}^{-M'_{16}})(\varpi_{16})
(\mu_{16}^{-1}\chi_{16}^{M_{16}})(\varpi_{16})
\right)^{-1}
=
\chi_{16}(\varpi_{16})^{g_{16}},
\]
and
\[
\chi_{16}(\varpi_{16})^{-g_{16}}
\left(
(\mu_{16}\chi_{16}^{-M'_{16}})(\varpi_{16})
(\mu_{16}^{-1}\chi_{16}^{M_{16}})(\varpi_{16})
\right)^{-1}
=1.
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.TriangularSumExponentBound -->
**Definition 17 (Triangular-sum exponent bound).** For all natural numbers \(m_{17},n_{T,17}\) and all real \(t_{17},f_{17},N_{17},\mathit{sumW}_{17},e_{1,17}\), if
\[
e_{1,17}\le 2\mathit{sumW}_{17}+f_{17}N_{17},
\]
then
\[
m_{17}e_{1,17}
+n_{T,17}\frac{t_{17}+1}{2}\frac{m_{17}(m_{17}+1)}2
\le
\sum_{j=1}^{m_{17}}
\left(
2\mathit{sumW}_{17}+f_{17}N_{17}
+n_{T,17}\frac{(t_{17}+1)(m_{17}+1)}4
\right).
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.ExponentBudgetLogBound -->
**Definition 18 (Exponent budget logarithmic bound).** Let \(\iota_{18}\) be a finite set, let \(W_{18}:\iota_{18}\to\mathbb R\), let \(n_{T,18},m_{18},t_{18}\in\mathbb N\), and let \(N_{18},b_{18},L_{18},\log T_{18},C_{0,18}\in\mathbb R\). Assume
\[
0\le W_{18}(\tau)\le 2b_{18}\quad(\tau\in\iota_{18}),
\]
\[
n_{T,18}\le|\iota_{18}|,
\qquad
1\le m_{18},
\qquad
1\le t_{18},
\]
\[
0\le N_{18}\le b_{18},
\qquad
t_{18}m_{18}\le b_{18},
\]
and
\[
0\le\log T_{18}\le C_{0,18}m_{18}L_{18}.
\]
Set
\[
Q_{18}
=
2\sum_{\tau\in\iota_{18}}W_{18}(\tau)
+|\iota_{18}|N_{18}
+n_{T,18}\frac{(t_{18}+1)(m_{18}+1)}4.
\]
Then
\[
0\le Q_{18}\log T_{18}
\]
and
\[
Q_{18}\log T_{18}
\le
6C_{0,18}|\iota_{18}|b_{18}m_{18}L_{18}.
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.InvNormSqConjRatioPowIdentities -->
**Definition 19 (Norm-square and conjugation ratio identities).** For every nonzero complex number \(z_{19}\) and every \(g_{19}\in\mathbb N\), put
\[
N_{19}(z_{19})=z_{19}\overline{z_{19}}=|z_{19}|^2.
\]
Then
\[
\left\lVert
\bigl(N_{19}(z_{19})^{g_{19}}\bigr)^{-1}
\left(\frac{z_{19}}{\overline{z_{19}}}\right)^{g_{19}}
\right\rVert
=
\bigl(N_{19}(z_{19})^{g_{19}}\bigr)^{-1},
\]
\[
\bigl(N_{19}(z_{19})^{g_{19}}\bigr)^{-1}
\left(\frac{z_{19}}{\overline{z_{19}}}\right)^{g_{19}}
=
\left((\overline{z_{19}})^{2g_{19}}\right)^{-1},
\]
and
\[
\bigl(N_{19}(z_{19})^{g_{19}}\bigr)^{-1}
\left(\frac{\overline{z_{19}}}{z_{19}}\right)^{g_{19}}
=
\left(z_{19}^{2g_{19}}\right)^{-1}.
\]
