---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Nabladual.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main results of this module are a monomial basis theorem for each homogeneous component of a multivariate polynomial ring over a commutative ring, and a specialization at degree one identifying that component with the linear dual of the coordinate space. The central idea is to restrict the usual monomial basis to monomials whose exponent vector has fixed total degree; at total degree one, the exponent vectors are exactly the single-variable exponent vectors, which gives a canonical matching with the standard dual basis.

Let $O$ be a commutative ring and let $n$ be a set of variables. Write $O[n]$ for the polynomial ring in variables indexed by $n$ over $O$. For a finitely supported exponent vector $d:n\to\mathbb N$, let $\deg(d)$ be its total degree, and let $X^d\in O[n]$ be the monomial with exponent vector $d$ and coefficient $1$. For $k\in\mathbb N$, put
$S_k=\{d:n\to\mathbb N\mid \deg(d)=k\}$.
Let $\nabla_k$ denote the $O$-submodule of $O[n]$ consisting of homogeneous polynomials of total degree $k$. For $i\in n$, let $\mathbf 1_i$ be the finitely supported exponent vector that is $1$ at $i$ and $0$ elsewhere.

<!-- lean: Formalism.UG.P.monFam -->
**Definition 1 (Monomial family in a fixed total degree).** For any commutative ring $O$, any type $n$, and any $k\in\mathbb N$, the monomial family is the map
$\operatorname{Mon}_k:S_k\to O[n]$
defined by $\operatorname{Mon}_k(d)=X^d$. Thus it sends each exponent vector of total degree $k$ to the corresponding monomial of coefficient $1$.

<!-- lean: Formalism.UG.P.monFam_linearIndependent -->
**Theorem 1 (Linear independence of the degree-$k$ monomial family).** Let $O$ be a commutative ring, let $n$ be finite, and let $k\in\mathbb N$. The family $(\operatorname{Mon}_k(d))_{d\in S_k}$ is linearly independent over $O$ in $O[n]$.

Indeed, the full family of all monomials $X^d$, as $d$ ranges over all finitely supported exponent vectors, is the monomial basis of $O[n]$. The map $S_k\to\{d:n\to\mathbb N\}$ is injective, so the subfamily consisting of those $d$ with $\deg(d)=k$ is linearly independent.

<!-- lean: Formalism.UG.P.span_monFam -->
**Theorem 2 (The degree-$k$ monomials span the homogeneous component).** Let $O$ be a commutative ring, let $n$ be finite, and let $k\in\mathbb N$. The $O$-linear span of the set $\{X^d\mid d\in S_k\}$ is exactly $\nabla_k$.

The homogeneous submodule $\nabla_k$ is characterized as the $O$-span of monomials whose exponent vector has total degree $k$. Since $\operatorname{Mon}_k$ is precisely the map $d\mapsto X^d$ on $S_k$, the span of its range is $\nabla_k$.

<!-- lean: Formalism.UG.P.nablaBasis -->
**Definition 2 (Basis of the degree-$k$ homogeneous component).** Let $O$ be a commutative ring, let $n$ be finite, and let $k\in\mathbb N$. Because the monomial family $(\operatorname{Mon}_k(d))_{d\in S_k}$ is linearly independent and spans $\nabla_k$, it is a basis of $\nabla_k$ over $O$. Denote this basis by $\mathcal B_k$. It is indexed by $S_k$, and its basis element corresponding to $d\in S_k$ is the monomial $X^d$ viewed inside $\nabla_k$.

<!-- lean: Formalism.UG.P.degree_eq_one_iff -->
**Theorem 3 (Characterization of exponent vectors of total degree one).** Let $n$ be finite and let $d:n\to\mathbb N$ be a finitely supported exponent vector. Then $\deg(d)=1$ if and only if $d=\mathbf 1_i$ for some $i\in n$.

Suppose first that $\deg(d)=1$. Then $d\neq 0$, so some coordinate $d_i$ is nonzero. Since all summands in the total degree are nonnegative and their sum is $1$, we have $d_i\le 1$, hence $d_i=1$. The vector $\mathbf 1_i$ is therefore at most $d$, so
$d=\mathbf 1_i+(d-\mathbf 1_i)$.
Taking total degrees gives $\deg(d-\mathbf 1_i)=1-1=0$. A finitely supported natural-valued vector of total degree zero is zero, so $d=\mathbf 1_i$. Conversely, $\deg(\mathbf 1_i)=1$.

<!-- lean: Formalism.UG.P.idx1 -->
**Definition 3 (Equivalence between variables and degree-one exponent vectors).** Let $n$ be finite. The map
$i\mapsto \mathbf 1_i$
defines an equivalence $n\simeq S_1$. It is injective because $\mathbf 1_i=\mathbf 1_j$ forces $i=j$, and it is surjective by Theorem 3.

<!-- lean: Formalism.UG.P.nablaDualEquiv -->
**Definition 4 (Linear equivalence between degree-one homogeneous polynomials and the linear dual).** Let $O$ be a commutative ring and let $n$ be finite. Write $O^n$ for the $O$-module of functions $n\to O$, and let $(e_i)_{i\in n}$ be its standard basis, so $e_i(j)=1$ when $i=j$ and $0$ otherwise. Let $(e_i^*)_{i\in n}$ be the dual basis of the linear dual $(O^n)^*=\operatorname{Hom}_O(O^n,O)$, characterized by $e_i^*(e_j)=\delta_{ij}$.

Using the basis $\mathcal B_1$ of $\nabla_1$ from Definition 2 and the equivalence $S_1\simeq n$ from Definition 3, there is a unique $O$-linear equivalence
$\Phi:\nabla_1\to (O^n)^*$
that sends the basis element $X^{\mathbf 1_i}=X_i$ to the dual basis element $e_i^*$. Equivalently, for $d\in S_1$, if $i\in n$ is the unique index with $d=\mathbf 1_i$, then $\Phi(X^d)=e_i^*$.
