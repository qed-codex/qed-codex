---
module: "src/Formalism/PadicSubsetSums/CentralIdempotents/HCDisjointO.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We introduce three definitional notions for complex representations of finite general linear groups: equivalence of complex representations, transport invariance of a polynomial labeling under reindexing of the underlying finite set, and a two-block disjointness and uniqueness property for parabolic inductions from representations carrying labels defined via simple cuspidal constituents.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.RepIso -->
**Definition 1 (Equivalence of complex representations).** Let \(\Gamma\) be a group, let \(V\) and \(W\) be complex vector spaces, and let \(\rho:\Gamma\to\mathrm{GL}(V)\) and \(\rho':\Gamma\to\mathrm{GL}(W)\) be complex representations of \(\Gamma\), where \(\mathrm{GL}(V)\) denotes the group of invertible complex-linear endomorphisms of \(V\). We say that \(\rho\) and \(\rho'\) are equivalent if there exists a complex-linear isomorphism \(e:V\to W\) such that
\[
e(\rho(\gamma)v)=\rho'(\gamma)e(v)
\]
for every \(\gamma\in\Gamma\) and every \(v\in V\).

To state the remaining definitions, we recall the setting of parabolic induction and polynomial labels over a finite field. Let \(K\) be a finite field with \(q\) elements. For a finite set \(A\), let \(\mathrm{GL}_A(K)\) denote the group of invertible \(A\times A\) matrices over \(K\). When \(A=\mathrm{Fin}(n)=\{0,\dots,n-1\}\), we write \(\mathrm{GL}_n(K)\). For a group \(G\), let \(\mathrm{FDRep}_{\mathbb C}(G)\) denote the category of finite-dimensional complex representations of \(G\); an object of this category is simple if it is irreducible. For a representation \(\pi\), its underlying vector space is denoted \(V_\pi\), and its linear action is denoted \(\pi(g)\).

Let \(\overline K\) be an algebraic closure of \(K\). A label convention \(C\) for \(K\) consists of a monoid homomorphism \(\chi_C:\overline K\to\mathbb C\) whose restriction to \(\overline K^\times\) is injective, together with elements \(u_d\in\overline K\) for \(d\ge1\) such that \(\operatorname{ord}(u_d)=q^d-1\) and
\[
u_{de}^{(q^{de}-1)/(q^d-1)}=u_d
\]
for all \(d,e\ge1\). Here \(\operatorname{ord}\) is the multiplicative order.

Let \(C\) be a label convention for \(K\). A label map \(O\) over \(C\) assigns to each \(d\ge0\) and each \(\pi\in\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_d(K))\) a polynomial \(O_d(\pi)\in K[X]\), subject to the following conditions.

1. If \(\pi\cong\pi'\), then \(O_d(\pi)=O_d(\pi')\).
2. If \(d\ge1\) and \(\pi\) is simple and cuspidal, then \(O_d(\pi)\) is monic, irreducible, not equal to \(X\), and has degree \(d\).
3. If \(d\ge1\), \(\pi\) and \(\pi'\) are simple cuspidal representations, and \(O_d(\pi)=O_d(\pi')\), then \(\pi\cong\pi'\).
4. For every simple \(\pi\in\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_1(K))\) and every \(x\in K^\times\), suppose that for every \(\gamma\in\mathrm{GL}_1(K)\) and every \(m\ge0\) such that \(u_1^m=\iota_K(\det\gamma)\) in \(\overline K\), one has
\[
\operatorname{tr}\pi(\gamma)=\chi_C(\iota_K(x))^m.
\]
Then \(O_1(\pi)=X-x\). Here \(\iota_K:K\to\overline K\) is the inclusion and \(\operatorname{tr}\) is the trace of the linear operator \(\pi(\gamma)\).

Let \(A\) be a finite set, let \(s\ge0\), and let \(b:A\to\mathrm{Fin}(s)=\{0,\dots,s-1\}\). For a matrix \(M=(m_{ij})\) over \(K\), say that \(M\) is block upper triangular relative to \(b\) if \(m_{ij}=0\) whenever \(b(j)<b(i)\). Let \(P_b\) be the subgroup of \(\mathrm{GL}_A(K)\) consisting of matrices \(g\) such that both \(g\) and \(g^{-1}\) are block upper triangular relative to \(b\). Let \(U_b\) be the subset of \(P_b\) consisting of those \(g\) with \(g_{ij}=\delta_{ij}\) whenever \(b(i)=b(j)\), where \(\delta_{ij}\) is the Kronecker delta.

A representation \(\pi\in\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_A(K))\) is cuspidal if, for every \(s\ge2\), every surjection \(b:A\to\mathrm{Fin}(s)\), and every vector \(v\in V_\pi\), the condition that \(v\) is fixed by every element of \(U_b\) implies \(v=0\).

