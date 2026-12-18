---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/BideterminantMem.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module establishes two closely related facts. The first is a purely combinatorial identity: the sum of the “initial vectors” attached to the columns of a shape is the shape-degree vector, which records the row lengths of the conjugate shape. The second is the bideterminant membership theorem: over an arbitrary commutative ring, the bideterminant attached to any bounded shape and any choice of row maps lies in the dual Weyl module component whose degree vector is the shape-degree vector. The central idea is to decompose the bideterminant as a product of initial minors, place each initial minor in its natural dual Weyl component, multiply those components using the product rule, and then identify the resulting degree vector with the shape-degree vector via the combinatorial identity.

For natural numbers \(n\) and \(s\), define the initial vector \(w_{n,s}\colon\{0,\dots,n-1\}\to\mathbb N\) by
\[
w_{n,s}(t)=
\begin{cases}
1,& t<s,\\
0,& t\ge s,
\end{cases}
\]
where \(t\) is identified with its value in \(\{0,\dots,n-1\}\). Thus \(w_{n,s}\) is the indicator vector of the first \(s\) positions.

For a finite family \(\mathbf{s}=(s_0,\dots,s_{K-1})\) of natural numbers, define the shape-degree vector \(d_{\mathbf{s}}\colon\{0,\dots,n-1\}\to\mathbb N\) by
\[
d_{\mathbf{s}}(t)=\bigl|\{\,k\in\{0,\dots,K-1\}: t<s_k\,\}\bigr|.
\]
Equivalently, \(d_{\mathbf{s}}(t)\) counts how many of the \(s_k\) exceed \(t\). In tableau language, if the \(s_k\) are column heights, then \(d_{\mathbf{s}}\) records the corresponding row lengths.

<!-- lean: Formalism.GradedWeylDivisibility.sum_initW_eq_shapeDeg -->
**Lemma 1 (Initial vectors sum to the shape-degree vector).** For every \(n,K\in\mathbb N\) and every family \(\mathbf{s}=(s_0,\dots,s_{K-1})\) of natural numbers,
$$
\sum_{k=0}^{K-1} w_{n,s_k}=d_{\mathbf{s}},
$$
where the sum is pointwise.

**Proof.** Fix \(t\in\{0,\dots,n-1\}\). The \(k\)-th summand \(w_{n,s_k}(t)\) equals \(1\) exactly when \(t<s_k\), and equals \(0\) otherwise. Therefore the sum over \(k\) equals the number of indices \(k\) with \(t<s_k\), which is precisely \(d_{\mathbf{s}}(t)\). Since \(t\) was arbitrary, the two functions agree. No restriction such as \(s_k\le n\) is needed for this identity. \(\square\)

For a commutative ring \(R\) and natural numbers \(r,n\), write \(W_{R,r,n}(\mu)\) for the dual Weyl module of column weight \(\mu\colon\{0,\dots,n-1\}\to\mathbb N\), namely the \(R\)-submodule of polynomials in the \(r\times n\) variables \(X_{a,t}\) that are homogeneous of degree \(\mu(t)\) in column \(t\) for every \(t\) and invariant under the formal column-addition maps \(X_{a,j}\mapsto X_{a,j}+u X_{a,l}\) for all \(l<j\) (where \(u\) is an adjoined indeterminate).

We now formulate the bideterminant membership property. Let \(\mathbf{s}=(s_0,\dots,s_{K-1})\) be a family of natural numbers with \(s_k\le n\) for every \(k\). For each \(k\), let
\[
I_k\colon\{0,\dots,s_k-1\}\to\{0,\dots,r-1\}
\]
be a choice of row indices. Let \(m_{R,k}\) denote the initial minor determined by \(I_k\), namely the minor of the generic \(r\times n\) matrix formed from the first \(s_k\) columns and the rows \(I_k(0),\dots,I_k(s_k-1)\). The bound \(s_k\le n\) ensures that these first \(s_k\) columns are among the available \(n\) columns. The bideterminant is the product
\[
B_R(\mathbf{s},I)=\prod_{k=0}^{K-1} m_{R,k}.
\]
The bideterminant membership property asserts that, for every commutative ring \(R\), every \(r,n,K\in\mathbb N\), every shape \(\mathbf{s}\) with \(s_k\le n\) for all \(k\), and every family of row maps \(I_k\),
$$
B_R(\mathbf{s},I)\in W_{R,r,n}(d_{\mathbf{s}}).
$$

<!-- lean: Formalism.GradedWeylDivisibility.bideterminantMem -->
**Theorem 2 (Bideterminant membership).** Let \(R\) be a commutative ring, let \(r,n,K\in\mathbb N\), let \(\mathbf{s}=(s_0,\dots,s_{K-1})\) be a family of natural numbers satisfying \(s_k\le n\) for every \(k\), and let \(I_k\colon\{0,\dots,s_k-1\}\to\{0,\dots,r-1\}\) be row maps. Then
$$
B_R(\mathbf{s},I)\in W_{R,r,n}(d_{\mathbf{s}}).
$$

**Proof.** For each \(k\), the initial-minor membership lemma gives
$$
m_{R,k}\in W_{R,r,n}(w_{n,s_k}).
$$
The bound \(s_k\le n\) is used here to ensure that the initial minor \(m_{R,k}\) is formed from the first \(s_k\) of the available \(n\) columns. The product rule for dual Weyl components says that if \(x_k\in W_{R,r,n}(\mu_k)\) for all \(k\), then
$$
\prod_{k=0}^{K-1} x_k \in W_{R,r,n}\Bigl(\sum_{k=0}^{K-1}\mu_k\Bigr),
$$
with the sum taken pointwise. Applying this with \(x_k=m_{R,k}\) and \(\mu_k=w_{n,s_k}\), we obtain
$$
B_R(\mathbf{s},I)=\prod_{k=0}^{K-1} m_{R,k}
\in W_{R,r,n}\Bigl(\sum_{k=0}^{K-1} w_{n,s_k}\Bigr).
$$
By Lemma 1, the pointwise sum \(\sum_{k=0}^{K-1} w_{n,s_k}\) equals \(d_{\mathbf{s}}\). Since membership in a dual Weyl component depends only on the degree vector, it follows that
$$
B_R(\mathbf{s},I)\in W_{R,r,n}(d_{\mathbf{s}}).
$$
This proves the bideterminant membership property uniformly over all commutative rings and all allowed shapes and row maps. \(\square\)
