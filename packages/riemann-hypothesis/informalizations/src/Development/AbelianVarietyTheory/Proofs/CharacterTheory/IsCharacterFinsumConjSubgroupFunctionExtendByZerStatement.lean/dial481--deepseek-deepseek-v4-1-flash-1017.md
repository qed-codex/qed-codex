---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterFinsumConjSubgroupFunctionExtendByZerStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(K\) and \(L\) be fields, with \(L\) a \(K\)-algebra, and let \(a:K\to L\) be the structure map. For a group \(\Gamma\), call a function \(\varphi:\Gamma\to L\) a \(K\)-character if there exist a natural number \(n\) and a finite-dimensional \(K\)-linear representation \(\rho\) of \(\Gamma\) on \(K^n\) such that
\[
\varphi(\gamma)=a\bigl(\operatorname{tr}\rho(\gamma)\bigr)
\]
for every \(\gamma\in\Gamma\).

The main result is the standard induction theorem for characters. Let \(G\) be a finite group, let \(H\le G\) be a subgroup, and let \(\psi:H\to L\) be a \(K\)-character. Extend \(\psi\) by zero to a function \(\dot\psi:G\to L\), so that \(\dot\psi(y)=\psi(y)\) for \(y\in H\) and \(\dot\psi(y)=0\) for \(y\notin H\). For each coset \(C\) of \(H\) in \(G\), choose a representative \(x_C\in G\), and define
\[
\Phi(g)=\sum_{C\in G/H}\dot\psi\bigl(x_C^{-1}gx_C\bigr),
\qquad g\in G.
\]
Then \(\Phi\) is a \(K\)-character of \(G\) with values in \(L\), where \(G/H\) denotes the finite set of left cosets of \(H\) in \(G\).

**Lemma (character induction).** Let \(G\) be a finite group, \(H\le G\), and let \(\psi:H\to L\) be a \(K\)-character. For a fixed choice of coset representatives \(x_C\), the function
\[
\Phi(g)=\sum_{C\in G/H}\dot\psi\bigl(x_C^{-1}gx_C\bigr)
\]
is a \(K\)-character of \(G\).

**Theorem.** The module records exactly the induction lemma above for the chosen representatives of the cosets of \(H\) in \(G\). Consequently, the function
\[
g\longmapsto \sum_{C\in G/H}\dot\psi\bigl(x_C^{-1}gx_C\bigr)
\]
is a \(K\)-character of the finite group \(G\) with values in \(L\).

Proof. Since \(\psi\) is a \(K\)-character of \(H\), choose a finite-dimensional \(K\)-representation \(\sigma\) of \(H\) on \(W = K^n\) whose character is \(\psi\) (so \(\psi(h)=a(\operatorname{tr}_K \sigma(h))\) for all \(h\in H\)). Form the induced representation of \(G\) on the space of functions \(G/H \to W\), where \(g \in G\) acts on the \(C\)-component by applying the \(H\)-action of the coset cocycle \(x_C^{-1} g x_{g^{-1}C} \in H\) to the \(g^{-1}C\)-component. Because \(G\) is finite, this induced space is finite-dimensional and the sum over \(G/H\) is finite. Computing the trace of the block-permutation operator for \(g\in G\) yields a contribution \(\operatorname{tr}_K \sigma(x_C^{-1}gx_C)\) from each coset \(C\) fixed by \(g^{-1}\)—that is, exactly when \(x_C^{-1}gx_C\in H\)—and \(0\) from all other cosets. Applying the algebra map \(a:K\to L\) transports the \(K\)-valued trace to the \(L\)-valued function \(\Phi\), showing that \(\Phi\) is a \(K\)-character of \(G\).
