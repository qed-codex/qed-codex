---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/FIwasawaB.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the elementary matrix side of an Iwasawa decomposition over a valued field. The central results are that permutation matrices commuting with index reversal and certain rank-two elementary matrices are unitary for a twisted Hermitian form, and that, when the parameters are integral, these matrices have integral entries. The main structural conclusion is that an integral unitary matrix defines an element of the compact subgroup \(K_\sigma(n)\), and conversely every element of \(K_\sigma(n)\) has an integral underlying matrix.

Throughout, \(L\) is a field, \(n\) is a natural number, and indices are the elements of \(\{0,\dots,n-1\}\). For an index \(i\), write \(i^{\mathrm{rev}}=n-1-i\). For a field endomorphism \(\sigma:L\to L\) and vectors \(x,y\in L^n\), define
\[
H_\sigma(x,y)=\sum_{j=0}^{n-1}\sigma(x_{j^{\mathrm{rev}}})y_j .
\]
Let \(J_n\) be the anti-identity matrix with entry \(1\) when \(i+j+1=n\) and entry \(0\) otherwise. For a matrix \(M\), let \(T_\sigma(M)\) be the \(\sigma\)-twisted transpose, with entries
\[
T_\sigma(M)_{ij}=\sigma(M_{ji}).
\]
A matrix \(M\) is called \(\sigma\)-unitary if
\[
T_\sigma(M)J_nM=J_n.
\]
Let \(G_\sigma(n)\subseteq GL_n(L)\) be the subgroup of invertible matrices \(g\) satisfying \(T_\sigma(g)J_ng=J_n\). For a matrix \(M\), write
\[
I_\sigma(M)=J_nT_\sigma(M)J_n.
\]
When \(M\) is \(\sigma\)-unitary, \(I_\sigma(M)\) is a two-sided inverse of \(M\); the corresponding element of \(G_\sigma(n)\) with underlying matrix \(M\) and inverse \(I_\sigma(M)\) is denoted \(\Phi_\sigma(M)\).

When \(L\) carries a valuation \(v\) with value group the multiplicative copy of \(\mathbb Z\) with a zero adjoined, write
\[
\mathcal O_L=\{x\in L: v(x)\le 1\}
\]
for the valuation ring of integral elements. Let \(K_\sigma(n)\subseteq G_\sigma(n)\) be the intersection of \(G_\sigma(n)\) with the image of \(GL_n(\mathcal O_L)\) under the base-change map induced by the inclusion \(\mathcal O_L\hookrightarrow L\).

<!-- lean: Formalism.UG.P.fIwasawaP -->
**Definition 1 (Permutation matrix).** For a permutation \(\pi\) of the index set, let \(P_\pi\) be the matrix with entries
\[
(P_\pi)_{ij}=\begin{cases}1,&\pi(i)=j,\\0,&\pi(i)\ne j.\end{cases}
\]

<!-- lean: Formalism.UG.P.permMatrix_mulVec₂ -->
**Lemma 2 (Action of a permutation matrix on vectors).** For every vector \(u\in L^n\),
\[
P_\pi u=(u_{\pi(i)})_{i=0}^{n-1}.
\]
Indeed, the \(i\)-th component of \(P_\pi u\) is the sum of \((P_\pi)_{ij}u_j\) over \(j\), and only the term with \(j=\pi(i)\) survives.

<!-- lean: Formalism.UG.P.permMatrix_mul_apply₂ -->
**Lemma 3 (Left multiplication by a permutation matrix permutes rows).** For every matrix \(R\) and all indices \(i,j\),
\[
(P_\pi R)_{ij}=R_{\pi(i),j}.
\]
This follows from the matrix product formula: the sum over \(k\) of \((P_\pi)_{ik}R_{kj}\) has the single nonzero term \(k=\pi(i)\).

<!-- lean: Formalism.UG.P.permMatrix_isUnitary_of_commute_rev -->
**Proposition 4 (Reversal-commuting permutation matrices are unitary).** If \(\pi(i^{\mathrm{rev}})=(\pi(i))^{\mathrm{rev}}\) for every index \(i\), then \(P_\pi\) is \(\sigma\)-unitary.

