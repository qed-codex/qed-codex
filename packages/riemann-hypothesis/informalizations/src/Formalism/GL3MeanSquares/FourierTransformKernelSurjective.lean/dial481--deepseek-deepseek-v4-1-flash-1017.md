---
module: "src/Formalism/GL3MeanSquares/FourierTransformKernelSurjective.lean"
declarations: ["Formalism.HermitianLattices.LocalLatticeBases.compF", "Formalism.HermitianLattices.LocalLatticeBases.ConsecutiveRatioPowerBound", "Formalism.HermitianLattices.LocalLatticeBases.KroneckerRootOfUnity", "Formalism.HermitianLattices.LocalLatticeBases.FourierTransformKernelSurjective", "Formalism.HermitianLattices.LocalLatticeBases.QuotientLengthEmbeddingBound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "91636af23ef225cbd339478ff090cff7be34e613d11cc50243ac90e111358cf2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 32, "undecided": 20, "verified": 5, "wrong": 7}
---

# Setting

This module is in the namespace `Formalism.HermitianLattices.LocalLatticeBases` and opens `Finset` and `Matrix`. There are no ambient variables or global assumptions. Every listed declaration is a definition; several definitions define propositions. The only declaration explicitly marked noncomputable is D25. I write $\operatorname{Fin} m$ for the type with elements $0,\dots,m-1$, and $F^n$ for $\operatorname{Fin} n\to F$. Whenever a type is annotated `Type` in the source, it is Lean’s universe-0 `Type`; I indicate this in the relevant sections.

---

## D1. `Formalism.HermitianLattices.LocalLatticeBases.SumZeroLatticeSpanning`

This defines the proposition that, for every natural number $n$, two statements hold.

First, for every integer vector $v:\operatorname{Fin}(n+1)\to\mathbb Z$ with

$$
\sum_i v_i=0,
$$

one has

$$
v=\sum_{i:\operatorname{Fin} n} v_{\operatorname{castSucc}(i)}\bigl(e_{\operatorname{castSucc}(i)}-e_{\operatorname{last}}\bigr),
$$

where $e_j$ is the standard basis vector in $\mathbb Z^{n+1}$, `castSucc` is the inclusion $\operatorname{Fin}n\to\operatorname{Fin}(n+1)$, and `last` is the final index.

Second, the $n\times n$ rational Gram matrix whose $(i,j)$-entry is the dot product

$$
\bigl(e_{\operatorname{castSucc}(i)}-e_{\operatorname{last}}\bigr)\cdot
\bigl(e_{\operatorname{castSucc}(j)}-e_{\operatorname{last}}\bigr)
$$

has determinant $n+1$.

---

## D2. `Formalism.HermitianLattices.LocalLatticeBases.SlopeTensorProductAdditive`

Let $a,b$ be types in universe $0$, each finite, nonempty, and with decidable equality. Let $A$ be a real $a\times a$ matrix and $B$ a real $b\times b$ matrix. If $\det A>0$ and $\det B>0$, then

$$
-\frac{\log \det(A\otimes B)}{|a|\,|b|}
=
-\frac{\log\det A}{|a|}
+
-\frac{\log\det B}{|b|},
$$

where $A\otimes B$ is the Kronecker product with entries $A_{ij}B_{kl}$, and the logarithms are real logarithms.

---

## D3. `Formalism.HermitianLattices.LocalLatticeBases.LemmaB'_avg`

For natural numbers $k,n$, a finite set

$$
S\subseteq (\operatorname{Fin}k\to\mathbb N),
$$

and a multiplicity function $\operatorname{mult}:(\operatorname{Fin}k\to\mathbb N)\to\mathbb N$, assume:

1. $S$ is invariant under precomposition by every permutation $\sigma$ of $\operatorname{Fin}k$: if $w\in S$, then $w\circ\sigma\in S$.
2. $\operatorname{mult}$ is invariant under the same precompositions: $\operatorname{mult}(w\circ\sigma)=\operatorname{mult}(w)$ for all $w$.
3. Every $w\in S$ has coordinate sum $n$: $\sum_i w_i=n$.

Then for every coordinate $j:\operatorname{Fin}k$,

$$
k\sum_{w\in S}\operatorname{mult}(w)\,w_j
=
n\sum_{w\in S}\operatorname{mult}(w),
$$

