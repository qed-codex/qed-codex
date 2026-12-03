---
module: "src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/TwConj.lean"
declarations: ["GlobalTheory.Tw.Phi", "GlobalTheory.Tw.theta", "GlobalTheory.Tw.nrm", "GlobalTheory.Tw.twConj", "GlobalTheory.Tw.Reg", "GlobalTheory.Tw.cent", "GlobalTheory.Tw.adj"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "70154ac30ef246685000d3949bb8df64281a826939f5137f688eb476a2b046eb", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 0, "verified": 7, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `GlobalTheory.Tw`. All seven declarations are definitions; there are no theorem or instance declarations.

The ambient variables are:

- a natural number `n`;
- a type `R` lying in the lowest universe, not a universe-polymorphic type;
- a commutative-ring structure on `R`;
- a star-ring structure on `R`.

For D2–D7, `n`, `R`, the commutative-ring instance, and the star-ring instance are implicit parameters. For D1, `n` and `R` are explicit parameters, and only the commutative-ring structure is assumed; D1 does not use the star-ring structure.

Throughout, let $M_n(R)$ denote the type of square matrices over $R$ with rows and columns indexed by $\operatorname{Fin} n$. Matrix multiplication, inverse, transpose, and conjugate transpose are the usual matrix operations. Conjugate transpose is taken with respect to the star operation on $R$. Inverse is the total matrix inverse operation available for square matrices; the definitions below impose no separate hypothesis that the matrices being inverted are units.

---

## D1. `GlobalTheory.Tw.Phi`

This defines an $n \times n$ matrix over $R$.

Parameters, in order:

- explicit $n : \mathbb{N}$;
- explicit $R$, a type in the lowest universe;
- implicit assumption that $R$ is a commutative ring.

No star-ring assumption is used.

The value is the matrix $\Phi_n \in M_n(R)$ whose entry in row $i$ and column $j$, for $i,j \in \operatorname{Fin} n$, is

$$
(\Phi_n)_{i,j}
=
\begin{cases}
(-1)^{i} & \text{if } i+j+1 = n,\\
0 & \text{otherwise},
\end{cases}
$$

where on the right-hand side $i$ and $j$ are regarded as natural numbers via their underlying values in $\operatorname{Fin} n$, and $(-1)^i$ is computed in $R$.

---

## D2. `GlobalTheory.Tw.theta`

This defines a unary operation on square matrices.

Parameters, in order:

- implicit $n : \mathbb{N}$;
- implicit $R$, with the implicit commutative-ring and star-ring structures;
- explicit $g \in M_n(R)$.

The result is

$$
\theta(g) = \Phi_n \, (g^{-1})^{\mathsf H} \, \Phi_n^{\mathsf T},
$$

where $\Phi_n$ is `GlobalTheory.Tw.Phi n R`, the superscript $\mathsf H$ denotes conjugate transpose, and the superscript $\mathsf T$ denotes transpose. The output lies in $M_n(R)$. There is no hypothesis that $g$ is a unit.

---

## D3. `GlobalTheory.Tw.nrm`

This defines a unary operation on square matrices.

Parameters, in order:

- implicit $n : \mathbb{N}$;
- implicit $R$, with the implicit commutative-ring and star-ring structures;
- explicit $\delta \in M_n(R)$.

The result is

$$
\operatorname{nrm}(\delta) = \delta \cdot \theta(\delta),
$$

where $\theta$ is `GlobalTheory.Tw.theta`. The output lies in $M_n(R)$.

---

## D4. `GlobalTheory.Tw.twConj`

This defines a binary operation on square matrices.

Parameters, in order:

- implicit $n : \mathbb{N}$;
- implicit $R$, with the implicit commutative-ring and star-ring structures;
- explicit $x \in M_n(R)$;
- explicit $\delta \in M_n(R)$.

The result is

$$
\operatorname{twConj}(x,\delta)
=
x^{-1} \cdot \delta \cdot \theta(x),
$$

where $\theta$ is `GlobalTheory.Tw.theta`. The output lies in $M_n(R)$. There is no hypothesis that $x$ is a unit.

---

## D5. `GlobalTheory.Tw.Reg`

This defines a predicate on square matrices.

Parameters, in order:

- implicit $n : \mathbb{N}$;
- implicit $R$, with the implicit commutative-ring and star-ring structures;
- explicit $\delta \in M_n(R)$.

The proposition $\operatorname{Reg}(\delta)$ is

$$
\operatorname{IsUnit}(\delta)
\;\land\;
\operatorname{charpoly}\bigl(\operatorname{nrm}(\delta)\bigr)
\text{ is separable}.
$$

Here $\operatorname{IsUnit}(\delta)$ means that $\delta$ is a unit in the matrix ring $M_n(R)$. The characteristic polynomial is taken of $\operatorname{nrm}(\delta)$, not of $\delta$. The second conjunct asserts that this characteristic polynomial is separable.

---

## D6. `GlobalTheory.Tw.cent`

This defines a set of square matrices associated to a square matrix $\delta$.

Parameters, in order:

- implicit $n : \mathbb{N}$;
- implicit $R$, with the implicit commutative-ring and star-ring structures;
- explicit $\delta \in M_n(R)$.

The result is the set

$$
\operatorname{cent}(\delta)
=
\left\{
g \in M_n(R)
\;\middle|\;
\operatorname{IsUnit}(g)
\ \land\
g \cdot \delta = \delta \cdot \theta(g)
\right\},
$$

where $\theta$ is `GlobalTheory.Tw.theta`. Its type is the power set of $M_n(R)$. No condition is imposed on $\delta$ itself.

---

## D7. `GlobalTheory.Tw.adj`

This defines a binary operation on square matrices.

Parameters, in order:

- implicit $n : \mathbb{N}$;
- implicit $R$, with the implicit commutative-ring and star-ring structures;
- explicit $\delta \in M_n(R)$;
- explicit $g \in M_n(R)$.

The result is

$$
\operatorname{adj}(\delta,g)
=
\delta \cdot \Phi_n \cdot g^{\mathsf H}
\cdot \Phi_n^{\mathsf T} \cdot \delta^{-1},
$$

where $\Phi_n$ is `GlobalTheory.Tw.Phi n R`, the superscript $\mathsf H$ denotes conjugate transpose, the superscript $\mathsf T$ denotes transpose, and $\delta^{-1}$ is the matrix inverse of $\delta$. The output lies in $M_n(R)$. There is no hypothesis that $\delta$ is a unit.
