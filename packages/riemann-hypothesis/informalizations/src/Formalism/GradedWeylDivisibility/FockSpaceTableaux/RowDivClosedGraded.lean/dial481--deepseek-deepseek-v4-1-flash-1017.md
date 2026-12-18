---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/RowDivClosedGraded.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the row-graded closure theorem for row-division-closed submodules of a rational multivariate polynomial ring. For natural numbers $r,n$, index the polynomial variables by pairs $(i,j)$, where $i\in\{0,\dots,r-1\}$ is a row index and $j\in\{0,\dots,n-1\}$ is a column index. For row indices $a,b<r$, let $\mathrm{rowGen}_{\mathbb Q}(a,b)\colon \mathbb Q[X_{i,j}]\to \mathbb Q[X_{i,j}][Y]$ be the $\mathbb Q$-algebra homomorphism sending $X_{b,j}\mapsto X_{b,j}+Y X_{a,j}$ and $X_{c,j}\mapsto X_{c,j}$ for $c\neq b$, and for $k\in\mathbb N$ define the row divided-power operator $\mathrm{rowDiv}_{\mathbb Q}(a,b,k)(f)=[Y^k]\,\mathrm{rowGen}_{\mathbb Q}(a,b)(f)$ as the coefficient of $Y^k$ in $\mathrm{rowGen}_{\mathbb Q}(a,b)(f)$. A $\mathbb{Q}$-submodule $M$ of this polynomial ring is row-division closed (`RowDivClosed`) if $\mathrm{rowDiv}_{\mathbb Q}(a,b,k)(f)\in M$ for all $a,b<r$, $k\in\mathbb N$, and $f\in M$. The row-weight map `rowW r n` assigns to each variable $(i,j)$ the $i$-th standard basis vector $e_i\in\mathbb N^r$, so the row-weight of a monomial is its vector of row degrees. The theorem says that if $M$ satisfies `RowDivClosed`, then $M$ is stable under taking every row-weighted homogeneous component. Thus row-division closure forces closure under the row-degree decomposition.

**Theorem.** For every $r,n\in\mathbb{N}$, every $\mathbb{Q}$-submodule $M$ of $\mathbb{Q}[X_{i,j}: i<r,\ j<n]$ satisfying `RowDivClosed`, every $f\in M$, and every row-degree vector $\mu:\{0,\dots,r-1\}\to\mathbb{N}$, the row-weighted homogeneous component of $f$ of degree $\mu$ with respect to the row-weight map `rowW r n` belongs to $M$. Equivalently,
$$
\text{the row-weighted homogeneous component of }f\text{ of degree }\mu\ \in M.
$$

**Proof.** Fix $r,n,M,f,\mu$, with $f\in M$ and $M$ row-division closed. Apply the multi-degree lemma `lgraded_multi` to the finite set of all row indices. It produces an element $h\in M$ whose coefficient at each monomial $m$ is the coefficient of $f$ at $m$ precisely when the row-weight vector of $m$ agrees with $\mu$ on every row index, and is zero otherwise. This is the step where the row-division closure hypothesis is used.

The coefficient formula for the weighted homogeneous component `weightedHomogeneousComponent` with row-weight map `rowW r n` has the same shape: its coefficient at $m$ is the coefficient of $f$ at $m$ when the full row-weight vector of $m$ equals $\mu$, and zero otherwise. The identification `lgraded_weight_rowW` shows that equality of the full row-weight vector with $\mu$ is equivalent to equality at every row index. Here the finite set of all row indices is used to pass between the function equality and its componentwise form. Hence $h$ and the desired row-weighted homogeneous component have the same coefficient at every monomial, so they are equal. Since $h\in M$, the desired component lies in $M$.
