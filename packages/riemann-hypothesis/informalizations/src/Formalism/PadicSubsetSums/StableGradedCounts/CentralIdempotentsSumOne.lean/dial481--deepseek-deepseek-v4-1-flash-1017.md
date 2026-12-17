---
module: "src/Formalism/PadicSubsetSums/StableGradedCounts/CentralIdempotentsSumOne.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the group-algebra identity
\[
\sum_{i\in I} e_{\rho_i}=1,
\]
where the \(e_{\rho_i}\) are the central idempotents attached to a complete set of pairwise non-isomorphic strongly irreducible finite-dimensional complex representations of a finite group. The central idea is Schur’s lemma and character orthogonality: the central idempotent of one irreducible representation acts as the identity on equivalent irreducible representations and as zero on non-equivalent ones. Summing over a complete set therefore gives the identity on every simple module, and semisimplicity of the complex group algebra upgrades this to the identity in the group algebra itself.

## Definitions

Let \(G\) be a finite group and let \(\rho\) be a finite-dimensional complex representation of \(G\) on a vector space \(V\). Let
\[
\chi_\rho(g)=\operatorname{tr}\bigl(\rho(g)\bigr)
\]
be its character. The central idempotent attached to \(\rho\) is the element of the complex group algebra \(\mathbb C[G]\) given by
\[
e_\rho
=
\sum_{g\in G}
\left(\frac{\dim_{\mathbb C}V}{|G|}\,\chi_\rho(g^{-1})\right) g.
\]
The group algebra acts on \(V\) by linear extension of the representation.

A complex representation \(\theta\) of a group \(\Gamma\) on a vector space \(U\) will be called strongly irreducible if \(U\) is nontrivial and every complex subspace \(Z\subseteq U\) that is invariant under every \(\theta(\gamma)\) is either \(0\) or \(U\).

## Lemma 1: Irreducibility in invariant-subspace form

Let \(\Gamma\) be a group, let \(U\) be a complex vector space, and let \(\theta\) be a representation of \(\Gamma\) on \(U\). If \(\theta\) is irreducible in the usual sense—nontrivial and having no proper nonzero subrepresentations—then \(\theta\) is strongly irreducible.

Indeed, let \(Z\subseteq U\) be a complex subspace invariant under every \(\theta(\gamma)\). Then \(Z\) is a subrepresentation of \(\theta\), so irreducibility gives \(Z=0\) or \(Z=U\), while nontriviality of \(U\) follows from the irreducibility of \(\theta\).

## Lemma 2: Action of a central idempotent

Let \(H\) be a finite group. Let \(\alpha\) and \(\beta\) be finite-dimensional complex representations of \(H\) on vector spaces \(P\) and \(Q\), respectively, and assume both are strongly irreducible. Let \(e_\alpha\) be the central idempotent of \(\alpha\). Then the endomorphism of \(Q\) obtained by applying the algebra homomorphism extending \(\beta\) to \(e_\alpha\) is
\[
\beta(e_\alpha)=
\begin{cases}
I_Q, & \text{if }\alpha\cong\beta,\\
0, & \text{if }\alpha\not\cong\beta.
\end{cases}
\]
Here \(\alpha\cong\beta\) means that there is a complex-linear isomorphism intertwining the two actions.

Proof. Put
\[
\lambda_0=\frac{\dim_{\mathbb C}P}{|H|},
\qquad
u=\sum_{h\in H}\lambda_0\,\chi_\alpha(h^{-1})\,\beta(h)\in \operatorname{End}_{\mathbb C}(Q).
\]
Since \(\chi_\alpha\) is a class function, the endomorphism \(u\) commutes with every \(\beta(k)\), \(k\in H\). The representation \(\beta\) is irreducible, and the field is \(\mathbb C\), so Schur’s lemma implies that \(u\) is a scalar endomorphism:
\[
u=\mu I_Q
\]
for some \(\mu\in\mathbb C\).

Taking traces gives
\[
\mu\dim_{\mathbb C}Q
=
\lambda_0
\sum_{h\in H}
\chi_\alpha(h^{-1})\chi_\beta(h).
\]
By character orthogonality for irreducible complex representations of a finite group, the sum on the right equals \(|H|\) when \(\alpha\cong\beta\), and equals \(0\) when \(\alpha\not\cong\beta\).

