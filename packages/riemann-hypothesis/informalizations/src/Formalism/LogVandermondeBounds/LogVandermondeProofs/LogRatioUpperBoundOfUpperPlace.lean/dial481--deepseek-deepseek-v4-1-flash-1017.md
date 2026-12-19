---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/LogRatioUpperBoundOfUpperPlace.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We establish three elementary analytic estimates for the Riemann zeta series
\[
\zeta_R(M)=\sum_{n=0}^{\infty}\frac{1}{(n+1)^M}
\]
and for factorials, and then uses them to prove the main implication: the upper-place condition implies the logarithmic ratio upper-bound property. The central idea is to compare the zeta series with the Basel series, to estimate factorials by powers, and then to sum the local inequalities supplied by the upper-place condition over all places, converting the resulting logarithmic ratio into an explicit linear bound in \(m x^\varepsilon\).

For \(M\ge 2\), the series defining \(\zeta_R(M)\) is convergent.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.zetaR_le_two -->
**Theorem 1 (Uniform bound for the Riemann zeta series).** For every natural number \(M\) with \(M\ge 2\), one has
\[
\zeta_R(M)\le 2.
\]

**Proof.** For each \(n\ge 0\), since \(n+1\ge 1\) and \(M\ge 2\),
\[
\frac{1}{(n+1)^M}\le \frac{1}{(n+1)^2}.
\]
The Basel series gives
\[
\sum_{n=0}^{\infty}\frac{1}{(n+1)^2}=\frac{\pi^2}{6}.
\]
By comparison of nonnegative series,
\[
\zeta_R(M)\le \frac{\pi^2}{6}\le 2,
\]
where the last inequality is the standard estimate \(\pi^2\le 12\). \(\square\)

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.log_zetaR_le -->
**Theorem 2 (Logarithmic bound for the Riemann zeta series).** For every natural number \(M\) with \(M\ge 2\),
\[
\log \zeta_R(M)\le 2.
\]

**Proof.** Since the defining series converges for \(M\ge 2\), has nonnegative terms, and has \(n=0\) term equal to \(1\), we have \(\zeta_R(M)\ge 1>0\). For every real \(y>0\), one has \(\log y\le y\) (indeed \(\log y\le y-1<y\)). Hence
\[
\log \zeta_R(M)\le \zeta_R(M)\le 2
\]
by Theorem 1. \(\square\)

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.log_fact_le -->
**Theorem 3 (Factorial logarithm bound).** Let \(M,k\) be natural numbers. If \(M-1\le 2k\) and \(k\ge 1\), then
\[
\log\bigl((M-1)!\bigr)\le 2k\log(2k).
\]

**Proof.** Put \(N_0=M-1\). The elementary estimate \(N_0!\le N_0^{N_0}\) gives
\[
N_0!\le (2k)^{N_0}
\]
because \(N_0\le 2k\). Since \(k\ge 1\), we have \(2k\ge 1\), and since \(N_0\le 2k\), monotonicity of powers gives
\[
(2k)^{N_0}\le (2k)^{2k}.
\]
Thus
\[
(M-1)!\le (2k)^{2k}.
\]
Taking logarithms and using \(\log((2k)^{2k})=2k\log(2k)\) yields the claim. \(\square\)

We now define the auxiliary quantities appearing in the upper-place condition and in the logarithmic ratio upper-bound property. For natural numbers \(k,i\), let \(s_k(i)\) be true if \(i<k-1\) or if \(i-(k-1)\) is even. For natural numbers \(a,b\), let
\[
n_k(a,b)=\#\{c\in\mathbb N: a<c<b,\ s_k(c)\ne s_k(a)\}.
\]
For sequences \(v,b:\mathbb N\to\mathbb R\), define
\[
r_{k,v,b}(i)=
\begin{cases}
v_i,& i<k-1,\\
-b_{i-(k-1)},& i\ge k-1.
\end{cases}
\]
For a sequence \(\xi:\mathbb N\to\mathbb R\) and \(N\in\mathbb N\), set
\[
V_N(\xi)=\prod_{i=0}^{N-1}\prod_{j=i+1}^{N-1}(\xi_i-\xi_j),
\qquad
\mathcal D_N(\xi)=\frac{V_N(\xi)}{\prod_{i=0}^{N-1} i!}.
\]
For \(k,m\in\mathbb N\) and a sequence \(\lambda:\mathbb N\to\mathbb R\), set
\[
T_{k,m}(\lambda)=
\frac{
\displaystyle\prod_{a=0}^{k+m-2}
\prod_{\substack{a+1\le b<k-1+m\\ s_k(b)=s_k(a)}}
\bigl(\lambda_a-\lambda_b+n_k(a,b)\bigr)}
{\displaystyle
\left(\prod_{i<k-1+\lfloor m/2\rfloor} i!\right)
\left(\prod_{i<\lfloor m/2\rfloor} i!\right)}.
\]

