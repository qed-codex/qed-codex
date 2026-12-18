---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/ExistsSmulMemOfFinrankEq.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the real saturation property for the Harder–Narasimhan formalism: given an additive map from an \(R\)-module to a finite-dimensional real inner product space, an \(R\)-submodule \(N\) of an \(R\)-submodule \(L\), and a lattice condition on the image of \(L\), one can find an \(R\)-submodule \(N'\) between \(N\) and \(L\) whose image is exactly the saturation of the image of \(N\) inside the image of \(L\). The proof combines an integer-rank saturation lemma with a description of image lattices. The central idea is to saturate the image lattice of \(N\) inside the image lattice of \(L\); equal ranks force the quotient to be torsion, and injectivity of the map on \(L\) allows that torsion relation to be lifted to a genuine \(R\)-submodule.

<!-- lean: Formalism.HN.exists_smul_mem_of_finrank_eq -->
**Theorem 1 (Integer saturation from equal rank).** Let \(G\) be an abelian group. Let \(M\) and \(Q\) be \(\mathbb Z\)-submodules of \(G\), with \(M\) finitely generated as a \(\mathbb Z\)-module. If \(Q\subseteq M\) and the \(\mathbb Z\)-ranks of \(M\) and \(Q\) are equal, then for every \(g\in M\) there is a nonzero integer \(k\) such that \(k g\in Q\).

Proof. Let \(P\) be the preimage of \(Q\) under the inclusion \(M\to G\); equivalently,
\[
P=\{m\in M : m\in Q\}.
\]
Since \(Q\subseteq M\), the submodule \(P\) is just \(Q\) regarded inside \(M\), so \(P\) has the same \(\mathbb Z\)-rank as \(Q\). Hence the quotient \(M/P\) has \(\mathbb Z\)-rank zero:
\[
\operatorname{rank}_{\mathbb Z}(M/P)
=
\operatorname{rank}_{\mathbb Z}M-\operatorname{rank}_{\mathbb Z}P
=
0.
\]
Because \(M\) is finitely generated as a \(\mathbb Z\)-module, so is \(M/P\). A finitely generated \(\mathbb Z\)-module of rank zero is torsion, so the class of \(g\) in \(M/P\) is annihilated by some nonzero integer \(k\). Thus \(k g\in P\subseteq Q\).

Recall that for an additive homomorphism \(\phi:W\to H\) from an \(R\)-module \(W\) to a normed real inner product space \(H\), and an \(R\)-submodule \(D\subseteq W\), we write \(\operatorname{zl}(\phi,D)\) for the image \(\phi(D)\), regarded as a \(\mathbb Z\)-submodule of \(H\).

<!-- lean: Formalism.HN.satR_mem_zl -->
**Lemma 2 (Membership in an image lattice).** Let \(R\) be a ring, \(W\) an \(R\)-module, \(H\) a normed real inner product space, \(\phi:W\to H\) an additive homomorphism, \(D\subseteq W\) an \(R\)-submodule, and \(z\in H\). Then \(z\in\operatorname{zl}(\phi,D)\) if and only if there exists \(d\in D\) such that \(\phi(d)=z\).

Proof. By definition, \(\operatorname{zl}(\phi,D)\) is the set of all values \(\phi(d)\) with \(d\in D\), considered as a \(\mathbb Z\)-submodule. Membership is therefore exactly the existence of such a \(d\in D\).

<!-- lean: Formalism.HN.real_saturation_property -->
**Theorem 3 (Real saturation property).** Let \(R\) be a ring, \(V\) an \(R\)-module, and \(K\) a finite-dimensional real inner product space with its norm topology. Let \(\rho:V\to K\) be an additive homomorphism. Let \(L\) and \(N\) be \(R\)-submodules of \(V\) with \(N\subseteq L\). Assume the lattice condition on \(L\): the restriction of \(\rho\) to \(L\) is injective, and the \(\mathbb Z\)-submodule \(\operatorname{zl}(\rho,L)\) is discrete in \(K\). Then there exists an \(R\)-submodule \(N'\subseteq V\) such that
\[
N\subseteq N'\subseteq L
\qquad\text{and}\qquad
\operatorname{zl}(\rho,N')
=
\operatorname{zl}(\rho,L)\cap \operatorname{span}_{\mathbb R}\bigl(\operatorname{zl}(\rho,N)\bigr),
\]
where the real span is taken inside \(K\).

Proof. Put
\[
A=\operatorname{zl}(\rho,L),\qquad
B=\operatorname{zl}(\rho,N),\qquad
S=A\cap \operatorname{span}_{\mathbb R}(B).
\]
Since \(N\subseteq L\), we have \(B\subseteq A\). The lattice condition says that \(\rho\) is injective on \(L\) and that \(A\) is discrete. The imported saturation property for the nested \(\mathbb Z\)-submodules \(B\subseteq A\), using discreteness of \(A\), gives
\[
B\subseteq S\subseteq A
\qquad\text{and}\qquad
\operatorname{rank}_{\mathbb Z}S=\operatorname{rank}_{\mathbb Z}B.
\]
Moreover \(S\subseteq A\) is discrete, and a discrete subgroup of the finite-dimensional real vector space \(K\) is finitely generated as a \(\mathbb Z\)-module. Therefore Theorem 1 applies to the pair \(S\) and \(B\): for every \(y\in S\) there exists a nonzero integer \(a\) such that \(a y\in B\). We use this fact below.

Define
\[
N'=\{v\in L : \rho(v)\in S\}.
\]
We first check that \(N'\) is an \(R\)-submodule of \(V\). If \(v_1,v_2\in L\) and \(\rho(v_i)\in S\), then \(v_1+v_2\in L\) and
\[
\rho(v_1+v_2)=\rho(v_1)+\rho(v_2)\in S,
\]
because \(S\) is additive. Also \(0\in L\) and \(\rho(0)=0\in S\). For scalar closure, let \(c\in R\) and \(v\in L\) with \(\rho(v)\in S\). Then \(c v\in L\). By the fact above, choose a nonzero integer \(a\) with \(a\rho(v)\in B\). Since \(a\rho(v)\in B=\operatorname{zl}(\rho,N)\), there exists \(u\in N\) such that
\[
\rho(u)=a\rho(v).
\]
Now \(u\in N\subseteq L\) and \(a v\in L\), and
\[
\rho(u)=a\rho(v)=\rho(a v).
\]
Injectivity of \(\rho\) on \(L\) therefore gives \(u=a v\). Hence \(a v\in N\). Since \(N\) is an \(R\)-submodule,
\[
a(c v)=c(a v)\in N.
\]
Thus
\[
a\rho(c v)=\rho(a c v)\in B.
\]
Because \(a\neq 0\),
\[
\rho(c v)=\frac1a\,a\rho(c v)
\]
lies in the real span of \(B\). Also \(c v\in L\), so \(\rho(c v)\in A\). Hence \(\rho(c v)\in S\), proving scalar closure. Therefore \(N'\) is an \(R\)-submodule of \(V\).

We have \(N\subseteq N'\): if \(u\in N\), then \(u\in L\) and \(\rho(u)\in B\subseteq S\), so \(u\in N'\). Also \(N'\subseteq L\) by definition.

It remains to identify the image. If \(y\in\operatorname{zl}(\rho,N')\), then \(y=\rho(v)\) for some \(v\in N'\). By definition of \(N'\), we have \(v\in L\) and \(\rho(v)\in S\), so \(y\in S\). Conversely, if \(y\in S\), then \(y\in A=\operatorname{zl}(\rho,L)\), so \(y=\rho(v)\) for some \(v\in L\). Since \(y\in S\), this \(v\) lies in \(N'\), and therefore \(y\in\operatorname{zl}(\rho,N')\). Hence
\[
\operatorname{zl}(\rho,N')=S
=
\operatorname{zl}(\rho,L)\cap \operatorname{span}_{\mathbb R}\bigl(\operatorname{zl}(\rho,N)\bigr).
\]
This proves the real saturation property.
