---
module: "src/Formalism/HalfLinks/Statement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is a statement and data-definition file for a proposed “half-links” route to the Riemann hypothesis. Its central formal objects are the propositions named `HalfCore`, `HalfToZeta`, `RiemannHypothesisOfHalfLinks`, `HalfWindow`, `Conflict1`, and `Conflict2`; the module defines the elaborate finite-group, character, Chebyshev-average, and size-window data that these propositions quantify over. It does not prove the global implications here: the named implications and window/conflict assertions are propositions, while the structures record the inequalities and compatibilities that later arguments would use. The central idea is to package a finite abelian host group with a nontrivial involutive element, a finite set of odd characters, a decomposition of a counting function, a Frobenius map, and a bad-prime set, then compare a Chebyshev weighted average of a zeta-type function with a character-weighted sum built from the host data. Half-size and half-window hypotheses impose the arithmetic ranges under which these estimates are intended to be applied.

We use the following conventions. \(\mathbb P\) is the set of primes. \(\Lambda\) is the von Mangoldt function, with \(\Lambda(n)=\log p\) when \(n\) is a positive power of a prime \(p\), and \(\Lambda(n)=0\) otherwise. \(\operatorname{lpf}(n)\) denotes the least prime factor of \(n\), with the value \(1\) at \(n=1\). \(\lfloor y\rfloor\) and \(\lceil y\rceil\) are the natural floor and ceiling of a real number \(y\). \(\operatorname{Re}\) denotes real part, and \(\gamma\) is the Euler–Mascheroni constant. Define the Chebyshev-type prime-power sum
\[
S_z(y)=\sum_{1\le n\le\lfloor y\rfloor}\Lambda(n)\left(\frac{y}{n}-1\right),
\]
and set
\[
G_z(y)=S_z(y)-y\log y+(1+\gamma)y.
\]
For a natural number \(M\) and index \(J\in\{0,\dots,M-1\}\), define the Chebyshev node
\[
\operatorname{chebNode}(M,J)=\sin^2\!\left(\frac{(2(J+1)-1)\pi}{4M}\right).
\]
For a real \(\xi\) and a function \(\phi:\mathbb R\to\mathbb R\), the uniform Chebyshev weighted average is
\[
\operatorname{ChebAvg}(M,\xi,\phi)
=
\sum_{J=0}^{M-1}\frac{1}{M}\cdot\frac{\xi}{\xi/\operatorname{chebNode}(M,J)}\,\phi\!\left(\frac{\xi}{\operatorname{chebNode}(M,J)}\right).
\]
All finite sums over natural numbers are over the displayed finite interval or finite set.

## 1. Galois and character data

<!-- lean: Formalism.CMTypeGaloisData.Gal3 -->
**Definition 1 (Galois group).** Let
\[
\mathcal G=\mathbb Z^\times\times\mathbb Z^\times\times\mathbb Z^\times,
\]
where \(\mathbb Z^\times=\{\pm1\}\). Thus \(\mathcal G\) is the elementary abelian group of order \(8\).

<!-- lean: Formalism.CMTypeGaloisData.cc -->
**Definition 2 (Complex-conjugation involution).** Let \(\mathbf c=(-1,-1,-1)\in\mathcal G\).

<!-- lean: Formalism.CMTypeGaloisData.IsCMType3 -->
**Definition 3 (CM type).** A finite set \(\Phi\subseteq\mathcal G\) is a CM type if \(1\in\Phi\) and, for every \(s\in\mathcal G\),
\[
s\in\Phi \quad\Longleftrightarrow\quad \mathbf c s\notin\Phi.
\]

<!-- lean: Formalism.CMTypeGaloisData.oppType -->
**Definition 4 (Opposite type).** For a finite set \(\Phi\subseteq\mathcal G\), its opposite type is
\[
\Phi^{\mathrm{opp}}=\{1\}\cup\{\mathbf c s: s\in\Phi\setminus\{1\}\}.
\]

<!-- lean: Formalism.CMTypeGaloisData.oddSet -->
**Definition 5 (Odd index sets).** For \(i\in\{0,1,2,3\}\), define
\[
O_0=\{0\},\qquad O_1=\{1\},\qquad O_2=\{2\},\qquad O_3=\{0,1,2\}.
\]

<!-- lean: Formalism.CMTypeGaloisData.oddChar -->
**Definition 6 (Odd characters).** For \(i\in\{0,1,2,3\}\) and \(g=(g_0,g_1,g_2)\in\mathcal G\), define
\[
\omega_i(g)=\prod_{j\in O_i} g_j\in\{\pm1\}.
\]
Thus \(\omega_0(g)=g_0\), \(\omega_1(g)=g_1\), \(\omega_2(g)=g_2\), and \(\omega_3(g)=g_0g_1g_2\).

<!-- lean: Formalism.CMTypeGaloisData.frob -->
**Definition 7 (Global Frobenius vector).** Let \(\vec\chi=(\chi_0,\chi_1,\chi_2,\chi_3)\) with each \(\chi_i:\mathbb N\to\mathbb R\). Define \(\operatorname{frob}_{\vec\chi}(n)=(\sigma_0,\sigma_1,\sigma_2)\in\mathcal G\) by
\[
\sigma_i=
\begin{cases}
-1,&\chi_i(n)=-1,\\
1,&\chi_i(n)\ne -1,
\end{cases}
\qquad i=0,1,2.
\]
The fourth component \(\chi_3\) is not used in this Frobenius vector.

<!-- lean: Formalism.CMTypeGaloisData.Unram -->
**Definition 8 (Unramified character condition).** For \(\vec\chi=(\chi_0,\chi_1,\chi_2,\chi_3)\) and a real \(X_{\mathrm{unr}}\), the assertion \(\operatorname{Unram}(\vec\chi,X_{\mathrm{unr}})\) means that for every natural \(n\) with
\[
1\le n\le X_{\mathrm{unr}},\qquad \Lambda(n)\ne0,
\]
one has \(\chi_i(n)\in\{\pm1\}\) for \(i=0,1,2\), and
\[
\chi_3(n)=\chi_0(n)\chi_1(n)\chi_2(n).
\]

<!-- lean: Formalism.CMTypeGaloisData.AT -->
**Definition 9 (Arithmetic sum \(AT\)).** For \(\vec\chi=(\chi_0,\chi_1,\chi_2,\chi_3)\), a finite set \(\Psi\subseteq\mathcal G\), and a real \(y\), define
\[
\operatorname{AT}_{\vec\chi}(\Psi,y)
=
\sum_{\substack{1\le n\le \lfloor y\rfloor\\ \operatorname{frob}_{\vec\chi}(n)\notin\Psi}}
\Lambda(n)\left(\frac{y}{n}-1\right).
\]

<!-- lean: Formalism.CMTypeGaloisData.Schi4 -->
**Definition 10 (Four-character zeta sum).** For a real sequence \(\varrho:\mathbb N\to\mathbb R\) and a real \(y\), define
\[
S_4(\varrho,y)
=
\sum_{1\le n\le \lfloor y\rfloor}
\Lambda(n)\varrho(n)\left(\frac{y}{n}-1\right).
\]

