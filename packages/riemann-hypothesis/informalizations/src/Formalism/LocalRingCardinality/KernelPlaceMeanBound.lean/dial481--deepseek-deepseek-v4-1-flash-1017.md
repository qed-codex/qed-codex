---
module: "src/Formalism/LocalRingCardinality/KernelPlaceMeanBound.lean"
declarations: ["Formalism.BasicNotions.DV.Lprime", "Formalism.BasicNotions.DV.kernelPlaceMeanBound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "62a015d8cfedb4776f2e76a2812182b90b07826c6b7ceacdb441b32aab13aa1a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 1, "verified": 2, "wrong": 2}
---

# Setting

The module is a `noncomputable section` in the namespace `Formalism.BasicNotions.DV`, with `open Formalism.BasicNotions`. There are no ambient variables or global hypotheses. All parameters in the declarations below are explicit. The main parameter type `Formalism.BasicNotions.D7` is a structure in `Type 1`; for a fixed `D : Formalism.BasicNotions.D7`, the type `Formalism.BasicNotions.SizeData₂ D` lies in `Type`, and `Formalism.BasicNotions.DivX D` lies in `Type 1`. The type `D.what₂.Tau` is finite, so sums over it are finite sums. Natural numbers are coerced to real numbers when they occur in real-valued arithmetic. All five declarations are definitions, not theorems or instances.

D1. `Formalism.BasicNotions.DV.logHook`

For an explicit natural number $n:\mathbb N$ and an explicit real sequence $a:\mathbb N\to\mathbb R$, define

$$
\operatorname{logHook}(n,a)
=
\sum_{i=0}^{n-1}\log\Gamma(a_i+n-i)
-
\sum_{i=0}^{n-1}\sum_{\substack{l\in\mathbb N\\ i<l<n}}
\log(a_i-a_l+l-i),
$$

where $\Gamma$ is `Real.Gamma` and $\log$ is `Real.log`. In the arguments of the logarithms, $i$, $l$, and $n$ are regarded as real numbers. There are no hypotheses and no side conditions. This is a definition; no proof is attached.

D2. `Formalism.BasicNotions.DV.Lprime`

For an explicit `D : Formalism.BasicNotions.D7` and an explicit `L : Formalism.BasicNotions.SizeData₂ D`, define

$$
\operatorname{Lprime}(D,L)
=
\log\!\Bigl(
L.sc.b \cdot D.host.rdE \cdot (D.host.g(0)\cdot D.host.g(1)) \cdot D.R.nV
\Bigr),
$$

where `L.sc.b` and `D.host.rdE` are real, `D.host.g(0)` and `D.host.g(1)` are natural numbers coerced to real numbers, and `D.R.nV` is a natural number coerced to a real number. There are no additional hypotheses. This is a definition; no proof is attached.

D3. `Formalism.BasicNotions.DV.L6lo`

For explicit `D : Formalism.BasicNotions.D7`, `L : Formalism.BasicNotions.SizeData₂ D`, `C : ℝ`, and `j : ℕ`, define

$$
\operatorname{L6lo}(D,L,C,j)
=
\sum_{\rho : D.what₂.Tau}
\operatorname{logHook}\bigl((D.R.sigW(j))_1,\; aPlus(D,j,\rho)\bigr)
-
C \cdot D.R.f \cdot (D.R.nV)^2 \cdot \operatorname{Lprime}(D,L).
$$

Here $(D.R.sigW(j))_1$ is the first component of `D.R.sigW j`, a natural number; `aPlus(D,j,\rho)` is the reference function `Formalism.BasicNotions.DV.aPlus` with arguments $D,j,\rho$, viewed as a sequence $\mathbb N\to\mathbb R$. The numbers `D.R.f` and `D.R.nV` are natural numbers coerced to real numbers. The sum is over all elements of the finite type `D.what₂.Tau`. There are no additional hypotheses. This is a definition; no proof is attached.

D4. `Formalism.BasicNotions.DV.kernelPlaceMeanBound`

For explicit `D : Formalism.BasicNotions.D7`, `L : Formalism.BasicNotions.SizeData₂ D`, `C : ℝ`, `u : D.what₂.Word`, and `j : ℕ`, define

$$
\begin{aligned}
&\operatorname{kernelPlaceMeanBound}(D,L,C,u,j)\\
&=
\sum_{\rho : D.what₂.Tau} \operatorname{kerPlace}(D,L,u,j,\rho)\\
&\quad+
C \cdot D.R.f \cdot (D.R.N(D.R.m))^2 \cdot L.La\\
&\quad+
C \cdot D.R.f \cdot (D.R.m)^3 \cdot (D.R.N(D.R.m))^2 \cdot L.sc.L.
\end{aligned}
$$

Here `kerPlace` is the reference function `Formalism.BasicNotions.DV.kerPlace`; `D.R.f`, `D.R.m`, and `D.R.N(D.R.m)` are natural numbers coerced to real numbers; `L.La` and `L.sc.L` are real numbers. The sum is over all elements of the finite type `D.what₂.Tau`. There are no additional hypotheses. This is a definition; no proof is attached.

D5. `Formalism.BasicNotions.DV.hExpl6`

For explicit `D : Formalism.BasicNotions.D7`, `L : Formalism.BasicNotions.SizeData₂ D`, `X : Formalism.BasicNotions.DivX D`, `C : ℝ`, and `u : D.what₂.Word`, define

$$
\begin{aligned}
&\operatorname{hExpl6}(D,L,X,C,u)\\
&=
\operatorname{SZbP}(D,L,C,u)
+
\sum_{j\in \operatorname{lifts}(D)}
\operatorname{kernelPlaceMeanBound}(D,L,C,u,j)\\
&\quad-
\sum_{j\in \operatorname{lifts}(D)}
\operatorname{L6lo}(D,L,C,j)
-
\operatorname{meanE}\!\left(D,\; e\mapsto \log(X.kapR(e))\right).
\end{aligned}
$$

Here `lifts(D)` is the finite set `Formalism.BasicNotions.SizeData₂.lifts D`, equal to the integer interval $1,\dots,D.R.m$. The term `SZbP(D,L,C,u)` is the reference function `Formalism.BasicNotions.DV.SZbP`. The last term is `meanE D` applied to the real-valued function on complex embeddings $e : D.what₂.LL \to \mathbb C$ sending $e$ to $\log(X.kapR(e))$, where `X.kapR` is the reference function from `Formalism.BasicNotions.DivX`. There are no additional hypotheses. This is a definition; no proof is attached.
