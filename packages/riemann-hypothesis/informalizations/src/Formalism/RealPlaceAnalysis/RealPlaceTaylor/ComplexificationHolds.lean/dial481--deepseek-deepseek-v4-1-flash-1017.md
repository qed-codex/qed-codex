---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/ComplexificationHolds.lean"
declarations: ["Formalism.REAL.f1auxiliary_hs_eq", "Formalism.REAL.continuous_hs_real_place_taylor", "Formalism.REAL.f1auxiliary_hs_one", "Formalism.REAL.ball_open_holds", "Formalism.REAL.f1auxiliary_closed", "Formalism.REAL.f1auxiliary_entry_le", "Formalism.REAL.hermitian_small_ball"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9eccbb4e081735b6956fcac5f18ba98830e914146cc37b106e680d0c06b1fbdd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 0, "verified": 7, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.REAL`, with `Matrix` opened, and is a `noncomputable` section. All listed declarations are theorems/lemmas; no new definitions, structures, or classes are introduced among them.

Throughout, $n:\mathbb N$, $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, and $M_n(\mathbb C)$ denotes the type of $n\times n$ complex matrices. For $g\in M_n(\mathbb C)$, write $g^H$ for the conjugate transpose and $I_n$ for the identity matrix. The symbols `Formalism.REAL.Jm`, `Formalism.REAL.inUJ`, `Formalism.REAL.inG`, `Formalism.REAL.inK`, `Formalism.REAL.inP`, `Formalism.REAL.Kset`, `Formalism.REAL.hs`, `Formalism.REAL.BallOpen`, and `Formalism.REAL.HSBall` have their meanings as given in the reference material. The matrix spaces carry their usual finite-dimensional topology.

All types involved below—natural numbers, Booleans, finite index types, real and complex numbers, matrices, sets, and function spaces—lie in `Type`, not in a higher universe.

---

## D1. `Formalism.REAL.f1auxiliary_hs_eq`

For every $n:\mathbb N$ and every $g\in M_n(\mathbb C)$,

$$
\operatorname{hs}(g)=\operatorname{Re}\operatorname{Tr}(g^H g).
$$

There are no additional hypotheses.

Proof: Expand $\operatorname{hs}(g)=\sum_i\sum_j\|g_{ij}\|^2$ and expand the trace as the sum of the diagonal entries of $g^H g$. The $i$-th diagonal entry is

$$
\sum_j \overline{g_{ji}}g_{ji}.
$$

Using the identity $\|z\|^2=\operatorname{Re}(\overline z z)$, swapping the two finite sums, and renaming indices gives the claimed equality. The proof uses the definitions of `hs`, trace, matrix multiplication, and conjugate transpose, together with library facts identifying the real part of $\overline z z$ with the squared complex norm.

---

## D2. `Formalism.REAL.continuous_hs_real_place_taylor`

For every $n:\mathbb N$, the function

$$
g\mapsto \operatorname{hs}(g)
$$

from $M_n(\mathbb C)$ to $\mathbb R$ is continuous.

Proof: Unfold $\operatorname{hs}$ as the finite double sum $\sum_i\sum_j\|g_{ij}\|^2$. Each coordinate map $g\mapsto g_{ij}$ is continuous, the norm on $\mathbb C$ is continuous, and squaring is continuous, so each summand $g\mapsto\|g_{ij}\|^2$ is continuous. A finite sum of continuous functions is continuous, so `hs` is continuous.

---

## D3. `Formalism.REAL.f1auxiliary_hs_one`

For every $n:\mathbb N$,

$$
\operatorname{hs}(I_n)=n,
$$

where the right-hand side is the natural number $n$ regarded as a real number.

Proof: Expand $\operatorname{hs}$. The entries of $I_n$ are $\delta_{ij}$. For a fixed row $i$, the sum

$$
\sum_j \|\delta_{ij}\|^2
$$

equals $1$, because only the term $j=i$ is nonzero and contributes $\|1\|^2=1$. Summing this equality over all $i$ gives $n$.

---

## D4. `Formalism.REAL.ball_open_holds`

The proposition `Formalism.REAL.BallOpen` holds. Equivalently, for every $n:\mathbb N$ and every real $R$ such that $(n:\mathbb R)<R$, there exists an open set $U\subseteq M_n(\mathbb C)$ such that

$$
I_n\in U
$$

and for every $g\in U$,

$$
\operatorname{hs}(g)<R.
$$

Proof: Fix $n$ and $R$ with $(n:\mathbb R)<R$. Take

$$
U=\{g\in M_n(\mathbb C):\operatorname{hs}(g)<R\}.
$$

By D2, `hs` is continuous, so $U$ is open as the preimage of the open interval $(-\infty,R)$. By D3, $\operatorname{hs}(I_n)=n<R$, hence $I_n\in U$. The defining inequality gives the required condition for all $g\in U$.

---

## D5. `Formalism.REAL.f1auxiliary_closed`

For every $n:\mathbb N$ and every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, the set

$$
\{g\in M_n(\mathbb C):\operatorname{inUJ}(\varepsilon,g)\}
$$

is closed. Since $\operatorname{inUJ}(\varepsilon,g)$ means

$$
g^H J_m(\varepsilon)g=J_m(\varepsilon),
$$

this is the closed condition that $g^H J_m(\varepsilon)g$ equals the fixed matrix $J_m(\varepsilon)$.

Proof: The map

$$
F(g)=g^H J_m(\varepsilon)g
$$

is continuous in $g$, because conjugate transpose, multiplication by the constant matrix $J_m(\varepsilon)$, and matrix multiplication are continuous. The set in question is $F^{-1}(\{J_m(\varepsilon)\})$. A singleton is closed, and the preimage of a closed set under a continuous map is closed. Equivalently, the proof uses closedness of equality between the continuous map $F$ and the constant map $g\mapsto J_m(\varepsilon)$.

---

## D6. `Formalism.REAL.f1auxiliary_entry_le`

For every $n:\mathbb N$, every $g\in M_n(\mathbb C)$, and every $i,j:\operatorname{Fin} n$,

$$
\|g_{ij}\|^2\le \operatorname{hs}(g).
$$

Proof: Expand

$$
\operatorname{hs}(g)=\sum_{i'}\sum_{j'}\|g_{i'j'}\|^2.
$$

All summands $\|g_{i'j'}\|^2$ are nonnegative. First, the single term $\|g_{ij}\|^2$ is at most the row sum

$$
\sum_{j'}\|g_{ij'}\|^2,
$$

because $j$ occurs in the finite sum and all other terms are nonnegative. Second, this row sum is at most the full double sum, because it is one of the nonnegative row sums indexed by $i'$. Combining the two inequalities gives the claim.

---

## D7. `Formalism.REAL.hermitian_small_ball`

The proposition `Formalism.REAL.HSBall` holds. Thus, for every $n:\mathbb N$ and every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$:

1. For every real $R$, the set

$$
\{g\in M_n(\mathbb C):\operatorname{inUJ}(\varepsilon,g)\ \text{and}\ \operatorname{hs}(g)\le R\}
$$

is compact.

2. For every $g\in M_n(\mathbb C)$ and every $k\in\operatorname{Kset}(\varepsilon)$,

$$
\operatorname{hs}(gk)=\operatorname{hs}(g)
\quad\text{and}\quad
\operatorname{hs}(kg)=\operatorname{hs}(g).
$$

Proof: Fix $n$ and $\varepsilon$.

For the compactness assertion, fix $R$. Consider the product, over all $n^2$ matrix entries, of the closed ball of radius $\sqrt R$ in $\mathbb C$. This is a finite product of compact closed balls, hence compact. Let

$$
S=\{g:\operatorname{inUJ}(\varepsilon,g)\ \text{and}\ \operatorname{hs}(g)\le R\}.
$$

The set $S$ is closed: it is the intersection of the closed set from D5 and the closed sublevel set $\{\operatorname{hs}\le R\}$, which is closed by continuity of `hs` from D2. It is contained in the above compact product: if $g\in S$, then D6 gives

$$
\|g_{ij}\|^2\le \operatorname{hs}(g)\le R
$$

for every entry, so each entry lies in the closed ball of radius $\sqrt R$. Therefore $S$ is a closed subset of a compact set, hence compact.

For the invariance assertion, let $k\in\operatorname{Kset}(\varepsilon)$. In particular, $k$ is unitary, so

$$
kk^H=I_n
\quad\text{and}\quad
k^Hk=I_n.
$$

First compute using D1:

$$
\operatorname{hs}(gk)
=\operatorname{Re}\operatorname{Tr}\bigl((gk)^H(gk)\bigr)
=\operatorname{Re}\operatorname{Tr}(k^H g^H g k).
$$

By cyclicity of trace,

$$
\operatorname{Tr}(k^H g^H g k)
=\operatorname{Tr}(g^H g\, k k^H)
=\operatorname{Tr}(g^H g),
$$

using $kk^H=I_n$. Hence $\operatorname{hs}(gk)=\operatorname{hs}(g)$.

Second, again by D1,

$$
\operatorname{hs}(kg)
=\operatorname{Re}\operatorname{Tr}\bigl((kg)^H(kg)\bigr)
=\operatorname{Re}\operatorname{Tr}(g^H k^H k g)
=\operatorname{Re}\operatorname{Tr}(g^H g)
=\operatorname{hs}(g),
$$

using $k^Hk=I_n$. Thus both invariance equalities hold. This argument uses only the unitary part of the membership $k\in\operatorname{Kset}(\varepsilon)$, not the additional commutation with $J_m(\varepsilon)$.