<!-- lean: Formalism.CMTypeGaloisData.Gch -->
**Definition 11 (Zeta sum with additive term).** For \(\varrho:\mathbb N\to\mathbb R\), a real \(\lambda_{\mathrm{gch}}\), and a real \(y\), define
\[
\operatorname{Gch}(\varrho,\lambda_{\mathrm{gch}},y)=S_4(\varrho,y)+y\lambda_{\mathrm{gch}}.
\]
Equivalently, \(\operatorname{Gch}(\varrho,\lambda_{\mathrm{gch}})\) is the function \(y\mapsto S_4(\varrho,y)+y\lambda_{\mathrm{gch}}\).

## 2. Half-r data and auxiliary counting functions

<!-- lean: Formalism.CMTypeGaloisData.tp -->
**Definition 12 (Prime tail term).** For real numbers \(\xi,\epsilon,B\), natural numbers \(K,p\), and a function \(R:\mathbb N\to\mathbb N\), define
\[
\operatorname{tp}(\xi,\epsilon,B,K,R,p)
=
\frac{\xi B}{p^{2R(p)}}+
\xi^\epsilon\left(K+\frac{\xi B}{pK}\right).
\]

<!-- lean: Formalism.CMTypeGaloisData.classC -->
**Definition 13 (Class function).** For real numbers \(\xi,\epsilon,B,Y_0\), natural numbers \(M,K\), a finite set \(\mathcal P\subseteq\mathbb N\), functions \(\kappa:\mathbb N\to\mathbb R\) and \(R:\mathbb N\to\mathbb N\), define
\[
\operatorname{classC}(\xi,\epsilon,B,M,K,\mathcal P,\kappa,R,Y_0)
=
\sum_{p\in\mathcal P}
\log p\left(
\frac{\operatorname{tp}(\xi,\epsilon,B,K,R,p)}{B}
+
\xi^\epsilon M\kappa(p)\frac{\xi}{p}
\right)
+
\sum_{\substack{p\in\mathcal P\\ p\le Y_0}}
R(p)\log p.
\]

<!-- lean: Formalism.CMTypeGaloisData.HrData -->
**Structure 1 (Half-r data).** Let \(\Theta,\mathcal E,\Xi_{\mathrm{hr}},X_{\mathrm{hr}}\) be real numbers and let \(M_{\mathrm{hr}}\) be a natural number. A half-r datum consists of:
- a finite set \(\mathcal P_{\mathrm{hr}}\subseteq\mathbb N\);
- a function \(\kappa_{\mathrm{hr}}:\mathbb N\to\mathbb R\);
- a function \(R_{\mathrm{hr}}:\mathbb N\to\mathbb N\);

subject to the following conditions:
1. every \(p\in\mathcal P_{\mathrm{hr}}\) is prime;
2. every \(p\in\mathcal P_{\mathrm{hr}}\) satisfies \(p\le X_{\mathrm{hr}}\);
3. every \(p\in\mathcal P_{\mathrm{hr}}\) satisfies \(0\le\kappa_{\mathrm{hr}}(p)\);
4. \[
\sum_{p\in\mathcal P_{\mathrm{hr}}}
\frac{\kappa_{\mathrm{hr}}(p)\log p}{p}
\le
\frac{\Xi_{\mathrm{hr}}^{\Theta-1-\mathcal E}}{M_{\mathrm{hr}}};
\]
5. every \(p\in\mathcal P_{\mathrm{hr}}\) satisfies \(1\le R_{\mathrm{hr}}(p)\);
6. every \(p\in\mathcal P_{\mathrm{hr}}\) satisfies \(R_{\mathrm{hr}}(p)\le \Xi_{\mathrm{hr}}^{\mathcal E}\);
7. for every \(p\in\mathcal P_{\mathrm{hr}}\), if \(p\le \Xi_{\mathrm{hr}}^{1-\Theta}\), then
\[
\Xi_{\mathrm{hr}}^{1-\Theta}\Xi_{\mathrm{hr}}^{1-\Theta}
\le
p^{2R_{\mathrm{hr}}(p)};
\]
8. for every \(p\in\mathcal P_{\mathrm{hr}}\), if \(\Xi_{\mathrm{hr}}^{1-\Theta}<p\), then \(R_{\mathrm{hr}}(p)=1\).

<!-- lean: Formalism.CMTypeGaloisData.HrData.Pc -->
**Definition 14 (Half-r prime set).** For a half-r datum \(H_{\mathrm{hr}}\), let \(\mathcal P(H_{\mathrm{hr}})\) denote its finite set of primes.

<!-- lean: Formalism.CMTypeGaloisData.HrData.κ -->
**Definition 15 (Half-r weights).** For a half-r datum \(H_{\mathrm{hr}}\), let \(\kappa(H_{\mathrm{hr}}):\mathbb N\to\mathbb R\) denote its real weight function.

<!-- lean: Formalism.CMTypeGaloisData.HrData.r -->
**Definition 16 (Half-r exponent function).** For a half-r datum \(H_{\mathrm{hr}}\), let \(R(H_{\mathrm{hr}}):\mathbb N\to\mathbb N\) denote its integer-valued exponent function.

<!-- lean: Formalism.CMTypeGaloisData.HrData.Pc_prime -->
**Lemma 1 (Half-r primes are prime).** For every half-r datum \(H_{\mathrm{hr}}\) and every \(p\in\mathcal P(H_{\mathrm{hr}})\), the natural number \(p\) is prime.

<!-- lean: Formalism.CMTypeGaloisData.HrData.Pc_le -->
**Lemma 2 (Half-r primes are bounded).** For every half-r datum \(H_{\mathrm{hr}}\) and every \(p\in\mathcal P(H_{\mathrm{hr}})\), one has \(p\le X_{\mathrm{hr}}\).

<!-- lean: Formalism.CMTypeGaloisData.HrData.κ_nonneg -->
**Lemma 3 (Nonnegative half-r weights).** For every half-r datum \(H_{\mathrm{hr}}\) and every \(p\in\mathcal P(H_{\mathrm{hr}})\), one has \(0\le\kappa(H_{\mathrm{hr}})(p)\).

<!-- lean: Formalism.CMTypeGaloisData.HrData.κ_sum -->
**Lemma 4 (Half-r weight sum bound).** For every half-r datum \(H_{\mathrm{hr}}\),
\[
\sum_{p\in\mathcal P(H_{\mathrm{hr}})}
\frac{\kappa(H_{\mathrm{hr}})(p)\log p}{p}
\le
\frac{\Xi_{\mathrm{hr}}^{\Theta-1-\mathcal E}}{M_{\mathrm{hr}}}.
\]

