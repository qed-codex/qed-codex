---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/CardLeCardMulCardSupport.lean"
declarations: ["GlobalTheory.GLm.norm_unitsChar_apply", "GlobalTheory.GLm.sum_unitsChar_mul_inv"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7dc78d6a6ae806af4d4e79aa4d03de9c1d025bbcf8873c95f424ac9e02f855f1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 2, "wrong": 1}
---

# Setting

The module is contained in the namespace `GlobalTheory.GLm`. It opens `Polynomial`, `Formalism.MainNotions.ArithmeticCylinders`, `GlobalTheory.GLq`, and `GlobalTheory.GLm`, and it enables classical logic with `open scoped Classical`.

There are no ambient section variables. In each declaration, $C$ is a type in `Type` (i.e. Type 0, not a higher universe), equipped with a commutative group structure and a finite type structure. These structure assumptions are instance-implicit. The notation $\mathbb C^\times$ denotes the group of units of $\mathbb C$, and a group homomorphism $C\to \mathbb C^\times$ is coerced to a complex-valued function by taking the underlying complex number of the unit. The norm $\|\cdot\|$ is the usual complex norm, valued in $\mathbb R$. Cardinalities such as $|C|$ are natural numbers, and when they appear in complex or real formulas they are cast accordingly.

The module contains only theorems, no definitions, structures, classes, or instances.

## D1. `GlobalTheory.GLm.norm_unitsChar_apply`

Let $C$ be a finite commutative group, let $\theta : C \to \mathbb C^\times$ be a group homomorphism, and let $z\in C$. Then

$$
\left\|\theta(z)\right\|=1,
$$

where $\theta(z)$ is regarded as a complex number via the unit coercion.

The type parameter $C$, the commutative group structure, and the finite type structure are implicit; the homomorphism $\theta$ and the element $z$ are explicit.

Proof: The proof first shows that the complex number $\theta(z)$ satisfies

$$
(\theta(z))^{|C|}=1.
$$

This uses that $\theta$ is a homomorphism, that coercion from units respects powers, and that $z^{|C|}=1$ in the finite group $C$, via `pow_card_eq_one`; applying $\theta$ and coercing units gives the stated power identity. Since $|C|\ne 0$, the result `Complex.norm_eq_one_of_pow_eq_one` then gives $\|\theta(z)\|=1$.

## D2. `GlobalTheory.GLm.sum_unitsChar_mul_inv`

Let $C$ be a finite commutative group, and let $\theta,\eta : C\to \mathbb C^\times$ be two group homomorphisms. Then, as a complex sum over all $z\in C$,

$$
\sum_{z\in C} \theta(z)\,\eta(z^{-1})
=
\begin{cases}
|C|, & \theta=\eta,\\
0, & \theta\ne \eta,
\end{cases}
$$

where $|C|$ on the right is regarded as a complex number.

The type parameter $C$ and the group/finiteness assumptions are implicit; $\theta$ and $\eta$ are explicit.

Proof: The proof splits on whether $\theta=\eta$. If $\theta=\eta$, then for every $z$,

$$
\theta(z)\theta(z^{-1})=\theta(zz^{-1})=\theta(1)=1,
$$

using the homomorphism property and multiplication of units. Summing this constant value $1$ over all $z\in C$ gives $|C|$.

If $\theta\ne \eta$, consider the character $\chi=\theta\eta^{-1}$, equivalently the homomorphism whose value at $z$ is $\theta(z)\eta(z)^{-1}$. The proof shows that after coercion to complex numbers, $\chi$ is not the trivial character: otherwise $\theta(z)\eta(z)^{-1}=1$ for every $z$, hence $\theta(z)=\eta(z)$ for every $z$, contradicting $\theta\ne\eta$. Therefore the standard orthogonality result `sum_hom_units_eq_zero` applies to $\chi$, giving

$$
\sum_{z\in C}\chi(z)=0.
$$

For each $z$, the identity $\eta(z^{-1})=\eta(z)^{-1}$ identifies $\theta(z)\eta(z^{-1})$ with $\chi(z)$. Hence the original sum is the sum of $\chi(z)$, so it is $0$.

## D3. `GlobalTheory.GLm.card_le_card_mul_card_support`

The theorem has the following universal statement. For every finite commutative group $C$, every finite set $S$ of group homomorphisms $C\to \mathbb C^\times$, and every coefficient function

$$
c:(C\to \mathbb C^\times)\to \mathbb C,
$$

if there exists some $z\in C$ such that

$$
\sum_{\theta\in S} c(\theta)\,\theta(z)\ne 0,
$$

then

$$
|C|
\le
|S|\cdot
\left|\left\{z\in C : \sum_{\theta\in S} c(\theta)\,\theta(z)\ne 0\right\}\right|.
$$

Here the set on the right is the finite support of the function

$$
f(z)=\sum_{\theta\in S} c(\theta)\,\theta(z).
$$

The theorem’s quantifier over $C$ is explicit, the commutative group and finite type assumptions are instance-implicit, and $S$ and $c$ are explicit. The hypothesis is an implication premise: existence of a point where the displayed sum is nonzero.

Proof: The proof chooses $z_1\in C$ with $f(z_1)\ne 0$, where $f(z)=\sum_{\theta\in S}c(\theta)\theta(z)$. Let

$$
T=\{z\in C : f(z)\ne 0\}
$$

be the finite support. Since $C$ is finite, choose $z_0\in C$ maximizing $\|f(z)\|$. Because $f(z_1)\ne 0$, the maximum value $M=\|f(z_0)\|$ is positive.

For every $\eta\in S$, the proof first establishes the complex identity

$$
|C|\,c(\eta)=\sum_{z\in T} f(z)\,\eta(z^{-1}).
$$

Indeed, the sum over $T$ may be extended to all of $C$ because $f(z)=0$ outside $T$. Expanding $f(z)$ and exchanging the finite sums gives inner sums of the form

$$
\sum_{z\in C}\theta(z)\eta(z^{-1}),
$$

which by D2 equal $|C|$ when $\theta=\eta$ and $0$ otherwise. Since $\eta\in S$, only the term $\theta=\eta$ contributes, yielding the identity.

Taking norms and using the triangle inequality gives, for each $\eta\in S$,

$$
|C|\,\|c(\eta)\|
\le
\sum_{z\in T}\|f(z)\|\,\|\eta(z^{-1})\|
=
\sum_{z\in T}\|f(z)\|
\le
|T|\,M.
$$

Here D1 is used to get $\|\eta(z^{-1})\|=1$, and the maximality of $z_0$ gives $\|f(z)\|\le M$.

Also,

$$
M=\|f(z_0)\|
\le
\sum_{\eta\in S}\|c(\eta)\|,
$$

again using D1 to remove the factor $\|\eta(z_0)\|=1$.

Combining these estimates,

$$
|C|\,M
\le
|C|\sum_{\eta\in S}\|c(\eta)\|
=
\sum_{\eta\in S}|C|\,\|c(\eta)\|
\le
|S|\,|T|\,M.
$$

Since $M>0$, cancellation of $M$ gives the real inequality

$$
|C|\le |S|\,|T|.
$$

Finally, converting the real inequality back to natural numbers gives the stated inequality for the cardinalities.
