---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldOfRepresentation.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result of this module is that any finite-dimensional representation over a field \(K\), after extending scalars to a field \(L\) equipped with a \(K\)-algebra structure, produces a character over \(L\); moreover, if the original representation is irreducible, then the resulting character is irreducible over \(L\). The central device is transport of a representation across a \(K\)-linear isomorphism: characters are unchanged because trace is invariant under conjugation, and irreducibility is unchanged because the lattices of subrepresentations are canonically isomorphic.

Throughout, let \(K\) be a field, \(G\) a group, and \(V,W\) vector spaces over \(K\). A representation \(\rho\) of \(G\) on \(V\) assigns to each \(g\in G\) a \(K\)-linear automorphism \(\rho(g)\) of \(V\). When \(V\) is finite-dimensional, the character of \(\rho\) is the function \(\chi_\rho(g)=\operatorname{tr}(\rho(g))\). A subrepresentation is a \(K\)-subspace invariant under every \(\rho(g)\). We say \(\rho\) is irreducible when its lattice of subrepresentations is simple; equivalently, in the usual nonzero setting, there is no invariant subspace other than \(0\) and the whole space.

Given a \(K\)-linear isomorphism \(e:V\to W\), define the transported representation \(\rho^e\) of \(G\) on \(W\) by conjugation:
\[
\rho^e(g)(w)=e\bigl(\rho(g)(e^{-1}(w))\bigr)
\]
for \(g\in G\) and \(w\in W\). Equivalently, \(\rho^e(g)=e\circ \rho(g)\circ e^{-1}\). This is a representation of \(G\) on \(W\), and the displayed formula is its defining action.

**Lemma (character invariance).** Assume \(V\) and \(W\) are finite-dimensional over \(K\). For every \(g\in G\),
\[
\chi_{\rho^e}(g)=\chi_\rho(g).
\]
Indeed, \(\rho^e(g)\) is conjugate to \(\rho(g)\) by the linear isomorphism \(e\), and trace is invariant under conjugation: by the cyclic property of trace, \(\operatorname{tr}(e\circ \rho(g)\circ e^{-1})=\operatorname{tr}(\rho(g))\). Finite-dimensionality is used here so that these traces are defined.

**Lemma (subrepresentation lattice).** For any representation \(\rho\) on \(V\) and any \(K\)-linear isomorphism \(e:V\to W\), the map
\[
S\longmapsto e^{-1}(S)
\]
is an order isomorphism from the subrepresentations of \(\rho^e\) on \(W\) to the subrepresentations of \(\rho\) on \(V\). Its inverse sends a subrepresentation \(T\subseteq V\) to \(e(T)\subseteq W\).

To see invariance, if \(S\subseteq W\) is stable under every \(\rho^e(g)\) and \(v\in e^{-1}(S)\), then
\[
e(\rho(g)v)=\rho^e(g)(e v)\in S,
\]
so \(\rho(g)v\in e^{-1}(S)\). Conversely, if \(T\subseteq V\) is stable under every \(\rho(g)\) and \(w=e(t)\in e(T)\), then
\[
\rho^e(g)(w)=e(\rho(g)t)\in e(T).
\]
Inclusions are carried to inclusions and reflected because \(e\) is a bijection, so the two subrepresentation lattices are order-isomorphic.

**Corollary (irreducibility is transported).** If \(\rho\) is irreducible, then \(\rho^e\) is irreducible. This follows immediately from the order isomorphism of subrepresentation lattices: simplicity of one lattice is equivalent to simplicity of the other.

Now let \(L\) be a field with a \(K\)-algebra structure, and let \(\alpha:K\to L\) be the structure map. For a finite-dimensional representation \(\rho\) of \(G\) on \(V\) over \(K\), define
\[
(\alpha_*\chi_\rho)(g)=\alpha(\chi_\rho(g)).
\]
A function \(\psi:G\to L\) is called a character over \(L\) if there exist a natural number \(n\) and a representation \(\sigma\) of \(G\) on the coordinate space \(K^n\) such that
\[
\psi(g)=\alpha(\chi_\sigma(g))
\]
for all \(g\in G\). It is called an irreducible character over \(L\) if, in addition, \(\sigma\) can be chosen irreducible.

**Theorem (extension of characters).** Let \(K\) and \(L\) be fields, let \(L\) be a \(K\)-algebra, let \(G\) be a group, let \(V\) be a finite-dimensional \(K\)-vector space, and let \(\rho\) be a representation of \(G\) on \(V\). Then the function \(g\mapsto \alpha(\chi_\rho(g))\) is a character over \(L\). If \(\rho\) is irreducible, then this function is an irreducible character over \(L\).

Indeed, choose a \(K\)-basis of \(V\) and let \(n=\dim_K V\). The basis gives a \(K\)-linear isomorphism \(e:V\to K^n\). Transporting \(\rho\) across \(e\) gives a representation \(\rho^e\) of \(G\) on \(K^n\). By character invariance, \(\chi_{\rho^e}(g)=\chi_\rho(g)\) for all \(g\), hence
\[
\alpha(\chi_\rho(g))=\alpha(\chi_{\rho^e}(g)).
\]
Thus \(\rho^e\) witnesses that the given function is a character over \(L\). If \(\rho\) is irreducible, the corollary above shows that \(\rho^e\) is irreducible, so the same representation witnesses that the character is irreducible over \(L\). Finite-dimensionality of \(V\) is used precisely to choose the basis and identify \(V\) with \(K^n\); the \(K\)-algebra structure on \(L\) supplies the map \(\alpha\); and irreducibility of \(\rho\) is used only for the second assertion.