<!-- lean: Formalism.CMTypeGaloisData.HrData.r_pos -->
**Lemma 5 (Half-r exponents are positive).** For every half-r datum \(H_{\mathrm{hr}}\) and every \(p\in\mathcal P(H_{\mathrm{hr}})\), one has \(1\le R(H_{\mathrm{hr}})(p)\).

<!-- lean: Formalism.CMTypeGaloisData.HrData.r_le -->
**Lemma 6 (Half-r exponents are small).** For every half-r datum \(H_{\mathrm{hr}}\) and every \(p\in\mathcal P(H_{\mathrm{hr}})\),
\[
R(H_{\mathrm{hr}})(p)\le \Xi_{\mathrm{hr}}^{\mathcal E}.
\]

<!-- lean: Formalism.CMTypeGaloisData.HrData.r_small -->
**Lemma 7 (Small-prime half-r inequality).** For every half-r datum \(H_{\mathrm{hr}}\) and every \(p\in\mathcal P(H_{\mathrm{hr}})\), if
\[
p\le \Xi_{\mathrm{hr}}^{1-\Theta},
\]
then
\[
\Xi_{\mathrm{hr}}^{1-\Theta}\Xi_{\mathrm{hr}}^{1-\Theta}
\le
p^{2R(H_{\mathrm{hr}})(p)}.
\]

<!-- lean: Formalism.CMTypeGaloisData.HrData.r_large -->
**Lemma 8 (Large-prime half-r equality).** For every half-r datum \(H_{\mathrm{hr}}\) and every \(p\in\mathcal P(H_{\mathrm{hr}})\), if
\[
\Xi_{\mathrm{hr}}^{1-\Theta}<p,
\]
then \(R(H_{\mathrm{hr}})(p)=1\).

<!-- lean: Formalism.CMTypeGaloisData.ATg -->
**Definition 17 (General arithmetic sum).** Let \(G\) be a set, \(F:\mathbb N\to G\), \(\mathcal B\subseteq\mathbb N\) finite, \(\Psi\subseteq G\) finite, and \(y\in\mathbb R\). Define
\[
\operatorname{ATg}_{F}(\mathcal B,\Psi,y)
=
\sum_{\substack{1\le n\le \lfloor y\rfloor\\ \operatorname{lpf}(n)\notin\mathcal B,\ F(n)\notin\Psi}}
\Lambda(n)\left(\frac{y}{n}-1\right).
\]

## 3. Host-size data

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData -->
**Structure 2 (Host-size data).** Let \(G\) be a finite abelian group and let \(X_{\mathrm{host}}\) be a real number. Host-size data for \((G,X_{\mathrm{host}})\) consists of:
- an element \(c_{\mathrm{host}}\in G\) with \(c_{\mathrm{host}}\ne1\) and \(c_{\mathrm{host}}c_{\mathrm{host}}=1\);
- a natural number \(N_{\mathrm{host}}\);
- a map \(\mathcal T_{\mathrm{host}}:\{0,\dots,N_{\mathrm{host}}-1\}\to\mathcal P_{\mathrm{fin}}(G)\);
- for every \(t\in\{0,\dots,N_{\mathrm{host}}-1\}\) and every \(s\in G\),
\[
s\in\mathcal T_{\mathrm{host}}(t)
\quad\Longleftrightarrow\quad
c_{\mathrm{host}}s\notin\mathcal T_{\mathrm{host}}(t);
\]
- a function \(w_{\mathrm{host}}:\{0,\dots,N_{\mathrm{host}}-1\}\to\mathbb R\) with \(w_{\mathrm{host}}(t)\ge0\) for all \(t\) and
\[
\sum_{t=0}^{N_{\mathrm{host}}-1} w_{\mathrm{host}}(t)=2;
\]
- a finite set \(\mathcal C_{\mathrm{host}}\) of multiplicative characters \(\psi:G\to\mathbb C^\times\), with \(\psi(c_{\mathrm{host}})=-1\) for every \(\psi\in\mathcal C_{\mathrm{host}}\);
- a real coefficient function \(\operatorname{coef}_{\mathrm{host}}\) on multiplicative characters \(G\to\mathbb C^\times\), such that for every \(s\in G\),
\[
\sum_{t=0}^{N_{\mathrm{host}}-1}
w_{\mathrm{host}}(t)\mathbf 1_{s\notin\mathcal T_{\mathrm{host}}(t)}
=
1-
\sum_{\psi\in\mathcal C_{\mathrm{host}}}
\operatorname{coef}_{\mathrm{host}}(\psi)\operatorname{Re}(\psi(s));
\]
- a finite bad set \(\mathcal B_{\mathrm{host}}\subseteq\mathbb N\);
- a Frobenius map \(\operatorname{Fr}_{\mathrm{host}}:\mathbb N\to G\);
- a character-value function \(\chi_{\mathrm{host}}\) assigning to each multiplicative character \(\psi:G\to\mathbb C^\times\) and natural \(n\) a real number \(\chi_{\mathrm{host}}(\psi,n)\), such that for all \(n\) with
\[
1\le n\le X_{\mathrm{host}},\qquad \Lambda(n)\ne0,
\]
and all \(\psi\in\mathcal C_{\mathrm{host}}\),
\[
\chi_{\mathrm{host}}(\psi,n)
=
\begin{cases}
0,&\operatorname{lpf}(n)\in\mathcal B_{\mathrm{host}},\\
\operatorname{Re}\!\left(\psi(\operatorname{Fr}_{\mathrm{host}}(n))\right),&\operatorname{lpf}(n)\notin\mathcal B_{\mathrm{host}}.
\end{cases}
\]

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.c -->
**Definition 18 (Host involution).** For host-size data \(H\), let \(c(H)\in G\) denote its involutive element \(c_{\mathrm{host}}\).

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.nT -->
**Definition 19 (Number of host types).** For host-size data \(H\), let \(N(H)\in\mathbb N\) denote its number of types.

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.types -->
**Definition 20 (Host types).** For host-size data \(H\), let \(\mathcal T(H)(t)\subseteq G\) denote the type indexed by \(t\in\{0,\dots,N(H)-1\}\).

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.w -->
**Definition 21 (Host weights).** For host-size data \(H\), let \(w(H)(t)\) denote the real weight \(w_{\mathrm{host}}(t)\) of the type indexed by \(t\).

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.chars -->
**Definition 22 (Host characters).** For host-size data \(H\), let \(\mathcal C(H)\) denote its finite set of multiplicative characters \(G\to\mathbb C^\times\).

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.coef -->
**Definition 23 (Character coefficients).** For host-size data \(H\), let \(\operatorname{coef}(H)(\psi)\) denote the real coefficient \(\operatorname{coef}_{\mathrm{host}}(\psi)\) of a multiplicative character \(\psi\).

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.Bad -->
**Definition 24 (Bad-prime set).** For host-size data \(H\), let \(\mathcal B(H)\subseteq\mathbb N\) denote its finite bad-prime set.

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.frob -->
**Definition 25 (Host Frobenius map).** For host-size data \(H\), let \(\operatorname{Fr}(H):\mathbb N\to G\) denote its Frobenius map.

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.chi -->
**Definition 26 (Host character values).** For host-size data \(H\), let \(\chi(H)(\psi,n)\) denote the real character value \(\chi_{\mathrm{host}}(\psi,n)\) at \(\psi\) and \(n\).

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.c_ne -->
**Lemma 9 (Host involution is nontrivial).** For every host-size datum \(H\), \(c(H)\ne1\).

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.c_sq -->
**Lemma 10 (Host involution squares to the identity).** For every host-size datum \(H\), \(c(H)c(H)=1\).

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.cm -->
**Lemma 11 (Type complementation).** For every host-size datum \(H\), every type index \(t\), and every \(s\in G\),
\[
s\in\mathcal T(H)(t)
\quad\Longleftrightarrow\quad
c(H)s\notin\mathcal T(H)(t).
\]

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.w_nonneg -->
**Lemma 12 (Host weights are nonnegative).** For every host-size datum \(H\) and every type index \(t\), \(0\le w(H)(t)\).

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.w_sum -->
**Lemma 13 (Host weights sum to two).** For every host-size datum \(H\),
\[
\sum_{t=0}^{N(H)-1} w(H)(t)=2.
\]

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.odd -->
**Lemma 14 (Host characters are odd).** For every host-size datum \(H\) and every \(\psi\in\mathcal C(H)\), \(\psi(c(H))=-1\).

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.decomp -->
**Lemma 15 (Host decomposition identity).** For every host-size datum \(H\) and every \(s\in G\),
\[
\sum_{t=0}^{N(H)-1}
w(H)(t)\mathbf 1_{s\notin\mathcal T(H)(t)}
=
1-
\sum_{\psi\in\mathcal C(H)}
\operatorname{coef}(H)(\psi)\operatorname{Re}(\psi(s)).
\]

