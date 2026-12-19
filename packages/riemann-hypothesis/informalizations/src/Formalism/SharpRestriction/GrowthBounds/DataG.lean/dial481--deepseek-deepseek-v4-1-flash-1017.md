---
module: "src/Formalism/SharpRestriction/GrowthBounds/DataG.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is definitional: it sets up the data and submodules used in a growth-bound formalism for Hida theory. The central constructions are determinant-twisted Weyl and dual-Weyl submodules, Hida place data together with lattice tuples, levels carrying group actions and characters, and a global finite-component packaging of these data. The module states no theorems; all items below are definitions, structures, or predicates.

## Preliminary constructions

For a commutative ring \(R\), a field \(K\) with an \(R\)-algebra structure, and integers \(r,n\) with \(n\le r\), write \(K[X_{i,j}]\) for the polynomial ring in variables \(X_{i,j}\) with \(1\le i\le r\), \(1\le j\le n\). For a matrix \(A=(a_{i,j})\in\operatorname{Mat}_r(K)\), the row action \(\rho_A\) is the \(K\)-algebra endomorphism
\[
\rho_A(X_{i,j})=\sum_{b=1}^{r} a_{i,b}X_{b,j}.
\]
For \(s\le r,n\), let \(D_s\) be the determinant of the upper-left \(s\times s\) submatrix of the generic matrix \((X_{i,j})\). For \(\nu:\{1,\dots,n\}\to\mathbb N\), set \(h_\nu=\prod_{s=1}^{n}D_s^{\max(0,\nu_s-\nu_{s+1})}\), where \(\nu_{n+1}=0\). For \(a,b\in\{1,\dots,r\}\) and \(k\in\mathbb N\), the divided row operator \(R_{a,b,k}\) sends a polynomial \(F\) to the coefficient of \(t^k\) in the polynomial obtained from \(F\) by substituting \(X_{i,j}\mapsto X_{i,j}+tX_{a,j}\) when \(i=b\), and \(X_{i,j}\mapsto X_{i,j}\) otherwise. The Weyl submodule \(\operatorname{weyl}(R,r,n,\nu)\) is the \(R\)-span of all polynomials obtained by applying finite words of these divided row operators to \(h_\nu\).

For \(\lambda:\{1,\dots,N\}\to\{1,\dots,M\}\to\mathbb Z\), define
\[
\lambda^{\mathrm{at}}_s(i)=
\begin{cases}
\lambda_s(i), & s \text{ odd},\\
-\lambda_s(M+1-i), & s \text{ even},
\end{cases}
\qquad 1\le s\le N,\; 1\le i\le M.
\]
Define \(\nu_\lambda(t)=\max(0,\lambda(t)-\lambda(M))\) for \(1\le t\le M\).

For a finite index set \(S\) and submodules \(U_s\subseteq K[X_{i,j}]\), the tensor product submodule \(\operatorname{Tens}_{s\in S}U_s\) is the \(R\)-span of all products \(\prod_{s\in S}\iota_s(F_s)\), where \(F_s\in U_s\) and \(\iota_s\) sends \(X_{i,j}\) in the \(s\)-th block to \(X_{s,i,j}\).

For \(r,n\) and \(\nu:\{1,\dots,n\}\to\mathbb N\), let \(w\) be the weight on variables with \(w(X_{i,j})=e_j\). The dual Weyl submodule \(\operatorname{dualWeyl}(R,r,n,\nu)\subseteq R[X_{i,j}]\) is the intersection of the weighted-homogeneous component of weight \(\nu\) with the common fixed locus of the column-addition endomorphisms \(\alpha_{l,j}\), \(1\le l<j\le n\), which send \(X_{i,j}\) to \(X_{i,j}+Y X_{i,l}\) in the presence of an extra variable \(Y\), and fix all other variables.

