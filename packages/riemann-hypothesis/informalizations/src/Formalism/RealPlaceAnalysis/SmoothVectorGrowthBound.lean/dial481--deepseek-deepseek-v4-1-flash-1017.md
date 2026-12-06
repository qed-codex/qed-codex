---
module: "src/Formalism/RealPlaceAnalysis/SmoothVectorGrowthBound.lean"
declarations: ["Formalism.REAL.hh", "Formalism.REAL.Eword", "Formalism.REAL.CasF", "Formalism.REAL.toM", "Formalism.REAL.HhLip", "Formalism.REAL.IntRdZero"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7a845b1c68c0d2377260fbbd5095ed6e0f78c61ba22b5be32a7504fc153343b3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 1, "verified": 6, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.REAL`, opens `MeasureTheory`, and is a `noncomputable section`; all declarations below are elaborated in a noncomputable context. No global ambient variables are declared; each declaration quantifies its own parameters as described.

For a natural number $n$, write

$$
M_n=\operatorname{Matrix}(\operatorname{Fin} n,\operatorname{Fin} n,\mathbb C).
$$

For $\varepsilon:\operatorname{Fin} n\to \mathrm{Bool}$, $UJ_\varepsilon$ denotes the reference subgroup `UJ ε` of units of $M_n$, viewed as a type. Integrals written over $UJ_\varepsilon$ are with respect to the reference measure `muG ε`. The norm $\|\cdot\|$ on complex numbers is the usual complex absolute value, and $\overline{\cdot}$ denotes complex conjugation (`starRingEnd ℂ`). All matrix types and function spaces occurring below are concrete objects of `Type` (indeed `Type 0`); no universe-polymorphic parameters occur in this module.

## D1. `Formalism.REAL.hh`

For each natural number $n$ (implicit) and each matrix $g\in M_n$ (explicit), `hh` is the real number

$$
hh(g)=\log(hs(g)),
$$

where $\log$ is `Real.log` and `hs` is the reference function `Formalism.REAL.hs`. There are no additional assumptions. This is a noncomputable definition.

## D2. `Formalism.REAL.Eword`

For each natural number $n$ (implicit) and each $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ (explicit), `Eword ε` is a recursively defined map

$$
\operatorname{List}(\operatorname{Fin} n\times \operatorname{Fin} n)\to
\bigl((M_n\to\mathbb C)\to(M_n\to\mathbb C)\bigr).
$$

It is defined by recursion on the list:
- For the empty list, $Eword(\varepsilon,[])$ is the identity map on functions $M_n\to\mathbb C$.
- If the list is $(a,b)::w$, then

$$
Eword(\varepsilon,(a,b)::w)(f)
=
Eab(\varepsilon,a,b)\bigl(Eword(\varepsilon,w)(f)\bigr),
$$

as an equality of functions $M_n\to\mathbb C$, where `Eab` is the reference declaration `Formalism.REAL.Eab`.

Thus the head pair is applied outermost, after the tail word has been applied to $f$. There are no additional assumptions.

## D3. `Formalism.REAL.CasF`

For each natural number $n$ (implicit), each $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ (explicit), and each function $f:M_n\to\mathbb C$ (explicit), `CasF ε f` is the function $M_n\to\mathbb C$ defined by

$$
g\mapsto
\sum_{a\in\operatorname{Fin} n}
\sum_{b\in\operatorname{Fin} n}
\Bigl(Eab(\varepsilon,a,b)\bigl(Eab(\varepsilon,b,a)(f)\bigr)\Bigr)(g).
$$

Here `Eab` is the reference declaration `Formalism.REAL.Eab`. There are no additional assumptions.

## D4. `Formalism.REAL.toM`

For each natural number $n$ (implicit), each $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ (implicit), and each $g\in UJ_\varepsilon$ (explicit), `toM g` is the underlying matrix in $M_n$ obtained by coercing the subgroup element $g$ first to a unit of $M_n$ and then to its underlying matrix. It is an abbreviation, so it is definitionally transparent and introduces no new mathematical data. There are no additional assumptions.

## D5. `Formalism.REAL.HhLip`

`HhLip` is a proposition with no explicit parameters. It asserts that for every natural number $n$ and every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, both of the following hold:

1. The complex-valued function

$$
x\mapsto (hh(x):\mathbb C)
$$

on $M_n$ satisfies `SmoothOnG ε`.

2. For all matrices $X,g\in M_n$, if `inG ε X` and `inUJ ε g`, then

$$
\left\|Rd\,X\,\bigl(x\mapsto (hh(x):\mathbb C)\bigr)\,g\right\|
\le
2\sqrt{hs(X)}.
$$

Here `Rd` is the reference declaration `Formalism.REAL.Rd`, and the norm on the left is the complex norm. This declaration is a proposition-valued definition, not a theorem or proof of the proposition.

## D6. `Formalism.REAL.IntRdZero`

`IntRdZero` is a proposition with no explicit parameters. It asserts that for every natural number $n$, every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, every function $\varphi:M_n\to\mathbb C$, every matrix $X\in M_n$, and every real number $R$, if

1. `SmoothOnG ε φ`,
2. `inG ε X`,
3. for every matrix $g\in M_n$, if `inUJ ε g` and $hs(g)>R$, then $\varphi(g)=0$,

then

$$
\int_{h:UJ_\varepsilon} Rd\,X\,\varphi\,(toM(h))\,d(muG\,\varepsilon)=0.
$$

The integral is over the group type $UJ_\varepsilon$ and is complex-valued. This declaration is a proposition-valued definition, not a theorem or proof.

## D7. `Formalism.REAL.SmoothVectorGrowthBound`

`SmoothVectorGrowthBound` is a proposition with no explicit parameters. It asserts the following.

For every natural number $n$, every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, every complex submodule

$$
W\subseteq (M_n\to\mathbb C),
$$

every complex number $c$, and every real number $a$, assume:

1. $W$ is finite-dimensional over $\mathbb C$.
2. $0\le a$.
3. Every $w\in W$ satisfies `SmoothOnG ε w`.
4. For every $w\in W$, every $i,j\in\operatorname{Fin} n$ with $\varepsilon(i)=\varepsilon(j)$, there exists $w'\in W$ such that for every matrix $x\in M_n$ with `inUJ ε x`,

$$
Eab(\varepsilon,i,j)(w)(x)=w'(x).
$$

5. For every $w\in W$ and every matrix $x\in M_n$ with `inUJ ε x`,

$$
CasF(\varepsilon,w)(x)=c\,w(x).
$$

6. For every $w\in W$, the real-valued function on $UJ_\varepsilon$

$$
h\mapsto \exp\bigl(2a\,hh(toM(h))\bigr)\,\|w(toM(h))\|^2
$$

is integrable with respect to `muG ε`.

Under these assumptions, for every pair of lists $w_1,w_2$ of pairs from $\operatorname{Fin} n$, and every $f,f'\in W$ (where $f,f':M_n\to\mathbb C$ and $f\in W$, $f'\in W$), the following three assertions hold:

1. `SmoothOnG ε (Eword ε w₁ f)`.

2. The real-valued function on $UJ_\varepsilon$

$$
h\mapsto
\exp\bigl(2a\,hh(toM(h))\bigr)\,
\|Eword(\varepsilon,w_1)(f)(toM(h))\|^2
$$

is integrable with respect to `muG ε`.

3. For every $i,j\in\operatorname{Fin} n$,

$$
\begin{aligned}
&\int_{h:UJ_\varepsilon}
Eab(\varepsilon,i,j)\bigl(Eword(\varepsilon,w_1)(f)\bigr)(toM(h))
\cdot
\overline{Eword(\varepsilon,w_2)(f')(toM(h))}
\,d(muG\,\varepsilon)\\
&=
(sgn(\varepsilon,i,j):\mathbb C)
\int_{h:UJ_\varepsilon}
Eword(\varepsilon,w_1)(f)(toM(h))
\cdot
\overline{Eab(\varepsilon,j,i)\bigl(Eword(\varepsilon,w_2)(f')\bigr)(toM(h))}
\,d(muG\,\varepsilon),
\end{aligned}
$$

where `sgn` is the reference function `Formalism.REAL.sgn` and its real value is coerced to $\mathbb C$.

This declaration is a proposition-valued definition, not a theorem or proof.
