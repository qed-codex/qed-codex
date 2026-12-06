---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LBidetLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.mem_dualWeyl_iff", "Formalism.GradedWeylDivisibility.dualWeyl_mul", "Formalism.GradedWeylDivisibility.one_mem_dualWeyl", "Formalism.GradedWeylDivisibility.dualWeyl_pow", "Formalism.GradedWeylDivisibility.dualWeyl_of_eq"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3cce238e5a5a90c90da77a21b8d54dac4ff76a273518dc7cc50292a4661b8cc7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 5, "wrong": 1}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.GradedWeylDivisibility`, with `MvPolynomial` opened. All listed declarations are theorems in that namespace.

Throughout, $R$ is an arbitrary type in any universe (`Type*`) equipped with a commutative-ring structure, and $r,n$ are natural numbers. Polynomials are taken in the multivariate polynomial ring over $R$ with variables indexed by $\mathrm{Fin}\,r \times \mathrm{Fin}\,n$. Weight vectors are functions $\mathrm{Fin}\,n \to \mathbb N$; addition, natural scalar multiplication, finite sums, and $0$ for such weight vectors are pointwise. The symbol `some` denotes the usual inclusion

$$
\mathrm{Fin}\,r \times \mathrm{Fin}\,n \to \mathrm{Option}(\mathrm{Fin}\,r \times \mathrm{Fin}\,n).
$$

The reference declarations `colW`, `colAddGen`, and `dualWeyl` are used as defined in the reference material; their definitions are not restated here.

## D1. `Formalism.GradedWeylDivisibility.mem_dualWeyl_iff`

Let $R$ be a commutative ring, let $r,n$ be natural numbers, let $\nu : \mathrm{Fin}\,n \to \mathbb N$, and let

$$
f \in \mathrm{MvPolynomial}(\mathrm{Fin}\,r \times \mathrm{Fin}\,n,R).
$$

All parameters $R,r,n,\nu,f$ are implicit. Then

$$
f \in \mathrm{dualWeyl}(R,r,n,\nu)
$$

if and only if the following two conditions both hold:

1. $f$ is weighted homogeneous for the weight function `colW r n` with weight $\nu$, i.e.
   

$$
\mathrm{IsWeightedHomogeneous}(\mathrm{colW}\,r\,n,f,\nu).
$$

2. For every $l,j : \mathrm{Fin}\,n$ with $l<j$,
   

$$
\mathrm{colAddGen}(R,l,j)(f) = \mathrm{rename}(\mathrm{some})(f),
$$

   where both sides lie in the polynomial ring with variables indexed by $\mathrm{Option}(\mathrm{Fin}\,r \times \mathrm{Fin}\,n)$.

The proof unfolds the definition of `dualWeyl` and simplifies membership in the intersection defining it. It uses the characterization of membership in `weightedHomogeneousSubmodule`, membership in an indexed infimum, membership in a linear-map kernel, and the fact that a subtraction is zero exactly when the two maps agree. This converts the defining intersection/kernel conditions into exactly the displayed pair of conditions.

## D2. `Formalism.GradedWeylDivisibility.dualWeyl_mul`

Let $R$ be a commutative ring, let $r,n$ be natural numbers, let $\nu,\mu : \mathrm{Fin}\,n \to \mathbb N$, and let

$$
f,g \in \mathrm{MvPolynomial}(\mathrm{Fin}\,r \times \mathrm{Fin}\,n,R).
$$

Assume

$$
f \in \mathrm{dualWeyl}(R,r,n,\nu)
$$

and

$$
g \in \mathrm{dualWeyl}(R,r,n,\mu).
$$

Then

$$
fg \in \mathrm{dualWeyl}(R,r,n,\nu+\mu),
$$

where $\nu+\mu$ is pointwise addition of weight vectors.

The parameters $R,r,n,\nu,\mu,f,g$ are implicit; the hypotheses $hf$ and $hg$ are explicit. The proof applies D1 to both hypotheses. The weighted-homogeneity part is closed under multiplication, with weights adding. For the second condition, fix $l<j$. Both `colAddGen R l j` and `rename some` are algebra homomorphisms and hence multiplicative. Using the two equalities supplied by D1 for $f$ and $g$, one obtains

$$
\mathrm{colAddGen}(R,l,j)(fg)
= \mathrm{colAddGen}(R,l,j)(f)\mathrm{colAddGen}(R,l,j)(g)
= \mathrm{rename}(\mathrm{some})(f)\mathrm{rename}(\mathrm{some})(g)
= \mathrm{rename}(\mathrm{some})(fg).
$$