By the isometry criterion from the preceding Iwasawa module, a matrix is \(\sigma\)-unitary whenever it preserves \(H_\sigma\). Using Lemma 2 and the commutation of \(\pi\) with reversal,
\[
H_\sigma(P_\pi x,P_\pi y)
=\sum_j\sigma(x_{\pi(j^{\mathrm{rev}})})y_{\pi(j)}
=\sum_j\sigma(x_{(\pi(j))^{\mathrm{rev}}})y_{\pi(j)}.
\]
Reindexing the sum by the permutation \(\pi\) gives \(H_\sigma(x,y)\). Hence \(P_\pi\) preserves \(H_\sigma\) and is \(\sigma\)-unitary.

<!-- lean: Formalism.UG.P.fIwasawaE -->
**Definition 5 (Rank-two elementary matrix).** For vectors \(e,z\in L^n\) and a scalar \(c\in L\), define \(E_\sigma(e,z,c)\) to be the matrix with entries
\[
E_\sigma(e,z,c)_{ij}
=\delta_{ij}+z_i\sigma(e_{j^{\mathrm{rev}}})
-e_i\sigma(z_{j^{\mathrm{rev}}})
+c\,e_i\sigma(e_{j^{\mathrm{rev}}}).
\]

<!-- lean: Formalism.UG.P.fIwasawa_E_mulVec -->
**Lemma 6 (Vector action of the elementary matrix).** For every vector \(w\in L^n\),
\[
E_\sigma(e,z,c)w
=w+H_\sigma(e,w)z-H_\sigma(z,w)e+cH_\sigma(e,w)e.
\]
This is an entrywise computation using the definition of \(H_\sigma\) and the matrix-vector product.

<!-- lean: Formalism.UG.P.fIwasawa_E_un -->
**Theorem 7 (Unitarity of the elementary matrix).** Suppose \(\sigma\) is an involution, so \(\sigma(\sigma(x))=x\) for all \(x\in L\). Let \(p,q\in L^n\) and \(d\in L\). Assume
\[
H_\sigma(p,p)=0,\qquad H_\sigma(p,q)=0,\qquad d+\sigma(d)+H_\sigma(q,q)=0.
\]
Then \(E_\sigma(p,q,d)\) is \(\sigma\)-unitary.

