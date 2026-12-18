---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/DiscreteTopologyOfLe.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a monotonicity statement for discreteness of nested integer submodules of a finite-dimensional real inner product space: if \(N\subseteq L\) and \(L\) is discrete in the subspace topology inherited from \(E\), then \(N\) is discrete in its inherited topology. The central idea is that the inclusion \(i:N\to L\) is a continuous injective map into a discrete space, and a continuous injection into a discrete space has discrete domain.

Throughout, \(E\) is a normed additive abelian group equipped with the structure of a finite-dimensional real inner product space. An integer submodule of \(E\) means an additive subgroup closed under integer scalar multiplication. For an integer submodule \(M\subseteq E\), the notation \(M\) also denotes the set of points of \(E\) lying in \(M\), equipped with the subspace topology induced by the norm topology on \(E\). It is discrete if every singleton is open in this subspace topology.

<!-- lean: Formalism.F.discreteTopology_of_le -->
**Theorem 1.** Let \(L\) and \(N\) be integer submodules of \(E\) with \(N\subseteq L\). If \(L\) is discrete in the subspace topology inherited from \(E\), then \(N\) is discrete in the subspace topology inherited from \(E\).

Proof. Let \(i:N\to L\) be the inclusion map, \(i(x)=x\). It is continuous because the open sets of \(L\) are intersections of open sets of \(E\) with \(L\), so their preimages in \(N\) are intersections of the same open sets with \(N\). It is injective because \(N\subseteq L\): if two elements of \(N\) are equal in \(L\), they are the same element of \(N\).

Assume \(L\) is discrete. For \(x\in N\), the singleton \(\{i(x)\}\) is open in \(L\). By continuity of \(i\), its preimage \(i^{-1}(\{i(x)\})\) is open in \(N\). By injectivity, this preimage is exactly \(\{x\}\). Hence every singleton in \(N\) is open, so \(N\) is discrete. \(\square\)