The place condition \(\mathcal P(x,\Delta,a,B,k,m,u,v,b,w)\), for real \(x,\Delta,a,B\), natural \(k,m\), and sequences \(u,v,b,w:\mathbb N\to\mathbb R\), is the conjunction of the following inequalities:
1. for every \(i<k-1\), \(0\le v_i\le k(4\Delta)\);
2. for every \(i\) with \(i+1<k-1\), \(v_i-v_{i+1}=4\Delta\);
3. for every \(i<k-1\), \(v_i<u_i\) and \(u_{i+1}<v_i\);
4. \(-b_0<u_{k-1}\);
5. either
   \[
   u_0\le 2a,\qquad -a\le u_{k-1},
   \]
   or
   \[
   k(4\Delta)\le u_0-v_0,\qquad
   u_0-v_0\le (2k)(4\Delta),\qquad
   u_{k-1}=v_{k-2}-\frac12;
   \]
6. for every \(j<m\), \(b_j<w_j\) and \(|w_j-b_j|\le b_j/x\);
7. for every \(j\) with \(j+1<m\), \(w_j<b_{j+1}\) and \(1\le b_{j+1}-b_j\);
8. \(k(4\Delta)\le b_0/x\) and \(w_{m-1}\le 2B\).

The upper-place condition asserts the following. For every \(\varepsilon,x\in\mathbb R\) with \(0<\varepsilon\) and \(1\le x\), for every \(k,m\in\mathbb N\), \(\Delta,C_3\in\mathbb R\), and sequences \(u,v,b,w:\mathbb N\to\mathbb R\), if
\[
2\le m,\quad m\text{ even},\quad 2\le k,\quad m\le k,\quad 1\le \Delta,\quad 1\le C_3,
\]
if, with \(B=\exp(x^\varepsilon)\),
\[
\mathcal P\bigl(x,\Delta,xB,B,k,m,u,v,b,w\bigr),
\]
and if
\[
1\le u_i-u_j\qquad\text{for all }i<j<k,
\]
then
\[
0<\mathcal D_k(u),\qquad 0<T_{k,m}(r_{k,v,b}),
\]
and
\[
\begin{aligned}
&\log\!\left(
4T_{k,m}(r_{k,v,b})
\left(C_3(k-1+\lfloor m/2\rfloor)(\lfloor m/2\rfloor)(k-1+m)(v_0+b_{m-1})\right)^{(k-1+\lfloor m/2\rfloor)\lfloor m/2\rfloor}
\right) \\
&\qquad -\log \mathcal D_k(u)
\le km\bigl(\log C_3+5\log(2k)+5x^\varepsilon+10\bigr).
\end{aligned}
\]

