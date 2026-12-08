---
module: "src/Formalism/ZetaNonvanishingChebyshevWeights.lean"
declarations: ["Formalism.chebNode", "Formalism.chebyshevWeightedAverage", "Formalism.Gcheb", "Formalism.ZetaLandauCheb", "Formalism.ZetaLandauChebEps", "Formalism.ZetaNonvanishingChebyshevWeights"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8ff9ef4bd44709413cdc1b4e7e71dee2066492dadad1290c010f25824f9be8f1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 1, "verified": 6, "wrong": 0}
---

# Setting

The entire module is in the namespace `Formalism`, with `Complex`, `Set`, and `Real` opened, and it lies in a `noncomputable section`. There are no ambient variables or hypotheses declared once for the module. All seven declarations are noncomputable definitions; none is a theorem or instance. The only types involved are concrete types such as $\mathbb N$, $\mathbb R$, $\mathbb C$, and finite index types $\operatorname{Fin}(m)$; there are no universe-polymorphic type parameters. The module uses the previously defined functions `Formalism.wavg` and `Formalism.Gz` from the reference material.

All parameters in the declarations below are explicit. The declarations D4–D7 define propositions and have no explicit parameters.

---

## D1. `Formalism.chebNode`

For $m\in\mathbb N$ and $j\in\operatorname{Fin}(m)$, this defines a real number

$$
\operatorname{chebNode}(m,j)
=
\sin\!\left(\frac{\bigl(2((j_{\mathbb N}+1)-1)\bigr)\pi}{4m}\right)^2,
$$

where $j_{\mathbb N}$ is the natural-number value of the finite index $j$, and $m$ is regarded as a real number in the denominator. Equivalently, the argument of $\sin$ is

$$
\frac{(2(j_{\mathbb N}+1)-1)\pi}{4m},
$$

and then the sine is squared. Both parameters $m$ and $j$ are explicit.

---

## D2. `Formalism.chebyshevWeightedAverage`

For $m\in\mathbb N$, $x\in\mathbb R$, and $f:\mathbb R\to\mathbb R$, this defines a real number

$$
\operatorname{chebyshevWeightedAverage}(m,x,f)
=
\operatorname{wavg}\!\left(
\bigl(x/\operatorname{chebNode}(m,j)\bigr)_{j\in\operatorname{Fin}(m)},
\bigl(1/m\bigr)_{j\in\operatorname{Fin}(m)},
x,
f
\right).
$$

Thus it is the weighted average given by `Formalism.wavg` using the nodes

$$
x/\operatorname{chebNode}(m,j)
$$

and the constant weights $1/m$. Written out using the definition of `Formalism.wavg`, it is

$$
\sum_{j\in\operatorname{Fin}(m)}
\frac1m\,
\frac{x}{x/\operatorname{chebNode}(m,j)}\,
f\!\left(\frac{x}{\operatorname{chebNode}(m,j)}\right),
$$

with Lean’s total real division. The parameters $m$, $x$, and $f$ are explicit.

---

## D3. `Formalism.Gcheb`

For $x\in\mathbb R$, this defines a real number

$$
\operatorname{Gcheb}(x)
=
\frac1\pi
\int_0^\pi
\sin\!\left(\frac{\phi}{2}\right)^2
\,
\operatorname{Gz}\!\left(\frac{x}{\sin(\phi/2)^2}\right)
\,d\phi .
$$

The integral is over the real interval from $0$ to $\pi$, and $\phi$ is the integration variable. The sole parameter $x$ is explicit.

---

## D4. `Formalism.ZetaLandauCheb`

This defines a proposition, with no explicit parameters. It states:

For every real $s_0$ such that $s_0=1$ or $s_0=-1$, for every real $\theta$ such that

$$
0<\theta<1,
$$

if there exist real numbers $C$ and $x_0$ such that for every real $x$ with $x_0\le x$,

$$
s_0\,\operatorname{Gcheb}(x)\le C\,x^\theta,
$$

then for every complex $s$ with

$$
\theta<\Re(s),
$$

the Riemann zeta value $\zeta(s)$ is nonzero.

---

## D5. `Formalism.ZetaLandauChebEps`

This defines a proposition, with no explicit parameters. It states:

For every real $s_0$ such that $s_0=1$ or $s_0=-1$, for every real $\theta$ such that

$$
0\le \theta<1,
$$

if for every real $\varepsilon>0$ there exist real numbers $C$ and $x_0$ such that for every real $x$ with $x_0\le x$,

$$
s_0\,\operatorname{Gcheb}(x)\le C\,x^{\theta+\varepsilon},
$$

then for every complex $s$ with

$$
\theta<\Re(s),
$$

the Riemann zeta value $\zeta(s)$ is nonzero.

---

## D6. `Formalism.ChebyshevWeightApproximation`

This defines a proposition, with no explicit parameters. It states:

There exists a real number $K$ such that for every natural number $m$ and every real number $x$, if

$$
0<m
\quad\text{and}\quad
1\le x,
$$

then

$$
\left|
\operatorname{chebyshevWeightedAverage}(m,x,\operatorname{Gz})
-
\operatorname{Gcheb}(x)
\right|
\le
K\,x\,\frac{1+\log m}{m}.
$$

Here $m$ is regarded as a real number in the denominator and in $\log m$, and $\log$ is the real natural logarithm. The constant $K$ is not required to be positive.

---

## D7. `Formalism.ZetaNonvanishingChebyshevWeights`

This defines a proposition, with no explicit parameters. It states:

For every real $s_0$ such that $s_0=1$ or $s_0=-1$, for every real $\theta$ such that

$$
0\le \theta<1,
$$

if for every real $\varepsilon>0$ there exist real numbers $C$ and $x_0$ such that for every real $x$ with $x_0\le x$, there exists a natural number $m$ satisfying

$$
0<m,
\qquad
x^{1-\theta-\varepsilon}\le m,
\qquad
s_0\,\operatorname{chebyshevWeightedAverage}(m,x,\operatorname{Gz})
\le C\,x^{\theta+\varepsilon},
$$

then for every complex $s$ with

$$
\theta<\Re(s),
$$

the Riemann zeta value $\zeta(s)$ is nonzero. In the inequalities involving $m$, the natural number $m$ is regarded as a real number.
