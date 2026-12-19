---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Heckebasic.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the elementary Hecke algebra attached to a group \(G\) and a subgroup \(K\). The central objects are the Hecke module of bi-\(K\)-invariant functions on \(G\) with finite double-coset support, the double-coset indicators, and the convolution and Hecke-module actions. The main results are: double-coset indicators belong to the Hecke module; the indicator of the identity double coset is a two-sided identity for convolution and acts as the identity on Hecke-module functions; the Hecke module is linearly equivalent to the module of finitely supported functions on the double-coset space \(K\backslash G/K\); and the standard operator \(T_j\) for \(\mathrm{GL}_n\) belongs to the relevant Hecke module. The underlying idea is that a bi-invariant function is constant on each double coset, so it may be evaluated on any chosen double-coset representative, while finite double-coset support descends to finite support on the double-coset quotient.

Throughout, \(G\) is a group and \(K\le G\) is a subgroup. When a scalar ring is needed, \(R\) denotes a commutative ring. For \(g\in G\), the double coset is
\[
K g K=\{u g v:u,v\in K\}.
\]
A function \(f:G\to R\) is bi-\(K\)-invariant if \(f(u g v)=f(g)\) for all \(u,v\in K\) and \(g\in G\). It has finite double-coset support if there is a finite set \(S\subseteq G\) such that \(f(g)\ne0\) implies \(g\in K s K\) for some \(s\in S\). The Hecke module \(\mathcal H_R(K)\) is the \(R\)-submodule of all functions \(G\to R\) satisfying these two properties. For a commutative ring \(R\) and \(g\in G\), let \(e_g:G\to R\) be the indicator function of \(K g K\), equal to \(1\) on \(K g K\) and \(0\) outside it.

Let \(G/K\) denote the quotient set of left cosets of \(K\), and for \(x\in G/K\) let \(\dot x\in G\) be its chosen representative. Let \(K\backslash G/K\) denote the set of double cosets, and for a double coset \(C\) let \(\dot C\in G\) be its chosen representative. For a subgroup \(K\le G\) and functions \(f_1,f_2:G\to R\), define the convolution
$$
(f_1\star_K f_2)(g)=\sum_{x\in G/K} f_1(\dot x)\, f_2(\dot x^{-1}g),
$$
where the sum is the finitary sum over the quotient. Let \(K\backslash G/K\to_0 R\) denote the \(R\)-module of finitely supported functions from the set of double cosets to \(R\).

<!-- lean: Formalism.UG.P.mem_dc_iff -->
**Lemma 1 (Description of a double coset).** For all \(g,x\in G\), one has \(x\in K g K\) if and only if there exist \(u,v\in K\) such that \(x=u g v\).

Indeed, this is exactly the defining description of the double coset.

<!-- lean: Formalism.UG.P.mem_dc_one -->
**Lemma 2 (The double coset of the identity).** For every \(x\in G\), one has \(x\in K 1 K\) if and only if \(x\in K\).

If \(x=u1v=uv\) with \(u,v\in K\), then \(x\in K\). Conversely, if \(x\in K\), then \(x=x\cdot 1\cdot 1\in K1K\).

<!-- lean: Formalism.UG.P.ind_biInv -->
**Lemma 3 (Indicators of invariant sets are bi-invariant).** Let \(R\) be a commutative ring, and let \(T\subseteq G\) be stable under left and right multiplication by \(K\), meaning that \(u x v\in T\) whenever \(u,v\in K\) and \(x\in T\). Then the indicator function \(G\to R\) of \(T\) is bi-\(K\)-invariant.

If \(x\in T\), then \(u x v\in T\), so both indicator values are \(1\). If \(x\notin T\), then \(u x v\) cannot lie in \(T\); otherwise applying \(u^{-1}\) and \(v^{-1}\), which lie in \(K\), would give \(x\in T\), a contradiction. Hence both indicator values are \(0\).

<!-- lean: Formalism.UG.P.dc_stable -->
**Lemma 4 (Double cosets are stable under \(K\) on both sides).** For every \(g\in G\), every \(u,v\in K\), and every \(x\in K g K\), one has \(u x v\in K g K\).

Write \(x=c g d\) with \(c,d\in K\). Then \(u x v=(u c)g(d v)\), and \(u c,d v\in K\), so the product lies in \(K g K\).

<!-- lean: Formalism.UG.P.mem_hecke_iff -->
**Lemma 5 (Membership in the Hecke module).** Let \(R\) be a commutative ring. A function \(f:G\to R\) belongs to \(\mathcal H_R(K)\) if and only if it is bi-\(K\)-invariant and has finite double-coset support.