For \(O\) a commutative ring, \(K_f\) a field with an \(O\)-algebra structure, \(m\in\mathbb N\), \(\lambda:\{1,\dots,m+1\}\to\mathbb Z\), and \(\Lambda\subseteq K_f^{m+1}\), let \(M=m+1\). Define \(H_0(O,K_f,m,\lambda,\Lambda)=0\) if \(\lambda\) is not antitone. If \(\lambda\) is antitone, define
\[
H_0(O,K_f,m,\lambda,\Lambda)=\bigcap_{\substack{A\in\operatorname{Mat}_M(K_f)\\ \det(A)\ne 0,\;\Lambda=\operatorname{colSpan}_O(A)}}\nabla LTw(O,K_f,m,\lambda,A),
\]
where \(\nabla L(R,K,k,n,\nu,A)=\rho_A^{-1}\big(\iota_{R,K}(\operatorname{dualWeyl}(R,k,n,\nu))\big)\) is the preimage under \(\rho_A\) of the image (as an \(R\)-submodule of \(K[X_{i,j}]\) under the coefficient-inclusion map \(\iota_{R,K}:R[X_{i,j}]\to K[X_{i,j}]\)) of \(\operatorname{dualWeyl}(R,k,n,\nu)\subseteq R[X_{i,j}]\), and
\[
\nabla LTw(O,K_f,m,\lambda,A)=\det(A)^{-\lambda(M)}\nabla L(O,K_f,M,M,\nu_\lambda,A).
\]
Then \(H_{ten}(O,K_f,\lambda_0,\Lambda)=\operatorname{Tens}_{s}H_0(O,K_f,m,\lambda_0^{\mathrm{at}}_s,\Lambda_s)\).

For a ring homomorphism \(\iota:Q\to K_f\), a ring equivalence \(\sigma:Q\simeq Q\), \(s\in\mathbb N\), and a \(W\)-submodule \(L\subseteq Q^k\), define \(\operatorname{extO}(O,\iota,\sigma,s,L)\) to be the \(O\)-span of all vectors \((\iota(\sigma^s(v_i)))_{i=1}^{k}\) with \(v\in L\).

For \(\lambda_0:\{1,\dots,N\}\to\{1,\dots,M\}\to\mathbb Z\), define
\[
V_{sp}(K_f,\lambda_0)=\operatorname{Tens}_{s}\begin{cases}
\operatorname{dualWeyl}(K_f,M,M,\nu_{\lambda_0^{\mathrm{at}}_s}), & \lambda_0^{\mathrm{at}}_s\text{ antitone},\\
0, & \text{otherwise}.
\end{cases}
\]
For \(r\in\mathbb N\), define
\[
\operatorname{Ar}(r,\lambda_0)=\sum_{s=1}^{N}\sum_{\substack{1\le i\le M\\ i\le r}}\lambda_0^{\mathrm{at}}_s(i).
\]

A submodule \(L\subseteq Q^k\) is a lattice over \(W\) if \(L=\operatorname{colSpan}_W(A)\) for some matrix \(A\in\operatorname{Mat}_k(Q)\) with nonzero determinant, where \(\operatorname{colSpan}_W(A)\) is the \(W\)-span of the columns of \(A\). An edge is a pair of submodules \((\operatorname{src},\operatorname{tgt})\) of \(Q^k\). For natural numbers \(p,N,r\in\mathbb N\), an edge is a \(p\)-edge with parameters \(N,r\) if both \(\operatorname{src}\) and \(\operatorname{tgt}\) are lattices, \(\operatorname{src}\subseteq\operatorname{tgt}\), \(p\operatorname{tgt}\subseteq\operatorname{src}\), and the quotient \(\operatorname{tgt}/\operatorname{src}\) has cardinal \(p^{Nr}\).

