---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/LogRatioLowerBoundOfLogVandermondeGap.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The main theorem is the implication from the Vandermonde place condition to the log-ratio lower-bound condition. In explicit form, for every $\varepsilon\in(0,1/52)$ and every $C_0\ge0$, the constant
\[
C=30+\frac{2+2C_0}{\varepsilon}
\]
works. The central idea is to combine a place-wise Vandermonde gap estimate with the logarithmic dimension formula, a factorial telescoping identity, elementary zeta-function bounds, and elementary exponential estimates for $x^\varepsilon$.

**Notation.** All logarithms are natural logarithms. For a real sequence $s=(s_0,s_1,\ldots)$ and an integer $N\ge0$, write
\[
\operatorname{Vand}_N(s)=\prod_{0\le i<N}\prod_{i<j<N}(s_i-s_j)=\prod_{0\le i<j<N}(s_i-s_j),
\]
and
\[
\operatorname{Dim}_N(s)=\frac{\operatorname{Vand}_N(s)}{\prod_{i=0}^{N-1} i!}.
\]
For $k\ge1$ and real sequences $v,b$, define the row-parity sequence
\[
\operatorname{rowPar}_k(v,b)_i=
\begin{cases}
v_i,& i<k-1,\\
-b_{\,i-(k-1)},& i\ge k-1.
\end{cases}
\]
For an integer $M\ge1$, put
\[
\zeta_R(M)=\sum_{n=0}^{\infty}\frac{1}{(n+1)^M}.
\]

For real numbers $x,\Delta,a,B$, natural numbers $k,m$, and real sequences $u,v,b,w$, the place data condition
$\operatorname{PlaceData}(x,\Delta,a,B;k,m;u,v,b,w)$ means the following inequalities hold:
1. For $0\le i<k-1$, one has $0\le v_i\le 4k\Delta$.
2. For $i+1<k-1$, one has $v_i-v_{i+1}=4\Delta$.
3. For $0\le i<k-1$, one has $v_i<u_i$ and $u_{i+1}<v_i$.
4. One has $-b_0<u_{k-1}$.
5. Either
   \[
   u_0\le 2a,\qquad -a\le u_{k-1},
   \]
   or
   \[
   4k\Delta\le u_0-v_0,\qquad u_0-v_0\le 8k\Delta,\qquad
   u_{k-1}=v_{k-2}-\frac12.
   \]
6. For $0\le j<m$, one has $b_j<w_j$ and
   \[
   |w_j-b_j|\le \frac{b_j}{x}.
   \]
7. For $j+1<m$, one has $w_j<b_{j+1}$ and $1\le b_{j+1}-b_j$.
8. One has
   \[
   4k\Delta\le \frac{b_0}{x}.
   \]
9. One has $w_{m-1}\le 2B$.

The Vandermonde place condition is the following assertion. For every $\varepsilon>0$, every real $x\ge1$, every $k,m\in\mathbb N$, every real $\Delta$, and all real sequences $u,v,b,w$, if
\[
k\ge2,\qquad m\ge1,\qquad \Delta\ge1,
\]
and
\[
\operatorname{PlaceData}\!\left(x,\Delta,x e^{x^\varepsilon},e^{x^\varepsilon};k,m;u,v,b,w\right)
\]
holds, then
\[
\operatorname{Vand}_k(u)>0,\qquad
\operatorname{Vand}_{k-1+m}\!\left(\operatorname{rowPar}_k(v,b)\right)>0,
\]
and
\[
\begin{aligned}
&(k-1)\sum_{j=0}^{m-1}\log b_j
-2k\log\!\left(8x e^{x^\varepsilon}\right)
-2k(1+\log k)\\
&\qquad\le
\log \operatorname{Vand}_{k-1+m}\!\left(\operatorname{rowPar}_k(v,b)\right)
-\log \operatorname{Vand}_k(u).
\end{aligned}
\]

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.hasSum_inv_succ_sq -->
**Lemma 1 (Euler’s sum for reciprocal squares).** For $n\ge0$,
\[
\sum_{n=0}^{\infty}\frac{1}{(n+1)^2}=\frac{\pi^2}{6}.
\]

Indeed, this is the standard identity $\sum_{m=1}^{\infty}m^{-2}=\pi^2/6$ after the change of index $m=n+1$.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.zetaR_nonneg_le_two -->
**Lemma 2 (Bounds for Riemann zeta values).** For every integer $M\ge2$,
\[
0\le \zeta_R(M)\le 2.
\]

All summands of $\zeta_R(M)$ are nonnegative, so $\zeta_R(M)\ge0$. Since $n+1\ge1$ and $M\ge2$, we have $(n+1)^M\ge(n+1)^2$, hence
\[
\frac{1}{(n+1)^M}\le \frac{1}{(n+1)^2}.
\]
Summing and applying Lemma 1 gives $\zeta_R(M)\le \pi^2/6<2$.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.log_zetaR_le_one -->
**Lemma 3 (Logarithm of a Riemann zeta value).** For every integer $M\ge2$,
\[
\log \zeta_R(M)\le 1.
\]

