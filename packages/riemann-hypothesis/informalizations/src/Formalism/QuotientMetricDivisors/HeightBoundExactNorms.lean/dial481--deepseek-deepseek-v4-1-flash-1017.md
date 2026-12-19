---
module: "src/Formalism/QuotientMetricDivisors/HeightBoundExactNorms.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up weighted Euclidean norms and Hermitian forms attached to matrices at infinite places, together with pairing, descent, chain, and logarithmic-minimum constructions. It then states a chain of formal propositions culminating in two height-bound statements: the height bound with operator-norm constants and the height bound with exact norms. The central idea is to control the height functional, built from operator norms at all infinite places, by composing bounds along a chain of matrices and by extracting the best logarithmic factor from a finite minimum. The module states these propositions but does not prove them.

## Notation and imported constructions

For \(N\ge 0\), write \(K^N\) for column vectors over a field \(K\), and \(M_{r\times s}(K)\) for \(r\times s\) matrices. Let \(\mathbf{e}_i^{(N)}\) denote the \(i\)-th standard basis vector, and let \(\mathbf{e}_N^*\) denote the dual basis of \((K^N)^*=\operatorname{Hom}_K(K^N,K)\). For a number field \(K\) and an infinite place \(v\), write \(v(x)\) for the image of \(x\in K\) under the associated complex embedding; for vectors and matrices over \(K\), apply \(v\) entrywise and write \(X_v\) for the resulting complex vector or matrix.

For \(Y\in M_N(\mathbb C)\), write \(Y^{-1}\) for the inverse matrix, \(Y^*\) for the conjugate transpose, and \(Y^T\) for the transpose. For \(x\in\mathbb C^N\), let
\[
\lVert x\rVert_2=\left(\sum_{i=1}^N |x_i|^2\right)^{1/2}.
\]
For a complex matrix \(M\), write \(\lVert M\rVert_{\mathrm{op}}\) for the operator norm of the induced Euclidean linear map.

