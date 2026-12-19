---
module: "src/Formalism/QuotientMetricDivisors/Statement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the arithmetic and Hermitian-linear-algebraic data used to formulate a Gram-determinant and quotient-metric comparison for lattices over a number field. Its main content is a sequence of definitions followed by five named propositions: a Gram determinant quotient-metric statement, two local/global valuation bounds, a multiplicativity statement for determinant ratios, and a global height comparison with prime-by-prime error terms. The central idea is to compare Gram determinants of a quotient Hermitian lattice using local bases and \(p\)-adic indices, then propagate a global height inequality through a finite set of primes. The five final declarations are formal propositions; this module states them but does not prove them.

Throughout, \(K\) is a number field with an involution \(a\mapsto a^\star\), and \(\mathcal O_K\) is its ring of integers. An infinite place is denoted \(v\), and a height-one prime is denoted \(w\). For a matrix \(A\) over \(K\), \(A^\dagger\) denotes the conjugate transpose with respect to \(\star\); for a matrix \(A\) over \(\mathbb C\), \(A^\dagger\) denotes the usual conjugate transpose with respect to complex conjugation. A full \(\mathcal O_K\)-lattice in \(K^m\) means a finitely generated \(\mathcal O_K\)-submodule whose \(K\)-span is all of \(K^m\). All logarithms are natural. The number of infinite places is \(n_\infty\), the discriminant of \(K\) is \(\Delta_K\), and \([K:\mathbb Q]\) is the degree.

<!-- lean: Formalism.DivisionValues.cO -->
**Definition 1 (Conjugation automorphism of the ring of integers).**  
The involution \(\star\) on \(K\) restricts to a ring automorphism \(c\) of \(\mathcal O_K\). Thus \(c\) is an additive and multiplicative bijection of \(\mathcal O_K\).

<!-- lean: Formalism.DivisionValues.conjPl -->
**Definition 2 (Conjugate height-one prime).**  
For a height-one prime \(w\), let \(w^\star=c(w)\) be the prime ideal image of \(w\) under the ring automorphism \(c\). This is again a height-one prime.

<!-- lean: Formalism.DivisionValues.vw -->
**Definition 3 (Valuation at a height-one prime).**  
For \(a\in K\), let \(v_w(a)\in\mathbb Z\) be the exponent of \(w\) in the principal fractional ideal \((a)\). Equivalently, \(v_w(a)\) is the additive valuation of \(a\) at \(w\).

<!-- lean: Formalism.DivisionValues.lw -->
**Definition 4 (Logarithmic weight of a height-one prime).**  
For a height-one prime \(w\), put
\[
\ell_w=\frac{\log N(w)}{[K:\mathbb Q]},
\]
where \(N(w)\) is the absolute norm of the underlying prime ideal.

<!-- lean: Formalism.DivisionValues.lcv -->
**Definition 5 (Logarithmic height functional).**  
Let \(X=(X_v)_{v}\) be a family of \(d\times d\) complex matrices indexed by the infinite places, and let \(L\subseteq K^d\) be an \(\mathcal O_K\)-submodule. Define
\[
\ell(X,L)=\frac{2}{[K:\mathbb Q]}\log H(X,L),
\]
where \(H(X,L)\) is the height of the realized lattice:
\[
H(X,L)=2^{\,n_\infty r(L)}\lvert \Delta_K\rvert^{-r(L)/2}\operatorname{covol}\bigl(\operatorname{realize}(X)(L)\bigr).
\]
Here \(r(L)=\dim_K(\operatorname{span}_K L)\), \(\operatorname{realize}(X)\) is the Euclidean realization determined by \(X\), and \(\operatorname{covol}\) is the Euclidean covolume, with value \(0\) when the image is not discrete. Concretely, for \(z\in K^d\), first form the vector \(z_v\in\mathbb C^d\) by applying \(v\) to each coordinate of \(z\), then take \(X_v^{-1}z_v\); the realization records the real and imaginary parts of all coordinates of these vectors over all infinite places.