<!-- lean: Formalism.CMTypeGaloisData.HostSizeData.unram -->
**Lemma 16 (Host unramified values).** For every host-size datum \(H\), every natural \(n\) with \(1\le n\le X_{\mathrm{host}}\) and \(\Lambda(n)\ne0\), and every \(\psi\in\mathcal C(H)\),
\[
\chi(H)(\psi,n)
=
\begin{cases}
0,&\operatorname{lpf}(n)\in\mathcal B(H),\\
\operatorname{Re}\!\left(\psi(\operatorname{Fr}(H)(n))\right),&\operatorname{lpf}(n)\notin\mathcal B(H).
\end{cases}
\]

## 4. Half-links core data

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore -->
**Structure 3 (Half-links core).** Let \(G\) be a finite abelian group. Let
\[
C_{\mathrm{core}},\epsilon_{\mathrm{core}},\Theta_{\mathrm{core}},\xi_{\mathrm{core}},B_{\mathrm{core}},D_{\mathrm{core}}
\]
be real parameters and let \(M_{\mathrm{core}},K_{\mathrm{core}},F_{\mathrm{core}}\) be natural parameters. A half-links core datum consists of:
- a host-size datum \(H_{\mathrm{host}}\) for \(G\) at \(4\xi_{\mathrm{core}}M_{\mathrm{core}}^2\);
- a function \(\ell_{\mathrm{core}}\) from multiplicative characters \(G\to\mathbb C^\times\) to \(\mathbb R\);
- a finite set \(\mathcal Q_{\mathrm{core}}\subseteq\mathbb N\) with \(D_{\mathrm{core}}\le q\) for every \(q\in\mathcal Q_{\mathrm{core}}\) and
\[
|\mathcal Q_{\mathrm{core}}|\le \log D_{\mathrm{core}};
\]
- a real number \(L_{0,\mathrm{core}}\) with
\[
0\le L_{0,\mathrm{core}}
\le 2(K_{\mathrm{core}}+2M_{\mathrm{core}})F_{\mathrm{core}}B_{\mathrm{core}};
\]
- real-valued functions
\[
\operatorname{top},\operatorname{low},\operatorname{cls},\operatorname{ram}:
\{0,\dots,M_{\mathrm{core}}-1\}\to\mathbb R;
\]
- for every \(j\in\{0,\dots,M_{\mathrm{core}}-1\}\), the inequality
\[
\begin{aligned}
&B_{\mathrm{core}}\operatorname{chebNode}(M_{\mathrm{core}},j)
\sum_{t=0}^{N(H_{\mathrm{host}})-1}
w(H_{\mathrm{host}})(t)\,
\operatorname{ATg}_{\operatorname{Fr}(H_{\mathrm{host}})}
\left(
\mathcal B(H_{\mathrm{host}}),
\mathcal T(H_{\mathrm{host}})(t),
\frac{\xi_{\mathrm{core}}}{\operatorname{chebNode}(M_{\mathrm{core}},j)}
\right)\\
&\le
\xi_{\mathrm{core}}B_{\mathrm{core}}
\left(
\log\frac{\xi_{\mathrm{core}}}{\operatorname{chebNode}(M_{\mathrm{core}},j)}
-1-\gamma
+
\sum_{\psi\in\mathcal C(H_{\mathrm{host}})}
\operatorname{coef}(H_{\mathrm{host}})(\psi)\ell_{\mathrm{core}}(\psi)
\right)
+
\operatorname{top}_j+\operatorname{low}_j+\operatorname{cls}_j+\operatorname{ram}_j;
\end{aligned}
\]
- the sum bound
\[
\sum_{j=0}^{M_{\mathrm{core}}-1}\operatorname{top}_j
\le
C_{\mathrm{core}}\xi_{\mathrm{core}}^{\epsilon_{\mathrm{core}}}
(M_{\mathrm{core}}B_{\mathrm{core}})
\left(
\frac{\xi_{\mathrm{core}}}{M_{\mathrm{core}}}
+
\frac{\xi_{\mathrm{core}}M_{\mathrm{core}}}{K_{\mathrm{core}}}
\right);
\]
- for every \(j\in\{0,\dots,M_{\mathrm{core}}-1\}\),
\[
\operatorname{low}_j
\le
C_{\mathrm{core}}\xi_{\mathrm{core}}^{\epsilon_{\mathrm{core}}}
F_{\mathrm{core}}M_{\mathrm{core}}B_{\mathrm{core}};
\]
- a half-r datum \(H_{\mathrm{hr}}\) with parameters
\[
\Theta_{\mathrm{core}},\epsilon_{\mathrm{core}},\xi_{\mathrm{core}},4\xi_{\mathrm{core}}M_{\mathrm{core}}^2,M_{\mathrm{core}};
\]
- the sum bound
\[
\sum_{j=0}^{M_{\mathrm{core}}-1}\operatorname{cls}_j
\le
C_{\mathrm{core}}\xi_{\mathrm{core}}^{\epsilon_{\mathrm{core}}}
(M_{\mathrm{core}}B_{\mathrm{core}})
\operatorname{classC}
\left(
\xi_{\mathrm{core}},\epsilon_{\mathrm{core}},B_{\mathrm{core}},
M_{\mathrm{core}},K_{\mathrm{core}},
\mathcal P(H_{\mathrm{hr}}),\kappa(H_{\mathrm{hr}}),R(H_{\mathrm{hr}}),
\xi_{\mathrm{core}}^{1-\Theta_{\mathrm{core}}}
\right);
\]
- for every \(j\in\{0,\dots,M_{\mathrm{core}}-1\}\),
\[
\operatorname{ram}_j
\le
\sum_{q\in\mathcal Q_{\mathrm{core}}}
\frac{
C_{\mathrm{core}}(\xi_{\mathrm{core}}B_{\mathrm{core}}+L_{0,\mathrm{core}})\log q
}{q-1}.
\]

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.host -->
**Definition 27 (Underlying host data).** For a half-links core datum \(H\), let \(H_{\mathrm{host}}(H)\) denote its underlying host-size datum.

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.ell -->
**Definition 28 (Core character term).** For a half-links core datum \(H\), let \(\ell(H)\) denote its real-valued function on multiplicative characters.

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.ramP -->
**Definition 29 (Ramified prime set).** For a half-links core datum \(H\), let \(\mathcal Q(H)\subseteq\mathbb N\) denote its finite set of ramified primes.

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.L0 -->
**Definition 30 (Initial length).** For a half-links core datum \(H\), let \(L_0(H)\in\mathbb R\) denote its initial length parameter.

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.top -->
**Definition 31 (Top error terms).** For a half-links core datum \(H\), let \(\operatorname{top}(H)_j\) denote the top error term at index \(j\).

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.low -->
**Definition 32 (Low error terms).** For a half-links core datum \(H\), let \(\operatorname{low}(H)_j\) denote the low error term at index \(j\).

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.cls -->
**Definition 33 (Class error terms).** For a half-links core datum \(H\), let \(\operatorname{cls}(H)_j\) denote the class error term at index \(j\).

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.ram -->
**Definition 34 (Ramified error terms).** For a half-links core datum \(H\), let \(\operatorname{ram}(H)_j\) denote the ramified error term at index \(j\).

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.hr -->
**Definition 35 (Half-r part of a core datum).** For a half-links core datum \(H\), let \(H_{\mathrm{hr}}(H)\) denote its half-r datum.

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.ram_ge -->
**Lemma 17 (Ramified primes are large).** For every half-links core datum \(H\) and every \(q\in\mathcal Q(H)\),
\[
D_{\mathrm{core}}\le q.
\]

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.ram_card -->
**Lemma 18 (Ramified prime count).** For every half-links core datum \(H\),
\[
|\mathcal Q(H)|\le \log D_{\mathrm{core}}.
\]

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.initialLengthNonneg -->
**Lemma 19 (Initial length is nonnegative).** For every half-links core datum \(H\),
\[
0\le L_0(H).
\]

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.initialLengthLe -->
**Lemma 20 (Initial length bound).** For every half-links core datum \(H\),
\[
L_0(H)\le 2(K_{\mathrm{core}}+2M_{\mathrm{core}})F_{\mathrm{core}}B_{\mathrm{core}}.
\]

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.lift -->
**Lemma 21 (Core lifting inequality).** For every half-links core datum \(H\) and every \(j\in\{0,\dots,M_{\mathrm{core}}-1\}\), the inequality displayed in the definition of the core datum holds:
\[
\begin{aligned}
&B_{\mathrm{core}}\operatorname{chebNode}(M_{\mathrm{core}},j)
\sum_{t=0}^{N(H_{\mathrm{host}}(H))-1}
w(H_{\mathrm{host}}(H))(t)\,
\operatorname{ATg}_{\operatorname{Fr}(H_{\mathrm{host}}(H))}
\left(
\mathcal B(H_{\mathrm{host}}(H)),
\mathcal T(H_{\mathrm{host}}(H))(t),
\frac{\xi_{\mathrm{core}}}{\operatorname{chebNode}(M_{\mathrm{core}},j)}
\right)\\
&\le
\xi_{\mathrm{core}}B_{\mathrm{core}}
\left(
\log\frac{\xi_{\mathrm{core}}}{\operatorname{chebNode}(M_{\mathrm{core}},j)}
-1-\gamma
+
\sum_{\psi\in\mathcal C(H_{\mathrm{host}}(H))}
\operatorname{coef}(H_{\mathrm{host}}(H))(\psi)\ell(H)(\psi)
\right)
+
\operatorname{top}(H)_j+\operatorname{low}(H)_j+\operatorname{cls}(H)_j+\operatorname{ram}(H)_j.
\end{aligned}
\]

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.top_le -->
**Lemma 22 (Top-term sum bound).** For every half-links core datum \(H\),
\[
\sum_{j=0}^{M_{\mathrm{core}}-1}\operatorname{top}(H)_j
\le
C_{\mathrm{core}}\xi_{\mathrm{core}}^{\epsilon_{\mathrm{core}}}
(M_{\mathrm{core}}B_{\mathrm{core}})
\left(
\frac{\xi_{\mathrm{core}}}{M_{\mathrm{core}}}
+
\frac{\xi_{\mathrm{core}}M_{\mathrm{core}}}{K_{\mathrm{core}}}
\right).
\]

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.div -->
**Lemma 23 (Low-term bound).** For every half-links core datum \(H\) and every \(j\in\{0,\dots,M_{\mathrm{core}}-1\}\),
\[
\operatorname{low}(H)_j
\le
C_{\mathrm{core}}\xi_{\mathrm{core}}^{\epsilon_{\mathrm{core}}}
F_{\mathrm{core}}M_{\mathrm{core}}B_{\mathrm{core}}.
\]

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.cls_le -->
**Lemma 24 (Class-term sum bound).** For every half-links core datum \(H\),
\[
\sum_{j=0}^{M_{\mathrm{core}}-1}\operatorname{cls}(H)_j
\le
C_{\mathrm{core}}\xi_{\mathrm{core}}^{\epsilon_{\mathrm{core}}}
(M_{\mathrm{core}}B_{\mathrm{core}})
\operatorname{classC}
\left(
\xi_{\mathrm{core}},\epsilon_{\mathrm{core}},B_{\mathrm{core}},
M_{\mathrm{core}},K_{\mathrm{core}},
\mathcal P(H_{\mathrm{hr}}(H)),\kappa(H_{\mathrm{hr}}(H)),R(H_{\mathrm{hr}}(H)),
\xi_{\mathrm{core}}^{1-\Theta_{\mathrm{core}}}
\right).
\]

