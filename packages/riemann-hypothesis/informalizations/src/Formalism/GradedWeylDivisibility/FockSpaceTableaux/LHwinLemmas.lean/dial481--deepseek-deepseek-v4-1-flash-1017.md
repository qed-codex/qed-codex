---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LHwinLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the existence theorem at the end: for a nonzero row-division-closed rational submodule of a multivariate polynomial ring, there is a nonzero element killed by every positive row-difference division operator. The central idea is to choose a nonzero element of minimal row-weighted homogeneous degree; any nonzero row division would produce a nonzero element of the same submodule with strictly smaller nonnegative row-weighted degree, contradicting minimality. The intervening lemmas establish the shifted weighted-homogeneity calculus needed to compute how row substitution and row division change that degree.

Throughout, let \(I_r=\{0,\ldots,r-1\}\) and \(J_n=\{0,\ldots,n-1\}\), and write variables as \(x_{i,j}\) for \((i,j)\in I_r\times J_n\). For a finitely supported exponent function \(d\) on \(I_r\times J_n\), write \(x^d=\prod x_{i,j}^{d(i,j)}\). A polynomial is weighted homogeneous of degree \(H\) with respect to a weight function \(\omega\) on variables if every monomial \(x^d\) occurring with nonzero coefficient satisfies \(\sum_q d(q)\omega(q)=H\). The zero polynomial is weighted homogeneous of every degree. Finite sums of weighted homogeneous polynomials of the same degree are weighted homogeneous of that degree.

<!-- lean: Formalism.GradedWeylDivisibility.lhwinHt -->
**Definition 1.** For natural numbers \(r,n\), the row weight is the function
\[
w_{r,n}\colon I_r\times J_n\to\mathbb Z,\qquad w_{r,n}(i,j)=i,
\]
where the natural number \(i\) is identified with its integer value.

<!-- lean: Formalism.GradedWeylDivisibility.LhwinShift -->
**Definition 2.** Let \(R\) be a commutative ring, and let \(P(T)=\sum_m P_m T^m\) be a polynomial in one variable \(T\) with coefficients in the multivariate polynomial ring \(R[x_{i,j}]\). For integers \(\lambda,\delta\), say that \(P\) is \((\lambda,\delta)\)-shifted if, for every \(m\in\mathbb N\), the coefficient \(P_m\) is weighted homogeneous with respect to \(w_{r,n}\) of degree \(\lambda+m\delta\).

<!-- lean: Formalism.GradedWeylDivisibility.lhwinShift_mul -->
**Lemma 3.** Let \(R\) be a commutative ring. If \(P\) is \((\lambda,\delta)\)-shifted and \(Q\) is \((\lambda',\delta)\)-shifted, then the product \(PQ\) is \((\lambda+\lambda',\delta)\)-shifted.