The first term of $\zeta_R(M)$ is $1$ and all terms are nonnegative, so $\zeta_R(M)>0$. By Lemma 2, $\zeta_R(M)\le2$. Thus
\[
\log \zeta_R(M)\le \log 2\le 1,
\]
where the last inequality follows from $\log t\le t-1$ at $t=2$.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.sum_log_factorial -->
**Lemma 4 (Factorial logarithmic telescoping).** For natural numbers $k,r$ with $k\le r$,
\[
\sum_{M=k+1}^{r}\log\bigl((M-1)!\bigr)
+\sum_{i=0}^{k-1}\log(i!)
=
\sum_{i=0}^{r-1}\log(i!).
\]

Proceed by induction on $r\ge k$. The case $r=k$ is immediate. In the induction step from $r$ to $r+1$, the left side gains the term $\log(r!)$, while the right side also gains exactly $\log(r!)$.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.log_dimVN -->
**Lemma 5 (Logarithm of the normalized Vandermonde).** Let $s$ be a real sequence and let $N\ge0$. If $\operatorname{Vand}_N(s)>0$, then
\[
\operatorname{Dim}_N(s)>0
\]
and
\[
\log \operatorname{Dim}_N(s)
=
\log \operatorname{Vand}_N(s)
-\sum_{i=0}^{N-1}\log(i!).
\]

The denominator $\prod_{i=0}^{N-1}i!$ is positive because each factorial is positive. Hence the quotient is positive. Taking logarithms of
\[
\operatorname{Dim}_N(s)=\frac{\operatorname{Vand}_N(s)}{\prod_{i=0}^{N-1}i!}
\]
and using the product rule for logarithms gives the displayed identity.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.place_bound -->
**Lemma 6 (Place-wise bound).** Assume the Vandermonde place condition. Let $\varepsilon>0$, let $x\ge1$, let $C_0\ge0$, let $k,m\in\mathbb N$, let $\Delta\in\mathbb R$, and let $u,v,b,w:\mathbb N\to\mathbb R$. Suppose
\[
k\ge2,\qquad m\ge1,\qquad \Delta\ge1,\qquad k\le x^{C_0},
\]
and
\[
\operatorname{PlaceData}\!\left(x,\Delta,x e^{x^\varepsilon},e^{x^\varepsilon};k,m;u,v,b,w\right).
\]
Then
\[
\operatorname{Vand}_k(u)>0,
\qquad
\operatorname{Vand}_{k-1+m}\!\left(\operatorname{rowPar}_k(v,b)\right)>0,
\qquad
\forall j<m,\quad w_j>0,
\]
and, writing $L=x^\varepsilon$,
\[
\begin{aligned}
k\sum_{j=0}^{m-1}\log w_j
&\le
\log \operatorname{Vand}_{k-1+m}\!\left(\operatorname{rowPar}_k(v,b)\right)
-\log \operatorname{Vand}_k(u)\\
&\qquad
+kL\left(20+\frac{2+2C_0}{\varepsilon}\right)
+2mL.
\end{aligned}
\]

The Vandermonde place condition gives the two positivity statements and the gap inequality involving $\sum_j\log b_j$. From the place data,
\[
4k\Delta\le \frac{b_0}{x}.
\]
Since $k\ge2$ and $\Delta\ge1$, this gives $b_0\ge8x>0$. Also $b_{j+1}-b_j\ge1$ whenever $j+1<m$, so $b_j\ge b_0>0$ for $j<m$. Because $b_j<w_j$, we get $w_j>0$.

Moreover $w_{j+1}>b_{j+1}>w_j$ for $j+1<m$, so the sequence $w_j$ is increasing up to $m-1$. Together with $w_{m-1}\le2e^L$, this yields
\[
w_j\le2e^L\qquad (j<m).
\]
Hence
\[
\log w_j\le \log2+L\le1+L.
\]
Similarly, from $b_j<w_j\le2e^L$, we get
\[
\log b_j\le1+L.
\]
Thus
\[
\sum_{j=0}^{m-1}\log b_j\le m(1+L)\le2mL,
\]
since $L\ge1$ and $m\ge1$.

Also, for each $j+1<m$, the inequality $w_j<b_{j+1}$ gives
\[
\sum_{j=0}^{m-1}\bigl(\log w_j-\log b_j\bigr)
\le
\log w_{m-1}-\log b_0
\le 1+L,
\]
because $w_{m-1}\le2e^L$ and $b_0\ge1$.

