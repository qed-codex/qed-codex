---
module: "src/Formalism/SharpRestriction/GlobalTheoremInputs.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is a definitions-only interface for a global sharp-restriction argument. It collects the arithmetic, analytic, lattice-theoretic, and growth hypotheses that feed the final chaining theorem. The central final definition states a conditional implication: assuming the chosen-parameter condition and the global theorem inputs, one eventually obtains the chaining predicate at every sufficiently large scale in the family window. No theorem is proved in this module; every declaration is a definition or a named proposition.

Throughout, \(D\) denotes an ambient arithmetic datum: it packages rank data, a host arithmetic structure (with totally complex CM field \(E\), parameters \(QS_D,q_D,d_D\), primes \(g_0,g_1\), finite top-element set \(\mathcal T_D\), second finite set \(\mathcal S_{2,D}\), and prime-class map \(\mathrm{cls}_D\)), a rows datum over a number field \(LL\), a divisor datum, and local Galois-cohomological data. For a size datum \(L\) on \(D\), write \(s_L\) for its scale, with real parameters \(x>1\) and \(\varepsilon\in(0,1/52)\), and derived quantities
\[
\ell_s=x^\varepsilon,\qquad b=e^{\ell_s},\qquad a=x b=x e^{x^\varepsilon},
\]
\[
X'=e^{x^{\varepsilon/3}},\qquad b'=a/X',\qquad w''(n)=b'/(xn),\qquad X''(n)=a/w''(n),\qquad \delta_1=x^{-\varepsilon/8},\qquad p_0(k)=k^2 x^{26}.
\]
Write \(k_D,m_D,t_D,n_D\) for the rank integers of \(D\), with \(f_D=2n_D\), \(N_D(j)=k_D+j(t_D+1)\), and finite abelian group \(HH_D\). The prime class \(\mathrm{cls}_D(p)\) takes one of the values split, signal, inert, ramified at \(2\), ramified at \(q\), or ramified at \(d\). The rows datum supplies a word set \(\mathrm{Word}_D\), a place set \(\mathrm{Pl}_D\) with residue characteristic \(\mathrm{resChar}(w)\), ramification index \(\mathrm{ramIdx}(w)\), prime ideal \(\mathfrak p_w\) of \(\mathcal O_{LL}\), tuple maps \(\mathrm{muAt}_D(w)\) and \(\mu_{\mathrm{Tw}}(w)\) (with \(\mathrm{muAt}_D(w)\in\{\mu_0,\mu_{\mathrm{Tw}}(w)\}\)), base tuple \(\mu_0\), \(LL\)-rational multiplicity vector spaces \(\mathrm{MtL}_D(\mu,j)\), dimensions \(D_{0,D}\), \(D_{\mathrm{rows},D}=\dim_{\mathbb C}EE\), and \(D_{\mathrm{all},D}\), real defect parameter \(\mathrm{delp}_D\le 1\) satisfying \(D_{\mathrm{rows},D}=(1-\mathrm{delp}_D)\,D_{\mathrm{all},D}\), a real \(D_{\star,D}\), rational values \(\mathrm{Sha}^{\mathrm{rat}}_p(e)\) and \(\eta_{J,j}(w)\), Hilbert spaces \(EE\) and \(Mu_u\), Bessel forms \(Bu_u\), and an embedding \(\iota_{LL}:LL\to\mathbb C\). The local Galois-cohomological data supply extended-natural Sha lengths \(\mathrm{Sha}^{\mathrm{coh}}_p(e)\in\mathbb N\cup\{\infty\}\) and, for each \((j',w')\), a finite set \(\mathrm{Locs}_D(j',w')\) of local components \(a\) with rings \(O_a\) and modules \(Mt_a\).

For each word \(u\in\mathrm{Word}_D\), \(D\) supplies a level prime \(T_u\), a discriminant integer \(D_{\Gamma,u}\), a zero-weight dimension \(duS_D(u)=\dim_{\mathbb C} M_{u,0}\), a Hermitian lattice datum \(Nu_u\) (vector space \(V_{\nu,u}\), basis, Hermitian metric, and \(\mathcal O_{LL}\)-lattice \(\Lambda_{\nu,u}\)), a reference Hermitian lattice datum \(RR\) (vector space \(V_{RR}\), \(\mathcal O_{LL}\)-lattice \(\Lambda_{RR}\), dual lattice datum \(RR^*\) with lattice \(\Lambda_{RR}^*\), and maximal slope \(\mu_{\max}(RR)\)), comparison maps \(jN_u:V_{\nu,u}\to Mu_u\), \(jEE:V_{RR}\to EE\), and \(Bk_u:V_{\nu,u}\to V_{RR}^*\), real height bounds \(h_u\), and comparison and Hilbert-space maps \(s_{EE}\), \(P_u\), \(C_u\), and \(eMu_u\). For a Hermitian lattice datum \(A\) over a number field \(K\) (with lattice \(\Lambda_A\) and metric realized from its basis and Hermitian matrix), write
\[
\mu(A)=2\,\mathrm{slope}(A)-\log 2+\frac{\log|\Delta_K|}{[K:\mathbb Q]}
\]
for its normalized Harder–Narasimhan slope invariant. Write \(rd_E(D)=|\Delta_E|^{1/[E:\mathbb Q]}\) and \(v_D=rd_E(D)/2\).