*Proof.* The coefficient of \(T^m\) in \(PQ\) is the finite sum
\[
\sum_{s+t=m} P_s Q_t.
\]
By the hypotheses, \(P_s\) is weighted homogeneous of degree \(\lambda+s\delta\), and \(Q_t\) is weighted homogeneous of degree \(\lambda'+t\delta\). Since \(R\) is commutative, the polynomial ring is a commutative \(R\)-algebra, and the product \(P_sQ_t\) is weighted homogeneous of degree
\[
(\lambda+s\delta)+(\lambda'+t\delta)
=\lambda+\lambda'+(s+t)\delta
=\lambda+\lambda'+m\delta.
\]
The finite sum of these products is therefore weighted homogeneous of degree \(\lambda+\lambda'+m\delta\). Hence \(PQ\) is \((\lambda+\lambda',\delta)\)-shifted. ∎

<!-- lean: Formalism.GradedWeylDivisibility.lhwinShift_one -->
**Lemma 4.** For every commutative ring \(R\), every \(r,n\), and every integer \(\delta\), the constant polynomial \(1\) is \((0,\delta)\)-shifted.

*Proof.* The coefficient of \(T^0\) is \(1\), which is weighted homogeneous of degree \(0\). Every other coefficient is the zero polynomial, which is weighted homogeneous of every degree, in particular of degree \(0+m\delta\) for \(m\ge1\). Thus \(1\) is \((0,\delta)\)-shifted. ∎

<!-- lean: Formalism.GradedWeylDivisibility.lhwinShift_pow -->
**Lemma 5.** Let \(R\) be a commutative ring. If \(P\) is \((\lambda,\delta)\)-shifted, then for every \(p\in\mathbb N\), the power \(P^p\) is \((p\lambda,\delta)\)-shifted.

*Proof.* Induct on \(p\). For \(p=0\), the polynomial is \(1\), which is \((0,\delta)\)-shifted by Lemma 4. For the induction step, write \(P^{p+1}=P^pP\). By induction \(P^p\) is \((p\lambda,\delta)\)-shifted, and \(P\) is \((\lambda,\delta)\)-shifted. Lemma 3 gives that \(P^{p+1}\) is \((p\lambda+\lambda,\delta)=((p+1)\lambda,\delta)\)-shifted. ∎

<!-- lean: Formalism.GradedWeylDivisibility.lhwinShift_prod -->
**Lemma 6.** Let \(R\) be a commutative ring. Let \(F\) be a finite set, and for each \(t\in F\) let \(P_t\) be a polynomial and \(\lambda_t\) an integer. If each \(P_t\) is \((\lambda_t,\delta)\)-shifted, then the finite product \(\prod_{t\in F}P_t\) is \((\sum_{t\in F}\lambda_t,\delta)\)-shifted.

*Proof.* Induct on the finite set \(F\). The empty product is \(1\), which is \((0,\delta)\)-shifted by Lemma 4. If \(F\) is obtained by inserting an element \(t\) into a smaller finite set \(F'\), then
\[
\prod_{u\in F}P_u=P_t\prod_{u\in F'}P_u
\]
and
\[
\sum_{u\in F}\lambda_u=\lambda_t+\sum_{u\in F'}\lambda_u.
\]
The induction hypothesis and Lemma 3 give the claim. ∎

<!-- lean: Formalism.GradedWeylDivisibility.lhwinShift_algebraMap -->
**Lemma 7.** Let \(R\) be a commutative ring. For every \(c\in R\) and every integer \(\delta\), the image of \(c\) under the algebra map into the univariate polynomial ring—that is, the constant univariate polynomial whose coefficient at \(T^0\) is the constant multivariate polynomial \(c\)—is \((0,\delta)\)-shifted.

*Proof.* The coefficient at \(T^0\) is the constant multivariate polynomial \(c\), which is weighted homogeneous of degree \(0\). Every other coefficient is zero, hence weighted homogeneous of every degree. Therefore the shifted-homogeneity condition holds with base weight \(0\). ∎

<!-- lean: Formalism.GradedWeylDivisibility.lhwinShift_gen -->
**Lemma 8.** Let \(R\) be a commutative ring, let \(a,b\in I_r\), and let \(q=(i,j)\in I_r\times J_n\). For \(p\in R[x_{i,j}]\), write \(\operatorname{const}(p)\in R[x_{i,j}][T]\) for the constant univariate polynomial in \(T\) whose \(T^0\)-coefficient is \(p\) and whose higher coefficients are \(0\). Define
\[
G_{a,b,q}(T)
=\operatorname{const}(x_q)
+\begin{cases}
T\,\operatorname{const}(x_{a,j}), & i=b,\\
0, & i\ne b.
\end{cases}
\]
Then \(G_{a,b,q}\) is \((w_{r,n}(q),a-b)\)-shifted.

*Proof.* The coefficient of \(T^0\) is \(x_q\), which is weighted homogeneous of degree \(w_{r,n}(q)=i\). If \(i\ne b\), then the coefficient of \(T^1\) is zero. If \(i=b\), then the coefficient of \(T^1\) is \(x_{a,j}\), whose weight is \(a\). Since \(i=b\), we have
\[
a=i+(a-b)=w_{r,n}(q)+(a-b).
\]
All higher coefficients are zero. Hence the shifted condition holds with base weight \(w_{r,n}(q)\) and increment \(a-b\). ∎

For the next statements, let \(\rho_{a,b}\colon R[x_q]\to R[x_q][T]\) be the \(R\)-algebra homomorphism sending each variable \(x_q\), with \(q=(i,j)\), to \(G_{a,b,q}\). Thus
\[
\rho_{a,b}(x_{i,j})
=\operatorname{const}(x_{i,j})
+\begin{cases}
T\,\operatorname{const}(x_{a,j}), & i=b,\\
0, & i\ne b.
\end{cases}
\]
For \(k\in\mathbb N\), write \(D_{a,b,k}(f)\) for the coefficient of \(T^k\) in \(\rho_{a,b}(f)\).

<!-- lean: Formalism.GradedWeylDivisibility.lhwinShift_rowGen_monomial -->
**Lemma 9.** Let \(R\) be a commutative ring, let \(a,b\in I_r\), let \(d\) be a finitely supported exponent function on \(I_r\times J_n\), and let \(c\in R\). Then
\[
\rho_{a,b}(c x^d)
\]
is \((\operatorname{wt}_{w_{r,n}}(d),a-b)\)-shifted, where \(\operatorname{wt}_{w_{r,n}}(d)=\sum_q d(q)w_{r,n}(q)\).

*Proof.* Since \(\rho_{a,b}\) is an \(R\)-algebra homomorphism and \(d\) is finitely supported,
\[
\rho_{a,b}(c x^d)
=c\prod_q \rho_{a,b}(x_q)^{d(q)}
=c\prod_q G_{a,b,q}^{d(q)}.
\]
By Lemma 7, the scalar \(c\) is \((0,a-b)\)-shifted. By Lemma 8, each \(G_{a,b,q}\) is \((w_{r,n}(q),a-b)\)-shifted, so by Lemma 5 its \(d(q)\)-th power is \((d(q)w_{r,n}(q),a-b)\)-shifted. Lemma 6 then gives that the finite product is
\[
\Bigl(\sum_q d(q)w_{r,n}(q),a-b\Bigr)
=(\operatorname{wt}_{w_{r,n}}(d),a-b)
\]
shifted. Multiplying by the scalar uses Lemma 3 once more. ∎

<!-- lean: Formalism.GradedWeylDivisibility.lhwin_rowDiv_shift -->
**Lemma 10.** Let \(R\) be a commutative ring, let \(H\in\mathbb Z\), let \(a,b\in I_r\), let \(k\in\mathbb N\), and let \(f\) be a multivariate polynomial over \(R\). If \(f\) is weighted homogeneous with respect to \(w_{r,n}\) of degree \(H\), then \(D_{a,b,k}(f)\) is weighted homogeneous with respect to \(w_{r,n}\) of degree
\[
H+k(a-b).
\]

*Proof.* Write \(f=\sum_d c_d x^d\) as a finite sum over exponent functions \(d\). By Lemma 9, each \(\rho_{a,b}(c_d x^d)\) is \((\operatorname{wt}_{w_{r,n}}(d),a-b)\)-shifted. Hence its coefficient of \(T^k\), which is the corresponding summand of \(D_{a,b,k}(f)\), is weighted homogeneous of degree
\[
\operatorname{wt}_{w_{r,n}}(d)+k(a-b).
\]
Because \(f\) is weighted homogeneous of degree \(H\), every \(d\) occurring in its support satisfies \(\operatorname{wt}_{w_{r,n}}(d)=H\). Thus each summand has degree \(H+k(a-b)\). Coefficient extraction commutes with finite sums, so \(D_{a,b,k}(f)\) is weighted homogeneous of degree \(H+k(a-b)\). ∎

Next define the row-weight function \(u\) by declaring that for \(q=(i,j)\), \(u(q)\in\mathbb N^{I_r}\) is the function which is \(1\) at \(i\) and \(0\) elsewhere. For an exponent function \(d\), let
\[
\nu_d(a)=\sum_{j\in J_n} d(a,j)
\]
be the row-weight of \(d\) in row \(a\). Equivalently, \(\nu_d=\operatorname{wt}_u(d)\).

<!-- lean: Formalism.GradedWeylDivisibility.lhwin_weight_ht -->
**Lemma 11.** For every finitely supported exponent function \(d\),
\[
\operatorname{wt}_{w_{r,n}}(d)
=\sum_{a\in I_r} a\,\nu_d(a),
\]
where \(a\) on the right is identified with its integer value.

*Proof.* Both sides are additive in \(d\). It therefore suffices to check the case where \(d\) is concentrated at a single variable \(q=(i,j)\) with multiplicity \(1\). Then the left side is \(w_{r,n}(q)=i\). On the right, \(\nu_d(i)=1\) and \(\nu_d(a)=0\) for \(a\ne i\), so the sum is also \(i\). By linearity, the identity holds for all finitely supported \(d\). ∎

<!-- lean: Formalism.GradedWeylDivisibility.lhwin_weight_nonneg -->
**Lemma 12.** For every finitely supported exponent function \(d\),
\[
0\le \operatorname{wt}_{w_{r,n}}(d).
\]

*Proof.* By Lemma 11, the weight is a finite sum of terms \(a\,\nu_d(a)\). Each \(a\in I_r\) is nonnegative and each \(\nu_d(a)\in\mathbb N\) is nonnegative, so every term is nonnegative. Hence the sum is nonnegative. ∎

<!-- lean: Formalism.GradedWeylDivisibility.lhwin_nonneg -->
**Lemma 13.** Let \(g\) be a nonzero multivariate polynomial over a commutative ring \(R\), and suppose \(g\) is weighted homogeneous with respect to \(w_{r,n}\) of degree \(z\in\mathbb Z\). Then \(0\le z\).

*Proof.* Since \(g\ne0\), its support is nonempty; choose an exponent function \(d\) in the support. Because \(g\) is weighted homogeneous of degree \(z\), the weight of the monomial \(x^d\) is \(z\), so \(z=\operatorname{wt}_{w_{r,n}}(d)\). Lemma 12 gives \(\operatorname{wt}_{w_{r,n}}(d)\ge0\), hence \(z\ge0\). ∎

A submodule \(M\) over a commutative ring \(R\) is row-division-closed if \(D_{a,b,k}(f)\in M\) for every \(a,b\in I_r\), every \(k\in\mathbb N\), and every \(f\in M\). For a row-weight vector \(\nu\in\mathbb N^{I_r}\), the row-weight component \(f_\nu\) of a polynomial \(f=\sum_d c_d x^d\) is the sum of all \(c_d x^d\) with \(\nu_d=\nu\). The graded row-division-closed property asserts that for every \(r,n\), every row-division-closed \(\mathbb Q\)-submodule \(M\) of \(\mathbb Q[x_{i,j}]\), every \(f\in M\), and every row-weight vector \(\nu\), the component \(f_\nu\) again belongs to \(M\).

<!-- lean: Formalism.GradedWeylDivisibility.lhwin_exists_killed -->
**Theorem 14.** Assume the graded row-division-closed property. Let \(r,n\in\mathbb N\), and let \(M\) be a nonzero row-division-closed \(\mathbb Q\)-submodule of \(\mathbb Q[x_{i,j}]\). Then there exists \(v\in M\) with \(v\ne0\) such that
\[
D_{a,b,k}(v)=0
\]
for every \(a,b\in I_r\) with \(a<b\) and every \(k\in\mathbb N\) with \(k\ge1\).

*Proof.* Since \(M\) is nonzero, choose a nonzero \(f\in M\). Choose an exponent function \(d\) in the support of \(f\), and let \(\nu=\nu_d\) be its row-weight vector. By the graded row-division-closed property applied to \(f\) and \(\nu\), the row-weight component \(f_\nu\) lies in \(M\). Its coefficient at \(x^d\) is the same nonzero coefficient as in \(f\), so \(f_\nu\ne0\).

Every monomial occurring in \(f_\nu\) has row-weight \(\nu\). By Lemma 11, every such monomial has \(w_{r,n}\)-weight
\[
N=\sum_{a\in I_r} a\,\nu(a),
\]
which is a natural number. Hence \(f_\nu\) is weighted homogeneous with respect to \(w_{r,n}\) of degree \(N\). Therefore the set of natural numbers \(N\) for which \(M\) contains a nonzero \(w_{r,n}\)-homogeneous element of degree \(N\) is nonempty. By well-ordering, choose the least such \(N\), and choose a nonzero \(v\in M\) that is \(w_{r,n}\)-homogeneous of degree \(N\).

Suppose for contradiction that for some \(a,b\in I_r\) with \(a<b\) and some \(k\in\mathbb N\) with \(k\ge1\), we have \(D_{a,b,k}(v)\ne0\). Since \(M\) is row-division-closed, \(D_{a,b,k}(v)\in M\). By Lemma 10, this nonzero element is weighted homogeneous with respect to \(w_{r,n}\) of degree
\[
N+k(a-b).
\]
Because \(a<b\), we have \(a-b<0\), and because \(k\ge1\), the increment \(k(a-b)\) is strictly negative. Thus \(N+k(a-b)<N\). By Lemma 13, the degree \(N+k(a-b)\) is nonnegative. Hence it is a natural number strictly smaller than \(N\), and \(D_{a,b,k}(v)\) is a nonzero \(w_{r,n}\)-homogeneous element of \(M\) of that smaller degree. This contradicts the minimality of \(N\).

Therefore \(D_{a,b,k}(v)=0\) for every \(a<b\) and every \(k\ge1\), as required. ∎