This is the defining carrier condition for the Hecke submodule.

<!-- lean: Formalism.UG.P.dosetInd_of_mem -->
**Lemma 6 (The double-coset indicator on its double coset).** Let \(R\) be a commutative ring. If \(x\in K g K\), then \(e_g(x)=1\).

This is the defining property of the indicator function.

<!-- lean: Formalism.UG.P.dosetInd_of_not_mem -->
**Lemma 7 (The double-coset indicator off its double coset).** Let \(R\) be a commutative ring. If \(x\notin K g K\), then \(e_g(x)=0\).

Again this is immediate from the definition of the indicator.

<!-- lean: Formalism.UG.P.out_mem_of_eq_one -->
**Lemma 8 (The representative of the identity coset lies in \(K\)).** If \(q\in G/K\) is the coset of the identity, then its chosen representative \(\dot q\) lies in \(K\).

The representative \(\dot q\) lies in the same coset as \(1\); by the defining equivalence relation of \(G/K\), this means \(\dot q\in K\).

<!-- lean: Formalism.UG.P.out_not_mem_of_ne_one -->
**Lemma 9 (The representative of a nonidentity coset does not lie in \(K\)).** If \(q\in G/K\) is not the identity coset, then \(\dot q\notin K\).

If \(\dot q\in K\), then its coset would be the identity coset, contrary to the hypothesis.

<!-- lean: Formalism.UG.P.double_coset_indicator_mem -->
**Theorem 10 (Double-coset indicators belong to the Hecke module).** For every group \(G\), subgroup \(K\), commutative ring \(R\), and \(g\in G\), the indicator \(e_g\) lies in \(\mathcal H_R(K)\).

The set \(K g K\) is stable under left and right multiplication by \(K\) by Lemma 4, so Lemma 3 shows that \(e_g\) is bi-\(K\)-invariant. If \(e_g(x)\ne0\), then \(x\in K g K\), so the support of \(e_g\) is contained in the single double coset \(K g K\). Taking \(S_g=\{g\}\) gives finite double-coset support. Hence \(e_g\in\mathcal H_R(K)\) by Lemma 5.

<!-- lean: Formalism.UG.P.hecke_algebra_unit -->
**Theorem 11 (The identity double coset is a two-sided convolution identity).** For every group \(G\), subgroup \(K\), commutative ring \(R\), and \(f\in\mathcal H_R(K)\),
\[
e_1\star_K f=f \qquad\text{and}\qquad f\star_K e_1=f.
\]

For the first identity, compute
\[
(e_1\star_K f)(g)=\sum_{x\in G/K} e_1(\dot x)\,f(\dot x^{-1}g).
\]
By Lemmas 8 and 9, \(e_1(\dot x)=1\) when \(x\) is the identity coset, and \(e_1(\dot x)=0\) when \(x\) is not the identity coset. Thus all terms with \(x\ne 1K\) vanish, leaving only the identity term, where \(e_1(\dot 1)=1\). Its representative \(\dot 1\) lies in \(K\). Since \(\dot 1\in K\), also \(\dot 1^{-1}\in K\), so bi-\(K\)-invariance applied with left factor \(\dot 1^{-1}\) and right factor \(1\) gives \(f(\dot 1^{-1}\cdot g\cdot 1)=f(g)\), that is, \(f(\dot 1^{-1}g)=f(g)\). Hence \(e_1\star_K f=f\).

For the second identity,
\[
(f\star_K e_1)(g)=\sum_{x\in G/K} f(\dot x)\,e_1(\dot x^{-1}g).
\]
For \(x\ne gK\), we have \(\dot x^{-1}g\notin K\), so \(e_1(\dot x^{-1}g)=0\) and that term vanishes. Only the term \(x=gK\) remains; there \(\dot x^{-1}g\in K\), so \(e_1(\dot x^{-1}g)=1\), and writing \(g=\dot x k\) for some \(k\in K\), right bi-invariance of \(f\) gives \(f(g)=f(\dot x\cdot 1\cdot k)=f(\dot x)\). Thus the whole sum equals \(f(g)\), proving \(f\star_K e_1=f\).

Let \(\Gamma\le G\) be a subgroup, let \(W\) be an \(R\)-module, and let \(\rho\) be a representation of \(\Gamma\) on \(W\) over \(R\). Let \(\mathcal A_R(\Gamma,K,\rho)\) be the space of functions \(\varphi:G\to W\) satisfying
\[
\varphi(\gamma g v)=\rho(\gamma)\varphi(g)
\]
for all \(\gamma\in\Gamma\), \(g\in G\), and \(v\in K\). For \(f:G\to R\) and \(\varphi:G\to W\), define
$$
\alpha_K(f,\varphi)(g)=\sum_{x\in G/K} f(\dot x)\,\varphi(g\dot x).
$$

