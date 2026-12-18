---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/SlopeLeMuMaxOf.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central idea of this module is that a uniform boundedness assumption on slope sets turns the supremal slope into an upper bound and makes it monotone under inclusion. The module proves the two implications from this boundedness hypothesis; it does not prove the boundedness hypothesis itself.

Let \(E\) be a finite-dimensional real inner product space, regarded as a normed additive group. For a \(\mathbb{Z}\)-submodule \(M\subseteq E\), let \(\operatorname{rk}(M)\) denote its rank as a \(\mathbb{Z}\)-module. If \(M\) is discrete in the subspace topology inherited from \(E\), its covolume is
\[
\operatorname{covol}(M)=\sqrt{\det\bigl(\langle b_i,b_j\rangle\bigr)_{1\le i,j\le \operatorname{rk}(M)}},
\]
where \((b_i)\) is a \(\mathbb{Z}\)-basis of \(M\) (with \(\operatorname{covol}(\bot)=1\) for the zero submodule \(\bot=\{0\}\)); if \(M\) is not discrete, \(\operatorname{covol}(M)=0\). Its degree is \(\deg(M)=-\log\operatorname{covol}(M)\), and its slope is
\[
\operatorname{slope}(M)=\frac{\deg(M)}{\operatorname{rk}(M)}.
\]
For a \(\mathbb{Z}\)-submodule \(L\subseteq E\), define
\[
\operatorname{slopes}(L)
=
\{\operatorname{slope}(M)\mid M\le L,\ M\ne\bot\},
\]
where \(\bot\) is the zero submodule, and define
\[
\operatorname{muMax}(L)=\sup \operatorname{slopes}(L).
\]
Thus \(\operatorname{slopes}(L)\) is the set of slopes of all nonzero \(\mathbb{Z}\)-submodules of \(L\), and \(\operatorname{muMax}(L)\) is its supremum.

The boundedness hypothesis is the following: for every finite-dimensional real inner product space \(E\) and every \(\mathbb{Z}\)-submodule \(L\subseteq E\) whose subspace topology is discrete, the set \(\operatorname{slopes}(L)\) is bounded above. The first result below says that under this hypothesis, every nonzero submodule \(N\le L\) has slope at most \(\operatorname{muMax}(L)\). The second says that \(\operatorname{muMax}\) is monotone with respect to inclusion: if \(N\le L\) and \(N\ne\bot\), then \(\operatorname{muMax}(N)\le\operatorname{muMax}(L)\).

<!-- lean: Formalism.F.slopeLeMuMax_of -->
**Theorem 1 (Slope bounded by the supremal slope).** Assume the boundedness hypothesis above. Let \(E\) be a finite-dimensional real inner product space, let \(L\subseteq E\) be a \(\mathbb{Z}\)-submodule whose subspace topology is discrete, and let \(N\subseteq L\) be a nonzero \(\mathbb{Z}\)-submodule. Then
\[
\operatorname{slope}(N)\le \operatorname{muMax}(L).
\]

**Proof.** Since \(L\) is discrete, the boundedness hypothesis applied to \(E\) and \(L\) gives that \(\operatorname{slopes}(L)\) is bounded above. Because \(N\le L\) and \(N\ne\bot\), the slope \(\operatorname{slope}(N)\) belongs to \(\operatorname{slopes}(L)\). We use the standard supremum fact that if a set of real numbers is bounded above, then every element of the set is at most its supremum. Applying this to the bounded-above set \(\operatorname{slopes}(L)\) and its element \(\operatorname{slope}(N)\) gives
\[
\operatorname{slope}(N)\le \sup \operatorname{slopes}(L)=\operatorname{muMax}(L).
\]
Here the discreteness of \(L\) is used to invoke the boundedness hypothesis, the inclusion \(N\le L\) and the nonzero condition \(N\ne\bot\) are used to place \(\operatorname{slope}(N)\) in \(\operatorname{slopes}(L)\), and the boundedness of \(\operatorname{slopes}(L)\) is used to make the supremum an upper bound. \(\square\)

<!-- lean: Formalism.F.muMaxMono_of -->
**Theorem 2 (Monotonicity of the supremal slope).** Assume the boundedness hypothesis above. Let \(E\) be a finite-dimensional real inner product space, let \(L\subseteq E\) be a \(\mathbb{Z}\)-submodule whose subspace topology is discrete, and let \(N\subseteq L\) be a nonzero \(\mathbb{Z}\)-submodule. Then
\[
\operatorname{muMax}(N)\le \operatorname{muMax}(L).
\]

**Proof.** Since \(L\) is discrete, the boundedness hypothesis applied to \(E\) and \(L\) gives that \(\operatorname{slopes}(L)\) is bounded above. Because \(N\ne\bot\), the slope \(\operatorname{slope}(N)\) belongs to \(\operatorname{slopes}(N)\), so \(\operatorname{slopes}(N)\) is nonempty. Moreover, \(\operatorname{slopes}(N)\subseteq\operatorname{slopes}(L)\): if an element of \(\operatorname{slopes}(N)\) has the form \(\operatorname{slope}(M)\) for some nonzero \(\mathbb{Z}\)-submodule \(M\le N\), then \(M\le N\le L\), so \(\operatorname{slope}(M)\in\operatorname{slopes}(L)\).

We use the standard supremum comparison fact that if a set \(B\) of real numbers is bounded above, a set \(A\) is nonempty, and \(A\subseteq B\), then \(\sup A\le\sup B\). Applying this with \(A=\operatorname{slopes}(N)\) and \(B=\operatorname{slopes}(L)\) gives
\[
\operatorname{muMax}(N)
=
\sup \operatorname{slopes}(N)
\le
\sup \operatorname{slopes}(L)
=
\operatorname{muMax}(L).
\]
Here the discreteness of \(L\) is used to obtain boundedness of \(\operatorname{slopes}(L)\), the condition \(N\ne\bot\) is used to make \(\operatorname{slopes}(N)\) nonempty, and the inclusion \(N\le L\) is used to prove \(\operatorname{slopes}(N)\subseteq\operatorname{slopes}(L)\). \(\square\)
