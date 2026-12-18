---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/RowActDiagWeight.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result of this module is the diagonal row-action identity for weighted-homogeneous polynomials. If a polynomial is homogeneous with respect to the row grading, with weight vector $\mu$, then applying the row action of a diagonal matrix with diagonal entries $t_i$ multiplies the polynomial by the scalar $\prod_i t_i^{\mu_i}$. The central idea is that each variable in row $i$ carries one unit of weight in coordinate $i$, so under diagonal row substitution a monomial of row weight $\mu$ acquires exactly the factor $\prod_i t_i^{\mu_i}$; linearity then extends the identity from monomials to arbitrary weighted-homogeneous polynomials.

Let $R$ be a commutative ring. Fix nonnegative integers $k,n$, and put $I=\{1,\dots,k\}$ and $J=\{1,\dots,n\}$. Consider the polynomial ring $R[x_{i,j}]$ in the commuting variables $x_{i,j}$ indexed by $i\in I$ and $j\in J$. For a diagonal matrix $D$ with diagonal entries $t_i\in R$, the associated row action is the $R$-algebra endomorphism $\rho_D$ determined by
$$
\rho_D(x_{i,j}) = t_i x_{i,j},
$$
where $t_i$ acts as the constant polynomial with value $t_i$.

For each variable $x_{i,j}$, define its row weight to be the standard basis vector $e_i\in\mathbb N^I$, which has coordinate $1$ at $i$ and $0$ elsewhere. The row weight of a monomial
$$
x^d=\prod_{i\in I}\prod_{j\in J} x_{i,j}^{d_{i,j}}
$$
is then
$$
\sum_{i\in I}\sum_{j\in J} d_{i,j} e_i \in \mathbb N^I.
$$
Thus its $i$-th coordinate is $\sum_{j\in J} d_{i,j}$, the total degree of the monomial in the variables from row $i$. A polynomial $f\in R[x_{i,j}]$ is weighted homogeneous of weight $\mu=(\mu_i)_{i\in I}\in\mathbb N^I$ if every monomial occurring with nonzero coefficient in $f$ has row weight $\mu$.

<!-- lean: Formalism.GradedWeylDivisibility.row_action_diagonal_weight -->
**Theorem (Diagonal row action on weighted-homogeneous polynomials).** Let $R$ be a commutative ring, let $I$ and $J$ be finite index sets, let $t=(t_i)_{i\in I}\in R^I$, and let $\mu=(\mu_i)_{i\in I}\in\mathbb N^I$. Let $D$ be the diagonal matrix with diagonal entries $t_i$, and let $\rho_D$ be the row action determined by $\rho_D(x_{i,j})=t_i x_{i,j}$. If $f\in R[x_{i,j}]$ is weighted homogeneous of row weight $\mu$, then
$$
\rho_D(f)=\left(\prod_{i\in I} t_i^{\mu_i}\right) f,
$$
where the right-hand side is multiplication by the constant polynomial $\prod_{i\in I} t_i^{\mu_i}$.

**Proof.** The zero polynomial satisfies the identity trivially, so write $f$ as a finite sum of monomials
$$
f=\sum_d c_d x^d,
$$
where $c_d\in R$ and $d$ runs over the finite support of $f$. Since $\rho_D$ is an $R$-algebra endomorphism, it is additive and $R$-linear, so it suffices to compute its effect on each monomial.

Because $D$ is diagonal, $\rho_D(x_{i,j})=t_i x_{i,j}$. Therefore
$$
\rho_D(x^d)
=\prod_{i\in I}\prod_{j\in J} (t_i x_{i,j})^{d_{i,j}}
=\left(\prod_{i\in I}\prod_{j\in J} t_i^{d_{i,j}}\right)x^d
=\left(\prod_{i\in I} t_i^{\sum_{j\in J} d_{i,j}}\right)x^d.
$$
Here the commutativity of $R$ is used to collect the powers of $t_i$ and move them past the variables. By weighted homogeneity, for every monomial $x^d$ occurring in $f$ with nonzero coefficient we have
$$
\sum_{j\in J} d_{i,j}=\mu_i
\qquad\text{for all }i\in I.
$$
Hence
$$
\rho_D(x^d)=\left(\prod_{i\in I} t_i^{\mu_i}\right)x^d
$$
for each such monomial. Multiplying by $c_d$ and summing over the finite support of $f$ gives
$$
\rho_D(f)
=\sum_d c_d \rho_D(x^d)
=\sum_d c_d \left(\prod_{i\in I} t_i^{\mu_i}\right)x^d
=\left(\prod_{i\in I} t_i^{\mu_i}\right)\sum_d c_d x^d
=\left(\prod_{i\in I} t_i^{\mu_i}\right) f.
$$
This proves the identity.