<!-- lean: Formalism.UG.P.hecke_action_identity -->
**Theorem 12 (The identity double coset acts as the identity on Hecke-module functions).** For every group \(G\), subgroup \(K\), commutative ring \(R\), subgroup \(\Gamma\le G\), \(R\)-module \(W\), representation \(\rho\) of \(\Gamma\) on \(W\), and every \(\varphi\in\mathcal A_R(\Gamma,K,\rho)\), one has
\[
\alpha_K(e_1,\varphi)=\varphi.
\]

Compute
\[
\alpha_K(e_1,\varphi)(g)=\sum_{x\in G/K} e_1(\dot x)\,\varphi(g\dot x).
\]
Again only the identity coset contributes. Its representative \(\dot 1\) lies in \(K\). Since \(\dot 1\in K\), applying the defining invariance of \(\varphi\) with \(\gamma=1\) and \(v=\dot 1\) gives
\[
\varphi(1\cdot g\cdot \dot 1)=\rho(1)\varphi(g),
\]
hence \(\varphi(g\dot 1)=\varphi(g)\). Therefore the sum equals \(\varphi(g)\), as required.

<!-- lean: Formalism.UG.P.mk_out_dc -->
**Lemma 13 (A representative of a double coset lies in that double coset).** For every \(g\in G\), if \(C=K g K\) is the double coset of \(g\), then there exist \(u,v\in K\) such that \(\dot C=u g v\).

The chosen representative \(\dot C\) represents the same double coset as \(g\). By the description of double-coset equality, this means \(\dot C=u g v\) for some \(u,v\in K\).

<!-- lean: Formalism.UG.P.biInv_mk_out -->
**Lemma 14 (Bi-invariant functions are constant on double cosets).** Let \(A\) be any type, let \(f:G\to A\) be bi-\(K\)-invariant, and let \(g\in G\). If \(C=K g K\), then
\[
f(\dot C)=f(g).
\]

By Lemma 13, \(\dot C=u g v\) with \(u,v\in K\). Bi-\(K\)-invariance gives \(f(\dot C)=f(u g v)=f(g)\).

<!-- lean: Formalism.UG.P.toFs -->
**Definition 15 (Map from the Hecke module to finitely supported functions on double cosets).** Let \(R\) be a commutative ring. For \(f\in\mathcal H_R(K)\), define
\[
\Phi(f):K\backslash G/K\to_0 R,\qquad \Phi(f)(C)=f(\dot C).
\]
This is well-defined as a finitely supported function: if \(f(\dot C)\ne0\), then \(\dot C\in K s K\) for some \(s\) in a finite set \(S_0\subseteq G\), so \(C=K\dot C K=K s K\). Hence only the finitely many double cosets \(K s K\) with \(s\in S_0\) can occur in the support of \(\Phi(f)\).

<!-- lean: Formalism.UG.P.toFs_apply -->
**Lemma 16 (Evaluation of the map at a double coset).** Let \(R\) be a commutative ring. For \(f\in\mathcal H_R(K)\) and \(C\in K\backslash G/K\),
\[
\Phi(f)(C)=f(\dot C).
\]

This is the defining formula for \(\Phi\).

<!-- lean: Formalism.UG.P.ofFs -->
**Definition 17 (Map from finitely supported functions on double cosets to the Hecke module).** Let \(R\) be a commutative ring. For \(c:K\backslash G/K\to_0 R\), define
\[
\Psi(c):G\to R,\qquad \Psi(c)(g)=c(K g K).
\]
Then \(\Psi(c)\in\mathcal H_R(K)\). Indeed, for \(u,v\in K\) and \(g\in G\),
\[
\Psi(c)(u g v)=c(K u g v K)=c(K g K)=\Psi(c)(g),
\]
so \(\Psi(c)\) is bi-\(K\)-invariant. For finite double-coset support, let \(S_c=\{\dot C:C\in K\backslash G/K \text{ and } c(C)\ne0\}\), which is finite. If \(\Psi(c)(g)\ne0\), then \(c(K g K)\ne0\), so \(g\in K\dot{K g K}K\), and \(\dot{K g K}\in S_c\). Hence \(S_c\) witnesses finite double-coset support.

