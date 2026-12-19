---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/PrimePowerSubgroupTrivial.lean"
declarations: []
author: "dial481"
writer: "Gemini Helium (High)"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes two closely related results about torsion matrices over number fields. First, if an \(n\times n\) matrix over a number field \(K\) has prime order \(g\) (meaning its \(g\)-th power is the identity matrix while the matrix itself is not), then the prime satisfies \(g-1\le [K:\mathbb Q]\,n\). The proof views left multiplication by the matrix as a \(\mathbb Q\)-linear endomorphism of \(K^n\), shows that its minimal polynomial over \(\mathbb Q\) divides \(X^g-1=\Phi_g(X)(X-1)\), and uses the irreducibility of the \(g\)-th cyclotomic polynomial \(\Phi_g\) together with the Cayley–Hamilton degree bound. Second, as a consequence, every finite \(g\)-subgroup of \(\operatorname{GL}_n(K)\) is trivial whenever \([K:\mathbb Q]\,n<g-1\), because any nontrivial element would yield an element of exact order \(g\) whose underlying matrix contradicts the first bound.

## Notation and Background

Let \(\mathbb N=\{0,1,2,\ldots\}\) and \(\mathbb Q\) denote the natural numbers and the rational numbers, respectively. Let \(K\) be a number field, so \(K\) is a field extension of \(\mathbb Q\) of characteristic \(0\) whose degree \([K:\mathbb Q]=\dim_{\mathbb Q} K\) is finite and positive, with \(\mathbb Q\) embedded canonically in \(K\).

For a natural number \(n\in\mathbb N\), let \(M_n(K)\) denote the ring of \(n\times n\) matrices with entries in \(K\) indexed by \(\{0,1,\ldots,n-1\}\) (when \(n=0\), the index set is empty and \(M_0(K)\) consists of a single empty matrix). Write \(I_n\in M_n(K)\) for the \(n\times n\) identity matrix, and let \(\operatorname{GL}_n(K)=M_n(K)^\times\) denote the general linear group of invertible \(n\times n\) matrices over \(K\), whose identity element is the unit with underlying matrix \(I_n\). The forgetful map \(\operatorname{GL}_n(K)\to M_n(K)\) sending an invertible matrix to its underlying matrix is an injective multiplicative monoid homomorphism.

For a finite group \(\Gamma\), write \(|\Gamma|\in\mathbb N\) for its cardinality, and for an element \(x\in\Gamma\), write \(\operatorname{ord}(x)\in\mathbb N\) for its order, i.e., the least positive integer \(k\) with \(x^k=1_\Gamma\), where \(1_\Gamma\) denotes the identity element of \(\Gamma\). The trivial subgroup of \(\operatorname{GL}_n(K)\) is denoted \(\{I_n\}\) (identifying the identity unit of \(\operatorname{GL}_n(K)\) with its underlying matrix \(I_n\)); a subgroup \(\Gamma\le\operatorname{GL}_n(K)\) satisfies \(\Gamma=\{I_n\}\) if and only if every element \(\gamma\in\Gamma\) equals the identity of \(\operatorname{GL}_n(K)\).

For a prime number \(g\in\mathbb N\) (so \(g\ge 2\)) and an indeterminate \(X\), let \(\Phi_g\in\mathbb Q[X]\) denote the \(g\)-th cyclotomic polynomial over \(\mathbb Q\). For a finite-dimensional \(\mathbb Q\)-vector space \(V\) and a \(\mathbb Q\)-linear endomorphism \(f\in\operatorname{End}_{\mathbb Q}(V)\), write \(\operatorname{id}_V\) for the identity endomorphism, \(\mu\in\mathbb Q[X]\) for the minimal polynomial of \(f\) over \(\mathbb Q\), and \(\chi_f\in\mathbb Q[X]\) for the characteristic polynomial of \(f\) over \(\mathbb Q\). For any polynomial \(p\in\mathbb Q[X]\), let \(\deg(p)\in\mathbb N\) denote its degree (with the convention \(\deg(0)=0\)), and write \(p(f)\in\operatorname{End}_{\mathbb Q}(V)\) for the evaluation of \(p\) at \(f\) via the canonical \(\mathbb Q\)-algebra homomorphism \(\mathbb Q[X]\to\operatorname{End}_{\mathbb Q}(V)\).

This module proves two propositions:

- The *prime-order dimension bound* states that for every number field \(K\), all natural numbers \(n,g\in\mathbb N\), and every matrix \(A\in M_n(K)\), if \(g\) is prime, \(A^g=I_n\), and \(A\ne I_n\), then
  \[
  g-1\le [K:\mathbb Q]\,n.
  \]
