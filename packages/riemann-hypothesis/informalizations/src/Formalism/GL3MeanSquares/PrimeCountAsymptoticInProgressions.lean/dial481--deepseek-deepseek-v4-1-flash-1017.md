---
module: "src/Formalism/GL3MeanSquares/PrimeCountAsymptoticInProgressions.lean"
declarations: ["Formalism.HermitianLattices.GL2a2.PsiZeroConst", "Formalism.HermitianLattices.GL2a2.SmoothedRemainderLipschitz", "Formalism.HermitianLattices.GL2a2.SmoothedRemainderRealLipschitz", "Formalism.HermitianLattices.GL2a2.ZeroFreeSymmetric", "Formalism.HermitianLattices.GL2a2.KronOdd", "Formalism.HermitianLattices.GL2a2.ClassConst", "Formalism.HermitianLattices.GL2a2.inPart", "Formalism.HermitianLattices.GL2a2.JacobiInOut", "Formalism.HermitianLattices.GL2a2.LamSumZero", "Formalism.HermitianLattices.GL2a2.MuConst", "Formalism.HermitianLattices.GL2a2.MuSmall", "Formalism.HermitianLattices.GL2a2.MeanRemove", "Formalism.HermitianLattices.GL2a2.sP", "Formalism.HermitianLattices.GL2a2.SizeSumC", "Formalism.HermitianLattices.GL2a2.SizeSpAll", "Formalism.HermitianLattices.GL2a2.SizeSpLarge", "Formalism.HermitianLattices.GL2a2.SizeSpSq"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0beed586150968a22f24fef673dcf48885fb2399ba19718532ac14d555be36b1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 9, "verified": 17, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.HermitianLattices.GL2a2`. It opens the namespaces `Finset`, `Filter`, `Topology`, `ArithmeticFunction`, and `Formalism.HermitianLattices.GL2PrimeSums`, and it uses the `ENNReal` notation scope. There are no ambient variables or global hypotheses stated once for all declarations. All listed declarations are definitions; most define propositions, while D14, D20, and D21 define functions. No declaration imposes a universe restriction: the types used are the usual natural numbers, real numbers, complex numbers, finite sets, multisets, and complex Dirichlet characters. Throughout, $\Lambda$ is the von Mangoldt function, $\gamma$ is Euler’s constant, $\lfloor y\rfloor$ denotes the natural-number floor of the real number $y$, and $Icc(1,N)$ denotes the natural numbers from $1$ to $N$.

## D1. `Formalism.HermitianLattices.GL2a2.LogDerivSeries`

This definition has no parameters; it is a proposition. It says: for every natural number $q$ with the assumption that $q$ is nonzero, for every complex Dirichlet character $\chi$ modulo $q$, if $\chi$ is not the trivial character, then

$$
\sum_{n=1}^{N}\frac{\Lambda(n)\,\chi(n\bmod q)}{n}
\longrightarrow
-\frac{L'(\chi,1)}{L(\chi,1)}
\qquad (N\to\infty),
$$

where $L(\chi,s)$ is the Dirichlet $L$-function of $\chi$, the derivative is with respect to $s$, and convergence is along the natural numbers $N\to\infty$.

## D2. `Formalism.HermitianLattices.GL2a2.PsiZeroConst`

This definition has no parameters; it is a proposition. It says that

$$
\int_1^U \frac{\sum_{n=1}^{\lfloor u\rfloor}\Lambda(n)-u}{u^2}\,du
\longrightarrow
-1-\gamma
\qquad (U\to\infty),
$$

where the sum is the real-valued prime sum of $\Lambda(n)$ up to $\lfloor u\rfloor$.

## D3. `Formalism.HermitianLattices.GL2a2.SmoothedRemainderLipschitz`

This definition has no parameters; it is a proposition. It says: for every real $CM$, if

$$
\sum_{n=1}^{\lfloor y\rfloor}\frac{\Lambda(n)}{n}\le \log y+CM
$$

for every real $y\ge 1$, then for every complex sequence $a:\mathbb N\to\mathbb C$ and every $S\in\mathbb C$, if $\|a(n)\|\le \Lambda(n)$ for every $n$, then for all real $y_1,y_2$ with $1\le y_1\le y_2$,

$$
\|\mathrm{Gchi}(a,S,y_2)-\mathrm{Gchi}(a,S,y_1)\|
\le
\bigl(\log y_2+CM+\|S\|\bigr)(y_2-y_1),
$$

where $\mathrm{Gchi}$ is the reference smoothed remainder.

## D4. `Formalism.HermitianLattices.GL2a2.SmoothedRemainderRealLipschitz`

This definition has no parameters; it is a proposition. It says: for every real $CM$ and every real sequence $a:\mathbb N\to\mathbb R$, if

$$
\left|\sum_{n=1}^{\lfloor y\rfloor}\frac{a(n)}{n}-\log y\right|\le CM
$$

for every real $y\ge 1$, then for all real $y_1,y_2$ with $1\le y_1\le y_2$,

$$
|\mathrm{Gone}(a,y_2)-\mathrm{Gone}(a,y_1)|
\le
(CM+\gamma)(y_2-y_1),
$$

where $\mathrm{Gone}$ is the reference real smoothed remainder.

## D5. `Formalism.HermitianLattices.GL2a2.ZeroFreeSymmetric`

This definition has no parameters; it is a proposition. It says: for every real $Q$, every natural $q$ with the assumption that $q$ is nonzero, and every complex Dirichlet character $\chi$ modulo $q$, if $\chi$ is primitive, $\chi^2=1$, and $\mathrm{GoodFor}(Q,\chi)$ holds, then for every complex $s$ with

$$
0<\Re(s)<1,\qquad |\Im(s)|\le Q,
$$

and such that $s$ satisfies the reference zero predicate $\mathrm{IsLZero}(\chi,s)$, one has

$$
\frac1{400}\le \Re(s)\le 1-\frac1{400}.
$$

## D6. `Formalism.HermitianLattices.GL2a2.ZeroSumBoundSmall`

This definition has no parameters; it is a proposition. It says: for every real $C_2,C_3$ with $C_2>0$ and $C_3>0$, there exists a real $C_1>0$ such that for every real $Q,u$, every finite multiset $Z$ of complex numbers, and every $\psi\in\mathbb C$, if

$$
3\le Q,\qquad 2\le u,
$$

$$
\Re(\rho)\le 1-\frac1{400}\quad\text{for every }\rho\in Z,
$$

$$
\sum_{\rho\in Z}\frac1{\|\rho\|}\le C_2(\log Q)^2,
$$

and

$$
\left\|\psi+\sum_{\rho\in Z}\frac{u^\rho}{\rho}\right\|
\le
C_3\left(\frac{u}{Q}(\log(uQ))^2+(\log(uQ))^2\right),
$$

then

$$
\|\psi\|
\le
C_1\left(u^{1-1/400}(\log(uQ))^2+\frac{u}{Q}(\log(uQ))^2\right).
$$

The sums over $Z$ are multiset sums, so multiplicities count.

## D7. `Formalism.HermitianLattices.GL2a2.ZeroSumBoundLarge`

This definition has no parameters; it is a proposition. It says: for every real $c,C_2$ with $c>0$ and $C_2>0$, there exist real $C_1,c_1$ with $C_1>0$ and $c_1>0$ such that for every real $Q,u$ and every finite multiset $Z$ of complex numbers, if

$$
3\le Q,\qquad \exp((\log Q)^2)\le u,
$$

and for every $\rho\in Z$,

$$
|\Im(\rho)|\le \exp(\sqrt{\log u}),
\qquad
\Re(\rho)\le 1-\frac{c}{\log(Q(|\Im(\rho)|+3))},
$$

and

$$
\sum_{\rho\in Z}\frac1{\|\rho\|}
\le
C_2\left(\log\bigl(Q\exp(\sqrt{\log u})\bigr)\right)^2,
$$

then

$$
\left\|\sum_{\rho\in Z}\frac{u^\rho}{\rho}\right\|
\le
C_1\,u\,\exp(-c_1\sqrt{\log u}).
$$

## D8. `Formalism.HermitianLattices.GL2a2.PartialSumIntegralBound`

This definition has no parameters; it is a proposition. It says: for every real $C_1,c_1$ with $C_1>0$ and $c_1>0$, there exist real $C,c$ with $C>0$ and $c>0$ such that for every real $Q\ge 3$ and every complex sequence $a:\mathbb N\to\mathbb C$, if

$$
\|\mathrm{psum}(a,u)\|
\le
C_1\left(u^{1-1/400}(\log(uQ))^2+\frac{u}{Q}(\log(uQ))^2\right)
$$

for every real $u\ge 2$, and

$$
\|\mathrm{psum}(a,u)\|
\le
C_1\,u\,\exp(-c_1\sqrt{\log u})
$$

for every real $u$ with $\exp((\log Q)^2)\le u$, then for all real $Z,U$ with $2\le Z\le U$,

$$
\frac{\|\mathrm{psum}(a,Z)\|}{Z}
+
\int_Z^U \frac{\|\mathrm{psum}(a,u)\|}{u^2}\,du
\le
C\left(Z^{-1/400}(\log(ZQ))^2+Q^{-c}\right).
$$

## D9. `Formalism.HermitianLattices.GL2a2.PrimeCountAsymptoticInProgressions`

For real parameters $C_0,Cr,cr,cb$, this defines a proposition. It says: for every natural $m,a$ with $m\ge 3$ and $\gcd(a,m)=1$, there exist an integer $\theta\in\{-1,0,1\}$ and a real $\beta$ such that

$$
\theta\ne 0\implies
\left(\frac12\le \beta<1
\quad\text{and}\quad
\frac{cb}{(4m)^2\log(4m)}\le 1-\beta\right),
$$

and for every real $Y$ with $(4m)^{C_0}\le Y$,

$$
\left|
\varphi(m)\cdot
\#\{p\in Icc(1,\lfloor Y\rfloor) : p\text{ prime},\ p\equiv a\pmod m\}
-\mathrm{Emain}(\theta,\beta,Y)
\right|
\le
\mathrm{rhoErr}(Cr,cr,4m,Y)\,\mathrm{Emain}(\theta,\beta,Y).
$$

Here $\varphi(m)$ is Euler’s totient, and $\mathrm{Emain}$, $\mathrm{rhoErr}$ are the reference functions.

## D10. `Formalism.HermitianLattices.GL2a2.ShortIntervalImpliesProgressions`

This definition has no parameters; it is a proposition. It says that the reference statement $\mathrm{ShortIntervalLowerBound}$ implies the following: for all real $C_0,Cr,cr,cb$, if each of these is positive and $\mathrm{PrimeCountAsymptoticInProgressions}(C_0,Cr,cr,cb)$ holds, then there exist real $C_0',c$ such that $C_0'>0$, $c>0$, and $\mathrm{PrimesAPInterval}(C_0',Cr,cr,c)$ holds.

## D11. `Formalism.HermitianLattices.GL2a2.KronOdd`

This definition has no parameters; it is a proposition. It says: for all natural $q,n$, if $q\bmod 4=3$ and $n$ is odd, then

$$
\left(\frac{-q}{n}\right)=\left(\frac{n}{q}\right),
$$

where the parentheses denote the Jacobi symbol.

## D12. `Formalism.HermitianLattices.GL2a2.KronTwo`

This definition has no parameters; it is a proposition. It says: for every natural $q$, if $q\bmod 4=3$, then

$$
\chi_8(-q\bmod 8)=\left(\frac{2}{q}\right),
$$

where $\chi_8$ is the mod-$8$ character and the right-hand side is the Jacobi symbol.

## D13. `Formalism.HermitianLattices.GL2a2.ClassConst`

This definition has no parameters; it is a proposition. It says: for all natural $m_0,d,q,q'$, if

$$
8\mid m_0,\qquad d\mid m_0,\qquad d\text{ is squarefree},\qquad q\text{ is odd},\qquad q'\text{ is odd},\qquad q\equiv q'\pmod{m_0},
$$

then

$$
\left(\frac{d}{q}\right)=\left(\frac{d}{q'}\right).
$$

## D14. `Formalism.HermitianLattices.GL2a2.inPart`

This defines a function with explicit parameters $m_0:\mathbb N$ and $m:\mathbb N$, returning a natural number. It is

$$
\operatorname{inPart}(m_0,m)
=
\prod_{\substack{p\in \operatorname{primeFactors}(m)\\
p\mid m_0\\
\operatorname{Odd}(m.\operatorname{factorization}(p))}}
p,
$$

where $\operatorname{primeFactors}(m)$ is the finite set of distinct prime divisors of $m$, and $m.\operatorname{factorization}(p)$ is the exponent of $p$ in the prime factorization of $m$. Thus one multiplies the distinct primes $p$ dividing $m$ such that $p\mid m_0$ and the exponent of $p$ in $m$ is odd.

## D15. `Formalism.HermitianLattices.GL2a2.JacobiInOut`

This definition has no parameters; it is a proposition. It says: for all natural $m_0,m,q$, if $m>0$ and $\gcd(m,q)=1$, then

$$
\left(\frac{m}{q}\right)
=
\left(\frac{\operatorname{inPart}(m_0,m)}{q}\right)
\left(\frac{\operatorname{outPart}(m_0,m)}{q}\right),
$$

where $\operatorname{outPart}$ is the reference function.

## D16. `Formalism.HermitianLattices.GL2a2.LamSumZero`

This definition has no parameters; it is a proposition. It says: for all natural $m_0,s,a_0$, if

$$
m_0>0,\qquad s>1,\qquad s\text{ is odd},\qquad s\text{ is squarefree},\qquad \gcd(s,m_0)=1,
$$

then

$$
\sum_{\substack{b\in \{0,1,\dots,m_0s-1\}\\
b\equiv a_0\pmod{m_0}}}
\left(\frac{b}{s}\right)
=0.
$$

## D17. `Formalism.HermitianLattices.GL2a2.MuConst`

This definition has no parameters; it is a proposition. It says: for every finite set $F\subseteq\mathbb N$, every real-valued functions $\lambda,N,\eta:\mathbb N\to\mathbb R$, and every real $M,\rho$, if

$$
0\le M,\qquad 0\le \rho<1,
$$

$$
|\lambda(b)|\le 1\quad(b\in F),\qquad
\sum_{b\in F}\lambda(b)=0,\qquad
|\eta(b)|\le \rho\quad(b\in F),
$$

and

$$
N(b)=M(1+\eta(b))\quad(b\in F),
$$

then

$$
\frac{\left|\sum_{b\in F}\lambda(b)N(b)\right|}
{\sum_{b\in F}N(b)}
\le
\frac{\rho}{1-\rho}.
$$

## D18. `Formalism.HermitianLattices.GL2a2.MuSmall`

This definition has no parameters; it is a proposition. It says: for every finite set $F\subseteq\mathbb N$, every real-valued functions $\lambda,N,\eta,\theta:\mathbb N\to\mathbb R$, and every real $T,t,\delta,\rho$, if

$$
0\le T,\qquad 0\le t,\qquad t\le \delta,\qquad \delta<1,\qquad 0\le \rho<1,
$$

$$
|\lambda(b)|\le 1\quad(b\in F),\qquad
\sum_{b\in F}\lambda(b)=0,
$$

$$
|\theta(b)|\le 1\quad(b\in F),\qquad
|\eta(b)|\le \rho\quad(b\in F),
$$

and

$$
N(b)=T(1-\theta(b)t)(1+\eta(b))\quad(b\in F),
$$

then

$$
\frac{\left|\sum_{b\in F}\lambda(b)N(b)\right|}
{\sum_{b\in F}N(b)}
\le
\frac{\rho(1+\delta)+\delta}{(1-\delta)(1-\rho)}.
$$

## D19. `Formalism.HermitianLattices.GL2a2.MeanRemove`

This definition has no parameters; it is a proposition. It says: for every finite sets $A,A'\subseteq\mathbb N$, every real-valued function $f:\mathbb N\to\mathbb R$, and every real $X$, if

$$
0<X,\qquad A'\subseteq A,
$$

$$
|A\setminus A'|\le X^{1/2},
\qquad
X^{9/10}\le |A|,
\qquad
|f(q)|\le 1\quad(q\in A),
$$

then

$$
\left|
\frac{\sum_{q\in A}f(q)}{|A|}
-
\frac{\sum_{q\in A'}f(q)}{|A'|}
\right|
\le
2X^{-2/5}.
$$

## D20. `Formalism.HermitianLattices.GL2a2.sP`

This defines a function with explicit parameters $x:\mathbb R$ and $p:\mathbb N$, returning a real number. It is

$$
\mathrm{sP}(x,p)
=
\sum_{\substack{i\in\mathbb N\\
1\le i\le \lfloor x^{400}\rfloor\\
p^i\le \lfloor x^{400}\rfloor}}
\mathrm{cn}(x,p^i),
$$

where $\mathrm{cn}$ is the reference function.

## D21. `Formalism.HermitianLattices.GL2a2.Rsum`

This defines a function with explicit parameters $x:\mathbb R$ and $m_0:\mathbb N$, returning a real number. It is

$$
\mathrm{Rsum}(x,m_0)
=
\sum_{\substack{n\in Icc(1,\lfloor x^{400}\rfloor)\\
n\text{ is a square}}}
\mathrm{cn}(x,n)
+
\sum_{\substack{p\in \operatorname{primeFactors}(m_0)\\
p\le \lfloor x^{400}\rfloor}}
\mathrm{sP}(x,p).
$$

## D22. `Formalism.HermitianLattices.GL2a2.SizeSumC`

This definition has no parameters; it is a proposition. It says: if

$$
\sum_{n=1}^{\lfloor y\rfloor}\Lambda(n)\le 2y
\qquad\text{for every }y\ge 0,
$$

then there exists a real $C$ such that for every real $x\ge 2$,

$$
\sum_{n=1}^{\lfloor x^{400}\rfloor}\mathrm{cn}(x,n)
\le
C\,x\log x.
$$

## D23. `Formalism.HermitianLattices.GL2a2.SizeSpAll`

This definition has no parameters; it is a proposition. It says: there exists a real $C$ such that for every real $x\ge 2$ and every prime $p\in\mathbb N$,

$$
\mathrm{sP}(x,p)\le C\log x.
$$

## D24. `Formalism.HermitianLattices.GL2a2.SizeSpLarge`

This definition has no parameters; it is a proposition. It says: for every real $x>0$ and every prime $p\in\mathbb N$, if $x<p$, then

$$
\mathrm{sP}(x,p)\le \frac{2x\log p}{p}.
$$

## D25. `Formalism.HermitianLattices.GL2a2.SizeR`

This definition has no parameters; it is a proposition. It says: if

$$
\sum_{n=1}^{\lfloor y\rfloor}\Lambda(n)\le 2y
\qquad\text{for every }y\ge 0,
$$

then there exists a real $C$ such that for every real $\varepsilon$ with $0<\varepsilon<1$, every real $x\ge 2$, and every natural $m_0>0$, if every prime $p\mid m_0$ satisfies

$$
p\le x^{\varepsilon/5}\quad\text{or}\quad x^{400}<p,
$$

then

$$
\mathrm{Rsum}(x,m_0)
\le
C\left(x^{1/2}+x^{\varepsilon/5}\log x\right).
$$

## D26. `Formalism.HermitianLattices.GL2a2.SizeSpSq`

This definition has no parameters; it is a proposition. It says: if

$$
\sum_{n=1}^{\lfloor y\rfloor}\Lambda(n)\le 2y
\qquad\text{for every }y\ge 0,
$$

then there exists a real $C$ such that for every real $x\ge 2$,

$$
\sum_{\substack{p\in Icc(1,\lfloor x^{400}\rfloor)\\
p\text{ prime}}}
\mathrm{sP}(x,p)^2
\le
C\,x\log x.
$$