Let
\[
E=\sum_{j=0}^{m-1}\bigl(\log w_j-\log b_j\bigr).
\]
Then
\[
k\sum_{j=0}^{m-1}\log w_j
=
(k-1)\sum_{j=0}^{m-1}\log b_j
+\sum_{j=0}^{m-1}\log b_j
+kE.
\]
The Vandermonde place condition bounds the first term. Also
\[
\log\!\left(8xe^L\right)\le 7+\frac{L}{\varepsilon}+L,
\]
because $\log x\le L/\varepsilon$, and
\[
\log k\le C_0\frac{L}{\varepsilon},
\]
because $k\le x^{C_0}$ and $\log x\le L/\varepsilon$. Combining these estimates with $\sum_j\log b_j\le2mL$ and $kE\le2kL$, and using $16k+4kL\le20kL$ for $L\ge1$, gives the displayed inequality.

For the final theorem, the log-ratio lower-bound condition is the following assertion. For every $\varepsilon>0$ with $\varepsilon<1/52$ and every $C_0\ge0$, there exists a real constant $C$ such that for every $x\ge1$, writing
\[
L=x^\varepsilon,\qquad B=e^L,\qquad a=xB,
\]
and for all choices of
\[
f,m,k\in\mathbb N,\quad
v_E,\Delta,g_1,g_2,D_*,d_*,\mu_k,\mu_r,I_\sigma,I_{\mathrm{pi}}\in\mathbb R,
\]
all sequences $u_\rho,v_\rho,b_\rho,w_\rho:\mathbb N\to\mathbb R$ for $\rho\in\mathbb N$, and all $\ell_{\mathrm{val}}:\mathbb N\to\mathbb R$, the following assumptions imply the displayed inequality.

First,
\[
f\ge1,\qquad m\ge1,\qquad k\ge2,\qquad k\le x^{C_0},
\]
and
\[
v_E\ge\pi,\qquad \log v_E\le L.
\]
Also
\[
\Delta\ge1,\qquad g_1\ge1,\qquad g_2\ge1.
\]
For every $0\le\rho<f$,
\[
\operatorname{PlaceData}(x,\Delta,a,B;k,m;u_\rho,v_\rho,b_\rho,w_\rho)
\]
holds. Furthermore,
\[
\mu_k>0,\qquad \mu_r>0,\qquad I_\sigma>0,\qquad I_{\mathrm{pi}}>0.
\]
For every integer $M$ with $k+1\le M\le k+m-1$,
\[
\ell_{\mathrm{val}}(M)>0,
\qquad
\left|\log \ell_{\mathrm{val}}(M)\right|
\le f\log\zeta_R(M).
\]
The product relation is
\[
\mu_r
=
\mu_k
\prod_{M=k+1}^{k+m-1}
\frac{\left((M-1)!(v_E/\pi)^M\right)^f}{\sqrt{(2v_E)^f}}\,
\ell_{\mathrm{val}}(M).
\]
The index inequality is
\[
\frac{1}{2^{2f}}\,(g_1g_2)^{\frac{f m(2k+m-1)}{2}}
\le
\frac{I_\sigma}{I_{\mathrm{pi}}}.
\]
The lower bound for $D_*$ is
\[
\left(\frac23\right)^f \mu_r I_\sigma
\prod_{\rho=0}^{f-1}
\operatorname{Dim}_{k-1+m}\!\left(\operatorname{rowPar}_k(v_\rho,b_\rho)\right)
\le
D_*,
\]
and
\[
d_*=\mu_k I_{\mathrm{pi}}
\prod_{\rho=0}^{f-1}\operatorname{Dim}_k(u_\rho).
\]
Under these assumptions, the conclusion is
\[
\begin{aligned}
&\sum_{j=0}^{m-1}\frac{1}{f}\sum_{\rho=0}^{f-1}
\log\!\left(\frac{w_\rho(j)v_E}{\pi}\right)
+m(\log g_1+\log g_2)
-C\left(L+\frac{m^2L}{k}\right)\\
&\qquad\le
\frac{1}{fk}\log\frac{D_*}{d_*}.
\end{aligned}
\]

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.logRatioLowerBound_of_logVandermondeGap -->
**Theorem 7 (Log-ratio lower bound from a Vandermonde gap).** Assume the Vandermonde place condition. Then the log-ratio lower-bound condition holds. More explicitly, for every $\varepsilon\in(0,1/52)$ and every $C_0\ge0$, the constant
\[
C=30+\frac{2+2C_0}{\varepsilon}
\]
works in the above assertion for all admissible data.

