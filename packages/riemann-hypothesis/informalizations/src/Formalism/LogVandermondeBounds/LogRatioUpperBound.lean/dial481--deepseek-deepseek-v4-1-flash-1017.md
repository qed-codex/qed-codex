---
module: "src/Formalism/LogVandermondeBounds/LogRatioUpperBound.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Below we define a parity sign on natural numbers, a count of sign changes between two indices, a denominator-adjusted sign product for a real sequence, and a logarithmic-ratio upper-bound proposition. The central object is the final proposition, which packages a conditional estimate for $\frac{1}{fk}\log(D_\star/d_\star)$ by $CmL$ under arithmetic, geometric, positivity, and place-data hypotheses. This proposition is stated without proof.

Throughout, $\mathbb N=\{0,1,2,\dots\}$. Natural subtraction is truncated at zero and $m/2$ denotes integer division. In the final proposition the hypotheses include $k\ge2$ and $m\ge2$, so the relevant natural subtractions are ordinary.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.plusSign -->
**Definition 1 (Parity sign).** For natural numbers $k$ and $n$, define a Boolean sign $\sigma_k(n)\in\{\text{true},\text{false}\}$ by
\[
\sigma_k(n)=\text{true}
\quad\Longleftrightarrow\quad
n<k-1\ \text{or}\ (n-(k-1))\equiv 0 \pmod 2.
\]
Thus the sign is true below $k-1$, and from $n=k-1$ onward it alternates with period two, starting true at $n=k-1$.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.nBetween -->
**Definition 2 (Count of sign changes between two indices).** For natural numbers $k,r,s$, let $\nu_k(r,s)$ be the number of integers $c$ with $r<c<s$ and $\sigma_k(c)\ne\sigma_k(r)$.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.dTau -->
**Definition 3 (Denominator-adjusted sign product).** For natural numbers $k,m$ and a real sequence $\lambda=(\lambda_n)_{n\ge0}$, define
\[
\mathcal D_{k,m}(\lambda)=
\frac{
\displaystyle\prod_{0\le r<k-1+m}\ 
\prod_{\substack{r<s<k-1+m\\ \sigma_k(s)=\sigma_k(r)}}
\bigl(\lambda_r-\lambda_s+\nu_k(r,s)\bigr)
}{
\displaystyle
\prod_{0\le i<k-1+\lfloor m/2\rfloor} i!
\;\cdot\;
\prod_{0\le i<\lfloor m/2\rfloor} i!
}.
\]
All products are finite products over the indicated natural ranges.

Several imported expressions occur in the final proposition. For a real sequence $z=(z_n)_{n\ge0}$ and a natural number $N$, write
\[
\operatorname{Vand}_N(z)=\prod_{0\le i<j<N}(z_i-z_j),
\qquad
\mathrm{vd}_N(z)=
\frac{\operatorname{Vand}_N(z)}{\prod_{i=0}^{N-1} i!}.
\]
Also set
\[
\zeta_R(M)=\sum_{n=0}^{\infty}\frac{1}{(n+1)^M}.
\]
For natural $k$ and real sequences $V=(V_t)$ and $\mathcal C=(\mathcal C_t)$, define
\[
\mathcal R_k(V,\mathcal C)(t)=
\begin{cases}
V_t, & t<k-1,\\[2mm]
-\mathcal C_{t-(k-1)}, & t\ge k-1.
\end{cases}
\]

