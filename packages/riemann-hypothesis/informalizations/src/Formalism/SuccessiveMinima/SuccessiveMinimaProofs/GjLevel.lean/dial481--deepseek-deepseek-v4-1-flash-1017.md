---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/GjLevel.lean"
declarations: ["Formalism.FN.measurableSet_boxJ", "Formalism.FN.partialBoxVolumeMonotoneStep"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5e27ec432638412e7d0b7b31826ed370abe28f0c6e53681450e2184785822478", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module works in the namespace `Formalism.FN`, inside a noncomputable section. It opens `MeasureTheory` and `Set`, and uses the scoped namespaces `Pointwise` and `ENNReal`. There are no ambient section variables or hypotheses.

The declarations concern natural numbers `n, j`, real numbers, and the coordinate space `Fin n → ℝ`. This coordinate space and its power set lie in `Type`, not in a universe variable. Measurability is taken with respect to the canonical measurable-space structure on `Fin n → ℝ`, and `volume` denotes Lebesgue measure.

The module refers to the previously defined objects `Formalism.FN.boxJ`, `Formalism.FN.latJ`, `Formalism.FN.Gj`, and `Formalism.FN.GjLevel` from the reference material.

## D1. `Formalism.FN.measurableSet_boxJ`

For every pair of natural numbers `n j : ℕ`, the theorem asserts that the set `boxJ n j` is measurable as a subset of `Fin n → ℝ`:

$$
\text{MeasurableSet}(\texttt{boxJ } n\ j).
$$

The proof rewrites `boxJ n j` as the intersection

$$
\bigcap_{i:\mathrm{Fin}\,n}\ \bigcap_{\substack{(i:\mathbb N)<j}}
\bigl(\{u \mid 0 \le u_i\}\cap \{u \mid u_i<1\}\bigr).
$$

This is obtained directly from the defining condition of `boxJ` by extensionality.

Then, for each coordinate `i`, the coordinate projection $u\mapsto u_i$ is measurable. The sets $\{u\mid 0\le u_i\}$ and $\{u\mid u_i<1\}$ are measurable because they are preimages of half-lines under this measurable projection, using the measurability of comparison with constants. Their intersection is measurable. Finally, the intersection over the finite indexing types $\mathrm{Fin}\,n$ and the subtype of indices below `j` is measurable. Hence `boxJ n j` is measurable.

## D2. `Formalism.FN.partialBoxVolumeMonotoneStep`

The declaration has no explicit arguments. Its type is the proposition `Formalism.FN.GjLevel`. Spelled out, it asserts the following.

For all natural numbers `n` and `j`, and for every set

$$
A \subseteq \mathrm{Fin}\,n \to \mathbb R,
$$

if

1. $j<n$;
2. $A$ is open;
3. for every $x,y\in A$, if for every coordinate $i$ there exists an integer $m_i$ with
   

$$
x_i-y_i=m_i,
$$

   then for every coordinate $i$ with $j\le i$ one has $x_i=y_i$,

then

$$
\texttt{Gj } n\ j\ A \le \texttt{Gj } n\ (j+1)\ A
$$

in $\mathbb R_{\ge 0}^{\infty}$.

The proof proceeds by introducing the unique index $j_j:\mathrm{Fin}\,n$ whose underlying natural number is $j$, which exists because $j<n$. Let $e_j$ be the unit coordinate vector in direction $j_j$. Define

$$
S=\texttt{boxJ } n\ j \cap (A+\texttt{latJ } n\ j),
$$

and for each integer $m\in\mathbb Z$,

$$
P_m=\{x\in S \mid \lfloor x_{j_j}\rfloor=m\},
$$

$$
Q_m=\{y \mid y+m e_j\in P_m\}.
$$

The proof then establishes the following facts.

First, $S$ is measurable. This uses the theorem `measurableSet_boxJ` for the first factor and the fact that $A+\texttt{latJ } n\ j$ is open, hence measurable, because $A$ is open. Each $P_m$ is measurable since the floor of the $j_j$-coordinate is a measurable function. Each $Q_m$ is measurable as a translate-preimage of $P_m$. Translation invariance of Lebesgue measure gives

$$
\operatorname{volume}(Q_m)=\operatorname{volume}(P_m)
$$

for every integer $m$.

Second, for every integer $m$,

$$
Q_m \subseteq \texttt{boxJ } n\ (j+1)\cap
(A+\texttt{latJ } n\ (j+1)).
$$

Indeed, if $y\in Q_m$, then $y+m e_j\in S$. From the box condition for $y+m e_j$ and from

$$
\left\lfloor (y+m e_j)_{j_j}\right\rfloor=m
$$

one obtains $\lfloor y_{j_j}\rfloor=0$, hence $0\le y_{j_j}<1$. For the other coordinates $i$ with $i<j+1$, if $i\ne j_j$, then $i<j$, so the corresponding coordinate of $y$ equals that of $y+m e_j$ and satisfies $0\le y_i<1$. Thus $y$ lies in `boxJ n (j+1)`.

For the lattice part, write $y+m e_j=a+k$ with $a\in A$ and $k\in\texttt{latJ } n\ j$. Then

$$
y=a+(k-m e_j).
$$

The vector $k-m e_j$ has integer coordinates and vanishes for all coordinates $i\ge j+1$, because for such $i$ one has $i\ne j_j$ and $i\ge j$. Hence $k-m e_j\in\texttt{latJ } n\ (j+1)$, so $y\in A+\texttt{latJ } n\ (j+1)$.

Third, the sets $Q_m$ are pairwise disjoint. If $m\ne m'$ and $y\in Q_m\cap Q_{m'}$, write

