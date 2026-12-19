---
module: "src/Formalism/LogVandermondeBounds/LogRatioLowerBound.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This development defines a Vandermonde-type product and its factorial-normalized quotient, the Riemann zeta function on positive integers, a shifted row construction, a list of place inequalities, and finally a named proposition, the log-ratio lower-bound proposition. The central object is $\mathrm{LRLB}$: it asserts that for every small positive $\varepsilon$ and every nonnegative $C_0$ there is a constant $C$ such that all configurations satisfying the place inequalities and the mass, index, and dimension constraints obey a uniform lower bound for $\log(D_{\ast}/d_{\ast})$ in terms of a sum of logarithmic averages, the parameters $g_1,g_2$, and a penalty involving $L=X^\varepsilon$ and $m^2L/k$. The development only states this proposition; it supplies no proof of it.

Throughout, $\mathbb N=\{0,1,2,\dots\}$, and for integers $a\le b$ the interval $[a,b)$ denotes $\{a,a+1,\dots,b-1\}$.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.vandN -->
**Definition 1 (Vandermonde product).** For a real sequence $y=(y_i)_{i\in\mathbb N}$ and a natural number $N$, define
$$
\mathcal V_N(y)=\prod_{0\le i<j<N}(y_i-y_j).
$$
Equivalently, the product is over $i=0,\dots,N-1$ and $j=i+1,\dots,N-1$.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.dimVN -->
**Definition 2 (Normalized Vandermonde quotient).** For a real sequence $y=(y_i)_{i\in\mathbb N}$ and a natural number $N$, define
$$
\mathcal N_N(y)=\frac{\mathcal V_N(y)}{\prod_{i=0}^{N-1} i!}.
$$

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.zetaR -->
**Definition 3 (Riemann zeta on natural integers).** For $M\in\mathbb N$, define
$$
\zeta(M)=\sum_{n=0}^{\infty}\frac{1}{(n+1)^M}.
$$
For $M\ge2$ this is the usual Riemann zeta value; all uses in the proposition below have $M\ge3$.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.rowPar -->
**Definition 4 (Shifted row sequence).** For $k\in\mathbb N$ and real sequences $v=(v_i)_{i\in\mathbb N}$ and $b=(b_i)_{i\in\mathbb N}$, define the sequence $\mathcal R_k(v,b)$ by
$$
\mathcal R_k(v,b)_i=
\begin{cases}
v_i, & i<k-1,\\
-b_{\,i-(k-1)}, & i\ge k-1,
\end{cases}
$$
with the natural-number predecessor convention for $k-1$. In the application below $k\ge2$, so $k-1$ is the ordinary predecessor.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.PlaceData -->
**Definition 5 (Place data).** For real numbers $X,\delta,\alpha,\beta$, natural numbers $k,m$, and real sequences $u,v,b,w:\mathbb N\to\mathbb R$, the predicate
$$
\operatorname{PD}(X,\delta,\alpha,\beta,k,m,u,v,b,w)
$$
holds exactly when all of the following conditions hold. In the application below $k\ge2$ and $m\ge1$, so all displayed indices are ordinary.

1. For every $i<k-1$,
$$
0\le v_i\quad\text{and}\quad v_i\le k(4\delta).
$$
2. For every $i$ with $i+1<k-1$,
$$
v_i-v_{i+1}=4\delta.
$$
3. For every $i<k-1$,
$$
v_i<u_i\quad\text{and}\quad u_{i+1}<v_i.
$$
4. 
$$
-b_0<u_{k-1}.
$$
5. Either
$$
u_0\le 2\alpha\quad\text{and}\quad -\alpha\le u_{k-1},
$$
or
$$
k(4\delta)\le u_0-v_0,\qquad
u_0-v_0\le 2k(4\delta),\qquad
u_{k-1}=v_{k-2}-\frac12.
$$
6. For every $j<m$,
$$
b_j<w_j\quad\text{and}\quad |w_j-b_j|\le \frac{b_j}{X}.
$$
7. For every $j$ with $j+1<m$,
$$
w_j<b_{j+1}\quad\text{and}\quad 1\le b_{j+1}-b_j.
$$
8. 
$$
k(4\delta)\le \frac{b_0}{X}\quad\text{and}\quad w_{m-1}\le 2\beta.
$$

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.LogRatioLowerBound -->
**Definition 6 (Log-ratio lower-bound proposition).** Here $\log$ denotes the natural logarithm. Let $\mathrm{LRLB}$ be the following proposition.

For every real $\varepsilon>0$ with $\varepsilon<1/52$ and every real $C_0\ge0$, there exists a real number $C$ such that for every real $X\ge1$, setting
$$
L=X^\varepsilon,\qquad \beta=e^L,\qquad \alpha=X\beta,
$$
the following holds. For all natural numbers $f,m,k$, all real numbers $\tau,\delta,g_1,g_2$, all families of real sequences $(u_\rho)_{\rho\in\mathbb N}$, $(v_\rho)_{\rho\in\mathbb N}$, $(b_\rho)_{\rho\in\mathbb N}$, $(w_\rho)_{\rho\in\mathbb N}$, all real numbers $D_{\ast},d_{\ast},\mu_k,\mu_r,\sigma,\iota$, and every real sequence $\ell:\mathbb N\to\mathbb R$, if

- $f\ge1$, $m\ge1$, $k\ge2$, and $k\le X^{C_0}$;
- $\pi\le\tau$, $\log\tau\le L$, $\delta\ge1$, $g_1\ge1$, and $g_2\ge1$;
- $\operatorname{PD}(X,\delta,\alpha,\beta,k,m,u_\rho,v_\rho,b_\rho,w_\rho)$ for every $\rho<f$;
- $\mu_k>0$, $\mu_r>0$, $\sigma>0$, and $\iota>0$;
- for every $M$ with $k+1\le M<k+m$,
$$
\ell(M)>0\quad\text{and}\quad |\log \ell(M)|\le f\log \zeta(M);
$$
- 
$$
\mu_r
=
\mu_k
\prod_{M=k+1}^{k+m-1}
\frac{\bigl((M-1)!\,(\tau/\pi)^M\bigr)^f}{\sqrt{(2\tau)^f}}\,\ell(M);
$$
- 
$$
2^{-2f}(g_1g_2)^{\,f m(2k+m-1)/2}\le \frac{\sigma}{\iota};
$$
- 
$$
\left(\frac23\right)^f
\mu_r\sigma
\prod_{\rho=0}^{f-1}
\mathcal N_{k-1+m}\bigl(\mathcal R_k(v_\rho,b_\rho)\bigr)
\le D_{\ast};
$$
- 
$$
d_{\ast}
=
\mu_k\iota
\prod_{\rho=0}^{f-1}
\mathcal N_k(u_\rho);
$$

then
$$
\sum_{j=0}^{m-1}\frac1f\sum_{\rho=0}^{f-1}
\log\left(\frac{w_\rho(j)\tau}{\pi}\right)
+m(\log g_1+\log g_2)
-C\left(L+\frac{m^2L}{k}\right)
\le
\frac{1}{fk}\log\left(\frac{D_{\ast}}{d_{\ast}}\right).
$$

This proposition is stated in the development but is not proved there.
