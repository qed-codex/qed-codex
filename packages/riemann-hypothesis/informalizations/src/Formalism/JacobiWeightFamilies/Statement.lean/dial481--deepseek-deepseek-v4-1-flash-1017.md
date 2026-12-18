---
module: "src/Formalism/JacobiWeightFamilies/Statement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module contains no proofs. It introduces notation and states several named propositions: a Jacobi-family existence principle, a weighted theorem, a weighted corollary, and a weighted-sieve implication for the Riemann Hypothesis. The central idea is to index Jacobi characters by squarefree moduli in short intervals, weight their Dirichlet \(L\)-values at \(1\), and control twisted Chebyshev weighted averages; the final proposition asserts that a sufficiently uniform weighted-sieve input forces the Riemann Hypothesis.

## Jacobi characters and admissible moduli

<!-- lean: Formalism.WT.chiJ -->
**Definition 1 (Jacobi character value).** For natural numbers \(d\) and \(n\), let
\[
\chi_J(d,n)=\left(\frac{n}{d}\right)
\]
be the real number obtained from the Jacobi symbol with integer numerator \(n\) and natural denominator \(d\).

<!-- lean: Formalism.WT.DD -->
**Definition 2 (Admissible moduli).** For real numbers \(D,z\) and natural numbers \(M,r\), let \(\mathcal D(D,z,M,r)\) be the finite set of natural numbers \(d\) such that
\[
\lceil D\rceil\le d\le \lfloor 2D\rfloor,\qquad
d\equiv r \pmod{8M},
\]
\(d\) is squarefree, and every prime divisor \(p\) of \(d\) satisfies \(z<p\).

<!-- lean: Formalism.WT.IsJacFamily -->
**Definition 3 (Jacobi family on a finite set).** Let \(S\) be a finite set of natural numbers and let \((\chi_d)_{d\in\mathbb N}\) be a family of complex Dirichlet characters, with \(\chi_d\) a character modulo \(d\). The family is Jacobi on \(S\) if for every \(d\in S\) and every natural number \(n\),
\[
\chi_d(n\bmod d)=\left(\frac{n}{d}\right),
\]
where the right-hand side is regarded as a complex number. No condition is imposed outside \(S\).

<!-- lean: Formalism.WT.JacFamilyExists -->
**Proposition 4 (Jacobi-family existence).** For every finite set \(S\) of odd natural numbers there exists a family \((\chi_d)_{d\in\mathbb N}\) of complex Dirichlet characters, with \(\chi_d\) modulo \(d\), which is Jacobi on \(S\). This is stated as a proposition; no proof is supplied in the module.

## \(L\)-function parameters and twisted Chebyshev sums

<!-- lean: Formalism.WT.L1 -->
**Definition 5 (\(L\)-value at \(1\)).** For a complex Dirichlet character \(\chi\) modulo \(N\), define
\[
\operatorname{L1}(\chi)=
\begin{cases}
0,& N=0,\\[2mm]
\Re L(\chi,1),& N\ne0,
\end{cases}
\]
where \(L(\chi,s)\) is the Dirichlet \(L\)-function of \(\chi\).