The logarithmic ratio upper-bound property asserts the following. For every \(\varepsilon,C_0,C_3\in\mathbb R\) with
\[
0<\varepsilon<\frac1{52},\qquad 0\le C_0,\qquad 1\le C_3,
\]
there exists \(C\in\mathbb R\) such that for every \(x\ge 1\), writing
\[
L=x^\varepsilon,\qquad B=\exp L,\qquad a=xB,
\]
and for every \(f,m,k\in\mathbb N\), \(v_{\mathrm E},\Delta,g_1,g_2\in\mathbb R\), families \(u,v,b,w:\mathbb N\to\mathbb N\to\mathbb R\), real numbers \(D_{\mathrm s},d_{\mathrm s},m_{\mathrm k},m_{\mathrm r},I_\sigma,I_\pi\), and sequences \(L_{\mathrm{val}},d_\sigma:\mathbb N\to\mathbb R\), if
\[
1\le f,\quad 2\le m,\quad m\text{ even},\quad 2\le k,\quad m^2L\le k,\quad k\le x^{C_0},
\]
\[
\pi\le v_{\mathrm E},\quad \log v_{\mathrm E}\le L,\quad 1\le\Delta,\quad 1\le g_1,\quad 1\le g_2,
\]
\[
\log g_1\le C_0L,\qquad \log g_2\le C_0L,
\]
if for every \(\rho<f\),
\[
\mathcal P\bigl(x,\Delta,a,B,k,m,u_\rho,v_\rho,b_\rho,w_\rho\bigr)
\]
and
\[
1\le u_\rho(i)-u_\rho(j)\qquad\text{for all }i<j<k,
\]
if
\[
0<m_{\mathrm k},\qquad 0<m_{\mathrm r},\qquad 0<I_\sigma,\qquad 0<I_\pi,
\]
if for every \(M\) with \(k+1\le M<k-1+m+1\),
\[
0<L_{\mathrm{val}}(M),\qquad
|\log L_{\mathrm{val}}(M)|\le f\log\zeta_R(M),
\]
if
\[
m_{\mathrm r}
=
m_{\mathrm k}
\prod_{M=k+1}^{k+m-1}
\frac{\bigl((M-1)!(v_{\mathrm E}/\pi)^M\bigr)^f}{\sqrt{(2v_{\mathrm E})^f}}
L_{\mathrm{val}}(M),
\]
if
\[
\frac{I_\sigma}{I_\pi}\le 2^{2f}(g_1g_2)^{f m(2k+m-1)/2},
\]
if
\[
D_{\mathrm s}=m_{\mathrm r}I_\sigma\prod_{\rho=0}^{f-1}d_\sigma(\rho),
\]
if for every \(\rho<f\),
\[
0<d_\sigma(\rho),
\]
and
\[
d_\sigma(\rho)\le
4T_{k,m}(r_{k,v_\rho,b_\rho})
\left(C_3(k-1+\lfloor m/2\rfloor)(\lfloor m/2\rfloor)(k-1+m)(v_\rho(0)+b_\rho(m-1))\right)^{(k-1+\lfloor m/2\rfloor)\lfloor m/2\rfloor},
\]
and if
\[
d_{\mathrm s}=m_{\mathrm k}I_\pi\prod_{\rho=0}^{f-1}\mathcal D_k(u_\rho),
\]
then
\[
\frac{1}{fk}\log\frac{D_{\mathrm s}}{d_{\mathrm s}}\le CmL.
\]

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.log_ratio_upper_bound_of_upper_place -->
**Theorem 4 (Upper-place condition implies the logarithmic ratio upper-bound property).** If the upper-place condition holds, then the logarithmic ratio upper-bound property holds. More explicitly, for every admissible \(\varepsilon,C_0,C_3\), one may take
\[
C=30+\frac{7C_0}{\varepsilon}+3C_0+\log C_3.
\]

**Proof.** Assume the upper-place condition. Fix \(\varepsilon,C_0,C_3\) with \(0<\varepsilon<1/52\), \(0\le C_0\), and \(1\le C_3\). We prove the logarithmic ratio upper-bound property with the displayed constant \(C\).

Let \(x\ge 1\), and put \(L=x^\varepsilon\), \(B=\exp L\), \(a=xB\). Let all the data in the logarithmic ratio upper-bound property be given, satisfying its hypotheses. Since \(x\ge1\) and \(\varepsilon>0\), we have \(L\ge1\) and \(L>0\). The elementary inequality \(\log t\le t-1\) for \(t>0\), applied to \(t=L\), gives
\[
\log L\le L-1.
\]
Since \(\log L=\varepsilon\log x\), it follows that
\[
\log x\le \frac{x^\varepsilon}{\varepsilon}.
\]
Using \(k\le x^{C_0}\) and \(C_0\ge0\), we get
\[
\log k\le C_0\frac{x^\varepsilon}{\varepsilon}.
\]
Also \(\log(2k)=\log2+\log k\le 1+C_0x^\varepsilon/\varepsilon\).

From \(m^2L\le k\), \(L\ge1\), and \(m\ge2\), we obtain \(m\le k\). For each \(\rho<f\), the place condition and the gap condition allow us to apply the upper-place condition to the data \((u_\rho,v_\rho,b_\rho,w_\rho)\). This gives
\[
0<\mathcal D_k(u_\rho),\qquad 0<T_{k,m}(r_{k,v_\rho,b_\rho}),
\]
and the local inequality
\[
\begin{aligned}
&\log\!\left(
4T_{k,m}(r_{k,v_\rho,b_\rho})
\left(C_3(k-1+\lfloor m/2\rfloor)(\lfloor m/2\rfloor)(k-1+m)(v_\rho(0)+b_\rho(m-1))\right)^{(k-1+\lfloor m/2\rfloor)\lfloor m/2\rfloor}
\right) \\
&\qquad -\log \mathcal D_k(u_\rho)
\le km\bigl(\log C_3+5\log(2k)+5x^\varepsilon+10\bigr).
\end{aligned}
\]

