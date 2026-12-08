---
module: "src/Formalism/ThetaLiftIndependence/ThetaOrbitSums/ChainScalar.lean"
declarations: ["Formalism.ThetaLiftIndependence.ChainScalarLemmas.adjoint_downChain_succ_apply", "Formalism.ThetaLiftIndependence.ChainScalarLemmas.mem"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e9bc0849913051c7e94e783101ef9dcc862686cd18044917a363d94cc34da14a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.ThetaLiftIndependence`, inside the subnamespace `ChainScalarLemmas`.

The ambient data are as follows. Let $\Bbbk$ be a type carrying an `RCLike` structure. Let $E$ be a family of types indexed by $\mathbb N$. For every $j:\mathbb N$, the type $E_j$ is assumed to be a normed additive commutative group, an inner product space over $\Bbbk$, and finite-dimensional over $\Bbbk$. These assumptions are all implicit instance parameters. The field $\Bbbk$ and all the types $E_j$ are required to lie in `Type` rather than in an arbitrary universe.

We write $\operatorname{ad}$ for `LinearMap.adjoint`. The imported map `Formalism.ThetaLiftIndependence.downChain` is used in both declarations. The module contains no local definitions, structures, classes, or instances, and no `noncomputable` annotation appears. Both declarations are theorems.

## D1. `Formalism.ThetaLiftIndependence.ChainScalarLemmas.adjoint_downChain_succ_apply`

Let $T_j : E_{j+1} \to_{\Bbbk} E_j$ be a $\Bbbk$-linear map for each $j:\mathbb N$. This family $T$ is an explicit parameter. Let $m:\mathbb N$ and $x:E_0$ also be explicit parameters.

The theorem states:

$$
\operatorname{ad}\bigl(\mathrm{downChain}(T,m+1)\bigr)(x)
=
\operatorname{ad}(T_m)\Bigl(\operatorname{ad}\bigl(\mathrm{downChain}(T,m)\bigr)(x)\Bigr).
$$

Here the adjoints are taken with respect to the inner-product structures on the corresponding $E_j$. There are no additional hypotheses beyond the ambient assumptions.

For the proof, one unfolds the definition of `downChain` at the successor index to identify $\mathrm{downChain}(T,m+1)$ with the composition

$$
\mathrm{downChain}(T,m)\circ T_m.
$$

Then one applies `LinearMap.adjoint_comp`, which identifies the adjoint of this composition with the reversed composition of adjoints:

$$
\operatorname{ad}\bigl(\mathrm{downChain}(T,m)\circ T_m\bigr)
=
\operatorname{ad}(T_m)\circ \operatorname{ad}\bigl(\mathrm{downChain}(T,m)\bigr).
$$

Evaluating at $x$ gives the displayed equality. After this rewrite, the two sides are definitionally equal.

## D2. `Formalism.ThetaLiftIndependence.ChainScalarLemmas.mem`

Let $T_j : E_{j+1} \to_{\Bbbk} E_j$ be as above. Let $S_j\subseteq E_j$ be a $\Bbbk$-submodule for every $j:\mathbb N$. The family $S$ is an explicit parameter. Assume, as an explicit hypothesis, that for every $j:\mathbb N$ and every $y\in S_j$,

$$
\operatorname{ad}(T_j)(y)\in S_{j+1}.
$$

The theorem concludes that for every $m:\mathbb N$ and every $x\in S_0$,

$$
\operatorname{ad}\bigl(\mathrm{downChain}(T,m)\bigr)(x)\in S_m.
$$

Thus the conclusion is quantified over $m$ and $x$; the explicit parameters are $T$, $S$, and the stated invariance hypothesis.

The proof is by induction on $m$. In the base case $m=0$, the map $\mathrm{downChain}(T,0)$ is the identity on $E_0$, and its adjoint is again the identity, using `LinearMap.adjoint_id`. Hence $x\in S_0$ immediately gives the required membership in $S_0$.

In the successor case, assume the claim for $m$. Let $x\in S_0$. By the previous theorem D1,

$$
\operatorname{ad}\bigl(\mathrm{downChain}(T,m+1)\bigr)(x)
=
\operatorname{ad}(T_m)\Bigl(\operatorname{ad}\bigl(\mathrm{downChain}(T,m)\bigr)(x)\Bigr).
$$

The induction hypothesis gives

$$
\operatorname{ad}\bigl(\mathrm{downChain}(T,m)\bigr)(x)\in S_m.
$$

Applying the explicit invariance hypothesis at index $m$ to this element yields

$$
\operatorname{ad}(T_m)\Bigl(\operatorname{ad}\bigl(\mathrm{downChain}(T,m)\bigr)(x)\Bigr)\in S_{m+1}.
$$

This proves the successor case.