## D3. `Formalism.GradedWeylDivisibility.one_mem_dualWeyl`

Let $R$ be a commutative ring and let $r,n$ be natural numbers. All parameters are implicit. Then the constant polynomial $1$ in

$$
\mathrm{MvPolynomial}(\mathrm{Fin}\,r \times \mathrm{Fin}\,n,R)
$$

belongs to

$$
\mathrm{dualWeyl}(R,r,n,0),
$$

where $0$ is the zero weight vector $\mathrm{Fin}\,n \to \mathbb N$.

The proof applies D1. The polynomial $1$ is weighted homogeneous of weight $0$, using `isWeightedHomogeneous_one`. For every $l<j$, both `colAddGen R l j` and `rename some` send $1$ to $1$, so the required equality holds.

## D4. `Formalism.GradedWeylDivisibility.dualWeyl_pow`

Let $R$ be a commutative ring, let $r,n$ be natural numbers, let $\nu : \mathrm{Fin}\,n \to \mathbb N$, and let

$$
f \in \mathrm{MvPolynomial}(\mathrm{Fin}\,r \times \mathrm{Fin}\,n,R).
$$

Assume

$$
f \in \mathrm{dualWeyl}(R,r,n,\nu),
$$

and let $k$ be a natural number. Then

$$
f^k \in \mathrm{dualWeyl}(R,r,n,k\cdot \nu),
$$

where $k\cdot \nu$ is pointwise natural scalar multiplication of the weight vector $\nu$. The hypothesis $hf$ and the natural number $k$ are explicit; the other parameters are implicit.

The proof is by induction on $k$. For $k=0$, $f^0=1$ and $0\cdot \nu=0$, so D3 applies. For the successor step, write $f^{k+1}=f^k f$ and rewrite $(k+1)\cdot \nu$ as $k\cdot \nu+\nu$. The induction hypothesis gives $f^k\in \mathrm{dualWeyl}(R,r,n,k\cdot\nu)$, and the original hypothesis gives $f\in \mathrm{dualWeyl}(R,r,n,\nu)$; D2 then gives the product statement.

## D5. `Formalism.GradedWeylDivisibility.dualWeyl_prod`

Let $R$ be a commutative ring, let $r,n$ be natural numbers, and let $\iota$ be an arbitrary type in any universe. Let $s$ be a finite set of elements of $\iota$, let

$$
\nu : \iota \to (\mathrm{Fin}\,n \to \mathbb N)
$$

assign a weight vector to each index, and let

$$
f : \iota \to \mathrm{MvPolynomial}(\mathrm{Fin}\,r \times \mathrm{Fin}\,n,R).
$$

Assume that for every $i \in s$,

$$
f_i \in \mathrm{dualWeyl}(R,r,n,\nu_i).
$$

Then

$$
\prod_{i\in s} f_i
\in
\mathrm{dualWeyl}\left(R,r,n,\sum_{i\in s}\nu_i\right),
$$

where the sum of weight vectors is taken pointwise over the finite set $s$. Here $s,\nu,f$, and the hypothesis are explicit; $R,r,n,\iota$ are implicit.

The proof uses classical logic and proceeds by induction on the finite set $s$. For the empty set, the product is $1$ and the sum is the zero weight vector, so D3 applies. For the insertion step, suppose $a\notin s$. The product over $a\cup s$ is $f_a\cdot \prod_{i\in s} f_i$, and the sum of weights is $\nu_a+\sum_{i\in s}\nu_i$. The hypothesis at $a$ gives $f_a\in \mathrm{dualWeyl}(R,r,n,\nu_a)$, while the induction hypothesis, applied to the remaining elements using the original hypothesis, gives the product over $s$ in the summed weight. D2 combines these two memberships.

## D6. `Formalism.GradedWeylDivisibility.dualWeyl_of_eq`

Let $R$ be a commutative ring, let $r,n$ be natural numbers, let $\nu,\mu : \mathrm{Fin}\,n \to \mathbb N$, and let

$$
f \in \mathrm{MvPolynomial}(\mathrm{Fin}\,r \times \mathrm{Fin}\,n,R).
$$

Assume

$$
f \in \mathrm{dualWeyl}(R,r,n,\nu)
$$

and

$$
\nu=\mu.
$$

Then

$$
f \in \mathrm{dualWeyl}(R,r,n,\mu).
$$

The membership hypothesis $hf$ and the equality hypothesis $h$ are explicit; the remaining parameters are implicit.

The proof is immediate substitution: the equality $\nu=\mu$ is used to rewrite the weight in the given membership statement, transporting the hypothesis from weight $\nu$ to weight $\mu$. No earlier result from this module is used.
