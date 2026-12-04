---
module: "src/Formalism/GL3MeanSquares/SmoothedRemainderRealIntegralFormula.lean"
declarations: ["Formalism.HermitianLattices.GL2PrimeSums.GoodFor", "Formalism.HermitianLattices.GL2PrimeSums.ZeroPairs", "Formalism.HermitianLattices.GL2PrimeSums.BadChars", "Formalism.HermitianLattices.GL2PrimeSums.Li", "Formalism.HermitianLattices.GL2PrimeSums.rhoErr", "Formalism.HermitianLattices.GL2PrimeSums.cn"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7ec7ada93397abaf1829b0ce62449ae54a5390d6d86a6e3095b7c8226974186e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 29, "undecided": 7, "verified": 6, "wrong": 16}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.HermitianLattices.GL2PrimeSums`. It uses the standard Finset, Filter, Topology, and ArithmeticFunction contexts, and extended nonnegative real notation. There are no ambient variables, assumptions, or universe parameters: all objects are over the concrete types $\mathbb N$, $\mathbb Z$, $\mathbb R$, $\mathbb C$, and Dirichlet characters valued in $\mathbb C$. Thus no declaration requires a type in a special universe.

Throughout, $\lfloor t\rfloor_{\mathbb N}$ denotes the natural-number floor of a real number $t$, i.e. the greatest natural number $\le t$, with value $0$ when $t<0$. Sums $\sum_{n=1}^{N}$ mean sums over natural $n$ with $1\le n\le N$. Also $\Lambda$ denotes the von Mangoldt function, and $\gamma$ denotes Euler’s constant.

All listed declarations are definitions, including definitions of propositions; there are no theorem or instance declarations to prove.

## D1. `Formalism.HermitianLattices.GL2PrimeSums.psum`

Explicit parameters: $a:\mathbb N\to\mathbb C$ and $u:\mathbb R$. The definition is

$$
\operatorname{psum}(a,u)=\sum_{n=1}^{\lfloor u\rfloor_{\mathbb N}} a(n).
$$

If the upper bound is less than $1$, this is the empty sum.

## D2. `Formalism.HermitianLattices.GL2PrimeSums.psumR`

Explicit parameters: $a:\mathbb N\to\mathbb R$ and $u:\mathbb R$. The definition is

$$
\operatorname{psumR}(a,u)=\sum_{n=1}^{\lfloor u\rfloor_{\mathbb N}} a(n).
$$

## D3. `Formalism.HermitianLattices.GL2PrimeSums.Gchi`

Explicit parameters: $a:\mathbb N\to\mathbb C$, $S:\mathbb C$, and $y:\mathbb R$. The definition is

$$
G_{\chi}(a,S,y)
=
\sum_{n=1}^{\lfloor y\rfloor_{\mathbb N}}
a(n)\left(\frac{y}{n}-1\right)
-
yS,
$$

where the real number $y/n-1$ is embedded into $\mathbb C$, and $y$ in the final term is also regarded as a complex number.

## D4. `Formalism.HermitianLattices.GL2PrimeSums.Gone`

Explicit parameters: $a:\mathbb N\to\mathbb R$ and $y:\mathbb R$. The definition is

$$
G_{\mathrm{one}}(a,y)
=
\sum_{n=1}^{\lfloor y\rfloor_{\mathbb N}}
a(n)\left(\frac{y}{n}-1\right)
-
y\bigl(\log y-1-\gamma\bigr),
$$

where $\gamma$ is Euler’s constant.

## D5. `Formalism.HermitianLattices.GL2PrimeSums.SmoothedRemainderIntegralFormula`

This is a proposition with no explicit parameters. It states: for every complex sequence $a:\mathbb N\to\mathbb C$ and every $S:\mathbb C$, if

$$
\sum_{n=1}^{N}\frac{a(n)}{n}\longrightarrow S
\qquad (N\to\infty),
$$

then for every real $y\ge 1$, there exists $I:\mathbb C$ such that

$$
\int_{y}^{U}\frac{\operatorname{psum}(a,u)}{u^2}\,du
\longrightarrow I
\qquad (U\to\infty),
$$

and

$$
G_{\chi}(a,S,y)=-yI.
$$

Here $u$ is a real integration variable and $u^2$ is viewed in $\mathbb C$.

## D6. `Formalism.HermitianLattices.GL2PrimeSums.SmoothedRemainderRealIntegralFormula`

This is a proposition with no explicit parameters. It states: for every real sequence $a:\mathbb N\to\mathbb R$, if

$$
\int_{1}^{U}\frac{\operatorname{psumR}(a,u)-u}{u^2}\,du
\longrightarrow -1-\gamma
\qquad (U\to\infty),
$$

then for every real $y\ge 1$, there exists $I:\mathbb R$ such that

$$
\int_{y}^{U}\frac{\operatorname{psumR}(a,u)-u}{u^2}\,du
\longrightarrow I
\qquad (U\to\infty),
$$

and

$$
G_{\mathrm{one}}(a,y)=-yI.
$$

## D7. `Formalism.HermitianLattices.GL2PrimeSums.WeightedSumTendsto`

This is a proposition with no explicit parameters. It states: for every complex sequence $a:\mathbb N\to\mathbb C$ and every $S:\mathbb C$, if

$$
\sum_{n=1}^{N}\frac{a(n)}{n}\longrightarrow S
\qquad (N\to\infty),
$$

then for every real $y\ge 1$,

$$
\sum_{n=1}^{N} a(n)\min\!\left(1,\frac{y}{n}\right)
\longrightarrow
-G_{\chi}(a,S,y)
\qquad (N\to\infty),
$$

where the minimum is a real number embedded into $\mathbb C$.

## D8. `Formalism.HermitianLattices.GL2PrimeSums.SmoothedRemainderHasDerivBound`

This is a proposition with no explicit parameters. It states: for every real constant $CM$, if

$$
\sum_{n=1}^{\lfloor y\rfloor_{\mathbb N}}\frac{\Lambda(n)}{n}
\le \log y+CM
\qquad (y\ge 1),
$$

then for every complex sequence $a:\mathbb N\to\mathbb C$ and $S:\mathbb C$ satisfying

$$
\|a(n)\|\le \Lambda(n)
\qquad \text{for all } n,
$$

and for every real $y\ge 1$, the function $x\mapsto G_{\chi}(a,S,x)$ has derivative within $[y,\infty)$ at $y$ equal to

$$
\sum_{n=1}^{\lfloor y\rfloor_{\mathbb N}}\frac{a(n)}{n}-S,
$$

and moreover

$$
\left\|\sum_{n=1}^{\lfloor y\rfloor_{\mathbb N}}\frac{a(n)}{n}-S\right\|
\le \log y+CM+\|S\|.
$$

## D9. `Formalism.HermitianLattices.GL2PrimeSums.SmoothedRemainderRealHasDerivBound`

This is a proposition with no explicit parameters. It states: for every real $CM$ and every real sequence $a:\mathbb N\to\mathbb R$, if

$$
\left|
\sum_{n=1}^{\lfloor y\rfloor_{\mathbb N}}\frac{a(n)}{n}-\log y
\right|
\le CM
\qquad (y\ge 1),
$$

then for every real $y\ge 1$, the function $x\mapsto G_{\mathrm{one}}(a,x)$ has derivative within $[y,\infty)$ at $y$ equal to

$$
\sum_{n=1}^{\lfloor y\rfloor_{\mathbb N}}\frac{a(n)}{n}-\log y+\gamma,
$$

and

$$
\left|
\sum_{n=1}^{\lfloor y\rfloor_{\mathbb N}}\frac{a(n)}{n}-\log y+\gamma
\right|
\le CM+\gamma.
$$

## D10. `Formalism.HermitianLattices.GL2PrimeSums.SmoothedRemainderScaling`

This is a proposition with no explicit parameters. It states: for every complex sequence $a:\mathbb N\to\mathbb C$, every $S:\mathbb C$, and all real $A,w$ with $0<A$ and $0<w$,

$$
w\,G_{\chi}\!\left(a,S,\frac{A}{w}\right)
=
\sum_{n=1}^{\lfloor A/w\rfloor_{\mathbb N}}
a(n)\left(\frac{A}{n}-w\right)
-
AS,
$$

where $w$, $A/n-w$, and $A$ are embedded into $\mathbb C$.

## D11. `Formalism.HermitianLattices.GL2PrimeSums.SmoothedRemainderScaledDiffBound`

This is a proposition with no explicit parameters. It states: for every complex sequence $a:\mathbb N\to\mathbb C$ and $S:\mathbb C$, if

$$
\sum_{n=1}^{\lfloor y\rfloor_{\mathbb N}}\|a(n)\|\le 2y
\qquad (y\ge 0),
$$

then for all real $A,w_1,w_2$ with $0<A$, $0<w_1$, and $w_1\le w_2$,

$$
\left\|
w_2\,G_{\chi}\!\left(a,S,\frac{A}{w_2}\right)
-
w_1\,G_{\chi}\!\left(a,S,\frac{A}{w_1}\right)
\right\|
\le
3A\log\!\left(\frac{w_2}{w_1}\right).
$$

## D12. `Formalism.HermitianLattices.GL2PrimeSums.SmoothedRemainderRealScaledDiffBound`

This is a proposition with no explicit parameters. It states: for every real sequence $a:\mathbb N\to\mathbb R$, if $a(n)\ge 0$ for all $n$ and

$$
\sum_{n=1}^{\lfloor y\rfloor_{\mathbb N}} a(n)\le 2y
\qquad (y\ge 0),
$$

then for all real $A,w_1,w_2$ with $0<A$, $0<w_1$, and $w_1\le w_2$,

$$
\left|
w_2\,G_{\mathrm{one}}\!\left(a,\frac{A}{w_2}\right)
-
w_1\,G_{\mathrm{one}}\!\left(a,\frac{A}{w_1}\right)
\right|
\le
3A\log\!\left(\frac{w_2}{w_1}\right).
$$

## D13. `Formalism.HermitianLattices.GL2PrimeSums.GoodFor`

Parameters: $Q:\mathbb R$ is explicit; $q:\mathbb N$ is implicit, with a `NeZero q` instance; and $\chi$ is an explicit Dirichlet character modulo $q$ with values in $\mathbb C$.

The proposition $\operatorname{GoodFor}(Q,\chi)$ states:

$$
\forall s:\mathbb C,\quad
1-\frac1{400}<\Re(s)\ \Longrightarrow\ |\Im(s)|\le Q\ \Longrightarrow\
\neg\,\texttt{Formalism.ZeroFreeDirichlet.IsLZero}(\chi,s).
$$

Thus no $s$ in that vertical strip is an $L$-zero of $\chi$, in the sense of `Formalism.ZeroFreeDirichlet.IsLZero`.

## D14. `Formalism.HermitianLattices.GL2PrimeSums.ZeroPairs`

Explicit parameters: $\sigma:\mathbb R$ and $Q:\mathbb R$. The definition is the set of pairs

$$
(\langle q,\chi\rangle,s)
\in
\left(\Sigma_{q:\mathbb N}\operatorname{DirichletCharacter}(\mathbb C,q+1)\right)\times\mathbb C
$$

such that:

$$
q+1\le Q,\qquad
\chi\text{ is primitive},\qquad
\sigma<\Re(s),\qquad
|\Im(s)|\le Q,\qquad
\texttt{Formalism.ZeroFreeDirichlet.IsLZero}(\chi,s).
$$

Here the modulus of $\chi$ is $q+1$.

## D15. `Formalism.HermitianLattices.GL2PrimeSums.ZeroDensityBound`

Explicit parameters: $\sigma:\mathbb R$ and $Q:\mathbb R$. The proposition $\operatorname{ZeroDensityBound}(\sigma,Q)$ states that the extended cardinality of the set $\operatorname{ZeroPairs}(\sigma,Q)$, regarded first in $\mathbb N_\infty$ and then as an extended nonnegative real, satisfies

$$
\left|\operatorname{ZeroPairs}(\sigma,Q)\right|
\le
10^{88}\left(10^{421}Q^{99}\right)^{1-\sigma},
$$

where the right-hand side is interpreted as an extended nonnegative real via the canonical map from $\mathbb R$.

## D16. `Formalism.HermitianLattices.GL2PrimeSums.BadChars`

Explicit parameter: $Q:\mathbb R$. The definition is the set of elements

$$
\langle q,\chi\rangle
\in
\Sigma_{q:\mathbb N}\operatorname{DirichletCharacter}(\mathbb C,q+1)
$$

such that:

$$
q+1\le Q,\qquad
\chi\text{ is primitive},\qquad
\chi^2=1,\qquad
\neg\,\operatorname{GoodFor}(Q,\chi).
$$

Here $\chi^2=1$ means that the square of the Dirichlet character is the trivial character.

## D17. `Formalism.HermitianLattices.GL2PrimeSums.ExceptionalCharacterCountBound`

This is a proposition with no explicit parameters. It states: if

$$
\forall Q:\mathbb R,\quad 3\le Q\ \Longrightarrow\
\operatorname{ZeroDensityBound}\!\left(1-\frac1{400},Q\right),
$$

then there exists a real constant $C>0$ such that for every real $Q\ge 3$,

$$
\left|\operatorname{BadChars}(Q)\right|
\le
C\,Q^{1/4},
$$

where the cardinality is the extended cardinality regarded as an extended nonnegative real.

## D18. `Formalism.HermitianLattices.GL2PrimeSums.TailSumBound`

This is a proposition with no explicit parameters. It states: for every real $\varepsilon$ with $0<\varepsilon<1$, for all real $C_1,c_1,CM$ with $0<C_1$, $0<c_1$, and $0\le CM$, there exist real $x_0,C$ such that for every real $x\ge x_0$, every real $Q>0$ satisfying

$$
x^{\varepsilon/6}\le \log Q\le x^{\varepsilon/4},
$$

and every complex sequence $a:\mathbb N\to\mathbb C$ and $S:\mathbb C$, if:

- $\displaystyle \sum_{n=1}^{N}\frac{a(n)}{n}\to S$ as $N\to\infty$;
- $\displaystyle \sum_{n=1}^{\lfloor y\rfloor_{\mathbb N}}\frac{\|a(n)\|}{n}\le \log y+CM$ for all $y\ge 1$;
- for all real $u\ge 2$,
  

$$
\|\operatorname{psum}(a,u)\|
  \le
  C_1\left(
  u^{1-1/400}\log(uQ)^2
  +
  \frac{u}{Q}\log(uQ)^2
  \right);
$$

- for all real $u\ge e^{(\log Q)^2}$,
  

$$
\|\operatorname{psum}(a,u)\|
  \le
  C_1u\,e^{-c_1\sqrt{\log u}},
$$

then

$$
\left\|
x\left(
S-\sum_{n=1}^{\lfloor x^{400}\rfloor_{\mathbb N}}\frac{a(n)}{n}
\right)
\right\|
\le x^\varepsilon
$$

and

$$
\|S\|\le C\log x.
$$

## D19. `Formalism.HermitianLattices.GL2PrimeSums.Li`

Explicit parameter: $X:\mathbb R$. The definition is

$$
\operatorname{Li}(X)=\int_{2}^{X}\frac{1}{\log t}\,dt.
$$

No condition on $X$ is imposed; the interval integral is oriented as usual.

## D20. `Formalism.HermitianLattices.GL2PrimeSums.Emain`

Explicit parameters: $\theta:\mathbb Z$, $\beta:\mathbb R$, and $X:\mathbb R$. The definition is

$$
\operatorname{Emain}(\theta,\beta,X)
=
\operatorname{Li}(X)
-
\theta\,\operatorname{Li}(X^\beta),
$$

where $\theta$ is regarded as a real number.

## D21. `Formalism.HermitianLattices.GL2PrimeSums.rhoErr`

Explicit parameters: $C,c,B,X:\mathbb R$. The definition is

$$
\rho\operatorname{Err}(C,c,B,X)
=
C\exp\!\left(-\frac{c\log X}{\log B}\right)
+
C\exp\!\left(-c\sqrt{\log X}\right).
$$

## D22. `Formalism.HermitianLattices.GL2PrimeSums.ShortIntervalLowerBound`

This is a proposition with no explicit parameters. It states: for all real $C_0,C_r,c_r,c_b$ with

$$
0<C_0,\quad 0<C_r,\quad 0<c_r,\quad 0<c_b,
$$

there exist real $C_0'$ and $c$ such that $C_0\le C_0'$, $0<c$, and for all real $B,G,\beta$, every integer $\theta$, and all functions $\pi_1,\pi_2:\mathbb R\to\mathbb N$, if:

- $4\le B$, $1\le G$, $G\le B$;
- $\theta\in\{-1,0,1\}$;
- if $\theta\ne 0$, then
  

$$
\frac12\le \beta,\qquad \beta<1,\qquad
  \frac{c_b}{B^2\log B}\le 1-\beta;
$$

- for all real $Y\ge 1$,
  

$$
\pi_2(Y)\le 2\sqrt Y;
$$

- for all real $Y$ with $B^{C_0}\le Y$,
  

$$
\left|
  G\bigl(\pi_1(Y)+\pi_2(Y)\bigr)
  -
  \operatorname{Emain}(\theta,\beta,Y)
  \right|
  \le
  \rho\operatorname{Err}(C_r,c_r,B,Y)\,
  \operatorname{Emain}(\theta,\beta,Y),
$$

then for every real $X$ with $B^{C_0'}\le X$,

$$
c\,B^{-5}\frac{X}{\log X}
\le
\operatorname{Emain}(\theta,\beta,X),
$$

and for every real $h$ satisfying

$$
h\le 1,\qquad
\rho\operatorname{Err}(C_r,c_r,B,X)\le \frac h{100},\qquad
B^7\le hX^{1/3},
$$

one has

$$
c\,h\,B^{-6}\frac{X}{\log X}
\le
\pi_1(X(1+h))-\pi_1(X).
$$

## D23. `Formalism.HermitianLattices.GL2PrimeSums.PrimesAPInterval`

Explicit parameters: $C_0,C_r,c_r,c:\mathbb R$. The proposition states: for all natural $m,a$, if $3\le m$ and $\gcd(a,m)=1$, then for all real $Y,h$, if

$$
(4m)^{C_0}\le Y,\qquad
h\le 1,\qquad
\rho\operatorname{Err}(C_r,c_r,4m,Y)\le \frac h{100},\qquad
(4m)^7\le hY^{1/3},
$$

then

$$
c\,h\,(4m)^{-6}\frac{Y}{\log Y}
\le
\#\left\{
p:\mathbb N
\;\middle|\;
\lfloor Y\rfloor_{\mathbb N}<p\le \lfloor Y(1+h)\rfloor_{\mathbb N},
\ p\text{ prime},\ p\equiv a \pmod m
\right\},
$$

where the cardinality is regarded as a real number.

## D24. `Formalism.HermitianLattices.GL2PrimeSums.PP`

Explicit parameters: $m_0,a_0:\mathbb N$ and $X:\mathbb R$. The definition is the finite set

$$
\operatorname{PP}(m_0,a_0,X)
=
\left\{
q:\mathbb N
\;\middle|\;
\lfloor\sqrt X\rfloor_{\mathbb N}<q\le \lfloor X\rfloor_{\mathbb N},
\ q\text{ prime},\ q\equiv a_0\pmod{m_0}
\right\}.
$$

## D25. `Formalism.HermitianLattices.GL2PrimeSums.PrimesInProgressionCountLowerBound`

This is a proposition with no explicit parameters. It states: for all real $C_0,C_r,c_r,c$ with

$$
0<C_0,\quad 0<C_r,\quad 0<c_r,\quad 0<c,
$$

and satisfying $\operatorname{PrimesAPInterval}(C_0,C_r,c_r,c)$, for every real $\varepsilon$ with $0<\varepsilon<1$, there exists real $x_0$ such that for every real $x\ge x_0$, every $m_0,a_0:\mathbb N$ with $3\le m_0$ and $\gcd(a_0,m_0)=1$, and every real $X>0$, if

$$
\frac14(\log x)^2\log m_0\le \log X
\qquad\text{and}\qquad
x^{\varepsilon/6}\le \log X,
$$

then

$$
X^{9/10}
\le
\#\operatorname{PP}(m_0,a_0,X),
$$

where the cardinality is regarded as a real number.

## D26. `Formalism.HermitianLattices.GL2PrimeSums.cn`

Explicit parameters: $x:\mathbb R$ and $n:\mathbb N$. The definition is

$$
c_n(x)=\Lambda(n)\min\!\left(1,\frac{x}{n}\right).
$$

## D27. `Formalism.HermitianLattices.GL2PrimeSums.outPart`

Explicit parameters: $m_0,m:\mathbb N$. The definition is the natural-number product

$$
\operatorname{outPart}(m_0,m)
=
\prod_{\substack{p\in \operatorname{primeFactors}(m)\\
p\nmid m_0\\
\operatorname{odd}(v_p(m))}}
p,
$$

where $v_p(m)$ is the exponent of $p$ in the prime factorization of $m$, and the product is over prime factors $p$ of $m$ for which $p$ does not divide $m_0$ and the exponent of $p$ in $m$ is odd. If there are no such primes, the product is $1$.

## D28. `Formalism.HermitianLattices.GL2PrimeSums.sqSum`

Explicit parameters: $x:\mathbb R$, $\kappa:\mathbb N\to\mathbb C$, and $q:\mathbb N$. The definition is

$$
\operatorname{sqSum}(x,\kappa,q)
=
\sum_{n=1}^{\lfloor x^{400}\rfloor_{\mathbb N}}
c_n(x)\,\kappa(n)\,
\left(\frac{n}{q}\right),
$$

where $\left(\frac{n}{q}\right)$ is the Jacobi symbol of the integer $n$ modulo the natural number $q$, embedded into $\mathbb C$.

## D29. `Formalism.HermitianLattices.GL2PrimeSums.JacobiTwistedMeanSquareBound`

This is a proposition with no explicit parameters. It is the following statement.

Assume

$$
\sum_{n=1}^{\lfloor y\rfloor_{\mathbb N}}\Lambda(n)\le 2y
\qquad\text{for all } y\ge 0.
$$

Then for every real $\varepsilon$ with $0<\varepsilon<1$, and every real $C',c'$ with $0<C'$ and $0<c'$, there exist real $x_0,C$ such that for every real $x\ge x_0$, every natural $m_0$, every finite set of naturals $\mathrm{PPs}$, every $\kappa:\mathbb N\to\mathbb C$, and every $nStar:\mathbb N$, if:

- $8\mid m_0$ and $0<m_0$;
- for every prime $p\mid m_0$,
  

$$
p\le x^{\varepsilon/5}\quad\text{or}\quad x^{400}<p;
$$

- $\mathrm{PPs}$ is nonempty;
- for every $q\in\mathrm{PPs}$, $q$ is prime, $q\bmod 4=3$, and $x^{400}<q$;
- $\kappa(1)=1$;
- $\kappa(mn)=\kappa(m)\kappa(n)$ for all $m,n:\mathbb N$;
- $\|\kappa(n)\|\le 1$ for all $n:\mathbb N$;
- for all $n,n'\in\mathbb N$ with
  

$$
n,n'\in \{1,\dots,\lfloor x^{400}\rfloor_{\mathbb N}\},
$$

  if $n$ and $n'$ are prime powers, and
  

$$
\operatorname{outPart}(m_0,nn')\ne 1,\qquad
  \operatorname{outPart}(m_0,nn')\ne nStar,
$$

  then
  

$$
\left|
  \frac{\displaystyle\sum_{q\in\mathrm{PPs}}
  \left(\frac{nn'}{q}\right)}
  {|\mathrm{PPs}|}
  \right|
  \le
  C'\,e^{-c'(\log x)^2},
$$

  where the Jacobi symbol has numerator $nn'$ as an integer and is regarded as a real number;

then

$$
\frac{\displaystyle\sum_{q\in\mathrm{PPs}}
\left\|\operatorname{sqSum}(x,\kappa,q)\right\|^2}
{|\mathrm{PPs}|}
\le
C\,x\log x.
$$