with the sums and products in $\mathbb N$.

---

## D4. `Formalism.HermitianLattices.LocalLatticeBases.LemmaB'_twist`

For a natural number $k$, a rational vector $\lambda:\operatorname{Fin}(k+2)\to\mathbb Q$, and rationals $a,W,b'$, assume:

1. $\lambda_0=a$.
2. For every nonzero index $i:\operatorname{Fin}(k+2)$, $|\lambda_i|\le W$.
3. The last entry satisfies $\lambda_{\operatorname{last}}=-b'$.

Then

$$
\frac{\sum_i(\lambda_i+b')}{k+2}
\le
\frac{a}{k+2}+2W,
$$

where the sum is over all $i:\operatorname{Fin}(k+2)$ and all arithmetic is in $\mathbb Q$.

---

## D5. `Formalism.HermitianLattices.LocalLatticeBases.compF`

For natural numbers $q,n,n'$, a vector $fW:\operatorname{Fin}n'\to\mathbb Z/q\mathbb Z$, and an integer matrix $x$ of size $n'\times n$, this defines the vector

$$
\operatorname{compF}(fW,x):\operatorname{Fin}n\to\mathbb Z/q\mathbb Z
$$

by

$$
(\operatorname{compF}(fW,x))_j
=
\sum_{i:\operatorname{Fin}n'} fW_i\,(x_{ij}\bmod q),
$$

where the product and sum are in $\mathbb Z/q\mathbb Z$.

---

## D6. `Formalism.HermitianLattices.LocalLatticeBases.SupportCosetStructure`

For a prime $q$, natural numbers $n,n'$, vectors $fW:\operatorname{Fin}n'\to\mathbb Z/q\mathbb Z$ and $f:\operatorname{Fin}n\to\mathbb Z/q\mathbb Z$, if $fW\ne 0$, then there exists an integer matrix $x_0$ of size $n'\times n$ such that:

1. For every integer matrix $x$ of size $n'\times n$,
   

$$
\operatorname{compF}(fW,x)=f
   \iff
   \operatorname{compF}(fW,x-x_0)=0.
$$

2. $\operatorname{compF}(fW,q x_0)=0$, where $q x_0$ means entrywise integer scalar multiplication.
3. For every integer matrix $x$ with $\operatorname{compF}(fW,x)=f$, and every integer vector $l:\operatorname{Fin}n\to\mathbb Z$ satisfying
   

$$
\sum_j f_j\,(l_j\bmod q)=0
   \quad\text{in }\mathbb Z/q\mathbb Z,
$$

   one has
   

$$
\sum_i fW_i\,\bigl((x\cdot l)_i\bmod q\bigr)=0
   \quad\text{in }\mathbb Z/q\mathbb Z,
$$

   where $(x\cdot l)_i=\sum_j x_{ij}l_j$ is computed in $\mathbb Z$.

---

## D7. `Formalism.HermitianLattices.LocalLatticeBases.LinearFormIntegralityOnSupport`

For a prime $q$, natural numbers $n,n'$, and vectors $fW:\operatorname{Fin}n'\to\mathbb Z/q\mathbb Z$, $f:\operatorname{Fin}n\to\mathbb Z/q\mathbb Z$, this proposition has two parts.

First, for every integer matrix $x$ with $\operatorname{compF}(fW,x)=f$, every integer vector $l:\operatorname{Fin}n\to\mathbb Z$ satisfying

$$
\sum_j f_j(l_j\bmod q)=0,
$$

and every rational vector $\eta:\operatorname{Fin}n'\to\mathbb Q$ such that for every integer vector $\mu:\operatorname{Fin}n'\to\mathbb Z$ with

$$
\sum_i fW_i(\mu_i\bmod q)=0
$$

the rational number $\sum_i \eta_i\mu_i$ is an integer, one has that

$$
\sum_i \eta_i\,(x\cdot l)_i
$$

is an integer. Here $(x\cdot l)_i=\sum_j x_{ij}l_j$ is cast to $\mathbb Q$.

Second, if $2\le n$, $fW\ne0$, and $f\ne0$, then there exist an integer matrix $x$ of size $n'\times n$, an integer vector $l:\operatorname{Fin}n\to\mathbb Z$, and a rational vector $\eta:\operatorname{Fin}n'\to\mathbb Q$ such that:

1. $\sum_j f_j(l_j\bmod q)=0$.
2. For every integer vector $\mu:\operatorname{Fin}n'\to\mathbb Z$ with $\sum_i fW_i(\mu_i\bmod q)=0$, the rational number $\sum_i \eta_i\mu_i$ is an integer.
3. The rational number $\sum_i \eta_i (x\cdot l)_i$ is not an integer.

The matrix $x$ in the second part is not otherwise constrained; in particular it is not required to satisfy $\operatorname{compF}(fW,x)=f$.

---

## D8. `Formalism.HermitianLattices.LocalLatticeBases.ExponentLossPerEmbedding`

Let $\iota$ be a type in universe $0$. Let $\Psi$ be a finite set of elements of $\iota$, let $\mathrm{nonTopP}:\iota\to\mathrm{Prop}$ be decidable, let $W,\nu:\iota\to\mathbb R$, and let $C,N,t\in\mathbb R$. Assume:

1. $0\le W_\tau$ for all $\tau\in\Psi$.
2. $0\le t$ and $t\le N$.
3. For every $\tau\in\Psi$, if $\mathrm{nonTopP}(\tau)$, then $\nu_\tau\le 2W_\tau+t$.

Then

$$
\sum_{\tau\in\Psi}
\left(2W_\tau+CN+
\begin{cases}
\nu_\tau,&\mathrm{nonTopP}(\tau),\\
0,&\text{otherwise}
\end{cases}
\right)
\le
4\sum_{\tau\in\Psi}W_\tau+(C+1)|\Psi|N.
$$

---

## D9. `Formalism.HermitianLattices.LocalLatticeBases.IndicatorKernelSum`

For a prime $q$, natural numbers $n,n'$, integer vectors $fW:\operatorname{Fin}n'\to\mathbb Z$, $x_0:\operatorname{Fin}n\to\mathbb Z$, and a rational matrix $x$ of size $n'\times n$, assume the reduction of $x_0$ modulo $q$ is nonzero.

Define $e_1:\operatorname{Fin}n\to\mathbb Q$ by $(e_1)_j=x_{0,j}/q$. Let $\mathrm{intMat}$ mean that every entry of $x$ is an integer. Let $\mathrm{rhs}$ mean that $\mathrm{intMat}$ holds and there exists an integer $z$ such that

$$
\sum_i (fW_i)\,(x\cdot (x_0))_i=z
$$

over $\mathbb Q$, and $z\equiv 1\pmod q$.

For $xW:\operatorname{Fin}n'\to\mathbb Z/q\mathbb Z$, define $\mathrm{UK}(xW)$ to mean:

1. $\sum_i fW_i\,xW_i=1$ in $\mathbb Z/q\mathbb Z$.
2. $\mathrm{intMat}$.
3. For every $i:\operatorname{Fin}n'$, the rational number
   

$$
(x\cdot e_1)_i-\frac{\operatorname{val}(xW_i)}{q}
$$

   is an integer, where $\operatorname{val}$ is the natural representative of an element of $\mathbb Z/q\mathbb Z$.
4. For every $l:\operatorname{Fin}n\to\mathbb Z$ and $c:\mathbb Z$, there exist $\mu:\operatorname{Fin}n'\to\mathbb Z$ and $d:\mathbb Z$ such that for every $i:\operatorname{Fin}n'$,
   

$$
\bigl(x\cdot (l+c e_1)\bigr)_i
   =
   \mu_i+d\,\frac{\operatorname{val}(xW_i)}{q}.
$$

For $f:\operatorname{Fin}n\to\mathbb Z/q\mathbb Z$, define $\mathrm{KU}(f)$ to mean:

1. $\sum_j f_j\,(x_{0,j}\bmod q)=1$ in $\mathbb Z/q\mathbb Z$.
2. $\mathrm{intMat}$.
3. For every $j:\operatorname{Fin}n$, there exists $z:\mathbb Z$ such that
   

$$
\sum_i (fW_i)\,x_{ij}=z
$$

   over $\mathbb Q$, and $z\equiv f_j\pmod q$.

The proposition asserts:

$$
\operatorname{Nat.card}\{xW\mid \mathrm{UK}(xW)\}
=
\operatorname{Nat.card}\{f\mid \mathrm{KU}(f)\},
$$

and also

$$
\mathrm{rhs}\implies
\operatorname{Nat.card}\{f\mid \mathrm{KU}(f)\}=1,
$$

and

$$
\neg\mathrm{rhs}\implies
\operatorname{Nat.card}\{f\mid \mathrm{KU}(f)\}=0.
$$

---

## D10. `Formalism.HermitianLattices.LocalLatticeBases.NonintegralMatrixPreservesThirdOverlattice`

Let

$$
x=\begin{pmatrix}1&1/3\end{pmatrix}
$$

be the $1\times2$ rational matrix, and let $e_1=(1/3,0)\in\mathbb Q^2$. The proposition asserts:

1. For every integer vector $l:\operatorname{Fin}2\to\mathbb Z$ and every $c:\mathbb Z$, there exist $\mu:\operatorname{Fin}1\to\mathbb Z$ and $d:\mathbb Z$ such that for the unique $i:\operatorname{Fin}1$,
   

$$
\bigl(x\cdot (l+c e_1)\bigr)_i=\mu_i+\frac d3.
$$

2. For the unique $i:\operatorname{Fin}1$,
   

$$
(x\cdot e_1)_i-\frac13
$$

   is an integer.
3. It is not the case that every entry of $x$ is an integer.

---

## D11. `Formalism.HermitianLattices.LocalLatticeBases.SupportVolumeIndex`

For a prime $q$ and natural numbers $n,n'$, two statements hold.

First, for every nonzero vector $x_0:\operatorname{Fin}n\to\mathbb Z/q\mathbb Z$,

$$
\operatorname{Nat.card}\{x:\operatorname{Mat}_{n'\times n}(\mathbb Z/q\mathbb Z)
\mid x\cdot x_0=0\}\,q^{n'}
=
q^{n'n}.
$$

Second, for every nonzero vector $fW:\operatorname{Fin}n'\to\mathbb Z/q\mathbb Z$,

$$
\operatorname{Nat.card}\{x:\operatorname{Mat}_{n'\times n}(\mathbb Z/q\mathbb Z)
\mid fW\cdot x=0\}\,q^{n}
=
q^{n'n}.
$$

Here $x\cdot x_0$ is matrix-vector multiplication and $fW\cdot x$ is row-vector–matrix multiplication.

---

## D12. `Formalism.HermitianLattices.LocalLatticeBases.OddHalfShiftSignDichotomyBound`

For every odd nonnegative integer $t$, every $\varepsilon\in\{1,-1\}$, and every $v,W,C,N\in\mathbb R$, if

$$
|v|\le 2W+CN,
$$

then, setting

$$
A=\frac{t+1}{2}+\varepsilon\frac{t+1}{2}
$$

(with $t$ viewed in $\mathbb R$), one has

$$
A=0\ \text{or}\ A=t+1,
$$

and also

$$
|A+v|\le t+1+2W+CN.
$$

All occurrences of $t+1$ in these inequalities are real numbers.

---

## D13. `Formalism.HermitianLattices.LocalLatticeBases.kerK`

For a nonzero natural number $q$, natural numbers $n,n'$, a complex-valued function $w$ on $n'\times n$ matrices over $\mathbb Z/q\mathbb Z$, a complex-valued function $\mathrm{ph}$ on vectors $\operatorname{Fin}n\to\mathbb Z/q\mathbb Z$, and a vector $fW:\operatorname{Fin}n'\to\mathbb Z/q\mathbb Z$, this defines

$$
\operatorname{kerK}(w,\mathrm{ph},fW)
=
\sum_x w(x)\,
\sum_f
\begin{cases}
\mathrm{ph}(f),& fW\cdot x=f,\\
0,& fW\cdot x\ne f,
\end{cases}
$$

where $x$ ranges over $n'\times n$ matrices over $\mathbb Z/q\mathbb Z$, $f$ ranges over $\operatorname{Fin}n\to\mathbb Z/q\mathbb Z$, and $fW\cdot x$ is row-vector–matrix multiplication.

---

## D14. `Formalism.HermitianLattices.LocalLatticeBases.HeckeKernelScalarInvariance`

For a nonzero natural number $q$, natural numbers $n,n'$, a complex-valued function $w$ on $n'\times n$ matrices over $\mathbb Z/q\mathbb Z$, a complex-valued function $\mathrm{ph}$ on vectors $\operatorname{Fin}n\to\mathbb Z/q\mathbb Z$, a unit $c$ of $\mathbb Z/q\mathbb Z$, and a vector $fW:\operatorname{Fin}n'\to\mathbb Z/q\mathbb Z$, the proposition asserts

$$
\operatorname{kerK}\bigl(w,\; f\mapsto \mathrm{ph}(c\cdot f),\; fW\bigr)
=
\operatorname{kerK}\bigl(w,\; \mathrm{ph},\; c\cdot fW\bigr),
$$

where scalar multiplication is componentwise.

---

## D15. `Formalism.HermitianLattices.LocalLatticeBases.chainK`

Let $R$ be a commutative ring in universe $0$. Let $M:\mathbb N\to\text{Type}$ be a sequence of types in universe $0$, each an $R$-module. Let $K_j:M_j\to M_{j+1}$ be $R$-linear maps. This defines, recursively, an $R$-linear map

$$
\operatorname{chainK}_j:M_0\to M_j
$$

for every $j:\mathbb N$, by

$$
\operatorname{chainK}_0=\operatorname{id}_{M_0},
\qquad
\operatorname{chainK}_{j+1}=K_j\circ \operatorname{chainK}_j.
$$

---

## D16. `Formalism.HermitianLattices.LocalLatticeBases.chainUK`

Let $R$ be a commutative ring in universe $0$. Let $M:\mathbb N\to\text{Type}$ be a sequence of types in universe $0$, each an $R$-module. Let $U_j:M_j\to M_j$ be $R$-linear endomorphisms and $K_j:M_j\to M_{j+1}$ be $R$-linear maps. This defines, recursively, an $R$-linear map

$$
\operatorname{chainUK}_j:M_0\to M_j
$$

by

$$
\operatorname{chainUK}_0=\operatorname{id}_{M_0},
\qquad
\operatorname{chainUK}_{j+1}
=
U_{j+1}\circ K_j\circ \operatorname{chainUK}_j.
$$

---

## D17. `Formalism.HermitianLattices.LocalLatticeBases.HeckeProductCommutation`

Let $R$ be a commutative ring in universe $0$. Let $M_j$ be a sequence of $R$-modules in universe $0$, $U_j$ endomorphisms of $M_j$, $K_j:M_j\to M_{j+1}$ linear maps, and $c:\mathbb N\to R^\times$ a sequence of units. Assume that for every $j$,

$$
U_{j+1}\circ K_j
=
(c_j)\cdot (K_j\circ U_j)
$$

as maps $M_j\to M_{j+1}$. Then for every natural number $m$,

$$
\operatorname{chainK}_m\circ (U_0)^m
=
\left(\prod_{j=0}^{m-1}(c_j^{-1})^{m-j}\right)
\cdot \operatorname{chainUK}_m,
$$

where the product is taken in the unit group $R^\times$, then coerced to $R$, and the scalar multiplies the linear map $\operatorname{chainUK}_m:M_0\to M_m$. Here $(U_0)^m$ is the $m$-fold composition of $U_0$.

---

## D18. `Formalism.HermitianLattices.LocalLatticeBases.LengthQuotientPowerInjective`

Let $R$ be a commutative ring in universe $0$, $M$ an $R$-module in universe $0$, and $U$ an $R$-linear endomorphism of $M$. If $U$ is injective as a function, then for every natural number $m$,

$$
\operatorname{length}_R\bigl(M/\operatorname{range}(U^m)\bigr)
=
m\cdot \operatorname{length}_R\bigl(M/\operatorname{range}(U)\bigr),
$$

where $\operatorname{length}_R$ is the module length and the multiplication by $m$ is natural scalar multiplication of lengths.

---

## D19. `Formalism.HermitianLattices.LocalLatticeBases.LengthQuotientTwistFormula`

Let $R$ be a commutative ring in universe $0$, $M$ an $R$-module in universe $0$, and $T\in R$. Assume $T$ is a nonzero-divisor on $M$: for every $x\in M$, $T x=0$ implies $x=0$. Then for every submodule $N\subseteq M$ and every natural number $c$,

$$
\operatorname{length}_R\left(
M\big/ N.\operatorname{map}(T^c\cdot \operatorname{id}_M)
\right)
=
\operatorname{length}_R(M/N)
+
c\cdot
\operatorname{length}_R\left(
N\big/ \operatorname{range}(T\cdot \operatorname{id}_N)
\right),
$$

where $T^c\cdot \operatorname{id}_M$ is scalar multiplication by $T^c$ on $M$, and $T\cdot \operatorname{id}_N$ is scalar multiplication by $T$ on $N$.

---

## D20. `Formalism.HermitianLattices.LocalLatticeBases.ConsecutiveRatioPowerBound`

For natural numbers $q,f,N$, if $2\le N$, $1\le f$, and

$$
2fN+1<q,
$$

then

$$
\left(\frac{q-1}{q-2}\right)^f
\le
1+\frac{2f}{q},
$$

where the fractions and the right-hand side are computed in $\mathbb R$, with $q$ and $f$ cast to real numbers.

---

## D21. `Formalism.HermitianLattices.LocalLatticeBases.ExponentTotalBound`

Let $\iota$ be a type in universe $0$. Let $\Psi,\mathrm{TT},\mathrm{VV}$ be finite sets of elements of $\iota$, let $W,\mathrm{bp}:\iota\to\mathbb R$, and let

$$
m,t,f,N,C_1,C_2,e_1\in\mathbb R.
$$

Assume, in order:

1. $\mathrm{VV}\subseteq\mathrm{TT}$.
2. $1\le m$.
3. $0\le t$.
4. $t+1\le N$.
5. $0\le f$.
6. $0\le C_1$.
7. $0\le C_2$.
8. $0\le W_\tau$ for all $\tau\in\Psi$.
9. $0\le \mathrm{bp}_\tau$ for all $\tau\in\mathrm{TT}$.
10. For all $\tau\in\mathrm{VV}$, $W_\tau\le 2\mathrm{bp}_\tau$.
11. $e_1\le 4\sum_{\tau\in\Psi}W_\tau+C_1 f N$.

Then

$$
m e_1
+
\left(\sum_{\tau\in\mathrm{VV}}(t+1+2W_\tau+C_2N)\right)
\frac{m(m+1)}2
\le
(C_1+C_2+9)m
\left(
\sum_{\tau\in\Psi}W_\tau
+
f m N
+
m\sum_{\tau\in\mathrm{TT}}(\mathrm{bp}_\tau+N)
\right).
$$

---

## D22. `Formalism.HermitianLattices.LocalLatticeBases.KroneckerRootOfUnity`

Let $K$ be a field and a number field, both in universe $0$. For $\alpha\in K$, assume:

1. $\alpha$ is integral over $\mathbb Z$.
2. $\alpha\ne0$.
3. For every ring homomorphism $\sigma:K\to\mathbb C$, $\|\sigma(\alpha)\|\le1$.
4. Every root of unity in $K$ is $1$ or $-1$; that is, for every $\zeta\in K$, if there is $n>0$ with $\zeta^n=1$, then $\zeta=1$ or $\zeta=-1$.

Then $\alpha=1$ or $\alpha=-1$.

---

## D23. `Formalism.HermitianLattices.LocalLatticeBases.InterlacingDegreeDifference`

For a natural number $n$, an integer vector $\lambda:\operatorname{Fin}(n+1)\to\mathbb Z$, and an integer vector $\sigma:\operatorname{Fin}n\to\mathbb Z$, assume the interlacing inequalities

$$
\sigma_i\le \lambda_{\operatorname{castSucc}(i)}
\quad\text{and}\quad
\lambda_{\operatorname{succ}(i)}\le \sigma_i
$$

for every $i:\operatorname{Fin}n$. Then:

1. $\sum_i\lambda_i-\sum_i\sigma_i\le \lambda_0$.
2. $\lambda_{\operatorname{last}}\le \sum_i\lambda_i-\sum_i\sigma_i$.
3. For every proof $h:0<n$ and every integer $W$, if
   

$$
\sigma_{\langle0,h\rangle}\le W
   \quad\text{and}\quad
   -W\le \lambda_{\operatorname{last}},
$$

   then
   

$$
\lambda_0-2W\le \sum_i\lambda_i-\sum_i\sigma_i.
$$

Here $\lambda_0$ is the first entry of $\lambda$, $\lambda_{\operatorname{last}}$ is its last entry, and $\sigma_{\langle0,h\rangle}$ is the first entry of $\sigma$.

---

## D24. `Formalism.HermitianLattices.LocalLatticeBases.Uc`

Let $F$ be a field in universe $0$, $n$ a natural number, $fL:F^n\to F$ an $F$-linear functional, $e\in F^n$, and $c\in F$. This defines the $F$-submodule

$$
U_c\subseteq F^n\times F
$$

by

$$
U_c
=
\bigl(\ker fL\bigr)\times\{0\}
+
F\cdot((-c e),1),
$$

where the first summand is the image of $\ker fL$ under the left inclusion $v\mapsto(v,0)$, and the second is the line spanned by $((-c)e,1)$.

---

## D25. `Formalism.HermitianLattices.LocalLatticeBases.fjCount`

This is a noncomputable definition. Let $F$ be a field in universe $0$, let $n,g$ be natural numbers, let $fL:F^n\to F$ be an $F$-linear functional, let $e\in F^n$, let

$$
x':F^n\times F\to F^{n+g}
$$

be $F$-linear, and let $c\in F$. Then $\operatorname{fjCount}(fL,e,x',c)$ is the natural number

$$
\operatorname{Nat.card}
\left\{
fW\in F^{n+g}
\;\middle|\;
\begin{array}{l}
\forall l\in\ker fL,\quad fW\cdot x'(l,0)=0,\\
fW\cdot x'(e,0)=1,\\
fW\cdot x'(0,1)=c
\end{array}
\right\},
$$

where the dot product is the standard sum over $\operatorname{Fin}(n+g)$, and $(0,1)$ means the zero vector in $F^n$ paired with $1\in F$.

---

## D26. `Formalism.HermitianLattices.LocalLatticeBases.KernelDimensionCount`

Let $F$ be a finite field in universe $0$, and let $n,g$ be natural numbers with $1\le g$. Let $fL:F^n\to F$ be a linear functional, $e\in F^n$ with $fL(e)=1$, let

$$
x':F^n\times F\to F^{n+g}
$$

be linear, and let $c\in F$. Then

$$
\operatorname{fjCount}(fL,e,x',c)\cdot(|F|-1)
=
|F|^{g+\operatorname{finrank}_F(U_c\cap\ker x')}
-
|F|^{g-1+\operatorname{finrank}_F(\ker x')},
$$

where the equality is in $\mathbb Z$, $\operatorname{fjCount}$ is cast to $\mathbb Z$, $U_c=U_c(fL,e,c)$, and $\ker x'$ is the kernel of $x'$ as a submodule of $F^n\times F$. The exponents are natural numbers, with $g-1$ interpreted in $\mathbb N$ under $1\le g$.

---

## D27. `Formalism.HermitianLattices.LocalLatticeBases.CharacterSumCancellation`

Let $F$ be a finite field in universe $0$ with decidable equality, and let $n,g$ be natural numbers with $1\le g$. Let $fL:F^n\to F$ be a linear functional, $e\in F^n$ with $fL(e)=1$, let

$$
x':F^n\times F\to F^{n+g}
$$

be linear, and let $\psi:F\to\mathbb C$ be a nontrivial additive character. Then

$$
\sum_{c\in F}\psi(c)\,\operatorname{fjCount}(fL,e,x',c)
=
|F|^g
\sum_{e'\in F^n}
\psi(fL(e'))\,
\begin{cases}
1,& x'(-e',1)=0,\\
0,& x'(-e',1)\ne0,
\end{cases}
$$

where $\operatorname{fjCount}$ is cast to $\mathbb C$, and $-e'$ is vector negation in $F^n$.

---

## D28. `Formalism.HermitianLattices.LocalLatticeBases.PrimitiveOrbitFunctionalUnique`

Let $F$ be a field in universe $0$, $n$ a natural number, and $f,g,e\in F^n$. If

$$
f\cdot e=1,
$$

then the following are equivalent:

1. For every $l\in F^n$, if $f\cdot l=0$, then $g\cdot l=0$, and also $g\cdot e=1$.
2. $g=f$.

Thus

$$
\bigl((\forall l,\ f\cdot l=0\implies g\cdot l=0)\land g\cdot e=1\bigr)
\iff
g=f.
$$

---

## D29. `Formalism.HermitianLattices.LocalLatticeBases.FourierCommutesHeckeScalar`

Let $R$ be a commutative ring in universe $0$. Let $M,M'$ be $R$-modules in universe $0$. Let $U,D,G$ be endomorphisms of $M$, let $U',D',G'$ be endomorphisms of $M'$, let $K:M\to M'$ be $R$-linear, and let $c,a,a'\in R$. Assume:

1. $U'\circ K=c\cdot(K\circ U)$.
2. $D'\circ U'=a'\cdot\operatorname{id}_{M'}$.
3. $U\circ D=a\cdot\operatorname{id}_M$.
4. $K\circ G=G'\circ K$.

Then

$$
a'\cdot(K\circ D\circ G)
=
(ca)\cdot(D'\circ G'\circ K),
$$

as $R$-linear maps $M\to M'$.

---

## D30. `Formalism.HermitianLattices.LocalLatticeBases.FourierTransformKernelSurjective`

Let $k$ be a finite field in universe $0$ with decidable equality, let $r$ be a natural number, and let $\psi:k\to\mathbb C$ be a nontrivial additive character. For every complex-valued function $\psi_v:k^r\to\mathbb C$, if for every nonzero $x\in k^r$,

$$
\operatorname{nmV}(\psi_v,x)=0,
$$

then there exists a complex-valued function $\varphi:k^r\to\mathbb C$ such that:

1. For every nonzero $f\in k^r$,
   

$$
\operatorname{nmP}(\varphi,f)=0.
$$

2. For every nonzero $x\in k^r$,
   

$$
\operatorname{opFF}(\psi,\varphi,x)=\psi_v(x).
$$

Here `nmV`, `nmP`, and `opFF` are the reference declarations from `Formalism.LogVandermondeBounds.product_first_zeroth_parts`.

---

## D31. `Formalism.HermitianLattices.LocalLatticeBases.QuotientLengthEmbeddingBound`

Let $R$ be a ring in universe $0$, $M$ an $R$-module in universe $0$, and $A,N$ submodules of $M$. Then

$$
\operatorname{length}_R\bigl(A/(N\cap A)\bigr)
\le
\operatorname{length}_R(M/N),
$$

where $N\cap A$ is identified with the preimage of $N$ under the inclusion $A\subseteq M$, i.e. $N.\operatorname{comap}(A.\operatorname{subtype})$.

---

## D32. `Formalism.HermitianLattices.LocalLatticeBases.Joint_coef`

Let $\iota$ be a type in universe $0$. Let $\mathrm{TT}$ be a finite set of elements of $\iota$, let $a,W:\iota\to\mathbb R$, and let

$$
L,k,m,f,q,e,\mathrm{logP},\mu_{M0},\mu_{\mathrm{Ram}},\mu_N,E_P,E_0,E_{\mathrm{price}}\in\mathbb R.
$$

Assume, in order:

1. $0<L$.
2. $2\le k$.
3. $0\le m$.
4. $0\le f$.
5. $0<q$.
6. For every $\tau\in\mathrm{TT}$, $0\le a_\tau$ and $4a_\tau<q$.
7. For every $\tau\in\mathrm{TT}$, $0\le W_\tau$.
8. $\mathrm{logP}\le -(\sum_{\tau\in\mathrm{TT}}a_\tau)L+E_P$.
9. $-\mu_{M0}\le \frac{\sum_{\tau\in\mathrm{TT}}a_\tau}{k}L+E_0$.
10. $\mu_{M0}-\mu_{\mathrm{Ram}}\le f$.
11. 

$$
\mu_{\mathrm{Ram}}-\mu_N+2eL
\le
\left(
\sum_{\tau\in\mathrm{TT}}
m\left(\frac{a_\tau}{k}+3W_\tau+k\right)
\left(1+\frac{2f}{q}\right)
\right)L
+E_{\mathrm{price}}.
$$

Then

$$
\begin{aligned}
&\mathrm{logP}-\mu_N+2eL\\
&\le
-\left(1-\frac{m+1}{k}\right)
\left(\sum_{\tau\in\mathrm{TT}}a_\tau\right)L\\
&\quad+
\left(
\sum_{\tau\in\mathrm{TT}}
\left(
m(3W_\tau+k)\left(1+\frac{2f}{q}\right)
+
\frac{m f}{2k}
\right)
\right)L\\
&\quad+
E_P+E_0+f+E_{\mathrm{price}}.
\end{aligned}
$$

All arithmetic is in $\mathbb R$.
