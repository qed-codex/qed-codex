---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/MinkCore.lean"
declarations: ["Formalism.FN.partialBoxVolumeTopLeOne", "Formalism.FN.gjZero", "Formalism.FN.minkCore_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0cfbc1cb106a0448e3821e9991d9cb2ee1b3a4f958b541ec28c18c987bd09bca", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.FN`. It opens `MeasureTheory`, `Module`, `Metric`, and `Set`, and uses the scoped notations from `Pointwise` and `ENNReal`.

All objects occurring in the declarations are concrete: $n$ is a natural number, points are elements of $\operatorname{Fin} n \to \mathbb{R}$, and sets are subsets of this function space. The type $\operatorname{Fin} n \to \mathbb{R}$ is a `Type`; no declaration in this module is universe-polymorphic. The measure `volume` is the Haar measure on $\operatorname{Fin} n \to \mathbb{R}$.

The module contains exactly the three theorems listed below. The reference material supplies the definitions of `GjTop`, `GjLevel`, `GjScale`, `MinkCore`, `Gj`, `boxJ`, and `latJ`; they are used below but are not redefined in this module.

---

## D1. `Formalism.FN.partialBoxVolumeTopLeOne`

This theorem has no explicit arguments. Its statement is exactly the proposition `GjTop`. Unfolded, this means: for every natural number $n$ and every set $A \subseteq \operatorname{Fin} n \to \mathbb{R}$,

$$
\operatorname{volume}\bigl(\operatorname{boxJ}(n,n)\cap (A+\operatorname{latJ}(n,n))\bigr)\le 1,
$$

or equivalently $Gj(n,n,A)\le 1$.

Proof: given $n$ and $A$, unfold $Gj$. The intersection with $\operatorname{boxJ}(n,n)$ is contained in $\operatorname{boxJ}(n,n)$, so by monotonicity of measure it has volume at most the volume of $\operatorname{boxJ}(n,n)$. The set $\operatorname{boxJ}(n,n)$ is contained in the product over $i:\operatorname{Fin} n$ of the half-open interval $[0,1)$, because every $i:\operatorname{Fin} n$ satisfies $(i:\mathbb{N})<n$. Hence the volume is at most the volume of that product box. The product volume is $1$, using `Real.volume_pi_Ico` and simplification. Thus $Gj(n,n,A)\le 1$.

---

## D2. `Formalism.FN.gjZero`

This theorem has explicit arguments $n:\mathbb{N}$ and $A:\operatorname{Set}(\operatorname{Fin} n\to\mathbb{R})$. Its conclusion is

$$
Gj(n,0,A)=\operatorname{volume} A.
$$

There are no additional hypotheses.

Proof: unfold $Gj$. First, $\operatorname{boxJ}(n,0)=\operatorname{univ}$, because the condition $(i:\mathbb{N})<0$ is never satisfied. Second, $\operatorname{latJ}(n,0)=\{0\}$: the condition in `latJ` says that for every $i:\operatorname{Fin} n$, if $0\le (i:\mathbb{N})$ then the coordinate is $0$, and $0\le(i:\mathbb{N})$ is always true; hence all coordinates vanish, and conversely the zero vector satisfies the condition. Therefore

$$
Gj(n,0,A)
=\operatorname{volume}\bigl(\operatorname{univ}\cap (A+\{0\})\bigr)
=\operatorname{volume} A,
$$

since $A+\{0\}=A$.

---

## D3. `Formalism.FN.minkCore_of`

This theorem has two explicit arguments, in order:

$$
h_3:\mathrm{GjLevel},\qquad h_4:\mathrm{GjScale}.
$$

Its conclusion is `MinkCore`. Thus it states: if `GjLevel` and `GjScale` hold, then `MinkCore` holds.

Unfolded, the conclusion says the following. For every $n:\mathbb{N}$, every set $C\subseteq \operatorname{Fin} n\to\mathbb{R}$, and every function $\lambda:\operatorname{Fin} n\to\mathbb{R}$, if

1. $C$ is open,
2. $C$ is convex over $\mathbb{R}$,
3. $C$ is symmetric about the origin: for every $x\in C$, $-x\in C$,
4. $C$ is bounded,
5. $\lambda_i>0$ for every $i:\operatorname{Fin} n$,
6. $\lambda$ is monotone with respect to the order on $\operatorname{Fin} n$,
7. for every $j:\operatorname{Fin} n$ and every $x,y\in \lambda_j\cdot C$, if every coordinate difference $x_i-y_i$ is an integer, then for every $i:\operatorname{Fin} n$ with $j\le i$, one has $x_i=y_i$,

then

$$
(\operatorname{volume} C)^{\mathrm{toReal}}\cdot \prod_{i:\operatorname{Fin} n}\lambda_i\le 1.
$$

Here $\operatorname{volume} C$ is an extended nonnegative real and $(\operatorname{volume} C)^{\mathrm{toReal}}$ is its real part; the product is the real product of the values $\lambda_i$.

Proof: assume $h_3$, $h_4$, and introduce $n,C,\lambda$ together with the assumptions above. Write $\lambda_k=\lambda(k)$ and $C_k=\lambda_k\cdot C$.

First, for every $k:\operatorname{Fin} n$, the set $C_k$ is open, because $C$ is open and $\lambda_k>0$. Apply $h_3$ (`GjLevel`) with level $j=k$ and set $C_k$. The separation hypothesis required by `GjLevel` is supplied by the separation hypothesis for `MinkCore` at the index $k$: the condition $k\le i$ on $\operatorname{Fin} n$ is equivalent to $(k:\mathbb{N})\le(i:\mathbb{N})$. This gives

$$
Gj(n,k,C_k)\le Gj(n,k+1,C_k).
$$

Next, for $0<n$, establish the base inequality at level $0$. Let $a=\lambda_0$. By D2 (`gjZero`),

$$
Gj(n,0,a\cdot C)=\operatorname{volume}(a\cdot C).
$$

By the Haar scaling formula for $a\cdot C$ in the $n$-dimensional space $\operatorname{Fin} n\to\mathbb{R}$, and since $a>0$, this volume is

$$
\operatorname{ofReal}(a^n)\operatorname{volume} C.
$$

Because $\lambda$ is monotone and $0$ is the least index of $\operatorname{Fin} n$, $a\le \lambda_i$ for every $i$, so

$$
\prod_{i:\operatorname{Fin} n}\min(\lambda_i,a)=a^n.
$$

Thus

$$
\operatorname{ofReal}\left(\prod_{i:\operatorname{Fin} n}\min(\lambda_i,\lambda_0)\right)\operatorname{volume} C
\le Gj(n,0,\lambda_0\cdot C).
$$

In fact the two sides are equal after these rewrites.

Then prove a step identity. Suppose $k+1<n$, and set $a=\lambda_k$, $b=\lambda_{k+1}$. Monotonicity gives $a\le b$, and $a>0$. For each $i:\operatorname{Fin} n$,

$$
\min(\lambda_i,b)=
\begin{cases}
\dfrac{b}{a}\min(\lambda_i,a), & k<i,\\[1ex]
1\cdot \min(\lambda_i,a), & \text{otherwise}.
\end{cases}
$$

Indeed, if $k<i$, then $k+1\le i$, so $b\le \lambda_i$, and both minima reduce to $b$ and $a$. If not, then $i\le k$, so $\lambda_i\le a\le b$, and both minima reduce to $\lambda_i$. Multiplying over all $i$ gives

$$
\prod_{i:\operatorname{Fin} n}\min(\lambda_i,\lambda_{k+1})
=
\left(\frac{\lambda_{k+1}}{\lambda_k}\right)^{n-(k+1)}
\prod_{i:\operatorname{Fin} n}\min(\lambda_i,\lambda_k).
$$

The exponent counts the indices $i:\operatorname{Fin} n$ with $k<i$, namely the $n-(k+1)$ indices $k+1,\dots,n-1$.

Now prove by induction on $k$ that for every $k<n$,

$$
\operatorname{ofReal}\left(\prod_{i:\operatorname{Fin} n}\min(\lambda_i,\lambda_k)\right)\operatorname{volume} C
\le Gj(n,k,\lambda_k\cdot C).
$$

The base case $k=0$ is the inequality above. For the step from $k$ to $k+1$, use the step identity to factor the product. The induction hypothesis gives the bound by $Gj(n,k,\lambda_k\cdot C)$. The earlier inequality from `GjLevel` gives

$$
Gj(n,k,\lambda_k\cdot C)\le Gj(n,k+1,\lambda_k\cdot C).
$$

Finally apply $h_4$ (`GjScale`) with level $j=k+1$, set $C$, and scalars $t=\lambda_k$, $t'=\lambda_{k+1}$. All hypotheses of `GjScale` are satisfied: $k+1\le n$, $C$ is open, convex, symmetric, bounded, $0<\lambda_k$, and $\lambda_k\le\lambda_{k+1}$ by monotonicity. This yields

$$
\operatorname{ofReal}\left(\left(\frac{\lambda_{k+1}}{\lambda_k}\right)^{n-(k+1)}\right)
Gj(n,k+1,\lambda_k\cdot C)
\le Gj(n,k+1,\lambda_{k+1}\cdot C).
$$

Combining these inequalities proves the induction step.

There are now two cases.

If $n=0$, the product over $\operatorname{Fin}0$ is $1$. D1 (`partialBoxVolumeTopLeOne`) applied with $n=0$ and set $C$ gives $Gj(0,0,C)\le 1$. By D2 (`gjZero`), $Gj(0,0,C)=\operatorname{volume} C$. Hence $\operatorname{volume} C\le 1$ in the extended nonnegative reals. Taking real parts gives $(\operatorname{volume} C)^{\mathrm{toReal}}\le 1$, which is the desired inequality because the empty product is $1$.

If $n>0$, let $n-1$ be the last index of $\operatorname{Fin} n$. The induction claim at $k=n-1$, followed by the `GjLevel` inequality from level $n-1$ to level $n$, gives

$$
\operatorname{ofReal}\left(\prod_{i:\operatorname{Fin} n}\min(\lambda_i,\lambda_{n-1})\right)\operatorname{volume} C
\le Gj(n,n,\lambda_{n-1}\cdot C).
$$

Since $n-1$ is the largest index and $\lambda$ is monotone, $\lambda_i\le\lambda_{n-1}$ for every $i$, so

$$
\prod_{i:\operatorname{Fin} n}\min(\lambda_i,\lambda_{n-1})
=
\prod_{i:\operatorname{Fin} n}\lambda_i.
$$

D1 (`partialBoxVolumeTopLeOne`) applied with $n$ and the set $\lambda_{n-1}\cdot C$ gives

$$
Gj(n,n,\lambda_{n-1}\cdot C)\le 1.
$$

Therefore

$$
\operatorname{ofReal}\left(\prod_{i:\operatorname{Fin} n}\lambda_i\right)\operatorname{volume} C\le 1.
$$

Since every $\lambda_i>0$, the product is nonnegative. Taking real parts, using that `toReal` commutes with multiplication and that a bound $a\le \operatorname{ofReal}1$ implies $a^{\mathrm{toReal}}\le 1$, yields

$$
(\operatorname{volume} C)^{\mathrm{toReal}}\cdot \prod_{i:\operatorname{Fin} n}\lambda_i\le 1.
$$

This is exactly the conclusion of `MinkCore`.