Next, let \(I,J\) be finite sets and let \(e:I\to J\) be a bijection. Let \(\alpha_e:\mathrm{GL}_I(K)\to\mathrm{GL}_J(K)\) be the group isomorphism sending a matrix \(M=(m_{ij})\) to the matrix \(N=(n_{kl})\) with \(n_{kl}=m_{e^{-1}(k),e^{-1}(l)}\). For \(\pi\in\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_I(K))\), the transported representation \(\operatorname{transp}_e(\pi)\in\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_J(K))\) is defined on the same vector space by
\[
\operatorname{transp}_e(\pi)(g)=\pi(\alpha_e^{-1}(g))
\]
for \(g\in\mathrm{GL}_J(K)\).

Let \(A\) be a finite set, let \(s\ge0\), let \(b:A\to\mathrm{Fin}(s)\), and for each \(c\in\mathrm{Fin}(s)\) put \(A_c=\{i\in A:b(i)=c\}\). Suppose \(\lambda_c\in\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_{A_c}(K))\) for each \(c\). For \(p\in P_b\), let \(p_c\in\mathrm{GL}_{A_c}(K)\) be the diagonal block of \(p\) indexed by \(A_c\). Set
\[
\pi_b(p)=\bigotimes_{c\in\mathrm{Fin}(s)}\lambda_c(p_c)
\]
acting on \(V_b=\bigotimes_{c\in\mathrm{Fin}(s)}V_{\lambda_c}\). Let \(H_b(\lambda)\) be the complex vector space of functions \(\varphi:\mathrm{GL}_A(K)\to V_b\) satisfying
\[
\varphi(px)=\pi_b(p)\varphi(x)
\]
for all \(p\in P_b\) and \(x\in\mathrm{GL}_A(K)\). The induced representation \(\operatorname{Ind}_b(\lambda)\) of \(\mathrm{GL}_A(K)\) on \(H_b(\lambda)\) is defined by
\[
(g\cdot\varphi)(x)=\varphi(xg).
\]

Let \(G\) be a group, let \(\pi\) be a finite-dimensional complex representation of \(G\) with space \(V_\pi\), and let \(\rho\) be any complex representation of \(G\) with space \(V_\rho\). We say that \(\pi\) is a constituent of \(\rho\) if there exists a nonzero \(G\)-equivariant complex-linear map \(V_\pi\to V_\rho\).

Let \(O\) be a label map over \(C\). For a finite set \(A\), fix a bijection \(e_A:A\to\mathrm{Fin}(|A|)\). For \(\sigma\in\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_A(K))\), define
\[
O_A(\sigma)=O_{|A|}(\operatorname{transp}_{e_A}(\sigma)).
\]
For \(\pi\in\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_A(K))\) and \(r\in K[X]\), we say that \(\pi\) has label \(r\) with respect to \(O\) if there exist \(s\ge0\), a surjection \(b:A\to\mathrm{Fin}(s)\), and simple cuspidal representations \(\lambda_c\in\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_{A_c}(K))\) for \(c\in\mathrm{Fin}(s)\), such that \(\pi\) is a constituent of \(\operatorname{Ind}_b(\lambda)\) and
\[
r=\prod_{c\in\mathrm{Fin}(s)}O_{A_c}(\lambda_c).
\]
Here \(A_c=\{i\in A:b(i)=c\}\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.TranspO -->
**Definition 2 (Transport invariance of labels).** Let \(K\) be a finite field, let \(C\) be a label convention for \(K\), and let \(O\) be a label map over \(C\). The transport property for \(O\) is the following assertion. For all finite sets \(I,J\), every bijection \(e:I\to J\), and every \(R\in\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_I(K))\), one has:

1. if \(R\) is simple, then \(\operatorname{transp}_e(R)\) is simple;
2. for every \(r\in K[X]\), if \(R\) has label \(r\) with respect to \(O\), then \(\operatorname{transp}_e(R)\) has label \(r\) with respect to \(O\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.HCDisjointO -->
**Definition 3 (Disjointness of two labeled blocks).** Let \(K\) be a finite field, let \(C\) be a label convention for \(K\), and let \(O\) be a label map over \(C\). The disjointness property for \(O\) is the following assertion. For every \(n\ge0\), every surjection \(b:\mathrm{Fin}(n)\to\mathrm{Fin}(2)\), every two families \((\tau_c)_{c\in\mathrm{Fin}(2)}\) and \((\tau'_c)_{c\in\mathrm{Fin}(2)}\), where \(\tau_c,\tau'_c\in\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_{I_c}(K))\) with \(I_c=\{i\in\mathrm{Fin}(n):b(i)=c\}\), and every pair \(h_0,h_1\in K[X]\), suppose that:

1. for each \(c\in\mathrm{Fin}(2)\), both \(\tau_c\) and \(\tau'_c\) are simple, and both have label \(h_c\) with respect to \(O\);
2. \(h_0\) and \(h_1\) are coprime in \(K[X]\), meaning they generate the unit ideal.

Then:

1. there exists a simple \(\sigma\in\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_n(K))\) such that the representation underlying \(\sigma\) is equivalent to the induced representation \(\operatorname{Ind}_b(\tau)\);
2. if \(\operatorname{Ind}_b(\tau)\) is equivalent to \(\operatorname{Ind}_b(\tau')\), then for each \(c\in\mathrm{Fin}(2)\), \(\tau_c\) is equivalent to \(\tau'_c\).
