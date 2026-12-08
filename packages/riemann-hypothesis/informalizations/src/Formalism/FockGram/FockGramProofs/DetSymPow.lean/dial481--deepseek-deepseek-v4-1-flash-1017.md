---
module: "src/Formalism/FockGram/FockGramProofs/DetSymPow.lean"
declarations: ["Formalism.E.spLin", "Formalism.E.spRow", "Formalism.E.spHom"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a67982243b005240a766be69cdc326995317071a4956da4c14d062d42884f752", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 1, "verified": 3, "wrong": 0}
---

# Setting

This module lies in the namespace `Formalism.E` and is a noncomputable section; hence all four listed definitions are noncomputable. It opens the `Finset`, `Matrix`, and `MvPolynomial` namespaces. In the polynomial ring $\operatorname{MvPolynomial}(\sigma,R)$, $C(a)$ denotes the constant polynomial associated to $a\in R$, and $X_j$ denotes the variable indexed by $j\in \sigma$. Finite sums are used over finite index types, and multiset products are used with multiplicity.

For D1–D3, the ambient parameters are implicit: arbitrary universe types $R$ and $\sigma$, with typeclass assumptions

$$
[\mathrm{CommRing}\ R],\quad [\mathrm{Fintype}\ \sigma],\quad [\mathrm{DecidableEq}\ \sigma].
$$

Here $\operatorname{Matrix}(\sigma,\sigma,R)$ is the type of $\sigma\times\sigma$ matrices over $R$. The matrix arguments and index/multiset arguments in D1–D3 are explicit. The module also contains a section introducing a field $K$ with characteristic zero and a finite decidable type $\sigma$, but that section contains no declarations and does not affect the listed ones.

D4 has no assumptions on $\sigma$: the parameter $\sigma$ is explicit and is an arbitrary universe type, not restricted to `Type` (i.e. not restricted to universe $0$). The coefficient ring is the usual integer ring $\mathbb Z$.

## D1. `Formalism.E.spLin`

Let $R$ be a commutative ring, let $\sigma$ be a finite type with decidable equality, let $A : \operatorname{Matrix}(\sigma,\sigma,R)$ be an explicit matrix, and let $i:\sigma$ be an explicit index. Then `spLin A i` is the polynomial in $\operatorname{MvPolynomial}(\sigma,R)$ defined by

$$
\sum_{j\in \sigma} C(A_{ij})\, X_j .
$$

Thus it is the linear form associated to row $i$ of $A$, with coefficient $A_{ij}$ on the variable $X_j$. The parameters $R,\sigma$ and the assumptions on them are implicit; $A$ and $i$ are explicit. No proof is involved.

## D2. `Formalism.E.spRow`

In the same implicit context $R,\sigma$, let $A : \operatorname{Matrix}(\sigma,\sigma,R)$ be an explicit matrix and let $s : \operatorname{Multiset}(\sigma)$ be an explicit multiset of indices. Then `spRow A s` is the polynomial in $\operatorname{MvPolynomial}(\sigma,R)$ obtained by replacing every occurrence of $i$ in the multiset $s$ by `spLin A i` and taking the product:

$$
\prod_{i\in s} \operatorname{spLin}(A,i),
$$

where the product respects multiplicities in $s$. Equivalently, if $s$ is the multiset $[i_1,\dots,i_k]$, then

$$
\operatorname{spRow}(A,s)
=
\prod_{r=1}^k \left(\sum_{j\in \sigma} C(A_{i_r j})\, X_j\right).
$$

For the empty multiset the product is $1$. The definition uses D1. The parameters $R,\sigma$ and their assumptions are implicit; $A$ and $s$ are explicit. No proof is involved.

## D3. `Formalism.E.spHom`

In the same implicit context $R,\sigma$, let $A : \operatorname{Matrix}(\sigma,\sigma,R)$ be an explicit matrix. Then `spHom A` is the $R$-algebra homomorphism

$$
\operatorname{MvPolynomial}(\sigma,R) \to_{\text{alg }R} \operatorname{MvPolynomial}(\sigma,R)
$$

defined by evaluation at the family of polynomials $\operatorname{spLin}(A,\cdot) : \sigma \to \operatorname{MvPolynomial}(\sigma,R)$. In other words, it is the unique $R$-algebra endomorphism of the polynomial ring that sends each variable $X_i$ to

$$
\operatorname{spLin}(A,i)=\sum_{j\in \sigma} C(A_{ij})\, X_j,
$$

and sends each constant polynomial $C(r)$ to itself. Thus for any polynomial $f$,

$$
(\operatorname{spHom} A)(f)
=
f\bigl(\operatorname{spLin}(A,i)\bigr)_{i\in \sigma},
$$

with coefficients interpreted through the $R$-algebra structure. The definition uses D1. The parameters $R,\sigma$ and their assumptions are implicit; $A$ is explicit. No proof is involved.

## D4. `Formalism.E.genMat`

Let $\sigma$ be an explicit arbitrary universe type, with no finiteness or decidable-equality assumptions. Then `genMat σ` is the matrix

$$
\operatorname{Matrix}\bigl(\sigma,\sigma,\operatorname{MvPolynomial}(\sigma\times\sigma,\mathbb Z)\bigr)
$$

whose $(i,j)$-entry is the variable $X_{(i,j)}$ in the polynomial ring with variables indexed by ordered pairs from $\sigma$ and coefficients in $\mathbb Z$:

$$
(\operatorname{genMat}\sigma)_{ij} = X_{(i,j)}.
$$

Equivalently, it is the function $(i,j)\mapsto X_{(i,j)}$. The parameter $\sigma$ is explicit and universe-polymorphic. No proof is involved.
