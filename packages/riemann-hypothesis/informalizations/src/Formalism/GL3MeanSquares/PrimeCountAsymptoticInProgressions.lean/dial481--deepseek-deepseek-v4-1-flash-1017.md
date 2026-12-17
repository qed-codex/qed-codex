---
module: "src/Formalism/GL3MeanSquares/PrimeCountAsymptoticInProgressions.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module defines auxiliary arithmetic sums and states twenty-three named propositions (without proving them) in analytic number theory, organized around the prime number theorem in arithmetic progressions and short-interval prime counts. Each named condition below is packaged as a proposition rather than proved here. The central organizing implication is the proposition that a short-interval lower bound, together with the prime number theorem in arithmetic progressions, yields a lower bound for primes in short arithmetic-progression intervals. The remaining definitions supply the analytic estimates, zero-free-region input, character-sum identities, mean-removal lemmas, and size estimates for auxiliary prime-power sums used in that circle of ideas.

<!-- lean: Formalism.HermitianLattices.GL2a2.LogDerivSeries -->
**Definition 1 (Logarithmic derivative series).** For a positive modulus \(q_1\) and a nonprincipal Dirichlet character \(\chi_1\) modulo \(q_1\), the logarithmic derivative series assertion states that
\[
\sum_{n=1}^{N}\frac{\Lambda(n)\chi_1(n)}{n}
\longrightarrow
-\frac{L'(\chi_1,1)}{L(\chi_1,1)}
\qquad (N\to\infty),
\]
where \(\Lambda\) is the von Mangoldt function and \(L(\chi_1,s)\) is the Dirichlet \(L\)-function.

<!-- lean: Formalism.HermitianLattices.GL2a2.PsiZeroConst -->
**Definition 2 (Chebyshev remainder integral).** For a real sequence \(b\), write
\[
P_{\mathbb R}(b;u)=\sum_{1\le n\le \lfloor u\rfloor} b(n),
\qquad
\psi(u)=P_{\mathbb R}(\Lambda;u).
\]
The Chebyshev remainder integral assertion is
\[
\int_1^U \frac{\psi(u)-u}{u^2}\,du
\longrightarrow
-1-\gamma
\qquad (U\to\infty),
\]
where \(\gamma\) is the Euler–Mascheroni constant.

<!-- lean: Formalism.HermitianLattices.GL2a2.SmoothedRemainderLipschitz -->
**Definition 3 (Complex smoothed remainder Lipschitz bound).** For a complex sequence \(a_3\), a complex number \(S_3\), and \(y\ge 1\), define
\[
\mathcal G(a_3,S_3;y)
=
\sum_{1\le n\le \lfloor y\rfloor} a_3(n)\left(\frac{y}{n}-1\right)-yS_3.
\]
The complex smoothed remainder Lipschitz assertion says: for every real \(K_3\) such that
\[
\sum_{1\le n\le \lfloor y\rfloor}\frac{\Lambda(n)}{n}\le \log y+K_3
\qquad (y\ge 1),
\]
and for every complex sequence \(a_3\) with \(\lVert a_3(n)\rVert\le \Lambda(n)\), every \(S_3\in\mathbb C\), and all \(1\le y_{3,1}\le y_{3,2}\),
\[
\lVert \mathcal G(a_3,S_3;y_{3,2})-\mathcal G(a_3,S_3;y_{3,1})\rVert
\le
\bigl(\log y_{3,2}+K_3+\lVert S_3\rVert\bigr)(y_{3,2}-y_{3,1}).
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.SmoothedRemainderRealLipschitz -->
**Definition 4 (Real smoothed remainder Lipschitz bound).** For a real sequence \(a_4\) and \(y\ge 1\), define
\[
\mathcal H(a_4;y)
=
\sum_{1\le n\le \lfloor y\rfloor} a_4(n)\left(\frac{y}{n}-1\right)
-
y(\log y-1-\gamma).
\]
The real smoothed remainder Lipschitz assertion says: for every real \(K_4\) and every real sequence \(a_4\) satisfying
\[
\left|\sum_{1\le n\le \lfloor y\rfloor}\frac{a_4(n)}{n}-\log y\right|\le K_4
\qquad (y\ge 1),
\]
one has, for all \(1\le y_{4,1}\le y_{4,2}\),
\[
|\mathcal H(a_4;y_{4,2})-\mathcal H(a_4;y_{4,1})|
\le
(K_4+\gamma)(y_{4,2}-y_{4,1}).
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.ZeroFreeSymmetric -->
**Definition 5 (Symmetric zero-free region for quadratic characters).** For a modulus \(q_5\), a Dirichlet character \(\chi_5\) modulo \(q_5\), and a real \(Q_5\), let \(\operatorname{Good}(Q_5,\chi_5)\) mean that for every complex \(s_5\) with
\[
\Re s_5>1-\frac1{400},
\qquad
|\Im s_5|\le Q_5,
\]
the value \(s_5\) is not a nontrivial zero of \(L(\chi_5,\cdot)\). A nontrivial zero here means that \(L(\chi_5,s_5)=0\) and either \(\chi_5\neq \mathbf 1\) or \(s_5\neq 1\). The symmetric zero-free assertion states: if \(\chi_5\) is primitive, satisfies \(\chi_5^2=\mathbf 1\), and \(\operatorname{Good}(Q_5,\chi_5)\) holds, then every nontrivial zero \(s_5\) with \(0<\Re s_5<1\) and \(|\Im s_5|\le Q_5\) satisfies
\[
\frac1{400}\le \Re s_5\le 1-\frac1{400}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.ZeroSumBoundSmall -->
**Definition 6 (Small zero-sum bound).** This proposition asserts that for every \(A_6>0\) and \(B_6>0\), there exists \(C_6>0\) with the following property. Let \(Q_6\ge 3\), \(u_6\ge 2\), let \(Z_6\) be a finite multiset of complex numbers, and let \(\psi_6\in\mathbb C\). Suppose that
\[
\Re z_6\le 1-\frac1{400}\quad(z_6\in Z_6),
\qquad
\sum_{z_6\in Z_6}\frac1{\lVert z_6\rVert}\le A_6(\log Q_6)^2,
\]
and
\[
\left\lVert
\psi_6+\sum_{z_6\in Z_6}\frac{u_6^{z_6}}{z_6}
\right\rVert
\le
B_6\left(\frac{u_6}{Q_6}\log^2(u_6Q_6)+\log^2(u_6Q_6)\right).
\]
Then
\[
\lVert \psi_6\rVert
\le
C_6\left(
u_6^{\,1-1/400}\log^2(u_6Q_6)
+
\frac{u_6}{Q_6}\log^2(u_6Q_6)
\right).
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.ZeroSumBoundLarge -->
**Definition 7 (Large zero-sum bound).** For every \(c_7>0\) and \(A_7>0\), there exist \(C_7>0\) and \(c'_7>0\) with the following property. Let \(Q_7\ge 3\), let \(u_7\ge \exp((\log Q_7)^2)\), and let \(Z_7\) be a finite multiset of complex numbers. Suppose that every \(z_7\in Z_7\) satisfies
\[
|\Im z_7|\le \exp\bigl(\sqrt{\log u_7}\bigr),
\qquad
\Re z_7\le 1-\frac{c_7}{\log(Q_7(|\Im z_7|+3))},
\]
and that
\[
\sum_{z_7\in Z_7}\frac1{\lVert z_7\rVert}
\le
A_7\log^2\bigl(Q_7\exp(\sqrt{\log u_7})\bigr).
\]
Then
\[
\left\lVert
\sum_{z_7\in Z_7}\frac{u_7^{z_7}}{z_7}
\right\rVert
\le
C_7u_7\exp\bigl(-c'_7\sqrt{\log u_7}\bigr).
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.PartialSumIntegralBound -->
**Definition 8 (Partial-sum integral bound).** For every \(A_8>0\) and \(a_8>0\), there exist \(C_8>0\) and \(c_8>0\) with the following property. Let \(Q_8\ge 3\), let \(b_8:\mathbb N\to\mathbb C\), and write
\[
P(b_8;u)=\sum_{1\le n\le \lfloor u\rfloor} b_8(n).
\]
Assume that for every \(u\ge 2\),
\[
\lVert P(b_8;u)\rVert
\le
A_8\left(
u^{\,1-1/400}\log^2(uQ_8)
+
\frac{u}{Q_8}\log^2(uQ_8)
\right),
\]
and that for every \(u\ge \exp((\log Q_8)^2)\),
\[
\lVert P(b_8;u)\rVert
\le
A_8u\exp\bigl(-a_8\sqrt{\log u}\bigr).
\]
Then for all \(2\le Z_8\le U_8\),
\[
\frac{\lVert P(b_8;Z_8)\rVert}{Z_8}
+
\int_{Z_8}^{U_8}\frac{\lVert P(b_8;u)\rVert}{u^2}\,du
\le
C_8\left(
Z_8^{-1/400}\log^2(Z_8Q_8)
+
Q_8^{-c_8}
\right).
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.PrimeCountAsymptoticInProgressions -->
**Definition 9 (Prime count asymptotic in progressions).** Let \(\operatorname{Li}\) denote the logarithmic integral. For an integer \(\theta\), real \(\beta\), and real \(X\), set
\[
E(\theta,\beta;X)=\operatorname{Li}(X)-\theta\operatorname{Li}(X^\beta).
\]
For positive \(C,c,B\) and real \(X\), set
\[
\varrho_{C,c}(B;X)
=
C\exp\left(-\frac{c\log X}{\log B}\right)
+
C\exp\bigl(-c\sqrt{\log X}\bigr).
\]
The assertion \(\operatorname{PrimeCountAsymptoticInProgressions}(C_{0,9},C_{r,9},c_{r,9},c_{b,9})\) states: for every \(m_9\ge 3\) and every \(a_9\) coprime to \(m_9\), there exist \(\theta_9\in\{-1,0,1\}\) and real \(\beta_9\) such that, if \(\theta_9\neq 0\), then
\[
\frac12\le \beta_9<1,
\qquad
\frac{c_{b,9}}{(4m_9)^2\log(4m_9)}\le 1-\beta_9,
\]
and for every \(Y_9\ge (4m_9)^{C_{0,9}}\),
\[
\left|
\varphi(m_9)\#\{p\le Y_9: p\text{ prime},\ p\equiv a_9\pmod{m_9}\}
-
E(\theta_9,\beta_9;Y_9)
\right|
\le
\varrho_{C_{r,9},c_{r,9}}(4m_9;Y_9)\,E(\theta_9,\beta_9;Y_9).
\]
Here \(\varphi\) is Euler’s totient function.

<!-- lean: Formalism.HermitianLattices.GL2a2.ShortIntervalImpliesProgressions -->
**Definition 10 (Short intervals imply progressions).** We first recall the two imported short-interval assertions used here.

The short-interval lower-bound assertion says: for every positive \(C_{0,10},C_{r,10},c_{r,10},c_{b,10}\), there exist \(C'_{0,10}\) and \(c_{10}>0\) with \(C_{0,10}\le C'_{0,10}\) such that for all real \(B_{10},g_{10},\beta_{10}\), every integer \(\theta_{10}\), and all functions \(\pi_{1,10},\pi_{2,10}:\mathbb R\to\mathbb N\), if
\[
4\le B_{10},
\qquad
1\le g_{10}\le B_{10},
\qquad
\theta_{10}\in\{-1,0,1\},
\]
if \(\theta_{10}\neq0\) implies
\[
\frac12\le\beta_{10}<1,
\qquad
\frac{c_{b,10}}{B_{10}^2\log B_{10}}\le 1-\beta_{10},
\]
if
\[
\pi_{2,10}(Y)\le 2\sqrt Y
\qquad (Y\ge1),
\]
and if for every \(Y\ge B_{10}^{C_{0,10}}\),
\[
\left|
g_{10}\bigl(\pi_{1,10}(Y)+\pi_{2,10}(Y)\bigr)
-
E(\theta_{10},\beta_{10};Y)
\right|
\le
\varrho_{C_{r,10},c_{r,10}}(B_{10};Y)\,E(\theta_{10},\beta_{10};Y),
\]
then for every \(X_{10}\ge B_{10}^{C'_{0,10}}\),
\[
c_{10}B_{10}^{-5}\frac{X_{10}}{\log X_{10}}
\le
E(\theta_{10},\beta_{10};X_{10}),
\]
and for every \(h_{10}\le1\), if
\[
\varrho_{C_{r,10},c_{r,10}}(B_{10};X_{10})\le \frac{h_{10}}{100},
\qquad
B_{10}^7\le h_{10}X_{10}^{1/3},
\]
then
\[
c_{10}h_{10}B_{10}^{-6}\frac{X_{10}}{\log X_{10}}
\le
\pi_{1,10}(X_{10}(1+h_{10}))-\pi_{1,10}(X_{10}).
\]

The assertion \(\operatorname{PrimesAPInterval}(C_{0,10},C_{r,10},c_{r,10},c_{10})\) says: for every \(m_{10}\ge3\) and every \(a_{10}\) coprime to \(m_{10}\), and for all real \(Y_{10},h_{10}\) with
\[
(4m_{10})^{C_{0,10}}\le Y_{10},
\qquad
h_{10}\le1,
\]
if
\[
\varrho_{C_{r,10},c_{r,10}}(4m_{10};Y_{10})\le \frac{h_{10}}{100},
\qquad
(4m_{10})^7\le h_{10}Y_{10}^{1/3},
\]
then
\[
c_{10}h_{10}(4m_{10})^{-6}\frac{Y_{10}}{\log Y_{10}}
\le
\#\{p\in(\lfloor Y_{10}\rfloor,\lfloor Y_{10}(1+h_{10})\rfloor]:
p\text{ prime},\ p\equiv a_{10}\pmod{m_{10}}\}.
\]

The short-interval implication assertion states: if the short-interval lower-bound assertion holds, then for every positive \(C_{0,10},C_{r,10},c_{r,10},c_{b,10}\), whenever \(\operatorname{PrimeCountAsymptoticInProgressions}(C_{0,10},C_{r,10},c_{r,10},c_{b,10})\) holds, there exist \(C'_{0,10}>0\) and \(c_{10}>0\) such that \(\operatorname{PrimesAPInterval}(C'_{0,10},C_{r,10},c_{r,10},c_{10})\) holds.

<!-- lean: Formalism.HermitianLattices.GL2a2.KronOdd -->
**Definition 11 (Kronecker reciprocity for odd upper entry).** Write \(\left(\frac{a}{b}\right)_{\!J}\) for the Jacobi symbol. The odd Kronecker reciprocity assertion states: for all natural numbers \(q_{11},n_{11}\), if \(q_{11}\equiv3\pmod4\) and \(n_{11}\) is odd, then
\[
\left(\frac{-q_{11}}{n_{11}}\right)_{\!J}
=
\left(\frac{n_{11}}{q_{11}}\right)_{\!J}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.KronTwo -->
**Definition 12 (Kronecker symbol for \(2\)).** Let \(\chi_8\) be the primitive quadratic character modulo \(8\). The Kronecker-two assertion states: for every natural number \(q_{12}\) with \(q_{12}\equiv3\pmod4\),
\[
\chi_8(-q_{12})
=
\left(\frac{2}{q_{12}}\right)_{\!J}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.ClassConst -->
**Definition 13 (Constancy on residue classes).** The class-constancy assertion states: for all natural numbers \(m_{0,13},d_{13},q_{13},q'_{13}\), if
\[
8\mid m_{0,13},
\qquad
d_{13}\mid m_{0,13},
\qquad
d_{13}\text{ is squarefree},
\]
and if \(q_{13},q'_{13}\) are odd with \(q_{13}\equiv q'_{13}\pmod{m_{0,13}}\), then
\[
\left(\frac{d_{13}}{q_{13}}\right)_{\!J}
=
\left(\frac{d_{13}}{q'_{13}}\right)_{\!J}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.inPart -->
**Definition 14 (Inside prime part).** For natural numbers \(m_{0,14},m_{14}\), define
\[
\operatorname{in}(m_{0,14},m_{14})
=
\prod_{\substack{p\mid m_{14}\\ p\mid m_{0,14}\\ v_p(m_{14})\text{ odd}}}p,
\]
where the product is over prime divisors \(p\) of \(m_{14}\) that also divide \(m_{0,14}\) and for which the exponent \(v_p(m_{14})\) is odd.

<!-- lean: Formalism.HermitianLattices.GL2a2.JacobiInOut -->
**Definition 15 (Inside-outside factorization of the Jacobi symbol).** For natural numbers \(m_{0,15},m_{15}\), define
\[
\operatorname{out}(m_{0,15},m_{15})
=
\prod_{\substack{p\mid m_{15}\\ p\nmid m_{0,15}\\ v_p(m_{15})\text{ odd}}}p.
\]
The inside-outside Jacobi factorization assertion states: for all natural numbers \(m_{0,15},m_{15},q_{15}\), if \(m_{15}>0\) and \(\gcd(m_{15},q_{15})=1\), then
\[
\left(\frac{m_{15}}{q_{15}}\right)_{\!J}
=
\left(\frac{\operatorname{in}(m_{0,15},m_{15})}{q_{15}}\right)_{\!J}
\left(\frac{\operatorname{out}(m_{0,15},m_{15})}{q_{15}}\right)_{\!J}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.LamSumZero -->
**Definition 16 (Character sum orthogonality).** The zero character-sum assertion states: for all natural numbers \(m_{0,16},s_{16},a_{0,16}\), if
\[
m_{0,16}>0,
\qquad
s_{16}>1,
\qquad
s_{16}\text{ is odd and squarefree},
\qquad
\gcd(s_{16},m_{0,16})=1,
\]
then
\[
\sum_{\substack{0\le b_{16}<m_{0,16}s_{16}\\ b_{16}\equiv a_{0,16}\pmod{m_{0,16}}}}
\left(\frac{b_{16}}{s_{16}}\right)_{\!J}
=
0.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.MuConst -->
**Definition 17 (Constant mean removal).** Let \(F_{17}\) be a finite set of natural numbers, let \(\lambda_{17},N_{17},\eta_{17}:\mathbb N\to\mathbb R\), and let \(M_{17},\rho_{17}\in\mathbb R\). Assume
\[
0\le M_{17},
\qquad
0\le \rho_{17}<1,
\]
and, for all \(b_{17}\in F_{17}\),
\[
|\lambda_{17}(b_{17})|\le1,
\qquad
\sum_{b_{17}\in F_{17}}\lambda_{17}(b_{17})=0,
\qquad
|\eta_{17}(b_{17})|\le \rho_{17},
\qquad
N_{17}(b_{17})=M_{17}(1+\eta_{17}(b_{17})).
\]
Then
\[
\frac{\left|\sum_{b_{17}\in F_{17}}\lambda_{17}(b_{17})N_{17}(b_{17})\right|}
{\sum_{b_{17}\in F_{17}}N_{17}(b_{17})}
\le
\frac{\rho_{17}}{1-\rho_{17}}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.MuSmall -->
**Definition 18 (Small mean removal).** Let \(F_{18}\) be a finite set of natural numbers, let \(\lambda_{18},N_{18},\eta_{18},\theta_{18}:\mathbb N\to\mathbb R\), and let \(T_{18},t_{18},\delta_{18},\rho_{18}\in\mathbb R\). Assume
\[
0\le T_{18},
\qquad
0\le t_{18}\le \delta_{18}<1,
\qquad
0\le \rho_{18}<1,
\]
and, for all \(b_{18}\in F_{18}\),
\[
|\lambda_{18}(b_{18})|\le1,
\qquad
\sum_{b_{18}\in F_{18}}\lambda_{18}(b_{18})=0,
\qquad
|\theta_{18}(b_{18})|\le1,
\qquad
|\eta_{18}(b_{18})|\le \rho_{18},
\]
and
\[
N_{18}(b_{18})
=
T_{18}(1-\theta_{18}(b_{18})t_{18})(1+\eta_{18}(b_{18})).
\]
Then
\[
\frac{\left|\sum_{b_{18}\in F_{18}}\lambda_{18}(b_{18})N_{18}(b_{18})\right|}
{\sum_{b_{18}\in F_{18}}N_{18}(b_{18})}
\le
\frac{\rho_{18}(1+\delta_{18})+\delta_{18}}
{(1-\delta_{18})(1-\rho_{18})}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.MeanRemove -->
**Definition 19 (Mean removal on large subsets).** Let \(A_{19},A'_{19}\) be finite sets of natural numbers, let \(f_{19}:\mathbb N\to\mathbb R\), and let \(X_{19}>0\). Assume
\[
A'_{19}\subseteq A_{19},
\qquad
|A_{19}\setminus A'_{19}|\le X_{19}^{1/2},
\qquad
X_{19}^{9/10}\le |A_{19}|,
\qquad
|f_{19}(q_{19})|\le1\quad(q_{19}\in A_{19}).
\]
Then
\[
\left|
\frac{\sum_{q_{19}\in A_{19}}f_{19}(q_{19})}{|A_{19}|}
-
\frac{\sum_{q_{19}\in A'_{19}}f_{19}(q_{19})}{|A'_{19}|}
\right|
\le
2X_{19}^{-2/5}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.sP -->
**Definition 20 (Prime-power sum).** For real \(x\) and natural \(n\), define
\[
c_x(n)=\Lambda(n)\min\left(1,\frac{x}{n}\right).
\]
For real \(x\) and a natural number \(p\), define
\[
s_P(x,p)
=
\sum_{\substack{1\le i\le \lfloor x^{400}\rfloor\\ p^i\le \lfloor x^{400}\rfloor}}
c_x(p^i).
\]
In the intended applications \(p\) is prime, so \(s_P(x,p)\) is a sum over prime powers \(p^i\le x^{400}\).

<!-- lean: Formalism.HermitianLattices.GL2a2.Rsum -->
**Definition 21 (Auxiliary square and prime-divisor sum).** For real \(x\) and natural \(m_{0,21}\), define
\[
R(x,m_{0,21})
=
\sum_{\substack{1\le n\le \lfloor x^{400}\rfloor\\ n\text{ square}}}
c_x(n)
+
\sum_{\substack{p\mid m_{0,21}\\ p\le \lfloor x^{400}\rfloor}}
s_P(x,p).
\]
The first sum runs over positive square integers \(n\le \lfloor x^{400}\rfloor\); the second over prime divisors \(p\) of \(m_{0,21}\) with \(p\le \lfloor x^{400}\rfloor\).

<!-- lean: Formalism.HermitianLattices.GL2a2.SizeSumC -->
**Definition 22 (Size of the full \(c_x\)-sum).** The full-sum size assertion states: if the Chebyshev bound
\[
\sum_{1\le n\le \lfloor y\rfloor}\Lambda(n)\le 2y
\qquad (y\ge0)
\]
holds, then there exists \(C_{22}\in\mathbb R\) such that for every \(x_{22}\ge2\),
\[
\sum_{1\le n\le \lfloor x_{22}^{400}\rfloor} c_{x_{22}}(n)
\le
C_{22}x_{22}\log x_{22}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.SizeSpAll -->
**Definition 23 (Uniform prime-power sum bound).** This proposition asserts that there exists \(C_{23}\in\mathbb R\) such that for every \(x_{23}\ge2\) and every prime \(p_{23}\),
\[
s_P(x_{23},p_{23})\le C_{23}\log x_{23}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.SizeSpLarge -->
**Definition 24 (Prime-power sum for large primes).** For every \(x_{24}>0\) and every prime \(p_{24}\) with \(x_{24}<p_{24}\),
\[
s_P(x_{24},p_{24})
\le
\frac{2x_{24}\log p_{24}}{p_{24}}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.SizeR -->
**Definition 25 (Size of the auxiliary \(R\)-sum).** Assume the Chebyshev bound
\[
\sum_{1\le n\le \lfloor y\rfloor}\Lambda(n)\le 2y
\qquad (y\ge0).
\]
Then there exists \(C_{25}\in\mathbb R\) such that for every \(\epsilon_{25}\in(0,1)\), every \(x_{25}\ge2\), and every \(m_{0,25}>0\), if every prime \(p_{25}\mid m_{0,25}\) satisfies
\[
p_{25}\le x_{25}^{\epsilon_{25}/5}
\quad\text{or}\quad
x_{25}^{400}<p_{25},
\]
then
\[
R(x_{25},m_{0,25})
\le
C_{25}\left(x_{25}^{1/2}+x_{25}^{\epsilon_{25}/5}\log x_{25}\right).
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.SizeSpSq -->
**Definition 26 (Mean-square bound for prime-power sums).** Assume the Chebyshev bound
\[
\sum_{1\le n\le \lfloor y\rfloor}\Lambda(n)\le 2y
\qquad (y\ge0).
\]
Then there exists \(C_{26}\in\mathbb R\) such that for every \(x_{26}\ge2\),
\[
\sum_{\substack{p_{26}\le x_{26}^{400}\\ p_{26}\text{ prime}}}
s_P(x_{26},p_{26})^2
\le
C_{26}x_{26}\log x_{26}.
\]
