---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/ExistsCharacterEigenvectorOfCommutingRepresentat.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves two closely related simultaneous eigenvector theorems. The first gives a common eigenvector for an arbitrary commuting family of linear endomorphisms of a finite-dimensional nonzero vector space over an algebraically closed field. The second refines this, for a commuting group representation, to a common eigenvector on which the group acts by a multiplicative character. The central idea is that once a nonzero common eigenvector is known, the scalar by which each operator acts on it is unique, and the multiplicativity of the representation forces these scalars to define a character.

**Lemma (common eigenvector for a commuting family).** Let \(L\) be an algebraically closed field, let \(V\) be a finite-dimensional nonzero \(L\)-vector space, let \(I\) be an arbitrary index set, and let \(T_i : V \to V\) be \(L\)-linear endomorphisms indexed by \(I\). If \(T_i T_j = T_j T_i\) for all \(i,j \in I\), then there exists a nonzero vector \(v \in V\) such that for every \(i \in I\) there is a scalar \(\alpha_i \in L\) satisfying
\[
T_i v = \alpha_i v.
\]
The proof is a direct application of the imported result `GlobalTheory.UnimodularLatticeLemma.main`. In particular, the algebraic closedness of \(L\), the finite dimensionality and nontriviality of \(V\), and the pairwise commutation of the endomorphisms are precisely the hypotheses used to obtain the common eigenvector.

**Theorem (common character eigenvector for a commuting representation).** Let \(L\) be an algebraically closed field, let \(B\) be a group, let \(W\) be a finite-dimensional nonzero \(L\)-vector space, and let \(\rho : B \to \operatorname{End}_L(W)\) be a representation. Assume that
\[
\rho(a)\rho(b) = \rho(b)\rho(a)
\]
for all \(a,b \in B\). Then there exist a multiplicative character \(\chi : B \to L^\times\) and a nonzero vector \(w \in W\) such that
\[
\rho(b)w = \chi(b)w
\]
for every \(b \in B\).

For the proof, apply the preceding lemma to the commuting family of endomorphisms \(\{\rho(b)\}_{b\in B}\). This gives a nonzero vector \(w \in W\) and, for each \(b\in B\), a scalar \(\beta_b \in L\) such that \(\rho(b)w=\beta_b w\). Since \(w\neq 0\), the scalar multiplication map \(c\mapsto cw\) is injective, so each scalar \(\beta_b\) is uniquely determined by the action of \(\rho(b)\) on \(w\).

The identity element satisfies \(\rho(1)w=w\), while also \(\rho(1)w=\beta_1 w\); injectivity of \(c\mapsto cw\) gives \(\beta_1=1\). For \(a,b\in B\), the representation property and \(L\)-linearity give
\[
\rho(ab)w
= \rho(a)\rho(b)w
= \rho(a)(\beta_b w)
= \beta_b \rho(a)w
= \beta_b \beta_a w.
\]
On the other hand, \(\rho(ab)w=\beta_{ab}w\). Hence
\[
\beta_{ab}=\beta_b\beta_a=\beta_a\beta_b,
\]
where the final equality uses commutativity of the field \(L\). Thus \(b\mapsto \beta_b\) is a unital multiplicative map from \(B\) to \(L\). Since \(B\) is a group, for every \(b\in B\),
\[
\beta_b \beta_{b^{-1}} = \beta_{bb^{-1}} = \beta_1 = 1,
\]
so \(\beta_b\neq 0\). Therefore this map takes values in \(L^\times\) and defines a character \(\chi : B \to L^\times\). The original equations now become \(\rho(b)w=\chi(b)w\) for all \(b\in B\).

The hypotheses are used as follows: algebraic closedness, finite dimensionality, nontriviality, and commutation are used to obtain the common eigenvector; the nonzero vector \(w\) is used for injectivity of scalar multiplication; the group structure is used to obtain the identity and inverse relations ensuring that the eigenvalues are nonzero; commutativity of \(L\) matches the multiplicative order in the character; and the representation property is used to expand \(\rho(ab)\).
