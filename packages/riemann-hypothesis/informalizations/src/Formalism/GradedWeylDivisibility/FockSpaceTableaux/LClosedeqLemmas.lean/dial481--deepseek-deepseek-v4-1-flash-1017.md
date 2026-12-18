---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LClosedeqLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(R\) and \(S\) be commutative rings and let \(\varphi:R\to S\) be a ring homomorphism. Write \(R[X]\) for the polynomial ring in variables \(X_{i,j}\), where \(i\) ranges over \(r\) row indices and \(j\) over \(n\) column indices, and similarly for \(S[X]\). Let
\[
\Phi:R[X]\to S[X]
\]
be the coefficient-extension map induced by \(\varphi\), sending \(\sum c_\alpha X^\alpha\) to \(\sum \varphi(c_\alpha)X^\alpha\). For a polynomial \(P(t)=\sum_k c_k t^k\) with coefficients in \(R[X]\), write \(\Phi[t](P)=\sum_k \Phi(c_k)t^k\) for the coefficientwise extension to polynomials in the new variable \(t\).

The module proves that five constructions built from these polynomial variables commute with \(\Phi\): the row generator, row coefficient extraction, application of a word of row operations, leading principal minors, and the product construction \(H_\nu\). The central idea is that each construction is assembled from substitution, coefficient extraction, iteration, determinants, finite products, and powers, all of which are preserved by the ring homomorphism \(\Phi\).

## Constructions

For row indices \(a,b\), the row generator
\[
G^R_{a,b}:R[X]\to R[X][t]
\]
is the \(R\)-algebra homomorphism determined by
\[
G^R_{a,b}(X_{i,j})=
\begin{cases}
X_{b,j}+tX_{a,j}, & i=b,\\
X_{i,j}, & i\ne b.
\end{cases}
\]
Thus it replaces the \(b\)-th row by the \(b\)-th row plus \(t\) times the \(a\)-th row. For \(k\ge 0\), define the row coefficient
\[
D^R_{a,b,k}(f)=[t^k]\,G^R_{a,b}(f),
\]
the coefficient of \(t^k\) in the resulting polynomial.

For a word \(w=(x_1,\dots,x_m)\) of triples \(x_\ell=(a_\ell,b_\ell,k_\ell)\), define
\[
A^R_w=D^R_{x_1}\circ D^R_{x_2}\circ\cdots\circ D^R_{x_m},
\]
with \(A^R_{\varnothing}\) the identity map. Thus the first listed triple is outermost and the last listed triple is applied first.

For \(s\le r\) and \(s\le n\), let
\[
M^R_s=\det(X_{p,q})_{1\le p,q\le s}
\]
be the leading principal \(s\times s\) minor formed from the first \(s\) rows and first \(s\) columns.

For \(n\le r\) and a function \(\nu\) on the \(n\) column indices with natural-number values, the construction \(H^R_\nu\) is the finite product of powers of the leading principal minors:
\[
H^R_\nu=\prod_{s=1}^{n}(M^R_s)^{e_\nu(s)},
\]
where, writing \(\nu_1,\dots,\nu_n\) for the values of \(\nu\) and setting \(\nu_{n+1}=0\), the natural-number exponents are given by truncated subtraction \(e_\nu(s)=\max(\nu_s-\nu_{s+1},0)\).

## Naturality theorems

<!-- lean: Formalism.GradedWeylDivisibility.lclosedeq_rowGen_map -->
**Theorem 1 (Naturality of the row generator).** For all row indices \(a,b\) and all \(f\in R[X]\),
\[
G^S_{a,b}(\Phi(f))=\Phi[t]\bigl(G^R_{a,b}(f)\bigr).
\]