A Hida setting for parameters \(p,N\) over \(W,Q,O,K_f\), with maps \(\iota:Q\to K_f\), \(\sigma:Q\simeq Q\), \(j:W\to O\), and \(w\in O\), consists of the following data and conditions: \(p\) is prime, \(p\ge5\), \(N\ge2\), \(N\) is even; the structure maps \(\alpha_{W,Q}:W\to Q\) and \(\alpha_{O,K_f}:O\to K_f\) are fraction-field localizations; \(p\) is irreducible in \(W\); the quotient \(W/(p)\) has cardinal \(p^N\); \(W\) is \(p\)-adically complete; for every \(x\in W\),
\[
\sigma(\alpha_{W,Q}(x))=\alpha_{W,Q}(x^p+p y)
\]
for some \(y\in W\); \(\sigma^N=1\); \(\iota\circ\alpha_{W,Q}=\alpha_{O,K_f}\circ j\); \(j\) is finite; \(O\) is complete with respect to its maximal ideal; and \(w^2=p\). A family of rows \(\lambda:\{1,\dots,N\}\to\{1,\dots,M\}\to\mathbb Z\) is dominant if every row is antitone.

<!-- lean: Formalism.MainNotions.G.deltaL -->
**Definition 1 (Row-Weyl preimage module).** Let \(R\) be a commutative ring, \(K\) a field with an \(R\)-algebra structure, \(k\in\mathbb N\), \(\nu:\{1,\dots,k\}\to\mathbb N\), and \(A\in\operatorname{Mat}_k(K)\). Define
\[
\Delta_L(R,K,k,\nu,A)=\rho_A^{-1}\big(\iota_{R,K}(\operatorname{weyl}(R,k,k,\nu))\big),
\]
the preimage under the row action \(\rho_A\), viewed as an \(R\)-linear map, of the image (as an \(R\)-submodule of \(K[X_{i,j}]_{1\le i,j\le k}\) under the coefficient-inclusion map \(\iota_{R,K}:R[X_{i,j}]\to K[X_{i,j}]\)) of the Weyl submodule \(\operatorname{weyl}(R,k,k,\nu)\subseteq R[X_{i,j}]\). This is an \(R\)-submodule of \(K[X_{i,j}]_{1\le i,j\le k}\).

<!-- lean: Formalism.MainNotions.G.deltaLTw -->
**Definition 2 (Determinant-twisted row-Weyl module).** For \(m\in\mathbb N\), \(\lambda:\{1,\dots,m+1\}\to\mathbb Z\), and \(A\in\operatorname{Mat}_{m+1}(K)\), define
\[
\Delta_{L,Tw}(R,K,m,\lambda,A)=\det(A)^{-\lambda(m+1)}\Delta_L(R,K,m+1,\nu_\lambda,A),
\]
the image of \(\Delta_L\) under multiplication by the integer power of \(\det(A)\). This is an \(R\)-submodule of \(K[X_{i,j}]_{1\le i,j\le m+1}\).

<!-- lean: Formalism.MainNotions.G.Dl0 -->
**Definition 3 (Lattice-adapted module).** Let \(O\) be a commutative ring, \(K_f\) a field with an \(O\)-algebra structure, \(m\in\mathbb N\), \(\lambda:\{1,\dots,m+1\}\to\mathbb Z\), and \(\Lambda\subseteq K_f^{m+1}\) an \(O\)-submodule. If \(\lambda\) is not antitone, set \(D_{l,0}(O,K_f,m,\lambda,\Lambda)=0\). If \(\lambda\) is antitone, define
\[
D_{l,0}(O,K_f,m,\lambda,\Lambda)=\bigcap_{A}\Delta_{L,Tw}(O,K_f,m,\lambda,A),
\]
where the intersection is over all matrices \(A\in\operatorname{Mat}_{m+1}(K_f)\) with nonzero determinant and \(\Lambda=\operatorname{colSpan}_O(A)\). This is an \(O\)-submodule of \(K_f[X_{i,j}]_{1\le i,j\le m+1}\).