For \(M\) in the range \(k+1\le M<k-1+m+1\), set
\[
X_M=
\frac{\bigl((M-1)!(v_{\mathrm E}/\pi)^M\bigr)^f}{\sqrt{(2v_{\mathrm E})^f}}
L_{\mathrm{val}}(M).
\]
Since \(v_{\mathrm E}\ge\pi>0\), \(M\le2k\), and \(k\ge1\), Theorem 3 gives
\[
\log\bigl((M-1)!\bigr)\le 2k\log(2k).
\]
The bound \(\log(v_{\mathrm E}/\pi)\le x^\varepsilon\) and the hypothesis on \(L_{\mathrm{val}}(M)\), together with Theorem 2, yield
\[
\log X_M\le f\bigl(2k\log(2k)+2kx^\varepsilon+2\bigr).
\]
Taking logarithms in the equality for \(m_{\mathrm r}\), using positivity of the product, and summing over at most \(m\) terms gives
\[
\log m_{\mathrm r}-\log m_{\mathrm k}
\le fkm\bigl(2\log(2k)+2x^\varepsilon+2\bigr).
\]

Taking logarithms in the inequality for \(I_\sigma/I_\pi\), and using \(\log g_1,\log g_2\le C_0x^\varepsilon\), \(\log2\le1\), and \(2k+m-1\le3k\), gives
\[
\log I_\sigma-\log I_\pi
\le fkm\bigl(2+3C_0x^\varepsilon\bigr).
\]

For each \(\rho<f\), the upper bound for \(d_\sigma(\rho)\) and the local upper-place inequality imply
\[
\log d_\sigma(\rho)-\log\mathcal D_k(u_\rho)
\le km\bigl(\log C_3+5\log(2k)+5x^\varepsilon+10\bigr).
\]
Summing over \(\rho=0,\dots,f-1\) yields
\[
\sum_{\rho=0}^{f-1}\bigl(\log d_\sigma(\rho)-\log\mathcal D_k(u_\rho)\bigr)
\le fkm\bigl(\log C_3+5\log(2k)+5x^\varepsilon+10\bigr).
\]

Using the equalities for \(D_{\mathrm s}\) and \(d_{\mathrm s}\), and the positivity of all factors, we expand
\[
\log\frac{D_{\mathrm s}}{d_{\mathrm s}}
=
(\log m_{\mathrm r}-\log m_{\mathrm k})
+(\log I_\sigma-\log I_\pi)
+\sum_{\rho=0}^{f-1}\bigl(\log d_\sigma(\rho)-\log\mathcal D_k(u_\rho)\bigr).
\]
Combining the three estimates gives
\[
\log\frac{D_{\mathrm s}}{d_{\mathrm s}}
\le fkm\bigl(7\log(2k)+7x^\varepsilon+14+3C_0x^\varepsilon+\log C_3\bigr).
\]
Now \(\log(2k)\le1+C_0x^\varepsilon/\varepsilon\), \(x^\varepsilon\ge1\), and \(\log C_3\ge0\). Hence
\[
7\log(2k)+7x^\varepsilon+14+3C_0x^\varepsilon+\log C_3
\le
\left(30+\frac{7C_0}{\varepsilon}+3C_0+\log C_3\right)x^\varepsilon.
\]
Therefore
\[
\log\frac{D_{\mathrm s}}{d_{\mathrm s}}
\le fkm\left(30+\frac{7C_0}{\varepsilon}+3C_0+\log C_3\right)L.
\]
Since \(f\ge1\) and \(k\ge2\), we have \(fk>0\), so dividing by \(fk\) gives
\[
\frac{1}{fk}\log\frac{D_{\mathrm s}}{d_{\mathrm s}}
\le
\left(30+\frac{7C_0}{\varepsilon}+3C_0+\log C_3\right)mL.
\]
This is precisely the logarithmic ratio upper-bound property with the stated constant. \(\square\)
