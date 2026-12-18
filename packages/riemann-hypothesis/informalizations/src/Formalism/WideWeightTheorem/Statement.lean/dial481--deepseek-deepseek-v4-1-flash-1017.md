---
module: "src/Formalism/WideWeightTheorem/Statement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is statement-only: it introduces a three-parameter condition, a weighted averaging operation, and an average condition, and then states several named propositions concerning weighted averages over a Jacobi family of Dirichlet characters, exceptional sets, Chebyshev-weighted averages, and the implication of the Riemann hypothesis from a weighted sieve estimate. No proofs are supplied. All logarithms are natural logarithms, $\Lambda$ denotes the von Mangoldt function, $\gamma$ is the Euler–Mascheroni constant, and $\Re$ denotes real part. Natural numbers occurring in real inequalities are identified with their real images.

For real $D$ and natural $M,r$, the imported predicate $\operatorname{WParams}(D,M,r)$ means that $M$ is odd and squarefree, $M\le D^{1/10}$, $r\equiv 3\pmod 4$, $\gcd(r,M)=1$, and for every prime $p\mid M$ the Jacobi symbol $(p/r)$ equals $1$. For a finite set $S\subseteq\mathbb N$ and a family $\chi=(\chi_d)_{d\in\mathbb N}$ of complex Dirichlet characters modulo $d$, the imported predicate $\operatorname{IsJacFamily}(S,\chi)$ means that for every $d\in S$ and every $n\in\mathbb N$ one has $\chi_d(n)=(n/d)$, the Jacobi symbol viewed as a complex number. For real $D,z$ and natural $M,r$, $\operatorname{DD}(D,z,M,r)$ is the finite set of natural $d$ satisfying
$$
\lceil D\rceil\le d\le \lfloor 2D\rfloor,\qquad d\equiv r\pmod{8M},
$$
with $d$ squarefree and with every prime divisor $p$ of $d$ satisfying $z<p$. We write $\operatorname{DD}_{D,z,M,r}$ for this set.

For $m$, nodes $u_j$, weights $\omega_j$, real $x$, and $f:\mathbb R\to\mathbb R$, the imported weighted average is
$$
\operatorname{wavg}(u,\omega,x,f)=\sum_{j=0}^{m-1}\omega_j\,\frac{x}{u_j}\,f(u_j).
$$
The Chebyshev nodes are
$$
\operatorname{chebNode}_m(j)=\sin\!\left(\frac{(2j+1)\pi}{4m}\right)^2,\qquad j=0,\dots,m-1,
$$
and the imported Chebyshev weighted average is
$$
\operatorname{chebyshevWeightedAverage}(m,x,f)
=\operatorname{wavg}\!\left(\left(\frac{x}{\operatorname{chebNode}_m(j)}\right)_{j},\left(\frac1m\right)_{j},x,f\right).
$$
Thus explicitly
$$
\operatorname{chebyshevWeightedAverage}(m,x,f)
=\sum_{j=0}^{m-1}\frac1m\,\frac{x}{x/\operatorname{chebNode}_m(j)}\,
f\!\left(\frac{x}{\operatorname{chebNode}_m(j)}\right).
$$

