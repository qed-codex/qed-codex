---
module: "src/ReciprocityTheory/BasicDefinitions/ExistsUnique.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is purely definitional: it introduces the vocabulary of complete Noetherian local algebras with residue-field surjectivity, finite patterns controlling matrix support, residual and lifted representations, a pushforward operation on representations, a universal lifting property, and a finiteness condition for continuous homomorphisms from open subgroups. No theorems are proved.

For a natural number \(m\), write \(I_m=\{1,\dots,m\}\). For a commutative ring \(K\), write \(\mathrm{Mat}_m(K)\) for the ring of \(m\times m\) matrices over \(K\), and write \(\mathrm{GL}_m(K)\) for the group of invertible \(m\times m\) matrices over \(K\). For a local ring \(R\), write \(\mathfrak m_R\) for its maximal ideal and \(k_R=R/\mathfrak m_R\) for its residue field.

<!-- lean: ReciprocityTheory.Def.IsCNL -->
**Definition 1 (Complete Noetherian local algebras with residue-field surjectivity).** Let \(O\) be a commutative local ring and let \(C\) be a commutative local \(O\)-algebra. We say that \(C\) is a complete Noetherian local \(O\)-algebra with residue-field surjectivity if:

1. \(C\) is Noetherian;
2. \(C\) is complete with respect to the \(\mathfrak m_C\)-adic topology;
3. the structure homomorphism \(O\to C\) is local, so it sends \(\mathfrak m_O\) into \(\mathfrak m_C\);
4. the composite map
   \[
   O \longrightarrow C \longrightarrow k_C
   \]
   is surjective. Equivalently, under the local-homomorphism condition, the induced map on residue fields \(k_O\to k_C\) is an isomorphism.

<!-- lean: ReciprocityTheory.Def.PS -->
**Definition 2 (Multivariable power-series algebra).** For a commutative ring \(O\) and a natural number \(r\), let
\[
\mathrm{PS}(O,r)=O[[X_1,\dots,X_r]]
\]
be the ring of formal power series over \(O\) in \(r\) indeterminates.

<!-- lean: ReciprocityTheory.Def.Pattern -->
**Definition 3 (Pattern).** Let \(n\) be a natural number. A pattern \(S\) of size \(n\) consists of a reflexive and transitive binary relation \(\preceq_S\) on \(I_n\). Thus a pattern is a preorder on the index set; it is not required to be antisymmetric.

<!-- lean: ReciprocityTheory.Def.Pattern.full -->
**Definition 4 (Full pattern).** For each natural number \(n\), the full pattern \(P_{\mathrm{full},n}\) is the pattern on \(I_n\) whose relation holds for every pair of indices.

<!-- lean: ReciprocityTheory.Def.Pattern.upper -->
**Definition 5 (Upper pattern).** For each natural number \(n\), the upper pattern \(P_{\mathrm{upper},n}\) is the pattern on \(I_n\) whose relation is the usual order \(i\le j\) on \(\{1,\dots,n\}\).

<!-- lean: ReciprocityTheory.Def.Pattern.diag -->
**Definition 6 (Diagonal pattern).** For each natural number \(n\), the diagonal pattern \(P_{\mathrm{diag},n}\) is the pattern on \(I_n\) whose relation is equality \(i=j\).

<!-- lean: ReciprocityTheory.Def.Pattern.Mem -->
**Definition 7 (Matrix support condition for a pattern).** Let \(S\) be a pattern on \(I_n\), let \(Z\) be a type equipped with a zero element, and let \(X=(X_{ij})\) be an \(n\times n\) matrix over \(Z\). We say that \(X\) satisfies the support condition for \(S\) if
\[
X_{ij}=0
\]
whenever \(i\not\preceq_S j\).

<!-- lean: ReciprocityTheory.Def.Pattern.mat -->
**Definition 8 (Submodule of matrices supported on a pattern).** Let \(S\) be a pattern on \(I_n\) and let \(A\) be a commutative ring. The matrices over \(A\) satisfying the support condition for \(S\) form an \(A\)-submodule
\[
M_S(A)\subseteq \mathrm{Mat}_n(A).
\]
It is closed under addition, contains the zero matrix, and is closed under scalar multiplication by \(A\). For the full pattern \(P_{\mathrm{full},n}\) one obtains all matrices, for the upper pattern \(P_{\mathrm{upper},n}\) one obtains the upper triangular matrices, and for the diagonal pattern \(P_{\mathrm{diag},n}\) one obtains the diagonal matrices.

<!-- lean: ReciprocityTheory.Def.IsResidual -->
**Definition 9 (Residual representation).** Let \(O\) be a commutative local ring with residue field \(k_O=O/\mathfrak m_O\). Let \(G\) be a group equipped with a topology, let \(n\) be a natural number, let \(S\) be a pattern on \(I_n\), and let
\[
\bar r:G\to \mathrm{GL}_n(k_O)
\]
be a group homomorphism. We say that \(\bar r\) is a residual representation for \(S\) if:

1. the set \(\{g\in G\mid \bar r(g)=1\}\) is open in \(G\);
2. for every \(g\in G\), the matrix \(\bar r(g)\) satisfies the support condition for \(S\).

<!-- lean: ReciprocityTheory.Def.IsLift -->
**Definition 10 (Lift of a residual representation).** Let \(O\) be a commutative local ring with residue field \(k_O=O/\mathfrak m_O\). Let \(G\) be a group equipped with a topology, let \(n\) be a natural number, let \(S\) be a pattern on \(I_n\), and let
\[
\bar r:G\to \mathrm{GL}_n(k_O)
\]
be a group homomorphism. Let \(L\) be a commutative local \(O\)-algebra whose structure map \(O\to L\) is local, with maximal ideal \(\mathfrak m_L\) and residue field \(k_L=L/\mathfrak m_L\). Let
\[
\rho:G\to \mathrm{GL}_n(L)
\]
be a group homomorphism. We say that \(\rho\) is a lift of \(\bar r\) relative to \(S\) if:

1. for every natural number \(N\), the set of \(g\in G\) such that
   \[
   \rho(g)_{ij}-\delta_{ij}\in \mathfrak m_L^N
   \]
   for all \(i,j\in I_n\) is open in \(G\), where \(\delta_{ij}\) is the Kronecker delta;
2. for every \(g\in G\), reducing the entries of \(\rho(g)\) modulo \(\mathfrak m_L\) gives the matrix over \(k_L\) obtained by applying the induced residue-field map \(k_O\to k_L\) to every entry of \(\bar r(g)\);
3. for every \(g\in G\), the matrix \(\rho(g)\) satisfies the support condition for \(S\).

<!-- lean: ReciprocityTheory.Def.push -->
**Definition 11 (Pushforward of a representation along an algebra homomorphism).** Let \(O\) be a commutative ring, let \(G\) be a group, let \(n\) be a natural number, let \(A\) and \(B\) be commutative \(O\)-algebras, let \(\varphi:A\to B\) be an \(O\)-algebra homomorphism, and let
\[
\sigma:G\to \mathrm{GL}_n(A)
\]
be a group homomorphism. The pushforward representation
\[
\varphi_*\sigma:G\to \mathrm{GL}_n(B)
\]
is defined by first applying \(\sigma\), then applying to each matrix entry the ring homomorphism underlying \(\varphi\). Thus
\[
(\varphi_*\sigma)(g)=\varphi(\sigma(g))
\]
entrywise.

<!-- lean: ReciprocityTheory.Def.IsUniversal -->
**Definition 12 (Universal lift).** Let \(O\) be a commutative local ring with residue field \(k_O=O/\mathfrak m_O\). Let \(G\) be a group equipped with a topology, let \(n\) be a natural number, let \(S\) be a pattern on \(I_n\), and let
\[
\bar r:G\to \mathrm{GL}_n(k_O)
\]
be a group homomorphism. Let \(R\) be a commutative local \(O\)-algebra satisfying the complete Noetherian local condition with residue-field surjectivity of Definition 1, and let
\[
\rho_u:G\to \mathrm{GL}_n(R)
\]
be a group homomorphism. We say that \(\rho_u\) is a universal lift of \(\bar r\) relative to \(S\) if:

1. \(\rho_u\) is a lift of \(\bar r\) relative to \(S\) in the sense of Definition 10;
2. for every commutative local \(O\)-algebra \(T\) satisfying the complete Noetherian local condition with residue-field surjectivity of Definition 1, and for every lift
   \[
   \rho_T:G\to \mathrm{GL}_n(T)
   \]
   of \(\bar r\) relative to \(S\), there exists a unique \(O\)-algebra homomorphism
   \[
   f:R\to T
   \]
   such that the pushforward of \(\rho_u\) along \(f\) equals \(\rho_T\). Explicitly, the homomorphism \(G\to \mathrm{GL}_n(T)\) obtained by first applying \(\rho_u\) and then applying \(f\) entrywise is exactly \(\rho_T\).

<!-- lean: ReciprocityTheory.Def.MazurFin -->
**Definition 13 (Mazur finiteness condition).** Let \(p\) be a natural number and let \(G\) be a group equipped with a topology. We say that \(G\) satisfies the Mazur finiteness condition for \(p\) if, for every open subgroup \(H\) of \(G\), the set \(\operatorname{Hom}_{\mathrm{cont}}(H,\mathbb Z/p\mathbb Z)\) of continuous group homomorphisms from \(H\) to the cyclic group \(\mathbb Z/p\mathbb Z\) (equipped with the discrete topology) is finite.
