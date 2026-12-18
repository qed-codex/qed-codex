---
module: "src/Formalism/RealPlaceAnalysis/SmoothVectorGrowthBound.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module introduces a logarithmic norm on complex matrices, a family of word operators built from elementary matrix directions, a Casimir-type sum of these operators, and the map from the unitary subgroup to the underlying matrix. It then states three global propositions: a smoothness and derivative bound for the logarithmic norm, the vanishing of the integral of a derivative for smooth functions that vanish wherever the squared Frobenius norm exceeds a threshold, and a weighted growth and adjunction property for a finite-dimensional smooth invariant space. The module defines these propositions but does not prove them.

Throughout, fix a natural number \(n\), let \(M_n(\mathbb C)\) denote the complex \(n\times n\) matrices, and let \(\varepsilon:\{1,\dots,n\}\to\{\mathrm{true},\mathrm{false}\}\) be a sign vector. Let \(\Delta_\varepsilon\in M_n(\mathbb C)\) be the diagonal matrix whose \(r\)-th diagonal entry is \(1\) if \(\varepsilon(r)=\mathrm{true}\) and \(-1\) otherwise. For a matrix \(A\), let \(A^*\) be its conjugate transpose. Define
\[
N(A)=\sum_{r,s=1}^n |A_{rs}|^2,
\]
the squared Frobenius norm of \(A\). Let
\[
V_\varepsilon=\{A\in M_n(\mathbb C): A^*\Delta_\varepsilon A=\Delta_\varepsilon\},
\]
and let \(U_\varepsilon\subset GL_n(\mathbb C)\) be the subgroup of units whose underlying matrix lies in \(V_\varepsilon\). Let \(\mu_\varepsilon\) be Haar measure on \(U_\varepsilon\) with the Borel structure inherited from the matrix entries. For \(g\in U_\varepsilon\), let \(\rho_\varepsilon(g)\in M_n(\mathbb C)\) be the underlying matrix of \(g\). Let
\[
\mathfrak g_\varepsilon=\{X\in M_n(\mathbb C): X^*\Delta_\varepsilon+\Delta_\varepsilon X=0\}.
\]
For a complex-valued function \(f\) on \(M_n(\mathbb C)\), a matrix \(X\), and \(A\in M_n(\mathbb C)\), define
\[
D_X f(A)=\left.\frac{d}{dt}\right|_{t=0} f(A e^{tX}),
\]
where \(e^{tX}\) is the matrix exponential.

For \(Z\in M_n(\mathbb C)\), set
\[
P_\varepsilon(Z)=\frac12\bigl(Z-\Delta_\varepsilon Z^*\Delta_\varepsilon\bigr),
\qquad
Q_\varepsilon(Z)=\frac{1}{2\mathrm{i}}\bigl(Z+\Delta_\varepsilon Z^*\Delta_\varepsilon\bigr).
\]
Define
\[
(\Theta_\varepsilon(Z)f)(A)=D_{P_\varepsilon(Z)}f(A)+\mathrm{i}\,D_{Q_\varepsilon(Z)}f(A).
\]
Let \(S_{r,s}\in M_n(\mathbb C)\) be the elementary matrix with \(1\) in the \((r,s)\)-entry and \(0\) elsewhere, and define
\[
(\mathcal E_{r,s}f)(A)=(\Theta_\varepsilon(S_{r,s})f)(A).
\]
Also define the sign
\[
\sigma_\varepsilon(r,s)=
\begin{cases}
1, & \varepsilon(r)=\varepsilon(s),\\
-1, & \varepsilon(r)\ne \varepsilon(s).
\end{cases}
\]

A function \(f:M_n(\mathbb C)\to\mathbb C\) is smooth on \(V_\varepsilon\), written \(\mathrm{Sm}_\varepsilon(f)\), if for every \(A_0\in V_\varepsilon\) there exist an open set \(U\subset M_n(\mathbb C)\) containing \(A_0\) and a complex-valued \(C^\infty\) function \(F\) on \(U\) such that \(f(A)=F(A)\) for all \(A\in U\cap V_\varepsilon\).

<!-- lean: Formalism.REAL.hh -->
**Definition 1 (Logarithmic norm of a complex matrix).** For \(A\in M_n(\mathbb C)\), define
\[
h(A)=\log N(A),
\]
where \(\log\) is the real logarithm, taken with the total convention \(\log 0=0\). When \(n\ge 1\), the value \(N(A)\) is positive on \(V_\varepsilon\) (for \(n=0\), the unique \(0\times 0\) matrix lies in \(V_\varepsilon\) and has \(N(A)=0\)).

For a real number \(a\) and a complex-valued function \(w\) on \(M_n(\mathbb C)\), write \(I_{a,\varepsilon}(w)\) for the assertion that the function
\[
g\longmapsto \exp\bigl(2a\,h(\rho_\varepsilon(g))\bigr)\,|w(\rho_\varepsilon(g))|^2
\]
is integrable on \(U_\varepsilon\) with respect to \(\mu_\varepsilon\).