It suffices by the same isometry criterion to prove that \(E_\sigma(p,q,d)\) preserves \(H_\sigma\). The pairing \(H_\sigma\) is additive in each variable, is \(\sigma\)-linear in the first variable and linear in the second, and satisfies
\[
H_\sigma(y,x)=\sigma(H_\sigma(x,y))
\]
because \(\sigma\) is an involution. Put
\[
a=H_\sigma(p,w),\quad b=H_\sigma(q,w),\quad
a'=H_\sigma(p,w'),\quad b'=H_\sigma(q,w'),\quad h=H_\sigma(q,q).
\]
By Lemma 6,
\[
Ew=w+aq+(da-b)p,\qquad Ew'=w'+a'q+(da'-b')p.
\]
Expanding \(H_\sigma(Ew,Ew')\) with the bilinearity and symmetry identities, and using \(H_\sigma(p,p)=H_\sigma(p,q)=0\), all cross terms cancel except
\[
H_\sigma(Ew,Ew')
=H_\sigma(w,w')+\sigma(a)a'\bigl(d+\sigma(d)+h\bigr).
\]
The last factor vanishes by hypothesis, so \(H_\sigma(Ew,Ew')=H_\sigma(w,w')\). Therefore \(E_\sigma(p,q,d)\) is \(\sigma\)-unitary.

<!-- lean: Formalism.UG.P.fIwasawaInt -->
**Definition 8 (Integral matrix).** Let \(v\) be a valuation on \(L\) with value group the multiplicative copy of \(\mathbb Z\) with a zero adjoined. A matrix \(M\) is integral if
\[
v(M_{ij})\le 1
\]
for all indices \(i,j\), equivalently, if every entry of \(M\) lies in \(\mathcal O_L\).

<!-- lean: Formalism.UG.P.fIwasawa_int_mul -->
**Lemma 9 (Integral matrices are closed under multiplication).** If matrices \(A\) and \(B\) are integral, then \(AB\) is integral.

For the \((i,j)\)-entry,
\[
(AB)_{ij}=\sum_k A_{ik}B_{kj}.
\]
The ultrametric inequality for the valuation gives
\[
v((AB)_{ij})\le \max_k v(A_{ik}B_{kj})
=\max_k v(A_{ik})v(B_{kj})\le 1,
\]
using integrality of \(A\) and \(B\).

<!-- lean: Formalism.UG.P.fIwasawa_int_one -->
**Lemma 10 (The identity matrix is integral).** The identity matrix is integral, since its entries are \(1\) or \(0\), and both have valuation at most \(1\).

<!-- lean: Formalism.UG.P.fIwasawa_int_inv -->
**Lemma 11 (The twisted conjugate of an integral matrix is integral).** Suppose \(\sigma\) preserves the valuation, so \(v(\sigma(x))=v(x)\) for all \(x\in L\). If \(N\) is integral, then \(I_\sigma(N)=J_nT_\sigma(N)J_n\) is integral.

Indeed, the entries of \(T_\sigma(N)\) are \(\sigma(N_{ji})\), so
\[
v(T_\sigma(N)_{ij})=v(\sigma(N_{ji}))=v(N_{ji})\le 1.
\]
Thus \(T_\sigma(N)\) is integral. The anti-identity matrix \(J_n\) is integral, and Lemma 9 shows that the product \(J_nT_\sigma(N)J_n\) is integral.

<!-- lean: Formalism.UG.P.fIwasawa_int_P -->
**Lemma 12 (Permutation matrices are integral).** For every permutation \(\rho\), the permutation matrix \(P_\rho\) is integral, because all its entries are \(0\) or \(1\).

<!-- lean: Formalism.UG.P.fIwasawa_int_E -->
**Lemma 13 (Integrality of elementary matrices).** Suppose \(\sigma\) preserves the valuation. Let \(r,s\in L^n\) and \(t\in L\). If
\[
v(r_i)\le 1,\qquad v(s_i)\le 1\quad\text{for all }i,
\qquad v(t)\le 1,
\]
then \(E_\sigma(r,s,t)\) is integral.

The \((i,j)\)-entry is
\[
\delta_{ij}+s_i\sigma(r_{j^{\mathrm{rev}}})
-r_i\sigma(s_{j^{\mathrm{rev}}})
+t\,r_i\sigma(r_{j^{\mathrm{rev}}}).
\]
The first term is \(0\) or \(1\). The second term has valuation at most \(v(s_i)v(\sigma(r_{j^{\mathrm{rev}}}))\le 1\). The third term is similarly at most \(1\). The fourth term has valuation at most
\[
v(t)v(r_i)v(\sigma(r_{j^{\mathrm{rev}}}))\le 1.
\]
The ultrametric inequality for the valuation then gives \(v(E_\sigma(r,s,t)_{ij})\le 1\).

<!-- lean: Formalism.UG.P.fIwasawa_mk_mem_K -->
**Theorem 14 (Integral unitary matrices lie in the compact subgroup).** Suppose \(\sigma\) preserves the valuation. Let \(M\) be a \(\sigma\)-unitary matrix that is integral. Then \(\Phi_\sigma(M)\) belongs to \(K_\sigma(n)\).

Set \(M^\#=I_\sigma(M)=J_nT_\sigma(M)J_n\). By Lemma 11, \(M^\#\) is integral. Let \(C\) and \(D\) be the matrices over \(\mathcal O_L\) whose entries are \(M_{ij}\) and \(M^\#_{ij}\), respectively. These are well defined because both matrices are integral. Since \(M\) is \(\sigma\)-unitary, \(M^\#\) is its two-sided inverse, so
\[
MM^\#=1_n,\qquad M^\#M=1_n
\]
over \(L\). The base-change map \(M_n(\mathcal O_L)\to M_n(L)\) is injective, so these identities also hold over \(\mathcal O_L\):
\[
CD=1_n,\qquad DC=1_n.
\]
Thus \(C\in GL_n(\mathcal O_L)\). Its image in \(GL_n(L)\) has underlying matrix \(M\), so the element \(\Phi_\sigma(M)\in G_\sigma(n)\) lies in the image of \(GL_n(\mathcal O_L)\). Hence \(\Phi_\sigma(M)\in K_\sigma(n)\).

<!-- lean: Formalism.UG.P.fIwasawa_K_int -->
**Theorem 15 (Elements of the compact subgroup have integral matrices).** Let \(k\in G_\sigma(n)\). If \(k\in K_\sigma(n)\), then the underlying matrix of \(k\) is integral.

By definition of \(K_\sigma(n)\), there exists \(k'\in GL_n(\mathcal O_L)\) whose image under base change is \(k\). For every entry,
\[
k_{ij}=k'_{ij}\quad\text{viewed in }L,
\]
and \(k'_{ij}\in\mathcal O_L\). Hence \(v(k_{ij})\le 1\) for all \(i,j\). Therefore the underlying matrix of \(k\) is integral.
