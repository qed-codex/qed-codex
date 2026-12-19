---
module: "src/Formalism/ThetaLiftIndependence/ThetaOrbitSums/ChainScalar.lean"
declarations: []
author: "dial481"
writer: "Gemini Helium (High)"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves two basic helper lemmas for the Hilbert-space adjoint of a descending chain of linear maps between finite-dimensional inner product spaces over \(\mathbb{R}\) or \(\mathbb{C}\). Given a sequence of such spaces, linear maps \(T_j\) going down one step in the index, and the composite descending maps \(D_m\), the first lemma gives the one-step recursion \(D_{m+1}^*(x) = T_m^*(D_m^*(x))\) for the adjoint chain acting on any vector \(x\) in the zeroth space. The second lemma shows by induction that if a family of subspaces \(S_j\) satisfies \(T_j^*(S_j) \subseteq S_{j+1}\) for every \(j\), then \(D_m^*(S_0) \subseteq S_m\) for every \(m\). Together, these two facts support the proof of the chain-scalar property, which asserts that if in addition each \(T_j \circ T_j^*\) acts as a scalar \(c_j\) in the ground field on \(S_j\), then \(D_m \circ D_m^*\) acts as \(\prod_{j=0}^{m-1} c_j\) (with the empty product equal to \(1\) when \(m = 0\)) on \(S_0\).

## Background and Notation

Let \(\mathbb{N} = \{0, 1, 2, \ldots\}\) denote the natural numbers, and let \(\mathbb{R}\) and \(\mathbb{C}\) denote the fields of real and complex numbers.

**Descending chain of linear maps.** In full generality, let \(R\) be a commutative semiring, let \((M_j)_{j \in \mathbb{N}}\) be a sequence of \(R\)-modules (i.e., commutative additive monoids equipped with a scalar action of \(R\)), and let \(L = (L_j)_{j \in \mathbb{N}}\) be a family of \(R\)-linear maps \(L_j : M_{j+1} \to M_j\). For each \(m \in \mathbb{N}\), the \(m\)-step *descending chain* map \(\operatorname{down}(L, m) : M_m \to M_0\) is defined recursively by
\[
\operatorname{down}(L, 0) := \operatorname{id}_{M_0},
\qquad
\operatorname{down}(L, m + 1) := \operatorname{down}(L, m) \circ L_m,
\]
where \(\operatorname{id}_{M_0} : M_0 \to M_0\) is the identity linear map on \(M_0\). Explicitly, for \(m \ge 1\), \(\operatorname{down}(L, m) = L_0 \circ L_1 \circ \cdots \circ L_{m-1}\), and for \(m = 0\) it is the identity map on \(M_0\).

**Ground field and inner product spaces.** Throughout the two lemmas below, fix the following data:
- A field \(\mathbb{k}\) that is isometrically isomorphic as a normed field with conjugation to either \(\mathbb{R}\) (with trivial conjugation) or \(\mathbb{C}\) (with complex conjugation); in particular, \(\mathbb{k}\) is complete.
- A sequence \((E_j)_{j \in \mathbb{N}}\) of finite-dimensional inner product spaces over \(\mathbb{k}\). For each \(j \in \mathbb{N}\), write \(\langle \cdot, \cdot \rangle_j : E_j \times E_j \to \mathbb{k}\) for the inner product on \(E_j\), taking it to be conjugate-linear in the first argument and \(\mathbb{k}\)-linear in the second argument, with norm induced by \(\langle \cdot, \cdot \rangle_j\). Because \(\mathbb{k}\) is complete and each \(E_j\) is finite-dimensional over \(\mathbb{k}\), every \(E_j\) is complete (a finite-dimensional Hilbert space), and every \(\mathbb{k}\)-linear map between two spaces in this sequence is automatically continuous.

**Hilbert-space adjoint.** For any indices \(a, b \in \mathbb{N}\) and any \(\mathbb{k}\)-linear map \(A : E_a \to E_b\), there is a unique \(\mathbb{k}\)-linear map \(A^* : E_b \to E_a\), called the *adjoint* of \(A\), satisfying
\[
\langle A p, q \rangle_b = \langle p, A^* q \rangle_a \qquad \text{for all } p \in E_a \text{ and } q \in E_b.
\]
Existence in finite dimensions follows from the Riesz representation theorem (or explicitly by choosing an orthonormal basis of \(E_a\)). Uniqueness follows from positive-definiteness of \(\langle \cdot, \cdot \rangle_a\): if \(z_1, z_2 \in E_a\) satisfy \(\langle p, z_1 \rangle_a = \langle p, z_2 \rangle_a\) for all \(p \in E_a\), then \(\langle p, z_1 - z_2 \rangle_a = 0\) for all \(p \in E_a\); setting \(p = z_1 - z_2\) gives \(\langle z_1 - z_2, z_1 - z_2 \rangle_a = 0\), hence \(z_1 = z_2\).

**Fixed map family and abbreviation.** Given a family \(T = (T_j)_{j \in \mathbb{N}}\) of \(\mathbb{k}\)-linear maps \(T_j : E_{j+1} \to E_j\), write
\[
D_m := \operatorname{down}(T, m) : E_m \longrightarrow E_0
\]
for each \(m \in \mathbb{N}\). Thus \(D_0 = \operatorname{id}_{E_0}\) and \(D_{m+1} = D_m \circ T_m\). Note that the adjoint \(D_m^*\) maps \(E_0\) to \(E_m\), and for each \(j \in \mathbb{N}\) the adjoint \(T_j^*\) maps \(E_j\) to \(E_{j+1}\).

