---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/ExistsIrreducibleCharpolyMemRootsBar.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is an existence theorem for irreducible characteristic polynomials with a prescribed algebraic root. Let $g$ be a prime, let $\mathbb F_g$ be the field with $g$ elements, and let $\overline{\mathbb F_g}$ be an algebraic closure. For a polynomial $f\in \mathbb F_g[t]$, let $R(f)$ denote the multiset of roots in $\overline{\mathbb F_g}$ of the polynomial obtained from $f$ by extending scalars from $\mathbb F_g$ to $\overline{\mathbb F_g}$. The theorem states that if $z\in \overline{\mathbb F_g}$ is nonzero and its minimal polynomial $\mu_z$ over $\mathbb F_g$ has degree $d$, then there is an invertible $d\times d$ matrix $A$ over $\mathbb F_g$ such that the characteristic polynomial $\chi_A$ is irreducible over $\mathbb F_g$ and $z\in R(\chi_A)$.

The central idea is to realize $z$ as multiplication by $z$ on the field extension $\mathbb F_g(z)$. The powers $1,z,\dots,z^{d-1}$ form a basis of this extension over $\mathbb F_g$, and the matrix of multiplication by $z$ in this power basis is the companion matrix of $\mu_z$. Thus its characteristic polynomial is $\mu_z$. Since $z\neq 0$, this matrix is invertible. Finally, because $\mu_z$ is irreducible over $\mathbb F_g$, so is the characteristic polynomial.

*Lemma.* Let $g$ be prime, let $z\in \overline{\mathbb F_g}$ be nonzero, and suppose that the minimal polynomial $\mu_z$ of $z$ over $\mathbb F_g$ has degree $d$. Then there is an invertible $d\times d$ matrix $A$ over $\mathbb F_g$ whose characteristic polynomial is $\mu_z$, and $z$ is a root of $\chi_A$.

**Proof.** Since $z$ lies in the algebraic closure, it is algebraic over $\mathbb F_g$, so its minimal polynomial $\mu_z$ is defined. The degree hypothesis gives

$$
[\mathbb F_g(z):\mathbb F_g]=d,
$$

and therefore $1,z,\dots,z^{d-1}$ is a basis of $\mathbb F_g(z)$ over $\mathbb F_g$. Let $T_z$ be the $\mathbb F_g$-linear operator on $\mathbb F_g(z)$ given by multiplication by $z$, and let $A$ be its matrix in this basis.

Write

$$
\mu_z(t)=t^d+a_{d-1}t^{d-1}+\cdots+a_1t+a_0.
$$

On basis vectors, multiplication by $z$ sends $z^i$ to $z^{i+1}$ for $i<d-1$, and sends $z^{d-1}$ to

$$
z^d=-(a_0+a_1z+\cdots+a_{d-1}z^{d-1}).
$$

Thus $A$ is the companion matrix of $\mu_z$, so its characteristic polynomial is $\chi_A=\mu_z$.

The constant term $a_0$ is nonzero: if $a_0=0$, then $\mu_z(t)=tq(t)$ for some polynomial $q$ of smaller degree, and evaluating at $z$ gives $0=\mu_z(z)=zq(z)$. Since $z\neq 0$ in a field, this would imply $q(z)=0$, contradicting the minimality of $\mu_z$. Hence $a_0\neq 0$. The determinant of the companion matrix is, up to sign, $a_0$, so $\det A\neq 0$. Therefore $A$ is invertible. Finally, $\mu_z(z)=0$, so $z$ is a root of $\chi_A=\mu_z$. This proves the lemma.

<!-- lean: GlobalTheory.GLm.exists_irreducible_charpoly_mem_rootsBar -->
**Theorem.** Let $g$ be prime, let $d$ be a natural number, and let $z\in \overline{\mathbb F_g}$ be nonzero. If the minimal polynomial of $z$ over $\mathbb F_g$ has degree $d$, then there exists an element $y\in \operatorname{GL}_d(\mathbb F_g)$ such that the characteristic polynomial of the underlying matrix of $y$ is irreducible over $\mathbb F_g$ and $z$ belongs to the root multiset of that characteristic polynomial in $\overline{\mathbb F_g}$.

**Proof.** By the lemma, choose an invertible $d\times d$ matrix $A$ over $\mathbb F_g$ with $\chi_A=\mu_z$ and with $z$ a root of $\chi_A$. The element $z$ is algebraic over the field $\mathbb F_g$, so its minimal polynomial $\mu_z$ is irreducible over $\mathbb F_g$. Hence $\chi_A=\mu_z$ is irreducible. Since $z$ is a root of $\chi_A$, it belongs to the root multiset $R(\chi_A)$. Taking $y$ to be the class of $A$ in $\operatorname{GL}_d(\mathbb F_g)$ gives the required matrix.

The primality of $g$ is used so that $\mathbb F_g$ is a field and the algebraic closure, minimal polynomials, and general linear group are available. The hypothesis $z\neq 0$ is used to show that the constant term of $\mu_z$, and hence the determinant of the multiplication matrix, is nonzero. The degree hypothesis identifies the dimension of $\mathbb F_g(z)$ with $d$, so that the multiplication matrix is $d\times d$.