<!-- lean: Formalism.CMTypeGaloisData.HalfLinksCore.ram_le -->
**Lemma 25 (Ramified-term bound).** For every half-links core datum \(H\) and every \(j\in\{0,\dots,M_{\mathrm{core}}-1\}\),
\[
\operatorname{ram}(H)_j
\le
\sum_{q\in\mathcal Q(H)}
\frac{
C_{\mathrm{core}}(\xi_{\mathrm{core}}B_{\mathrm{core}}+L_0(H))\log q
}{q-1}.
\]

## 5. Half-links, size conditions, and global propositions

<!-- lean: Formalism.CMTypeGaloisData.HalfLinks -->
**Structure 4 (Half-links datum).** A half-links datum is a half-links core datum together with the additional Landau-type estimate
\[
\sum_{\psi\in\mathcal C(H_{\mathrm{host}})}
\operatorname{coef}(H_{\mathrm{host}})(\psi)
\operatorname{ChebAvg}
\left(
M_{\mathrm{core}},\xi_{\mathrm{core}},
\operatorname{Gch}\bigl(\chi(H_{\mathrm{host}})(\psi),\ell(\psi)\bigr)
\right)
\le
C_{\mathrm{core}}\sqrt{\xi_{\mathrm{core}}\log\xi_{\mathrm{core}}}
(\log D_{\mathrm{core}})^2.
\]
Here \(\operatorname{Gch}\bigl(\chi(H_{\mathrm{host}})(\psi),\ell(\psi)\bigr)\) denotes the function
\[
y\mapsto S_4\bigl(\chi(H_{\mathrm{host}})(\psi),y\bigr)+y\ell(\psi).
\]

