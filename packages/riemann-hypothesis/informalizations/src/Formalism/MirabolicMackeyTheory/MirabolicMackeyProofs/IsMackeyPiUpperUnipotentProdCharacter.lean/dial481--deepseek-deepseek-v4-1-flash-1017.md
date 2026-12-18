---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/IsMackeyPiUpperUnipotentProdCharacter.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that the product of the superdiagonal additive characters on a finite product of mirabolic groups is a Mackey function relative to the product of the upper unitriangular subgroups. The central idea is to apply the one-factor mirabolic Mackey criterion at each index and then use the finite product criterion for Mackey functions.

For a group $G$, a subgroup $V\le G$, and a function $f:G\to M$ into a multiplicative monoid $M$, we say that $f$ is Mackey for $V$ if $f(1)=1$; if $f(vw)=f(v)f(w)$ for all $v,w\in V$; and if for every $g\in G\setminus V$ there is some $v\in V$ such that $g^{-1}vg\in V$ and $f(g^{-1}vg)\ne f(v)$.

Let $K$ be a number field with ring of integers $\mathcal O_K$. Let $\iota$ be a finite index set, and for each $v\in\iota$ let $k_v$ be a finite field. Fix a nonnegative integer $n$. For each $v\in\iota$, let $\chi_v$ be a nontrivial additive character from $k_v$ to the multiplicative monoid of $\mathcal O_K$; thus $\chi_v(a+b)=\chi_v(a)\chi_v(b)$ and $\chi_v(0)=1$, and $\chi_v$ is not identically $1$. Let $P_v$ be the subgroup of $\mathrm{GL}_{n+1}(k_v)$ consisting exactly of the invertible matrices whose last row is the standard last row, namely the row with entries $0$ in columns $0,\ldots,n-1$ and $1$ in column $n$. Let $U_v\le P_v$ be the subgroup consisting exactly of the upper unitriangular matrices in $P_v$, that is, the matrices with all diagonal entries equal to $1$ and all entries strictly below the diagonal equal to $0$.

For a matrix $a$ of size $n+1$, write
\[
\operatorname{supd}(a)=\sum_{i=0}^{n-1} a_{i,i+1}
\]
for its superdiagonal sum. For $h=(h_v)_{v\in\iota}\in\prod_{v\in\iota}P_v$, define
\[
\psi(h)=\prod_{v\in\iota}\chi_v\bigl(\operatorname{supd}(h_v)\bigr),
\]
where the product is taken in the ring of integers $\mathcal O_K$.

<!-- lean: Formalism.EigenvalueLevelCeiling.isMackey_pi_upper_unipotent_prod_character -->
**Theorem (Product Mackey property for the superdiagonal character on a product of mirabolic groups).** Let $K$ be a number field, let $\iota$ be a finite index set, and for each $v\in\iota$ let $k_v$ be a finite field. Let $n$ be a nonnegative integer. For each $v\in\iota$, let $\chi_v$ be a nontrivial additive character from $k_v$ to the multiplicative monoid of the ring of integers $\mathcal O_K$. Let $P_v$ be a subgroup of $\mathrm{GL}_{n+1}(k_v)$ whose elements are exactly the matrices with standard last row, and let $U_v$ be a subgroup of $P_v$ whose elements are exactly the upper unitriangular matrices. Then the function
\[
\psi(h)=\prod_{v\in\iota}\chi_v\left(\sum_{i=0}^{n-1}(h_v)_{i,i+1}\right),\qquad h=(h_v)_{v\in\iota}\in\prod_{v\in\iota}P_v,
\]
is Mackey for the product subgroup $\prod_{v\in\iota}U_v$ in $\prod_{v\in\iota}P_v$.

*Proof.* For each $v\in\iota$, the nontriviality assumption $\chi_v\ne 1$, together with the exact identifications of $P_v$ as the mirabolic subgroup and $U_v$ as the upper unitriangular subgroup, allows the one-factor mirabolic Mackey criterion to be applied to the function
\[
\phi_v(h)=\chi_v\bigl(\operatorname{supd}(h)\bigr),\qquad h\in P_v.
\]
This uses the finiteness of $k_v$ as part of the one-factor criterion. Thus each $\phi_v$ is Mackey for $U_v$ in $P_v$. Since $\iota$ is finite, the product criterion for Mackey functions applies to the family $(\phi_v)_{v\in\iota}$ and shows that the pointwise product
\[
h\mapsto \prod_{v\in\iota}\phi_v(h_v)
\]
is Mackey for $\prod_{v\in\iota}U_v$ in $\prod_{v\in\iota}P_v$. By the definition of $\phi_v$, this product is exactly the displayed function $\psi$. Hence $\psi$ is Mackey for the product subgroup.
