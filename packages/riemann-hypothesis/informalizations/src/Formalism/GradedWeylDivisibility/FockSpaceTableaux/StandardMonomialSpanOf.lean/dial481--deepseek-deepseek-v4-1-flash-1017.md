---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/StandardMonomialSpanOf.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves one conditional result. For a commutative ring \(B\), natural numbers \(r,n\), and a weight \(\nu:\{0,\dots,n-1\}\to\mathbb N\), let \(D_B(r,n,\nu)\subseteq B[X_{i,j}:0\le i<r,\ 0\le j<n]\) be the dual Weyl submodule: the \(B\)-submodule of polynomials that are column-weighted homogeneous of weight \(\nu\) and invariant under the generic column-addition maps \(\Phi_{l,j}\) (\(X_{i,j}\mapsto X_{i,j}+t X_{i,l}\), fixing \(X_{i,c}\) for \(c\ne j\)) for all \(0\le l<j<n\). For \(K\in\mathbb N\), column heights \(s:\{0,\dots,K-1\}\to\mathbb N\) with \(s(k)\le n\), and column maps \(I_k:\{0,\dots,s(k)-1\}\to\{0,\dots,r-1\}\), let \(B_{s,I}=\prod_{k=0}^{K-1}\det(X_{I_k(p),q})_{0\le p,q<s(k)}\) be the associated bideterminant and \(\operatorname{sh}(s)(t)=\#\{k:t<s(k)\}\) its shape. Let \(D\) be the domain standard-monomial-span condition: for every integral domain \(B\), all \(r,n\in\mathbb N\), and every \(\nu:\{0,\dots,n-1\}\to\mathbb N\), \(D_B(r,n,\nu)\) equals the \(B\)-linear span of all bideterminants \(B_{s,I}\) with \(\operatorname{sh}(s)=\nu\). Let \(S\) be the integral standard-monomial-span condition: for all \(r,n\in\mathbb N\) and every antitone (nonincreasing) \(\nu:\{0,\dots,n-1\}\to\mathbb N\), \(D_{\mathbb Z}(r,n,\nu)\) equals the \(\mathbb Z\)-linear span of all integral bideterminants \(B_{s,I}\) with \(\operatorname{sh}(s)=\nu\). The proposition under consideration is the implication \(D \to S\). The proof is a direct specialization: assuming \(D\), one takes arbitrary \(r,n\in\mathbb N\) and an antitone \(\nu:\{0,\dots,n-1\}\to\mathbb N\), and applies \(D\) with the integral domain \(B=\mathbb Z\) and the same parameters \(r,n,\nu\); the antitone hypothesis on \(\nu\) is not used. Thus the module establishes the implication, but does not prove either \(D\) or \(S\) unconditionally.

<!-- lean: Formalism.GradedWeylDivisibility.standardMonomialSpanOf -->
**Theorem 1.** The implication \(D \to S\) holds. Explicitly, if the domain standard-monomial-span condition \(D\) holds, then for all \(r,n\in\mathbb N\) and every antitone \(\nu:\{0,\dots,n-1\}\to\mathbb N\), the integral dual Weyl submodule \(D_{\mathbb Z}(r,n,\nu)\) is spanned over \(\mathbb Z\) by the bideterminants of shape \(\nu\).

*Proof.* Assume \(D\), and fix \(r,n\in\mathbb N\) and an antitone \(\nu:\{0,\dots,n-1\}\to\mathbb N\). Specializing \(D\) to the integral domain \(B=\mathbb Z\) with the same \(r,n,\nu\) immediately gives the desired equality for \(D_{\mathbb Z}(r,n,\nu)\), without using the antitone assumption on \(\nu\). \(\square\)