<!-- lean: Formalism.MainNotions.G.HtenW -->
**Definition 4 (Tensor product of lattice-adapted modules).** For \(n',m\in\mathbb N\), a family \(\lambda_0:\{1,\dots,n'\}\to\{1,\dots,m+1\}\to\mathbb Z\), and \(O\)-submodules \(\Lambda_s\subseteq K_f^{m+1}\), define
\[
H_{ten,W}(O,K_f,\lambda_0,\Lambda)=\operatorname{Tens}_{s=1}^{n'}D_{l,0}(O,K_f,m,\lambda_0^{\mathrm{at}}_s,\Lambda_s).
\]
This is an \(O\)-submodule of \(K_f[X_{s,i,j}]\) with \(1\le s\le n'\) and \(1\le i,j\le m+1\).

<!-- lean: Formalism.MainNotions.G.Places -->
**Structure 1 (Hida place data).** A Hida place for a natural number \(p\) consists of a commutative ring \(O\) that is a domain and a discrete valuation ring, a field \(K_f\) with an \(O\)-algebra structure, an element \(w\in O\), a natural number \(n_V\), a family \(n':\{1,\dots,n_V\}\to\mathbb N\), and for each \(v\in\{1,\dots,n_V\}\) a commutative ring \(W_v\) that is a domain and a discrete valuation ring, a field \(Q_v\) with a \(W_v\)-algebra structure, ring homomorphisms \(\iota_v:Q_v\to K_f\), ring equivalences \(\sigma_v:Q_v\simeq Q_v\), and ring homomorphisms \(j_v:W_v\to O\), together with a Hida setting for \(p,n'_v\) over \(W_v,Q_v,O,K_f,\iota_v,\sigma_v,j_v,w\). It also contains natural numbers \(m,r\), a family \(\lambda_{0,v}:\{1,\dots,n'_v\}\to\{1,\dots,m+1\}\to\mathbb Z\), and the condition that each \(\lambda_{0,v}\) is dominant.

<!-- lean: Formalism.MainNotions.G.Places.Tup -->
**Definition 5 (Tuple of submodules).** For a Hida place \(P\), let \(T(P)=\prod_{v}\operatorname{Sub}_{W_v}(Q_v^{m+1})\). Thus a tuple \(L\in T(P)\) assigns to each \(v\) a \(W_v\)-submodule \(L_v\subseteq Q_v^{m+1}\).

<!-- lean: Formalism.MainNotions.G.Places.IsLatTup -->
**Definition 6 (Lattice tuple).** A tuple \(L\in T(P)\) is a lattice tuple if for every \(v\), \(L_v\) is a lattice over \(W_v\) in \(Q_v^{m+1}\); equivalently, there is a matrix \(A_v\in\operatorname{Mat}_{m+1}(Q_v)\) with nonzero determinant such that \(L_v=\operatorname{colSpan}_{W_v}(A_v)\).

<!-- lean: Formalism.MainNotions.G.Places.Xsp -->
**Definition 7 (Ambient polynomial ring).** For a Hida place \(P\), define
\[
X(P)=K_f[X_{v,s,i,j}],
\]
where \(v\) ranges over \(\{1,\dots,n_V\}\), \(s\) over \(\{1,\dots,n'_v\}\), and \(i,j\) over \(\{1,\dots,m+1\}\). Equivalently, the variables are indexed by the disjoint union over \(v\) of \(\{1,\dots,n'_v\}\times\{1,\dots,m+1\}\times\{1,\dots,m+1\}\).

<!-- lean: Formalism.MainNotions.G.Places.vEmb -->
**Definition 8 (Block embedding).** For \(v\), the block embedding \(\iota_v^{\mathrm{emb}}:K_f[X_{s,i,j}]\to X(P)\) is the \(K_f\)-algebra homomorphism sending the variable indexed by \((s,i,j)\) to the variable indexed by \((v,s,i,j)\).

<!-- lean: Formalism.MainNotions.G.Places.tenV -->
**Definition 9 (Tensor product of block submodules).** Given, for each \(v\), an \(O\)-submodule \(U_v\subseteq K_f[X_{s,i,j}]\) in the \(v\)-th block variables, define \(\operatorname{tenV}(U_\bullet)\subseteq X(P)\) to be the \(O\)-span of all products \(\prod_{v}\iota_v^{\mathrm{emb}}(F_v)\) with \(F_v\in U_v\).

<!-- lean: Formalism.MainNotions.G.Places.Htup -->
**Definition 10 (Hida submodule attached to a tuple).** For \(L\in T(P)\), define
\[
H_{\mathrm{tup}}(L)=\operatorname{tenV}_{v}\Big(H_{ten}\big(O,K_f,\lambda_{0,v},s\mapsto \operatorname{extO}(O,\iota_v,\sigma_v,s-1,L_v)\big)\Big).
\]
Here \(s\) runs from \(1\) to \(n'_v\) in the displayed map, the \(v\)-th block uses the Hida setting of \(P\) at \(v\), the row family \(\lambda_{0,v}\), and the \(O\)-lattice obtained by applying \(\sigma_v^{s-1}\) and \(\iota_v\) to \(L_v\).

<!-- lean: Formalism.MainNotions.G.Places.HtupW -->
**Definition 11 (Weyl-adapted submodule attached to a tuple).** For \(L\in T(P)\), define
\[
H_{\mathrm{tup},W}(L)=\operatorname{tenV}_{v}\Big(H_{ten,W}\big(O,K_f,\lambda_{0,v},s\mapsto \operatorname{extO}(O,\iota_v,\sigma_v,s-1,L_v)\big)\Big),
\]
the same construction with \(H_{ten}\) replaced by the lattice-adapted tensor module \(H_{ten,W}\).

<!-- lean: Formalism.MainNotions.G.Places.sys -->
**Definition 12 (General tensor system).** Let \(\Phi\) assign to each \(v\) and each \(W_v\)-submodule \(L_v\subseteq Q_v^{m+1}\) an \(O\)-submodule of the \(v\)-th block polynomial ring. For a tuple \(L\in T(P)\), define
\[
\operatorname{sys}(\Phi,L)=\operatorname{tenV}_{v}\big(\Phi_v(L_v)\big).
\]
This is an \(O\)-submodule of \(X(P)\).

<!-- lean: Formalism.MainNotions.G.Places.Vtup -->
**Definition 13 (Ambient Weyl tensor).** Define \(V_{\mathrm{tup}}\subseteq X(P)\) to be the \(K_f\)-span of all products \(\prod_v\iota_v^{\mathrm{emb}}(F_v)\) with \(F_v\in V_{sp}(K_f,\lambda_{0,v})\). Equivalently, \(V_{\mathrm{tup}}\) is the tensor over \(v\) of the dual-Weyl tensors determined by the row families \(\lambda_{0,v}\).

<!-- lean: Formalism.MainNotions.G.Places.ArV -->
**Definition 14 (Edge exponent at a place).** For \(v\), define
\[
\operatorname{ArV}(v)=\operatorname{Ar}(r,\lambda_{0,v})
=\sum_{s=1}^{n'_v}\sum_{\substack{1\le i\le m+1\\ i\le r}}\lambda_{0,v}^{\mathrm{at}}(s,i).
\]
This is the integer exponent used in the Hecke operator at \(v\).

<!-- lean: Formalism.MainNotions.G.Places.gPos -->
**Definition 15 (Twisted matrix).** For \(v\), \(s\in\{1,\dots,n'_v\}\), and a matrix \(A\in\operatorname{Mat}_{m+1}(Q_v)\), define the matrix \(A^{(v,s)}\in\operatorname{Mat}_{m+1}(K_f)\) by
\[
A^{(v,s)}_{a,b}=\iota_v\big(\sigma_v^{s-1}(A_{a,b})\big).
\]
Thus each entry is twisted by \(\sigma_v^{s-1}\) and then embedded into \(K_f\).

<!-- lean: Formalism.MainNotions.G.Places.subst -->
**Definition 16 (Substitution endomorphism).** Given matrices \(G_{v,s}\in\operatorname{Mat}_{m+1}(K_f)\) for all \(v\) and \(s\), define the \(K_f\)-algebra endomorphism \(S_G\) of \(X(P)\) by
\[
S_G(X_{v,s,a,c})=\sum_{b=1}^{m+1}G_{v,s}(a,b)\,X_{v,s,b,c}.
\]
It replaces the row index \(a\) by the linear combination of row indices \(b\) with coefficients \(G_{v,s}(a,b)\), leaving the column index \(c\) unchanged.

<!-- lean: Formalism.MainNotions.G.Places.natAct -->
**Definition 17 (Natural action on the ambient space).** For a family \(A_v\in GL_{m+1}(Q_v)\), define the \(K_f\)-linear endomorphism \(N_A\) of \(X(P)\) by
\[
N_A=\left(\prod_{v}\prod_{s=1}^{n'_v}\det\big(A_v^{(v,s)}\big)^{-\lambda_{0,v}^{\mathrm{at}}(s,m+1)}\right)\cdot S_{G},
\]
where \(G_{v,s}=(A_v^{-1})^{(v,s)}\). Thus the substitution uses the inverse matrices, while the scalar factor uses the determinant powers from the original matrices.

<!-- lean: Formalism.MainNotions.G.Level -->
**Structure 2 (Level data).** For a Hida place \(P\), a level consists of a group \(\Gamma\), a homomorphism \(a_v:\Gamma\to GL_{m+1}(Q_v)\) for each \(v\), and a character \(\chi:\Gamma\to O^\times\) into the units of \(O\).

<!-- lean: Formalism.MainNotions.G.Level.smul -->
**Definition 18 (Action on lattice tuples).** For a level \(C\) over \(P\), \(\gamma\in\Gamma\), and \(L\in T(P)\), define \(\gamma\cdot L\in T(P)\) by
\[
(\gamma\cdot L)_v=a_v(\gamma)L_v,
\]
the image of the submodule \(L_v\) under the linear map \(x\mapsto a_v(\gamma)x\).

<!-- lean: Formalism.MainNotions.G.Level.actX -->
**Definition 19 (Action on the ambient polynomial space).** For \(\gamma\in\Gamma\), define the \(K_f\)-linear endomorphism \(X_\gamma\) of \(X(P)\) by
\[
X_\gamma=N_{a(\gamma)},
\]
where \(a(\gamma)=(a_v(\gamma))_v\) and \(N_A\) is the natural action of Definition 17.

<!-- lean: Formalism.MainNotions.G.Level.ActH -->
**Definition 20 (Equivariance of the Hida submodule).** The level \(C\) satisfies the Hida equivariance property if for every \(\gamma\in\Gamma\) and every lattice tuple \(L\in T(P)\),
\[
X_\gamma\big(H_{\mathrm{tup}}(L)\big)=H_{\mathrm{tup}}(\gamma\cdot L),
\]
where the left side is the image under \(X_\gamma\) restricted to an \(O\)-linear map.

<!-- lean: Formalism.MainNotions.G.Level.ActHW -->
**Definition 21 (Equivariance of the Weyl-adapted submodule).** The level \(C\) satisfies the Weyl-adapted equivariance property if for every \(\gamma\in\Gamma\) and every lattice tuple \(L\in T(P)\),
\[
X_\gamma\big(H_{\mathrm{tup},W}(L)\big)=H_{\mathrm{tup},W}(\gamma\cdot L),
\]
again with \(X_\gamma\) restricted to an \(O\)-linear map.

<!-- lean: Formalism.MainNotions.G.Level.funMod -->
**Definition 22 (Module of functions with support and equivariance conditions).** Let \(H:T(P)\to\operatorname{Sub}_O(X(P))\) be a family of \(O\)-submodules. Define \(\mathcal F_C(H)\subseteq \prod_{L\in T(P)}X(P)\) to be the \(O\)-submodule of all functions \(F\) satisfying:
1. if \(L\) is a lattice tuple, then \(F(L)\in H(L)\);
2. if \(L\) is not a lattice tuple, then \(F(L)=0\);
3. for every \(\gamma\in\Gamma\) and \(L\in T(P)\),
\[
F(\gamma\cdot L)=\chi(\gamma)\,X_\gamma\big(F(L)\big),
\]
where on the right one first evaluates \(F\) at \(L\), then applies \(X_\gamma\), and then multiplies the result by the scalar \(\chi(\gamma)\in O\).

<!-- lean: Formalism.MainNotions.G.Level.Mna -->
**Definition 23 (Hida function module).** For a level \(C\), define
\[
M_{na}(C)=\mathcal F_C(H_{\mathrm{tup}}),
\]
the module of functions satisfying the support and equivariance conditions with respect to the Hida submodule \(H_{\mathrm{tup}}\).

<!-- lean: Formalism.MainNotions.G.Level.M -->
**Definition 24 (Weyl-adapted function module).** For a level \(C\), define
\[
M_{\mathrm{W}}(C)=\mathcal F_C(H_{\mathrm{tup},W}),
\]
the module of functions satisfying the support and equivariance conditions with respect to the Weyl-adapted submodule \(H_{\mathrm{tup},W}\).

<!-- lean: Formalism.MainNotions.G.Level.dna -->
**Definition 25 (Hida rank).** For a level \(C\), define \(d_{na}(C)=\operatorname{finrank}_O(M_{na}(C))\), the \(O\)-rank of the Hida function module.

<!-- lean: Formalism.MainNotions.G.Level.d -->
**Definition 26 (Weyl-adapted rank).** For a level \(C\), define \(d_{\mathrm{W}}(C)=\operatorname{finrank}_O(M_{\mathrm{W}}(C))\), the \(O\)-rank of the Weyl-adapted function module.

<!-- lean: Formalism.MainNotions.G.Level.yv -->
**Definition 27 (Hecke operator on functions).** For \(v\in\{1,\dots,n_V\}\) and \(F:T(P)\to X(P)\), define \(Y_v^C(F):T(P)\to X(P)\) by
\[
Y_v^C(F)(L)=p^{\operatorname{ArV}(v)}\sum_{L''}F(L[v\mapsto L'']),
\]
where the sum is over all \(W_v\)-submodules \(L''\subseteq Q_v^{m+1}\) such that the edge from \(L''\) to \(L_v\) is a \(p\)-edge with parameters \(n'_v\) and \(r\). The scalar \(p\) is viewed in \(K_f\).

<!-- lean: Formalism.MainNotions.G.Level.Sandwich -->
**Definition 28 (Sandwich condition).** For \(e\in\mathbb N\), the level satisfies the sandwich condition if
\[
p^e M_{na}(C)\subseteq M_{\mathrm{W}}(C)\subseteq M_{na}(C),
\]
where \(p^e\) acts on \(M_{na}(C)\) by scalar multiplication in \(O\).

<!-- lean: Formalism.MainNotions.G.Level.TrivStab -->
**Definition 29 (Trivial stabilizer condition).** The level has trivial stabilizers if for every \(\gamma\in\Gamma\) and every lattice tuple \(L\in T(P)\), the equality \(\gamma\cdot L=L\) implies \(\gamma=1\).

<!-- lean: Formalism.MainNotions.G.Level.FinClasses -->
**Definition 30 (Finite orbit classes).** The level has finitely many lattice classes if there exists a finite set \(R\subseteq T(P)\) consisting of lattice tuples such that every lattice tuple is of the form \(\gamma\cdot L_0\) for some \(L_0\in R\) and \(\gamma\in\Gamma\).

<!-- lean: Formalism.MainNotions.G.GAtP -->
**Structure 3 (Global finite-component data).** A global object for a natural number \(p\) consists of a commutative ring \(O\) that is a domain and a discrete valuation ring, a field \(K_f\) with an \(O\)-algebra structure, a Hida place \(P\) for \(p\) over \(O,K_f\), a finite type of components \(\mathrm{comp}\), a level \(C_i\) over \(P\) for each \(i\in\mathrm{comp}\), and an exponent \(e\in\mathbb N\).

<!-- lean: Formalism.MainNotions.G.GAtP.Fn -->
**Definition 31 (Global function space).** For a global object \(G\) with underlying ring \(O\), field \(K_f\), Hida place \(P\), component set \(\mathrm{comp}\), levels \(C_i\), and exponent \(e\), define
\[
\mathrm{Fn}(G)=\prod_{i\in\mathrm{comp}}\big(T(P)\to X(P)\big).
\]
Thus an element of \(\mathrm{Fn}(G)\) assigns to each component \(i\) a function on tuples.

<!-- lean: Formalism.MainNotions.G.GAtP.funMod -->
**Definition 32 (Global function module).** For a family \(H:T(P)\to\operatorname{Sub}_O(X(P))\), define
\[
\mathcal F_G(H)=\prod_{i\in\mathrm{comp}}\mathcal F_{C_i}(H),
\]
the \(O\)-submodule of \(\mathrm{Fn}(G)\) consisting of tuples whose \(i\)-th component lies in the level-\(i\) function module determined by \(H\).

<!-- lean: Formalism.MainNotions.G.GAtP.Mna -->
**Definition 33 (Global Hida module).** For a global object \(G\), define
\[
M_{na}(G)=\mathcal F_G(H_{\mathrm{tup}}),
\]
the global function module built from the Hida submodule.

<!-- lean: Formalism.MainNotions.G.GAtP.M -->
**Definition 34 (Global Weyl-adapted module).** For a global object \(G\), define
\[
M_{\mathrm{W}}(G)=\mathcal F_G(H_{\mathrm{tup},W}),
\]
the global function module built from the Weyl-adapted submodule.

<!-- lean: Formalism.MainNotions.G.GAtP.dna -->
**Definition 35 (Global Hida rank).** For a global object \(G\), define \(d_{na}(G)=\operatorname{finrank}_O(M_{na}(G))\).

<!-- lean: Formalism.MainNotions.G.GAtP.d -->
**Definition 36 (Global Weyl-adapted rank).** For a global object \(G\), define \(d_{\mathrm{W}}(G)=\operatorname{finrank}_O(M_{\mathrm{W}}(G))\).

<!-- lean: Formalism.MainNotions.G.GAtP.yv -->
**Definition 37 (Componentwise Hecke operator).** For \(v\in\{1,\dots,n_V\}\) and \(F\in\mathrm{Fn}(G)\), define \(Y_v^G(F)\in\mathrm{Fn}(G)\) by
\[
Y_v^G(F)(i,L)=Y_v^{C_i}(F(i))(L),
\]
where the right side is the level-\(i\) Hecke operator applied to the \(i\)-th component of \(F\).

<!-- lean: Formalism.MainNotions.G.GAtP.Sandwich -->
**Definition 38 (Global sandwich condition).** The global object \(G\) satisfies the sandwich condition if
\[
p^e M_{na}(G)\subseteq M_{\mathrm{W}}(G)\subseteq M_{na}(G),
\]
with \(p^e\) acting on \(M_{na}(G)\) by scalar multiplication in \(O\).

<!-- lean: Formalism.MainNotions.G.GAtP.TrivStab -->
**Definition 39 (Global trivial stabilizer condition).** The global object \(G\) has trivial stabilizers if every level \(C_i\) (\(i\in\mathrm{comp}\)) has trivial stabilizers.

<!-- lean: Formalism.MainNotions.G.GAtP.FinClasses -->
**Definition 40 (Global finite orbit classes condition).** The global object \(G\) has finitely many lattice classes if every level \(C_i\) (\(i\in\mathrm{comp}\)) has finitely many lattice classes.