- The *prime-power subgroup triviality* statement asserts that for every number field \(K\), all natural numbers \(n,g\in\mathbb N\), and every subgroup \(\Gamma\le\operatorname{GL}_n(K)\), if \(g\) is prime, \(\Gamma\) is finite, there exists \(e\in\mathbb N\) such that \(|\Gamma|=g^e\), and \([K:\mathbb Q]\,n<g-1\), then \(\Gamma=\{I_n\}\).

Both propositions are proved unconditionally below.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.primeOrderFinrank -->
**Theorem 1 (Rational-dimension lower bound for matrices of prime order).** Let \(K\) be a number field, let \(n,g\in\mathbb N\), and let \(A\in M_n(K)\). If \(g\) is prime, \(A^g=I_n\), and \(A\ne I_n\), then
\[
g-1\le [K:\mathbb Q]\,n.
\]

*Proof.* Let \(V=K^n\) be the space of \(K\)-valued functions on \(\{0,1,\ldots,n-1\}\), regarded as a \(\mathbb Q\)-vector space by restriction of scalars along the canonical embedding \(\mathbb Q\hookrightarrow K\). Let \(f:V\to V\) be the \(\mathbb Q\)-linear endomorphism obtained by restricting scalars on left multiplication by \(A\), so that \(f(v)=Av\) for all \(v\in V\). (When \(n=0\), the space \(V\) is the zero vector space and \(A=I_0\) automatically, contradicting \(A\ne I_n\); the argument below covers \(n=0\) uniformly.)

First, we show that \(f^g=\operatorname{id}_V\) in \(\operatorname{End}_{\mathbb Q}(V)\). Since the ring homomorphism \(M_n(K)\to\operatorname{End}_K(V)\) sending each matrix to left multiplication by it preserves powers and the identity, and restriction of scalars leaves the underlying function and its iterates unchanged, for every \(v\in V\) we have
\[
f^g(v) = (A^g)v = I_n v = v = \operatorname{id}_V(v),
\]
using the hypothesis \(A^g=I_n\). Hence \(f^g=\operatorname{id}_V\).

Because \(K\) is a number field, \([K:\mathbb Q]\) is finite, and because \(\{0,1,\ldots,n-1\}\) is finite, \(V=K^n\) is finite-dimensional over \(\mathbb Q\) of dimension
\[
\dim_{\mathbb Q} V = n\cdot [K:\mathbb Q] = [K:\mathbb Q]\,n.
\]
Consequently \(\operatorname{End}_{\mathbb Q}(V)\) is a finite-dimensional \(\mathbb Q\)-algebra, so \(f\) is integral over \(\mathbb Q\). In particular, its minimal polynomial \(\mu\in\mathbb Q[X]\) over \(\mathbb Q\) is nonzero (it is monic).

Since \(g\) is prime, the \(g\)-th cyclotomic polynomial satisfies the factorization
\[
\Phi_g(X)(X-1) = X^g - 1
\]
in \(\mathbb Q[X]\). Evaluating \(X^g-1\) at \(f\) gives \(f^g-\operatorname{id}_V=\operatorname{id}_V-\operatorname{id}_V=0\). By the universal divisibility property of the minimal polynomial, \(\mu\) divides every polynomial in \(\mathbb Q[X]\) that annihilates \(f\), so
\[
\mu \mid \Phi_g(X)(X-1).
\]
Furthermore, since \(g\) is prime (in particular positive), \(\Phi_g\) is irreducible over \(\mathbb Q\), and its degree is given by Euler's totient function:
\[
\deg(\Phi_g) = \varphi(g) = g-1.
\]

By the Cayley–Hamilton theorem, \(\mu\) divides the characteristic polynomial \(\chi_f\in\mathbb Q[X]\) of \(f\). Because \(\chi_f\) is monic (hence nonzero) of degree \(\dim_{\mathbb Q} V\), we obtain the degree bound
\[
\deg(\mu) \le \deg(\chi_f) = \dim_{\mathbb Q} V = [K:\mathbb Q]\,n.
\]

We now split into two cases according to whether \(\Phi_g\) divides \(\mu\) in \(\mathbb Q[X]\).

- *Case 1: \(\Phi_g\mid\mu\).* Since \(\mu\ne 0\), divisibility yields \(\deg(\Phi_g)\le\deg(\mu)\). Combining this with \(\deg(\Phi_g)=g-1\) and \(\deg(\mu)\le [K:\mathbb Q]\,n\) gives
  \[
  g-1 = \deg(\Phi_g) \le \deg(\mu) \le [K:\mathbb Q]\,n.
  \]
