---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/NPUnit.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Throughout, \(K\) is a normed field with norm \(\lVert\cdot\rVert\), all sequences are indexed by nonnegative integers, and \(r\) denotes a positive real number. For a sequence \(s=(s_k)\), define its weighted supremum
\[
G(s,r)=\sup_{k\ge 0}\lVert s_k\rVert r^k
\]
and its weighted degree
\[
D(s,r)=\sup\left\{k\in\mathbb N:\lVert s_k\rVert r^k=G(s,r)\right\},
\]
where the supremum is taken in \(\mathbb N\). We say that \(s\) is convergent at radius \(r\) if \(\lVert s_k\rVert r^k\to 0\). For sequences \(p=(p_k)\) and \(q=(q_k)\), their convolution is the sequence \(p*q\) with
\[
(p*q)_n=\sum_{i=0}^n p_i q_{n-i}.
\]
For \(x\in K\), the evaluation series is
\[
E(s,x)=\sum_{k=0}^\infty s_k x^k
\]
whenever it converges.

The main point of the module is the unit case \(D(s,r)=0\). In that case the first term dominates all later weighted terms, and this dominance gives strong tail estimates, constancy of the norm of the evaluation series on the closed ball of radius \(r\), and a convergent convolution inverse.

<!-- lean: Formalism.FN.unit_eps -->
**Theorem 1 (Unit term attains the supremum and has a strict tail bound).** Let \(K\) be a normed field, let \(a=(a_k)\) be a sequence in \(K\), and let \(r>0\). Assume that \(a\) is convergent at radius \(r\), that \(a\) is not the zero sequence, and that \(D(a,r)=0\). Then
\[
\lVert a_0\rVert=G(a,r),\qquad G(a,r)>0,
\]
and there exists a real number \(\varepsilon\) with \(0\le \varepsilon<1\) such that for every \(k\ge 1\),
\[
\lVert a_k\rVert r^k\le \varepsilon\,G(a,r).
\]

**Proof.** Put \(M_a=G(a,r)\). The degree-zero condition, together with the standard property of the weighted degree, gives \(\lVert a_0\rVert=M_a\) and \(M_a>0\); here the nonzero hypothesis on \(a\) is used to make the supremum positive. Since \(D(a,r)=0\), no index \(k\ge 1\) can attain the supremum \(M_a\); otherwise such a \(k\) would satisfy \(k\le D(a,r)=0\). Thus for every \(k\ge 1\),
\[
\lVert a_k\rVert r^k<M_a.
\]
Because \(a\) is convergent at radius \(r\), the weighted terms \(\lVert a_k\rVert r^k\) tend to \(0\). Since \(M_a>0\), they are eventually smaller than \(M_a/2\). Hence all but finitely many ratios
\[
\frac{\lVert a_k\rVert r^k}{M_a}\qquad(k\ge 1)
\]
are less than \(1/2\), while the finitely many remaining ratios are all less than \(1\). Taking \(\varepsilon\) to be the maximum of \(1/2\) and these finitely many ratios gives \(0\le\varepsilon<1\) and
\[
\lVert a_k\rVert r^k\le \varepsilon M_a=\varepsilon G(a,r)
\]
for every \(k\ge 1\). \(\square\)

<!-- lean: Formalism.FN.unit_norm -->
**Theorem 2 (Constant norm on the closed ball).** Let \(K\) be a nontrivially normed field, complete with respect to its norm, and ultrametric, meaning that \(\lVert x+y\rVert\le \max(\lVert x\rVert,\lVert y\rVert)\) for all \(x,y\in K\). Let \(b=(b_k)\) be a sequence in \(K\), let \(\rho>0\), and assume that \(b\) is convergent at radius \(\rho\), that \(b\) is not the zero sequence, and that \(D(b,\rho)=0\). Then for every \(x\in K\) with \(\lVert x\rVert\le \rho\),
\[
\lVert E(b,x)\rVert=G(b,\rho).
\]

**Proof.** Put \(M_b=G(b,\rho)\). By Theorem 1 applied to \(b\) and \(\rho\), we have \(\lVert b_0\rVert=M_b\), \(M_b>0\), and there is \(\varepsilon_b\) with \(0\le \varepsilon_b<1\) such that
\[
\lVert b_k\rVert \rho^k\le \varepsilon_b M_b
\]
for every \(k\ge 1\). For \(x\) with \(\lVert x\rVert\le \rho\), we have
\[
\lVert b_k x^k\rVert\le \lVert b_k\rVert \rho^k
\]
for all \(k\). Hence \(\lVert b_k x^k\rVert\to 0\). In a complete ultrametric additive group, a series whose terms tend to zero is summable; thus \(\sum_{k\ge0} b_k x^k\) converges. The same ultrametric property gives, for the tail
\[
T=\sum_{k=1}^\infty b_k x^k,
\]
the estimate
\[
\lVert T\rVert\le \sup_{k\ge 1}\lVert b_k x^k\rVert\le \sup_{k\ge 1}\lVert b_k\rVert \rho^k\le \varepsilon_b M_b.
\]
Since \(\varepsilon_b<1\) and \(M_b>0\), we have \(\lVert T\rVert<M_b\). In an ultrametric field, if \(\lVert y\rVert<\lVert z\rVert\), then \(\lVert z+y\rVert=\lVert z\rVert\). Applying this with \(z=b_0\) and \(y=T\), and using \(\lVert b_0\rVert=M_b\), we obtain
\[
\lVert E(b,x)\rVert=\lVert b_0+T\rVert=M_b=G(b,\rho).
\]
The completeness hypothesis is used to pass from termwise decay to summability, and the ultrametric hypothesis is used for the tail estimate and the equality of the norm of a sum when one term strictly dominates. \(\square\)

