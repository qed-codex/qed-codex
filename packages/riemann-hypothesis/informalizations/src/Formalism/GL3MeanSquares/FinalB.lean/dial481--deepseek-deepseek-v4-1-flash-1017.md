---
module: "src/Formalism/GL3MeanSquares/FinalB.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The three main results are package theorems: each asserts the simultaneous validity of a list of independently established identities or estimates. The first collects model-cocycle identities, the second collects lattice and zeta-arithmetic estimates, and the third collects cumulant and partition-function estimates. The central idea is that these facts are already proved separately in the surrounding development, and the present results assemble them into three conjunction theorems.

<!-- lean: Formalism.HermitianLattices.Final.model_cocycle_identities -->
**Theorem 1 (Model-cocycle identities).** For a map \(\varphi:\mathcal M\to\mathcal Q\) between additive groups, define its coboundary pairing \(B_\varphi:\mathcal M\times\mathcal M\to\mathcal Q\) by
\[
B_\varphi(a,b)=\varphi(a+b)-\varphi(a)-\varphi(b).
\]
The following thirteen assertions hold.

1. Let \(\mathcal Z,\mathcal O\) be commutative rings, with \(\mathcal O\) a star ring and a \(\mathcal Z\)-algebra, let \(\mathcal M\) be an \(\mathcal O\)-module and \(\mathcal Q\) a \(\mathcal Z\)-module, and let \(\varphi:\mathcal M\to\mathcal Q\) and \(\nu:\mathcal O\to\mathcal Z\). Assume that the algebra map sends \(\nu(\alpha)\) to \(\star\alpha\,\alpha\) for every \(\alpha\in\mathcal O\), and that \(B_\varphi\) is \(\mathcal Z\)-homogeneous in its second variable (meaning \(B_\varphi(a, z\cdot b)=z\,B_\varphi(a,b)\) for all \(z\in\mathcal Z\) and \(a,b\in\mathcal M\), with \(z\) acting via the structure map \(\mathcal Z\to\mathcal O\)). Then for every unit \(\alpha\in\mathcal O^\times\), if \(\varphi(\alpha u)=\nu(\alpha)\varphi(u)\) for every \(u\in\mathcal M\), then for all \(a,b\in\mathcal M\),
\[
B_\varphi(\alpha a,b)=B_\varphi(a,\star\alpha\,b).
\]

