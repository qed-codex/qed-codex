---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Cartan.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves the Cartan decomposition and its uniqueness for \(\mathrm{GL}_n\) over the \(v\)-adic completion of a number field. The central strategy is: use Smith normal form over the ring of integers to put an integral multiple of a matrix into diagonal form, absorb scalar factors and valuations into powers of a uniformizer, reorder the exponents by permutation matrices, and then prove uniqueness by a valuation-theoretic determinant and pigeonhole argument.

## 1. Smith normal form over a principal ideal domain

Let \(R\) be a commutative integral domain and a principal ideal ring, let \(X\) be a finite set, and let \(M\) be an \(X\times X\) matrix over \(R\).

**Lemma (Injectivity from nonzero determinant).** If \(\det M\neq 0\), then the linear map \(x\mapsto Mx\) on \(R^X\) is injective. Indeed, a nonzero vector in the kernel would force \(\det M=0\), contradicting the hypothesis. This uses that \(R\) is an integral domain and a principal ideal ring.

**Theorem (Smith normal form).** If \(\det M\neq 0\), then there exist matrices \(P,Q\) over \(R\) whose determinants are units of \(R\), and nonzero elements \(r_i\in R\), such that
\[
M=P\,\operatorname{diag}(r_1,\dots,r_{|X|})\,Q.
\]
The proof uses the preceding injectivity: the range of multiplication by \(M\) is a full-rank submodule of \(R^X\). Smith normal form for full-rank submodules of a free module over a principal ideal ring gives a basis of \(R^X\) and nonzero diagonal coefficients for that range. The matrices \(P\) and \(Q\) are the change-of-basis and linear-equivalence matrices; their determinants are units because they are invertible. The nonzero condition on the \(r_i\) follows from the nonzero basis vectors.

## 2. Integral matrices and valuation of determinants

Let \(L\) be a field, let \(O\subseteq L\) be a subring, and let \(n\) be a finite index set. Denote by \(\mathcal G_n(O)\) the image in \(\mathrm{GL}_n(L)\) of \(\mathrm{GL}_n(O)\). Thus an element of \(\mathcal G_n(O)\) is an invertible matrix over \(L\) which comes from an invertible matrix over \(O\).

**Lemma.** If \(U\in\mathcal G_n(O)\), then every entry of \(U\) lies in \(O\). This is immediate from representing \(U\) as the image of a matrix over \(O\).

**Lemma.** Conversely, if \(U\in\mathrm{GL}_n(L)\) and both \(U\) and \(U^{-1}\) have all entries in \(O\), then \(U\in\mathcal G_n(O)\). The proof constructs the corresponding matrices over \(O\), checks that their products map to the identity in \(L\), and uses injectivity of the entrywise map from matrices over \(O\) to matrices over \(L\).

**Lemma.** If \(A,B\) are matrices over \(L\) with \(AB=1\) and all entries of \(A\) and \(B\) in \(O\), then there exists \(U\in\mathcal G_n(O)\) whose underlying matrix is \(A\). Since \(A\) and \(B\) are square matrices over the commutative ring \(L\), \(AB=1\) implies \(BA=1\); hence \((A,B)\) defines a unit over \(L\), and the integrality of entries gives a unit over \(O\).

**Lemma.** If a matrix \(M\) over \(L\) has all entries in \(O\), then \(\det M\in O\). This follows from the determinant expansion as a finite sum of products of entries, using closure of \(O\) under addition and multiplication.

Now let \(\lambda:L\to\Gamma\) be a valuation into a multiplicative linearly ordered commutative group with zero, and suppose
\[
O=\{x\in L:\lambda(x)\le 1\}.
\]

**Theorem (Valuation of determinants of integral units).** If \(U\in\mathcal G_n(O)\), then
\[
\lambda(\det U)=1.
\]
Indeed, \(U\) and \(U^{-1}\) have entries in \(O\), so the determinant lemma gives
\(\lambda(\det U)\le 1\) and \(\lambda(\det U^{-1})\le 1\).
Since \(\det U\cdot \det U^{-1}=1\), multiplicativity gives
\[
1=\lambda(\det U)\lambda(\det U^{-1})\le \lambda(\det U).
\]
Together with \(\lambda(\det U)\le 1\), this forces \(\lambda(\det U)=1\). The proof uses that \(O\) is exactly the valuation ring \(\{\lambda\le 1\}\).