*Proof.* Both sides are additive in \(f\), and the row generator is an algebra homomorphism. For a constant \(c\), the identity reduces to the ring-hom property \(\Phi(c)=\varphi(c)\). For a single variable \(X_{i,j}\), the coefficient map fixes variables, and the defining case distinction \(i=b\) or \(i\ne b\) is the same over \(R\) and over \(S\); hence both sides are \(X_{i,j}\) when \(i\ne b\), and both are \(X_{b,j}+tX_{a,j}\) when \(i=b\). Since every multivariate polynomial is generated from constants by addition and multiplication by variables, induction gives the result. Commutativity of \(R\) and \(S\) is used for the polynomial and algebra structures, and the ring-hom property of \(\varphi\) is used for constants and preservation of addition and multiplication.

<!-- lean: Formalism.GradedWeylDivisibility.lclosedeq_rowDiv_map -->
**Theorem 2 (Naturality of row coefficient extraction).** For all row indices \(a,b\), all \(k\ge 0\), and all \(f\in R[X]\),
\[
D^S_{a,b,k}(\Phi(f))=\Phi\bigl(D^R_{a,b,k}(f)\bigr).
\]

*Proof.* By definition, \(D^R_{a,b,k}\) extracts the coefficient of \(t^k\) from the row generator. The map \(\Phi[t]\) is coefficientwise, so it commutes with taking the \(k\)-th coefficient. Applying Theorem 1 gives the claim.

<!-- lean: Formalism.GradedWeylDivisibility.lclosedeq_applyWord_map -->
**Theorem 3 (Naturality of word application).** For every word \(w\) of triples and every \(f\in R[X]\),
\[
A^S_w(\Phi(f))=\Phi\bigl(A^R_w(f)\bigr).
\]

*Proof.* Induct on the word \(w\). For the empty word both sides are the identity. For a word of the form \(x::w\), where \(x=(a,b,k)\), the recursive definition gives
\[
A^S_{x::w}(\Phi(f))
=D^S_{a,b,k}\bigl(A^S_w(\Phi(f))\bigr).
\]
By the induction hypothesis this equals
\[
D^S_{a,b,k}\bigl(\Phi(A^R_w(f))\bigr).
\]
Theorem 2 then gives
\[
\Phi\bigl(D^R_{a,b,k}(A^R_w(f))\bigr)
=\Phi\bigl(A^R_{x::w}(f)\bigr).
\]
This proves the claim.

<!-- lean: Formalism.GradedWeylDivisibility.lclosedeq_lpMinor_map -->
**Theorem 4 (Naturality of leading principal minors).** For \(s\le r\) and \(s\le n\),
\[
\Phi(M^R_s)=M^S_s.
\]

*Proof.* The determinant is the finite alternating sum over permutations of products of the matrix entries. The map \(\Phi\) is a ring homomorphism, so it preserves addition, multiplication, and the integer signs occurring in the determinant expansion. It also fixes every variable \(X_{i,j}\), so it sends each matrix entry \(X_{p,q}\) to the corresponding entry over \(S\). Hence \(\Phi\) sends the determinant of the \(s\times s\) matrix over \(R\) to the determinant of the corresponding matrix over \(S\). The inequalities \(s\le r\) and \(s\le n\) ensure that the required first \(s\) rows and first \(s\) columns exist.

<!-- lean: Formalism.GradedWeylDivisibility.lclosedeq_hw_map -->
**Theorem 5 (Naturality of the \(H_\nu\) construction).** For \(n\le r\) and every \(\nu\),
\[
\Phi(H^R_\nu)=H^S_\nu.
\]

*Proof.* By construction, \(H^R_\nu\) is a finite product of powers of the leading principal minors \(M^R_s\). The coefficient map \(\Phi\) is a ring homomorphism, so it commutes with finite products and powers. By Theorem 4, \(\Phi(M^R_s)=M^S_s\) for every \(s=1,\dots,n\). Since the exponents \(e_\nu(s)\) depend only on \(\nu\) and not on the coefficient ring, we obtain
\[
\Phi(H^R_\nu)
=\prod_{s=1}^{n}\Phi(M^R_s)^{e_\nu(s)}
=\prod_{s=1}^{n}(M^S_s)^{e_\nu(s)}
=H^S_\nu.
\]
The inequality \(n\le r\) ensures that all minors \(M^R_s\) and \(M^S_s\) appearing in the product are defined.
