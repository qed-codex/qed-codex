---
module: "src/Formalism/JacobiWeightFamilies/Statement.lean"
declarations: ["Formalism.WT.chiJ", "Formalism.WT.L1", "Formalism.WT.ell", "Formalism.WT.GJ", "Formalism.WT.WParams"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "30b7ac8dcd11484c789e6924d5498e1960c229d5873e6abd306af65ec4f3c2fc", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 5, "verified": 5, "wrong": 1}
---

# Setting

The module is in the namespace `Formalism.WT` and inside a `noncomputable section`; all declarations below are noncomputable. It opens `Finset`, `ArithmeticFunction`, `Formalism`, and `Formalism.CMTypeGaloisData`. There are no ambient variables or global assumptions. Throughout, `ℕ` is the natural numbers, `ℝ` the real numbers, and `ℂ` the complex numbers. The notation `∑` denotes finite sums over finite sets, `Icc` denotes natural or integer intervals, `⌈·⌉₊` and `⌊·⌋₊` denote natural ceiling and floor, `MOD` denotes congruence, `Λ` is the von Mangoldt function, `jacobiSym` is the Jacobi symbol, `DirichletCharacter.LFunction` is the Dirichlet $L$-function, and `deriv` is the derivative. The only explicit type variable in these declarations is the existential type $G$ in D11; it is required to lie in Lean’s `Type` (universe $0$), not in an arbitrary universe.

## D1. `Formalism.WT.chiJ`

This defines a real-valued function of two explicit natural-number parameters $d,n$:

$$
\operatorname{chiJ}(d,n)=\left(\frac{n}{d}\right)_{\mathrm{Jac}}\in \mathbb R,
$$

where the right side is the Jacobi symbol of the integer $n$ with denominator $d$, coerced to a real number.

## D2. `Formalism.WT.DD`

This defines a finite set of natural numbers depending on explicit parameters $D,z\in\mathbb R$ and $M,r\in\mathbb N$. The set $\operatorname{DD}(D,z,M,r)$ consists of all natural numbers $d$ such that

$$
\lceil D\rceil_{\mathbb N}\le d\le \lfloor 2D\rfloor_{\mathbb N},
$$

$$
d\equiv r \pmod{8M},
$$

$d$ is squarefree, and for every prime divisor $p$ of $d$, one has $z<p$ with $p$ viewed as a real number. The result is a finite subset of $\mathbb N$.

## D3. `Formalism.WT.IsJacFamily`

This defines a property of an explicit finite set $S\subseteq\mathbb N$ and an explicit family

$$
\chi=(\chi_d)_{d\in\mathbb N},
$$

where each $\chi_d$ is a complex Dirichlet character modulo $d$. The property $\operatorname{IsJacFamily}(S,\chi)$ says that for every $d\in S$ and every natural number $n$,

$$
\chi_d(\overline n)=\left(\frac{n}{d}\right)_{\mathrm{Jac}},
$$

where $\overline n$ is the class of $n$ modulo $d$, and the Jacobi symbol is viewed as a complex number. The equality is in $\mathbb C$.

## D4. `Formalism.WT.L1`

For an implicit natural modulus $N$ and an explicit complex Dirichlet character $\chi$ modulo $N$, this defines the real number $L1(\chi)$. If $N=0$, then $L1(\chi)=0$. If $N\neq 0$, then

$$
L1(\chi)=\Re L(\chi,1),
$$

the real part of the Dirichlet $L$-function of $\chi$ evaluated at $1$.

## D5. `Formalism.WT.ell`

For an implicit natural modulus $N$ and an explicit complex Dirichlet character $\chi$ modulo $N$, this defines the real number $\operatorname{ell}(\chi)$. If $N=0$, then $\operatorname{ell}(\chi)=0$. If $N\neq 0$, then