- *Case 2: \(\Phi_g\nmid\mu\).* Because \(\Phi_g\) is irreducible in \(\mathbb Q[X]\) and does not divide \(\mu\), the polynomials \(\mu\) and \(\Phi_g\) are coprime in \(\mathbb Q[X]\). Since \(\mu\mid\Phi_g(X)(X-1)\) and \(\mu\) is coprime to \(\Phi_g\), it follows that \(\mu\mid X-1\). Write \(X-1=\mu(X)q(X)\) for some \(q\in\mathbb Q[X]\). Evaluating at \(f\) gives
  \[
  f - \operatorname{id}_V = \mu(f)\,q(f) = 0\cdot q(f) = 0,
  \]
  so \(f=\operatorname{id}_V\). Thus \(Av = f(v) = v = I_n v\) for every \(v\in V\). Because the ring homomorphism \(M_n(K)\to\operatorname{End}_K(V)\) sending each matrix to left multiplication by it is injective, this implies \(A=I_n\), contradicting the assumption \(A\ne I_n\).

Thus Case 1 must hold, establishing \(g-1\le [K:\mathbb Q]\,n\). \(\square\)

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.primePowerSubgroupTrivial -->
**Theorem 2 (Triviality of small finite prime-power subgroups).** Let \(K\) be a number field, let \(n,g\in\mathbb N\), and let \(\Gamma\) be a subgroup of \(\operatorname{GL}_n(K)\). If \(g\) is prime, \(\Gamma\) is finite, there exists \(e\in\mathbb N\) with \(|\Gamma|=g^e\), and \([K:\mathbb Q]\,n<g-1\), then \(\Gamma=\{I_n\}\).

*Proof.* To show that \(\Gamma=\{I_n\}\), it suffices to show that every element \(\gamma\in\Gamma\) equals the identity of \(\operatorname{GL}_n(K)\). Suppose for the sake of contradiction that there exists \(\gamma\in\Gamma\) with \(\gamma\) not equal to the identity of \(\operatorname{GL}_n(K)\). Let \(x\) denote \(\gamma\) regarded as an element of the group \(\Gamma\). Since the inclusion \(\Gamma\hookrightarrow\operatorname{GL}_n(K)\) maps \(1_\Gamma\) to the identity of \(\operatorname{GL}_n(K)\), we have \(x\ne 1_\Gamma\).

By Lagrange's theorem, because \(\Gamma\) is finite of cardinality \(|\Gamma|=g^e\), the order \(\operatorname{ord}(x)\) divides \(g^e\). Since \(g\) is prime, every positive divisor of \(g^e\) is a power of \(g\): there exists a natural number \(m\in\mathbb N\) (with \(m\le e\)) such that
\[
\operatorname{ord}(x) = g^m.
\]
(In particular, if \(e=0\), then \(|\Gamma|=1\) and \(m=0\) is forced, which is ruled out immediately below.) We must have \(m\ne 0\): if \(m=0\), then \(\operatorname{ord}(x)=g^0=1\), which implies \(x=1_\Gamma\), contradicting \(x\ne 1_\Gamma\). Hence \(m\ge 1\), so \(m-1\in\mathbb N\) satisfies \((m-1)+1=m\).

Define
\[
y = x^{g^{m-1}} \in \Gamma.
\]
We check that \(y\) has exact order \(g\):
1. Raising \(y\) to the power \(g\) gives
   \[
   y^g = \bigl(x^{g^{m-1}}\bigr)^g = x^{g^{m-1}\cdot g} = x^{g^m} = x^{\operatorname{ord}(x)} = 1_\Gamma.
   \]
2. Suppose to the contrary that \(y=1_\Gamma\), i.e., \(x^{g^{m-1}}=1_\Gamma\). Then \(\operatorname{ord}(x)\) divides \(g^{m-1}\), so \(g^m\mid g^{m-1}\). Since \(g\) is prime, \(g>1\), and hence \(g^m\mid g^{m-1}\) implies \(m\le m-1\). This contradicts \(m\ge 1\). Therefore \(y\ne 1_\Gamma\).

Now let \(B\in M_n(K)\) be the underlying matrix of \(y\) under the composition of the subgroup inclusion \(\Gamma\hookrightarrow\operatorname{GL}_n(K)\) with the forgetful map \(\operatorname{GL}_n(K)\to M_n(K)\). Since both maps preserve multiplication and the identity (hence powers), \(y^g=1_\Gamma\) implies \(B^g=I_n\). Since both maps are injective, \(y\ne 1_\Gamma\) implies \(B\ne I_n\).

Applying Theorem 1 to \(K\), \(n\), \(g\), and \(B\) yields
\[
g-1 \le [K:\mathbb Q]\,n,
\]
contradicting the hypothesis \([K:\mathbb Q]\,n<g-1\). Therefore no nontrivial element \(\gamma\in\Gamma\) exists, and hence \(\Gamma=\{I_n\}\). \(\square\)
