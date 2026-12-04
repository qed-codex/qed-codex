---
module: "src/Formalism/LatticeTheta/LatticeThetaProofs/Assembly.lean"
declarations: ["Formalism.H.norm_exp_two_pi_I_mul"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0d0bc058f9a42a63f783bc8567028f734e7bf4e9baa40a075ba83019aba45aa1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 6, "verified": 1, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.H`. The ambient type is an arbitrary-universe type $V$ (written in Lean as `Type*`, so it is not restricted to `Type`) equipped with the following typeclass assumptions, all implicit:

- $V$ is a normed additive commutative group;
- $V$ is a real inner product space over $\mathbb R$;
- $V$ is finite-dimensional over $\mathbb R$;
- $V$ has a measurable space structure;
- the measurable structure is Borel.

Write

$$
n=\operatorname{finrank}_{\mathbb R} V.
$$

The Fourier transform is written $\mathcal F$, the Schwartz space is $\mathcal S(V,\mathbb C)$, and $=O[\operatorname{cocompact} V]$ denotes big-O along the cocompact filter on $V$. The inner product is the real inner product $\langle\cdot,\cdot\rangle$. The module refers to the lattice notions `Formalism.H.dual`, `Formalism.H.theta`, `Formalism.H.thetaShift`, `Formalism.H.covolume`, and the propositions `Formalism.H.DualIsLattice`, `Formalism.H.LatticeSummableDecay`, `Formalism.H.Periodization`, `Formalism.H.UnfoldCoeff`, `Formalism.H.LatticeFourierSeries`, `Formalism.H.GaussFourier`, `Formalism.H.SchwartzDecay`, `Formalism.H.PoissonDecay`, `Formalism.H.PoissonSchwartz`, `Formalism.H.ThetaSummable`, `Formalism.H.ThetaPos`, `Formalism.H.ThetaShiftInversion`, and `Formalism.H.ThetaInversion`, as defined in the reference material.

## D1. `Formalism.H.norm_exp_two_pi_I_mul`

For every real number $r$,

$$
\left\|\exp(2\pi i r)\right\|=1,
$$

where the exponential is the complex exponential and $r$ is regarded as a complex number in the argument.

Proof: rewrite the exponent as $(2\pi r)i$, then apply the standard identity that the complex exponential of a purely imaginary real multiple of $i$ has norm $1$, namely `Complex.norm_exp_ofReal_mul_I`.

## D2. `Formalism.H.poissonDecay_of`

Assume the following five hypotheses, in order:

1. `Formalism.H.DualIsLattice V`;
2. `Formalism.H.LatticeSummableDecay V`;
3. `Formalism.H.Periodization V`;
4. `Formalism.H.UnfoldCoeff V`;
5. `Formalism.H.LatticeFourierSeries V`.

Then

$$
\text{Formalism.H.PoissonDecay V}
$$

holds.

Proof: fix a lattice $\Lambda\subseteq V$ with discrete topology and $\mathbb Z$-lattice structure, a continuous function $f:V\to\mathbb C$, a real $b$ with $n<b$, pointwise decay $f=O[\operatorname{cocompact} V](\|v\|^{-b})$, Fourier decay $\mathcal F f=O[\operatorname{cocompact} V](\|v\|^{-b})$, and $x\in V$. From `DualIsLattice` applied to $\Lambda$, obtain that the dual lattice $\Lambda^\ast$ is discrete and is a $\mathbb Z$-lattice.

First consider the phase-twisted function

$$
v\mapsto (\mathcal F f)(v)\exp(2\pi i\langle v,x\rangle).
$$

Using D1, the exponential factor has norm $1$, so this function has the same cocompact decay as $\mathcal F f$. Applying `LatticeSummableDecay` to the dual lattice gives summability of

$$
\mu\mapsto (\mathcal F f)(\mu)\exp(2\pi i\langle \mu,x\rangle)
$$

over $\mu\in\Lambda^\ast$. This is the summability part of `PoissonDecay`.

Next apply `Periodization` to $f$. It gives integrability of $f$, summability of $l\mapsto f(l+x)$ for every $x$, continuity of the periodization $G(y)=\sum'_{l\in\Lambda} f(l+y)$, and invariance of $G$ under translating the summation index by an element of $\Lambda$. Choose a $\mathbb Z$-basis of $\Lambda$, giving an additive fundamental domain $D$ for $\Lambda$. Applying `UnfoldCoeff` to this domain gives, for every $\mu\in\Lambda^\ast$,

$$
\int_D G(y)\exp(-2\pi i\langle \mu,y\rangle)\,dy
=(\mathcal F f)(\mu).
$$

Applying `LatticeSummableDecay` again, now to $f$ itself, gives summability of $\mu\mapsto(\mathcal F f)(\mu)$ over $\Lambda^\ast$. Hence the Fourier coefficients of $G$ are summable after substituting the previous integral identity.

Now apply `LatticeFourierSeries` to the continuous $\Lambda$-periodic function $G$, with the same fundamental domain $D$, and with the coefficient summability just obtained. This yields, for the given $x$,

$$
\operatorname{HasSum}
\left(
\mu\mapsto (\operatorname{covolume}\Lambda)^{-1}
(\mathcal F f)(\mu)\exp(2\pi i\langle \mu,x\rangle)
\right)
\left(\sum'_{l\in\Lambda} f(l+x)\right).
$$

Rearranging the constant $(\operatorname{covolume}\Lambda)^{-1}$ out of the sum gives

$$
(\operatorname{covolume}\Lambda)^{-1}
\sum'_{\mu\in\Lambda^\ast}
(\mathcal F f)(\mu)\exp(2\pi i\langle \mu,x\rangle)
=
\sum'_{l\in\Lambda} f(l+x).
$$

Finally, `Periodization` already supplied summability of $l\mapsto f(l+x)$, so its `HasSum` gives the required `HasSum` with the displayed sum.

## D3. `Formalism.H.poissonSchwartz_of`

Assume:

1. `Formalism.H.PoissonDecay V`;
2. `Formalism.H.SchwartzDecay V`.

Then

$$
\text{Formalism.H.PoissonSchwartz V}
$$

holds.

Proof: fix $\Lambda$, a Schwartz function $f\in\mathcal S(V,\mathbb C)$, and $x\in V$. Let $b=n+1$, so $n<b$. The Schwartz function $f$ is continuous. By `SchwartzDecay`, both $f$ and its Fourier transform $\mathcal F f$ are $O[\operatorname{cocompact} V](\|v\|^{-b})$. Apply `PoissonDecay` to $f$, this $b$, the two decay estimates, and $x$. The resulting summability and `HasSum` are exactly the two assertions of `PoissonSchwartz` for $f$ and $x$.

## D4. `Formalism.H.thetaSummable_of`

Assume:

1. `Formalism.H.Periodization V`;
2. `Formalism.H.GaussFourier V`.

Then

$$
\text{Formalism.H.ThetaSummable V}
$$

holds.

Proof: fix $\Lambda$, $t>0$, and $x\in V$. Let

$$
g_t(v)=\exp(-\pi t\|v\|^2)
$$

regarded as a complex-valued function. By `GaussFourier`, $g_t$ is continuous and, for every real $b$, satisfies

$$
g_t=O[\operatorname{cocompact} V](\|v\|^{-b}).
$$

Choose $b=n+1$. Apply `Periodization` to $g_t$, $b$, and the decay estimate. It yields, in particular, summability over $l\in\Lambda$ of

$$
l\mapsto g_t(l+x).
$$

Converting complex summability of the real-exponential series back to real summability gives

$$
\operatorname{Summable}\left(l\mapsto \exp(-\pi t\|l+x\|^2)\right).
$$

This is precisely the assertion of `ThetaSummable` for $\Lambda,t,x$.

## D5. `Formalism.H.thetaPos_of`

Assume:

$$
\text{Formalism.H.ThetaSummable V}.
$$

Then

$$
\text{Formalism.H.ThetaPos V}
$$

holds.

Proof: fix $\Lambda$, $t>0$, and apply `ThetaSummable` with $x=0$. This gives summability of

$$
l\mapsto \exp(-\pi t\|l\|^2).
$$

All terms are nonnegative. The term at $l=0$ is $1$. For a summable nonnegative series, the term at any index is at most the total sum, so

$$
1\le \sum'_{l\in\Lambda}\exp(-\pi t\|l\|^2).
$$

The right-hand side is `Formalism.H.theta Λ t`, hence $1\le \operatorname{theta}\Lambda t$, which is exactly `ThetaPos`.

## D6. `Formalism.H.thetaShiftInversion_of`

Assume:

1. `Formalism.H.PoissonDecay V`;
2. `Formalism.H.Periodization V`;
3. `Formalism.H.GaussFourier V`.

Then

$$
\text{Formalism.H.ThetaShiftInversion V}
$$

holds.

Proof: fix $\Lambda$, $t>0$, and $x\in V$. Let

$$
g_t(v)=\exp(-\pi t\|v\|^2)
$$

as a complex-valued function. From `GaussFourier` we get:

- $g_t$ is continuous;
- $g_t=O[\operatorname{cocompact} V](\|v\|^{-b})$ for every real $b$;
- for every $w\in V$,

$$
(\mathcal F g_t)(w)
=
\left(t^{-n/2}\right)\exp\left(-\frac{\pi\|w\|^2}{t}\right),
$$

with the scalar $t^{-n/2}$ regarded as a complex number.

Let

$$
c=t^{-n/2}\in\mathbb C.
$$

We need the Fourier transform of $g_t$ to have the decay required by `PoissonDecay`. Apply `GaussFourier` to the parameter $1/t>0$ and to the exponent $b=n+1$. This gives

$$
w\mapsto \exp\left(-\frac{\pi\|w\|^2}{t}\right)
=O[\operatorname{cocompact} V](\|w\|^{-(n+1)}).
$$

Multiplying by the constant $c$ gives

$$
\mathcal F g_t
=O[\operatorname{cocompact} V](\|w\|^{-(n+1)}).
$$

Since $n<n+1$, apply `PoissonDecay` to $g_t$ with $b=n+1$ and the point $x$. It gives:

- summability of

$$
\mu\mapsto (\mathcal F g_t)(\mu)\exp(2\pi i\langle \mu,x\rangle);
$$

- a `HasSum`

$$
\operatorname{HasSum}
\left(l\mapsto g_t(l+x)\right)
\left(
(\operatorname{covolume}\Lambda)^{-1}
\sum'_{\mu\in\Lambda^\ast}
(\mathcal F g_t)(\mu)\exp(2\pi i\langle \mu,x\rangle)
\right).
$$

Substitute the explicit formula for $\mathcal F g_t$. The summability becomes summability of

$$
\mu\mapsto
c\exp\left(-\frac{\pi\|\mu\|^2}{t}\right)
\exp(2\pi i\langle \mu,x\rangle).
$$

Since $c\neq0$ because $t>0$, multiplying by $c^{-1}$ yields summability of

$$
\mu\mapsto
\exp\left(-\frac{\pi\|\mu\|^2}{t}\right)
\exp(2\pi i\langle \mu,x\rangle).
$$

This is the summability assertion in `ThetaShiftInversion`.

For the identity, complexify the real series defining `thetaShift Λ t x`, using that the complexification of a real sum is the sum of the complexified terms. The `HasSum` above identifies this complexification with

$$
(\operatorname{covolume}\Lambda)^{-1}
\sum'_{\mu\in\Lambda^\ast}
c\exp\left(-\frac{\pi\|\mu\|^2}{t}\right)
\exp(2\pi i\langle \mu,x\rangle).
$$

Pulling the constant $c$ out of the sum and rearranging the factors gives

$$
(\operatorname{thetaShift}\Lambda t x:\mathbb C)
=
(\operatorname{covolume}\Lambda)^{-1}
\left(t^{-n/2}\right)
\sum'_{\mu\in\Lambda^\ast}
\left(\exp\left(-\frac{\pi\|\mu\|^2}{t}\right):\mathbb C\right)
\exp(2\pi i\langle \mu,x\rangle).
$$

This is exactly the identity required by `ThetaShiftInversion`.

## D7. `Formalism.H.thetaInversion_of`

Assume:

$$
\text{Formalism.H.ThetaShiftInversion V}.
$$

Then

$$
\text{Formalism.H.ThetaInversion V}
$$

holds.

Proof: fix $\Lambda$ and $t>0$. Apply `ThetaShiftInversion` with parameter $1/t>0$ and with $x=0$. Since adding $0$ does not change the lattice point,

$$
\operatorname{thetaShift}\Lambda (1/t) 0
=
\operatorname{theta}\Lambda (1/t).
$$

Also, for each dual lattice point $\mu$,

$$
\exp\left(-\frac{\pi\|\mu\|^2}{1/t}\right)\exp(0)
=
\exp(-\pi t\|\mu\|^2),
$$

and

$$
\left(\frac1t\right)^{-n/2}=t^{n/2}
$$

because $t>0$.

Thus the identity supplied by `ThetaShiftInversion` simplifies, after rewriting the complexified sum over $\Lambda^\ast$ as the complexification of `Formalism.H.theta (dual Λ) t`, to the complexification of

$$
\operatorname{theta}\Lambda(1/t)
=
(\operatorname{covolume}\Lambda)^{-1}
t^{n/2}
\operatorname{theta}(\Lambda^\ast)t.
$$

Both sides are real, so casting back from $\mathbb C$ to $\mathbb R$ gives the real equality

$$
\operatorname{theta}\Lambda(1/t)
=
(\operatorname{covolume}\Lambda)^{-1}
t^{n/2}
\operatorname{theta}(\Lambda^\ast)t.
$$

This is precisely `ThetaInversion` for $\Lambda$ and $t$.
