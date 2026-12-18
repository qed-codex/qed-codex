---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/MuMaxAttained.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module establishes two basic facts about the integer rank of discrete additive subgroups of a finite-dimensional real inner product space. The main results are that a nonzero such subgroup has positive integer rank, and that integer rank is monotone with respect to inclusion. The proofs reduce these statements to standard linear-algebra facts: a nontrivial finite-dimensional torsion-free module over the integers has positive dimension, and an injective linear map into a finite-dimensional module cannot increase dimension.

Throughout, $E$ is a finite-dimensional real inner product space, equipped with the norm topology induced by the inner product. An additive subgroup of $E$ is the same thing as a module over the ring of integers $\mathbb Z$. For an additive subgroup of $E$, its integer rank, denoted $\operatorname{rk}$, is its dimension as a module over $\mathbb Z$. The topology on a subgroup is the subspace topology inherited from $E$; saying that a subgroup is discrete means that this subspace topology is discrete.

<!-- lean: Formalism.F.att_rk_pos -->
**Theorem 1 (Positive rank of a nonzero discrete subgroup).** Let $N$ be an additive subgroup of $E$. Suppose the subspace topology on $N$ is discrete. If $N \neq \{0\}$, then $\operatorname{rk}(N) > 0$.

Proof. Since $N$ is nonzero, it contains a nonzero vector, so $N$ is a nontrivial $\mathbb Z$-module. As a subgroup of a real vector space, $N$ is torsion-free over $\mathbb Z$. The discreteness of $N$ in the finite-dimensional real vector space $E$ makes $N$ finite-dimensional over $\mathbb Z$. In a torsion-free module over $\mathbb Z$, any nonzero element is linearly independent over $\mathbb Z$, so the dimension is at least one; since $N$ is finite-dimensional, its integer rank is positive. Hence $\operatorname{rk}(N) > 0$.

<!-- lean: Formalism.F.att_rk_le -->
**Theorem 2 (Monotonicity of rank under inclusion).** Let $N$ and $L$ be additive subgroups of $E$ with $N \subseteq L$. Suppose the subspace topology on $L$ is discrete. Then $\operatorname{rk}(N) \le \operatorname{rk}(L)$.

Proof. The inclusion map from $N$ to $L$ is an injective $\mathbb Z$-linear map. Its image is a submodule of $L$ isomorphic to $N$. The discreteness of $L$ in the finite-dimensional real vector space $E$ makes $L$ finite-dimensional over $\mathbb Z$. Therefore the image is a finite-dimensional submodule of $L$, and its dimension is at most the dimension of $L$. Since the image is isomorphic to $N$, we obtain $\operatorname{rk}(N) \le \operatorname{rk}(L)$.