<!-- lean: Formalism.UG.P.heckeEquiv -->
**Definition 18 (Linear equivalence between the Hecke module and finitely supported functions on double cosets).** Let \(R\) be a commutative ring. The maps \(\Phi\) and \(\Psi\) are inverse \(R\)-linear isomorphisms between \(\mathcal H_R(K)\) and \(K\backslash G/K\to_0 R\).

Linearity is pointwise. For the left inverse, if \(f\in\mathcal H_R(K)\), then
\[
\Psi(\Phi(f))(g)=\Phi(f)(K g K)=f(\dot{K g K})=f(g)
\]
by Lemma 14. For the right inverse, if \(c:K\backslash G/K\to_0 R\) and \(C\in K\backslash G/K\), then
\[
\Phi(\Psi(c))(C)=\Psi(c)(\dot C)=c(K\dot C K)=c(C),
\]
because \(\dot C\in C\). Hence \(\Phi\) and \(\Psi\) are mutually inverse.

<!-- lean: Formalism.UG.P.hecke_algebra_basis -->
**Theorem 19 (The Hecke module is linearly equivalent to finitely supported functions on double cosets).** For every group \(G\), subgroup \(K\), and commutative ring \(R\), the map
\[
\Phi:\mathcal H_R(K)\longrightarrow (K\backslash G/K\to_0 R)
\]
is an \(R\)-linear equivalence, and
\[
\Phi(f)(K g K)=f(g)
\]
for every \(f\in\mathcal H_R(K)\) and \(g\in G\).

The map \(\Phi\) is an \(R\)-linear equivalence by Definition 18. The evaluation formula follows from Lemma 14, since \(f(\dot{K g K})=f(g)\) for every \(f\in\mathcal H_R(K)\).

Now let \(L\) be a field, let \(O\subseteq L\) be a subring, and let \(n\) be a natural number. Let \(V_n(O)\le \mathrm{GL}_n(L)\) be the image of \(\mathrm{GL}_n(O)\) under the natural map induced by the inclusion \(O\hookrightarrow L\). For \(\varpi\in L\) and \(j\in\mathbb N\), let \(d_j\in M_n(L)\) be the diagonal matrix whose \(i\)-th diagonal entry, with \(i\) regarded as a natural number, is \(\varpi\) if \(i<j\) and is \(1\) otherwise. Let \(T_j:\mathrm{GL}_n(L)\to R\) be the indicator function of the set
\[
\mathcal S_j=\{g\in\mathrm{GL}_n(L):\exists a,b\in V_n(O),\ g=a\,d_j\,b\text{ in }M_n(L)\},
\]
which coincides with the double coset \(V_n(O)\,d_j\,V_n(O)\) when \(\varpi\ne0\).

<!-- lean: Formalism.UG.P.Tj_double_coset_mem -->
**Theorem 20 (The operator \(T_j\) belongs to the Hecke module).** Let \(L\) be a field, \(O\subseteq L\) a subring, \(\varpi\in L\) nonzero, \(R\) a commutative ring, and \(n,j\in\mathbb N\). Then
\[
T_j\in\mathcal H_R(V_n(O)).
\]

By Lemma 5, it suffices to verify bi-\(V_n(O)\)-invariance and finite double-coset support. For bi-invariance, apply Lemma 3 to the set \(\mathcal S_j\): if \(x\in\mathcal S_j\) has matrix representation \(x=a d_j b\) with \(a,b\in V_n(O)\), and \(a',b'\in V_n(O)\), then \(a' x b'=(a'a)\,d_j\,(b b')\) in \(M_n(L)\) with \(a'a,b b'\in V_n(O)\), so \(a' x b'\in\mathcal S_j\). For finite double-coset support, split into two cases according to whether there exists \(g_0\in\mathrm{GL}_n(L)\) with \(T_j(g_0)\ne0\). If such a \(g_0\) exists, then \(g_0\in\mathcal S_j\), so \(g_0=a_0 d_j b_0\) in \(M_n(L)\) for some \(a_0,b_0\in V_n(O)\). Taking the singleton set \(\{g_0\}\), any \(x\in\mathrm{GL}_n(L)\) with \(T_j(x)\ne0\) satisfies \(x=a d_j b\) for some \(a,b\in V_n(O)\), whence \(x=(a a_0^{-1})\,g_0\,(b_0^{-1} b)\) with \(a a_0^{-1},b_0^{-1} b\in V_n(O)\), so \(x\in V_n(O)g_0 V_n(O)\). If instead \(T_j(g)=0\) for every \(g\in\mathrm{GL}_n(L)\), then the empty set \(\emptyset\) vacuously witnesses finite double-coset support. Hence \(T_j\in\mathcal H_R(V_n(O))\).
