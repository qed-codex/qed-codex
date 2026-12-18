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
**Definition 1 (Logarithmic derivative series).** For a positive modulus \(q\) and a nonprincipal Dirichlet character \(\chi\) modulo \(q\), the logarithmic derivative series assertion states that
\[
\sum_{n=1}^{N}\frac{\Lambda(n)\chi(n)}{n}
\longrightarrow
-\frac{L'(\chi,1)}{L(\chi,1)}
\qquad (N\to\infty),
\]
where \(\Lambda\) is the von Mangoldt function and \(L(\chi,s)\) is the Dirichlet \(L\)-function.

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
**Definition 3 (Complex smoothed remainder Lipschitz bound).** For a complex sequence \(a\), a complex number \(S\), and \(y\ge 1\), define
\[
\mathcal G(a,S;y)
=
\sum_{1\le n\le \lfloor y\rfloor} a(n)\left(\frac{y}{n}-1\right)-yS.
\]
The complex smoothed remainder Lipschitz assertion says: for every real \(K\) such that
\[
\sum_{1\le n\le \lfloor y\rfloor}\frac{\Lambda(n)}{n}\le \log y+K
\qquad (y\ge 1),
\]
and for every complex sequence \(a\) with \(\lVert a(n)\rVert\le \Lambda(n)\), every \(S\in\mathbb C\), and all \(1\le y_1\le y_2\),
\[
\lVert \mathcal G(a,S;y_2)-\mathcal G(a,S;y_1)\rVert
\le
\bigl(\log y_2+K+\lVert S\rVert\bigr)(y_2-y_1).
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.SmoothedRemainderRealLipschitz -->
**Definition 4 (Real smoothed remainder Lipschitz bound).** For a real sequence \(a\) and \(y\ge 1\), define
\[
\mathcal H(a;y)
=
\sum_{1\le n\le \lfloor y\rfloor} a(n)\left(\frac{y}{n}-1\right)
-
y(\log y-1-\gamma).
\]
The real smoothed remainder Lipschitz assertion says: for every real \(K\) and every real sequence \(a\) satisfying
\[
\left|\sum_{1\le n\le \lfloor y\rfloor}\frac{a(n)}{n}-\log y\right|\le K
\qquad (y\ge 1),
\]
one has, for all \(1\le y_1\le y_2\),
\[
|\mathcal H(a;y_2)-\mathcal H(a;y_1)|
\le
(K+\gamma)(y_2-y_1).
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.ZeroFreeSymmetric -->
**Definition 5 (Symmetric zero-free region for quadratic characters).** For a modulus \(q\), a Dirichlet character \(\chi\) modulo \(q\), and a real \(Q\), let \(\operatorname{Good}(Q,\chi)\) mean that for every complex \(s\) with
\[
\Re s>1-\frac1{400},
\qquad
|\Im s|\le Q,
\]
the value \(s\) is not a nontrivial zero of \(L(\chi,\cdot)\). A nontrivial zero here means that \(L(\chi,s)=0\) and either \(\chi\neq \mathbf 1\) or \(s\neq 1\). The symmetric zero-free assertion states: if \(\chi\) is primitive, satisfies \(\chi^2=\mathbf 1\), and \(\operatorname{Good}(Q,\chi)\) holds, then every nontrivial zero \(s\) with \(0<\Re s<1\) and \(|\Im s|\le Q\) satisfies
\[
\frac1{400}\le \Re s\le 1-\frac1{400}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.ZeroSumBoundSmall -->
**Definition 6 (Small zero-sum bound).** This proposition asserts that for every \(A>0\) and \(B>0\), there exists \(C>0\) with the following property. Let \(Q\ge 3\), \(u\ge 2\), let \(Z\) be a finite multiset of complex numbers, and let \(\psi\in\mathbb C\). Suppose that
\[
\Re z\le 1-\frac1{400}\quad(z\in Z),
\qquad
\sum_{z\in Z}\frac1{\lVert z\rVert}\le A(\log Q)^2,
\]
and
\[
\left\lVert
\psi+\sum_{z\in Z}\frac{u^{z}}{z}
\right\rVert
\le
B\left(\frac{u}{Q}\log^2(uQ)+\log^2(uQ)\right).
\]
Then
\[
\lVert \psi\rVert
\le
C\left(
u^{\,1-1/400}\log^2(uQ)
+
\frac{u}{Q}\log^2(uQ)
\right).
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.ZeroSumBoundLarge -->
**Definition 7 (Large zero-sum bound).** For every \(c>0\) and \(A>0\), there exist \(C>0\) and \(c'>0\) with the following property. Let \(Q\ge 3\), let \(u\ge \exp((\log Q)^2)\), and let \(Z\) be a finite multiset of complex numbers. Suppose that every \(z\in Z\) satisfies
\[
|\Im z|\le \exp\bigl(\sqrt{\log u}\bigr),
\qquad
\Re z\le 1-\frac{c}{\log(Q(|\Im z|+3))},
\]
and that
\[
\sum_{z\in Z}\frac1{\lVert z\rVert}
\le
A\log^2\bigl(Q\exp(\sqrt{\log u})\bigr).
\]
Then
\[
\left\lVert
\sum_{z\in Z}\frac{u^{z}}{z}
\right\rVert
\le
Cu\exp\bigl(-c'\sqrt{\log u}\bigr).
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.PartialSumIntegralBound -->
**Definition 8 (Partial-sum integral bound).** For every \(A>0\) and \(a>0\), there exist \(C>0\) and \(c>0\) with the following property. Let \(Q\ge 3\), let \(b:\mathbb N\to\mathbb C\), and write
\[
P(b;u)=\sum_{1\le n\le \lfloor u\rfloor} b(n).
\]
Assume that for every \(u\ge 2\),
\[
\lVert P(b;u)\rVert
\le
A\left(
u^{\,1-1/400}\log^2(uQ)
+
\frac{u}{Q}\log^2(uQ)
\right),
\]
and that for every \(u\ge \exp((\log Q)^2)\),
\[
\lVert P(b;u)\rVert
\le
Au\exp\bigl(-a\sqrt{\log u}\bigr).
\]
Then for all \(2\le Z\le U\),
\[
\frac{\lVert P(b;Z)\rVert}{Z}
+
\int_{Z}^{U}\frac{\lVert P(b;u)\rVert}{u^2}\,du
\le
C\left(
Z^{-1/400}\log^2(ZQ)
+
Q^{-c}
\right).
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.PrimeCountAsymptoticInProgressions -->
**Definition 9 (Prime count asymptotic in progressions).** Define the logarithmic integral by \(\operatorname{Li}(X)=\int_2^X\frac{dt}{\log t}\). For an integer \(\theta\), real \(\beta\), and real \(X\), set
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
The assertion \(\operatorname{PrimeCountAsymptoticInProgressions}(C_0,C_r,c_r,c_b)\) states: for every \(m\ge 3\) and every \(a\) coprime to \(m\), there exist \(\theta\in\{-1,0,1\}\) and real \(\beta\) such that, if \(\theta\neq 0\), then
\[
\frac12\le \beta<1,
\qquad
\frac{c_b}{(4m)^2\log(4m)}\le 1-\beta,
\]
and for every \(Y\ge (4m)^{C_0}\),
\[
\left|
\varphi(m)\#\{p\le Y: p\text{ prime},\ p\equiv a\pmod{m}\}
-
E(\theta,\beta;Y)
\right|
\le
\varrho_{C_r,c_r}(4m;Y)\,E(\theta,\beta;Y).
\]
Here \(\varphi\) is Euler’s totient function.

<!-- lean: Formalism.HermitianLattices.GL2a2.ShortIntervalImpliesProgressions -->
**Definition 10 (Short intervals imply progressions).** We first recall the two imported short-interval assertions used here.

The short-interval lower-bound assertion says: for every positive \(C_0,C_r,c_r,c_b\), there exist \(C'_0\) and \(c>0\) with \(C_0\le C'_0\) such that for all real \(B,g,\beta\), every integer \(\theta\), and all functions \(\pi_1,\pi_2:\mathbb R\to\mathbb N\), if
\[
4\le B,
\qquad
1\le g\le B,
\qquad
\theta\in\{-1,0,1\},
\]
if \(\theta\neq0\) implies
\[
\frac12\le\beta<1,
\qquad
\frac{c_b}{B^2\log B}\le 1-\beta,
\]
if
\[
\pi_2(Y)\le 2\sqrt Y
\qquad (Y\ge1),
\]
and if for every \(Y\ge B^{C_0}\),
\[
\left|
g\bigl(\pi_1(Y)+\pi_2(Y)\bigr)
-
E(\theta,\beta;Y)
\right|
\le
\varrho_{C_r,c_r}(B;Y)\,E(\theta,\beta;Y),
\]
then for every \(X\ge B^{C'_0}\),
\[
cB^{-5}\frac{X}{\log X}
\le
E(\theta,\beta;X),
\]
and for every \(h\le1\), if
\[
\varrho_{C_r,c_r}(B;X)\le \frac{h}{100},
\qquad
B^7\le hX^{1/3},
\]
then
\[
chB^{-6}\frac{X}{\log X}
\le
\pi_1(X(1+h))-\pi_1(X).
\]

The assertion \(\operatorname{PrimesAPInterval}(C_0,C_r,c_r,c)\) says: for every \(m\ge3\) and every \(a\) coprime to \(m\), and for all real \(Y,h\) with
\[
(4m)^{C_0}\le Y,
\qquad
h\le1,
\]
if
\[
\varrho_{C_r,c_r}(4m;Y)\le \frac{h}{100},
\qquad
(4m)^7\le hY^{1/3},
\]
then
\[
ch(4m)^{-6}\frac{Y}{\log Y}
\le
\#\{p\in(\lfloor Y\rfloor,\lfloor Y(1+h)\rfloor]:
p\text{ prime},\ p\equiv a\pmod{m}\}.
\]

The short-interval implication assertion states: if the short-interval lower-bound assertion holds, then for every positive \(C_0,C_r,c_r,c_b\), whenever \(\operatorname{PrimeCountAsymptoticInProgressions}(C_0,C_r,c_r,c_b)\) holds, there exist \(C'_0>0\) and \(c>0\) such that \(\operatorname{PrimesAPInterval}(C'_0,C_r,c_r,c)\) holds.

<!-- lean: Formalism.HermitianLattices.GL2a2.KronOdd -->
**Definition 11 (Kronecker reciprocity for odd upper entry).** Write \(\left(\frac{a}{b}\right)_{\!J}\) for the Jacobi symbol. The odd Kronecker reciprocity assertion states: for all natural numbers \(q,n\), if \(q\equiv3\pmod4\) and \(n\) is odd, then
\[
\left(\frac{-q}{n}\right)_{\!J}
=
\left(\frac{n}{q}\right)_{\!J}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.KronTwo -->
**Definition 12 (Kronecker symbol for \(2\)).** Let \(\chi_8:\mathbb Z/8\mathbb Z\to\mathbb Z\) be the primitive quadratic character modulo \(8\) given on odd residue classes by \(\chi_8(\pm 1)=1\) and \(\chi_8(\pm 3)=-1\) (and \(0\) on even classes). The Kronecker-two assertion states: for every natural number \(q\) with \(q\equiv3\pmod4\),
\[
\chi_8(-q)
=
\left(\frac{2}{q}\right)_{\!J}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.ClassConst -->
**Definition 13 (Constancy on residue classes).** The class-constancy assertion states: for all natural numbers \(m_0,d,q,q'\), if
\[
8\mid m_0,
\qquad
d\mid m_0,
\qquad
d\text{ is squarefree},
\]
and if \(q,q'\) are odd with \(q\equiv q'\pmod{m_0}\), then
\[
\left(\frac{d}{q}\right)_{\!J}
=
\left(\frac{d}{q'}\right)_{\!J}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.inPart -->
**Definition 14 (Inside prime part).** For natural numbers \(m_0,m\), define
\[
\operatorname{in}(m_0,m)
=
\prod_{\substack{p\mid m\\ p\mid m_0\\ v_p(m)\text{ odd}}}p,
\]
where the product is over prime divisors \(p\) of \(m\) that also divide \(m_0\) and for which the exponent \(v_p(m)\) is odd.

<!-- lean: Formalism.HermitianLattices.GL2a2.JacobiInOut -->
**Definition 15 (Inside-outside factorization of the Jacobi symbol).** For natural numbers \(m_0,m\), define
\[
\operatorname{out}(m_0,m)
=
\prod_{\substack{p\mid m\\ p\nmid m_0\\ v_p(m)\text{ odd}}}p.
\]
The inside-outside Jacobi factorization assertion states: for all natural numbers \(m_0,m,q\), if \(m>0\) and \(\gcd(m,q)=1\), then
\[
\left(\frac{m}{q}\right)_{\!J}
=
\left(\frac{\operatorname{in}(m_0,m)}{q}\right)_{\!J}
\left(\frac{\operatorname{out}(m_0,m)}{q}\right)_{\!J}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.LamSumZero -->
**Definition 16 (Character sum orthogonality).** The zero character-sum assertion states: for all natural numbers \(m_0,s,a_0\), if
\[
m_0>0,
\qquad
s>1,
\qquad
s\text{ is odd and squarefree},
\qquad
\gcd(s,m_0)=1,
\]
then
\[
\sum_{\substack{0\le b<m_0s\\ b\equiv a_0\pmod{m_0}}}
\left(\frac{b}{s}\right)_{\!J}
=
0.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.MuConst -->
**Definition 17 (Constant mean removal).** Let \(F\) be a finite set of natural numbers, let \(\lambda,N,\eta:\mathbb N\to\mathbb R\), and let \(M,\rho\in\mathbb R\). Assume
\[
0\le M,
\qquad
0\le \rho<1,
\]
and, for all \(b\in F\),
\[
|\lambda(b)|\le1,
\qquad
\sum_{b\in F}\lambda(b)=0,
\qquad
|\eta(b)|\le \rho,
\qquad
N(b)=M(1+\eta(b)).
\]
Then
\[
\frac{\left|\sum_{b\in F}\lambda(b)N(b)\right|}
{\sum_{b\in F}N(b)}
\le
\frac{\rho}{1-\rho}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.MuSmall -->
**Definition 18 (Small mean removal).** Let \(F\) be a finite set of natural numbers, let \(\lambda,N,\eta,\theta:\mathbb N\to\mathbb R\), and let \(T,t,\delta,\rho\in\mathbb R\). Assume
\[
0\le T,
\qquad
0\le t\le \delta<1,
\qquad
0\le \rho<1,
\]
and, for all \(b\in F\),
\[
|\lambda(b)|\le1,
\qquad
\sum_{b\in F}\lambda(b)=0,
\qquad
|\theta(b)|\le1,
\qquad
|\eta(b)|\le \rho,
\]
and
\[
N(b)
=
T(1-\theta(b)t)(1+\eta(b)).
\]
Then
\[
\frac{\left|\sum_{b\in F}\lambda(b)N(b)\right|}
{\sum_{b\in F}N(b)}
\le
\frac{\rho(1+\delta)+\delta}
{(1-\delta)(1-\rho)}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.MeanRemove -->
**Definition 19 (Mean removal on large subsets).** Let \(A,A'\) be finite sets of natural numbers, let \(f:\mathbb N\to\mathbb R\), and let \(X>0\). Assume
\[
A'\subseteq A,
\qquad
|A\setminus A'|\le X^{1/2},
\qquad
X^{9/10}\le |A|,
\qquad
|f(q)|\le1\quad(q\in A).
\]
Then
\[
\left|
\frac{\sum_{q\in A}f(q)}{|A|}
-
\frac{\sum_{q\in A'}f(q)}{|A'|}
\right|
\le
2X^{-2/5}.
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
**Definition 21 (Auxiliary square and prime-divisor sum).** For real \(x\) and natural \(m_0\), define
\[
R(x,m_0)
=
\sum_{\substack{1\le n\le \lfloor x^{400}\rfloor\\ n\text{ square}}}
c_x(n)
+
\sum_{\substack{p\mid m_0\\ p\le \lfloor x^{400}\rfloor}}
s_P(x,p).
\]
The first sum runs over positive square integers \(n\le \lfloor x^{400}\rfloor\); the second over prime divisors \(p\) of \(m_0\) with \(p\le \lfloor x^{400}\rfloor\).

<!-- lean: Formalism.HermitianLattices.GL2a2.SizeSumC -->
**Definition 22 (Size of the full \(c_x\)-sum).** The full-sum size assertion states: if the Chebyshev bound
\[
\sum_{1\le n\le \lfloor y\rfloor}\Lambda(n)\le 2y
\qquad (y\ge0)
\]
holds, then there exists \(C\in\mathbb R\) such that for every \(x\ge2\),
\[
\sum_{1\le n\le \lfloor x^{400}\rfloor} c_x(n)
\le
Cx\log x.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.SizeSpAll -->
**Definition 23 (Uniform prime-power sum bound).** This proposition asserts that there exists \(C\in\mathbb R\) such that for every \(x\ge2\) and every prime \(p\),
\[
s_P(x,p)\le C\log x.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.SizeSpLarge -->
**Definition 24 (Prime-power sum for large primes).** For every \(x>0\) and every prime \(p\) with \(x<p\),
\[
s_P(x,p)
\le
\frac{2x\log p}{p}.
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.SizeR -->
**Definition 25 (Size of the auxiliary \(R\)-sum).** Assume the Chebyshev bound
\[
\sum_{1\le n\le \lfloor y\rfloor}\Lambda(n)\le 2y
\qquad (y\ge0).
\]
Then there exists \(C\in\mathbb R\) such that for every \(\epsilon\in(0,1)\), every \(x\ge2\), and every \(m_0>0\), if every prime \(p\mid m_0\) satisfies
\[
p\le x^{\epsilon/5}
\quad\text{or}\quad
x^{400}<p,
\]
then
\[
R(x,m_0)
\le
C\left(x^{1/2}+x^{\epsilon/5}\log x\right).
\]

<!-- lean: Formalism.HermitianLattices.GL2a2.SizeSpSq -->
**Definition 26 (Mean-square bound for prime-power sums).** Assume the Chebyshev bound
\[
\sum_{1\le n\le \lfloor y\rfloor}\Lambda(n)\le 2y
\qquad (y\ge0).
\]
Then there exists \(C\in\mathbb R\) such that for every \(x\ge2\),
\[
\sum_{\substack{p\le x^{400}\\ p\text{ prime}}}
s_P(x,p)^2
\le
Cx\log x.
\]