<!-- lean: Formalism.WT.ell -->
**Definition 6 (Logarithmic-derivative parameter).** For a complex Dirichlet character \(\chi\) modulo \(N\), define
\[
\lambda(\chi)=
\begin{cases}
0,& N=0,\\[2mm]
\Re\!\left(\dfrac{L'(\chi,1)}{L(\chi,1)}\right),& N\ne0,
\end{cases}
\]
with the totalized real quotient, so a division by zero has value zero.

Let \(\Lambda\) denote the von Mangoldt function. For an arithmetic function \(a:\mathbb N\to\mathbb R\) and a real number \(y\), set
\[
\mathcal T_a(y)=\sum_{n=1}^{\lfloor y\rfloor}\Lambda(n)\,a(n)\left(\frac{y}{n}-1\right).
\]
For a real number \(e\), define
\[
\mathcal G(a,e;y)=\mathcal T_a(y)+y e.
\]

<!-- lean: Formalism.WT.GJ -->
**Definition 7 (Twisted Chebyshev function).** For a natural number \(d\), a complex Dirichlet character \(\chi\) modulo \(d\), and a real number \(y\), define
\[
\operatorname{GJ}(d,\chi;y)=\mathcal G\bigl(\chi_J(d,\cdot),\lambda(\chi);y\bigr),
\]
where \(\chi_J(d,\cdot)\) is the function \(n\mapsto \chi_J(d,n)\).

## Weight parameters and weighted statements

<!-- lean: Formalism.WT.WParams -->
**Definition 8 (Weight parameters).** For a real number \(D\) and natural numbers \(M,r\), the predicate \(\operatorname{WParams}(D,M,r)\) holds when:

- \(M\) is odd and squarefree;
- \(M\le D^{1/10}\);
- \(r\equiv 3\pmod 4\);
- \(\gcd(r,M)=1\);
- for every prime \(p\) dividing \(M\),
\[
\left(\frac{p}{r}\right)=1.
\]

<!-- lean: Formalism.WT.WeightThm -->
**Proposition 9 (Weighted theorem statement).** There exists a real threshold \(\alpha\) such that for every real \(u\ge\alpha\) there exist real constants \(C_W\) and \(x_W\) with the following property. For every real \(x\ge x_W\), every real \(z\), and every pair of natural numbers \(M,r\) satisfying
\[
x\le z\le x^4,\qquad \operatorname{WParams}\bigl(D_x^{(u)},M,r\bigr),
\]
where
\[
D_x^{(u)}=\exp\bigl(u(\log x)^2\bigr),
\]
and for every family \((\chi_d)_{d\in\mathbb N}\) of complex Dirichlet characters which is Jacobi on \(\mathcal D(D_x^{(u)},z,M,r)\), one has
\[
0<\sum_{d\in \mathcal D(D_x^{(u)},z,M,r)}\operatorname{L1}(\chi_d),
\]
and for every real \(y\) with
\[
1\le y\le \bigl(D_x^{(u)}\bigr)^{1/10},
\]
the bound
\[
\begin{aligned}
&\sum_{d\in \mathcal D(D_x^{(u)},z,M,r)}
\operatorname{L1}(\chi_d)\operatorname{GJ}(d,\chi_d;y)\\
&\qquad\le
C_W\left(
\log y
+y\bigl(u(\log x)^2\bigr)^2
\left(
\exp\left(-\frac{u(\log x)^2}{10\log z}\right)
+\frac{u(\log x)^2}{z}
\right)
\right)
\sum_{d\in \mathcal D(D_x^{(u)},z,M,r)}
\operatorname{L1}(\chi_d)
\end{aligned}
\]
holds.

For the weighted corollary we need the following imported Chebyshev weighted average. For \(m>0\) and \(j=0,\ldots,m-1\), put
\[
\xi_{m,j}=\sin^2\left(\frac{(2j+1)\pi}{4m}\right).
\]
For a real number \(x\) and a function \(g:\mathbb R\to\mathbb R\), define
\[
\operatorname{Ch}_m(x,g)=
\sum_{j=0}^{m-1}
\left(\frac{1}{m}\cdot \frac{x}{x/\xi_{m,j}}\right)
g\left(\frac{x}{\xi_{m,j}}\right).
\]
Also define
\[
\Sigma(x)=\sum_{n=1}^{\lfloor x\rfloor}\Lambda(n)\left(\frac{x}{n}-1\right),
\]
and let
\[
\operatorname{Gz}(x)=\Sigma(x)-x\log x+(1+\gamma)x,
\]
where \(\gamma\) is the Euler–Mascheroni constant.

<!-- lean: Formalism.WT.WeightCor -->
**Proposition 10 (Weighted corollary statement).** There exists a real threshold \(\beta\) such that for every real \(\nu\ge\beta\) there exist real constants \(C_C\) and \(x_C\) with the following property. For every real \(x\ge x_C\), every natural number \(m\) with \(0<m\) and \(m\le x\), every real \(z\), and every pair of natural numbers \(M,r\) satisfying
\[
x^3\le z\le x^4,\qquad \operatorname{WParams}\bigl(D_x^{(\nu)},M,r\bigr),
\]
where
\[
D_x^{(\nu)}=\exp\bigl(\nu(\log x)^2\bigr),
\]
and for every family \((\chi_d)_{d\in\mathbb N}\) of complex Dirichlet characters which is Jacobi on \(\mathcal D(D_x^{(\nu)},z,M,r)\), the following holds. For every real \(E\) such that for all \(d\in \mathcal D(D_x^{(\nu)},z,M,r)\),
\[
\operatorname{Ch}_m(x,\operatorname{Gz})
-\operatorname{Ch}_m\bigl(x,\operatorname{GJ}(d,\chi_d;\cdot)\bigr)
\le E,
\]
one has
\[
\operatorname{Ch}_m(x,\operatorname{Gz})\le E+C_C\log x.
\]

## Weighted sieve and the Riemann Hypothesis

For the final proposition we record the imported auxiliary predicates. For real numbers \(\theta,\epsilon,K,x,B,\Delta\) and natural numbers \(m,k,f\), the predicate \(\operatorname{HalfSize}(\theta,\epsilon,K,x,B,\Delta,m,k,f)\) holds when
\[
0<m,\qquad 0<k,\qquad 0<B,
\]
\[
x^{1-\theta}\le m\le x,\qquad
xm\le Kx^\theta k,\qquad
k\le x^2,
\]
\[
fm\le Kx^{\theta+\epsilon},\qquad
f\le x,
\]
and
\[
x^4k\le B,\qquad
x^4\le \Delta,\qquad
\log \Delta\le x^\epsilon.
\]

A host-size datum on a finite abelian group \(G\), with real bound \(\Xi\), consists of the following data:

- an element \(c\in G\) with \(c\ne1\) and \(c^2=1\);
- a natural number \(n_T\) and finite subsets \(T_t\subseteq G\), \(t=0,\ldots,n_T-1\), such that for every \(s\in G\),
\[
s\in T_t\quad\Longleftrightarrow\quad cs\notin T_t;
\]
- real weights \(w_t\ge0\) with
\[
\sum_{t=0}^{n_T-1}w_t=2;
\]
- a finite set \(\Psi\) of complex characters \(\psi:G\to\mathbb C^\times\) with \(\psi(c)=-1\) for every \(\psi\in\Psi\);
- real coefficients \(a_\psi\), \(\psi\in\Psi\), satisfying for every \(s\in G\)
\[
\sum_{t=0}^{n_T-1}w_t\,\mathbf 1_{s\notin T_t}
=
1-\sum_{\psi\in\Psi}a_\psi\Re\psi(s);
\]
- a finite bad set \(\mathcal B\subseteq\mathbb N\), a Frobenius map \(\operatorname{Fr}:\mathbb N\to G\), and functions \(\eta_\psi:\mathbb N\to\mathbb R\) for \(\psi\in\Psi\), such that for every \(n\ge1\) with \(n\le\Xi\) and \(\Lambda(n)\ne0\), and every \(\psi\in\Psi\),
\[
\eta_\psi(n)=
\begin{cases}
0,& n_{\min}\in\mathcal B,\\[1mm]
\Re\psi(\operatorname{Fr}(n)),& n_{\min}\notin\mathcal B,
\end{cases}
\]
where \(n_{\min}\) is the least prime factor of \(n\).

For a finite abelian group \(G\), a map \(\operatorname{Fr}:\mathbb N\to G\), a finite set \(\mathcal B\subseteq\mathbb N\), a finite subset \(T\subseteq G\), and a real number \(y\), define the filtered Chebyshev sum
\[
\operatorname{ATg}(\operatorname{Fr},\mathcal B,T,y)
=\sum_{\substack{1\le n\le\lfloor y\rfloor\\ n_{\min}\notin\mathcal B,\ \operatorname{Fr}(n)\notin T}}
\Lambda(n)\left(\frac{y}{n}-1\right),
\]
where \(n_{\min}\) is the least prime factor of \(n\). For real numbers \(x,\epsilon,B,y_0\), natural numbers \(m,k\), a finite set \(P_c\subseteq\mathbb N\), and functions \(\kappa:\mathbb N\to\mathbb R\) and \(r:\mathbb N\to\mathbb N\), set
\[
\operatorname{tp}(x,\epsilon,B,k,r,p)
=\frac{xB}{p^{2r(p)}}+x^\epsilon\left(k+\frac{xB}{pk}\right),
\]
and define
\[
\operatorname{classC}(x,\epsilon,B,m,k,P_c,\kappa,r,y_0)
=\sum_{p\in P_c}\log p\left(\frac{\operatorname{tp}(x,\epsilon,B,k,r,p)}{B}+\frac{x^\epsilon m\kappa(p)x}{p}\right)
+\sum_{\substack{p\in P_c\\ p\le y_0}} r(p)\log p.
\]
For real numbers \(\theta,\epsilon,x,X\) and a natural number \(m\), an auxiliary datum \(\operatorname{HrData}(\theta,\epsilon,x,X,m)\) consists of a finite set \(P_c\subseteq\mathbb N\) and functions \(\kappa:\mathbb N\to\mathbb R\) and \(r:\mathbb N\to\mathbb N\) such that:

- every \(p\in P_c\) is prime and satisfies \(p\le X\);
- \(\kappa(p)\ge 0\) for every \(p\in P_c\), and
\[
\sum_{p\in P_c}\frac{\kappa(p)\log p}{p}\le \frac{x^{\theta-1-\epsilon}}{m};
\]
- \(1\le r(p)\le x^\epsilon\) for every \(p\in P_c\);
- for every \(p\in P_c\) with \(p\le x^{1-\theta}\), one has \(x^{1-\theta}\cdot x^{1-\theta}\le p^{2r(p)}\);
- for every \(p\in P_c\) with \(p>x^{1-\theta}\), one has \(r(p)=1\).

A half-links core over a finite abelian group \(G\) with real parameters \(\mathcal C,\epsilon,\theta,x,B,\Delta\) and natural parameters \(m,k,f\) consists of:

- a host-size datum on \(G\) with bound \(\Xi=4xm^2\);
- a function \(\ell_Q\) from complex characters of \(G\) to \(\mathbb R\);
- a finite set \(R\subseteq\mathbb N\) such that every \(q\in R\) satisfies \(q\ge\Delta\), and \(|R|\le\log\Delta\);
- a real number \(L_0\) with
\[
0\le L_0\le 2(k+2m)fB;
\]
- functions \(\operatorname{top},\operatorname{low},\operatorname{cls},\operatorname{ram}\) from \(\{0,\ldots,m-1\}\) to \(\mathbb R\);
- for each \(j=0,\ldots,m-1\),
\[
\begin{aligned}
&B\,\xi_{m,j}
\sum_{t=0}^{n_T-1}w_t\,
\operatorname{ATg}\bigl(\operatorname{Fr},\mathcal B,T_t,x/\xi_{m,j}\bigr)\\
&\qquad\le
xB\left(
\log(x/\xi_{m,j})-1-\gamma
+\sum_{\psi\in\Psi}a_\psi\ell_Q(\psi)
\right)
+\operatorname{top}_j+\operatorname{low}_j+\operatorname{cls}_j+\operatorname{ram}_j;
\end{aligned}
\]
- the inequality
\[
\sum_{j=0}^{m-1}\operatorname{top}_j
\le
\mathcal C x^\epsilon (mB)\left(\frac{x}{m}+\frac{xm}{k}\right);
\]
- for every \(j\),
\[
\operatorname{low}_j\le \mathcal C x^\epsilon f m B;
\]
- an auxiliary datum \(\operatorname{HrData}(\theta,\epsilon,x,4xm^2,m)\) consisting of a finite set \(P_{\mathrm{hr}}\subseteq\mathbb N\) and functions \(\kappa_{\mathrm{hr}}:\mathbb N\to\mathbb R\) and \(r_{\mathrm{hr}}:\mathbb N\to\mathbb N\);
- the inequality
\[
\sum_{j=0}^{m-1}\operatorname{cls}_j
\le
\mathcal C x^\epsilon (mB)\,
\operatorname{classC}\bigl(x,\epsilon,B,m,k,P_{\mathrm{hr}},\kappa_{\mathrm{hr}},r_{\mathrm{hr}},x^{1-\theta}\bigr);
\]
- for every \(j\),
\[
\operatorname{ram}_j
\le
\sum_{q\in R}\frac{\mathcal C(xB+L_0)\log q}{q-1}.
\]

<!-- lean: Formalism.WT.WeightedSieveImpliesRH -->
**Proposition 11 (Weighted sieve implies the Riemann Hypothesis).** There exists a real threshold \(\tau\) such that for every real \(\rho\ge\tau\), the following implication holds. Suppose that for every real \(\epsilon>0\) there exist real numbers \(\mathcal C,K,x_0\) with \(1\le\mathcal C\) such that for every real \(x\ge x_0\) there exist natural numbers \(m,k,f\), real numbers \(B,\Delta,z\), natural numbers \(M,r\), and a family \((\chi_d)_{d\in\mathbb N}\) of complex Dirichlet characters satisfying:

1. \(\operatorname{HalfSize}(1/2,\epsilon,K,x,B,\Delta,m,k,f)\);
2. \(x^3\le z\le x^4\);
3. \(\operatorname{WParams}\bigl(D_x^{(\rho)},M,r\bigr)\), where
\[
D_x^{(\rho)}=\exp\bigl(\rho(\log x)^2\bigr);
\]
4. the family \((\chi_d)\) is Jacobi on \(\mathcal D(D_x^{(\rho)},z,M,r)\);
5. for every \(d\in\mathcal D(D_x^{(\rho)},z,M,r)\) there exist a finite abelian group \(G\) and a half-links core \(Q\) over \(G\) with parameters \(\mathcal C,\epsilon,1/2,x,B,\Delta,m,k,f\) such that
\[
2x\sum_{p\in\mathcal B_Q\cap\mathbb P}\frac{\log p}{p}
\le
K x^{1/2+\epsilon},
\]
and
\[
\sum_{\psi\in\Psi_Q}a_{\psi,Q}\,
\operatorname{Ch}_m\bigl(x,\mathcal G(\eta_{\psi,Q},\ell_Q(\psi);\cdot)\bigr)
\le
\operatorname{Ch}_m\bigl(x,\operatorname{GJ}(d,\chi_d;\cdot)\bigr),
\]
where \(\mathcal B_Q,\Psi_Q,a_{\psi,Q},\eta_{\psi,Q},\ell_Q\) are the corresponding fields of the core \(Q\), and \(\mathbb P\) denotes the set of primes.

Then the Riemann Hypothesis holds, in the usual sense that every nontrivial zero of the Riemann zeta function has real part \(1/2\).