<!-- lean: Formalism.DivisionValues.gram -->
**Definition 6 (Gram matrix at an infinite place).**  
Let \(X\) be as above, let \(v\) be an infinite place, and let \(e_1,\dots,e_m\in K^d\). The Gram matrix \(\operatorname{gram}(X,v,e)\) is the \(m\times m\) complex matrix whose \((a,b)\)-entry is the Hermitian pairing \(\operatorname{majAt}(X,v,e_a,e_b)\). This pairing is defined using the standard basis of \(K^d\): if \(\xi_i(z)\) is the \(i\)-th coordinate of \(X_v^{-1}\) applied to the \(v\)-coordinate vector of \(z\), then
\[
\operatorname{majAt}(X,v,x,y)=\sum_i \overline{\xi_i(x)}\,\xi_i(y).
\]

<!-- lean: Formalism.DivisionValues.detRatio -->
**Definition 7 (Determinant ratio).**  
Let \(X_S\) be a family of \(d\times d\) complex matrices, let \(X_T\) be a family of \(d'\times d'\) complex matrices, let \(\phi\) be a \(d'\times d\) matrix over \(K\), and let \(v\) be an infinite place. Define
\[
\Delta_{X_S,X_T,\phi}(v)=
\frac{\operatorname{Re}\det\operatorname{gram}\bigl(X_T,v,(\phi e_i)_{i=1}^{d}\bigr)}
{\operatorname{Re}\det\operatorname{gram}\bigl(X_S,v,(e_i)_{i=1}^{d}\bigr)},
\]
where \(e_i\) denotes the \(i\)-th standard basis vector of \(K^d\).

<!-- lean: Formalism.DivisionValues.hform -->
**Definition 8 (Sesquilinear form with matrix \(H\)).**  
For an \(n\times n\) matrix \(H\) over \(K\), let \(\beta_H\) be the sesquilinear form on \(K^n\) which is conjugate-linear in the first variable, linear in the second variable, and has matrix \(H\). Thus \(\beta_H\) is the form encoded by \(H\) with respect to the standard basis.

<!-- lean: Formalism.DivisionValues.IsCMSub -->
**Definition 9 (CM subfield condition).**  
A subfield \(K_0\subseteq K\) satisfies the CM condition if for every embedding \(\sigma:K\to\mathbb C\) and every \(a\in K_0\),
\[
\sigma(a^\star)=\overline{\sigma(a)}.
\]

<!-- lean: Formalism.DivisionValues.IsConjAt -->
**Definition 10 (Conjugate infinite place).**  
An infinite place \(v_0\) is conjugate-compatible if for every \(a\in K\),
\[
v_0(a^\star)=\overline{v_0(a)}.
\]

<!-- lean: Formalism.DivisionValues.IsRatHerm -->
**Definition 11 (Rational Hermitian data relative to a subfield).**  
Let \(K_0\subseteq K\), let \(H\) be an \(n\times n\) matrix over \(K\), and let \(X=(X_v)_v\) be a family of \(n\times n\) complex matrices. The data \((H,X)\) are rational Hermitian relative to \(K_0\) if every entry of \(H\) lies in \(K_0\), and for every infinite place \(v\),
\[
\det X_v\ne0
\qquad\text{and}\qquad
(X_v^{-1})^\dagger X_v^{-1}=v(H),
\]
where \(v(H)\) denotes entrywise application of the embedding \(v\).

<!-- lean: Formalism.DivisionValues.IsQuotMetric -->
**Definition 12 (Quotient metric data).**  
Let \(P\) be a \(D\times n\) matrix over \(K\), let \(H\) be an \(n\times n\) matrix over \(K\), and let \(X_Q=(X_{Q,v})_v\) be a family of \(D\times D\) complex matrices. The family \(X_Q\) satisfies the quotient metric condition for \((P,H)\) if for every infinite place \(v\),
\[
\det X_{Q,v}\ne0
\qquad\text{and}\qquad
(X_{Q,v}^{-1})^\dagger X_{Q,v}^{-1}
=
\bigl(v(P)v(H)^{-1}v(P)^\dagger\bigr)^{-1}.
\]

<!-- lean: Formalism.DivisionValues.quotGram -->
**Definition 13 (Quotient Gram matrix).**  
For a \(D\times n\) matrix \(P\) and an \(n\times n\) matrix \(H\) over \(K\), define the \(D\times D\) matrix
\[
Q(P,H)=\bigl(P H^{-1}P^\dagger\bigr)^{-1}.
\]

<!-- lean: Formalism.DivisionValues.gramR -->
**Definition 14 (Gram determinant for a matrix and a tuple).**  
Let \(\Gamma\) be a \(D\times D\) matrix over \(K\), and let \(e_1,\dots,e_m\in K^D\). Define
\[
\operatorname{gramR}(\Gamma,e)
=
\det\bigl(\langle e_a,\Gamma e_b\rangle\bigr)_{a,b=1}^{m},
\]
where \(\langle x,y\rangle=\sum_i x_i^\star y_i\).

<!-- lean: Formalism.DivisionValues.IsLocBasis -->
**Definition 15 (Local basis at a height-one prime).**  
For a height-one prime \(w\), let \(S_w\) be the submonoid of \(\mathcal O_K\) generated by elements \(s\notin w\) such that every \(t\in\mathcal O_K\) with \(t=s^\star\) also satisfies \(t\notin w\). For an \(\mathcal O_K\)-submodule \(L\subseteq K^D\), let
\[
\operatorname{Loc}_w(L)=\{x\in K^D:\exists s\in S_w,\; sx\in L\}.
\]
A tuple \(e_1,\dots,e_D\in K^D\) is a local basis for \(L\) at \(w\) if \(e_1,\dots,e_D\) are linearly independent over \(K\) and
\[
\operatorname{Loc}_w\!\left(\operatorname{span}_{\mathcal O_K}\{e_1,\dots,e_D\}\right)
=
\operatorname{Loc}_w(L).
\]

<!-- lean: Formalism.DivisionValues.matLat -->
**Definition 16 (Matrix image lattice).**  
For a \(d'\times d\) matrix \(\phi\) over \(K\) and an \(\mathcal O_K\)-submodule \(L\subseteq K^d\), define
\[
\operatorname{matLat}(\phi,L)=\phi L=\{\phi x:x\in L\}\subseteq K^{d'}.
\]

<!-- lean: Formalism.DivisionValues.idx -->
**Definition 17 (Relative \(p\)-adic index).**  
For a height-one prime \(w\) and \(\mathcal O_K\)-submodules \(A,B\subseteq K^d\), define
\[
\operatorname{idx}_w(A,B)
=
\operatorname{len}_w(A;A\cap B)
-
\operatorname{len}_w(B;A\cap B),
\]
where \(\operatorname{len}_w(A;C)\) is the length of the localization at \(w\) of the quotient of \(A\) by the submodule corresponding to \(C\). Thus \(\operatorname{idx}_w\) measures the relative \(w\)-adic index of \(A\) and \(B\).

<!-- lean: Formalism.DivisionValues.jw -->
**Definition 18 (Form-relative \(p\)-adic index).**  
For an \(n\times n\) matrix \(H\) over \(K\), a height-one prime \(w\), and an \(\mathcal O_K\)-submodule \(A\subseteq K^n\), let
\[
\operatorname{dual}_H(A)=\{x\in K^n:\beta_H(y,x)\in\mathcal O_K\text{ for all }y\in A\}.
\]
Define
\[
\operatorname{jw}(H,w,A)=\operatorname{idx}_w\bigl(A,\operatorname{dual}_H(A)\bigr).
\]

<!-- lean: Formalism.DivisionValues.meanLog -->
**Definition 19 (Mean logarithm).**  
For a function \(\kappa\) on the infinite places,
\[
\operatorname{meanLog}(\kappa)=\frac{1}{n_\infty}\sum_{v}\log\kappa(v).
\]

<!-- lean: Formalism.DivisionValues.GramDeterminantQuotientMetric -->
**Proposition 20 (Gram determinant quotient metric).**  
Let \(K\) be a totally complex number field with involution \(\star\). Let \(K_0\subseteq K\) satisfy the CM condition, and let \(v_0\) be a conjugate-compatible infinite place. Let \(n,D\) be natural numbers. Let \(H\) be an \(n\times n\) matrix over \(K\) with entries in \(K_0\), and suppose that for every infinite place \(v\), the matrix \(v(H)\) is positive definite. Let \(P\) be a \(D\times n\) matrix over \(K\) such that \(x\mapsto Px\) is surjective. Let \(X_Q=(X_{Q,v})_v\) be a family of \(D\times D\) complex matrices satisfying the quotient metric condition for \((P,H)\). Let \(e_1,\dots,e_D\in K^D\), and put \(Q=Q(P,H)\). Then
\[
\operatorname{gramR}(Q,e)^\star=\operatorname{gramR}(Q,e)
\]
and
\[
v_0\bigl(\operatorname{gramR}(Q,e)\bigr)
=
\det\operatorname{gram}(X_Q,v_0,e).
\]

<!-- lean: Formalism.DivisionValues.LemmaRa -->
**Proposition 21 (Valuation bound for local bases).**  
Assume the hypotheses of Proposition 20 through the surjectivity of \(P\). Let \(M\subseteq K^n\) be a full \(\mathcal O_K\)-lattice. Let \(l,g\) be natural numbers with \(l>0\), and suppose that every \(x\) in the \(H\)-dual lattice \(\operatorname{dual}_H(M)\) satisfies
\[
l^g x\in M.
\]
Let \(w\) be a height-one prime, and let \(e_1,\dots,e_D\in K^D\) be a local basis at \(w\) for \(\operatorname{matLat}(P,M)\). Put \(Q=Q(P,H)\). Then
\[
v_w\bigl(\operatorname{gramR}(Q,e)\bigr)
\le
g\,D\,v_w(l),
\]
where \(v_w(l)\) is the valuation at \(w\) of the natural number \(l\) viewed in \(K\).

<!-- lean: Formalism.DivisionValues.LemmaRb -->
**Proposition 22 (Global logarithmic bound from local bases).**  
Assume the hypotheses of Proposition 20 through the surjectivity of \(P\). Let \(X_Q=(X_{Q,v})_v\) be a family of \(D\times D\) complex matrices satisfying the quotient metric condition for \((P,H)\). Let \(M\subseteq K^n\) be a full \(\mathcal O_K\)-lattice. For every height-one prime \(w\), let \(e_w=(e_{w,1},\dots,e_{w,D})\in (K^D)^D\) be a local basis at \(w\) for \(\operatorname{matLat}(P,M)\). Put \(Q=Q(P,H)\). Then the function
\[
w\longmapsto \ell_w\, v_w\bigl(\operatorname{gramR}(Q,e_w)\bigr)
\]
has finite support, and
\[
\ell\bigl(X_Q,\operatorname{matLat}(P,M)\bigr)
\le
\sum_{w}^{\mathrm{fin}}\ell_w\, v_w\bigl(\operatorname{gramR}(Q,e_w)\bigr).
\]

<!-- lean: Formalism.DivisionValues.SpecDet -->
**Proposition 23 (Multiplicativity of determinant ratios).**  
Let \(K\) be a number field with involution \(\star\), let \(v\) be an infinite place, and let \(D\) be a natural number. Let \(X_Q=(X_{Q,u})_u\) and \(X_E=(X_{E,u})_u\) be families of \(D\times D\) complex matrices, each with nonzero determinant at every infinite place. Let \(\iota\) be a \(D\times D\) matrix over \(K\) with nonzero determinant. Let \(J\) be a finite index set, and for each \(j\in J\) let \(d_j\) be a natural number. Let \(X_{T,j}=(X_{T,j,u})_u\) and \(X_{W,j}=(X_{W,j,u})_u\) be families of \(d_j\times d_j\) complex matrices, each with nonzero determinant at every infinite place. Let \(\theta_j\) be a \(d_j\times d_j\) matrix over \(K\) with nonzero determinant. Let \(I\) be a finite index set, let \(Q_p\subseteq K^D\) for \(p\in I\), and let \(T_{j,p}\subseteq K^{d_j}\) for \(j\in J\), \(p\in I\). Assume that the \(Q_p\) form an internal direct sum decomposition of \(K^D\), that for each \(j\) the \(T_{j,p}\) form an internal direct sum decomposition of \(K^{d_j}\), and that
\[
\dim_K Q_p=\dim_K T_{j,p}
\]
for all \(j,p\). Let \(s\in\mathbb R\) and \(\lambda_{j,p}\in\mathbb R\). Suppose that for every \(p\), every \(x\in Q_p\), and every \(y\in K^D\),
\[
\operatorname{majAt}(X_E,v,\iota x,\iota y)
=
\left(s\prod_j\lambda_{j,p}\right)\operatorname{majAt}(X_Q,v,x,y),
\]
and that for every \(j,p\), every \(x\in T_{j,p}\), and every \(y\in K^{d_j}\),
\[
\operatorname{majAt}(X_{W,j},v,\theta_j x,\theta_j y)
=
\lambda_{j,p}\operatorname{majAt}(X_{T,j},v,x,y).
\]
Then
\[
\Delta_{X_Q,X_E,\iota}(v)
=
s^D\prod_j \Delta_{X_{T,j},X_{W,j},\theta_j}(v).
\]

<!-- lean: Formalism.DivisionValues.StepB -->
**Proposition 24 (Global height comparison).**  
Let \(K\) be a totally complex number field with involution \(\star\). Let \(K_0\subseteq K\) satisfy the CM condition, and let \(v_0\) be a conjugate-compatible infinite place. Let \(D\) be a natural number, and let \(X_E=(X_{E,u})_u\) be a family of \(D\times D\) complex matrices with nonzero determinant at every infinite place. Let \(\mathcal I\) be an index type, let \(\tau_0\in\mathcal I\), and let \(\tau\) be a map from height-one primes to \(\mathcal I\). Assume
\[
\tau(w^\star)=\tau(w)
\quad\text{for all }w,
\qquad
\{w:\tau(w)\ne\tau_0\}\text{ is finite}.
\]
For each \(t\in\mathcal I\), let \(X_{Q,t}=(X_{Q,t,u})_u\) be a family of \(D\times D\) complex matrices with nonzero determinant at every infinite place, and let \(A_t\subseteq K^D\) be a full \(\mathcal O_K\)-lattice. Let \(\iota_t\) be a \(D\times D\) matrix over \(K\) with nonzero determinant. Let \(J\) be a finite index set, and for each \(j\in J\) let \(d_j\) be a natural number. Let \(X_{W,j}=(X_{W,j,u})_u\) be a family of \(d_j\times d_j\) complex matrices with nonzero determinant at every infinite place, and let \(M_j\subseteq K^{d_j}\) be a full \(\mathcal O_K\)-lattice. For each \(j,t\), let \(H_{j,t}\) be a \(d_j\times d_j\) matrix over \(K\), let \(X_{T,j,t}=(X_{T,j,t,u})_u\) be a family of \(d_j\times d_j\) complex matrices, and assume that \((H_{j,t},X_{T,j,t})\) are rational Hermitian relative to \(K_0\). Let \(U_{j,t}\subseteq K^{d_j}\) be full \(\mathcal O_K\)-lattices, and let \(\theta_{j,t}\) be \(d_j\times d_j\) matrices over \(K\) with nonzero determinant. Let \(\kappa\) be a positive real-valued function on the infinite places. Let \(\rho:\mathcal I\to K\) and \(\rho_r:\mathcal I\to\mathbb R\) satisfy
\[
v_0(\rho(t))=\rho_r(t),\qquad
\rho(\tau_0)=1,\qquad
\rho_r(t)>0,
\]
for all \(t\in\mathcal I\), and
\[
v_w(\rho(\tau(w)))=0
\]
for all height-one primes \(w\). Suppose the determinant ratio identities
\[
\Delta_{X_{Q,\tau_0},X_E,\iota_{\tau_0}}(v)
=
\kappa(v)^D\prod_j \Delta_{X_{T,j,\tau_0},X_{W,j},\theta_{j,\tau_0}}(v)
\]
for every infinite place \(v\), and
\[
\Delta_{X_{Q,t},X_E,\iota_t}(v_0)
=
\bigl(\kappa(v_0)\rho_r(t)\bigr)^D
\prod_j \Delta_{X_{T,j,t},X_{W,j},\theta_{j,t}}(v_0)
\]
for every \(t\in\mathcal I\). Let \(G:\mathcal I\times\{\text{height-one primes}\}\to K\) and \(e_{t,w}\in (K^D)^D\) satisfy that \(e_{t,w}\) is a local basis at \(w\) for \(A_t\), and
\[
v_0(G(t,w))=\det\operatorname{gram}(X_{Q,t},v_0,e_{t,w}),
\]
for all \(t\in\mathcal I\) and all height-one primes \(w\). Assume the height inequality
\[
\ell\bigl(X_{Q,\tau_0},A_{\tau_0}\bigr)
\le
\sum_{w}^{\mathrm{fin}}\ell_w\, v_w(G(\tau_0,w)).
\]
Let \(R\subseteq K^D\) be a full \(\mathcal O_K\)-lattice such that, for every height-one prime \(w\), the ordinary localization of \(R\) at \(w\) equals the ordinary localization at \(w\) of
\[
\operatorname{matLat}\bigl(\iota_{\tau(w)},A_{\tau(w)}\bigr).
\]
Then the function
\[
w\longmapsto
\ell_w\left(
v_w(G(\tau(w),w))
+
\sum_j\left(
\operatorname{idx}_w\bigl(M_j,\operatorname{matLat}(\theta_{j,\tau(w)},U_{j,\tau(w)})\bigr)
+
\operatorname{idx}_{w^\star}\bigl(M_j,\operatorname{matLat}(\theta_{j,\tau(w)},U_{j,\tau(w)})\bigr)
+
\operatorname{jw}\bigl(H_{j,\tau(w)},w,U_{j,\tau(w)}\bigr)
\right)
\right)
\]
has finite support, and
\[
\ell(X_E,R)
\le
D\,\operatorname{meanLog}(\kappa)
+
\sum_j \ell(X_{W,j},M_j)
+
\sum_{w}^{\mathrm{fin}}
\ell_w\left(
v_w(G(\tau(w),w))
+
\sum_j\left(
\operatorname{idx}_w\bigl(M_j,\operatorname{matLat}(\theta_{j,\tau(w)},U_{j,\tau(w)})\bigr)
+
\operatorname{idx}_{w^\star}\bigl(M_j,\operatorname{matLat}(\theta_{j,\tau(w)},U_{j,\tau(w)})\bigr)
+
\operatorname{jw}\bigl(H_{j,\tau(w)},w,U_{j,\tau(w)}\bigr)
\right)
\right).
\]
