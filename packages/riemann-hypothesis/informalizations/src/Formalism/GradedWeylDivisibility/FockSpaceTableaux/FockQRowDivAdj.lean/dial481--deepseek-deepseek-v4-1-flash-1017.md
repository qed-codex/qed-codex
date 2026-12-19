---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockQRowDivAdj.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the rational row-divided adjointness theorem: for every choice of row indices \(a,b\), every nonnegative integer \(k\), and all rational multivariate polynomials \(f,g\), the coefficient operator extracting the \(z^k\)-coefficient of the row substitution \(b\leftarrow b+za\) is adjoint to the corresponding operator with \(a\) and \(b\) interchanged, with respect to the rational Fock pairing. The central idea is to prove the complex analogue first by reducing the row substitution to a row action and using the conjugate-transpose identity for the row matrix \(M_{a,b}(t)=I+t E_{b,a}\); the rational statement then follows by scalar extension from \(\mathbb Q\) to \(\mathbb C\) and injectivity of the inclusion \(\mathbb Q\hookrightarrow\mathbb C\).

Throughout, let \(r,n\) be natural numbers. Row indices \(a,b,i,j\) range over a set of size \(r\), and column indices \(s\) range over a set of size \(n\). For a commutative ring \(R\), write \(R[x]\) for the polynomial ring in the variables \(x_{i,s}\), and write \(R[x][z]\) for the polynomial ring in one additional variable \(z\) with coefficients in \(R[x]\). Let \(\delta_{i,b}\) denote the Kronecker delta. For \(a,b\), define the row substitution
\[
\Gamma^R_{a,b}:R[x]\to R[x][z]
\]
as the \(R\)-algebra homomorphism determined by
\[
\Gamma^R_{a,b}(x_{i,s})=x_{i,s}+\delta_{i,b}\,z\,x_{a,s}.
\]
For an \(r\times r\) matrix \(U=(u_{i,j})\) over \(R\), define the row action
\[
A_U:R[x]\to R[x]
\]
as the \(R\)-algebra homomorphism determined by
\[
A_U(x_{i,s})=\sum_{j} u_{i,j}x_{j,s}.
\]
For \(R=\mathbb Q\) or \(R=\mathbb C\), define the coefficient operator
\[
D^R_{a,b,k}:R[x]\to R[x]
\]
by taking the coefficient of \(z^k\) in \(\Gamma^R_{a,b}(f)\).

For a variable index set \(S\) and \(f,g\in\mathbb C[x_s]\), write \(f_m\) for the coefficient of the monomial \(x^m\) in \(f\), and set
\[
w(m)=\prod_{s\in\operatorname{supp} m} m_s!.
\]
The complex Fock pairing is
\[
\mathcal F(f,g)=\sum_{m\in\operatorname{supp} f} f_m\,\overline{g_m}\,w(m).
\]
It is complex-linear in the first argument and conjugate-linear in the second. For rational polynomials \(f,g\in\mathbb Q[x_s]\), the rational Fock pairing is
\[
\mathcal Q(f,g)=\sum_{m\in\operatorname{supp} f} f_m\,g_m\,w(m),
\]
which is symmetric and \(\mathbb Q\)-bilinear. Let \(\iota:\mathbb Q\hookrightarrow\mathbb C\) be the inclusion. For any variable index set \(S\), denote by \(\iota_*:\mathbb Q[x_s]\to\mathbb C[x_s]\) the coefficientwise extension (in particular \(\iota_*:\mathbb Q[x]\to\mathbb C[x]\)), and by \(\widehat{\iota}:\mathbb Q[x][z]\to\mathbb C[x][z]\) its coefficientwise extension on polynomials in \(z\).

<!-- lean: Formalism.GradedWeylDivisibility.lfockq_mat -->
**Definition 1 (Row matrix).** For \(r\), indices \(a,b\), and \(t\in\mathbb C\), let \(M_{a,b}(t)\) be the \(r\times r\) complex matrix with entries
\[
(M_{a,b}(t))_{i,j}=\delta_{i,j}+t\,\delta_{i,b}\delta_{j,a}.
\]
Equivalently, \(M_{a,b}(t)=I+tE_{b,a}\), where \(E_{b,a}\) is the matrix unit with a single \(1\) in row \(b\) and column \(a\).

<!-- lean: Formalism.GradedWeylDivisibility.lfockq_mat_conjTranspose -->
**Lemma 2 (Conjugate transpose of the row matrix).** For all \(a,b\) and all \(t\in\mathbb C\),
\[
M_{a,b}(t)^*=M_{b,a}(\overline t),
\]
where \(*\) denotes the conjugate transpose.

