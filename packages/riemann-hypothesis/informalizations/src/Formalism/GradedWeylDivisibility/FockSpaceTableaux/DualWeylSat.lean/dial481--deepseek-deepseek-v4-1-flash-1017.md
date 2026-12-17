---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylSat.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves the scalar saturation of dual Weyl modules over commutative domains. For a commutative integral domain $R$, natural numbers $r,n$, a function $\nu$ from the $n$-element index set to the nonnegative integers, and the associated dual Weyl module $D_{R,r,n,\nu}$ inside the polynomial ring in variables indexed by pairs $(i,j)$, the theorem says that membership in $D_{R,r,n,\nu}$ is unchanged after multiplying by a nonzero scalar: if a nonzero scalar multiple of a polynomial lies in the dual Weyl module, then the polynomial itself lies in it. The central idea is that membership is described by a coefficient-support condition together with a family of linear equations; over a domain, a nonzero scalar preserves nonzero coefficients and can be cancelled from linear equations.

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylModuleSaturated -->
**Theorem 1 (Saturation of dual Weyl modules).** Let $R$ be a commutative integral domain, let $r,n\in\mathbb N$, let $\nu$ be a function from the $n$-element index set to $\mathbb N$, and let $D_{R,r,n,\nu}$ be the associated dual Weyl module in the polynomial ring $R[x_{i,j}]$ in variables indexed by pairs $(i,j)$ with $1\le i\le r$ and $1\le j\le n$—that is, the $R$-submodule of polynomials that are weighted homogeneous of column weight $\nu$ (every monomial with nonzero coefficient has total degree $\nu_j$ in column $j$ for each $j$) and satisfy the formal column-addition equations $\operatorname{colAddGen}_{l,j}(f)=\operatorname{rename}(f)$ for all $l<j$, where $\operatorname{colAddGen}_{l,j}$ sends $x_{i,j}\mapsto x_{i,j}+u x_{i,l}$ (with an adjoined indeterminate $u$) and fixes other variables, while $\operatorname{rename}$ is the inclusion into the polynomial ring with $u$ adjoined. For every nonzero $c\in R$ and every polynomial $f$ in this ring,
$$ c f \in D_{R,r,n,\nu} \quad\Longrightarrow\quad f \in D_{R,r,n,\nu}. $$

**Proof.** By the membership characterization of $D_{R,r,n,\nu}$, a polynomial lies in $D_{R,r,n,\nu}$ if and only if it satisfies two clauses: first, every exponent multi-index $d$ with nonzero coefficient has column weight $\nu$; second, $\operatorname{colAddGen}_{l,j}(f)=\operatorname{rename}(f)$ for every $l<j$.

Assume $c f\in D_{R,r,n,\nu}$ with $c\ne0$. For the column-weight homogeneity clause, take any exponent $d$ whose coefficient in $f$ is nonzero. The coefficient of $x^d$ in $c f$ is $c$ times the coefficient of $x^d$ in $f$. Since $R$ is an integral domain and $c\ne0$, this product is nonzero. The homogeneity clause for $c f$ therefore shows that $d$ has column weight $\nu$. This proves that $f$ is weighted homogeneous of column weight $\nu$; here the domain hypothesis and $c\ne0$ are used to prevent a nonzero coefficient from being killed by scalar multiplication.

For the column-addition equations, fix $l<j$. Since $\operatorname{colAddGen}_{l,j}$ and $\operatorname{rename}$ are $R$-algebra homomorphisms, they fix constant polynomials and satisfy
$$ c\,\operatorname{colAddGen}_{l,j}(f)=\operatorname{colAddGen}_{l,j}(c f)=\operatorname{rename}(c f)=c\,\operatorname{rename}(f). $$
Because $R$ is an integral domain and $c\ne0$, the constant polynomial $c$ is nonzero in the polynomial ring (which is again an integral domain), so left-cancellation of $c$ gives $\operatorname{colAddGen}_{l,j}(f)=\operatorname{rename}(f)$. Thus $f$ satisfies every required column-addition equation.

Therefore $f$ satisfies both defining clauses of $D_{R,r,n,\nu}$, so $f\in D_{R,r,n,\nu}$. Hence the dual Weyl module is saturated under multiplication by nonzero scalars.