**Subspaces.** A \(\mathbb{k}\)-linear subspace \(S_j\) of \(E_j\) is a subset containing \(0\) and closed under addition and scalar multiplication by \(\mathbb{k}\). No nontriviality, properness, or invariance under \(T_j\) is assumed beyond what is stated in the lemmas.

<!-- lean: Formalism.ThetaLiftIndependence.ChainScalarLemmas.adjoint_downChain_succ_apply -->
**Lemma 1 (One-step recursion for the adjoint chain).** Let \(\mathbb{k}\) and \((E_j)_{j \in \mathbb{N}}\) be as above, and let \(T = (T_j)_{j \in \mathbb{N}}\) be a family of \(\mathbb{k}\)-linear maps \(T_j : E_{j+1} \to E_j\). For every \(m \in \mathbb{N}\) and every \(x \in E_0\),
\[
D_{m+1}^*(x) = T_m^*\bigl(D_m^*(x)\bigr).
\]

*Proof.* By the recursive definition of the descending chain, \(D_{m+1} = D_m \circ T_m : E_{m+1} \to E_0\). We verify that \((D_m \circ T_m)^* = T_m^* \circ D_m^*\). For every \(u \in E_{m+1}\), applying the defining identity of the adjoint three times gives
\[
\begin{aligned}
\langle u, D_{m+1}^*(x) \rangle_{m+1}
&= \langle D_{m+1}(u), x \rangle_0 \\
&= \langle D_m(T_m(u)), x \rangle_0 \\
&= \langle T_m(u), D_m^*(x) \rangle_m \\
&= \langle u, T_m^*(D_m^*(x)) \rangle_{m+1}.
\end{aligned}
\]
Because this holds for all \(u \in E_{m+1}\), uniqueness of the vector representing a conjugate-linear functional via the inner product \(\langle \cdot, \cdot \rangle_{m+1}\) (equivalently, setting \(u = D_{m+1}^*(x) - T_m^*(D_m^*(x))\) and using positive-definiteness) yields \(D_{m+1}^*(x) = T_m^*(D_m^*(x))\). (In the edge case \(m = 0\), we have \(D_0 = \operatorname{id}_{E_0}\) and \(D_1 = \operatorname{id}_{E_0} \circ T_0 = T_0\), and the identity reads \(T_0^*(x) = T_0^*(\operatorname{id}_{E_0}^*(x))\).) \(\square\)

<!-- lean: Formalism.ThetaLiftIndependence.ChainScalarLemmas.mem -->
**Lemma 2 (Subspace stability along the adjoint chain).** Let \(\mathbb{k}\) and \((E_j)_{j \in \mathbb{N}}\) be as above, let \(T = (T_j)_{j \in \mathbb{N}}\) be a family of \(\mathbb{k}\)-linear maps \(T_j : E_{j+1} \to E_j\), and let \(S = (S_j)_{j \in \mathbb{N}}\) be a family of \(\mathbb{k}\)-linear subspaces \(S_j \subseteq E_j\). Assume that for every \(j \in \mathbb{N}\) and every \(v \in S_j\),
\[
T_j^*(v) \in S_{j+1}.
\]
Then for every \(m \in \mathbb{N}\) and every \(x \in S_0\),
\[
D_m^*(x) \in S_m.
\]

*Proof.* We proceed by induction on \(m \in \mathbb{N}\).

*Base case (\(m = 0\)).* By definition, \(D_0 = \operatorname{id}_{E_0}\). Its adjoint is \(\operatorname{id}_{E_0}\) itself: for any \(x \in E_0\) and any \(w \in E_0\),
\[
\langle w, \operatorname{id}_{E_0}^*(x) \rangle_0 = \langle \operatorname{id}_{E_0}(w), x \rangle_0 = \langle w, x \rangle_0 = \langle w, \operatorname{id}_{E_0}(x) \rangle_0,
\]
so positive-definiteness of \(\langle \cdot, \cdot \rangle_0\) implies \(\operatorname{id}_{E_0}^*(x) = \operatorname{id}_{E_0}(x) = x\). Hence if \(x \in S_0\), then \(D_0^*(x) = x \in S_0\).

*Inductive step.* Fix \(m \in \mathbb{N}\) and assume as the inductive hypothesis that \(D_m^*(x) \in S_m\) for every \(x \in S_0\). Given \(x \in S_0\), Lemma 1 gives
\[
D_{m+1}^*(x) = T_m^*\bigl(D_m^*(x)\bigr).
\]
By the inductive hypothesis, \(D_m^*(x) \in S_m\). Applying the stability hypothesis with \(j = m\) and \(v = D_m^*(x)\) yields \(T_m^*(D_m^*(x)) \in S_{m+1}\), and therefore \(D_{m+1}^*(x) \in S_{m+1}\).

By induction, \(D_m^*(x) \in S_m\) holds for all \(m \in \mathbb{N}\) and all \(x \in S_0\). \(\square\)