2. Let \(\mathcal O\) be a commutative star ring, \(\mathcal M\) an \(\mathcal O\)-module, \(\mathcal Q\) an additive group, and \(\varphi:\mathcal M\to\mathcal Q\). If \(B_\varphi\) is additive in its first variable and if for two elements \(\alpha,\alpha'\in\mathcal O\) one has
\[
B_\varphi(\alpha a,b)=B_\varphi(a,\star\alpha\,b),\qquad
B_\varphi(\alpha' a,b)=B_\varphi(a,\star\alpha'\,b)
\]
for all \(a,b\), then
\[
B_\varphi((\alpha+\alpha')a,b)=B_\varphi(a,\star(\alpha+\alpha')\,b).
\]

3. Let \(\mathcal Z\) be a commutative ring, \(\mathcal M,\mathcal Q\) be \(\mathcal Z\)-modules, \(\varphi:\mathcal M\to\mathcal Q\), and \(\alpha,\bar\alpha\in\mathcal Z\). Assume \(B_\varphi\) is additive and \(\mathcal Z\)-homogeneous in its first variable, that \(B_\varphi(\alpha x,y)=B_\varphi(x,\bar\alpha y)\) for all \(x,y\), that \(\alpha-\bar\alpha\) is a unit, that \(\varphi(-u)=\varphi(u)\), that \(\varphi(0)=0\), and that \(\mathcal Q\) has no \(2\)-torsion. Then \(B_\varphi\) vanishes identically and \(\varphi\) vanishes identically.

4. Let \(\mathcal Z,\mathcal O\) be commutative rings, with \(\mathcal O\) a star ring and a \(\mathcal Z\)-algebra, let \(\mathcal M\) be an \(\mathcal O\)-module and \(\mathcal Q\) a \(\mathcal Z\)-module, and let \(\varphi:\mathcal M\to\mathcal Q\) and \(\nu:\mathcal O\to\mathcal Z\). Assume the structure map \(\mathcal Z\to\mathcal O\) is injective, that the algebra map sends \(\nu(\alpha)\) to \(\star\alpha\,\alpha\), that \(B_\varphi\) is additive in its first variable, that \(B_\varphi(\alpha a,b)=B_\varphi(a,\star\alpha\,b)\) for all \(\alpha\in\mathcal O\), and that \(\varphi(\alpha u)=\nu(\alpha)\varphi(u)\) for all \(\alpha,u\). If finite families \(f(e,i)\in\mathcal O\) satisfy
\[
\sum_i \star f(e,i)\,f(e',i)=0
\]
for all \(e,e'\), then for every family \(t_e\in\mathcal M\),
\[
\sum_i \varphi\!\left(\sum_e f(e,i)t_e\right)=0.
\]

5. Let \(\mathcal M,\mathcal N,\mathcal Q\) be additive groups and \(\Phi:\mathcal M\times\mathcal N\to\mathcal Q\). If \(B_\Phi\) is additive in its first variable and \(\Phi(-x,y)=\Phi(x,y)\) for all \(x\in\mathcal M\), \(y\in\mathcal N\), then for all \(x,y\),
\[
B_\Phi((x,0),(0,y))+B_\Phi((x,0),(0,y))=0.
\]

6. Let \(R\) be a commutative domain of characteristic zero, let \(\Sigma\) be a set of variables, and let \(N\ge1\). If \(f,g\) are multivariate formal power series over \(R\) with constant coefficient \(1\) and \(f^N=g^N\), then \(f=g\).

7. Let \(K\) be a field of characteristic zero, \(R\subset K\) a subring, and \(U,f\) formal power series over \(K\). Suppose every coefficient of \(U\) lies in \(R\), the constant coefficient of \(U\) is \(1\), and
\[
f'U=U'.
\]
Then for every \(n\ge1\), the coefficient of \(X^n\) in \(f\), multiplied by \(n!\), lies in \(R\).

8. On the group \((\mathbb Z/2\mathbb Z)^2\), for every \(x=(x_1,x_2)\),
\[
\bigl(1\text{ if }x=0,\ -1\text{ otherwise}\bigr)(-1)^{x_1+x_2}=(-1)^{x_1x_2},
\]
where the exponents are read through the representatives \(0,1\).

9. Let \(p\) be an odd prime and let \(\varepsilon\) be an element of the Witt vectors over the algebraic closure of \(\mathbb F_p\). If \(\varepsilon^{p^2-1}=-1\), then the square of the Frobenius endomorphism sends \(\varepsilon\) to \(-\varepsilon\).

10. Let \(E\) be a field with a star operation, let \(\Psi\) be a finite set of ring homomorphisms \(E\to\mathbb C\), let \(A\) be an abelian group, let \(\iota\) be a homomorphism from the unitary group of \(E\) into \(A\), let \(H\subset A\) be a subgroup, and let \(\chi:A\to S^1\) be a character. Assume \(\chi\) is trivial on \(H\) and that for every unitary \(z\in E\),
\[
\chi(\iota(z))=\prod_{\tau\in\Psi}\tau(z)^{-1}.
\]
If \(t\in A\), \(h\in\mathbb N\), \(z\in E\) is unitary, \(k\in H\), and \(t^h=\iota(z)k\), then
\[
\chi(t)^h=\prod_{\tau\in\Psi}\tau(z)^{-1}.
\]

11. With the same character setup, assume additionally that every ring homomorphism \(\tau:E\to\mathbb C\) is compatible with the star operation and complex conjugation:
\[
\tau(\star x)=\overline{\tau(x)}\qquad(x\in E).
\]
If \(h>0\) and \(t^h=\iota(z)k\) with \(z\) unitary and \(k\in H\), then for every field homomorphism \(s:\mathbb C\to\mathbb C\),
\[
\lVert s(\chi(t))\rVert=1.
\]

12. Let \(E\) be a field of characteristic zero with a star operation, let \(V\) be an additive group, and let \(h:V\times V\to E\) be additive in its first variable and Hermitian in the sense that \(h(x,y)=\star h(y,x)\). Let \(s\in E\) satisfy \(\star s=-s\). If \(x,y\in V\), \(a,b\in E\) satisfy \(\star a=a\), \(\star b=b\), and
\[
h(x,y)=\frac{a+bs}{2},
\]
then
\[
\frac b2-\frac{h(x+y,x+y)-h(x,x)-h(y,y)}2=\frac{b-a}{2}.
\]

13. For every natural number \(d\equiv7\pmod 8\), there exists \(\delta\in\mathbb Q_2\) with \(\delta^2=-d\). For every such \(\delta\),
\[
\left\lVert\frac{1-\delta}{2\delta}\right\rVert\le1,\qquad
\left\lVert\frac{-(1+\delta)}{2\delta}\right\rVert\le1,
\]
and for all \(a,b\in\mathbb Q_2\),
\[
\frac{1-\delta}{2\delta}\cdot\frac{a+b\delta}{2}
+\frac{-(1+\delta)}{2\delta}\cdot\frac{a-b\delta}{2}
=\frac{b-a}{2}.
\]

The proof of the theorem is the conjunction of these thirteen component results.

<!-- lean: Formalism.HermitianLattices.Final.lattice_and_zeta_arithmetic_estimates -->
**Theorem 2 (Lattice and zeta-arithmetic estimates).** The following thirteen assertions hold.

1. Let \(F\) be a number field and let \(x\) be a nonzero element of its ring of integers. Then
\[
[F:\mathbb Q]\le \sum_{\sigma:F\to\mathbb C}\lVert\sigma(x)\rVert^2.
\]

2. Let \(I\) be a finite index set, let \(p_i,q_i\ge0\) be real, let \(z_i\in\mathbb C\), and let \(B\in\mathbb R\). If \(|z_i|^2\le p_iq_i\) for all \(i\), \(\sum_i p_i\le B\), and \(\sum_i q_i\le B\), then
\[
\sum_i |z_i|^2\le B^2.
\]

3. For every positive semidefinite complex matrix \(G\),
\[
\operatorname{Re}\det(G)\le \prod_c \operatorname{Re}(G_{cc}).
\]

4. Let \(G\) be a finite module over a ring \(R\). For every \(r\ge0\), the number of submodules of \(G\) that can be generated by at most \(r\) elements is at most \(|G|^r\).

5. Let \(E\) be a finite-dimensional complex normed space with a Borel probability measure \(\mu\). Assume \(\mu\) is invariant under every rotation \(w\mapsto e^{i\theta}w\). If \(F:E\to\mathbb C\) is complex differentiable and \(\lVert F\rVert^2\) is integrable, then
\[
\lVert F(0)\rVert^2\le \int_E \lVert F(w)\rVert^2\,d\mu(w).
\]

6. Let \(I\) be a finite index set, let \(w_i>0\) be real weights, let \(\Omega>0\), and let \(q_i,c_i\in\mathbb C\). Then
\[
\left|\sum_i q_iw_ic_i\right|^2
\le
\left(\sum_i |q_i|^2w_i\right)\Omega^{-1}
\left(\sum_i |c_i|^2w_i\Omega\right).
\]

7. Let \(I\) be a finite index set and \(c_i\in\mathbb C\). If \(\sum_i|c_i|^2\le1\), then
\[
\sum_i |c_i|\le \sqrt{|I|}.
\]

8. Let \(U\) be an \(n\times n\) unitary complex matrix. For every choice of \(r\) rows and \(r\) columns, the determinant of the resulting \(r\times r\) minor has modulus at most \(1\).

9. Let \(V\) be a complex inner-product space, let \(x,\varphi\in V\), and let \(z\in\mathbb Z\setminus\{0\}\). If \(\langle x,\varphi\rangle=z\), then
\[
\frac1{\lVert x\rVert}\le\lVert\varphi\rVert.
\]

10. Let \(\lambda:\{0,\ldots,n\}\to\mathbb Z\) and \(\nu:\{0,\ldots,n-1\}\to\mathbb Z\) be integer tuples in interlacing position, meaning that \(\lambda\) is antitone (\(\lambda_i\ge\lambda_j\) for \(i\le j\)) and \(\lambda_{i+1}\le\nu_i\le\lambda_i\) for every \(0\le i<n\). Define:
    - the weight numerator \(W_{\mathrm{num}}(\lambda)=\lambda_0-\lambda_n+n+1\);
    - the step lengths \(\ell_i(\lambda)=\lambda_i-\lambda_{i+1}\) for \(0\le i<n\);
    - the boundary sum \(b_0(\lambda,\nu)=\sum_{i=0}^{n-1}(\nu_i-\lambda_{i+1})\);
    - the degree difference \(d(\lambda,\nu)=\sum_{i=0}^n\lambda_i-\sum_{i=0}^{n-1}\nu_i\);
    - the Weyl dimension \(D_{\mathrm{Weyl}}(\lambda)=\prod_{0\le i<j\le n}\frac{\lambda_i-\lambda_j+j-i}{j-i}\);
    - the mean-square twist bound
      \[
      T_{\mathrm{twist}}(\lambda,\nu,\log T)=-d(\lambda,\nu)\log T+2n\log(W_{\mathrm{num}}(\lambda))\sum_{i=0}^{n-1}\min(\ell_i(\lambda),b_0(\lambda,\nu))+\log D_{\mathrm{Weyl}}(\lambda).
      \]
    Assume \(T\ge1\), \(c\ne0\),
\[
|c|\le W_{\mathrm{num}}(\lambda)^{\,n\sum_{i=0}^{n-1} \bigl(\min(\ell_i(\lambda),b_0(\lambda,\nu))\bigr).\mathrm{toNat}},
\]
where \(z.\mathrm{toNat}=\max(z,0)\) denotes truncation to \(\mathbb N\), and
\[
\rho>0,\qquad \rho^2\le T^{-d(\lambda,\nu)}D_{\mathrm{Weyl}}(\lambda).
\]
Then
\[
\log((c\rho)^2)\le T_{\mathrm{twist}}(\lambda,\nu,\log T).
\]

11. Let \(\kappa\in\mathbb N\), let \(\lambda:\{0,\ldots,\kappa\}\to\mathbb Z\) be antitone, and let \(m,d,c_0\in\mathbb R\). Write \(\lambda_{\mathrm{last}}=\lambda_\kappa\), define the plus-shift \(\lambda^+:\{0,\ldots,\kappa\}\to\mathbb Z\) by \(\lambda^+_i=\lambda_i-\lambda_\kappa\), its weight by \(\operatorname{wt}(\lambda^+)=w(\lambda^+)=\sum_{i=0}^\kappa\lambda^+_i\), and the mean-square weight bound by
\[
W_{\mathrm{std}}(\lambda)=\operatorname{wt}(\lambda^+)\log(\kappa+1)+(\kappa+1)^2\log\bigl((\lambda^+)_0+\kappa+1\bigr).
\]
If \(c_0>0\), \(d>0\),
\[
\left((\kappa+1)^{(\operatorname{wt}(\lambda^+)).\mathrm{toNat}}\right)^{-1}\le d,
\]
\[
c_0\le ((\lambda^+)_0+\kappa+1)^{(\kappa+1)^2},
\]
and
\[
m\le-\log d+\log c_0,
\]
then
\[
m\le W_{\mathrm{std}}(\lambda).
\]

12. For every \(C_0\ge1\) there exists \(C\in\mathbb R\) such that for every \(\kappa\), every antitone \(\lambda:\{0,\ldots,\kappa\}\to\mathbb Z\), and all real \(v,\log T,\log N,\mu_{\mathrm{std}},\mu\) with \(v\ge1\), \(\log T\ge0\),
\[
\log N\le \log(C_0(\kappa+1)^3v^2),
\]
\[
\mu_{\mathrm{std}}\le W_{\mathrm{std}}(\lambda),
\]
and
\[
\mu\le w(\lambda^+)\log N+\mu_{\mathrm{std}}-\lambda_{\mathrm{last}}\log T,
\]
one has
\[
\mu\le w(\lambda^+)C\log((\kappa+1)v)
+(\kappa+1)^2\log((\lambda^+)_0+\kappa+1)
+|\lambda_{\mathrm{last}}|\log T.
\]

13. Let \(\kappa\in\mathbb N\), \(\lambda:\{0,\ldots,\kappa\}\to\mathbb Z\), and \(S\in\mathbb Z\). If \(\kappa+1\le S\), \(0\le\lambda_{\mathrm{last}}\), \(\lambda_0\le3S\), and
\[
\lambda_i-\lambda_{\mathrm{last}}\le S+1
\]
for every \(i\ne0\), then
\[
w(\lambda^+)\le(\kappa+1+3)S.
\]

The proof is the conjunction of these thirteen component estimates.

<!-- lean: Formalism.HermitianLattices.Final.cumulant_and_partition_function_estimates -->
**Theorem 3 (Cumulant and partition-function estimates).** The following twelve assertions hold.

1. Let \(\psi_n:\mathbb Z/n\mathbb Z\to\mathbb C\) be the standard additive character \(\psi_n(x)=e^{2\pi i x/n}\). For every \(n>0\) and \(t\in\mathbb Z/n\mathbb Z\),
\[
\sum_{b\in\mathbb Z/n\mathbb Z}\psi_n(bt)=
\begin{cases}
n,&t=0,\\
0,&t\ne0.
\end{cases}
\]
For every prime \(p\) and \(t\in\mathbb F_p\),
\[
\sum_{c\in\mathbb F_p^\times}\psi_p(ct)=
\begin{cases}
p-1,&t=0,\\
-1,&t\ne0.
\end{cases}
\]

2. Let \(V:\mathbb N^2\to\mathbb R\) and \(\rho:\mathbb N\to\mathbb R\). Assume
\[
V(P+1,Q)=\rho(P+1+Q)V(P,Q)
\]
whenever \(3\le P+1+Q\), and
\[
V(P,Q+1)=\rho(P+Q+1)V(P,Q)
\]
whenever \(3\le P+Q+1\). Then for all \(P,Q\) with \(2\le P\),
\[
V(P,Q)=V(P+Q,0).
\]

3. Let \(N\ge0\), let \(\lambda:\{0,\ldots,N-1\}\to\mathbb R\), let \(\sigma:\{0,\ldots,N-1\}\to\{0,1\}\), let \(X\) be a Hermitian \(N\times N\) complex matrix, and let \(h_0\in\mathbb R\). Assume \(X_{ab}=0\) whenever \(\sigma(a)=\sigma(b)\), and that for \(b<a\) with \(\sigma(a)\ne\sigma(b)\),
\[
h_0\le \lambda_b-\lambda_a.
\]
Then
\[
\frac{h_0}{2}\sum_{a,b}|X_{ab}|^2
\le
\sum_{\substack{a,b\\ b<a,\ \sigma(a)\ne\sigma(b)}}
\bigl(\lambda_b-\lambda_a+(a-b)\bigr)|X_{ab}|^2.
\]

4. Let \(N\ge0\), let \(\lambda:\{0,\ldots,N-1\}\to\mathbb R\), let \(\sigma:\{0,\ldots,N-1\}\to\{0,1\}\), let \(X\) be a Hermitian \(N\times N\) complex matrix, and let \(L\in\mathbb R\). Assume \(X_{ab}=0\) whenever \(\sigma(a)=\sigma(b)\), and \(|\lambda_a-\lambda_b|\le L\) for all \(a,b\). Then
\[
\sum_{\substack{a,b\\ b<a,\ \sigma(a)\ne\sigma(b)}}
\bigl(\lambda_b-\lambda_a+(a-b)\bigr)|X_{ab}|^2
\le
(L+N)\frac12\sum_{a,b}|X_{ab}|^2.
\]

5. Let \(J\) be a finite set, let \(P_j\ge0\) with \(\sum_jP_j=1\), and let \(y_j\in\mathbb R\) satisfy \(\sum_jP_jy_j=0\) and \(|y_j|\le1\) for all \(j\). Then
\[
\log\left(\sum_jP_je^{y_j}\right)\le\sum_jP_jy_j^2.
\]

6. For every \(x>0\),
\[
x\le\sinh x\le x e^{x^2/6},
\qquad
\sinh x\le x e^x.
\]

7. For every Hermitian \(N\times N\) complex matrix \(X\), with eigenvalues \(\lambda_i\),
\[
\sum_i|\lambda_i|
\le
\sqrt{\operatorname{rank}(X)}
\sqrt{\sum_{a,b}|X_{ab}|^2}.
\]

8. For every \(C\ge0\) there exist \(A_1>0\) and \(A_2\ge1\) such that for all \(C_1\ge A_1\), \(C_2\ge A_2\), all \(p,q\ge1\), all \(\varepsilon_0\) with \(0<\varepsilon_0<1/2\), and all \(Q_0\) satisfying
\[
C_1(2pq)\log(2pq)\le Q_0,
\]
if
\[
\varepsilon=\frac{\varepsilon_0}{C_2pq},
\]
then
\[
\frac{Q_0}{2}\le(1-C\varepsilon)Q_0-2(p+q)\varepsilon,
\qquad
2pq\le\frac{Q_0}{2}.
\]

9. Let \(n\ge1\), \(t_0>0\), \(\alpha\ge n\), and \(Q_0/2\le\alpha\). Then the function \(t\mapsto t^{n-1}e^{-\alpha t/t_0}\) is integrable on \((t_0,\infty)\), and
\[
\int_{t_0}^{\infty} t^{n-1}e^{-\alpha t/t_0}\,dt
\le
t_0^n e^{-Q_0/2}.
\]

10. For every \(C'\ge0\) there exists \(A\ge1\) such that for every \(C''\ge A\), all \(p,q\ge1\), and every \(\varepsilon_0\) with
\[
e^{-(p+q)}\le\varepsilon_0<\frac12,
\]
one has
\[
C'\frac{\varepsilon_0}{C''pq}<1
\]
and
\[
\left(1-C'\frac{\varepsilon_0}{C''pq}\right)^{-pq}+e^{-2pq}
\le
(1-\varepsilon_0)^{-1}.
\]

11. Let \(d\ge0\) and let \(A\) be a complex \(d\times d\) matrix. If \(A-\frac12 I\) is positive semidefinite, then
\[
\frac d4\le\sum_{i,j}|A_{ij}|^2.
\]

12. Let \(F\) be a finite field, let \(k,m\in\mathbb N\), with \(m\ge2\) even. Set
\[
r=k+m-1,\qquad r_S=\frac m2-1,\qquad
d_N=\frac{r^2-(k+1)^2-2r_S}{2}.
\]
For \(i=0,\ldots,r-1\), define a block label \(b_i\) by
\[
b_i=
\begin{cases}
i,&i<r_S,\\
r_S,&r_S\le i<r_S+k+1,\\
i-k,&i\ge r_S+k+1.
\end{cases}
\]
Then
\[
r=r_S+(k+1)+r_S,
\]
and the set of \(r\times r\) matrices \(A\) over \(F\) satisfying
\[
b_j\le b_i\implies A_{ij}=
\begin{cases}
1,&i=j,\\
0,&i\ne j
\end{cases}
\]
has cardinality \(|F|^{d_N}\).

The proof is the conjunction of these twelve component estimates.