For a \(K\)-vector space \(V\) with basis \(b=(b_i)_{i\in I}\), a family \(X=(X_v)\) of complex matrices indexed by the infinite places, and \(x\in V\), define
\[
\operatorname{vec}_{b,v}(x)_i=v(\text{the }i\text{-th coordinate of }x\text{ in }b),
\qquad
\operatorname{fcoord}_{b,X,v}(x)=X_v^{-1}\operatorname{vec}_{b,v}(x).
\]
Then set
\[
\mathcal N_{b,X,v}(x)=\lVert \operatorname{fcoord}_{b,X,v}(x)\rVert_2
\]
and
\[
\mathcal J_{b,X,v}(x,y)
=
\sum_i \overline{\operatorname{fcoord}_{b,X,v}(x)_i}\,
\operatorname{fcoord}_{b,X,v}(y)_i .
\]
These are the imported weighted norm and weighted Hermitian form. For bases \(b,b'\), families \(X,X'\), and a \(K\)-linear map \(\phi:V\to W\), let \([\phi]_{b,b',v}\) be the complex matrix of \(\phi\) after applying \(v\), and define
\[
\mathcal O_{b,X,b',X',v}(\phi)
=
\left\lVert (X'_v)^{-1}[\phi]_{b,b',v}X_v\right\rVert_{\mathrm{op}}.
\]
For a family \(Y=(Y_v)\) of square complex matrices, set
\[
\operatorname{df}(Y)_v=((Y_v)^T)^{-1}.
\]
Let \(n_K\) be the number of infinite places of \(K\), and define
\[
\operatorname{ht}_{b,X,b',X'}(\phi)
=
\frac1{n_K}\sum_v \log\!\left(\mathcal O_{b,X,b',X',v}(\phi)^2\right),
\]
and, for a positive real-valued function \(\eta\) on the infinite places,
\[
\operatorname{mlog}(\eta)=\frac1{n_K}\sum_v \log(\eta(v)).
\]
Finally, for \(P\in M_{D\times n}(K)\), \(H\in M_n(K)\), and a family \(X_Q=(X_{Q,v})\) of complex \(D\times D\) matrices, call \(X_Q\) a quotient metric representative for \(P,H\) if for every infinite place \(v\), \(\det X_{Q,v}\neq 0\) and
\[
((X_{Q,v})^{-1})^*(X_{Q,v})^{-1}
=
(P_v H_v^{-1} P_v^*)^{-1},
\]
where \(P_v\) and \(H_v\) are the entrywise complex embeddings.

<!-- lean: Formalism.DivisionValues.fnorm -->
**Definition 1 (Weighted Euclidean norm).** For \(n\ge0\), \(Y\in M_n(\mathbb C)\), and \(x\in\mathbb C^n\), define
\[
\nu_Y(x)=\lVert Y^{-1}x\rVert_2.
\]

<!-- lean: Formalism.DivisionValues.fmaj -->
**Definition 2 (Weighted Hermitian form).** For \(Y\in M_n(\mathbb C)\) and \(x,y\in\mathbb C^n\), define
\[
\beta_Y(x,y)
=
\sum_{i=1}^n \overline{(Y^{-1}x)_i}(Y^{-1}y)_i.
\]

<!-- lean: Formalism.DivisionValues.pairC -->
**Definition 3 (Placewise pairing).** Let \(K\) be a number field, let \(a,D\) be natural numbers, let \(v\) be an infinite place, and let \(B:K^a\to (K^D)^*\) be \(K\)-linear. For \(x\in\mathbb C^a\) and \(y\in\mathbb C^D\), define
\[
\Pi_{v,B}(x,y)
=
\sum_{i=1}^a\sum_{k=1}^D x_i\,y_k\,v\bigl(B(\mathbf{e}_i^{(a)})(\mathbf{e}_k^{(D)})\bigr).
\]

<!-- lean: Formalism.DivisionValues.chainFun -->
**Definition 4 (Iterated chain map).** Let \(C_0,\ldots,C_m\) be types and let \(L_j:C_j\to C_{j+1}\) for \(j=0,\ldots,m-1\). Define
\[
\operatorname{ch}^{\mathrm{fun}}_0=\operatorname{id}_{C_0},
\qquad
\operatorname{ch}^{\mathrm{fun}}_{j+1}
=
L_j\circ \operatorname{ch}^{\mathrm{fun}}_j .
\]
Equivalently,
\[
\operatorname{ch}^{\mathrm{fun}}_i(\phi)
=
L_{i-1}\circ\cdots\circ L_0(\phi),
\]
so \(L_0\) is applied first, then \(L_1\), and so on.

<!-- lean: Formalism.DivisionValues.chainMat -->
**Definition 5 (Iterated chain matrix).** Let \(R\) be a semiring, let \(c_0,\ldots,c_m\) be natural numbers, and let
\[
L_j\in M_{c_{j+1}\times c_j}(R)
\qquad (j=0,\ldots,m-1).
\]
Define
\[
\operatorname{ch}^{\mathrm{mat}}_0=I_{c_0},
\qquad
\operatorname{ch}^{\mathrm{mat}}_{j+1}
=
L_j\operatorname{ch}^{\mathrm{mat}}_j .
\]
Thus \(\operatorname{ch}^{\mathrm{mat}}_i\in M_{c_i\times c_0}(R)\) represents the map obtained by applying the successive matrices from index \(0\) upward.

<!-- lean: Formalism.DivisionValues.minOver -->
**Definition 6 (Minimum over a finite nonempty index set).** For a finite nonempty index set \(\mathcal I\) and a function \(f:\mathcal I\to\mathbb R\), let
\[
\min_{p\in\mathcal I} f(p)
\]
denote the minimum of \(f\).

<!-- lean: Formalism.DivisionValues.FnormRat -->
**Proposition 1 (Compatibility of the weighted norm and Hermitian form).** Let \(K\) be a number field with a star-ring structure, let \(n\) be natural, let \(X_v\in M_n(\mathbb C)\) for each infinite place \(v\), and let \(x,y\in K^n\). Then, with \(\mathbf e\) the standard basis of \(K^n\),
\[
\nu_{X_v}(v(x))=\mathcal N_{\mathbf e,X,v}(x),
\]
\[
\beta_{X_v}(v(x),v(y))=\mathcal J_{\mathbf e,X,v}(x,y),
\]
and, viewing the left-hand side in \(\mathbb C\),
\[
\nu_{X_v}(v(x))^2
=
\beta_{X_v}(v(x),v(x)).
\]
Here \(v(x)=(v(x_1),\ldots,v(x_n))\).

<!-- lean: Formalism.DivisionValues.PairCRat -->
**Proposition 2 (Placewise pairing computes the embedded pairing).** Let \(K\) be a number field, let \(a,D\) be natural numbers, let \(v\) be an infinite place, and let \(B:K^a\to (K^D)^*\) be \(K\)-linear. For \(\phi\in K^a\) and \(u\in K^D\),
\[
\Pi_{v,B}(v(\phi),v(u))=v(B(\phi)(u)).
\]

<!-- lean: Formalism.DivisionValues.OpNormDual -->
**Proposition 3 (Operator norm duality).** Let \(K\) be a number field with a star-ring structure, let \(a,D\) be natural numbers, and let \(X_M=(X_{M,v})\) and \(X_E=(X_{E,v})\) be families of complex \(a\times a\) and \(D\times D\) matrices with \(\det X_{M,v}\neq 0\) and \(\det X_{E,v}\neq 0\) for all infinite places \(v\). Let \(B:K^a\to (K^D)^*\) be \(K\)-linear, let \(v\) be an infinite place, and let \(\rho\ge0\). Then
\[
\mathcal O_{\mathbf e_a,X_M,\mathbf e_D^*,\operatorname{df}(X_E),v}(B)\le \rho
\]
if and only if
\[
|\Pi_{v,B}(x,y)|
\le
\rho\,\nu_{X_{M,v}}(x)\,\nu_{X_{E,v}}(y)
\]
for all \(x\in\mathbb C^a\) and \(y\in\mathbb C^D\).

<!-- lean: Formalism.DivisionValues.DescendNorm -->
**Proposition 4 (Descent of linear functionals and their operator norms).** Let \(V\) and \(Q\) be complex inner product spaces, with \(V\) finite-dimensional. Let \(\pi:V\to Q\) be a surjective linear map such that
\[
\lVert \pi x\rVert=\lVert x\rVert
\qquad
\text{for all }x\in(\ker\pi)^\perp.
\]
Let \(l:V\to\mathbb C\) be linear and vanish on \(\ker\pi\). Then there exists a unique linear map \(l':Q\to\mathbb C\) such that
\[
l'(\pi x)=l(x)
\qquad
\text{for all }x\in V.
\]
Moreover, for every real \(\sigma\ge0\),
\[
\bigl(\forall x\in V,\ |l(x)|\le \sigma\lVert x\rVert\bigr)
\iff
\bigl(\forall y\in Q,\ |l'(y)|\le \sigma\lVert y\rVert\bigr).
\]

<!-- lean: Formalism.DivisionValues.QuotMetricRep -->
**Proposition 5 (Representation of the quotient metric).** Let \(K\) be a number field with a star-ring structure, let \(n,D\) be natural numbers, let \(H\in M_n(K)\), and let \(X_0=(X_{0,v})\) be a family of complex \(n\times n\) matrices. Assume that for every infinite place \(v\), \(\det X_{0,v}\neq0\) and
\[
((X_{0,v})^{-1})^*(X_{0,v})^{-1}=H_v.
\]
Let \(P\in M_{D\times n}(K)\) be such that \(F\mapsto PF\) is surjective, and let \(X_Q=(X_{Q,v})\) be a quotient metric representative for \(P,H\). Then for every infinite place \(v\):
1. For all \(x\in\mathbb C^n\),
\[
\nu_{X_{Q,v}}(P_v x)\le \nu_{X_{0,v}}(x).
\]
2. For every \(y\in\mathbb C^D\), there exists \(x\in\mathbb C^n\) such that
\[
P_v x=y,
\qquad
\nu_{X_{0,v}}(x)=\nu_{X_{Q,v}}(y),
\]
and
\[
\beta_{X_{0,v}}(x,u)=0
\qquad
\text{whenever }P_v u=0.
\]

<!-- lean: Formalism.DivisionValues.DescendNormAt -->
**Proposition 6 (Descent of pairings through a surjection).** Let \(K\) be a number field with a star-ring structure, let \(a,n,D\) be natural numbers, and let \(X_M=(X_{M,v})\) be a family of complex \(a\times a\) matrices with \(\det X_{M,v}\neq0\) for every infinite place \(v\). Let \(H,X_0,P,X_Q\) satisfy the hypotheses of Proposition 5. Let \(A:K^a\to (K^n)^*\) be \(K\)-linear and suppose that
\[
A(\phi)(F)=0
\]
for all \(\phi\in K^a\) and \(F\in K^n\) with \(PF=0\). Then there exists a unique \(K\)-linear map \(A':K^a\to (K^D)^*\) such that
\[
A'(\phi)(PF)=A(\phi)(F)
\]
for all \(\phi\in K^a\) and \(F\in K^n\). Moreover, for every infinite place \(v\),
\[
\mathcal O_{\mathbf e_a,X_M,\mathbf e_D^*,\operatorname{df}(X_Q),v}(A')
=
\mathcal O_{\mathbf e_a,X_M,\mathbf e_n^*,\operatorname{df}(X_0),v}(A),
\]
and
\[
\operatorname{ht}_{\mathbf e_a,X_M,\mathbf e_D^*,\operatorname{df}(X_Q)}(A')
=
\operatorname{ht}_{\mathbf e_a,X_M,\mathbf e_n^*,\operatorname{df}(X_0)}(A).
\]

<!-- lean: Formalism.DivisionValues.ChainSpec -->
**Proposition 7 (Recurrences for chain maps and chain matrices).** The iterated chain map and chain matrix satisfy the following recurrences.
1. For every \(m\), every family of types \(C_0,\ldots,C_m\), every family of maps \(L_j:C_j\to C_{j+1}\), and every \(\phi\in C_0\),
\[
\operatorname{ch}^{\mathrm{fun}}_0(\phi)=\phi,
\qquad
\operatorname{ch}^{\mathrm{fun}}_{j+1}(\phi)
=
L_j\bigl(\operatorname{ch}^{\mathrm{fun}}_j(\phi)\bigr)
\quad (j=0,\ldots,m-1).
\]
2. For every semiring \(R\), every \(m\), every tuple \(c_0,\ldots,c_m\), and every family \(L_j\in M_{c_{j+1}\times c_j}(R)\),
\[
\operatorname{ch}^{\mathrm{mat}}_0=I_{c_0},
\qquad
\operatorname{ch}^{\mathrm{mat}}_{j+1}
=
L_j\operatorname{ch}^{\mathrm{mat}}_j
\quad (j=0,\ldots,m-1).
\]

<!-- lean: Formalism.DivisionValues.CompNorm -->
**Proposition 8 (Submultiplicativity of bounds along a chain).** Let \(C_0,\ldots,C_m\) be seminormed additive groups, let \(L_j:C_j\to C_{j+1}\) be maps, and let \(k_j\ge0\) satisfy
\[
\lVert L_j x\rVert\le k_j\lVert x\rVert
\]
for all \(j\) and all \(x\in C_j\). Then for every \(\phi\in C_0\),
\[
\left\lVert \operatorname{ch}^{\mathrm{fun}}_m(\phi)\right\rVert
\le
\left(\prod_{j=0}^{m-1} k_j\right)\lVert \phi\rVert.
\]

<!-- lean: Formalism.DivisionValues.CompNormAt -->
**Proposition 9 (Operator-norm and height submultiplicativity along a chain).** Let \(K\) be a number field with a star-ring structure, let \(m\) be natural, let \(c_0,\ldots,c_m\) be natural numbers, and let \(Z_i=(Z_{i,v})\) be a family of complex \(c_i\times c_i\) matrices with \(\det Z_{i,v}\neq0\) for all \(i,v\). Let \(L_j\in M_{c_{j+1}\times c_j}(K)\) for \(j=0,\ldots,m-1\), and let
\[
\mathcal M_m=\operatorname{ch}^{\mathrm{mat}}_m.
\]
Then for every infinite place \(v\),
\[
\mathcal O_{\mathbf e_{c_0},Z_0,\mathbf e_{c_m},Z_m,v}(\mathcal M_m\cdot)
\le
\prod_{j=0}^{m-1}
\mathcal O_{\mathbf e_{c_j},Z_j,\mathbf e_{c_{j+1}},Z_{j+1},v}(L_j\cdot).
\]
Moreover, if \(\mathcal M_m\neq0\), then
\[
\operatorname{ht}_{\mathbf e_{c_0},Z_0,\mathbf e_{c_m},Z_m}(\mathcal M_m\cdot)
\le
\sum_{j=0}^{m-1}
\operatorname{ht}_{\mathbf e_{c_j},Z_j,\mathbf e_{c_{j+1}},Z_{j+1}}(L_j\cdot).
\]

<!-- lean: Formalism.DivisionValues.SminLog -->
**Proposition 10 (Logarithm of a scaled minimum of products).** Let \(\mathcal I\) be a finite nonempty index set, let \(\mathcal J\) be a finite index set, let \(\kappa>0\), and let \(\lambda_j(p)>0\) for all \(j\in\mathcal J\) and \(p\in\mathcal I\). Then
\[
\kappa\min_{p\in\mathcal I}\prod_{j\in\mathcal J}\lambda_j(p)>0,
\]
for every \(p\in\mathcal I\),
\[
\kappa\min_{q\in\mathcal I}\prod_{j\in\mathcal J}\lambda_j(q)
\le
\kappa\prod_{j\in\mathcal J}\lambda_j(p),
\]
the minimum is attained, and
\[
\log\!\left(\kappa\min_{p\in\mathcal I}\prod_{j\in\mathcal J}\lambda_j(p)\right)
=
\log\kappa
+
\min_{p\in\mathcal I}\sum_{j\in\mathcal J}\log\lambda_j(p).
\]

<!-- lean: Formalism.DivisionValues.SminLogMean -->
**Proposition 11 (Averaged logarithm of a scaled minimum).** Let \(K\) be a number field, let \(\mathcal I\) be a finite nonempty index set, let \(\mathcal J\) be a finite index set, let \(\eta_v>0\) for every infinite place \(v\), and let \(\lambda_{j,p,v}>0\) for all \(j\in\mathcal J\), \(p\in\mathcal I\), and infinite places \(v\). Then
\[
\frac1{n_K}\sum_v
\log\!\left(\eta_v\min_{p\in\mathcal I}\prod_{j\in\mathcal J}\lambda_{j,p,v}\right)
=
\operatorname{mlog}(\eta)
+
\frac1{n_K}\sum_v
\min_{p\in\mathcal I}\sum_{j\in\mathcal J}\log\lambda_{j,p,v}.
\]

<!-- lean: Formalism.DivisionValues.SminMono -->
**Proposition 12 (Monotonicity of the logarithmic minimum).** Let \(\mathcal I\) be a finite nonempty index set, let \(\mathcal J\) be a finite index set, and let \(\mu_j(p)\) and \(\lambda_j(p)\) be real numbers with \(\mu_j(p)>0\) and \(\mu_j(p)\le\lambda_j(p)\) for all \(j\in\mathcal J\) and \(p\in\mathcal I\). Then
\[
\min_{p\in\mathcal I}\sum_{j\in\mathcal J}\log\mu_j(p)
\le
\min_{p\in\mathcal I}\sum_{j\in\mathcal J}\log\lambda_j(p).
\]

<!-- lean: Formalism.DivisionValues.SpecOfNorm -->
**Proposition 13 (Recovering a scaled inner product from squared norms).** Let \(Q\) and \(E\) be complex inner product spaces, let \(\iota:Q\to E\) be linear, let \(\mathcal I\) be a finite index set, and let \(Q_p\subseteq Q\) be submodules for \(p\in\mathcal I\) such that
\[
\bigvee_{p\in\mathcal I} Q_p=Q
\]
and the \(Q_p\) are pairwise orthogonal: if \(p\neq q\), \(x\in Q_p\), and \(y\in Q_q\), then \(\langle x,y\rangle=0\). Let \(s_p\in\mathbb R\) for \(p\in\mathcal I\). Suppose that for every choice \(f_p\in Q_p\),
\[
\left\lVert \iota\left(\sum_{p\in\mathcal I} f_p\right)\right\rVert^2
=
\sum_{p\in\mathcal I} s_p\lVert f_p\rVert^2.
\]
Then for every \(p\in\mathcal I\), every \(x\in Q_p\), and every \(y\in Q\),
\[
\langle \iota x,\iota y\rangle
=
s_p\langle x,y\rangle.
\]

<!-- lean: Formalism.DivisionValues.PairingDefined -->
**Proposition 14 (Well-defined descent of pairings).** Let \(K\) be a field, let \(a,n,D\) be natural numbers, let \(P\in M_{D\times n}(K)\) be such that \(F\mapsto PF\) is surjective, and let \(\iota\in M_D(K)\) have nonzero determinant. Let \(A:K^a\to (K^n)^*\) be \(K\)-linear. Then the following are equivalent:
1. \(A(\phi)(F)=0\) for all \(\phi\in K^a\) and \(F\in K^n\) with \(PF=0\);
2. there exists a \(K\)-linear map \(B:K^a\to (K^D)^*\) such that
\[
B(\phi)(\iota PF)=A(\phi)(F)
\]
for all \(\phi\in K^a\) and \(F\in K^n\).
Moreover, such \(B\) is unique: if \(B\) and \(B'\) both satisfy
\[
B(\phi)(\iota PF)=B'(\phi)(\iota PF)=A(\phi)(F)
\]
for all \(\phi,F\), then \(B=B'\).

<!-- lean: Formalism.DivisionValues.HeightBoundConstant -->
**Proposition 15 (Height bound with operator-norm constants).** Let \(K\) be a number field with a star-ring structure, let \(n,D,m\) be natural numbers, and let \(c_0,\ldots,c_m\) be natural numbers. Let \(Z_i=(Z_{i,v})\) be a family of complex \(c_i\times c_i\) matrices with \(\det Z_{i,v}\neq0\) for all \(i\) and all infinite places \(v\). Let \(L_j\in M_{c_{j+1}\times c_j}(K)\) for \(j=0,\ldots,m-1\), and let
\[
\mathcal M_m=\operatorname{ch}^{\mathrm{mat}}_m.
\]
Let \(H\in M_n(K)\) and let \(X_0=(X_{0,v})\) be a family of complex \(n\times n\) matrices such that for every infinite place \(v\), \(\det X_{0,v}\neq0\) and
\[
((X_{0,v})^{-1})^*(X_{0,v})^{-1}=H_v.
\]
Let \(P\in M_{D\times n}(K)\) be such that \(F\mapsto PF\) is surjective, let \(X_Q=(X_{Q,v})\) be a quotient metric representative for \(P,H\), let \(X_E=(X_{E,v})\) be a family of complex \(D\times D\) matrices with \(\det X_{E,v}\neq0\), and let \(\iota\in M_D(K)\) have nonzero determinant. Let \(\mathcal I\) be a finite nonempty index set, let \(\mathcal J\) be a finite index set, and let \(Q_p\subseteq K^D\) be submodules for \(p\in\mathcal I\) such that
\[
\bigvee_{p\in\mathcal I} Q_p=K^D.
\]
Let \(\kappa_v>0\), let \(\lambda_{j,p,v}>0\), and let \(\mu_{j,p,v}>0\) with \(\mu_{j,p,v}\le\lambda_{j,p,v}\) for all \(j\in\mathcal J\), \(p\in\mathcal I\), and infinite places \(v\). Assume that for every infinite place \(v\), every \(p\in\mathcal I\), every \(x\in Q_p\), and every \(y\in K^D\),
\[
\mathcal J_{\mathbf e_D,X_E,v}(\iota x,\iota y)
=
\left(\kappa_v\prod_{j\in\mathcal J}\lambda_{j,p,v}\right)
\mathcal J_{\mathbf e_D,X_Q,v}(x,y),
\]
where the real scalar is regarded as complex. Let
\[
Pt:K^{c_m}\to (K^n)^*,
\qquad
B:K^{c_0}\to (K^D)^*
\]
be \(K\)-linear and satisfy
\[
B(\phi)(\iota PF)=Pt(\mathcal M_m\phi)(F)
\]
for all \(\phi\in K^{c_0}\) and \(F\in K^n\), with \(B\neq0\). Let \(pU_v\) and \(kU_{j,v}\) (\(j=0,\ldots,m-1\)) be real numbers such that for every infinite place \(v\),
\[
\mathcal O_{\mathbf e_{c_m},Z_m,\mathbf e_n^*,\operatorname{df}(X_0),v}(Pt)
\le pU_v,
\]
and for every \(j\in\{0,\ldots,m-1\}\) and every infinite place \(v\),
\[
\mathcal O_{\mathbf e_{c_j},Z_j,\mathbf e_{c_{j+1}},Z_{j+1},v}(L_j\cdot)
\le kU_{j,v}.
\]
Then for every infinite place \(v\),
\[
\log\!\left(
\mathcal O_{\mathbf e_{c_0},Z_0,\mathbf e_D^*,\operatorname{df}(X_E),v}(B)^2
\right)
\le
\log(pU_v^2)
+
\sum_{j=0}^{m-1}\log(kU_{j,v}^2)
-
\log(\kappa_v)
-
\min_{p\in\mathcal I}\sum_{j\in\mathcal J}\log(\mu_{j,p,v}),
\]
and
\[
\operatorname{ht}_{\mathbf e_{c_0},Z_0,\mathbf e_D^*,\operatorname{df}(X_E)}(B)
\le
\frac1{n_K}\sum_v\left(
\log(pU_v^2)
+
\sum_{j=0}^{m-1}\log(kU_{j,v}^2)
\right)
-
\frac1{n_K}\sum_v
\min_{p\in\mathcal I}\sum_{j\in\mathcal J}\log(\mu_{j,p,v})
-
\operatorname{mlog}(\kappa).
\]

<!-- lean: Formalism.DivisionValues.HeightBoundExactNorms -->
**Proposition 16 (Height bound with exact norms).** Let \(K\) be a number field with a star-ring structure, let \(n,D,m\) be natural numbers, and let \(c_0,\ldots,c_m\) be natural numbers. Let \(Z_i=(Z_{i,v})\) be a family of complex \(c_i\times c_i\) matrices with \(\det Z_{i,v}\neq0\) for all \(i\) and all infinite places \(v\). Let \(L_j\in M_{c_{j+1}\times c_j}(K)\) for \(j=0,\ldots,m-1\), and let
\[
\mathcal M_m=\operatorname{ch}^{\mathrm{mat}}_m.
\]
Let \(H\in M_n(K)\) and let \(X_0=(X_{0,v})\) be a family of complex \(n\times n\) matrices such that for every infinite place \(v\), \(\det X_{0,v}\neq0\) and
\[
((X_{0,v})^{-1})^*(X_{0,v})^{-1}=H_v.
\]
Let \(P\in M_{D\times n}(K)\) be such that \(F\mapsto PF\) is surjective, let \(X_Q=(X_{Q,v})\) be a quotient metric representative for \(P,H\), let \(X_E=(X_{E,v})\) be a family of complex \(D\times D\) matrices with \(\det X_{E,v}\neq0\), and let \(\iota\in M_D(K)\) have nonzero determinant. Let \(\mathcal I\) be a finite nonempty index set, let \(\mathcal J\) be a finite index set, and let \(Q_p\subseteq K^D\) be submodules for \(p\in\mathcal I\) such that
\[
\bigvee_{p\in\mathcal I} Q_p=K^D.
\]
Let \(\kappa_v>0\) and \(\lambda_{j,p,v}>0\) for all \(j\in\mathcal J\), \(p\in\mathcal I\), and infinite places \(v\). Assume that for every infinite place \(v\), every \(p\in\mathcal I\), every \(x\in Q_p\), and every \(y\in K^D\),
\[
\mathcal J_{\mathbf e_D,X_E,v}(\iota x,\iota y)
=
\left(\kappa_v\prod_{j\in\mathcal J}\lambda_{j,p,v}\right)
\mathcal J_{\mathbf e_D,X_Q,v}(x,y),
\]
where the real scalar is regarded as complex. Let
\[
Pt:K^{c_m}\to (K^n)^*,
\qquad
B:K^{c_0}\to (K^D)^*
\]
be \(K\)-linear and satisfy
\[
B(\phi)(\iota PF)=Pt(\mathcal M_m\phi)(F)
\]
for all \(\phi\in K^{c_0}\) and \(F\in K^n\), with \(B\neq0\). Then
\[
\operatorname{ht}_{\mathbf e_{c_0},Z_0,\mathbf e_D^*,\operatorname{df}(X_E)}(B)
\le
\operatorname{ht}_{\mathbf e_{c_m},Z_m,\mathbf e_n^*,\operatorname{df}(X_0)}(Pt)
+
\sum_{j=0}^{m-1}
\operatorname{ht}_{\mathbf e_{c_j},Z_j,\mathbf e_{c_{j+1}},Z_{j+1}}(L_j\cdot)
-
\frac1{n_K}\sum_v
\min_{p\in\mathcal I}\sum_{j\in\mathcal J}\log(\lambda_{j,p,v})
-
\operatorname{mlog}(\kappa).
\]