<!-- lean: Formalism.REAL.Eword -->
**Definition 2 (Word operator built from elementary directions).** For a finite word \(\omega\) in pairs \((r,s)\), define an operator \(\mathcal W_\varepsilon(\omega)\) on complex-valued functions on \(M_n(\mathbb C)\) by
\[
\mathcal W_\varepsilon(\varnothing)f=f,
\qquad
\mathcal W_\varepsilon((r,s)\cdot \omega)f
=
\mathcal E_{r,s}\bigl(\mathcal W_\varepsilon(\omega)f\bigr).
\]
Thus if \(\omega=((r_1,s_1),\dots,(r_m,s_m))\), then
\[
\mathcal W_\varepsilon(\omega)f
=
\mathcal E_{r_1,s_1}\bigl(\mathcal E_{r_2,s_2}\bigl(\cdots
\mathcal E_{r_m,s_m}f\bigr)\bigr),
\]
so the rightmost elementary operator acts first.

<!-- lean: Formalism.REAL.CasF -->
**Definition 3 (Casimir-type sum of elementary operators).** For a complex-valued function \(f\) and \(A\in M_n(\mathbb C)\), define
\[
(\mathcal C_\varepsilon f)(A)
=
\sum_{r,s=1}^n \mathcal E_{r,s}\bigl(\mathcal E_{s,r}f\bigr)(A).
\]
Here \(\mathcal E_{s,r}f\) is applied first, and then \(\mathcal E_{r,s}\).

<!-- lean: Formalism.REAL.toM -->
**Definition 4 (Underlying matrix of a unitary element).** For \(g\in U_\varepsilon\), let
\[
\rho_\varepsilon(g)\in M_n(\mathbb C)
\]
be the underlying matrix of the unit \(g\).

<!-- lean: Formalism.REAL.HhLip -->
**Definition 5 (Smoothness and derivative bound for the logarithmic norm).** Let \(\hat h(A)=h(A)\) regarded as a complex number. The proposition \(\mathrm{HhLip}\) asserts that for every \(n\) and every sign vector \(\varepsilon\),

1. \(\hat h\) is smooth on \(V_\varepsilon\), i.e. \(\mathrm{Sm}_\varepsilon(\hat h)\) holds;
2. for every \(X\in\mathfrak g_\varepsilon\) and every \(A\in V_\varepsilon\),
\[
|D_X\hat h(A)|\le 2\sqrt{N(X)}.
\]

<!-- lean: Formalism.REAL.IntRdZero -->
**Definition 6 (Vanishing of the integral of a derivative).** The proposition \(\mathrm{IntRdZero}\) asserts the following. For every \(n\), every sign vector \(\varepsilon\), every complex-valued function \(\varphi\) on \(M_n(\mathbb C)\), every \(X\in\mathfrak g_\varepsilon\), and every real number \(R\), if

1. \(\mathrm{Sm}_\varepsilon(\varphi)\) holds;
2. \(\varphi(A)=0\) for every \(A\in V_\varepsilon\) with \(N(A)>R\),

then
\[
\int_{U_\varepsilon} D_X\varphi(\rho_\varepsilon(g))\,d\mu_\varepsilon(g)=0.
\]

<!-- lean: Formalism.REAL.SmoothVectorGrowthBound -->
**Definition 7 (Weighted growth and adjunction for a smooth invariant finite-dimensional space).** The proposition \(\mathrm{SmoothVectorGrowthBound}\) asserts the following. For every \(n\), every sign vector \(\varepsilon\), every finite-dimensional complex linear subspace \(W\) of the space of complex-valued functions on \(M_n(\mathbb C)\), every \(c\in\mathbb C\), and every real \(a\ge0\), suppose that:

1. every \(w\in W\) satisfies \(\mathrm{Sm}_\varepsilon(w)\);
2. for every \(w\in W\) and all indices \(r,s\) with \(\varepsilon(r)=\varepsilon(s)\), there exists \(w'\in W\) such that
\[
\mathcal E_{r,s}w(A)=w'(A)
\]
for every \(A\in V_\varepsilon\);
3. for every \(w\in W\) and every \(A\in V_\varepsilon\),
\[
(\mathcal C_\varepsilon w)(A)=c\,w(A);
\]
4. for every \(w\in W\), the weighted integrability condition \(I_{a,\varepsilon}(w)\) holds.

Then for every pair of words \(\omega_1,\omega_2\) and every \(f,f'\in W\),

1. \(\mathrm{Sm}_\varepsilon(\mathcal W_\varepsilon(\omega_1)f)\) holds;
2. \(I_{a,\varepsilon}(\mathcal W_\varepsilon(\omega_1)f)\) holds;
3. for all indices \(r,s\),
\[
\begin{aligned}
&\int_{U_\varepsilon}
\mathcal E_{r,s}\bigl(\mathcal W_\varepsilon(\omega_1)f\bigr)(\rho_\varepsilon(g))
\,
\overline{\bigl(\mathcal W_\varepsilon(\omega_2)f'\bigr)(\rho_\varepsilon(g))}
\,d\mu_\varepsilon(g)\\
&\qquad
=
\sigma_\varepsilon(r,s)
\int_{U_\varepsilon}
\bigl(\mathcal W_\varepsilon(\omega_1)f\bigr)(\rho_\varepsilon(g))
\,
\overline{\mathcal E_{s,r}\bigl(\mathcal W_\varepsilon(\omega_2)f'\bigr)(\rho_\varepsilon(g))}
\,d\mu_\varepsilon(g).
\end{aligned}
\]