<!-- lean: Formalism.CMTypeGaloisData.HalfLinks.landau -->
**Lemma 26 (Landau estimate).** For every half-links datum \(H\), the Landau-type inequality displayed in the definition of the half-links datum holds.

<!-- lean: Formalism.CMTypeGaloisData.HalfLinks.toHalfLinksCore -->
**Definition 36 (Forgetful map to the core).** Every half-links datum determines a half-links core datum by forgetting the additional Landau estimate and keeping the underlying host, character term, ramified set, initial length, top, low, class, ramified error terms, and half-r datum unchanged.

<!-- lean: Formalism.CMTypeGaloisData.HalfSize -->
**Definition 37 (Half-size condition).** For real numbers \(\Theta_{\mathrm{sz}},\mathcal E_{\mathrm{sz}},K_{\mathrm{sz}},\xi_{\mathrm{sz}},B_{\mathrm{sz}},D_{\mathrm{sz}}\) and natural numbers \(M_{\mathrm{sz}},K_{\mathrm{sz,int}},F_{\mathrm{sz}}\), the predicate \(\operatorname{HalfSize}\) holds when
\[
\begin{gathered}
0<M_{\mathrm{sz}},\qquad 0<K_{\mathrm{sz,int}},\qquad 0<B_{\mathrm{sz}},\\
\xi_{\mathrm{sz}}^{1-\Theta_{\mathrm{sz}}}\le M_{\mathrm{sz}},\qquad
M_{\mathrm{sz}}\le \xi_{\mathrm{sz}},\qquad
\xi_{\mathrm{sz}}M_{\mathrm{sz}}\le K_{\mathrm{sz}}\xi_{\mathrm{sz}}^{\Theta_{\mathrm{sz}}}K_{\mathrm{sz,int}},\\
K_{\mathrm{sz,int}}\le \xi_{\mathrm{sz}}^2,\qquad
F_{\mathrm{sz}}M_{\mathrm{sz}}\le K_{\mathrm{sz}}\xi_{\mathrm{sz}}^{\Theta_{\mathrm{sz}}+\mathcal E_{\mathrm{sz}}},\qquad
F_{\mathrm{sz}}\le \xi_{\mathrm{sz}},\\
\xi_{\mathrm{sz}}^4K_{\mathrm{sz,int}}\le B_{\mathrm{sz}},\qquad
\xi_{\mathrm{sz}}^4\le D_{\mathrm{sz}},\qquad
\log D_{\mathrm{sz}}\le \xi_{\mathrm{sz}}^{\mathcal E_{\mathrm{sz}}}.
\end{gathered}
\]