For a place \(w\in\mathrm{Pl}_D\) and \(y\in\mathbb R\), set \(\mathrm{lwP}(w)=\log|\mathrm{Norm}(\mathfrak p_w)|/[LL:\mathbb Q]\) and \(\mathrm{sz}(w,y)=2\,\mathrm{lwP}(w)\,\mathrm{ramIdx}(w)\,y\). A size datum \(L\) on \(D\) supplies a finite support set \(\mathrm{supp}(L)\subseteq\mathrm{Pl}_D\), a dropped-prime set \(\mathrm{Drop}_L\subseteq\mathbb N\), real parameters \(F_j(w)\), \(E_u(j,w)\), \(\mathrm{gain}_j(w)\), \(\tau_L(w)\), \(\mathrm{io}_L(w)\), \(B_{0,L}\), \(N_{c,L}\), \(La_L=\log(a\,rd_E(D))\), \(La_{G,L}\), \(\eta_{\mathrm{sz},L}\), \(S_{c,L}\), \(C_{\Gamma,L}\), \(\ell'_{1,L}\) (the logarithmic derivative at \(1\)), rational lengths \(\mathrm{lenMN}_L(u,w)\in\mathbb Q\), weight-part reals \(w_{\mathrm{part},L}(j,t,p,i)\ge 1\), \(\mathcal O_{LL}\)-lattices \(\Lambda_{L,u}\subseteq V_{\nu,u}\), top-place subsets \(TT_{w,L}(w)\subseteq\mathcal T_D\), and integer weight functions \(a_T,b_T:\mathcal T_D\to\mathbb Z\) (extended by \(0\) outside \(\mathcal T_D\) to functions \(a_L,b_L:HH_D\to\mathbb Z\)).

A parameter family \(\mathcal F\) over \(\varepsilon\) supplies a window \(W_{\mathcal F}\subseteq\mathbb R\), a core exponent \(\mathrm{ez}_{\mathcal F}=\varepsilon/J_{\mathcal F}\), growth constants \(K_{\mathcal F}\), and for each real \(x\) an index set \(I_x\) and data \(D_{x,i},L_{x,i},X_{x,i}\) (where \(X_{x,i}\) is a growth instance for \(D_{x,i},L_{x,i}\) carrying an orbit-base map \(bs\), an offset function \(\mathrm{off}_X(j,z)\), a local capacity \(\mathrm{kap}_X\), and an exponent \(\mathrm{ep}_X\)). A growth-constants package \(K_{\mathrm{g}}\) consists of nonnegative real constants including the type-II capacity constant \(K_{\mathrm{II}}\) and auxiliary constants \(K_{\mathrm{La}},K_\rho,K_{C_N},K_{\mathrm{dl},1},K_{\mathrm{dl},2},K_{\mathrm{Pr},1}\). Set \(r_G=r_G(\varepsilon)=\lceil 8((2+8\varepsilon)+2)/\varepsilon\rceil_{\ge 0}+1\) (also written \(rG(\varepsilon)\) in Definition 25), let \(N_1\) be the orbit window count at \((r_G,\delta_1,2+8\varepsilon,x)\), \(N_*=2n_D\delta_1\), \(\Lambda_K=K_{\mathrm{La}}N_1^2\log a\), and \(\rho_B=(4N_*x^\varepsilon\Lambda_K+K_\rho K_{C_N}(\log x)\Lambda_K)/k_D\). The excluded band predicate \(\mathrm{InBand}(p)\) holds when \(p_0(k_D)\le p<X'\) and there exists an integer \(d\ge 1\) such that \(X'(1-\rho_B)\le p^d\le X'(1+\rho_B)\). For a growth instance \(X\) and growth constants \(K_{\mathrm{g}}\): a natural number \(p\) is a candidate if \(p\) is prime, \(p<X'\), \(p\) is inert for \(D\), the Frobenius element \(h_P(p)\in HH_D\) has additive order at least \(x^{\varepsilon/4}\), and (when \(p\ge p_0(k_D)\)) \(p\) avoids the excluded band \(\mathrm{InBand}(p)\). Put \(\mathrm{step}_p=2h_P(p)\) if \(\mathrm{cls}_D(p)=\text{signal}\) and \(h_P(p)\) otherwise, \(n_P(p)=2\operatorname{ord}(2h_P(p))\) in the signal case and \(\operatorname{ord}(h_P(p))\) otherwise, and \(\mathrm{topsOn}_X(p,t_0)=\{t\in\mathcal T_D:bs(\mathrm{step}_p,t)=t_0\}\). Write \(\mathrm{goodReps}_X(p)\subseteq HH_D\) for the set of orbit representatives \(t_0\) whose top-place orbit satisfies the good-orbit interval-tile condition, \(Nv_X(p,t_0)=|\mathrm{topsOn}_X(p,t_0)|\) for the number of elements of \(\mathcal T_D\) in the orbit of \(t_0\), \(\mathrm{kapv}_X(K_{\mathrm{g}},a,b,p,t_0)\) for the local capacity at \((p,t_0)\) (equal to \(\min(1,K_{\mathrm{II}}\,|\mathrm{topsPos}_D(p,t_0)|\,r_G^2 k_D x^{-26})\) for \(p<p_0(k_D)\), where \(\mathrm{topsPos}_D(p,t_0)=\{i\in\mathbb N:i<\operatorname{ord}(h_P(p))\text{ and }t_0+i\cdot h_P(p)\in\mathcal T_D\}\), and \(\mathrm{kap}_X\) evaluated on the orbit for \(p\ge p_0(k_D)\)), \(\mathrm{Sig}_X(K_{\mathrm{g}},p)=m_D\sum_{t_0\in\mathrm{goodReps}_X(p)}\mathrm{kapv}_X(K_{\mathrm{g}},a_L,b_L,p,t_0)\), and \(VV_X(K_{\mathrm{g}},p)=\mathrm{goodReps}_X(p)\) if \(p\) is a candidate with \(\mathrm{Sig}_X(K_{\mathrm{g}},p)\le x^{-\varepsilon}\), and \(\varnothing\) otherwise.

To define the orbit-excess quantities \(g_0(p,j,t_0)\), \(g_U(p,j,t_0)\), and \(\mathrm{Pr}(p,j,t_0)\) (evaluated at \(a_L,b_L\)), set \(c_G=4S_{c,L}\), \(\mathrm{al}_L(s)=a_L(s)-2c_G\), \(\gamma(p)=p/(p^2-1)\), \(\mathrm{partner}_p(s,e)=(\mathbf 1_{\mathrm{cls}_D(p)=\text{signal}\,\wedge\,e\text{ odd}},\,s+e\cdot h_P(p))\), \(\mathrm{fillG}_X(j,z)=(b_L(z_2)\text{ if }z_1=\mathrm{false}\wedge z_2\in\mathcal T_D\text{ else }0)+\mathrm{off}_X(j,z)-\frac12(k_D+(2j-1)(t_D+1))\), \(\mathrm{capU}_X(p,j,s,e)=\mathrm{fillG}_X(j,\mathrm{partner}_p(s,e))+c_G\), and \(\mathrm{dl}_X(p,t_0)=K_{\mathrm{dl},1}n_P(p)N_D(m_D)^2\log_p(2a)+K_{\mathrm{dl},2}Nv_X(p,t_0)(\log_p(2a))^2\). Say \(s\) is of type \(V\) (\(\mathrm{IsV}_X(p,s)\)) if \(s=bs(\mathrm{step}_p,s)+i\cdot h_P(p)\) for some even \(i<n_P(p)\), and call an odd \(e\ge 1\) excluded (\(\mathrm{Excl}_p(s,e)\)) if there is \(s'\in\mathcal T_D\setminus\{s\}\) whose least \(e'>0\) with \(\mathrm{partner}_p(s,e')=(\mathrm{false},s')\) is \(e'=e\). Then
\[
g_0(p,j,t_0)=\sum_{s\in\mathrm{topsOn}_X(p,t_0)}\sum_{\substack{e\text{ odd}\\ \neg\mathrm{Excl}_p(s,e)}}\max\!\left(0,\frac{\mathrm{al}_L(s)}{p^e}-\mathrm{capU}_X(p,j,s,e)\right)-\mathrm{dl}_X(p,t_0),
\]
\[
g_U(p,j,t_0)=\gamma(p)\sum_{s\in\mathrm{topsOn}_X(p,t_0)}\mathrm{al}_L(s)-\sum_{\substack{s\in\mathrm{topsOn}_X(p,t_0)\\ \neg\mathrm{IsV}_X(p,s)}}\sum_{e\text{ odd}}\min\!\left(\frac{\mathrm{al}_L(s)}{p^e},\,\mathrm{capU}_X(p,j,s,e)\right)-\mathrm{dl}_X(p,t_0),
\]
and
\[
\mathrm{Pr}(p,j,t_0)=
\begin{cases}
\displaystyle\sum_{\substack{s\in\mathrm{topsOn}_X(p,t_0)\\ \neg\mathrm{IsV}_X(p,s)}}\bigl(\mathrm{fillG}_X(j,(\mathrm{false},s))-b_L(s)\bigr)+K_{\mathrm{Pr},1}n_P(p)\bigl(w''(n_D)+\eta_{\mathrm{sz},L}+c_G+N_D(m_D)\bigr),&p\ge p_0(k_D),\\[2ex]
r_G\Bigl(Nv_X(p,t_0)(2b'+c_G)+n_P(p)\bigl(w''(n_D)+\eta_{\mathrm{sz},L}+c_G+N_D(m_D)\bigr)\Bigr),&p<p_0(k_D).
\end{cases}
\]
With these quantities, \(Sv_X(K_{\mathrm{g}},p,t_0)=\lceil\sum_{j=1}^{m_D}\max(0,g_U(p,j,t_0)-\mathrm{Pr}(p,j,t_0)-\max(g_0(p,j,t_0),0))\rceil\) is the summed orbit excess over lifts \(j\in\{1,\dots,m_D\}\).

<!-- lean: Formalism.MainNotions.condE -->
**Definition 1 (Condition E).** For an ambient datum \(D\), set
\[
\mathrm{condE}(D)=QS_D\,q_D\,d_D,
\]
where \(QS_D,q_D,d_D\) are the host parameters of \(D\).

<!-- lean: Formalism.MainNotions.Vbound -->
**Definition 2 (Growth envelope).** For a real constant \(C\), define
\[
V_D(C)=C\exp\!\left(C\bigl(\log(n_D t_D\,\mathrm{condE}(D))\bigr)^2\right).
\]

<!-- lean: Formalism.MainNotions.LinkV_at -->
**Definition 3 (Pointwise V-bound).** For an ambient datum \(D\) and real \(C\), the pointwise V-bound holds if, for every finite set \(S\) of primes,
\[
\sum_{p\in S}\log p\left(\sum_{e=1}^{t_D-1}\mathrm{Sha}^{\mathrm{rat}}_p(e)\right)\le V_D(C).
\]
Here \(\mathrm{Sha}^{\mathrm{rat}}_p(e)\) is the rational Sha value supplied by the rows datum.

<!-- lean: Formalism.MainNotions.LinkV -->
**Definition 4 (Family V-bound).** For a family \(\mathcal F\) over \(\varepsilon\) and real \(C\), the family V-bound condition holds if there is \(x_0\) such that for every \(x\ge x_0\) and every \(i\in I_x\), the pointwise V-bound holds for \(D_{x,i}\) with constant \(C\).

<!-- lean: Formalism.MainNotions.ShaFinOdd -->
**Definition 5 (Finite odd Sha).** An ambient datum \(D\) has finite odd Sha if for every prime \(p\) and every natural number \(e\) with \(0<e<t_D\), the cohomological Sha length \(\mathrm{Sha}^{\mathrm{coh}}_p(e)\) is finite, equivalently it is not the top element \(\top\) of the extended natural numbers.

<!-- lean: Formalism.MainNotions.LinkShaFin -->
**Definition 6 (Eventual finite odd Sha).** A family \(\mathcal F\) has eventually finite odd Sha if there is \(x_0\) such that for every \(x\ge x_0\) and every \(i\in I_x\), the datum \(D_{x,i}\) has finite odd Sha.

<!-- lean: Formalism.MainNotions.vvTerm -->
**Definition 7 (Prime term).** For an ambient datum \(D\) and natural number \(p\), set
\[
v_D(p)=
\begin{cases}
\displaystyle \log p\left(\sum_{e=1}^{t_D-1}\mathrm{Sha}^{\mathrm{rat}}_p(e)\right),&p\text{ prime},\\[1.2ex]
0,&p\text{ not prime}.
\end{cases}
\]

<!-- lean: Formalism.MainNotions.etaSum -->
**Definition 8 (Eta sum).** For a size datum \(L\) on \(D\) and a natural number \(j\), define
\[
\mathrm{etaSum}_L(j)=
\sum_{\substack{w\in\mathrm{supp}(L)\\ \mathrm{muAt}_D(w)\ne\mu_0}}
\mathrm{lwP}(w)\,\mathrm{ramIdx}(w)\,\eta_{J,j}(w),
\]
where \(\mathrm{muAt}_D(w)\) is the tuple attached to the place \(w\), \(\mu_0\) is the base tuple, and \(\eta_{J,j}(w)\in\mathbb Q\) is the rows-datum eta value.

<!-- lean: Formalism.MainNotions.LinkN_at -->
**Definition 9 (Pointwise N-bound).** For \(D,L,j,C\), the pointwise N-bound holds if, whenever the series \(\sum_p v_D(p)\) converges,
\[
\mathrm{etaSum}_L(j)\le dZ0_L(j)\left(
C\left(f_D m_D b\,\ell_s^2+(\log x)^2 N_{c,L}\right)
+\sum_p v_D(p)
\right).
\]
Here \(dZ0_L(j)=\dim_{\mathbb C} Z_j(\mu_0)\), where \(Z_j(\mu_0)\) is the range of the \(j\)-th theta map at \(\mu_0\).

<!-- lean: Formalism.MainNotions.LinkN -->
**Definition 10 (Family N-bound).** A family \(\mathcal F\) satisfies the N-bound if there exist \(C,x_0\) such that for every \(x\ge x_0\), every \(i\in I_x\), and every \(j\in\{1,\dots,m_D\}\), if \(D_{x,i}\) has finite odd Sha then the pointwise N-bound holds for \(L_{x,i},j,C\).

<!-- lean: Formalism.MainNotions.LinkEta -->
**Definition 11 (Local covering of twisted places).** A family \(\mathcal F\) satisfies the local covering condition if there is \(x_0\) such that for every \(x\ge x_0\) and every \(i\in I_x\), the datum \(D_{x,i}\) satisfies the following: for every \(j'\) with \(1\le j'\le m_D\) and every place \(w'\) with \(\mathrm{muAt}_D(w')\ne\mu_0\),
\[
\sum_{a\in \mathrm{Locs}_D(j',w')}\mathrm{rank}_{O_a}(Mt_a)
=
\dim_{LL}\bigl(\mathrm{MtL}_{D_{x,i}}(\mu_{\mathrm{Tw}}(w'),j')\bigr),
\]
where the sum is over the local components attached to \(j',w'\).

<!-- lean: Formalism.MainNotions.SmallLevelRankEq -->
**Definition 12 (Small-level rank equality).** A family \(\mathcal F\) satisfies the small-level rank equality if there is \(x_0\) such that for every \(x\ge x_0\), every \(i\in I_x\), and every \(j\in\{1,\dots,m_D\}\),
\[
dZ0_{L_{x,i}}(j)=D_{0,D_{x,i}}.
\]

<!-- lean: Formalism.MainNotions.LinkIRR -->
**Definition 13 (Level decay).** A family \(\mathcal F\) satisfies the level decay condition if there is \(x_0\) such that for every \(x\ge x_0\) and every \(i\in I_x\),
\[
0\le \mathrm{delp}_{D_{x,i}},
\qquad
\mathrm{delp}_{D_{x,i}}\le \exp\!\left(-x^{\mathrm{ez}_{\mathcal F}/7}\right),
\]
where \(\mathrm{ez}_{\mathcal F}=\varepsilon/J_{\mathcal F}\) is the exponent of the family core.

<!-- lean: Formalism.MainNotions.DIVinN_at -->
**Definition 14 (Pointwise divisibility in N).** For \(D,L,j,C\), the pointwise divisibility condition holds if
\[
\mathrm{etaSum}_L(j)\le D_{0,D}\,C\,x^\varepsilon\,(B_{0,L}+N_{c,L}),
\]
where \(D_{0,D}\) is the dimension of the zero-level space of the rows datum.

<!-- lean: Formalism.MainNotions.DIVinN -->
**Definition 15 (Family divisibility in N).** A family \(\mathcal F\) satisfies divisibility in N if there exist \(C,x_0\) such that for every \(x\ge x_0\), every \(i\in I_x\), and every \(j\in\{1,\dots,m_D\}\), the pointwise divisibility condition holds for \(L_{x,i},j,C\).

<!-- lean: Formalism.MainNotions.BesselId -->
**Definition 16 (Bessel identity).** An ambient datum \(D\) satisfies the Bessel identity if the following two conditions hold.

First, the Bessel form is rationally realized: for every word \(u\), every \(\varphi\in V_{\nu,u}\), and every \(z\in V_{RR}\),
\[
Bu_u(jN_u\varphi,jEE\,z)
=
\iota_{LL}\bigl((Bk_u\varphi)(z)\bigr),
\]
where \(jN_u:V_{\nu,u}\to Mu_u\), \(jEE:V_{RR}\to EE\), and \(Bk_u:V_{\nu,u}\to V_{RR}^*\) are the fixed comparison maps.

Second, there is a unitary \(W:EE\to EE\) and, for each word \(u\), a nonzero complex number \(a_u\) and a unitary \(U_u:Mu_u\to Mu_u\) such that for all \(\varphi,F\),
\[
Bu_u(\varphi,F)=a_u\,\mathrm{besS}_u(U_u\varphi,WF),
\]
where
\[
\mathrm{besS}_u(\varphi,F)
=
\left\langle s_{EE}(F),\,
P_u\bigl(C_u^{-1}(eMu_u(\varphi))\bigr)
\right\rangle .
\]
Here \(s_{EE}:EE\to \mathcal H_D\) is the conjugate-linear isometry into the ambient finite-dimensional complex Hilbert space \(\mathcal H_D\) packaged in the Schur/kernel datum of \(D\), \(P_u:Cu_u\to \mathcal H_D\) is a continuous \(\mathbb C\)-linear map from the finite-dimensional complex Hilbert space \(Cu_u\) attached to \(u\), and \(C_u:Cu_u\xrightarrow{\sim}M_{u,0}\) and \(eMu_u:Mu_u\xrightarrow{\sim}M_{\mathrm{ram},u}\subseteq M_{u,0}\) are the \(\mathbb C\)-linear comparison equivalences into the zero-weight space \(M_{u,0}\) and its ramified subspace \(M_{\mathrm{ram},u}\) packaged in \(D\) (with \(C_u^{-1}\) applied to \(eMu_u(\varphi)\) viewed in \(M_{u,0}\)).

<!-- lean: Formalism.MainNotions.NprimeMuR -->
**Definition 17 (Prime-level mu comparison).** For \(D,L,C\), the prime-level mu comparison holds if for every word \(u\),
\[
\left|
\mu(Nu_u)-\mu(NuH_{L,u})
-\sum_{w\in\mathrm{supp}(L)}\mathrm{sz}(w,\mathrm{sg}_L(u,w))
\right|
\le C\,X''_L(n_D).
\]
Here \(\mu\) is the normalized Harder–Narasimhan slope invariant, \(NuH_{L,u}\) is the Hermitian lattice datum with the same vector space, basis, and Hermitian matrix as \(Nu_u\) but with lattice \(\Lambda_{L,u}\),
\[
\mathrm{sz}(w,y)=2\,\mathrm{lwP}(w)\,\mathrm{ramIdx}(w)\,y,
\]
and
\[
\mathrm{sg}_L(u,w)=
\sum_{j=1}^{m_D}\bigl(\mathrm{gainD}_j(w)+F_j(w)-E_u(j,w)\bigr),
\]
with \(\mathrm{gainD}_j(w)=0\) if \(\mathrm{resChar}(w)\in \mathrm{Drop}_L\), and \(\mathrm{gainD}_j(w)=\mathrm{gain}_j(w)\) otherwise.

<!-- lean: Formalism.MainNotions.NuFullF -->
**Definition 18 (Fullness of the Nu lattices).** A family \(\mathcal F\) satisfies fullness of the Nu lattices if there is \(x_0\) such that for every \(x\ge x_0\) and every \(i\in I_x\), the datum \(D_{x,i}\) has the property that for every word \(u\), the lattice \(\Lambda_{\nu,u}\) is finitely generated and spans the whole vector space \(V_{\nu,u}\).

<!-- lean: Formalism.MainNotions.LinkMu -->
**Definition 19 (Family mu comparison).** A family \(\mathcal F\) satisfies the mu comparison if there exist \(C,x_0\) such that for every \(x\ge x_0\) and every \(i\in I_x\), the prime-level mu comparison holds for \(L_{x,i}\) with constant \(C\).

<!-- lean: Formalism.MainNotions.LinkDIV_at -->
**Definition 20 (Divisor hypotheses).** For \(D,L,C,C_{\mathrm{abs}},C_H\), the divisor hypotheses are the following conjunction.

1. The map \(Bk_u\) sends the lattice \(\Lambda_{\nu,u}\) into the dual lattice \(\Lambda_{RR}^*\), for every word \(u\).

2. The lattice-frame mean satisfies
\[
\mathrm{sFrame}(Nu,h)+\mu_{\max}(RR)\le x^{C_H}b,
\]
where
\[
\mathrm{sFrame}(Nu,h)=
\frac{\sum_u \mathrm{rank}(Nu_u)\bigl(\mu(Nu_u)-h_u\bigr)}
{\sum_u \mathrm{rank}(Nu_u)}.
\]

3. The zero-above condition holds: for every \(u\), every \(j\in\{1,\dots,m_D\}\), and every place \(w\), if
\[
X''(n_D)<\mathrm{resChar}(w),\quad
\mathrm{resChar}(w)\ne T_u,\quad
\mathrm{resChar}(w)\notin\{g_0,g_1\},\quad
\mathrm{resChar}(w)\ne d_D,
\]
and \(\mathrm{resChar}(w)\nmid D_{\Gamma,u}\), then
\[
\mathrm{gain}_j(w)=0,\qquad E_u(j,w)=0.
\]

4. The Bessel identity of Definition 16 holds for \(D\).

5. The lattice \(\Lambda_{RR}\) is finitely generated and spans \(V_{RR}\).

6. For every word \(u\), if \(Bk_u\ne0\), then
\[
\mathrm{htMap}(Nu_u,RR^*,Bk_u)\le h_u,
\]
where \(\mathrm{htMap}(Nu_u,RR^*,Bk_u)\) is the height functional equal to the average over infinite places of the logarithm of the squared operator norm of \(Bk_u\) with respect to the Hermitian metrics of \(Nu_u\) and \(RR^*\).

7. For every word \(u\),
\[
\mu(RR^*)+h_u-\mathrm{Fo}_L
\le
\mathrm{MAIN}_L(u)
+C\,|\mathcal T_D|\,a\,La_L
+C\,m_D\,(B_{0,L}+N_{c,L})\,x^{C_{\mathrm{abs}}\varepsilon}.
\]
Here
\[
\mathrm{Fo}_L=\sum_{j=1}^{m_D}\sum_{w\in\mathrm{supp}(L)}\mathrm{sz}(w,F_j(w)),
\]
and
\[
\mathrm{MAIN}_L(u)=
\sum_{t\in\mathcal T_D}
\left[
m_D\bigl(\phi(a_T(t))-a_T(t)\log\Omega_L\bigr)
-a_T(t)\log T_u
\right],
\]
with \(\phi(y)=y\log y-y\), \(\log\Omega_L=\gamma+\log(\pi/v_D)-\ell'_{1,L}\), \(v_D=rd_E(D)/2\), and \(rd_E(D)=|\Delta_E|^{1/[E:\mathbb Q]}\).

8. For every \(u\) and every \(j\in\{1,\dots,m_D\}\),
\[
\left|
\sum_{w\in\mathrm{supp}(L)}\mathrm{sz}(w,E_u(j,w))
-\left(\sum_{t\in\mathcal T_D}a_T(t)\right)\log(g_0g_1)
\right|
\le C\,B_{0,L}.
\]

9. For every pair of words \(u,u'\),
\[
\left|
h_u+\left(\sum_{t\in\mathcal T_D}a_T(t)\right)\log T_u
-h_{u'}-\left(\sum_{t\in\mathcal T_D}a_T(t)\right)\log T_{u'}
\right|
\le
C\left(|\mathcal T_D|\,a\,La_L+m_D\,B_{0,L}\right).
\]

<!-- lean: Formalism.MainNotions.LinkDIV -->
**Definition 21 (Family divisor hypotheses).** For a family \(\mathcal F\) over \(\varepsilon\) and real constants \(C_{\mathrm{abs}},C_H\), the family divisor hypotheses hold if there exist \(C,x_0\) such that for every \(x\ge x_0\) and every \(i\in I_x\), the divisor hypotheses of Definition 20 hold for \(L_{x,i}\) with constants \(C,C_{\mathrm{abs}},C_H\).

<!-- lean: Formalism.MainNotions.LinkDIVt -->
**Definition 22 (Conditional transfer of divisor hypotheses).** For \(\mathcal F,C_{\mathrm{abs}},C_H\), the conditional transfer condition is the implication
\[
\mathrm{LinkEta}(\mathcal F)\ \text{and}\ \mathrm{DIVinN}(\mathcal F)
\quad\Longrightarrow\quad
\mathrm{LinkDIV}(\mathcal F,C_{\mathrm{abs}},C_H).
\]

<!-- lean: Formalism.MainNotions.InertK -->
**Definition 23 (Inert or signal class).** For an ambient datum \(D\) and prime \(p\), the predicate \(\mathrm{InertK}_D(p)\) holds if \(\mathrm{cls}_D(p)\) is either the signal class or the inert class.

<!-- lean: Formalism.MainNotions.flG -->
**Definition 24 (Prime growth function).** For a size datum \(L\), real \(C\), and natural number \(p\), define
\[
flG_L(C,p)=
C f_D\,N_D(m_D)^2\log_p(a)
+
C f_D(\log_p(a))^2.
\]

<!-- lean: Formalism.MainNotions.rG -->
**Definition 25 (Rounded epsilon scale).** For real \(\varepsilon\), define
\[
rG(\varepsilon)=
\left\lceil \frac{8\bigl((2+8\varepsilon)+2\bigr)}{\varepsilon}\right\rceil_{\ge0}+1,
\]
where the outer ceiling is the least nonnegative integer at least the given real number.

<!-- lean: Formalism.MainNotions.leastPowerExponent -->
**Definition 26 (Least power exponent).** For a size datum \(L\) and natural number \(p\), define
\[
e_{\mathrm{pow},L}(p)=
\left\lceil \log_p\bigl(k_D^2 x^{3A}\bigr)\right\rceil_{\ge0}+1,
\qquad A=26.
\]

<!-- lean: Formalism.MainNotions.loG -->
**Definition 27 (Local lower growth).** For a size datum \(L\), real \(C,bo\), and natural number \(p\), write \(\mathrm{cls}=\mathrm{cls}_D(p)\). Define
\[
pr=
\begin{cases}
C\,rG(\varepsilon)\,b'\log x,
&\mathrm{cls}=\text{inert},\ p<p_0(k_D),\\[1ex]
C\left(\dfrac{b'}{x}+\eta_{\mathrm{sz},L}+S_{c,L}+(w''(n_D)+t_D)\dfrac{\log x}{\delta_1}\right)+bo,
&\mathrm{cls}=\text{inert},\ p_0(k_D)\le p<X',\\[1ex]
0,&\text{otherwise},
\end{cases}
\]
and
\[
orr=
\begin{cases}
C\log x\left(
\dfrac{La_{G,L}\,a}{p\,k_D}
+
\begin{cases}
a\,p^{-e_{\mathrm{pow},L}(p)},&p<p_0(k_D),\\
a/p^2,&p\ge p_0(k_D),
\end{cases}
\right),
&\mathrm{cls}=\text{inert},\ p<X',\\[1ex]
0,&\text{otherwise}.
\end{cases}
\]
Then
\[
loG_L(C,bo,p)=
C(S_{c,L}+k_D+\eta_{\mathrm{sz},L})\log_p(2a)+pr+orr.
\]

<!-- lean: Formalism.MainNotions.LinkG_at -->
**Definition 28 (Pointwise growth input).** For a prime ideal \(\mathfrak p\) of \(\mathcal O_{LL}\), a natural number \(k\), and \(\mathcal O_{LL}\)-submodules \(A,B\subseteq V_{\nu,u}\), write \(\mathrm{LocLe}(\mathfrak p,k,A,B)\) to mean that for every \(x\in A\) there exists \(s\in\mathcal O_{LL}\setminus\mathfrak p\) such that \(s\cdot x\in\mathfrak p^k B\). Let \(M_{\mathrm{ram},D}(u)\subseteq V_{\nu,u}\) denote the preimage of the base ramified \(\mathcal O_{LL}\)-lattice at \(u\) under the comparison embedding into \(V_{\nu,u}\). For \(D,L\), a growth instance \(X\), growth constants \(K_{\mathrm{g}}\), and real \(C,bo\), the pointwise growth input is the conjunction of the following four statements.

1. For every word \(u\) and every place \(w\) with \(\mathrm{resChar}(w)\ne T_u\),
\[
\mathrm{LocLe}\bigl(\mathfrak p_w,\lfloor \mathrm{ur}_D(w,\tau_L(w))\rfloor,
\Lambda_{L,u},M_{\mathrm{ram},D}(u)\bigr),
\]
\[
\mathrm{lenMN}_L(u,w)\le duS_D(u)\,(\tau_L(w)+\mathrm{io}_L(w)),
\]
and if \(VV_X(K_{\mathrm{g}},\mathrm{resChar}(w))=\varnothing\), then
\[
\tau_L(w)=0,\qquad \mathrm{io}_L(w)=0,\qquad \mathrm{lenMN}_L(u,w)=0.
\]
Here \(\mathrm{ur}_D(w,y)=\mathrm{ramIdx}(w)y\).

2. For every natural number \(p\) and every \(t_0\in VV_X(K_{\mathrm{g}},p)\),
\[
Sv_X(K_{\mathrm{g}},p,t_0)
\le
2m_D\,Nv_X(p,t_0)\,\frac{a}{p}.
\]

3. For every place \(w\) with \(\mathrm{InertK}_D(\mathrm{resChar}(w))\) and \(\mathrm{resChar}(w)\le X''(n_D)\),
\[
0\le \mathrm{gain}_j(w)\le
\frac{4|\mathcal T_D|\,a}{\mathrm{resChar}(w)}
\qquad(j=1,\dots,m_D),
\]
and
\[
\sum_{j=1}^{m_D}\sum_{t\in TT_{w,L}(w)}
\bigl(\mathrm{vMCS}_L(j,t,\mathrm{resChar}(w))
-loG_L(C,bo,\mathrm{resChar}(w))\bigr)
-m_D\,flG_L(C,\mathrm{resChar}(w))
\le
\sum_{j=1}^{m_D}\mathrm{gain}_j(w)-\tau_L(w).
\]
Here
\[
\mathrm{vMCS}_L(j,t,p)=
\sum_{i=0}^{\lfloor\log_p(\max(0,a_T(t)))\rfloor+1}
\begin{cases}
\max\left(0,\dfrac{a_T(t)}{p^i}-w_{\mathrm{part},L}(j,t,p,i)\right),&i\text{ odd},\\
0,&i\text{ even},
\end{cases}
\]
with the convention \(\lfloor\log_p m\rfloor=0\) for \(m\le 1\) or \(p\le 1\).

4. The served-orbits containment and mean-kappa bound hold. The served-orbits containment says that whenever \(p\) is a candidate and
\[
\mathrm{Sig}_X(K_{\mathrm{g}},p)\le x^{-\varepsilon},
\]
then \(\mathrm{goodReps}_X(p)\subseteq VV_X(K_{\mathrm{g}},p)\). The mean-kappa bound says that for every candidate \(p\) and every \(t_0\in\mathrm{goodReps}_X(p)\), the mean of the local capacity over the top-orbit box is at most \(Nv_X(p,t_0)x^{-12}\), and, when \(p<p_0(k_D)\), for every pair of integer-valued functions \(a,b:HH_D\to\mathbb Z\), the pointwise capacity \(\mathrm{kapv}_X(K_{\mathrm{g}},a,b,p,t_0)\) is also at most \(Nv_X(p,t_0)x^{-12}\).

<!-- lean: Formalism.MainNotions.LinkG -->
**Definition 29 (Family growth input).** A family \(\mathcal F\) satisfies the growth input if there exist real constants \(C,x_0\) and a function \(\delta:\mathbb R\to\mathbb R\) with \(\delta(x)\to0\) as \(x\to\infty\) such that for every \(x\ge x_0\) and every \(i\in I_x\), the pointwise growth input holds for
\[
\bigl(D_{x,i},L_{x,i},X_{x,i},K_{\mathcal F},C,b^{\delta(x)}\bigr),
\]
where \(X_{x,i}\) and \(K_{\mathcal F}\) are the growth instance and growth constants attached to the family.

<!-- lean: Formalism.MainNotions.hsDiagFull -->
**Definition 30 (Full diagonal Hilbert–Schmidt defect).** For an ambient datum \(D\) and word \(u\), define
\[
\mathrm{hsDiagFull}_D(u)
=
\left\|KD_D(u,u)-\mathrm{id}_{Cu_u}\right\|_{\mathrm{HS}}^2,
\]
where
\[
KD_D(u,u')=
c_0(u)^{-1/2}c_0(u')^{-1/2}(Pu(u))^*Pu(u'),
\]
and
\[
c_0(u)=\frac{\mathrm{vol}_N(u)\,\mathrm{vol}_H(u)}{\dim\pi_u},
\]
where \(\mathrm{vol}_N(u)>0\) and \(\mathrm{vol}_H(u)>0\) are the unipotent and subgroup volume parameters attached to the word \(u\) in the Schur/kernel package of \(D\), and \(\dim\pi_u\) is the representation dimension attached to \(u\). The Hilbert–Schmidt squared norm is taken with respect to the orthonormal basis of \(Cu_u\).

<!-- lean: Formalism.MainNotions.LinkS_at -->
**Definition 31 (Schur diagonal link at a size datum).** For \(D,L\) and real constants \(C_0,Gam,\eta_0,\eta_1,e_0\), the Schur diagonal link holds if, whenever
\[
C_0^{-1}\le \frac{duS_D(u)\,Gam^2}{D_{\star,D}}\le C_0
\qquad\text{for all }u,
\]
then the following three estimates hold:
\[
\mathrm{hsSq}_L(u,u')\le
(1+\eta_0)\frac{duS_D(u)\,duS_D(u')}{D_{\star,D}}
\qquad(u\ne u'),
\]
\[
\mathrm{hsDiagFull}_D(u)\le e_0\,duS_D(u)
\qquad\text{for all }u,
\]
and
\[
D_{\mathrm{all},D}\le (1+\eta_1)D_{\star,D}.
\]
Here \(\mathrm{hsSq}_L(u,u')=\|KD_D(u,u')\|_{\mathrm{HS}}^2\).

<!-- lean: Formalism.MainNotions.GamOf -->
**Definition 32 (Gamma factor of a size datum).** For a size datum \(L\), define
\[
GamOf(L)=\exp\!\left(C_{\Gamma,L}\cdot m_D^5\cdot f_D\cdot \ell_s\right).
\]

<!-- lean: Formalism.MainNotions.LinkS -->
**Definition 33 (Family Schur diagonal link).** For a family \(\mathcal F\) and real \(C_0\), the family Schur diagonal link holds if there is \(x_0\) such that for every \(x\ge x_0\) and every \(i\in I_x\), there exist real numbers \(\eta_0,\eta_1,e_0\) satisfying
\[
0\le e_0,\qquad
\eta_0\le \exp(-x^{\varepsilon/8}),\qquad
\eta_1\le \exp(-x^{\varepsilon/8}),\qquad
\sqrt{e_0}\le \exp(-x^{\varepsilon/8}),
\]
and such that the Schur diagonal link of Definition 31 holds for
\[
L_{x,i},\quad C_0,\quad GamOf(L_{x,i}),\quad \eta_0,\eta_1,e_0.
\]

<!-- lean: Formalism.MainNotions.GlobalTheoremInputs -->
**Definition 34 (Global theorem inputs).** For a family \(\mathcal F\) and real constants \(C_{\mathrm{abs}},C_H,C_0\), the global theorem inputs are the conjunction
\[
\mathrm{LinkG}(\mathcal F)\ \wedge\
\mathrm{LinkS}(\mathcal F,C_0)\ \wedge\
\mathrm{LinkIRR}(\mathcal F)\ \wedge\
\mathrm{LinkDIV}(\mathcal F,C_{\mathrm{abs}},C_H)\ \wedge\
\mathrm{LinkMu}(\mathcal F).
\]

<!-- lean: Formalism.MainNotions.LinkGLOBAL -->
**Definition 35 (Global chaining implication).** For a family \(\mathcal F\) and real constants \(C_{\mathrm{abs}},C_H,C_0,e_D,e_L\), the global chaining implication asserts that if the chosen-parameter condition \(\mathrm{ChosenE}(\mathcal F,C_0,C_H)\) and the global theorem inputs \(\mathrm{GlobalTheoremInputs}(\mathcal F,C_{\mathrm{abs}},C_H,C_0)\) both hold, then there exist real constants \(K,c_{HH},e_K,C_L,x_0\) such that for every \(x\ge x_0\) with \(x\in W_{\mathcal F}\), the chaining condition \(\mathrm{ChainTied}(\mathcal F,e_D,e_L,K,c_{HH},e_K,C_L,x)\) holds.

Here \(\mathrm{ChosenE}(\mathcal F,C_0,C_H)\) asserts the existence of positive constants \(C_5,c_6,C_b\) such that, for all sufficiently large \(x\) and all \(i\in I_x\): (i) the second-set cardinality lower bound holds; (ii) \(\frac12\delta_1 n_D\le |\mathcal T_D|\le 2\delta_1 n_D\); (iii) the weighted sum of bad-top counts over large-order inert primes below \(X'\) is at most \(4 C_b x^{-2}\delta_1 n_D\) times the sum of \(\frac{\log p}{p}\); (iv) the character-sum and logarithmic-derivative bounds with constant \(C_5\) hold for the quadratic/host Dirichlet characters of modulus \(8 q_D d_D\); (v) thin-character sums at \(y\ge e^{x^{\varepsilon/3}}/3\) are bounded by \(y\exp(-c_6 x^{\varepsilon/8})\); (vi) \(C_0^{-1}\le duS_D(u)\,GamOf(L)^2/D_{\star,D}\le C_0\) for all \(u\); and (vii) \(|\mathrm{Word}_D|\ge C_0\,GamOf(L)^2 x^{C_H}\).

The chaining condition \(\mathrm{ChainTied}(\mathcal F,e_D,e_L,K,c_{HH},e_K,C_L,x)\) asserts the existence of a base index \(i_0\in I_x\), integers \(m,f,N\), a point-selection map \(\mathrm{pt}:HH_{D_{x,i_0}}\to I_x\), integer weight sequences \(av,bv:\mathbb N\to\mathbb Z\), a finite top-index type, an \(L\)-chain data package \(Dd\) with constant package \(C_{\mathrm{ch}}\) (satisfying \(e_{\mathrm{div}}\le e_D\), \(e_{\mathrm{loss}}\le e_L\), \(c_{HH,\mathrm{ch}}\le c_{HH}\)), logarithmic-derivative character map \(\ell\), subsets \(TT,T_2\subseteq HH_{D_{x,i_0}}\), weights \(a,w\), bijections matching \(TT\) and the place set, and parameters \(X'',\eta,X',\theta\), such that the point, global, local, and arithmetic tie identities hold linking \(Dd\) to \(\mathcal F\) at scale \(x\), together with the \(L\)-chain size data, error-window bounds (with parameters \(e_K,K\)), \(B\)-\(N\) bounds, growth-inequality hypotheses (with constant \(C_L\)), cost-window bounds, and remaining size bounds.