The imported functions $\operatorname{Sz}$ and $\operatorname{Gz}$ are
$$
\operatorname{Sz}(x)=\sum_{n=1}^{\lfloor x\rfloor}\Lambda(n)\left(\frac{x}{n}-1\right),
\qquad
\operatorname{Gz}(x)=\operatorname{Sz}(x)-x\log x+(1+\gamma)x.
$$
For a Dirichlet character $\chi$ of modulus $N$, the imported quantities are
$$
L_1(\chi)=
\begin{cases}
0,&N=0,\\
\Re L(\chi,1),&N\ne0,
\end{cases}
\qquad
\ell(\chi)=
\begin{cases}
0,&N=0,\\
\Re\!\left(\dfrac{L'(\chi,1)}{L(\chi,1)}\right),&N\ne0.
\end{cases}
$$
For natural $d,n$, put $\chi^J_d(n)=(n/d)$ as a real number. For a real-valued arithmetic function $\phi$ and real $y$, define
$$
\operatorname{Schi4}(\phi,y)=\sum_{n=1}^{\lfloor y\rfloor}\Lambda(n)\phi(n)\left(\frac{y}{n}-1\right),
\qquad
\operatorname{Gch}(\phi,\lambda,y)=\operatorname{Schi4}(\phi,y)+y\lambda.
$$
Then for a Dirichlet character $\chi_d$ modulo $d$ and real $y$,
$$
\operatorname{GJ}_d(\chi_d,y)=\operatorname{Gch}\bigl(\chi^J_d,\ell(\chi_d),y\bigr)
=\operatorname{Schi4}(\chi^J_d,y)+y\,\ell(\chi_d).
$$

For reals $\theta,\epsilon,K,x,B,D$ and naturals $m,k,f$, the imported predicate $\operatorname{HalfSize}(\theta,\epsilon,K,x,B,D,m,k,f)$ holds when
$$
m>0,\quad k>0,\quad B>0,\quad x^{1-\theta}\le m,\quad m\le x,
$$
$$
xm\le Kx^\theta k,\quad k\le x^2,\quad fm\le Kx^{\theta+\epsilon},\quad f\le x,
$$
$$
x^4k\le B,\quad x^4\le D,\quad \log D\le x^\epsilon.
$$

A host size datum for a finite abelian group $G$ and real $X$ consists of an involution $c\in G$ with $c\ne1$ and $c^2=1$; a natural $n_T$ and subsets $T_t\subseteq G$ for $t=0,\dots,n_T-1$ such that $s\in T_t$ iff $cs\notin T_t$; weights $w_t\ge0$ with $\sum_t w_t=2$; a finite set $\Psi$ of characters $\psi:G\to\mathbb C^\times$ with $\psi(c)=-1$; real coefficients $a_\psi$; the decomposition
$$
\sum_t w_t\,\mathbf 1_{s\notin T_t}
=1-\sum_{\psi\in\Psi}a_\psi\,\Re(\psi(s))
\qquad(s\in G);
$$
a finite set $\mathcal B\subseteq\mathbb N$; a map $\operatorname{Fr}:\mathbb N\to G$; and functions $\xi_\psi:\mathbb N\to\mathbb R$ satisfying, for every $n\ge1$ with $n\le X$, $\Lambda(n)\ne0$, and every $\psi\in\Psi$,
$$
\xi_\psi(n)=
\begin{cases}
0,&\operatorname{minFac}(n)\in\mathcal B,\\
\Re(\psi(\operatorname{Fr}(n))),&\operatorname{minFac}(n)\notin\mathcal B.
\end{cases}
$$
Here $\operatorname{minFac}(n)$ is the least prime factor of $n$.

For a map $\operatorname{Fr}:\mathbb N\to G$, a finite set $\mathcal B\subseteq\mathbb N$, a finite subset $\Psi\subseteq G$, and real $y$, define
$$
\operatorname{ATg}(\operatorname{Fr},\mathcal B,\Psi,y)
=\sum_{\substack{1\le n\le\lfloor y\rfloor\\ \operatorname{minFac}(n)\notin\mathcal B,\ \operatorname{Fr}(n)\notin\Psi}}
\Lambda(n)\left(\frac{y}{n}-1\right).
$$
For reals $\theta,\epsilon,x,X$ and a natural number $m$, a high-ramification datum $\operatorname{HrData}(\theta,\epsilon,x,X,m)$ consists of a finite set $P_c\subseteq\mathbb N$ of primes with $p\le X$ for all $p\in P_c$, a function $\kappa:\mathbb N\to\mathbb R$ with $\kappa(p)\ge0$ for $p\in P_c$ and
$$
\sum_{p\in P_c}\frac{\kappa(p)\log p}{p}\le\frac{x^{\theta-1-\epsilon}}{m},
$$
and a function $r:\mathbb N\to\mathbb N$ satisfying, for every $p\in P_c$, $1\le r(p)\le x^\epsilon$, $x^{2(1-\theta)}\le p^{2r(p)}$ whenever $p\le x^{1-\theta}$, and $r(p)=1$ whenever $p>x^{1-\theta}$. For reals $x,\epsilon,B,y_0$, natural numbers $m,k$, a finite set $P_c\subseteq\mathbb N$, and functions $\kappa:\mathbb N\to\mathbb R$, $r:\mathbb N\to\mathbb N$, set
$$
\operatorname{tp}(x,\epsilon,B,k,r,p)
=\frac{xB}{p^{2r(p)}}+x^\epsilon\!\left(k+\frac{xB}{pk}\right),
$$
and define
$$
\operatorname{classC}(x,\epsilon,B,m,k,P_c,\kappa,r,y_0)
=\sum_{p\in P_c}\log p\!\left(\frac{\operatorname{tp}(x,\epsilon,B,k,r,p)}{B}+\frac{x^\epsilon m\,\kappa(p)\,x}{p}\right)
+\sum_{\substack{p\in P_c\\ p\le y_0}} r(p)\log p.
$$

A half-link core for a finite abelian group $G$ with parameters $C,\epsilon,\theta,x,B,D,m,k,f$ consists of a host size datum for $(G,4xm^2)$ with the above data; a function $\lambda$ on $\Psi$; a finite set $\mathcal P\subseteq\mathbb N$ with $q\ge D$ for $q\in\mathcal P$ and $|\mathcal P|\le\log D$; a real $L_0$ with $0\le L_0\le 2(k+2m)fB$; and real arrays $\operatorname{top}_j,\operatorname{low}_j,\operatorname{cls}_j,\operatorname{ram}_j$ for $j=0,\dots,m-1$ such that
$$
B\operatorname{chebNode}_m(j)\sum_t w_t\,
\operatorname{ATg}\!\left(\operatorname{Fr},\mathcal B,T_t,\frac{x}{\operatorname{chebNode}_m(j)}\right)
\le xB\left(\log\frac{x}{\operatorname{chebNode}_m(j)}-1-\gamma
+\sum_{\psi\in\Psi}a_\psi\lambda(\psi)\right)
+\operatorname{top}_j+\operatorname{low}_j+\operatorname{cls}_j+\operatorname{ram}_j,
$$
$$
\sum_j\operatorname{top}_j\le Cx^\epsilon mB\left(\frac{x}{m}+\frac{xm}{k}\right),
\qquad
\operatorname{low}_j\le Cx^\epsilon fmB,
$$
together with a high-ramification datum $\operatorname{HrData}(\theta,\epsilon,x,4xm^2,m)$ with fields $P_c,\kappa,r$, and
$$
\sum_j\operatorname{cls}_j\le Cx^\epsilon mB\,
\operatorname{classC}(x,\epsilon,B,m,k,P_c,\kappa,r,x^{1-\theta}),
$$
$$
\operatorname{ram}_j\le\sum_{q\in\mathcal P}\frac{C(xB+L_0)\log q}{q-1}.
$$

<!-- lean: Formalism.WeightedSieveThreeParameter.Par3 -->
**Definition (Three-parameter condition).** For reals $C_0,x,z,D$, the condition $\operatorname{Par3}(C_0,x,z,D)$ holds if
$$
0<D,\qquad x^3\le z,\qquad C_0\log z\log x\le\log D,\qquad \log D\le x^{1/10}.
$$

<!-- lean: Formalism.WeightedSieveThreeParameter.gavg -->
**Definition (Unnormalized weighted average).** For a natural $n$, weight vector $w=(w_j)_{j=0}^{n-1}$, evaluation points $y=(y_j)_{j=0}^{n-1}$, and $f:\mathbb R\to\mathbb R$,
$$
\operatorname{gavg}(w,y,f)=\sum_{j=0}^{n-1}w_j f(y_j).
$$

<!-- lean: Formalism.WeightedSieveThreeParameter.AvgCondition -->
**Definition (Average condition).** For a natural $n$, weight vector $w=(w_j)$, points $y=(y_j)$, and real $z$, the condition $\operatorname{AvgCondition}(w,y,z)$ holds if
$$
w_j\ge0\quad\text{for all }j,\qquad \sum_j w_j\le1,\qquad 1\le y_j\le z\quad\text{for all }j.
$$

<!-- lean: Formalism.WeightedSieveThreeParameter.WeightThm' -->
**Proposition (Weighted theorem, narrow range).** There is a real $C_s$ such that for every real $C_0$ with $C_s\le C_0$ there exist reals $C,x_0$ such that for all real $x\ge x_0$, all real $D,z$, and all naturals $M,r$, if $\operatorname{Par3}(C_0,x,z,D)$ and $\operatorname{WParams}(D,M,r)$ hold, then for every family $\chi=(\chi_d)$ of complex Dirichlet characters with $\operatorname{IsJacFamily}(\operatorname{DD}_{D,z,M,r},\chi)$ one has
$$
0<\sum_{d\in\operatorname{DD}_{D,z,M,r}}L_1(\chi_d),
$$
and for every real $t$ with $1\le t\le z$,
$$
\sum_{d\in\operatorname{DD}_{D,z,M,r}}L_1(\chi_d)\operatorname{GJ}_d(\chi_d,t)
\le C\left(\log(2t)+\frac{t}{x^2}\right)
\sum_{d\in\operatorname{DD}_{D,z,M,r}}L_1(\chi_d).
$$

<!-- lean: Formalism.WeightedSieveThreeParameter.WeightThm3Wide -->
**Proposition (Weighted theorem, wide range).** There is a real $C_s$ such that for every real $C_0$ with $C_s\le C_0$ there exist reals $C,x_0$ such that for all real $x\ge x_0$, all real $D,z$, and all naturals $M,r$, if $\operatorname{Par3}(C_0,x,z,D)$ and $\operatorname{WParams}(D,M,r)$ hold, then for every family $\chi=(\chi_d)$ of complex Dirichlet characters with $\operatorname{IsJacFamily}(\operatorname{DD}_{D,z,M,r},\chi)$ one has
$$
0<\sum_{d\in\operatorname{DD}_{D,z,M,r}}L_1(\chi_d),
$$
and for every real $t$ with $1\le t\le D^{1/10}$,
$$
\sum_{d\in\operatorname{DD}_{D,z,M,r}}L_1(\chi_d)\operatorname{GJ}_d(\chi_d,t)
\le C\left(\log(2t)+t(\log D)^2\left(
\exp\!\left(-\frac{\log D}{10\log z}\right)+\frac{\log D}{z}
\right)\right)
\sum_{d\in\operatorname{DD}_{D,z,M,r}}L_1(\chi_d).
$$

<!-- lean: Formalism.WeightedSieveThreeParameter.WeightCor' -->
**Proposition (Weighted corollary without exceptions).** There is a real $C_s$ such that for every real $C_0$ with $C_s\le C_0$ there exist reals $C,x_0$ such that for all real $x\ge x_0$, all real $D,z$, and all naturals $M,r$, if $\operatorname{Par3}(C_0,x,z,D)$ and $\operatorname{WParams}(D,M,r)$ hold, then for every family $\chi=(\chi_d)$ of complex Dirichlet characters with $\operatorname{IsJacFamily}(\operatorname{DD}_{D,z,M,r},\chi)$, for every natural $n$, every weight vector $w$, and every point vector $y$ satisfying $\operatorname{AvgCondition}(w,y,z)$, and for every real $E$ and real $\beta\ge0$, if
$$
\operatorname{gavg}(w,y,\operatorname{Gz})
-\operatorname{gavg}\bigl(w,y,t\mapsto\operatorname{GJ}_d(\chi_d,t)\bigr)
\le E+\beta|\ell(\chi_d)|
\qquad(d\in\operatorname{DD}_{D,z,M,r}),
$$
then
$$
\operatorname{gavg}(w,y,\operatorname{Gz})
\le E+C\sum_j w_j\left(\log(2y_j)+\frac{y_j}{x^2}\right)
+C\beta(\log D)^2.
$$

<!-- lean: Formalism.WeightedSieveThreeParameter.WeightCorEx -->
**Proposition (Weighted corollary with an exceptional set).** There is a real $C_s$ such that for every real $C_0$ with $C_s\le C_0$ there exist reals $C,x_0$ such that for all real $x\ge x_0$, all real $D,z$, and all naturals $M,r$, if $\operatorname{Par3}(C_0,x,z,D)$ and $\operatorname{WParams}(D,M,r)$ hold, then for every family $\chi=(\chi_d)$ of complex Dirichlet characters with $\operatorname{IsJacFamily}(\operatorname{DD}_{D,z,M,r},\chi)$, for every natural $n$, every weight vector $w$, every point vector $y$ satisfying $\operatorname{AvgCondition}(w,y,z)$, every finite exceptional set $\mathcal E\subseteq\mathbb N$, and every reals $E,\beta,\kappa$ with
$$
\mathcal E\subseteq\operatorname{DD}_{D,z,M,r},\qquad
|\mathcal E|\le\kappa|\operatorname{DD}_{D,z,M,r}|,\qquad
E\ge0,\qquad \beta\ge0,
$$
if
$$
\operatorname{gavg}(w,y,\operatorname{Gz})
-\operatorname{gavg}\bigl(w,y,t\mapsto\operatorname{GJ}_d(\chi_d,t)\bigr)
\le E+\beta|\ell(\chi_d)|
\qquad(d\in\operatorname{DD}_{D,z,M,r}\setminus\mathcal E),
$$
then
$$
\operatorname{gavg}(w,y,\operatorname{Gz})
\le E+C\sum_j w_j\left(\log(2y_j)+\frac{y_j}{x^2}\right)
+C\beta(\log D)^2
+C\kappa\left(\sum_j w_j y_j\right)(\log D)^2.
$$

<!-- lean: Formalism.WeightedSieveThreeParameter.ChebyshevWeightedAverageOverJacobiFamily -->
**Proposition (Chebyshev weighted average over a Jacobi family).** There is a real $C_s$ such that for every real $C_0$ with $C_s\le C_0$ there exist reals $C,x_0$ such that for all real $x\ge x_0$, every natural $m$ with $m>0$ and $m\le x$, every real $D,z$, and every naturals $M,r$, if $\operatorname{Par3}(C_0,x,z,D)$, $4xm^2\le z$, and $\operatorname{WParams}(D,M,r)$ hold, then for every family $\chi=(\chi_d)$ of complex Dirichlet characters with $\operatorname{IsJacFamily}(\operatorname{DD}_{D,z,M,r},\chi)$, every finite exceptional set $\mathcal E\subseteq\mathbb N$, and every reals $E,\beta,\kappa$ with
$$
\mathcal E\subseteq\operatorname{DD}_{D,z,M,r},\qquad
|\mathcal E|\le\kappa|\operatorname{DD}_{D,z,M,r}|,\qquad
E\ge0,\qquad \beta\ge0,
$$
if
$$
\operatorname{chebyshevWeightedAverage}(m,x,\operatorname{Gz})
-\operatorname{chebyshevWeightedAverage}\bigl(m,x,t\mapsto\operatorname{GJ}_d(\chi_d,t)\bigr)
\le E+\beta|\ell(\chi_d)|
\qquad(d\in\operatorname{DD}_{D,z,M,r}\setminus\mathcal E),
$$
then
$$
\operatorname{chebyshevWeightedAverage}(m,x,\operatorname{Gz})
\le E+C\log x+C\beta(\log D)^2+C\kappa x(\log D)^2.
$$

<!-- lean: Formalism.WeightedSieveThreeParameter.WeightedSieveImpliesRHThreeParameter -->
**Proposition (Weighted sieve estimates imply the Riemann hypothesis).** There is a real $C_s$ such that for every real $C_0$ with $C_s\le C_0$, the following implication holds. Suppose that for every real $\epsilon>0$ there exist reals $C,K,x_0$ with $C\ge1$ such that for every real $x\ge x_0$ there exist naturals $m,k,f_0$, reals $B,D_*,D,z$, naturals $M,r$, a family $\chi=(\chi_d)$ of complex Dirichlet characters, a finite set $\mathcal E\subseteq\mathbb N$, and reals $B_w,\kappa$ satisfying:
$$
\operatorname{HalfSize}\!\left(\frac12,\epsilon,K,x,B,D_*,m,k,f_0\right),
\qquad
\operatorname{Par3}(C_0,x,z,D),
$$
$$
4xm^2\le z,\qquad
\operatorname{WParams}(D,M,r),\qquad
\operatorname{IsJacFamily}(\operatorname{DD}_{D,z,M,r},\chi),
$$
$$
\mathcal E\subseteq\operatorname{DD}_{D,z,M,r},\qquad
|\mathcal E|\le\kappa|\operatorname{DD}_{D,z,M,r}|,
$$
$$
0\le B_w,\qquad
B_w(\log D)^2\le Kx^{1/2+\epsilon},
\qquad
\kappa x(\log D)^2\le Kx^{1/2+\epsilon},
$$
and, for every $d\in\operatorname{DD}_{D,z,M,r}\setminus\mathcal E$, there exist a finite abelian group $G$ and a half-link core $H$ for $G$ with parameters $C,\epsilon,1/2,x,B,D_*,m,k,f_0$ such that, writing $\mathcal B_H,\Psi_H,a_{\psi,H},\xi_{\psi,H}$ for the host data and $\lambda_H$ for the character function of $H$,
$$
2x\sum_{\substack{p\in\mathcal B_H\\ p\ \mathrm{prime}}}\frac{\log p}{p}
\le Kx^{1/2+\epsilon},
$$
and
$$
\sum_{\psi\in\Psi_H}a_{\psi,H}\,
\operatorname{chebyshevWeightedAverage}\!\left(m,x,t\mapsto
\operatorname{Gch}\bigl(\xi_{\psi,H},\lambda_H(\psi),t\bigr)\right)
\le
\operatorname{chebyshevWeightedAverage}\bigl(m,x,t\mapsto\operatorname{GJ}_d(\chi_d,t)\bigr)
+B_w|\ell(\chi_d)|.
$$
Then the Riemann hypothesis holds.
