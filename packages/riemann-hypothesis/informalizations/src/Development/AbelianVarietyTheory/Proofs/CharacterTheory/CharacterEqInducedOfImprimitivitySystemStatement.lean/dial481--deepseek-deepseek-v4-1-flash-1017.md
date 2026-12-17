---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/CharacterEqInducedOfImprimitivitySystemStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is an imprimitivity-system character formula: if an irreducible finite-dimensional representation \(\rho\) of a finite group \(G\) over a characteristic-zero field \(k\) admits a nonzero idempotent endomorphism \(E\) that commutes with a subgroup \(T\) and annihilates all cross terms outside \(T\), then the character of \(\rho\) is induced from a finite-dimensional character of \(T\). The central idea is that \(E\) behaves like a projection onto a \(T\)-stable piece and kills the matrix coefficients coming from elements outside \(T\), so the usual averaging formula for induced characters computes the character of \(\rho\).

**Finite-dimensional characters.** A function \(\psi:T\to k\) is called a finite-dimensional character if there exist a natural number \(n\) and a finite-dimensional representation \(\sigma:T\to \operatorname{GL}_n(k)\) such that \(\psi(t)=\operatorname{tr}\sigma(t)\) for every \(t\in T\).

**Induced functions.** Let \(\widetilde{\psi}:G\to k\) be the extension of \(\psi\) by zero off \(T\), supplied by the imported construction `ext0`. The induced function is
\[
\operatorname{Ind}_T^G\psi(g)
=
\frac{1}{\lvert T\rvert}
\sum_{x\in G}
\widetilde{\psi}(x^{-1}gx),
\qquad g\in G,
\]
where the sum is finite because \(G\) is finite, and \(\lvert T\rvert^{-1}\) is taken in \(k\). Since \(k\) has characteristic zero, \(\lvert T\rvert\) is nonzero in \(k\), so the normalization is defined. The summand vanishes unless \(x^{-1}gx\in T\).

## Theorem

Let \(k\) be a field of characteristic zero, let \(G\) be a finite group, and let \(V\) be a finite-dimensional \(k\)-vector space. Let \(\rho:G\to\operatorname{GL}_k(V)\) be an irreducible representation, let \(T\le G\) be a subgroup, and let \(E\) be a nonzero idempotent \(k\)-linear endomorphism of \(V\). Suppose that
\[
E\rho(t)=\rho(t)E
\qquad\text{for every }t\in T,
\]
and that
\[
E\rho(g)E=0
\qquad\text{for every }g\in G\setminus T.
\]
Here products of endomorphisms are composition, with the right factor applied first; thus \(E\rho(g)E\) sends \(v\) to \(E(\rho(g)(E v))\).

Then there exists a finite-dimensional character \(\psi:T\to k\) such that
\[
\chi_\rho(g)=\operatorname{Ind}_T^G\psi(g)
\qquad\text{for every }g\in G,
\]
where \(\chi_\rho(g)=\operatorname{tr}\rho(g)\) is the character of \(\rho\).

**Proof.** The proof is a direct application of the standard imprimitivity-system character formula. The irreducibility of \(\rho\) and the nonzero idempotence of \(E\) provide the imprimitivity data. The commutation \(E\rho(t)=\rho(t)E\) for \(t\in T\) makes \(E\) compatible with the action of \(T\), so the resulting character is defined on \(T\). The vanishing \(E\rho(g)E=0\) for \(g\notin T\) kills the contributions from elements outside \(T\) in the induced-character average. Finiteness of \(G\) makes the averaging sum finite, characteristic zero makes \(\lvert T\rvert\) invertible in \(k\), and finite-dimensionality of \(V\) ensures that the character is a trace of a finite-dimensional representation. Applying the formula yields a function \(\psi:T\to k\) that is a finite-dimensional character and satisfies the displayed identity for all \(g\in G\).