<!-- lean: Formalism.CMTypeGaloisData.HalfCore -->
**Definition 38 (Half-core proposition).** The proposition \(\operatorname{HalfCore}\) asserts the following. For all real \(\Theta_{\mathrm{HC}},\mathcal E_{\mathrm{HC}},C_{\mathrm{HC}},K_{\mathrm{HC}}\) with
\[
\frac12\le \Theta_{\mathrm{HC}}<1,\qquad 0<\mathcal E_{\mathrm{HC}},\qquad 1\le C_{\mathrm{HC}},
\]
there exist real \(K'_{\mathrm{HC}}\) and \(\xi_{0,\mathrm{HC}}\) such that for every real \(\xi_{\mathrm{HC}}\ge \xi_{0,\mathrm{HC}}\), every finite abelian group \(G\), every natural \(M_{\mathrm{HC}},K_{\mathrm{HC,int}},F_{\mathrm{HC}}\), and every real \(B_{\mathrm{HC}},D_{\mathrm{HC}}\), if
\[
\operatorname{HalfSize}(\Theta_{\mathrm{HC}},\mathcal E_{\mathrm{HC}},K_{\mathrm{HC}},\xi_{\mathrm{HC}},B_{\mathrm{HC}},D_{\mathrm{HC}},M_{\mathrm{HC}},K_{\mathrm{HC,int}},F_{\mathrm{HC}})
\]
holds and if \(H\) is a half-links core datum for \(G\) with parameters
\[
C_{\mathrm{HC}},\mathcal E_{\mathrm{HC}},\Theta_{\mathrm{HC}},\xi_{\mathrm{HC}},B_{\mathrm{HC}},D_{\mathrm{HC}},M_{\mathrm{HC}},K_{\mathrm{HC,int}},F_{\mathrm{HC}},
\]
and if
\[
2\xi_{\mathrm{HC}}
\sum_{\substack{p\in\mathcal B(H_{\mathrm{host}}(H))\\ p\in\mathbb P}}
\frac{\log p}{p}
\le
K_{\mathrm{HC}}\xi_{\mathrm{HC}}^{\Theta_{\mathrm{HC}}+\mathcal E_{\mathrm{HC}}},
\]
then
\[
\begin{aligned}
&\operatorname{ChebAvg}(M_{\mathrm{HC}},\xi_{\mathrm{HC}},G_z)\\
&\quad -
\sum_{\psi\in\mathcal C(H_{\mathrm{host}}(H))}
\operatorname{coef}(H_{\mathrm{host}}(H))(\psi)
\operatorname{ChebAvg}
\left(
M_{\mathrm{HC}},\xi_{\mathrm{HC}},
\operatorname{Gch}\bigl(\chi(H_{\mathrm{host}}(H))(\psi),\ell(H)(\psi)\bigr)
\right)\\
&\le
K'_{\mathrm{HC}}\xi_{\mathrm{HC}}^{\Theta_{\mathrm{HC}}+3\mathcal E_{\mathrm{HC}}}.
\end{aligned}
\]

<!-- lean: Formalism.CMTypeGaloisData.HalfToZeta -->
**Definition 39 (Half-to-zeta implication).** The proposition \(\operatorname{HalfToZeta}\) asserts the following. For every real \(\Theta_{\mathrm{HZ}}\) with
\[
\frac12\le \Theta_{\mathrm{HZ}}<1,
\]
if for every real \(\mathcal E_{\mathrm{HZ}}>0\) there exist real \(C_{\mathrm{HZ}},K_{\mathrm{HZ}},\xi_{0,\mathrm{HZ}}\) with \(1\le C_{\mathrm{HZ}}\) such that for every real \(\xi_{\mathrm{HZ}}\ge \xi_{0,\mathrm{HZ}}\) there exist a finite abelian group \(G\), natural numbers \(M_{\mathrm{HZ}},K_{\mathrm{HZ,int}},F_{\mathrm{HZ}}\), real numbers \(B_{\mathrm{HZ}},D_{\mathrm{HZ}}\), a half-size condition
\[
\operatorname{HalfSize}(\Theta_{\mathrm{HZ}},\mathcal E_{\mathrm{HZ}},K_{\mathrm{HZ}},\xi_{\mathrm{HZ}},B_{\mathrm{HZ}},D_{\mathrm{HZ}},M_{\mathrm{HZ}},K_{\mathrm{HZ,int}},F_{\mathrm{HZ}}),
\]
and a half-links datum \(H\) for \(G\) with parameters
\[
C_{\mathrm{HZ}},\mathcal E_{\mathrm{HZ}},\Theta_{\mathrm{HZ}},\xi_{\mathrm{HZ}},B_{\mathrm{HZ}},D_{\mathrm{HZ}},M_{\mathrm{HZ}},K_{\mathrm{HZ,int}},F_{\mathrm{HZ}},
\]
satisfying
\[
2\xi_{\mathrm{HZ}}
\sum_{\substack{p\in\mathcal B(H_{\mathrm{host}}(H))\\ p\in\mathbb P}}
\frac{\log p}{p}
\le
K_{\mathrm{HZ}}\xi_{\mathrm{HZ}}^{\Theta_{\mathrm{HZ}}+\mathcal E_{\mathrm{HZ}}},
\]
then for every complex number \(s\) with
\[
\Theta_{\mathrm{HZ}}<\operatorname{Re}(s),
\]
the Riemann zeta function satisfies \(\zeta(s)\ne0\).

<!-- lean: Formalism.CMTypeGaloisData.RiemannHypothesisOfHalfLinks -->
**Definition 40 (Riemann hypothesis from half-links).** The proposition \(\operatorname{RiemannHypothesisOfHalfLinks}\) asserts the following. If for every real \(\mathcal E_{\mathrm{RH}}>0\) there exist real \(C_{\mathrm{RH}},K_{\mathrm{RH}},\xi_{0,\mathrm{RH}}\) with \(1\le C_{\mathrm{RH}}\) such that for every real \(\xi_{\mathrm{RH}}\ge \xi_{0,\mathrm{RH}}\) there exist a finite abelian group \(G\), natural numbers \(M_{\mathrm{RH}},K_{\mathrm{RH,int}},F_{\mathrm{RH}}\), real numbers \(B_{\mathrm{RH}},D_{\mathrm{RH}}\), a half-size condition
\[
\operatorname{HalfSize}\left(\frac12,\mathcal E_{\mathrm{RH}},K_{\mathrm{RH}},\xi_{\mathrm{RH}},B_{\mathrm{RH}},D_{\mathrm{RH}},M_{\mathrm{RH}},K_{\mathrm{RH,int}},F_{\mathrm{RH}}\right),
\]
and a half-links datum \(H\) for \(G\) with parameters
\[
C_{\mathrm{RH}},\mathcal E_{\mathrm{RH}},\frac12,\xi_{\mathrm{RH}},B_{\mathrm{RH}},D_{\mathrm{RH}},M_{\mathrm{RH}},K_{\mathrm{RH,int}},F_{\mathrm{RH}},
\]
satisfying
\[
2\xi_{\mathrm{RH}}
\sum_{\substack{p\in\mathcal B(H_{\mathrm{host}}(H))\\ p\in\mathbb P}}
\frac{\log p}{p}
\le
K_{\mathrm{RH}}\xi_{\mathrm{RH}}^{1/2+\mathcal E_{\mathrm{RH}}},
\]
then the Riemann hypothesis holds: every nontrivial zero of \(\zeta\) has real part \(1/2\).

<!-- lean: Formalism.CMTypeGaloisData.HalfWindowAt -->
**Definition 41 (Half-window inequalities at a point).** For real
\[
C_{\mathrm{HW}},\mathcal E_{\mathrm{HW}},\xi_{\mathrm{HW}},b_{\mathrm{HW}},t_{\mathrm{HW}},N_{\mathrm{HW}},\eta_{\mathrm{HW}},D_{\mathrm{HW}}
\]
and natural
\[
M_{\mathrm{HW}},K_{\mathrm{HW}},F_{\mathrm{HW}},K_{0,\mathrm{HW}},
\]
the predicate \(\operatorname{HalfWindowAt}\) holds when all of the following inequalities hold:
\[
\begin{gathered}
C_{\mathrm{HW}}M_{\mathrm{HW}}^2\le K_{\mathrm{HW}},\\
\log b_{\mathrm{HW}}\le \xi_{\mathrm{HW}}^{\mathcal E_{\mathrm{HW}}},\\
K_{\mathrm{HW}}\frac{4\xi_{\mathrm{HW}}M_{\mathrm{HW}}^2}{M_{\mathrm{HW}}}\le b_{\mathrm{HW}},\\
\xi_{\mathrm{HW}}^{C_{\mathrm{HW}}}\le b_{\mathrm{HW}},\\
K_{\mathrm{HW}}(K_{0,\mathrm{HW}}N_{\mathrm{HW}})\le M_{\mathrm{HW}}b_{\mathrm{HW}},\\
0<N_{\mathrm{HW}},\qquad
t_{\mathrm{HW}}=\frac{b_{\mathrm{HW}}}{N_{\mathrm{HW}}},\qquad
K_{\mathrm{HW}}\le t_{\mathrm{HW}},\\
t_{\mathrm{HW}}^2F_{\mathrm{HW}}\log t_{\mathrm{HW}}
\le M_{\mathrm{HW}}b_{\mathrm{HW}}\xi_{\mathrm{HW}}^{\mathcal E_{\mathrm{HW}}},\\
C_{\mathrm{HW}}M_{\mathrm{HW}}K_{\mathrm{HW}}t_{\mathrm{HW}}\le \eta_{\mathrm{HW}},\qquad
2M_{\mathrm{HW}}t_{\mathrm{HW}}\le \eta_{\mathrm{HW}},\\
t_{\mathrm{HW}}\eta_{\mathrm{HW}}\le b_{\mathrm{HW}},\qquad
\frac{K_{\mathrm{HW}}K_{0,\mathrm{HW}}N_{\mathrm{HW}}}{M_{\mathrm{HW}}}\le b_{\mathrm{HW}},\\
b_{\mathrm{HW}}\le \frac{N_{\mathrm{HW}}^2}{M_{\mathrm{HW}}K_{\mathrm{HW}}},\qquad
K_{\mathrm{HW}}^2K_{0,\mathrm{HW}}\le N_{\mathrm{HW}},\\
\eta_{\mathrm{HW}}t_{\mathrm{HW}}K_{\mathrm{HW}}^{C_{\mathrm{HW}}}\le b_{\mathrm{HW}},\qquad
K_{\mathrm{HW}}^{C_{\mathrm{HW}}}\sqrt{b_{\mathrm{HW}}}\le \eta_{\mathrm{HW}},\\
\xi_{\mathrm{HW}}^{40}\le D_{\mathrm{HW}},\qquad
\log D_{\mathrm{HW}}\le \xi_{\mathrm{HW}}^{\mathcal E_{\mathrm{HW}}},\qquad
4\xi_{\mathrm{HW}}M_{\mathrm{HW}}^2<D_{\mathrm{HW}},\\
(8D_{\mathrm{HW}}^3)^{C_{\mathrm{HW}}}\le b_{\mathrm{HW}},\qquad
D_{\mathrm{HW}}^{C_{\mathrm{HW}}}\le b_{\mathrm{HW}}.
\end{gathered}
\]

<!-- lean: Formalism.CMTypeGaloisData.HalfWindow -->
**Definition 42 (Half-window proposition).** The proposition \(\operatorname{HalfWindow}\) asserts the following. For all real \(C_{\mathrm{Hwin}},\mathcal E_{\mathrm{Hwin}}\) with
\[
1\le C_{\mathrm{Hwin}},\qquad 0<\mathcal E_{\mathrm{Hwin}}<1,
\]
there exists a real \(\xi_{0,\mathrm{Hwin}}\) such that for every real \(\xi_{\mathrm{Hwin}}\ge \xi_{0,\mathrm{Hwin}}\) and every natural \(F_{\mathrm{Hwin}}\), if
\[
F_{\mathrm{Hwin}}=4
\quad\text{or}\quad
F_{\mathrm{Hwin}}=\left\lceil \xi_{\mathrm{Hwin}}^{\mathcal E_{\mathrm{Hwin}}}\right\rceil,
\]
then there exist a natural \(K_{0,\mathrm{Hwin}}\) and real \(b_{\mathrm{Hwin}},t_{\mathrm{Hwin}},N_{\mathrm{Hwin}},\eta_{\mathrm{Hwin}}\) such that
\[
1\le K_{0,\mathrm{Hwin}},\qquad
\log b_{\mathrm{Hwin}}=(\log \xi_{\mathrm{Hwin}})^3,
\]
\[
\operatorname{HalfWindowAt}
\left(
C_{\mathrm{Hwin}},
\mathcal E_{\mathrm{Hwin}},
\xi_{\mathrm{Hwin}},
\left\lceil \xi_{\mathrm{Hwin}}^{1/2}\right\rceil,
\left\lceil \xi_{\mathrm{Hwin}}^{1+\mathcal E_{\mathrm{Hwin}}}\right\rceil,
F_{\mathrm{Hwin}},
K_{0,\mathrm{Hwin}},
b_{\mathrm{Hwin}},t_{\mathrm{Hwin}},N_{\mathrm{Hwin}},\eta_{\mathrm{Hwin}},
\xi_{\mathrm{Hwin}}^{40}
\right),
\]
and
\[
\operatorname{HalfSize}
\left(
\frac12,
\mathcal E_{\mathrm{Hwin}},
8,
\xi_{\mathrm{Hwin}},
b_{\mathrm{Hwin}},
\xi_{\mathrm{Hwin}}^{40},
\left\lceil \xi_{\mathrm{Hwin}}^{1/2}\right\rceil,
\left\lceil \xi_{\mathrm{Hwin}}^{1+\mathcal E_{\mathrm{Hwin}}}\right\rceil,
F_{\mathrm{Hwin}}
\right).
\]

<!-- lean: Formalism.CMTypeGaloisData.Conflict1 -->
**Definition 43 (First conflict proposition).** The proposition \(\operatorname{Conflict1}\) asserts: for all natural \(M_{\mathrm{conf1}}\) and real \(B_{\mathrm{conf1}},T_{\mathrm{conf1}},\eta_{\mathrm{conf1}}\), if
\[
2\le M_{\mathrm{conf1}},\qquad 0<B_{\mathrm{conf1}},\qquad 2\le T_{\mathrm{conf1}},\qquad T_{\mathrm{conf1}}\eta_{\mathrm{conf1}}\le B_{\mathrm{conf1}},
\]
then there exist indices \(i,j\in\{0,\dots,M_{\mathrm{conf1}}-1\}\) such that
\[
\eta_{\mathrm{conf1}}
<
B_{\mathrm{conf1}}\operatorname{chebNode}(M_{\mathrm{conf1}},i)
-
B_{\mathrm{conf1}}\operatorname{chebNode}(M_{\mathrm{conf1}},j).
\]

<!-- lean: Formalism.CMTypeGaloisData.Conflict2 -->
**Definition 44 (Second conflict proposition).** The proposition \(\operatorname{Conflict2}\) asserts: for all real \(\mathcal E_{\mathrm{conf2}},c_{0,\mathrm{conf2}}\) with
\[
0<\mathcal E_{\mathrm{conf2}},\qquad 0<c_{0,\mathrm{conf2}},
\]
there exists a real \(\xi_{0,\mathrm{conf2}}\) such that for every real \(\xi_{\mathrm{conf2}}\ge \xi_{0,\mathrm{conf2}}\), every natural \(M_{\mathrm{conf2}},K_{\mathrm{conf2}},b_{\mathrm{conf2}}\), and every real \(T_{\mathrm{conf2}}\), if
\[
M_{\mathrm{conf2}}\le 2\xi_{\mathrm{conf2}}^{1/2},\qquad
\xi_{\mathrm{conf2}}^{1+\mathcal E_{\mathrm{conf2}}}\le K_{\mathrm{conf2}},\qquad
K_{\mathrm{conf2}}\le T_{\mathrm{conf2}},\qquad
1\le b_{\mathrm{conf2}},
\]
then there exists a prime \(\ell\) such that
\[
b_{\mathrm{conf2}}<\ell\le 2b_{\mathrm{conf2}},\qquad
\frac{b_{\mathrm{conf2}}M_{\mathrm{conf2}}}{T_{\mathrm{conf2}}}<\ell,
\]
and
\[
c_{0,\mathrm{conf2}}M_{\mathrm{conf2}}\xi_{\mathrm{conf2}}^{\mathcal E_{\mathrm{conf2}}}
\left(1+\frac{b_{\mathrm{conf2}}}{\ell}\right)
<
T_{\mathrm{conf2}}.
\]
