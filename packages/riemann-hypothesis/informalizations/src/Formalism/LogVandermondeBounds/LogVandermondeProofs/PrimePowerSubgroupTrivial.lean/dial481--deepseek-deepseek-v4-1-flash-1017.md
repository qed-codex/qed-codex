---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/PrimePowerSubgroupTrivial.lean"
declarations: ["Formalism.LogVandermondeBounds.StandardLattice.primeOrderFinrank", "Formalism.LogVandermondeBounds.StandardLattice.primePowerSubgroupTrivial"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b1ab722ec9862744c7f1de8827645b2faf5aa193a98bff79e9644766c5a28b3d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.LogVandermondeBounds.StandardLattice`, and the polynomial namespace is opened. There are no module-level variables, typeclass assumptions, or notation declarations. The only declarations in this module are the two theorems below. Neither is a definition, so there is no noncomputability annotation in this module.

In both theorem statements, the field $K$ is quantified as a type in `Type`, not in an arbitrary universe. The assumptions on $K$ are, in order, that it is a field and that it is a number field. The latter makes $K$ finite-dimensional over $\mathbb Q$, which is used to regard finite-dimensional $K$-vector spaces as finite-dimensional $\mathbb Q$-vector spaces.

The two theorems prove the named propositions `PrimeOrderFinrank` and `PrimePowerSubgroupTrivial` from the reference material.

---

## D1. `Formalism.LogVandermondeBounds.StandardLattice.primeOrderFinrank`

The theorem proves the proposition `PrimeOrderFinrank`. Explicitly, it states the following.

Let $K$ be a field and a number field. Let $n,g\in\mathbb N$, and let

$$
A\in M_n(K).
$$

Assume that:

1. $g$ is prime;
2. $A^g=1$ in the monoid of $n\times n$ matrices over $K$;
3. $A\neq 1$.

Then

$$
g-1\le \operatorname{finrank}_{\mathbb Q} K \cdot n.
$$

Here $\operatorname{finrank}_{\mathbb Q} K=[K:\mathbb Q]$, and $g-1$ is natural-number subtraction.

### Proof description

The proof introduces a $\mathbb Q$-linear endomorphism

$$
f\colon K^n\to K^n
$$

by viewing $A$ as a $K$-linear endomorphism of $K^n$ and then restricting scalars to $\mathbb Q$.

First, from $A^g=1$, the proof shows that $f^g=1$. It uses compatibility of matrix powers with the corresponding linear map and the fact that the identity matrix corresponds to the identity linear map.

Next, since $K$ is a number field, $K^n$ is finite-dimensional over $\mathbb Q$. Therefore $f$ is integral over $\mathbb Q$, so its minimal polynomial over $\mathbb Q$ is nonzero.

Because $f^g=1$, the endomorphism $f$ satisfies the polynomial $X^g-1$. For prime $g$, the cyclotomic identity

$$
X^g-1=\Phi_g(X)(X-1)
$$

is used, where $\Phi_g$ is the $g$-th cyclotomic polynomial. Consequently, the minimal polynomial of $f$ over $\mathbb Q$ divides $\Phi_g(X)(X-1)$.

The cyclotomic polynomial $\Phi_g$ over $\mathbb Q$ is irreducible because $g$ is prime. Its degree is $g-1$, using the formula for the degree of a cyclotomic polynomial and the fact that $\varphi(g)=g-1$ for prime $g$.

Separately, the proof bounds the degree of the minimal polynomial of $f$ by the $\mathbb Q$-dimension of $K^n$. Since the minimal polynomial divides the characteristic polynomial, and the degree of the characteristic polynomial is the dimension,

$$
\deg \operatorname{minpoly}_{\mathbb Q}(f)
\le \operatorname{finrank}_{\mathbb Q}(K^n)
= \operatorname{finrank}_{\mathbb Q}(K)\cdot n.
$$

The proof then splits into two cases.

- If $\Phi_g$ divides the minimal polynomial of $f$, then the degree of $\Phi_g$ is at most the degree of the minimal polynomial. Hence
  

$$
g-1\le \operatorname{finrank}_{\mathbb Q}(K)\cdot n.
$$

- If $\Phi_g$ does not divide the minimal polynomial, then irreducibility of $\Phi_g$ implies that $\Phi_g$ and the minimal polynomial are coprime. Since the minimal polynomial divides $\Phi_g(X)(X-1)$, coprimality implies that the minimal polynomial divides $X-1$. Evaluating this divisibility at $f$ gives $f-1=0$, hence $f=1$. By injectivity of the matrix-to-linear-map construction, this gives $A=1$, contradicting the hypothesis $A\neq 1$. Thus this case is impossible.

Therefore the first case always applies, and the desired inequality follows.

The proof uses in particular the prime cyclotomic product identity, irreducibility of cyclotomic polynomials over $\mathbb Q$, the formula for the degree of a cyclotomic polynomial, the divisibility of the minimal polynomial by polynomials annihilating $f$, the divisibility of the minimal polynomial by the characteristic polynomial, and the computation of the $\mathbb Q$-dimension of $K^n$ as $\operatorname{finrank}_{\mathbb Q}(K)\cdot n$.

---

## D2. `Formalism.LogVandermondeBounds.StandardLattice.primePowerSubgroupTrivial`

The theorem proves the proposition `PrimePowerSubgroupTrivial`. Explicitly, it states the following.

Let $K$ be a field and a number field. Let $n,g\in\mathbb N$, and let

$$
\Gamma\le \operatorname{GL}_n(K)
$$

be a subgroup of the general linear group. Assume that:

1. $g$ is prime;
2. $\Gamma$ is finite;
3. there exists $e\in\mathbb N$ such that
   

$$
|\Gamma|=g^e,
$$

   where $|\Gamma|$ denotes the cardinality of the finite subgroup $\Gamma$;
4. $\operatorname{finrank}_{\mathbb Q}(K)\cdot n<g-1$.

Then

$$
\Gamma=\{1\},
$$

i.e. $\Gamma$ is the trivial subgroup.

### Proof description

The proof shows that every element of $\Gamma$ is the identity. Suppose, toward a contradiction, that $\gamma\in\Gamma$ and $\gamma\neq 1$. Regard $\gamma$ as an element $x$ of the finite group $\Gamma$.

Because $\Gamma$ is finite, the order of $x$ divides the cardinality of $\Gamma$. By the hypothesis $|\Gamma|=g^e$, this means

$$
\operatorname{ord}(x)\mid g^e.
$$

Since $g$ is prime, every divisor of $g^e$ is a power of $g$. Hence

$$
\operatorname{ord}(x)=g^m
$$

for some $m\in\mathbb N$. Because $x\neq 1$, we have $m\neq 0$.

Now define

$$
y=x^{g^{m-1}}\in \Gamma.
$$

Using $\operatorname{ord}(x)=g^m$, one computes

$$
y^g=x^{g^m}=1.
$$

Also $y\neq 1$: if $y=1$, then the order of $x$ would divide $g^{m-1}$, contradicting $\operatorname{ord}(x)=g^m$ and $g>1$.

The element $y\in \operatorname{GL}_n(K)$ is an invertible matrix over $K$. Let $B$ be its underlying $n\times n$ matrix. Then $B^g=1$, and $B\neq 1$. Applying D1, `Formalism.LogVandermondeBounds.StandardLattice.primeOrderFinrank`, to $B$ gives

$$
g-1\le \operatorname{finrank}_{\mathbb Q}(K)\cdot n.
$$

This contradicts the hypothesis

$$
\operatorname{finrank}_{\mathbb Q}(K)\cdot n<g-1.
$$

Therefore no nonidentity element of $\Gamma$ exists, so $\Gamma$ is the trivial subgroup.