For real numbers $x,\delta,\alpha,\beta$, natural numbers $k,m$, and real sequences $U,V,\mathcal B,W$, the predicate $\operatorname{Place}(x,\delta,\alpha,\beta,k,m,U,V,\mathcal B,W)$ holds exactly when all of the following conditions hold:
\[
\begin{aligned}
&(1)\quad 0\le V_i\le k(4\delta) &&(0\le i<k-1),\\
&(2)\quad V_i-V_{i+1}=4\delta &&(i+1<k-1),\\
&(3)\quad V_i<U_i\ \text{and}\ U_{i+1}<V_i &&(0\le i<k-1),\\
&(4)\quad -\mathcal B_0<U_{k-1},\\
&(5)\quad \bigl(U_0\le 2\alpha\ \text{and}\ -\alpha\le U_{k-1}\bigr)
\ \text{or}\ 
\bigl(k(4\delta)\le U_0-V_0,\ U_0-V_0\le (2k)(4\delta),\ U_{k-1}=V_{k-2}-\tfrac12\bigr),\\
&(6)\quad \mathcal B_j<W_j\ \text{and}\ |W_j-\mathcal B_j|\le \mathcal B_j/x &&(0\le j<m),\\
&(7)\quad W_j<\mathcal B_{j+1}\ \text{and}\ 1\le \mathcal B_{j+1}-\mathcal B_j &&(j+1<m),\\
&(8)\quad k(4\delta)\le \mathcal B_0/x,\\
&(9)\quad W_{m-1}\le 2\beta.
\end{aligned}
\]

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.LogRatioUpperBound -->
**Definition 4 (Logarithmic ratio upper-bound proposition).** The proposition asserts the following. Let $\varepsilon,C_0,C_3$ be real numbers with
\[
0<\varepsilon<\frac1{52},\qquad 0\le C_0,\qquad 1\le C_3.
\]
Then there exists a real constant $C$ such that for every real $x\ge1$, setting
\[
L=x^\varepsilon,\qquad B=e^L,\qquad a=xB,
\]
the following statement holds for all natural numbers $f,m,k$, all real numbers
\[
v_E,\Delta,g_1,g_2,D_\star,d_\star,\mu_k,\mu_r,I_\sigma,I_\pi,
\]
all real sequences $L_{\mathrm{val}}=(L_{\mathrm{val}}(M))_{M\ge0}$ and $d_\sigma=(d_\sigma(\rho))_{\rho\ge0}$, and all real-valued functions $u,v,b,w$ on $\mathbb N^2$. For a natural $\rho$, write $u_\rho(i)=u(\rho,i)$, $v_\rho(i)=v(\rho,i)$, $b_\rho(i)=b(\rho,i)$, and $w_\rho(i)=w(\rho,i)$. If the following hypotheses hold:

1. $1\le f$, $2\le m$, $m$ is even, $2\le k$, $m^2L\le k$, and $k\le x^{C_0}$.

2. $\pi\le v_E$, $\log v_E\le L$, $1\le \Delta$, $1\le g_1$, $1\le g_2$, $\log g_1\le C_0L$, and $\log g_2\le C_0L$.

3. For every natural $\rho<f$, the predicate
\[
\operatorname{Place}(x,\Delta,a,B,k,m,u_\rho,v_\rho,b_\rho,w_\rho)
\]
holds, and for all natural $i,j$ with $i<j<k$,
\[
1\le u_\rho(i)-u_\rho(j).
\]

4. $0<\mu_k$, $0<\mu_r$, $0<I_\sigma$, and $0<I_\pi$.

5. For every natural $M$ with $k+1\le M<k+m$,
\[
0<L_{\mathrm{val}}(M)
\qquad\text{and}\qquad
\bigl|\log L_{\mathrm{val}}(M)\bigr|\le f\log \zeta_R(M).
\]

6.
\[
\mu_r
=
\mu_k
\prod_{M=k+1}^{k+m-1}
\frac{\bigl(((M-1)!)(v_E/\pi)^M\bigr)^f}{\sqrt{(2v_E)^f}}\,
L_{\mathrm{val}}(M).
\]

7.
\[
\frac{I_\sigma}{I_\pi}
\le
2^{2f}(g_1g_2)^{\,f m(2k+m-1)/2}.
\]

8.
\[
D_\star
=
\mu_r I_\sigma
\prod_{\rho=0}^{f-1} d_\sigma(\rho).
\]

9. For every natural $\rho<f$, $0<d_\sigma(\rho)$ and
\[
d_\sigma(\rho)
\le
4\,\mathcal D_{k,m}\bigl(\mathcal R_k(v_\rho,b_\rho)\bigr)
\Bigl(
C_3\,(k-1+\lfloor m/2\rfloor)\,
\lfloor m/2\rfloor\,
(k-1+m)\,
\bigl(v_\rho(0)+b_\rho(m-1)\bigr)
\Bigr)^{(k-1+\lfloor m/2\rfloor)\lfloor m/2\rfloor}.
\]

10.
\[
d_\star
=
\mu_k I_\pi
\prod_{\rho=0}^{f-1}\mathrm{vd}_k(u_\rho).
\]

Then the conclusion is
\[
\frac{1}{fk}\log\!\left(\frac{D_\star}{d_\star}\right)
\le
C\,m\,L.
\]
