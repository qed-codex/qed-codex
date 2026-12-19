---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/WeylLeDual.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves a conditional containment theorem for graded Weyl modules. The main result is that two global hypotheses—membership of the highest-weight polynomial in the dual Weyl module, and stability of the dual Weyl module under row divided-power operators—imply that, for every commutative ring and every antitone weight, the Weyl module generated from the highest-weight polynomial is contained in the dual Weyl module. The central idea is induction on words of row divided-power operators: the empty word is handled by the membership hypothesis, and each prepended operator is handled by the stability hypothesis; the conclusion then follows by taking the linear span inside an ambient submodule.

Fix a commutative ring \(R\), natural numbers \(r,n\), and a weight \(\nu:\operatorname{Fin} n\to\mathbb N\). Write \(R[x_{i,j}: i\in\operatorname{Fin} r,\ j\in\operatorname{Fin} n]\) for the polynomial ring in the displayed variables. When \(n\le r\), let \(L_{s+1}=\det(x_{p,q})_{0\le p,q\le s}\) be the leading principal \((s+1)\times(s+1)\) minor for \(s\in\operatorname{Fin} n\), and set \(\nu^+(s)=\nu(s+1)\) if \(s+1<n\) and \(0\) otherwise; the highest-weight polynomial is
\[
h_{R,r,n,\nu}=\prod_{s\in\operatorname{Fin} n} L_{s+1}^{\max(\nu(s)-\nu^+(s),\,0)}
\]
(where the exponent equals \(\nu(s)-\nu^+(s)\) whenever \(\nu\) is antitone).
For \(l,j\in\operatorname{Fin} n\) with \(l<j\), let \(\Phi_{l,j}:R[x_{i,j}]\to R[x_{i,j},t]\) be the \(R\)-algebra homomorphism sending \(x_{i,j}\mapsto x_{i,j}+t x_{i,l}\) and fixing \(x_{i,c}\) for \(c\ne j\), and let \(\rho:R[x_{i,j}]\to R[x_{i,j},t]\) be the canonical inclusion. The dual Weyl module \(D_{R,r,n,\nu}\) is the \(R\)-submodule of \(R[x_{i,j}]\) consisting of polynomials that are column-weighted homogeneous of weight \(\nu\) and satisfy \(\Phi_{l,j}(f)=\rho(f)\) for all \(l<j\). For \(a,b\in\operatorname{Fin} r\) and \(k\in\mathbb N\), let \(\Psi_{a,b}:R[x_{i,j}]\to R[x_{i,j}][T]\) be the \(R\)-algebra homomorphism sending \(x_{i,j}\mapsto x_{i,j}+T x_{a,j}\) if \(i=b\) and \(x_{i,j}\mapsto x_{i,j}\) if \(i\ne b\); the row divided-power operator \(T^{R,r,n}_{a,b,k}\) sends \(f\in R[x_{i,j}]\) to the coefficient of \(T^k\) in \(\Psi_{a,b}(f)\). Let \(\mathcal W_r\) be the set of all finite words with letters in \(\operatorname{Fin} r\times\operatorname{Fin} r\times\mathbb N\). For a word \(w\in\mathcal W_r\), define the word action \(A_w\) on polynomials by
\[
A_{\varnothing}(p)=p,\qquad
A_{x::t}(p)=T^{R,r,n}_{x_1,x_2,x_3}\bigl(A_t(p)\bigr),
\]
where \(x=(x_1,x_2,x_3)\). Thus the letter prepended to a word acts after the operations in the tail. The Weyl module \(W_{R,r,n,\nu}\) is the \(R\)-linear span
\[
W_{R,r,n,\nu}=\operatorname{span}_R\{A_w(h_{R,r,n,\nu}): w\in\mathcal W_r\}.
\]

The three propositions appearing in the theorem are as follows. The highest-weight membership condition \(\mathcal H\) states that for every commutative ring \(R\), all \(r,n\) with \(n\le r\), and every antitone weight \(\nu:\operatorname{Fin} n\to\mathbb N\), one has \(h_{R,r,n,\nu}\in D_{R,r,n,\nu}\). The row divided-power stability condition \(\mathcal S\) states that for every commutative ring \(R\), all \(r,n,\nu,a,b,k,f\), if \(f\in D_{R,r,n,\nu}\), then \(T^{R,r,n}_{a,b,k}(f)\in D_{R,r,n,\nu}\). The containment conclusion \(\mathcal C\) states that for every commutative ring \(R\), all \(r,n\) with \(n\le r\), and every antitone weight \(\nu\), one has \(W_{R,r,n,\nu}\subseteq D_{R,r,n,\nu}\).

<!-- lean: Formalism.GradedWeylDivisibility.weylLeDual_of -->
**Theorem 1.** If the highest-weight membership condition \(\mathcal H\) and the row divided-power stability condition \(\mathcal S\) both hold, then the containment conclusion \(\mathcal C\) holds. Equivalently, under these two hypotheses, for every commutative ring \(R\), all \(r,n\) with \(n\le r\), and every antitone weight \(\nu:\operatorname{Fin} n\to\mathbb N\), the Weyl module is contained in the dual Weyl module:
\[
W_{R,r,n,\nu}\subseteq D_{R,r,n,\nu}.
\]

*Proof.* Fix \(R,r,n\) with \(n\le r\), and an antitone weight \(\nu\). Since \(D_{R,r,n,\nu}\) is an \(R\)-submodule and \(W_{R,r,n,\nu}\) is the \(R\)-span of the generators \(A_w(h_{R,r,n,\nu})\), it suffices to show that every such generator lies in \(D_{R,r,n,\nu}\). We prove this for every word \(w\in\mathcal W_r\) by induction on \(w\).

For the empty word, \(A_{\varnothing}(h_{R,r,n,\nu})=h_{R,r,n,\nu}\). The highest-weight membership condition \(\mathcal H\), applied to the commutative ring \(R\), the integers \(r,n\) with \(n\le r\), and the antitone weight \(\nu\), gives \(h_{R,r,n,\nu}\in D_{R,r,n,\nu}\). Here the antitone hypothesis and the inequality \(n\le r\) are used.

Now let \(w=x::t\), where \(x=(a,b,k)\in\operatorname{Fin} r\times\operatorname{Fin} r\times\mathbb N\), and assume by induction that \(A_t(h_{R,r,n,\nu})\in D_{R,r,n,\nu}\). The row divided-power stability condition \(\mathcal S\), applied to \(R,r,n,\nu,a,b,k\) and to the polynomial \(f=A_t(h_{R,r,n,\nu})\), gives
\[
T^{R,r,n}_{a,b,k}\bigl(A_t(h_{R,r,n,\nu})\bigr)\in D_{R,r,n,\nu}.
\]
By the recursive definition of \(A_w\), the left-hand side is \(A_{x::t}(h_{R,r,n,\nu})\). Hence \(A_w(h_{R,r,n,\nu})\in D_{R,r,n,\nu}\) for every word \(w\).

Thus the set of generators of \(W_{R,r,n,\nu}\) is contained in the \(R\)-submodule \(D_{R,r,n,\nu}\). Therefore the \(R\)-span of those generators is contained in \(D_{R,r,n,\nu}\), which is exactly \(W_{R,r,n,\nu}\subseteq D_{R,r,n,\nu}\). This proves \(\mathcal C\). ∎