<!-- lean: Formalism.FN.unit_inv -->
**Theorem 3 (Convolution inverse on the same radius).** Let \(K\) be a nontrivially normed field and ultrametric. Let \(c=(c_k)\) be a sequence in \(K\), let \(\tau>0\), and assume that \(c\) is convergent at radius \(\tau\), that \(c\) is not the zero sequence, and that \(D(c,\tau)=0\). Then there exists a sequence \(u=(u_k)\) in \(K\) such that \(u\) is convergent at radius \(\tau\) and
\[
(c*u)_n=
\begin{cases}
1,& n=0,\\
0,& n\ge 1.
\end{cases}
\]

**Proof.** Put \(M_c=G(c,\tau)\). By Theorem 1 applied to \(c\) and \(\tau\), we have \(\lVert c_0\rVert=M_c\), \(M_c>0\), and there is \(\varepsilon_c\) with \(0\le \varepsilon_c<1\) such that
\[
\lVert c_k\rVert \tau^k\le \varepsilon_c M_c
\]
for every \(k\ge 1\). In particular \(c_0\ne 0\). Hence the formal power series
\[
P(z)=\sum_{k\ge0} c_k z^k
\]
has a formal inverse
\[
Q(z)=\sum_{k\ge0} u_k z^k.
\]
Equivalently, the coefficients \(u_k\) satisfy
\[
\sum_{i=0}^n c_i u_{n-i}=
\begin{cases}
1,& n=0,\\
0,& n\ge 1.
\end{cases}
\]
This is precisely the convolution identity \(c*u=(1,0,0,\dots)\).

It remains to prove that \(u\) is convergent at radius \(\tau\). Define
\[
R_n=M_c\,\lVert u_n\rVert \tau^n.
\]
For \(n=0\), the identity \(c_0u_0=1\) gives \(R_0=1\). For \(n\ge 1\), the convolution identity gives
\[
c_0u_n=-\sum_{i=0}^{n-1} c_{i+1}u_{n-i-1}.
\]
Taking norms and using the ultrametric inequality, we obtain
\[
R_n
\le \max_{0\le i<n}
\left(\lVert c_{i+1}\rVert \tau^{i+1}\right)
\left(\lVert u_{n-i-1}\rVert \tau^{n-i-1}\right).
\]
Thus if a nonnegative number \(L\) bounds all the displayed products for \(0\le i<n\), then \(R_n\le L\).

Now fix any \(\delta\in[0,1]\) and any integer \(k_0\ge 1\) such that
\[
\lVert c_k\rVert \tau^k\le \delta M_c
\]
for all \(k\ge k_0\). We claim that for every \(n\),
\[
R_n\le \max\left(\delta,\ \varepsilon_c^{\lfloor n/k_0\rfloor}\right).
\]
This is proved by strong induction on \(n\). For \(n=0\), both sides are at least \(1\) on the right and \(R_0=1\) on the left. For \(n\ge1\), use the recursive inequality with the bound
\[
L=\max\left(\delta,\ \varepsilon_c^{\lfloor n/k_0\rfloor}\right).
\]
For each \(i<n\), if \(i+1\ge k_0\), then
\[
\left(\lVert c_{i+1}\rVert \tau^{i+1}\right)
\left(\lVert u_{n-i-1}\rVert \tau^{n-i-1}\right)
\le \delta R_{n-i-1}
\le \delta\le L,
\]
where the induction hypothesis gives \(R_{n-i-1}\le 1\). If \(i+1<k_0\), then
\[
\left(\lVert c_{i+1}\rVert \tau^{i+1}\right)
\left(\lVert u_{n-i-1}\rVert \tau^{n-i-1}\right)
\le \varepsilon_c R_{n-i-1}
\le \varepsilon_c\max\left(\delta,\ \varepsilon_c^{\lfloor (n-i-1)/k_0\rfloor}\right).
\]
Since \(\varepsilon_c\le1\) and
\[
\left\lfloor\frac{n}{k_0}\right\rfloor
\le
\left\lfloor\frac{n-i-1}{k_0}\right\rfloor+1,
\]
the last quantity is at most \(L\). The induction claim follows.

Finally, let \(\eta>0\). Set
\[
\delta=\min\left(1,\frac{\eta M_c}{2}\right)>0.
\]
Since \(c\) is convergent at radius \(\tau\), choose \(k_0\ge1\) so large that \(\lVert c_k\rVert \tau^k\le \delta M_c\) for all \(k\ge k_0\). Since \(\varepsilon_c<1\), choose \(m\) with
\[
\varepsilon_c^m<\frac{\eta M_c}{2}.
\]
For every \(n\ge m k_0\), we have \(\lfloor n/k_0\rfloor\ge m\), hence
\[
R_n\le \max\left(\delta,\varepsilon_c^{\lfloor n/k_0\rfloor}\right)
\le \max\left(\frac{\eta M_c}{2},\varepsilon_c^m\right)
<\eta M_c.
\]
Dividing by \(M_c>0\) gives \(\lVert u_n\rVert \tau^n<\eta\) for all sufficiently large \(n\). Therefore \(\lVert u_n\rVert \tau^n\to0\), so \(u\) is convergent at radius \(\tau\). The ultrametric hypothesis is used in the norm-of-sum estimate in the recursive inequality. \(\square\)