$$
y+m e_j=a+k,\qquad y+m' e_j=a'+k'
$$

with $a,a'\in A$ and $k,k'\in\texttt{latJ } n\ j$. For each coordinate $i$, the difference $a_i-a'_i$ is an integer, since it is a difference of integer coordinates, with an additional integer contribution $m-m'$ only in the $j_j$-coordinate. Therefore the hypothesis on $A$ gives $a_i=a'_i$ for every coordinate $i\ge j$, in particular at $j_j$. At that coordinate, $k_{j_j}=k'_{j_j}=0$ because $j\le j_j$, so the two displayed equations imply $m=m'$, contradicting $m\ne m'$.

Fourth, the sets $P_m$ cover $S$, since every $x\in S$ belongs to $P_{\lfloor x_{j_j}\rfloor}$. Therefore

$$
\operatorname{volume}(S)
\le \operatorname{volume}\left(\bigcup_{m\in\mathbb Z}P_m\right)
\le \sum_{m\in\mathbb Z}\operatorname{volume}(P_m),
$$

using monotonicity of measure and countable subadditivity. By translation invariance,

$$
\sum_{m\in\mathbb Z}\operatorname{volume}(P_m)
=
\sum_{m\in\mathbb Z}\operatorname{volume}(Q_m).
$$

Since the $Q_m$ are pairwise disjoint and measurable, the latter sum equals

$$
\operatorname{volume}\left(\bigcup_{m\in\mathbb Z}Q_m\right).
$$

Using the inclusion $Q_m\subseteq \texttt{boxJ } n\ (j+1)\cap(A+\texttt{latJ } n\ (j+1))$, monotonicity gives

$$
\operatorname{volume}\left(\bigcup_{m\in\mathbb Z}Q_m\right)
\le
\operatorname{volume}\bigl(\texttt{boxJ } n\ (j+1)\cap
(A+\texttt{latJ } n\ (j+1))\bigr).
$$

Finally, by definition of `Gj`,

$$
\texttt{Gj } n\ j\ A=\operatorname{volume}(S),
$$

and

$$
\operatorname{volume}\bigl(\texttt{boxJ } n\ (j+1)\cap
(A+\texttt{latJ } n\ (j+1))\bigr)
=
\texttt{Gj } n\ (j+1)\ A.
$$

Combining the chain of inequalities yields

$$
\texttt{Gj } n\ j\ A \le \texttt{Gj } n\ (j+1)\ A.
$$

Thus `partialBoxVolumeMonotoneStep` proves `GjLevel`.