## 3. Pigeonhole and uniqueness of exponents

Let \(I_m=\{1,\dots,m\}\) with its natural order. A vector \(\alpha:I_m\to\mathbb Z\) is antitone if \(i\le j\) implies \(\alpha_i\ge\alpha_j\).

**Lemma (Pigeonhole).** For every permutation \(\sigma\) of \(I_m\) and every \(i\in I_m\), there exists \(j\le i\) such that \(i\le \sigma(j)\). If not, \(\sigma\) would inject the set \(\{j:j\le i\}\) into the strictly smaller set \(\{j:j<i\}\), contradicting cardinality.

**Lemma (Core contradiction).** Let \(\lambda:L\to\Gamma\) be a valuation, let
\(O=\{x:\lambda(x)\le 1\}\), let \(\varpi\neq 0\) satisfy \(\lambda(\varpi)<1\), and let \(\alpha,\beta:I_m\to\mathbb Z\) be antitone. Let \(K\in\mathcal G_m(O)\), and let \(K'\) be a matrix with all entries in \(O\). Suppose
\[
\operatorname{diag}(\varpi^{\alpha_1},\dots,\varpi^{\alpha_m})\,K
=
K'\,\operatorname{diag}(\varpi^{\beta_1},\dots,\varpi^{\beta_m}).
\]
If \(\alpha_i<\beta_i\) for some \(i\), then contradiction.

The proof compares entries:
\[
\varpi^{\alpha_p}K_{pq}=K'_{pq}\varpi^{\beta_q}.
\]
For \(p\ge i\) and \(q\le i\), antitonicity gives
\(\alpha_p\le \alpha_i<\beta_i\le \beta_q\), so \(\beta_q-\alpha_p\ge 1\). Since \(\lambda(K'_{pq})\le 1\), \(\varpi\neq 0\), and \(\lambda(\varpi)<1\), one obtains
\(\lambda(K_{pq})<1\). Now expand \(\det K\) as a sum over permutations. For each permutation \(\sigma\), the pigeonhole lemma gives \(j\le i\) with \(i\le \sigma(j)\). The factor \(K_{\sigma(j),j}\) then has valuation \(<1\), while all other factors have valuation \(\le 1\) because \(K\) is integral. Hence every determinant summand has valuation \(<1\), so \(\lambda(\det K)<1\). But the determinant valuation theorem gives \(\lambda(\det K)=1\), a contradiction. This step uses \(\varpi\neq 0\), \(\lambda(\varpi)<1\), the valuation-ring description of \(O\), and the integrality of \(K\).

**Theorem (Uniqueness of exponents).** With the same hypotheses on \(L,O,\lambda,\varpi\), let \(\alpha,\alpha':I_m\to\mathbb Z\) be antitone, let \(K_1,K_2\in\mathcal G_m(O)\), and suppose
\[
K_1\,\operatorname{diag}(\varpi^{\alpha_1},\dots,\varpi^{\alpha_m})\,K_2
=
\operatorname{diag}(\varpi^{\alpha'_1},\dots,\varpi^{\alpha'_m}).
\]
Then \(\alpha=\alpha'\).

The proof rearranges the identity into
\[
\operatorname{diag}(\varpi^\alpha)K_2
=
K_1^{-1}\operatorname{diag}(\varpi^{\alpha'})
\]
and
\[
\operatorname{diag}(\varpi^{\alpha'})K_2^{-1}
=
K_1\operatorname{diag}(\varpi^\alpha).
\]
The inverses \(K_1^{-1}\) and \(K_2^{-1}\) are again integral because \(\mathcal G_m(O)\) is a subgroup. If some \(\alpha_i<\alpha'_i\), the core contradiction lemma applied to the first rearrangement gives a contradiction. If some \(\alpha'_i<\alpha_i\), applying the core lemma to the second rearrangement gives a contradiction. Hence all inequalities hold with equality, so \(\alpha=\alpha'\).

## 4. Constructing the decomposition

**Lemma (Permutation matrices are integral).** For every permutation \(\tau\) of \(I_m\), there exists \(U\in\mathcal G_m(O)\) whose underlying matrix is the permutation matrix of \(\tau\). The permutation matrix and its inverse have entries only \(0\) and \(1\), hence lie in \(O\), and their product is the identity; the integral-unit construction applies.

**Lemma (Diagonal conjugation by permutations).** For any vector \(d:I_m\to L\) and any permutation \(\sigma\) of \(I_m\),
\[
\operatorname{diag}(d)
=
\Pi_{\sigma^{-1}}\,
\operatorname{diag}(d\circ\sigma)\,
\Pi_{\sigma},
\]
where \(\Pi_\tau\) denotes the permutation matrix of \(\tau\), defined entrywise by \((\Pi_\tau)_{i,j}=1\) if \(\tau(i)=j\) and \(0\) otherwise. This is checked entrywise after multiplying the permutation matrices.

**Lemma (Sorting exponents).** For any \(\varpi\in L\) and any integer vector \(\alpha:I_m\to\mathbb Z\), there exist an antitone vector \(\alpha':I_m\to\mathbb Z\) and matrices \(S_1,S_2\in\mathcal G_m(O)\) such that
\[
\operatorname{diag}(\varpi^{\alpha_1},\dots,\varpi^{\alpha_m})
=
S_1\,
\operatorname{diag}(\varpi^{\alpha'_1},\dots,\varpi^{\alpha'_m})\,
S_2.
\]
Indeed, choose a permutation \(\sigma\) that sorts the sequence \(-\alpha_i\) monotonically, so that \(\alpha\circ\sigma\) is antitone. Use permutation matrices for \(\sigma^{-1}\) and \(\sigma\) and the diagonal conjugation identity.

**Lemma (Absorbing nonzero diagonal entries into integral units).** Let \(\lambda:L\to\Gamma\) be a valuation with \(O=\{\lambda\le 1\}\). Let \(\varpi\neq 0\), and suppose every nonzero \(x\in L\) satisfies
\[
\lambda(x)=\lambda(\varpi)^k
\]
for some integer \(k\). Let \(d_i\neq 0\) for all \(i\). Then there exist an integer vector \(\alpha:I_m\to\mathbb Z\) and \(U\in\mathcal G_m(O)\) such that
\[
\operatorname{diag}(d_1,\dots,d_m)
=
U\,
\operatorname{diag}(\varpi^{\alpha_1},\dots,\varpi^{\alpha_m}).
\]
For each \(i\), choose \(\alpha_i\) with \(\lambda(d_i)=\lambda(\varpi)^{\alpha_i}\). Consider
\[
A=\operatorname{diag}(d_i\varpi^{-\alpha_i}),
\qquad
B=\operatorname{diag}(d_i^{-1}\varpi^{\alpha_i}).
\]
Their product is the identity. By construction \(\lambda(d_i\varpi^{-\alpha_i})=1\) and \(\lambda(d_i^{-1}\varpi^{\alpha_i})=1\), so all entries of \(A\) and \(B\) lie in \(O\). The integral-unit construction gives \(U\in\mathcal G_m(O)\) with underlying matrix \(A\), and then
\(U\operatorname{diag}(\varpi^\alpha)=\operatorname{diag}(d)\). This uses \(\varpi\neq 0\) for negative powers and the valuation-ring description of \(O\).

**Theorem (General decomposition).** Let \(O\subseteq L\) be a subring which is a principal ideal ring, let \(\lambda:L\to\Gamma\) be a valuation with \(O=\{\lambda\le 1\}\), let \(\varpi\neq 0\), and suppose every nonzero \(x\in L\) has \(\lambda(x)=\lambda(\varpi)^k\) for some integer \(k\). Let \(g\in\mathrm{GL}_m(L)\), let \(c\in O\) be nonzero, and suppose all entries of \(c\,g\) lie in \(O\). Then there exist an antitone vector \(\alpha:I_m\to\mathbb Z\) and matrices \(K_1,K_2\in\mathcal G_m(O)\) such that
\[
g=
K_1\,
\operatorname{diag}(\varpi^{\alpha_1},\dots,\varpi^{\alpha_m})\,
K_2.
\]
The proof chooses an integral matrix \(H\) with \(c g=H\). Since \(g\) is invertible and \(c\neq 0\), both \(\det g\) and \(\det H\) are nonzero. Smith normal form over the principal ideal ring \(O\) gives
\[
H=P\,\operatorname{diag}(r_1,\dots,r_m)\,Q
\]
with \(P,Q\) invertible over \(O\) and all \(r_i\neq 0\). Passing to \(L\), set \(d_i=c^{-1}r_i\). Then
\[
g=P_L\,\operatorname{diag}(d_1,\dots,d_m)\,Q_L,
\]
where \(P_L,Q_L\) are the images in \(\mathrm{GL}_m(L)\). The diagonal-absorption lemma writes \(\operatorname{diag}(d)=U\operatorname{diag}(\varpi^\alpha)\) with \(U\) integral. The sorting lemma then replaces \(\alpha\) by an antitone \(\alpha'\) using integral permutation matrices \(S_1,S_2\). Combining
\[
g=P_L U S_1\,\operatorname{diag}(\varpi^{\alpha'})\,S_2 Q_L
\]
gives the required decomposition. The principal ideal hypothesis is used exactly for Smith normal form; the value-group hypothesis is used for diagonal absorption.

## 5. The \(p\)-adic Cartan decomposition

Let \(F\) be a number field, let \(v\) be a height-one prime of its ring of integers, let \(F_v\) be the \(v\)-adic completion, and let \(O_v\) be the corresponding adic integer ring. Let \(\nu_v\) denote the adic valuation.

**Lemma.** For \(x\in F_v\), one has \(x\in O_v\) if and only if \(\nu_v(x)\le 1\). This identifies \(O_v\) as the valuation ring of \(\nu_v\).

**Lemma.** If \(\varpi\) is a uniformizer in the sense that \(\nu_v(\varpi)\) is the element corresponding to \(-1\) in the value group \(\mathbb Z\), then \(\varpi\neq 0\). If \(\varpi=0\), its valuation would be \(0\), contradicting the nonzero uniformizer value.

**Lemma.** If \(\varpi\) is a uniformizer, then \(\nu_v(\varpi)<1\). This follows directly from the specified uniformizer value.

**Lemma.** If \(\varpi\) is a uniformizer, then for every nonzero \(x\in F_v\) there exists an integer \(k\) such that
\[
\nu_v(x)=\nu_v(\varpi)^k.
\]
Indeed, the value group is the multiplicative copy of \(\mathbb Z\) with a zero adjoined, and the uniformizer corresponds to \(-1\); writing the nonzero valuation as a multiplicative integer gives the required exponent.

**Theorem (Cartan decomposition).** Let \(F\) be a number field, let \(v\) be a height-one prime of its ring of integers, let \(n\) be a natural number, and let \(\varpi\in F_v\) satisfy \(\varpi\in O_v\) and the uniformizer condition. For every \(g\in\mathrm{GL}_n(F_v)\), there exist an antitone vector \(\alpha:I_n\to\mathbb Z\) and matrices \(K_1,K_2\in\mathcal G_n(O_v)\) such that
\[
g=
K_1\,
\operatorname{diag}(\varpi^{\alpha_1},\dots,\varpi^{\alpha_n})\,
K_2.
\]
The proof uses the denominator-clearing lemma `glint_exists_denom` for the adic integer ring to find a nonzero \(c\in O_v\) such that all entries of \(c g\) lie in \(O_v\). The ring \(O_v\) is a principal ideal ring, so the general decomposition theorem applies with \(O=O_v\), \(\lambda=\nu_v\), and the uniformizer \(\varpi\). The hypotheses \(\varpi\in O_v\) and the uniformizer condition are exactly those appearing in the formal Cartan decomposition statement.

**Theorem (Uniqueness of the Cartan decomposition).** Under the same hypotheses, if \(\alpha,\alpha':I_n\to\mathbb Z\) are antitone, if \(K_1,K_2\in\mathcal G_n(O_v)\), and if
\[
K_1\,
\operatorname{diag}(\varpi^{\alpha_1},\dots,\varpi^{\alpha_n})\,
K_2
=
\operatorname{diag}(\varpi^{\alpha'_1},\dots,\varpi^{\alpha'_n}),
\]
then \(\alpha=\alpha'\).
The proof applies the general uniqueness theorem with \(O=O_v\), \(\lambda=\nu_v\), using the identification \(O_v=\{\nu_v\le 1\}\), the nonzero uniformizer lemma, and the uniformizer inequality \(\nu_v(\varpi)<1\).