$$
\operatorname{ell}(\chi)
=
\Re\left(\frac{L'(\chi,1)}{L(\chi,1)}\right),
$$

the real part of the logarithmic derivative at $1$ of the Dirichlet $L$-function of $\chi$.

## D6. `Formalism.WT.GJ`

For explicit parameters $d\in\mathbb N$, a complex Dirichlet character $\chi$ modulo $d$, and $y\in\mathbb R$, this defines

$$
\operatorname{GJ}(d,\chi,y)
=
\operatorname{Gch}\bigl(\operatorname{chiJ}(d,\cdot),\operatorname{ell}(\chi),y\bigr),
$$

where $\operatorname{chiJ}(d,\cdot)$ is the function $n\mapsto \operatorname{chiJ}(d,n)$, and `Formalism.CMTypeGaloisData.Gch` is the reference declaration named `Gch`.

## D7. `Formalism.WT.WParams`

This defines a proposition depending on explicit parameters $D\in\mathbb R$ and $M,r\in\mathbb N$. The proposition $\operatorname{WParams}(D,M,r)$ holds exactly when all of the following conditions hold:

1. $M$ is odd.
2. $M$ is squarefree.
3. As real numbers, $M\le D^{1/10}$.
4. $r\bmod 4=3$.
5. $r$ and $M$ are coprime.
6. For every prime $p$, if $p\mid M$, then the integer Jacobi symbol $\left(\frac{p}{r}\right)_{\mathrm{Jac}}$ equals $1$.

## D8. `Formalism.WT.JacFamilyExists`

This defines the proposition $\operatorname{JacFamilyExists}$, which states: for every finite set $S\subseteq\mathbb N$, if every $d\in S$ is odd, then there exists a family

$$
\chi=(\chi_d)_{d\in\mathbb N},
$$

with each $\chi_d$ a complex Dirichlet character modulo $d$, such that $\operatorname{IsJacFamily}(S,\chi)$ holds.

## D9. `Formalism.WT.WeightThm`

This defines a proposition. Let

$$
D_x=\exp\bigl(C_0(\log x)^2\bigr).
$$

The proposition $\operatorname{WeightThm}$ states that there exists a real constant $C_s$ such that for every real $C_0$ with $C_s\le C_0$, there exist real constants $C$ and $x_0$ such that for every real $x$ with $x_0\le x$, for every real $z$ and every $M,r\in\mathbb N$, if

$$
x\le z,\qquad z\le x^4,\qquad \operatorname{WParams}(D_x,M,r),
$$

then for every family $\chi=(\chi_d)_{d\in\mathbb N}$ of complex Dirichlet characters modulo $d$, if

$$
\operatorname{IsJacFamily}\bigl(\operatorname{DD}(D_x,z,M,r),\chi\bigr),
$$

then both of the following hold:

1.

$$
0<
\sum_{d\in \operatorname{DD}(D_x,z,M,r)} L1(\chi_d).
$$

2. For every real $y$ with

$$
1\le y\le D_x^{1/10},
$$

one has

$$
\sum_{d\in \operatorname{DD}(D_x,z,M,r)}
L1(\chi_d)\,\operatorname{GJ}(d,\chi_d,y)
\le
C\Bigl(
\log y
+
y\,\bigl(C_0(\log x)^2\bigr)^2
\Bigl(
\exp\Bigl(-\frac{C_0(\log x)^2}{10\log z}\Bigr)
+
\frac{C_0(\log x)^2}{z}
\Bigr)
\Bigr)
\sum_{d\in \operatorname{DD}(D_x,z,M,r)} L1(\chi_d).
$$

## D10. `Formalism.WT.WeightCor`

This defines a proposition. Again set

$$
D_x=\exp\bigl(C_0(\log x)^2\bigr).
$$

The proposition $\operatorname{WeightCor}$ states that there exists a real constant $C_s$ such that for every real $C_0$ with $C_s\le C_0$, there exist real constants $C$ and $x_0$ such that for every real $x$ with $x_0\le x$, for every natural $m$ with $0<m$ and $m\le x$ as real numbers, for every real $z$ and every $M,r\in\mathbb N$, if

$$
x^3\le z,\qquad z\le x^4,\qquad \operatorname{WParams}(D_x,M,r),
$$

then for every family $\chi=(\chi_d)_{d\in\mathbb N}$ of complex Dirichlet characters modulo $d$, if

$$
\operatorname{IsJacFamily}\bigl(\operatorname{DD}(D_x,z,M,r),\chi\bigr),
$$

then for every real $E$, if for every $d\in \operatorname{DD}(D_x,z,M,r)$,

$$
\operatorname{chebyshevWeightedAverage}(m,x,Gz)
-
\operatorname{chebyshevWeightedAverage}(m,x,\operatorname{GJ}(d,\chi_d))
\le E,
$$

then

$$
\operatorname{chebyshevWeightedAverage}(m,x,Gz)
\le E+C\log x.
$$

Here `Gz` and `chebyshevWeightedAverage` are the reference declarations with those names.

## D11. `Formalism.WT.WeightedSieveImpliesRH`

This defines a proposition. Let

$$
D_x=\exp\bigl(C_0(\log x)^2\bigr).
$$

The proposition $\operatorname{WeightedSieveImpliesRH}$ states that there exists a real constant $C_s$ such that for every real $C_0$ with $C_s\le C_0$, the following implication holds: if the sieve hypothesis $P(C_0)$ described below is true, then `RiemannHypothesis` is true.

The hypothesis $P(C_0)$ is: for every real $\varepsilon>0$, there exist real $C,K,x_0$ with $1\le C$ such that for every real $x$ with $x_0\le x$, there exist natural numbers $m,k,f$, real numbers $B,D',z$, natural numbers $M,r$, and a family $\chi=(\chi_d)_{d\in\mathbb N}$ of complex Dirichlet characters modulo $d$, satisfying all of the following:

1. $\operatorname{HalfSize}(1/2,\varepsilon,K,x,B,D',m,k,f)$ holds.
2. $x^3\le z$ and $z\le x^4$.
3. $\operatorname{WParams}(D_x,M,r)$ holds.
4. $\operatorname{IsJacFamily}(\operatorname{DD}(D_x,z,M,r),\chi)$ holds.
5. For every $d\in \operatorname{DD}(D_x,z,M,r)$, there exist a type $G$ in Lean’s `Type` (universe $0$), a commutative group structure on $G$, a finite-type structure on $G$, a decidable equality on $G$, and an object

$$
H:\operatorname{HalfLinksCore}(G,C,\varepsilon,1/2,x,B,D',m,k,f),
$$

such that

$$
2x
\sum_{\substack{p\in H.\mathrm{host}.\mathrm{Bad}\\ p\ \text{prime}}}
\frac{\log p}{p}
\le
K\,x^{1/2+\varepsilon},
$$

and

$$
\sum_{\psi\in H.\mathrm{host}.\mathrm{chars}}
H.\mathrm{host}.\mathrm{coef}(\psi)\,
\operatorname{chebyshevWeightedAverage}
\bigl(m,x,\operatorname{Gch}(H.\mathrm{host}.\mathrm{chi}(\psi),H.\mathrm{ell}(\psi))\bigr)
\le
\operatorname{chebyshevWeightedAverage}
\bigl(m,x,\operatorname{GJ}(d,\chi_d)\bigr).
$$

Here `HalfSize`, `HalfLinksCore`, `Gch`, and `chebyshevWeightedAverage` are the reference declarations with those names. The conclusion of the implication is `RiemannHypothesis`.