*Proof.* By definition, \((M_{a,b}(t)^*)_{i,j}=\overline{(M_{a,b}(t))_{j,i}}\). Hence
\[
(M_{a,b}(t)^*)_{i,j}
=\overline{\delta_{j,i}+t\,\delta_{j,b}\delta_{i,a}}
=\delta_{i,j}+\overline t\,\delta_{i,a}\delta_{j,b}.
\]
The last expression is exactly \((M_{b,a}(\overline t))_{i,j}\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lfockq_eval_rowGen -->
**Lemma 3 (Evaluation of the row substitution).** For every \(f\in\mathbb C[x]\) and every \(t\in\mathbb C\),
\[
\Gamma^{\mathbb C}_{a,b}(f)(t)=A_{M_{a,b}(t)}(f),
\]
where the left side means evaluation of the polynomial in \(z\) at \(z=t\).

*Proof.* Both sides are \(\mathbb C\)-algebra homomorphisms in \(f\), so it suffices to check the identity on the generators \(x_{i,s}\). On the left,
\[
\Gamma^{\mathbb C}_{a,b}(x_{i,s})(t)=x_{i,s}+t\,\delta_{i,b}x_{a,s}.
\]
On the right,
\[
A_{M_{a,b}(t)}(x_{i,s})
=\sum_{j}\bigl(\delta_{i,j}+t\,\delta_{i,b}\delta_{j,a}\bigr)x_{j,s}
=x_{i,s}+t\,\delta_{i,b}x_{a,s}.
\]
Thus the two algebra homomorphisms agree on generators. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lfockq_eval_C -->
**Lemma 4 (Evaluation of a polynomial of bounded degree).** For an arbitrary variable index set \(S\), let \(P\in\mathbb C[x_s][z]\), let \(N\) be a natural number with \(\deg P<N\), and let \(t\in\mathbb C\). If \(P_i\) denotes the coefficient of \(z^i\) in \(P\), then
\[
P(t)=\sum_{i=0}^{N-1} \mathbb C(t^i)\,P_i,
\]
where \(P(t)\) means evaluation at the constant polynomial \(t\), and \(\mathbb C(t^i)\) denotes the constant polynomial with value \(t^i\).

*Proof.* The usual evaluation formula gives
\[
P(t)=\sum_{i=0}^{\deg P} \mathbb C(t^i)P_i.
\]
Since \(\deg P<N\), we have \(\deg P\le N-1\), and every term with \(\deg P<i\le N-1\) vanishes because \(P_i=0\) for \(i>\deg P\). Hence the sum may be extended to \(i=0,\dots,N-1\) without changing its value. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lfockq_fockF_eval_left -->
**Lemma 5 (Fock pairing with an evaluated polynomial, first argument).** For an arbitrary variable index set \(S\), let \(P\in\mathbb C[x_s][z]\), let \(N\) be a natural number with \(\deg P<N\), let \(t\in\mathbb C\), and let \(G\in\mathbb C[x_s]\). Then
\[
\mathcal F\bigl(P(t),G\bigr)
=\sum_{i=0}^{N-1} t^i\,\mathcal F(P_i,G).
\]

*Proof.* By Lemma 4,
\[
P(t)=\sum_{i=0}^{N-1}\mathbb C(t^i)P_i.
\]
The complex Fock pairing is additive and complex-linear in its first argument, so
\[
\mathcal F(P(t),G)
=\sum_{i=0}^{N-1}\mathcal F(\mathbb C(t^i)P_i,G)
=\sum_{i=0}^{N-1}t^i\,\mathcal F(P_i,G).
\]
\(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lfockq_fockF_eval_right -->
**Lemma 6 (Fock pairing with an evaluated polynomial, second argument).** For an arbitrary variable index set \(S\), let \(P\in\mathbb C[x_s][z]\), let \(N\) be a natural number with \(\deg P<N\), let \(t\in\mathbb C\), and let \(F\in\mathbb C[x_s]\). Then
\[
\mathcal F\bigl(F,P(t)\bigr)
=\sum_{i=0}^{N-1}\overline{t^i}\,\mathcal F(F,P_i).
\]

*Proof.* Again by Lemma 4, \(P(t)=\sum_{i=0}^{N-1}\mathbb C(t^i)P_i\). The complex Fock pairing is additive in its second argument and conjugate-linear there, so
\[
\mathcal F(F,P(t))
=\sum_{i=0}^{N-1}\mathcal F(F,\mathbb C(t^i)P_i)
=\sum_{i=0}^{N-1}\overline{t^i}\,\mathcal F(F,P_i).
\]
\(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lfockq_adjC -->
**Lemma 7 (Complex row-divided adjointness).** For all \(a,b,k\), all \(F,G\in\mathbb C[x]\),
\[
\mathcal F\bigl(D^{\mathbb C}_{a,b,k}F,G\bigr)
=
\mathcal F\bigl(F,D^{\mathbb C}_{b,a,k}G\bigr).
\]

*Proof.* By the imported adjunction for row actions with respect to the complex Fock pairing, for every \(r\times r\) complex matrix \(U\) and all \(F,G\in\mathbb C[x]\),
\[
\mathcal F(A_UF,G)=\mathcal F(F,A_{U^*}G).
\]

Choose \(N\) larger than \(k\), larger than \(\deg \Gamma^{\mathbb C}_{a,b}(F)\), and larger than \(\deg \Gamma^{\mathbb C}_{b,a}(G)\). For every \(t\in\mathbb C\), Lemma 3 gives
\[
\Gamma^{\mathbb C}_{a,b}(F)(t)=A_{M_{a,b}(t)}F,
\qquad
\Gamma^{\mathbb C}_{b,a}(G)(\overline t)=A_{M_{b,a}(\overline t)}G.
\]
By Lemma 2, \(M_{b,a}(\overline t)=M_{a,b}(t)^*\). Therefore, using the row-action adjunction,
\[
\mathcal F\bigl(\Gamma^{\mathbb C}_{a,b}(F)(t),G\bigr)
=\mathcal F\bigl(A_{M_{a,b}(t)}F,G\bigr)
=\mathcal F\bigl(F,A_{M_{a,b}(t)^*}G\bigr)
=\mathcal F\bigl(F,A_{M_{b,a}(\overline t)}G\bigr)
=\mathcal F\bigl(F,\Gamma^{\mathbb C}_{b,a}(G)(\overline t)\bigr).
\]
Now apply Lemma 5 to the left side and Lemma 6 to the right side, with \(t\) replaced by \(\overline t\). We obtain, for every \(t\in\mathbb C\),
\[
\sum_{i=0}^{N-1} t^i\,\mathcal F\bigl((\Gamma^{\mathbb C}_{a,b}(F))_i,G\bigr)
=
\sum_{i=0}^{N-1} t^i\,\mathcal F\bigl(F,(\Gamma^{\mathbb C}_{b,a}(G))_i\bigr).
\]
Both sides are polynomials in \(t\) of degree less than \(N\). Since they agree for every complex \(t\) and \(\mathbb C\) is infinite, their coefficients agree. In particular, the coefficient of \(t^k\) is equal. Because \(k<N\), this gives
\[
\mathcal F\bigl((\Gamma^{\mathbb C}_{a,b}(F))_k,G\bigr)
=
\mathcal F\bigl(F,(\Gamma^{\mathbb C}_{b,a}(G))_k\bigr).
\]
By the definition of \(D^{\mathbb C}\), this is precisely
\[
\mathcal F(D^{\mathbb C}_{a,b,k}F,G)=\mathcal F(F,D^{\mathbb C}_{b,a,k}G).
\]
\(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lfockq_cast -->
**Lemma 8 (Scalar extension of the rational Fock pairing).** For an arbitrary variable index set \(S\) and all \(f,g\in\mathbb Q[x_s]\),
\[
\iota\bigl(\mathcal Q(f,g)\bigr)
=
\mathcal F(\iota_*f,\iota_*g).
\]

*Proof.* Write \(f=\sum_m f_m x^m\) and \(g=\sum_m g_m x^m\). Since the coefficient map \(\mathbb Q\hookrightarrow\mathbb C\) is injective, the supports of \(f\) and \(\iota_*f\), and of \(g\) and \(\iota_*g\), are the same. Expanding the definitions,
\[
\iota\bigl(\mathcal Q(f,g)\bigr)
=\sum_m \iota(f_m)\iota(g_m)\iota(w(m)).
\]
On the other hand,
\[
\mathcal F(\iota_*f,\iota_*g)
=\sum_m \iota(f_m)\overline{\iota(g_m)}\iota(w(m)).
\]
Every \(\iota(g_m)\) is the image of a rational number, hence is fixed by complex conjugation. Thus \(\overline{\iota(g_m)}=\iota(g_m)\), and the two sums coincide. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lfockq_map_rowGen -->
**Lemma 9 (Scalar extension commutes with row substitution).** For every \(f\in\mathbb Q[x]\),
\[
\Gamma^{\mathbb C}_{a,b}(\iota_*f)
=
\widehat{\iota}\bigl(\Gamma^{\mathbb Q}_{a,b}(f)\bigr).
\]
In words: first extending coefficients from \(\mathbb Q\) to \(\mathbb C\) and then applying the complex row substitution gives the same result as first applying the rational row substitution and then extending coefficients.

*Proof.* Both sides are ring homomorphisms from \(\mathbb Q[x]\) to \(\mathbb C[x][z]\). They agree on the constants \(\mathbb Q\), since both send \(q\) to the constant polynomial with value \(\iota(q)\). They also agree on each variable \(x_{i,s}\), because
\[
\Gamma^{\mathbb C}_{a,b}(\iota_*x_{i,s})
=x_{i,s}+\delta_{i,b}z x_{a,s}
=
\widehat{\iota}\bigl(x_{i,s}+\delta_{i,b}z x_{a,s}\bigr)
=
\widehat{\iota}\bigl(\Gamma^{\mathbb Q}_{a,b}(x_{i,s})\bigr).
\]
Since the constants and the variables generate \(\mathbb Q[x]\), the two homomorphisms agree everywhere. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lfockq_map_rowDiv -->
**Lemma 10 (Scalar extension commutes with coefficient extraction).** For every \(f\in\mathbb Q[x]\),
\[
\iota_*\bigl(D^{\mathbb Q}_{a,b,k}f\bigr)
=
D^{\mathbb C}_{a,b,k}(\iota_*f).
\]

*Proof.* By Lemma 9,
\[
\Gamma^{\mathbb C}_{a,b}(\iota_*f)
=
\widehat{\iota}\bigl(\Gamma^{\mathbb Q}_{a,b}(f)\bigr).
\]
Taking the coefficient of \(z^k\) on both sides commutes with the coefficientwise extension \(\widehat{\iota}\). Hence the coefficient of \(z^k\) in the left side, which is \(D^{\mathbb C}_{a,b,k}(\iota_*f)\), equals \(\iota_*\) applied to the coefficient of \(z^k\) in \(\Gamma^{\mathbb Q}_{a,b}(f)\), which is \(\iota_*(D^{\mathbb Q}_{a,b,k}f)\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.fock_space_row_divided_adjoint -->
**Theorem 11 (Rational row-divided adjointness).** For every choice of \(r,n,a,b,k\) and all rational polynomials \(f,g\in\mathbb Q[x]\),
\[
\mathcal Q\bigl(D^{\mathbb Q}_{a,b,k}f,g\bigr)
=
\mathcal Q\bigl(f,D^{\mathbb Q}_{b,a,k}g\bigr).
\]
Equivalently, the proposition asserting this identity for all parameters holds.

*Proof.* Apply Lemma 7 over \(\mathbb C\) to the scalar extensions \(\iota_*f\) and \(\iota_*g\):
\[
\mathcal F\bigl(D^{\mathbb C}_{a,b,k}(\iota_*f),\iota_*g\bigr)
=
\mathcal F\bigl(\iota_*f,D^{\mathbb C}_{b,a,k}(\iota_*g)\bigr).
\]
By Lemma 10,
\[
D^{\mathbb C}_{a,b,k}(\iota_*f)=\iota_*\bigl(D^{\mathbb Q}_{a,b,k}f\bigr),
\qquad
D^{\mathbb C}_{b,a,k}(\iota_*g)=\iota_*\bigl(D^{\mathbb Q}_{b,a,k}g\bigr).
\]
Thus the complex identity becomes
\[
\mathcal F\bigl(\iota_*(D^{\mathbb Q}_{a,b,k}f),\iota_*g\bigr)
=
\mathcal F\bigl(\iota_*f,\iota_*(D^{\mathbb Q}_{b,a,k}g)\bigr).
\]
By Lemma 8, this is
\[
\iota\bigl(\mathcal Q(D^{\mathbb Q}_{a,b,k}f,g)\bigr)
=
\iota\bigl(\mathcal Q(f,D^{\mathbb Q}_{b,a,k}g)\bigr).
\]
Since the inclusion \(\iota:\mathbb Q\hookrightarrow\mathbb C\) is injective, the two rational numbers are equal. Therefore
\[
\mathcal Q(D^{\mathbb Q}_{a,b,k}f,g)
=
\mathcal Q(f,D^{\mathbb Q}_{b,a,k}g).
\]
This proves the rational row-divided adjointness property. \(\square\)
