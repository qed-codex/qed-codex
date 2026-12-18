---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/FinSup.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves a finite-supremum compactness theorem for submodules lying below a given submodule, under an injectivity-and-discreteness condition on the image of an additive map into a finite-dimensional real inner-product space. The central idea is to transfer the interval of such submodules into the submodule lattice of a discrete subgroup of a finite-dimensional real vector space; that lattice satisfies the ascending chain condition, so every family has a finite subfamily with the same supremum.

<!-- lean: Formalism.HN.finite_supremum_slopes -->
**Theorem (Finite supremum).** Let $R$ be a ring, $V$ a left $R$-module, and $E$ a finite-dimensional real inner-product space. Let $\rho:V\to E$ be an additive homomorphism. Let $L$ be a submodule of $V$ such that $\rho$ is injective on $L$ and the image $Z(L)=\rho(L)$, with its subspace topology from $E$, is discrete. Let $S$ be a set of submodules of $V$, each contained in $L$. Then there exists a finite set $T$ of submodules of $V$ such that $T\subseteq S$ and $\sup S=\sup T$, where the suprema are taken in the complete lattice of $R$-submodules of $V$.

Proof. For any submodule $N$ of $V$, write $Z(N)=\rho(N)=\{\rho(y):y\in N\}$. This is an additive subgroup of $E$, hence a $\mathbb Z$-submodule. If $N\le L$, then $Z(N)\le Z(L)$.

Let $I_L$ be the interval of submodules $N$ with $N\le L$. Define $g:I_L\to\{\text{$\mathbb Z$-submodules of }Z(L)\}$ by $g(N)=Z(N)$ viewed inside $Z(L)$. We claim $g$ is strictly increasing. If $A<B$ in $I_L$, then $A\le B$, so $g(A)\le g(B)$. If $g(A)=g(B)$, choose $y\in B$. Since $B\le L$, the element $\rho(y)$ lies in $Z(L)$, and it belongs to $g(B)=g(A)$; hence there is $a\in A$ with $\rho(a)=\rho(y)$. Now $a,y\in L$ because $A,B\le L$, and $\rho$ is injective on $L$; therefore $a=y$. Thus $y\in A$, so $B\le A$, contradicting $A<B$. Hence $g(A)<g(B)$.

Because $Z(L)$ is a discrete subgroup of the finite-dimensional real vector space $E$, it is a finitely generated free abelian group. Consequently its $\mathbb Z$-submodule lattice satisfies the ascending chain condition. The strictly increasing map $g$ then implies that $I_L$ also satisfies the ascending chain condition: an infinite strictly increasing chain in $I_L$ would map to one in the submodules of $Z(L)$.

The interval $I_L$ is a complete lattice, with suprema computed as in the ambient submodule lattice. In a complete lattice satisfying the ascending chain condition, every subset has a finite subset with the same supremum: choose a maximal finite supremum, and if it were smaller than the supremum of the subset, adjoining one more element would give a strictly larger finite supremum. Apply this to the subset $S_L=\{N\in I_L:N\in S\}$; it is a subset because every member of $S$ is contained in $L$. We obtain a finite $F\subseteq S_L$ with $\sup_{I_L} S_L=\sup_{I_L} F$. Let $T$ be the finite set of underlying submodules of $V$ belonging to $F$; then $T\subseteq S$. Let $U=\sup T$ in the full submodule lattice. Since every member of $T$ lies in $I_L$, we have $U\le L$, and $U$ is the underlying submodule of $\sup_{I_L} F$. Likewise, since every member of $S$ is at most $L$, the supremum $\sup S$ is at most $L$ and is the underlying submodule of $\sup_{I_L} S_L$. Therefore $\sup S=U=\sup T$. This proves the theorem.
