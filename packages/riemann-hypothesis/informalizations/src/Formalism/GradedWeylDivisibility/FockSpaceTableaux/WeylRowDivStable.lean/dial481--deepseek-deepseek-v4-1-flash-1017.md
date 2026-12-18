---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/WeylRowDivStable.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main theorem is the stability of the Weyl submodule under every row divided-power operator. The central idea is simple: the row divided-power operator is additive and linear over the base ring, and it sends each word-generated Weyl generator to another word-generated Weyl generator. Therefore the preimage of the Weyl submodule contains all generators, hence contains their span, so the Weyl submodule is mapped into itself.

Fix a commutative ring \(R\), natural numbers \(r,n\) with \(n\le r\), and a function \(\nu:\{1,\dots,n\}\to\mathbb N\). Let \(X_{ij}\) be polynomial variables indexed by \(i\in\{1,\dots,r\}\) and \(j\in\{1,\dots,n\}\), and work in the polynomial ring \(R[X_{ij}]\). For \(a,b\in\{1,\dots,r\}\), let \(\Psi_{a,b}:R[X_{ij}]\to R[X_{ij}][T]\) be the generic row-addition \(R\)-algebra homomorphism sending \(X_{ij}\mapsto X_{ij}+T X_{aj}\) when \(i=b\) and \(X_{ij}\mapsto X_{ij}\) when \(i\ne b\); for \(k\in\mathbb N\), the row divided-power operator \(D_{a,b,k}:R[X_{ij}]\to R[X_{ij}]\) extracts the coefficient of \(T^k\) in \(\Psi_{a,b}(f)\). For each \(s\in\{1,\dots,n\}\), let \(L_s=\det(X_{pq})_{1\le p,q\le s}\) be the leading principal \(s\times s\) minor, and set \(\nu^+(s)=\nu(s+1)\) for \(s<n\) and \(\nu^+(n)=0\). Define the highest-weight polynomial
\[
G_{[]}=\prod_{s=1}^n L_s^{\,\nu(s)\dot-\nu^+(s)},
\]
where \(\dot-\) denotes truncated natural-number subtraction. Let \(W_{r,n,\nu}\) be the Weyl submodule, namely the \(R\)-span of the family of polynomials \(G_w\) indexed by finite lists \(w\) of triples \((i,j,m)\) with \(i,j\in\{1,\dots,r\}\) and \(m\in\mathbb N\), defined recursively from \(G_{[]}\) by
\[
D_{a,b,k}(G_w)=G_{(a,b,k)::w},
\]
where \((a,b,k)::w\) denotes the list obtained by putting the triple \((a,b,k)\) at the front of \(w\).

<!-- lean: Formalism.GradedWeylDivisibility.weylModuleRowDividedPowerStable -->
**Theorem 1 (Row divided-power stability of the Weyl submodule).** For every commutative ring \(R\), every \(r,n\in\mathbb N\) with \(n\le r\), every \(\nu:\{1,\dots,n\}\to\mathbb N\), every \(a,b\in\{1,\dots,r\}\), every \(k\in\mathbb N\), and every \(f\in W_{r,n,\nu}\), the image \(D_{a,b,k}(f)\) again belongs to \(W_{r,n,\nu}\). Equivalently,
\[
D_{a,b,k}(W_{r,n,\nu})\subseteq W_{r,n,\nu}.
\]

**Proof.** Fix \(R,r,n,\nu,a,b,k\). The operator \(D_{a,b,k}\) is additive and \(R\)-linear; this follows by unfolding its definition and using that the underlying polynomial map and coefficient extraction preserve sums and scalar multiples. Hence \(D_{a,b,k}\) is an \(R\)-linear endomorphism of the polynomial ring. Let
\[
P=D_{a,b,k}^{-1}(W_{r,n,\nu})
\]
be its preimage of the Weyl submodule. Since \(D_{a,b,k}\) is \(R\)-linear and \(W_{r,n,\nu}\) is an \(R\)-submodule, \(P\) is an \(R\)-submodule.

For every generator \(G_w\), the generator-level identity gives
\[
D_{a,b,k}(G_w)=G_{(a,b,k)::w}\in W_{r,n,\nu},
\]
so \(G_w\in P\). Therefore \(P\) contains every generator \(G_w\), and since \(W_{r,n,\nu}\) is the \(R\)-span of these generators, it contains the whole span \(W_{r,n,\nu}\). Thus \(W_{r,n,\nu}\subseteq P\), which is exactly the assertion that \(D_{a,b,k}(W_{r,n,\nu})\subseteq W_{r,n,\nu}\). In particular, for any \(f\in W_{r,n,\nu}\), we have \(D_{a,b,k}(f)\in W_{r,n,\nu}\). \(\square\)