Fix $\varepsilon\in(0,1/52)$ and $C_0\ge0$, and set
\[
K=\frac{2+2C_0}{\varepsilon},\qquad C=30+K.
\]
Let $x\ge1$ and all data satisfy the hypotheses of the log-ratio lower-bound condition. Put $L=x^\varepsilon$ and
\[
T=\sum_{\rho=0}^{f-1}\sum_{j=0}^{m-1}\log w_\rho(j).
\]
Applying Lemma 6 to each $\rho<f$ gives $w_\rho(j)>0$, positivity of the relevant Vandermonde products, and
\[
\begin{aligned}
k\sum_{j=0}^{m-1}\log w_\rho(j)
&\le
\log \operatorname{Vand}_{k-1+m}\!\left(\operatorname{rowPar}_k(v_\rho,b_\rho)\right)
-\log \operatorname{Vand}_k(u_\rho)\\
&\qquad
+kL(20+K)+2mL.
\end{aligned}
\]
Summing over $\rho=0,\dots,f-1$ yields
\[
\begin{aligned}
kT
&\le
\sum_{\rho=0}^{f-1}
\left(
\log \operatorname{Vand}_{k-1+m}\!\left(\operatorname{rowPar}_k(v_\rho,b_\rho)\right)
-\log \operatorname{Vand}_k(u_\rho)
\right)\\
&\qquad
+f\bigl(kL(20+K)+2mL\bigr).
\end{aligned}
\]

The left side of the $D_*$ lower bound is positive: $\mu_r>0$, $I_\sigma>0$, and the normalized Vandermonde dimensions are positive. Hence $D_*>0$. Similarly $d_*>0$ by the formula for $d_*$. Taking logarithms in the $D_*$ lower bound and subtracting the logarithm of the formula for $d_*$ gives
\[
\begin{aligned}
\log\frac{D_*}{d_*}
&\ge
f\log\frac23
+\left(\log\mu_r-\log\mu_k\right)
+\left(\log I_\sigma-\log I_{\mathrm{pi}}\right)\\
&\qquad
+\sum_{\rho=0}^{f-1}
\left(
\log \operatorname{Dim}_{k-1+m}\!\left(\operatorname{rowPar}_k(v_\rho,b_\rho)\right)
-\log \operatorname{Dim}_k(u_\rho)
\right).
\end{aligned}
\]
Using Lemma 5 for each normalized Vandermonde and taking logarithms in the product formula for $\mu_r$, the factorial contributions cancel exactly by Lemma 4 with $r=k-1+m$ and the given $k$. Thus
\[
\begin{aligned}
\log\frac{D_*}{d_*}
&\ge
f\log\frac23
+
\sum_{M=k+1}^{k+m-1}
\left(
f M\log\frac{v_E}{\pi}
-\frac f2\log(2v_E)
+\log\ell_{\mathrm{val}}(M)
\right)\\
&\qquad
+\left(\log I_\sigma-\log I_{\mathrm{pi}}\right)
+\sum_{\rho=0}^{f-1}
\left(
\log \operatorname{Vand}_{k-1+m}\!\left(\operatorname{rowPar}_k(v_\rho,b_\rho)\right)
-\log \operatorname{Vand}_k(u_\rho)
\right).
\end{aligned}
\]
Now use the remaining estimates. For each $M$ in the product range, Lemma 3 and the bound on $\ell_{\mathrm{val}}(M)$ give
\[
\log\ell_{\mathrm{val}}(M)\ge -f\log\zeta_R(M)\ge -f.
\]
Also $\log(2v_E)\le1+L$ by $\log v_E\le L$ and $\log2\le1$. The index inequality gives
\[
\log I_\sigma-\log I_{\mathrm{pi}}
\ge
-2f\log2
+\frac{f m(2k+m-1)}{2}(\log g_1+\log g_2).
\]
The summed place bound controls the Vandermonde-difference sum. Since $L\ge1$, $m\ge1$, $g_1,g_2\ge1$, and $0\le\log(v_E/\pi)\le L$, absorbing the remaining elementary terms gives
\[
\log\frac{D_*}{d_*}
\ge
kT
+fkm\log\frac{v_E}{\pi}
+fkm(\log g_1+\log g_2)
-(30+K)(fkL+fm^2L).
\]
Finally divide by $fk>0$. Since
\[
\frac{T}{f}
+m\log\frac{v_E}{\pi}
=
\sum_{j=0}^{m-1}\frac1f\sum_{\rho=0}^{f-1}
\log\!\left(\frac{w_\rho(j)v_E}{\pi}\right),
\]
we obtain exactly
\[
\begin{aligned}
&\sum_{j=0}^{m-1}\frac{1}{f}\sum_{\rho=0}^{f-1}
\log\!\left(\frac{w_\rho(j)v_E}{\pi}\right)
+m(\log g_1+\log g_2)
-C\left(L+\frac{m^2L}{k}\right)\\
&\qquad\le
\frac{1}{fk}\log\frac{D_*}{d_*}.
\end{aligned}
\]
This proves the log-ratio lower-bound condition with the stated constant $C$.