If \(\alpha\cong\beta\), then \(\dim_{\mathbb C}P=\dim_{\mathbb C}Q\), so
\[
\mu\dim_{\mathbb C}Q
=
\frac{\dim_{\mathbb C}P}{|H|}\,|H|
=
\dim_{\mathbb C}P
=
\dim_{\mathbb C}Q.
\]
Because \(Q\) is nontrivial, \(\dim_{\mathbb C}Q\neq 0\), hence \(\mu=1\). If \(\alpha\not\cong\beta\), then the sum is \(0\), so \(\mu\dim_{\mathbb C}Q=0\), and again \(\dim_{\mathbb C}Q\neq 0\), hence \(\mu=0\). Therefore \(u=I_Q\) in the equivalent case and \(u=0\) in the non-equivalent case. Since \(u=\beta(e_\alpha)\), the lemma follows.

The hypotheses used here are: finiteness of \(H\) to make the sum finite and \(|H|\neq0\); finite-dimensionality of \(P\) and \(Q\) to take traces and dimensions; strong irreducibility of \(\beta\) for Schur’s lemma and of both representations for character orthogonality; nontriviality of \(Q\) to divide by \(\dim_{\mathbb C}Q\); and the complex field for Schur’s lemma and character orthogonality.

## Theorem: Sum of central idempotents

Let \(K\) be a finite group, let \(I\) be a finite index set, and for each \(i\in I\) let \(\rho_i\) be a finite-dimensional complex representation of \(K\) on a vector space \(U_i\). Assume each \(\rho_i\) is strongly irreducible. Assume also:

1. Pairwise non-isomorphism: if \(\rho_i\cong\rho_j\), then \(i=j\).
2. Completeness: every strongly irreducible finite-dimensional complex representation \(\tau\) of \(K\) on a vector space \(X\) is equivalent to some \(\rho_i\).

Then, in the complex group algebra \(\mathbb C[K]\),
\[
\sum_{i\in I} e_{\rho_i}=1.
\]

Proof. Let
\[
z=\sum_{i\in I} e_{\rho_i}\in \mathbb C[K].
\]
The standard central-idempotent calculation shows that each \(e_{\rho_i}\) is central in \(\mathbb C[K]\); hence their sum \(z\) is central.

We first show that \(z\) acts as the identity on every strongly irreducible finite-dimensional complex representation. Let \(\tau\) be such a representation on \(X\). By completeness, there is some \(i_0\in I\) with \(\tau\cong\rho_{i_0}\). For each \(i\in I\), Lemma 2 applied to \(\rho_i\) and \(\tau\) gives
\[
\tau(e_{\rho_i})=
\begin{cases}
I_X, & \text{if }\rho_i\cong\tau,\\
0, & \text{if }\rho_i\not\cong\tau.
\end{cases}
\]
Since \(\tau\cong\rho_{i_0}\) and the \(\rho_i\) are pairwise non-isomorphic, the only index for which \(\rho_i\cong\tau\) is \(i=i_0\). Therefore
\[
\tau(z)=\sum_{i\in I}\tau(e_{\rho_i})=I_X.
\]

Now let \(A=\mathbb C[K]\). Since \(K\) is finite and the field has characteristic zero, Maschke’s theorem makes \(A\) semisimple; equivalently, \(A\) is the sum of its simple left submodules. Consider
\[
N=\{x\in A: zx=x\}.
\]
Because \(z\) is central, \(N\) is a left ideal: if \(x\in N\) and \(a\in A\), then
\[
z(ax)=(za)x=(az)x=a(zx)=ax.
\]
Let \(S\subseteq A\) be a simple left submodule. The action of \(K\) on \(S\) is irreducible in the usual sense, hence strongly irreducible by Lemma 1. Since \(K\) is finite, \(A\) is finite-dimensional over \(\mathbb C\), so \(S\) is finite-dimensional. The action property proved above therefore gives \(z x=x\) for every \(x\in S\). Thus \(S\subseteq N\).

Every simple submodule is contained in \(N\), and the simple submodules span \(A\) by semisimplicity. Hence \(N=A\). In particular \(1\in N\), so \(z\cdot1=1\), that is, \(z=1\). Therefore
\[
\sum_{i\in I} e_{\rho_i}=1
\]
in \(\mathbb C[K]\), as claimed. The proof uses finiteness of \(K\) for Maschke’s theorem and finite-dimensionality of the group algebra, finiteness of \(I\) for the finite sum, pairwise non-isomorphism and completeness to isolate the unique equivalent summand, and Lemma 2 for the action of each central idempotent on irreducible representations.
