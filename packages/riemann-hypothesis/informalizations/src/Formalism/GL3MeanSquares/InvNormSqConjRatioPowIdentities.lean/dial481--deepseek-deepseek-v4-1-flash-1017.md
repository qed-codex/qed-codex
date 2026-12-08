---
module: "src/Formalism/GL3MeanSquares/InvNormSqConjRatioPowIdentities.lean"
declarations: ["Formalism.HermitianLattices.GlobalBoundRefinements.ShortIntervalLowerBound", "Formalism.HermitianLattices.GlobalBoundRefinements.PrimeDivisorCountAbsorption", "Formalism.HermitianLattices.GlobalBoundRefinements.PrimeCountAsymptoticInProgressions", "Formalism.HermitianLattices.GlobalBoundRefinements.ShortIntervalImpliesProgressions", "Formalism.HermitianLattices.GlobalBoundRefinements.LipschitzWeightedSums", "Formalism.HermitianLattices.GlobalBoundRefinements.ParallelogramMax", "Formalism.HermitianLattices.GlobalBoundRefinements.LogLFunctionEulerBound", "Formalism.HermitianLattices.GlobalBoundRefinements.RankThresholdInequalityEventually", "Formalism.HermitianLattices.GlobalBoundRefinements.RankMulPowThreeHalvesLeFourthPower", "Formalism.HermitianLattices.GlobalBoundRefinements.DimensionMassJointBound", "Formalism.HermitianLattices.GlobalBoundRefinements.DiscriminantTermBound", "Formalism.HermitianLattices.GlobalBoundRefinements.TableauExponentRange", "Formalism.HermitianLattices.GlobalBoundRefinements.CharactersCancelScalar", "Formalism.HermitianLattices.GlobalBoundRefinements.TriangularSumExponentBound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6c8b58a01f85c2ecb6ce3d9b02a97f6250850148392dd662bb3a47e261cf8297", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 5, "verified": 14, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.HermitianLattices.GlobalBoundRefinements` and lies in a `noncomputable section`. At the top level it opens `Finset`, `Filter`, `Topology`, and `ArithmeticFunction`. Before D1–D5 it locally opens `Formalism.HermitianLattices.GL2PrimeSums`; before D9 it locally opens `Formalism.LogVandermondeBounds.StandardLattice`; before D7 it locally opens `Classical`.

There are no ambient module-level variables. Every listed declaration is a definition of a proposition, not a theorem or an assertion that the proposition holds. All declarations are nullary except D3, whose explicit real arguments are `C₀ Cr cr cb`.

In the formulas below, unqualified `Emain`, `rhoErr`, `Gchi`, `Gone`, and `PrimesAPInterval` refer to the corresponding declarations in `Formalism.HermitianLattices.GL2PrimeSums`; `zetaR` refers to `Formalism.LogVandermondeBounds.StandardLattice.zetaR`; and `IsCMUnram`, `eulerFac`, `lValEta`, and `fDeg` refer to the corresponding declarations in `Formalism.HermitianLatticesTheory`. The types explicitly written as `Type` in the source are fixed to that universe, not universe-polymorphic.

---

## D1. `Formalism.HermitianLattices.GlobalBoundRefinements.ShortIntervalLowerBound`

This defines the proposition `ShortIntervalLowerBound` as follows.

For every four real numbers $C_0,C_r,c_r,c_b$ with

$$
0<C_0,\quad 0<C_r,\quad 0<c_r,\quad 0<c_b,
$$

there exist real numbers $C_0'$ and $c$ such that

$$
C_0\le C_0',\qquad 0<c,
$$

and for all real $B,G,\beta$, integer $\theta$, functions $\pi_1,\pi_2:\mathbb R\to\mathbb N$, and function $\eta':\mathbb R\to\mathbb R$, if

$$
4\le B,\quad 1\le G,\quad G\le B,\quad \theta\in\{-1,0,1\},
$$

and if

$$
\theta\ne0 \implies
\left(\frac12\le \beta,\quad \beta<1,\quad
\frac{c_b}{B^2\log B}\le 1-\beta\right),
$$

and if

$$
\forall Y,\quad 1\le Y \implies (\pi_2(Y):\mathbb R)\le 2\sqrt Y,
$$

and if

$$
\forall Y,\quad 0\le \eta'(Y)\le 3\log B,
$$

and if

$$
\forall Y,\quad B^{C_0}\le Y \implies
\left|G\big((\pi_1(Y):\mathbb R)+\pi_2(Y)+\eta'(Y)\big)-\operatorname{Emain}\theta\beta Y\right|
\le \operatorname{rhoErr} C_r c_r B Y\cdot \operatorname{Emain}\theta\beta Y,
$$

then for every real $X$ with

$$
B^{C_0'}\le X
$$

one has

$$
cB^{-5}\frac{X}{\log X}\le \operatorname{Emain}\theta\beta X,
$$

and for every real $h$ with

$$
h\le1,\qquad
\operatorname{rhoErr} C_r c_r B X\le \frac h{100},\qquad
B^7\le hX^{1/3},
$$

one has

$$
c\,h\,B^{-6}\frac{X}{\log X}
\le (\pi_1(X(1+h)):\mathbb R)-\pi_1(X).
$$

---

## D2. `Formalism.HermitianLattices.GlobalBoundRefinements.PrimeDivisorCountAbsorption`

This defines the proposition `PrimeDivisorCountAbsorption` as follows.

For every four real numbers $C_0,C_r,c_r,c_b$ with

$$
0<C_0,\quad 0<C_r,\quad 0<c_r,\quad 0<c_b,
$$

there exists a real number $C_0'$ such that

$$
C_0\le C_0'
$$

and for all real $B,G,\beta$, integer $\theta$, and functions $P,\eta':\mathbb R\to\mathbb R$, if

$$
4\le B,\quad 1\le G,\quad G\le B,\quad \theta\in\{-1,0,1\},
$$

and if

$$
\theta\ne0 \implies
\left(\frac12\le \beta,\quad \beta<1,\quad
\frac{c_b}{B^2\log B}\le 1-\beta\right),
$$

and if

$$
\forall Y,\quad 0\le \eta'(Y)\le 3\log B,
$$

and if

$$
\forall Y,\quad B^{C_0}\le Y \implies
\left|G(P(Y)+\eta'(Y))-\operatorname{Emain}\theta\beta Y\right|
\le \operatorname{rhoErr} C_r c_r B Y\cdot \operatorname{Emain}\theta\beta Y,
$$

then for every real $Y$ with

$$
B^{C_0'}\le Y
$$

one has

$$
\left|G P(Y)-\operatorname{Emain}\theta\beta Y\right|
\le \operatorname{rhoErr}(2C_r)c_r B Y\cdot \operatorname{Emain}\theta\beta Y.
$$

---

## D3. `Formalism.HermitianLattices.GlobalBoundRefinements.PrimeCountAsymptoticInProgressions`

This declaration has explicit real parameters $C_0,C_r,c_r,c_b$. For those parameters it defines the proposition `PrimeCountAsymptoticInProgressions C₀ Cr cr cb` as follows.

For every natural numbers $m,a$ with

$$
3\le m,\qquad \gcd(a,m)=1,
$$

there exist an integer $\theta$, a real number $\beta$, and a function $\eta':\mathbb R\to\mathbb R$ such that

$$
\theta\in\{-1,0,1\},
$$

and

$$
\theta\ne0 \implies
\left(\frac12\le \beta,\quad \beta<1,\quad
\frac{c_b}{(4m)^2\log(4m)}\le 1-\beta\right),
$$

and

$$
\forall Y,\quad 0\le \eta'(Y)\le 3\log(4m),
$$

and for every real $Y$ with

$$
(4m)^{C_0}\le Y
$$

one has

$$
\left|
(m.\mathrm{totient})\left(
\left(\#\{p\in\mathbb N:1\le p\le \lfloor Y\rfloor,\ p\text{ prime},\ p\equiv a\pmod m\}\right)+\eta'(Y)
\right)
-\operatorname{Emain}\theta\beta Y
\right|
\le
\operatorname{rhoErr} C_r c_r (4m)Y\cdot \operatorname{Emain}\theta\beta Y.
$$

Here the cardinality of the finite set of primes is regarded as a real number.

---

## D4. `Formalism.HermitianLattices.GlobalBoundRefinements.ShortIntervalImpliesProgressions`

This defines the proposition `ShortIntervalImpliesProgressions` as follows.

If `ShortIntervalLowerBound` holds, then for every real $C_0,C_r,c_r,c_b$ with

$$
0<C_0,\quad 0<C_r,\quad 0<c_r,\quad 0<c_b,
$$

and for which `PrimeCountAsymptoticInProgressions C₀ Cr cr cb` holds, there exist real numbers $C_0'$ and $c$ such that

$$
0<C_0',\qquad 0<c,
$$

and `PrimesAPInterval C₀' Cr cr c` holds.

---

## D5. `Formalism.HermitianLattices.GlobalBoundRefinements.LipschitzWeightedSums`

This defines the proposition `LipschitzWeightedSums` as the conjunction of two statements.

First, for every function $a:\mathbb N\to\mathbb C$ and every $S:\mathbb C$, if

$$
\forall y\ge0,\quad
\sum_{n=1}^{\lfloor y\rfloor}\|a_n\|\le 2y,
$$

then for all real $A,w_0,w_1,w_2$ with

$$
0<w_0,\quad w_0\le w_1,\quad w_1\le w_2,\quad w_2\le A,
$$

one has

$$
\left\|
w_2\,\operatorname{Gchi}aS(A/w_2)
-
w_1\,\operatorname{Gchi}aS(A/w_1)
\right\|
\le
\frac{3A}{w_0}(w_2-w_1).
$$

Second, for every function $a:\mathbb N\to\mathbb R$, if

$$
\forall n,\quad 0\le a_n,
$$

and

$$
\forall y\ge0,\quad
\sum_{n=1}^{\lfloor y\rfloor}a_n\le 2y,
$$

then for all real $A,w_0,w_1,w_2$ with

$$
0<w_0,\quad w_0\le w_1,\quad w_1\le w_2,\quad w_2\le A,
$$

one has

$$
\left|
w_2\,\operatorname{Gone}a(A/w_2)
-
w_1\,\operatorname{Gone}a(A/w_1)
\right|
\le
\frac{3A}{w_0}(w_2-w_1).
$$

---

## D6. `Formalism.HermitianLattices.GlobalBoundRefinements.ParallelogramMax`

This defines the proposition `ParallelogramMax` as follows.

Let $T$ be a type in `Type`, equipped with an additive commutative group structure and a finite type structure. For every pair of functions $M_0,m:T\to\mathbb R$, if

$$
\forall P,Q,\quad Q\ne0 \implies
M_0(P+Q)+M_0(P-Q)-2M_0(P)=2m(Q),
$$

and

$$
M_0(0)=0,
$$

then

$$
(\forall Q,\ Q\ne0 \implies m(Q)=0)
$$

and

$$
\forall P,\quad M_0(P)=0.
$$

---

## D7. `Formalism.HermitianLattices.GlobalBoundRefinements.BRValuation`

This defines the proposition `BRValuation` as follows.

Let $\mathrm{Emb}$ be a type in `Type` with a finite type structure. Let $\varphi,c:\mathrm{Emb}\to\mathrm{Emb}$ be permutations, let $\kappa:\mathrm{Emb}\to\mathbb Z/2\mathbb Z$, and let $\tau_0:\mathrm{Emb}$. Put

$$
S=\{\tau:\mathrm{Emb}\mid \varphi.\mathrm{SameCycle}(\tau_0,\tau)\}.
$$

Assume

$$
S\cap c(S)=\varnothing.
$$

Then for every integer $i$ and every pair of functions $\mathrm{val},s':\mathrm{Emb}\to\mathbb Z$, if

$$
\forall \tau\in S,\quad \mathrm{val}(\tau)=i,
$$

and

$$
\forall \tau\in c(S),\quad \mathrm{val}(\tau)=-i,
$$

and

$$
\forall \tau,\quad
\tau\notin S \implies \tau\notin c(S) \implies \mathrm{val}(\tau)=0,
$$

then

$$
\sum_{\substack{\tau\\ \kappa(\tau)=0}} -(s'(\tau))\mathrm{val}(\tau)
=
-i\left(
\sum_{\substack{\tau\in S\\ \kappa(\tau)=0}} s'(\tau)
-
\sum_{\substack{\tau\in c(S)\\ \kappa(\tau)=0}} s'(\tau)
\right).
$$

All sums are finite sums over the ambient finite type.

---

## D8. `Formalism.HermitianLattices.GlobalBoundRefinements.Ms_min`

This defines the proposition `Ms_min` as follows.

Let $K$ be a type in `Type`, equipped with a field structure and a number field structure. If $K$ is totally complex, then for every nonzero algebraic integer $x\in\mathcal O_K$,

$$
(\#\operatorname{InfinitePlace}(K):\mathbb R)
\le
\sum_{w:\operatorname{InfinitePlace}(K)} (w(x))^2.
$$

Here $w(x)$ is the real value of the infinite place $w$ on the image of $x$ in $K$, and the sum is over all infinite places of $K$.

---

## D9. `Formalism.HermitianLattices.GlobalBoundRefinements.LogLFunctionEulerBound`

This defines the proposition `LogLFunctionEulerBound` as follows.

Let $K$ be a type in `Type`, equipped with a field structure, a number field structure, and a star-ring structure. If `IsCMUnram K` holds, then for every natural number $M\ge2$,

$$
\operatorname{Multipliable}
\left(P\mapsto \operatorname{eulerFac} K M P\right)
$$

where $P$ ranges over maximal ideals of $\mathcal O_K$, and

$$
0<\operatorname{lValEta} K M,
$$

and

$$
\left|\log(\operatorname{lValEta} K M)\right|
\le
(\operatorname{fDeg} K:\mathbb R)\cdot \log(\operatorname{zetaR} M).
$$

---

## D10. `Formalism.HermitianLattices.GlobalBoundRefinements.RankThresholdInequalityEventually`

This defines the proposition `RankThresholdInequalityEventually` as follows.

For all real $C,L$ and natural numbers $f,m,k$, if

$$
0\le C,\quad 1\le L,\quad 1\le f,\quad 2\le m,\quad m\text{ is even},\quad m\le k,
$$

then, setting

$$
r=k+m-1,\qquad p=k+\frac m2-1,\qquad q=\frac m2
$$

with natural-number division in the definition of $p,q$, one has

$$
e^{-r}\le \frac13,
$$

and

$$
p+q=r,\qquad \min(p,q)=q,
$$

and

$$
C\,q\,(pq)^3\,r\,\log r\Big/\left(\frac13\right)^2
\le
9\,C\,r^{19}\,f^5\,L.
$$

In this last inequality, $r,q,pq$ are regarded as real numbers where appropriate.

---

## D11. `Formalism.HermitianLattices.GlobalBoundRefinements.RankMulPowThreeHalvesLeFourthPower`

This defines the proposition `RankMulPowThreeHalvesLeFourthPower` as follows.

For all natural $f,m,k$ and real $L$, if

$$
2\le m,\quad 1\le f,\quad 1\le k,\quad 1\le L,
$$

then

$$
120\,(k+m-1)\left(\frac m2\right)^{3/2}
\le
120\,(k+m-1)^{19}\,f^5\,L.
$$

Here $m/2$ and $k+m-1$ are natural numbers, then coerced to real numbers, and the exponent $3/2$ is a real exponent.

---

## D12. `Formalism.HermitianLattices.GlobalBoundRefinements.DimensionMassJointBound`

This defines the proposition `DimensionMassJointBound` as follows.

For every natural $f$, real numbers $D_\star,\mathrm{massr},\mathrm{Isig}$, and functions $\mathrm{dsig},\mathrm{dimV}:\mathbb N\to\mathbb R$, if

$$
0<\mathrm{massr},\qquad 0<\mathrm{Isig},
$$

and

$$
\forall \rho<f,\quad 0\le \mathrm{dimV}(\rho),
$$

and

$$
\forall \rho<f,\quad
\left(1-\frac13\right)\mathrm{dimV}(\rho)\le \mathrm{dsig}(\rho),
$$

and

$$
D_\star
=
\mathrm{massr}\cdot \mathrm{Isig}\cdot
\prod_{\rho=0}^{f-1}\mathrm{dsig}(\rho),
$$

then

$$
\left(\frac23\right)^f
\mathrm{massr}\cdot \mathrm{Isig}\cdot
\prod_{\rho=0}^{f-1}\mathrm{dimV}(\rho)
\le D_\star.
$$

---

## D13. `Formalism.HermitianLattices.GlobalBoundRefinements.DiscriminantTermBound`

This defines the proposition `DiscriminantTermBound` as follows.

For all natural $k,m$ and real $L,v_E$, if

$$
1\le m,\quad m\le k,\quad \pi\le v_E,\quad \log v_E\le L,
$$

then

$$
-\frac{L+\log 2}{2}
\le
-\frac{m-1}{2k}\log(2v_E)
$$

and

$$
-\frac{m-1}{2k}\log(2v_E)\le 0.
$$

Here $m,k$ are regarded as real numbers in the displayed fractions.

---

## D14. `Formalism.HermitianLattices.GlobalBoundRefinements.TableauExponentRange`

This defines the proposition `TableauExponentRange` as follows.

For every Young diagram $\mu$, semistandard Young tableau $T$ of shape $\mu$, natural number $j$, and integers $\mathrm{last},\mathrm{first},s,\nu_1$, if

$$
\mathrm{first}=\mathrm{last}+\mu.\mathrm{rowLen}(0),
$$

and

$$
\nu_1=\mathrm{first}+s,
$$

and

$$
0\le s,\qquad 0\le \nu_1,
$$

then

$$
\mathrm{last}
\le
\mathrm{last}
+
\#\{c\in \mu.\mathrm{cells}\mid T(c_1,c_2)=j\},
$$

and

$$
\mathrm{last}
+
\#\{c\in \mu.\mathrm{cells}\mid T(c_1,c_2)=j\}
\le
\mathrm{first},
$$

and

$$
\max(\mathrm{first},0)\le \nu_1.
$$

The cardinality of the filtered finite set of cells is regarded as an integer.

---

## D15. `Formalism.HermitianLattices.GlobalBoundRefinements.IndicatorKernelSum`

This defines the proposition `IndicatorKernelSum` as follows.

Let $q$ be a natural number with a proof that $q$ is prime. Let $n,n'$ be natural numbers, let $f_W:\mathrm{Fin}(n')\to\mathbb Z$, let $x_0:\mathrm{Fin}(n)\to\mathbb Z$, and let $x$ be an $n'\times n$ matrix over $\mathbb Q$. Assume that the vector

$$
j\mapsto x_{0,j}\pmod q
$$

is not the zero vector in $(\mathbb Z/q\mathbb Z)^n$.

Define:

$$
e_1(j)=\frac{x_{0,j}}q\in\mathbb Q,
$$

and let $\mathrm{intMat}$ mean

$$
\forall i,j,\quad x_{i,j}\in\mathbb Z
$$

(i.e. every entry of $x$ is an integer rational number).

Define $\mathrm{rhs}$ to mean that $\mathrm{intMat}$ holds and there exists an integer $z$ such that

$$
\sum_i (f_{W,i}:\mathbb Q)\,(x\cdot x_0)_i = z
$$

and

$$
z\equiv 1\pmod q.
$$

Here $(x\cdot x_0)_i=\sum_j x_{i,j}x_{0,j}$.

For $x_W:\mathrm{Fin}(n')\to\mathbb Z/q\mathbb Z$, define $\mathrm{UKcond}(x_W)$ to mean:

$$
\sum_i (f_{W,i}\bmod q)\,x_{W,i}=1
\quad\text{in }\mathbb Z/q\mathbb Z,
$$

and $\mathrm{intMat}$ holds, and

$$
\forall i,\quad
(x\cdot e_1)_i-\frac{(x_{W,i})_{\mathrm{val}}}{q}\in\mathbb Z,
$$

where $(x_{W,i})_{\mathrm{val}}$ is the natural representative of $x_{W,i}$.

For $f:\mathrm{Fin}(n)\to\mathbb Z/q\mathbb Z$, define $\mathrm{KUcond}(f)$ to mean:

$$
\sum_j f_j\,(x_{0,j}\bmod q)=1
\quad\text{in }\mathbb Z/q\mathbb Z,
$$

and $\mathrm{intMat}$ holds, and

$$
\forall j,\quad
\exists z\in\mathbb Z,\quad
\sum_i (f_{W,i}:\mathbb Q)\,x_{i,j}=z
\ \text{and}\ 
z\equiv f_j\pmod q.
$$

The proposition asserts both implications:
- If $\mathrm{rhs}$ holds, then
  

$$
\#\{x_W:\mathrm{Fin}(n')\to\mathbb Z/q\mathbb Z\mid \mathrm{UKcond}(x_W)\}=1
$$

  and
  

$$
\#\{f:\mathrm{Fin}(n)\to\mathbb Z/q\mathbb Z\mid \mathrm{KUcond}(f)\}=1.
$$

- If $\mathrm{rhs}$ does not hold, then both of these cardinalities are $0$.

The cardinalities are `Nat.card` cardinalities of the corresponding subtypes.

---

## D16. `Formalism.HermitianLattices.GlobalBoundRefinements.CharactersCancelScalar`

This defines the proposition `CharactersCancelScalar` as follows.

Let $A$ and $H$ be types in `Type`, each equipped with a commutative group structure. Let $\chi,m:A\to H$ be monoid homomorphisms, let $M,M',g$ be integers, and let $\varpi\in A$. Assume

$$
M'-M=g.
$$

Then

$$
\left(
(m\cdot \chi^{-M'})(\varpi)\cdot (m^{-1}\cdot \chi^M)(\varpi)
\right)^{-1}
=
\chi(\varpi)^g,
$$

and

$$
\chi(\varpi)^{-g}\cdot
\left(
(m\cdot \chi^{-M'})(\varpi)\cdot (m^{-1}\cdot \chi^M)(\varpi)
\right)^{-1}
=
1.
$$

Here powers and products of homomorphisms are taken pointwise, and inverses are taken in the commutative group $H$.

---

## D17. `Formalism.HermitianLattices.GlobalBoundRefinements.TriangularSumExponentBound`

This defines the proposition `TriangularSumExponentBound` as follows.

For all natural $m,n_T$ and real $t,f,N,\mathrm{sumW},e_1$, if

$$
e_1\le 2\,\mathrm{sumW}+fN,
$$

then

$$
m e_1
+
n_T\frac{t+1}{2}\cdot \frac{m(m+1)}2
\le
\sum_{j=0}^{m-1}
\left(
2\,\mathrm{sumW}+fN
+
n_T(t+1)\frac{m+1}{4}
\right).
$$

Here $m,n_T$ are regarded as real numbers where they occur in the displayed arithmetic, and the sum has $m$ identical terms.

---

## D18. `Formalism.HermitianLattices.GlobalBoundRefinements.ExponentBudgetLogBound`

This defines the proposition `ExponentBudgetLogBound` as follows.

Let $\iota$ be a type in `Type` with a finite type structure. Let $W:\iota\to\mathbb R$, let $n_T,m,t$ be natural numbers, and let $N,b,L,\log T,C_0$ be real numbers. Assume

$$
\forall \tau,\quad 0\le W(\tau)\le 2b,
$$

and

$$
n_T\le \#\iota,
$$

and

$$
1\le m,\quad 1\le t,\quad 0\le N,\quad N\le b,\quad tm\le b,
$$

and

$$
0\le \log T,\qquad \log T\le C_0mL.
$$

Then

$$
0\le
\left(
2\sum_{\tau:\iota}W(\tau)
+
\#\iota\cdot N
+
n_T\frac{t+1}{4}(m+1)
\right)\log T,
$$

and

$$
\left(
2\sum_{\tau:\iota}W(\tau)
+
\#\iota\cdot N
+
n_T\frac{t+1}{4}(m+1)
\right)\log T
\le
6\,C_0\,\#\iota\,b\,m\,L.
$$

Natural numbers are coerced to real numbers in the arithmetic expressions.

---

## D19. `Formalism.HermitianLattices.GlobalBoundRefinements.InvNormSqConjRatioPowIdentities`

This defines the proposition `InvNormSqConjRatioPowIdentities` as follows.

For every complex number $z$ and natural number $g$, if $z\ne0$, then

$$
\left\|
\left(\left((\operatorname{normSq} z:\mathbb R):\mathbb C\right)^g\right)^{-1}
\left(\frac{z}{\overline z}\right)^g
\right\|
=
\left((\operatorname{normSq} z)^g\right)^{-1},
$$

and

$$
\left(\left((\operatorname{normSq} z:\mathbb R):\mathbb C\right)^g\right)^{-1}
\left(\frac{z}{\overline z}\right)^g
=
\left((\overline z)^{2g}\right)^{-1},
$$

and

$$
\left(\left((\operatorname{normSq} z:\mathbb R):\mathbb C\right)^g\right)^{-1}
\left(\frac{\overline z}{z}\right)^g
=
\left(z^{2g}\right)^{-1}.
$$

Here $\overline z$ is complex conjugation, `Complex.normSq z` is the real number $|z|^2$, and the first identity is an identity of real numbers after taking the complex norm.
