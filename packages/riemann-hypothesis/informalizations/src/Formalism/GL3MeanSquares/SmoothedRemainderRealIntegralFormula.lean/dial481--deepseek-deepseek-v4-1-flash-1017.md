---
module: "src/Formalism/GL3MeanSquares/SmoothedRemainderRealIntegralFormula.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up notation for partial sums and smoothed remainders and states a family of analytic propositions (without proving them) in the theory of Dirichlet characters, zeros of Dirichlet \(L\)-functions, prime sums in short intervals and arithmetic progressions, and Jacobi-twisted mean-square estimates. It contains only definitions and proposition statements, with no proofs. The main propositions are the smoothed remainder integral formulas, derivative and scaling bounds for the smoothed remainder, zero-density and exceptional-character estimates, a tail-sum estimate, lower bounds for primes in short intervals and progressions, and a mean-square bound for Jacobi-twisted sums. The central idea is to package the relevant remainder terms and estimates as precise mathematical conditions so that they can be used as inputs in subsequent analytic arguments.

Throughout, \(\Lambda\) denotes the von Mangoldt function and \(\gamma\) the Euler–Mascheroni constant. For a real number \(t\), \(\lfloor t\rfloor\) denotes the integer floor, and sums over positive integers \(n\) with \(n\le \lfloor t\rfloor\) are understood to be empty when \(\lfloor t\rfloor<1\). A Dirichlet character is complex-valued unless otherwise stated. For a Dirichlet character \(\chi\) and a complex number \(s\), say that \(s\) is a **nontrivial zero** of \(L(\chi,\cdot)\) if either \(\chi\) is not the principal character or \(s\ne 1\), and \(L(\chi,s)=0\). This predicate is denoted \(\operatorname{NZ}(\chi,s)\).

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.psum -->
**Definition 1 (Complex partial sums).** For a complex sequence \(a=(a_n)_{n\ge1}\) and a real number \(t\), define
\[
P_a(t)=\sum_{n\le \lfloor t\rfloor} a_n.
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.psumR -->
**Definition 2 (Real partial sums).** For a real sequence \(r=(r_n)_{n\ge1}\) and a real number \(t\), define
\[
P^{\mathbb R}_r(t)=\sum_{n\le \lfloor t\rfloor} r_n.
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.Gchi -->
**Definition 3 (Complex smoothed remainder).** For a complex sequence \(a\), a complex number \(S\), and a real number \(y\), define
\[
\mathcal G_{a,S}(y)
=
\sum_{n\le \lfloor y\rfloor} a_n\left(\frac{y}{n}-1\right)-yS.
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.Gone -->
**Definition 4 (Real smoothed remainder).** For a real sequence \(r\) and a real number \(y\), define
\[
\mathcal H_r(y)
=
\sum_{n\le \lfloor y\rfloor} r_n\left(\frac{y}{n}-1\right)
-
y\bigl(\log y-1-\gamma\bigr).
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.SmoothedRemainderIntegralFormula -->
**Definition 5 (Complex smoothed remainder integral formula).** The assertion is: for every complex sequence \(a\) and complex number \(S\), if
\[
\sum_{n\le N}\frac{a_n}{n}\longrightarrow S
\qquad (N\to\infty),
\]
then for every real \(y\ge1\) there exists \(I\in\mathbb C\) such that
\[
\int_y^U \frac{P_a(u)}{u^2}\,du \longrightarrow I
\qquad (U\to\infty),
\]
and
\[
\mathcal G_{a,S}(y)=-yI.
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.SmoothedRemainderRealIntegralFormula -->
**Definition 6 (Real smoothed remainder integral formula).** The assertion is: for every real sequence \(r\), if
\[
\int_1^U \frac{P^{\mathbb R}_r(u)-u}{u^2}\,du
\longrightarrow -1-\gamma
\qquad (U\to\infty),
\]
then for every real \(y\ge1\) there exists \(I\in\mathbb R\) such that
\[
\int_y^U \frac{P^{\mathbb R}_r(u)-u}{u^2}\,du
\longrightarrow I
\qquad (U\to\infty),
\]
and
\[
\mathcal H_r(y)=-yI.
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.WeightedSumTendsto -->
**Definition 7 (Weighted-sum convergence).** The assertion is: for every complex sequence \(a\) and complex number \(S\), if
\[
\sum_{n\le N}\frac{a_n}{n}\longrightarrow S
\qquad (N\to\infty),
\]
then for every real \(y\ge1\),
\[
\sum_{n\le N} a_n\min\left(1,\frac{y}{n}\right)
\longrightarrow -\mathcal G_{a,S}(y)
\qquad (N\to\infty).
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.SmoothedRemainderHasDerivBound -->
**Definition 8 (Derivative bound for the complex smoothed remainder).** The assertion is: for every real constant \(C_M\), if
\[
\sum_{n\le \lfloor y\rfloor}\frac{\Lambda(n)}{n}
\le \log y+C_M
\qquad (y\ge1),
\]
then for every complex sequence \(a\) and complex number \(S\) with
\[
|a_n|\le \Lambda(n)
\qquad (n\ge1),
\]
and every real \(y\ge1\), the function \(\mathcal G_{a,S}\) has one-sided derivative within \([y,\infty)\) at \(y\) equal to
\[
\sum_{n\le \lfloor y\rfloor}\frac{a_n}{n}-S,
\]
and moreover
\[
\left|\sum_{n\le \lfloor y\rfloor}\frac{a_n}{n}-S\right|
\le \log y+C_M+|S|.
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.SmoothedRemainderRealHasDerivBound -->
**Definition 9 (Derivative bound for the real smoothed remainder).** The assertion is: for every real constant \(C_M\) and every real sequence \(r\), if
\[
\left|
\sum_{n\le \lfloor y\rfloor}\frac{r_n}{n}-\log y
\right|
\le C_M
\qquad (y\ge1),
\]
then for every real \(y\ge1\), the function \(\mathcal H_r\) has one-sided derivative within \([y,\infty)\) at \(y\) equal to
\[
\sum_{n\le \lfloor y\rfloor}\frac{r_n}{n}-\log y+\gamma,
\]
and
\[
\left|
\sum_{n\le \lfloor y\rfloor}\frac{r_n}{n}-\log y+\gamma
\right|
\le C_M+\gamma.
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.SmoothedRemainderScaling -->
**Definition 10 (Scaling identity).** The assertion is: for every complex sequence \(a\), complex number \(S\), and positive real numbers \(A,w\),
\[
w\,\mathcal G_{a,S}\left(\frac{A}{w}\right)
=
\sum_{n\le \lfloor A/w\rfloor}
a_n\left(\frac{A}{n}-w\right)
-
AS.
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.SmoothedRemainderScaledDiffBound -->
**Definition 11 (Scaled difference bound for the complex smoothed remainder).** The assertion is: for every complex sequence \(a\) and complex number \(S\), if
\[
\sum_{n\le \lfloor y\rfloor}|a_n|\le 2y
\qquad (y\ge0),
\]
then for all \(A>0\) and \(0<w_1\le w_2\),
\[
\left|
w_2\mathcal G_{a,S}\left(\frac{A}{w_2}\right)
-
w_1\mathcal G_{a,S}\left(\frac{A}{w_1}\right)
\right|
\le 3A\log\left(\frac{w_2}{w_1}\right).
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.SmoothedRemainderRealScaledDiffBound -->
**Definition 12 (Scaled difference bound for the real smoothed remainder).** The assertion is: for every real sequence \(r\) with \(r_n\ge0\) for all \(n\), if
\[
\sum_{n\le \lfloor y\rfloor} r_n\le 2y
\qquad (y\ge0),
\]
then for all \(A>0\) and \(0<w_1\le w_2\),
\[
\left|
w_2\mathcal H_r\left(\frac{A}{w_2}\right)
-
w_1\mathcal H_r\left(\frac{A}{w_1}\right)
\right|
\le 3A\log\left(\frac{w_2}{w_1}\right).
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.GoodFor -->
**Definition 13 (Good characters).** For a real number \(Q\), a positive modulus \(q\), and a complex Dirichlet character \(\chi\) modulo \(q\), say that \(\chi\) is **good for \(Q\)**, written \(\operatorname{Good}_Q(\chi)\), if for every complex number \(s\) with
\[
1-\frac{1}{400}<\Re s,
\qquad
|\Im s|\le Q,
\]
the value \(s\) is not a nontrivial zero of \(L(\chi,\cdot)\).

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.ZeroPairs -->
**Definition 14 (Zero pairs).** For real numbers \(\sigma\) and \(Q\), define \(\mathcal Z_{\sigma,Q}\) to be the set of pairs \(((q,\chi),\rho)\), where \(q\in\mathbb N\), \(\chi\) is a primitive complex Dirichlet character modulo \(q+1\), and
\[
q+1\le Q,
\qquad
\sigma<\Re\rho,
\qquad
|\Im\rho|\le Q,
\qquad
\operatorname{NZ}(\chi,\rho).
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.ZeroDensityBound -->
**Definition 15 (Zero-density bound).** For real numbers \(\sigma\) and \(Q\), the zero-density bound \(\operatorname{ZDB}(\sigma,Q)\) asserts that the extended cardinality of \(\mathcal Z_{\sigma,Q}\), regarded as an extended nonnegative real, satisfies
\[
\#\mathcal Z_{\sigma,Q}
\le
\max\!\left(0,\,10^{88}\left(10^{421}Q^{99}\right)^{1-\sigma}\right),
\]
where the real power is interpreted via the totalized real power function clamped to \([0,\infty]\) (so that for \(Q<1\), where \(\mathcal Z_{\sigma,Q}=\varnothing\), the inequality holds vacuously, while for \(Q>0\) it reads \(\#\mathcal Z_{\sigma,Q}\le 10^{88}(10^{421}Q^{99})^{1-\sigma}\)).

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.BadChars -->
**Definition 16 (Exceptional characters).** For a real number \(Q\), define \(\mathcal B_Q\) to be the set of pairs \((q,\chi)\), where \(q\in\mathbb N\), \(\chi\) is a primitive complex Dirichlet character modulo \(q+1\), and
\[
q+1\le Q,
\qquad
\chi^2=1,
\qquad
\neg\operatorname{Good}_Q(\chi).
\]
Thus these are primitive real quadratic characters of conductor at most \(Q\) which fail the good-character condition at height \(Q\).

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.ExceptionalCharacterCountBound -->
**Definition 17 (Exceptional-character count bound).** The assertion is: if the zero-density bound \(\operatorname{ZDB}(1-1/400,Q)\) holds for every real \(Q\ge3\), then there exists a constant \(C>0\) such that for every real \(Q\ge3\),
\[
\#\mathcal B_Q\le C Q^{1/4},
\]
where the cardinality is again interpreted as an extended nonnegative real.

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.TailSumBound -->
**Definition 18 (Tail-sum bound).** The assertion is as follows. For every \(\varepsilon\in(0,1)\) and every real \(C_1>0\), \(c_1>0\), \(C_M\ge0\), there exist real numbers \(x_0\) and \(C\) such that for every \(x\ge x_0\), every real \(Q>0\) satisfying
\[
x^{\varepsilon/6}\le \log Q\le x^{\varepsilon/4},
\]
and every complex sequence \(a\) with complex number \(S\), if
\[
\sum_{n\le N}\frac{a_n}{n}\longrightarrow S
\qquad (N\to\infty),
\]
if
\[
\sum_{n\le \lfloor y\rfloor}\frac{|a_n|}{n}\le \log y+C_M
\qquad (y\ge1),
\]
if
\[
|P_a(u)|
\le
C_1\left(
u^{1-1/400}\bigl(\log(uQ)\bigr)^2
+
\frac{u}{Q}\bigl(\log(uQ)\bigr)^2
\right)
\qquad (u\ge2),
\]
and if
\[
|P_a(u)|
\le
C_1u\exp\left(-c_1\sqrt{\log u}\right)
\qquad
\left(u\ge \exp\bigl((\log Q)^2\bigr)\right),
\]
then
\[
\left|
x\left(S-\sum_{n\le \lfloor x^{400}\rfloor}\frac{a_n}{n}\right)
\right|
\le x^\varepsilon,
\]
and
\[
|S|\le C\log x.
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.Li -->
**Definition 19 (Logarithmic integral).** For a real number \(X\), define
\[
\operatorname{Li}(X)=\int_2^X \frac{dt}{\log t}.
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.Emain -->
**Definition 20 (Main prime-counting term).** For an integer \(\theta\) and real numbers \(\beta,X\), define
\[
\operatorname{Emain}(\theta,\beta,X)
=
\operatorname{Li}(X)-\theta\operatorname{Li}(X^\beta).
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.rhoErr -->
**Definition 21 (Error term).** For real numbers \(C,c,B,X\), define
\[
\operatorname{Err}_{C,c,B}(X)
=
C\exp\left(-c\frac{\log X}{\log B}\right)
+
C\exp\left(-c\sqrt{\log X}\right).
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.ShortIntervalLowerBound -->
**Definition 22 (Short-interval lower bound).** The assertion is as follows. For every real \(C_0>0\), \(C_r>0\), \(c_r>0\), \(c_b>0\), there exist real numbers \(C_0'\ge C_0\) and \(c>0\) such that for all real \(B,G,\beta\), all integers \(\theta\in\{-1,0,1\}\), and all functions \(\pi_1,\pi_2:\mathbb R\to\mathbb N\), if
\[
B\ge4,
\qquad
1\le G\le B,
\]
if
\[
\theta\ne0
\implies
\left(
\frac12\le\beta<1
\quad\text{and}\quad
\frac{c_b}{B^2\log B}\le 1-\beta
\right),
\]
if
\[
\pi_2(Y)\le 2\sqrt Y
\qquad (Y\ge1),
\]
and if
\[
\left|
G\bigl(\pi_1(Y)+\pi_2(Y)\bigr)
-
\operatorname{Emain}(\theta,\beta,Y)
\right|
\le
\operatorname{Err}_{C_r,c_r,B}(Y)\,
\operatorname{Emain}(\theta,\beta,Y)
\qquad (Y\ge B^{C_0}),
\]
then for every real \(X\ge B^{C_0'}\),
\[
c\,B^{-5}\frac{X}{\log X}
\le
\operatorname{Emain}(\theta,\beta,X),
\]
and for every real \(h\le1\) satisfying
\[
\operatorname{Err}_{C_r,c_r,B}(X)\le \frac{h}{100},
\qquad
B^7\le h X^{1/3},
\]
one has
\[
c\,h\,B^{-6}\frac{X}{\log X}
\le
\pi_1\bigl(X(1+h)\bigr)-\pi_1(X).
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.PrimesAPInterval -->
**Definition 23 (Primes in an arithmetic-progression interval).** For real constants \(C_0,C_r,c_r,c\), the property \(\operatorname{PAI}(C_0,C_r,c_r,c)\) asserts: for all natural numbers \(m,a\) with \(m\ge3\) and \(\gcd(a,m)=1\), and all real \(Y,h\) satisfying
\[
(4m)^{C_0}\le Y,
\qquad
h\le1,
\qquad
\operatorname{Err}_{C_r,c_r,4m}(Y)\le \frac{h}{100},
\qquad
(4m)^7\le hY^{1/3},
\]
one has
\[
c\,h\,(4m)^{-6}\frac{Y}{\log Y}
\le
\#\left\{
p\in(\lfloor Y\rfloor,\lfloor Y(1+h)\rfloor]:
p\text{ prime and }p\equiv a\pmod m
\right\}.
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.PP -->
**Definition 24 (Primes in a progression up to \(X\)).** For natural numbers \(m_0,a_0\) and a real number \(X\), define
\[
\operatorname{PP}_{m_0,a_0}(X)
=
\left\{
q\in(\lfloor\sqrt X\rfloor,\lfloor X\rfloor]:
q\text{ prime and }q\equiv a_0\pmod{m_0}
\right\}.
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.PrimesInProgressionCountLowerBound -->
**Definition 25 (Lower bound for primes in progressions).** The assertion is: for all positive real \(C_0,C_r,c_r,c\) satisfying \(\operatorname{PAI}(C_0,C_r,c_r,c)\), and for every \(\varepsilon\in(0,1)\), there exists a real \(x_0\) such that for every \(x\ge x_0\), every pair of natural numbers \(m_0,a_0\) with \(m_0\ge3\) and \(\gcd(a_0,m_0)=1\), and every real \(X>0\) satisfying
\[
\frac14(\log x)^2\log m_0\le \log X,
\qquad
x^{\varepsilon/6}\le \log X,
\]
one has
\[
X^{9/10}\le \#\operatorname{PP}_{m_0,a_0}(X).
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.cn -->
**Definition 26 (Truncated von Mangoldt weights).** For a real number \(x\) and a natural number \(n\), define
\[
\alpha_x(n)=\Lambda(n)\min\left(1,\frac{x}{n}\right).
\]

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.outPart -->
**Definition 27 (Odd outside part).** For natural numbers \(m_0,m\), define
\[
\operatorname{out}_{m_0}(m)
=
\prod_{\substack{p\mid m\\
p\nmid m_0\\
v_p(m)\text{ odd}}}
p,
\]
where \(v_p(m)\) is the exponent of \(p\) in the prime factorization of \(m\).

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.sqSum -->
**Definition 28 (Jacobi-twisted sum).** For a real number \(x\), a function \(\kappa:\mathbb N\to\mathbb C\), and a natural number \(q\), define
\[
\operatorname{Sq}_q(x,\kappa)
=
\sum_{n\le \lfloor x^{400}\rfloor}
\alpha_x(n)\kappa(n)
\left(\frac{n}{q}\right),
\]
where \(\left(\frac{n}{q}\right)\) denotes the Jacobi symbol, regarded as a complex number.

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.JacobiTwistedMeanSquareBound -->
**Definition 29 (Jacobi-twisted mean-square bound).** The assertion is as follows. Assume that
\[
\sum_{n\le \lfloor y\rfloor}\Lambda(n)\le 2y
\qquad (y\ge0).
\]
Then for every \(\varepsilon\in(0,1)\) and every real \(C'>0\), \(c'>0\), there exist real numbers \(x_0\) and \(C\) such that for every \(x\ge x_0\), every natural number \(m_0\), every finite set \(\mathcal P\) of natural numbers, every completely multiplicative function \(\kappa:\mathbb N\to\mathbb C\), and every natural number \(n_*\), if
\[
8\mid m_0,
\qquad
m_0>0,
\]
if every prime \(p\mid m_0\) satisfies
\[
p\le x^{\varepsilon/5}
\quad\text{or}\quad
x^{400}<p,
\]
if \(\mathcal P\) is nonempty and every \(q\in\mathcal P\) is a prime with
\[
q\equiv3\pmod4,
\qquad
x^{400}<q,
\]
if
\[
\kappa(1)=1,
\qquad
\kappa(mn)=\kappa(m)\kappa(n)\quad(m,n\in\mathbb N),
\qquad
|\kappa(n)|\le1\quad(n\in\mathbb N),
\]
and if for all prime powers \(n,n'\in[1,\lfloor x^{400}\rfloor]\) with
\[
\operatorname{out}_{m_0}(nn')\ne1,
\qquad
\operatorname{out}_{m_0}(nn')\ne n_*,
\]
one has
\[
\left|
\frac{1}{\#\mathcal P}
\sum_{q\in\mathcal P}
\left(\frac{nn'}{q}\right)
\right|
\le
C'\exp\left(-c'(\log x)^2\right),
\]
then
\[
\frac{1}{\#\mathcal P}
\sum_{q\in\mathcal P}
\left|\operatorname{Sq}_q(x,\kappa)\right|^2
\le
C x\log x.
\]
