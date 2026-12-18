---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LBidetLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Fix a commutative ring \(R\) and natural numbers \(r,n\). Consider the polynomial ring \(R[X]\) in variables \(X_{a,i}\), where \(a\) ranges over the \(r\) row indices and \(i\) over the \(n\) column indices. Each variable \(X_{a,i}\) is assigned the weight \(e_i\), the \(i\)-th standard basis vector of \(\mathbb{N}^n\). Thus a monomial is weighted homogeneous of degree \(\nu=(\nu_0,\dots,\nu_{n-1})\in\mathbb{N}^n\) precisely when, for every column \(i\), the sum of the exponents of the variables in that column equals \(\nu_i\).

For each pair of columns \(l<j\), introduce an auxiliary variable \(T\) and fresh variables \(Y_{a,i}\). Let
\[
\Phi_{l,j}\colon R[X]\to R[Y,T]
\]
be the \(R\)-algebra homomorphism sending \(X_{a,i}\longmapsto Y_{a,i}\) when \(i\neq j\), and sending
\[
X_{a,j}\longmapsto Y_{a,j}+T\,Y_{a,l}.
\]
Let
\[
\iota\colon R[X]\to R[Y,T]
\]
be the embedding sending \(X_{a,i}\) to \(Y_{a,i}\). For \(\nu\in\mathbb{N}^n\), let \(D(\nu)\) be the \(R\)-submodule of \(R[X]\) consisting of all polynomials \(f\) such that:

1. \(f\) is weighted homogeneous of degree \(\nu\);
2. for every \(l<j\), one has \(\Phi_{l,j}(f)=\iota(f)\).

This is the graded piece called the dual Weyl subspace. The main results establish its basic multiplicative structure: products add degrees, the unit sits in degree \(0\), powers scale degrees, finite products add the corresponding exponents, and membership transports along equality of exponent vectors. The central idea is that the invariance conditions defining \(D(\nu)\) are preserved by algebra homomorphisms, while weighted homogeneity behaves additively under multiplication.

<!-- lean: Formalism.GradedWeylDivisibility.mem_dualWeyl_iff -->
**Lemma 1 (Characterization of the graded pieces).** For \(f\in R[X]\) and \(\nu\in\mathbb{N}^n\), \(f\in D(\nu)\) if and only if \(f\) is weighted homogeneous of degree \(\nu\) and, for every pair of columns \(l<j\), one has \(\Phi_{l,j}(f)=\iota(f)\).

This is exactly the defining characterization: \(D(\nu)\) is the intersection of the weighted homogeneous component of degree \(\nu\) with the kernels of all the difference maps \(\Phi_{l,j}-\iota\). The condition \(l<j\) is part of the definition and is required for every such pair.

<!-- lean: Formalism.GradedWeylDivisibility.dualWeyl_mul -->
**Theorem 2 (Products add degrees).** Let \(\nu,\mu\in\mathbb{N}^n\). If \(f\in D(\nu)\) and \(g\in D(\mu)\), then
\[
fg\in D(\nu+\mu).
\]

Indeed, the product of weighted homogeneous polynomials of degrees \(\nu\) and \(\mu\) is weighted homogeneous of degree \(\nu+\mu\). For each \(l<j\), the maps \(\Phi_{l,j}\) and \(\iota\) are \(R\)-algebra homomorphisms, so using the membership hypotheses for \(f\) and \(g\),
\[
\Phi_{l,j}(fg)=\Phi_{l,j}(f)\Phi_{l,j}(g)=\iota(f)\iota(g)=\iota(fg).
\]
The commutativity of \(R\) is part of the ambient hypothesis and ensures that the polynomial constructions are commutative \(R\)-algebras and that these maps are algebra homomorphisms.

<!-- lean: Formalism.GradedWeylDivisibility.one_mem_dualWeyl -->
**Lemma 3 (The unit lies in degree zero).** The constant polynomial \(1\) belongs to \(D(0)\).

The constant polynomial \(1\) is weighted homogeneous of degree \(0\). Since \(\Phi_{l,j}\) and \(\iota\) are unital algebra homomorphisms, both send \(1\) to \(1\), so \(\Phi_{l,j}(1)=\iota(1)\) for every \(l<j\).

<!-- lean: Formalism.GradedWeylDivisibility.dualWeyl_pow -->
**Theorem 4 (Powers scale degrees).** If \(f\in D(\nu)\), then for every \(k\in\mathbb{N}\),
\[
f^k\in D(k\nu),
\]
where \(k\nu\) denotes componentwise scalar multiplication of the exponent vector.

Proceed by induction on \(k\). For \(k=0\), the claim is \(1\in D(0)\), which is Lemma 3. For the successor step, suppose \(f^k\in D(k\nu)\). Since \(f^{k+1}=f^k f\), Theorem 2 applied to \(f^k\in D(k\nu)\) and \(f\in D(\nu)\) gives
\[
f^{k+1}\in D(k\nu+\nu)=D((k+1)\nu).
\]
The membership hypothesis \(f\in D(\nu)\) is used exactly in this multiplication step.

<!-- lean: Formalism.GradedWeylDivisibility.dualWeyl_prod -->
**Theorem 5 (Finite products add exponents).** Let \(s\) be a finite set of indices, let \(w_p\in\mathbb{N}^n\) for each \(p\in s\), and let \(f_p\in R[X]\) for each \(p\in s\). If \(f_p\in D(w_p)\) for every \(p\in s\), then
\[
\prod_{p\in s} f_p \in D\!\left(\sum_{p\in s} w_p\right).
\]

Use induction on the finite set \(s\). For the empty set, the product is \(1\) and the sum is the zero exponent vector, so the claim is Lemma 3. For the insertion step, let \(p_0\notin s\). Then
\[
\prod_{p\in s\cup\{p_0\}} f_p
=
f_{p_0}\prod_{p\in s} f_p,
\qquad
\sum_{p\in s\cup\{p_0\}} w_p
=
w_{p_0}+\sum_{p\in s} w_p.
\]
The hypothesis gives \(f_{p_0}\in D(w_{p_0})\), and the induction hypothesis gives \(\prod_{p\in s}f_p\in D(\sum_{p\in s}w_p)\). Theorem 2 then yields the desired membership in \(D(w_{p_0}+\sum_{p\in s}w_p)\).

<!-- lean: Formalism.GradedWeylDivisibility.dualWeyl_of_eq -->
**Lemma 6 (Transport along equality of exponents).** Let \(\nu,\mu\in\mathbb{N}^n\). If \(f\in D(\nu)\) and \(\nu=\mu\), then \(f\in D(\mu)\).

This is immediate by substituting the equality \(\nu=\mu\): the two graded pieces coincide, so membership in \(D(\nu)\) is membership in \(D(\mu)\).
