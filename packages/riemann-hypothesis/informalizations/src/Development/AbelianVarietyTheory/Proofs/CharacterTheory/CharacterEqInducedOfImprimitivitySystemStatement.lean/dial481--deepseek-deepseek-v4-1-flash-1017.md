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

**Proof.** Set \(W = \operatorname{im}(E) \subseteq V\). Since \(E^2 = E\), the endomorphism \(E\) acts as the identity on \(W\). Because \(E\rho(t)=\rho(t)E\) for all \(t\in T\), the subspace \(W\) is \(T\)-invariant: if \(w=Ev\in W\), then \(\rho(t)w=\rho(t)Ev=E(\rho(t)v)\in W\). Hence \(\rho|_T\) restricts to a finite-dimensional representation \(\sigma\) of \(T\) on \(W\).

Define \(\psi : T \to k\) by \(\psi(t) = \operatorname{tr}_V(\rho(t)E)\). For each \(t\in T\), the endomorphism \(\rho(t)E = E\rho(t)\) has image contained in \(W\) and restricts to \(\sigma(t)\) on \(W\), so \(\operatorname{tr}_V(\rho(t)E) = \operatorname{tr}_W(\sigma(t))\). Choosing a basis of \(W\) identifies \(W \cong k^{\dim W}\), so \(\psi\) is a finite-dimensional character of \(T\).

Next, we verify that \(\widetilde{\psi}(h) = \operatorname{tr}_V(\rho(h)E)\) for every \(h\in G\). For \(h\in T\) this holds by definition. For \(h\notin T\), using \(E^2=E\), cyclicity of trace, and \(E\rho(h)E=0\), we obtain
\[
\operatorname{tr}_V(\rho(h)E) = \operatorname{tr}_V(\rho(h)E^2) = \operatorname{tr}_V(E\rho(h)E) = \operatorname{tr}_V(0) = 0 = \widetilde{\psi}(h).
\]

Consider the endomorphism
\[
S = \sum_{x\in G} \rho(x)E\rho(x)^{-1} \in \operatorname{End}_k(V).
\]
For any \(g\in G\), reindexing by \(y=gx\) (so \(\rho(y)^{-1}\rho(g) = \rho(x)^{-1}\)) gives
\[
\rho(g)S = \sum_{x\in G}\rho(gx)E\rho(x)^{-1} = \sum_{y\in G}\rho(y)E\rho(y)^{-1}\rho(g) = S\rho(g).
\]
Moreover, \(SE = \sum_{x\in G}\rho(x)E\rho(x^{-1})E\). If \(x\in T\), then \(\rho(x)E=E\rho(x)\), so \(\rho(x)E\rho(x^{-1})E = E\rho(x)\rho(x^{-1})E = E^2 = E\). If \(x\notin T\), then \(x^{-1}\notin T\), so \(E\rho(x^{-1})E = 0\) and hence \(\rho(x)E\rho(x^{-1})E = 0\). Therefore \(SE = \lvert T\rvert E\).

Put \(D = S - \lvert T\rvert\operatorname{id}_V\). Then \(D\) commutes with \(\rho(g)\) for every \(g\in G\), so \(\ker D\) is a \(G\)-subrepresentation of \(V\). Since \(DE = SE - \lvert T\rvert E = 0\), we have \(\operatorname{im}(E)\subseteq \ker D\). Because \(E\neq 0\), it follows that \(\ker D\neq \{0\}\). By irreducibility of \(\rho\), we must have \(\ker D = V\), so \(D=0\) and thus \(S = \lvert T\rvert\operatorname{id}_V\).

Finally, for any \(g\in G\), cyclicity of trace yields
\[
\begin{aligned}
\lvert T\rvert\chi_\rho(g)
&= \operatorname{tr}_V(\rho(g)S)
= \sum_{x\in G}\operatorname{tr}_V\bigl((\rho(g)\rho(x)E)\rho(x)^{-1}\bigr) \\
&= \sum_{x\in G}\operatorname{tr}_V\bigl(\rho(x^{-1}gx)E\bigr)
= \sum_{x\in G}\widetilde{\psi}(x^{-1}gx).
\end{aligned}
\]
Since \(\operatorname{char}(k)=0\) and \(\lvert T\rvert\ge 1\), we have \(\lvert T\rvert\neq 0\) in \(k\). Multiplying by \(\lvert T\rvert^{-1}\) gives \(\chi_\rho(g) = \operatorname{Ind}_T^G\psi(g)\) for all \(g\in G\).
