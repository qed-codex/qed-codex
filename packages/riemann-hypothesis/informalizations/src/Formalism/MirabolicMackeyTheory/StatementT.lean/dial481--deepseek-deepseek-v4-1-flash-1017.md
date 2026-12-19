---
module: "src/Formalism/MirabolicMackeyTheory/StatementT.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We introduce local numerical invariants at height-one primes of a number field—the residue characteristic, the valuation of that characteristic at a prime, and a scale built from them—and state, without proof, a sequence of numerical, prime-sum, and local-lattice-index propositions used to control eigenvalue-level estimates and derive global summation and export inequalities.

## Preliminaries and notation

Let \(K\) be a number field with a star operation, and let \(\mathcal O_K\) be its ring of integers. A height-one prime \(w\) of \(\mathcal O_K\) is a nonzero prime ideal. The star operation induces a ring automorphism of \(\mathcal O_K\); for a height-one prime \(w\), write \(\overline w\) for its image under this automorphism. For a nonzero \(a\in K\), write \(v_w(a)\) for the exponent of \(w\) in the principal fractional ideal \(a\mathcal O_K\) (and \(v_w(0)=0\)). For a prime ideal \(w\), let \(N(w)=|\mathcal O_K/w|\) be its absolute norm, and set
\[
\lambda_w=\frac{\log N(w)}{[K:\mathbb Q]}.
\]
Here \(\log\) is the natural logarithm. All real division is interpreted with the totalized convention \(x/0=0\).

For a prime ideal \(w\) and \(\mathcal O_K\)-submodules \(A,B\subseteq K^n\), set
\[
A_{(w)}=\{x\in K^n: sx\in A\text{ for some }s\in \mathcal O_K\setminus w\}.
\]
For an extended natural number \(m\in\mathbb N\cup\{\infty\}\), write \(m_{\mathrm{fin}}\in\mathbb N\) for its finite part, defined by \(n_{\mathrm{fin}}=n\) for \(n\in\mathbb N\) and \(\infty_{\mathrm{fin}}=0\). Define the finite-part local length
\[
\ell_w(A,B)=\left(\operatorname{length}_{\mathcal O_K}\!\left(A_{(w)}/(A_{(w)}\cap B_{(w)})\right)\right)_{\mathrm{fin}}\in\mathbb N,
\]
and the local index
\[
\operatorname{ind}_w(A,B)=\ell_w(A,A\cap B)-\ell_w(B,A\cap B)\in\mathbb Z.
\]
For a matrix \(\Theta\) over \(K\) and an \(\mathcal O_K\)-submodule \(L\subseteq K^n\), write \(\Theta L\) for the image of \(L\) under the linear map \(x\mapsto \Theta x\).

<!-- lean: Formalism.EigenvalueLevelCeiling.plc -->
**Definition 1 (Residue characteristic at a height-one prime).** For a height-one prime \(w\), let
\[
\chi_w=\operatorname{char}(\mathcal O_K/w)
\]
be the characteristic of the residue field.

<!-- lean: Formalism.EigenvalueLevelCeiling.ramw -->
**Definition 2 (Valuation of the residue characteristic).** For a height-one prime \(w\), let
\[
\varrho_w=v_w(\chi_w),
\]
where \(\chi_w\) is viewed as an element of \(K\). Thus \(\varrho_w\in\mathbb Z\).

<!-- lean: Formalism.EigenvalueLevelCeiling.ellw -->
**Definition 3 (Residue-to-ramification scale).** For a height-one prime \(w\), let
\[
\eta_w=\frac{\chi_w}{\sqrt{\varrho_w}}.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.RamBasic -->
**Proposition 4 (Ramification basics).** For every number field \(K\) with star operation and every height-one prime \(w\), the following assertions hold:
\[
\chi_w \text{ is prime},\qquad 1\le \varrho_w,\qquad \chi_{\overline w}=\chi_w,\qquad \varrho_{\overline w}=\varrho_w,
\]
and
\[
\frac{2}{\eta_w^2}=\varrho_w\cdot \frac{2}{\chi_w^2}.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.PlaceSum -->
**Proposition 5 (Place-sum inequality).** For every finite set \(S\) of height-one primes and every sequence \(X=(X_p)_{p\in\mathbb N}\) of nonnegative real numbers,
\[
\sum_{w\in S}\lambda_w\varrho_w X_{\chi_w}
\le
\sum_{p\in \chi(S)}\log p\, X_p,
\]
where \(\chi(S)=\{\chi_w:w\in S\}\).

<!-- lean: Formalism.EigenvalueLevelCeiling.DepthCases -->
**Proposition 6 (Depth case estimates).** Let \(\mathcal E,\mathcal E',\Phi\) be real numbers. The assertion is the conjunction of the following five implications.

1. For every real \(a\), if \(\mathcal E\le \Phi+a+1\) and \(\mathcal E'\le \Phi+a+1\), then
\[
\mathcal E+\mathcal E'-2\Phi\le 2a+2.
\]
2. If \(\mathcal E=0\), \(\mathcal E'=0\), and \(0\le \Phi\), then
\[
\mathcal E+\mathcal E'-2\Phi\le 0.
\]
3. For all real \(s,t,\beta\), if \(\mathcal E\le s+t+1\), \(\mathcal E'\le s+t+1\), \(-(2\beta)\le \Phi\), and \(\Phi\le 0\), then
\[
\mathcal E+\mathcal E'-2\Phi\le 2(s+t+1)+4\beta.
\]
4. For all real \(s,t\), if \(\mathcal E\le s+t+1\), \(\mathcal E'\le s+t+1\), and \(\Phi=0\), then
\[
\mathcal E+\mathcal E'-2\Phi\le 2s+2t+2.
\]
5. For all real \(t,n,n',g\), if \(\mathcal E\le 2t-n\), \(\mathcal E'\le 2t-n'\), and \(n+n'=-2\Phi\), then
\[
\mathcal E+\mathcal E'-2\Phi+2g\le 4t+2g.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.NormaliserPair -->
**Proposition 7 (Normaliser pair identity).** For every height-one prime \(w\), every \(\pi\in K^\times\), and all natural numbers \(a,b\),
\[
v_w\big((\pi^\ast)^a\pi^b\big)+v_{\overline w}\big((\pi^\ast)^a\pi^b\big)
=(a+b)\,v_w(\pi\pi^\ast),
\]
where \(\pi^\ast\) denotes the star of \(\pi\).

<!-- lean: Formalism.EigenvalueLevelCeiling.LevelPair -->
**Proposition 8 (Level pair estimates).** Let \(e,e',t,v,v',n,n',f,\Delta_+,\Delta_-,\Phi\) be real numbers. Assume
\[
e\le t+1,\qquad e'\le t+1,\qquad 1\le t,\qquad 0\le f,
\]
\[
v=n+f,\qquad v'=n'+f,\qquad n+n'=\Delta_++\Delta_-,\qquad \Phi=-\frac{\Delta_++\Delta_-}{2}.
\]
Then
\[
(e-v\le 2t-n)\ \wedge\ (e'-v'\le 2t-n')\ \wedge\ (n+n'=-2\Phi)
\]
and
\[
(e-v)+(e'-v')-2\Phi\le 4t.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.ShareNum -->
**Proposition 9 (Share number bound).** Let \(\Delta_K,\Delta_0,D,U,\delta_q,\epsilon_p,y,\delta_l\) be real numbers. Assume
\[
0<U,\quad 0<\delta_q,\quad 0\le \Delta_K,\quad 0\le \Delta_0,\quad 0\le \epsilon_p,\quad \epsilon_p\le y,\quad y\le \frac18,
\]
\[
0\le \delta_l,\quad \delta_l\le \frac14,
\]
\[
(1-\epsilon_p)\Delta_K\le U\Delta_0,\qquad (1-y)U\le \delta_q,\qquad (1-\delta_l)\Delta_0\le D.
\]
Then
\[
\frac{\Delta_K}{\delta_q}\le 2D.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.UnipNum -->
**Proposition 10 (Quadratic numerical bound).** Let \(\phi,r,d,\Delta_K,\delta_q\) be real numbers. Assume
\[
0\le \phi,\qquad 1\le r,\qquad 0\le d,\qquad \frac{\Delta_K}{\delta_q}\le 3d.
\]
Then
\[
\phi\,r\,\frac{r-1}{2}\left(d+\frac{\Delta_K}{\delta_q}\right)\le 2\phi r^2 d.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.BudgetNum -->
**Proposition 11 (Budget numerical bound).** Let \(\Delta_K,\delta_q,D,B\) be real numbers. Assume
\[
0<\delta_q,\qquad 0<D,\qquad 0\le B,\qquad \frac{\Delta_K}{\delta_q}\le 3D.
\]
Then
\[
\frac{2(2\Delta_K B)}{\delta_q D}\le 12B.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.errGood -->
**Definition 12 (Error term function).** Let \(Y,X_2,A_1,A_2,\kappa,T\) be real numbers and let \(\theta,\alpha:\mathbb N\to\mathbb R\) be sequences. For \(p\in\mathbb N\), define
\[
E(Y,X_2,A_1,A_2,\kappa,T;\theta,\alpha;p)
=
\begin{cases}
2\left(\dfrac{A_1}{p}+\kappa\theta_p+T\alpha_p+\mathbf 1_{X_2<p}\dfrac{A_2}{p^2}\right)+2, & p\le Y,\\[1.2ex]
0, & p>Y,
\end{cases}
\]
where \(\mathbf 1_{X_2<p}\) is \(1\) if \(X_2<p\) and \(0\) otherwise.

<!-- lean: Formalism.EigenvalueLevelCeiling.PrimeSums -->
**Proposition 13 (Prime-sum hypotheses).** Let \(Y,X_2,T,C_\theta,C_\alpha\) be real numbers and let \(\theta,\alpha:\mathbb N\to\mathbb R\). The assertion is the conjunction of the following five statements.

1. For every finite set \(Q\) of primes \(p\le Y\),
\[
\sum_{p\in Q}\frac{\log p}{p}\le \log Y.
\]
2. For every finite set \(Q\) of primes \(p\le Y\),
\[
\sum_{p\in Q}\log p\le 1.02\,Y.
\]
3. For every finite set \(Q\) of primes \(p>X_2\),
\[
\sum_{p\in Q}\frac{\log p}{p^2}\le \frac{2.04}{X_2}.
\]
4. For every finite set \(Q\) of primes,
\[
\sum_{p\in Q}\theta_p\log p\le C_\theta.
\]
5. For every finite set \(Q\) of primes,
\[
T\sum_{p\in Q}\alpha_p\log p\le C_\alpha.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.ErrSumGood -->
**Proposition 14 (Error-sum bound).** Let \(P\) be a finite set of primes. Let \(Y,X_2,A_1,A_2,\kappa,T,C_\theta,C_\alpha\) be real numbers and let \(\theta,\alpha:\mathbb N\to\mathbb R\). Assume
\[
1<Y,\quad 0<X_2,\quad 0\le A_1,\quad 0\le A_2,\quad 0\le \kappa,\quad 0\le T,
\]
\[
\theta_p\ge 0\ \text{for all }p,\qquad \alpha_p\ge 0\ \text{for all }p,
\]
and assume the prime-sum hypotheses of Proposition 13. Then
\[
\sum_{p\in P}\log p\,E(Y,X_2,A_1,A_2,\kappa,T;\theta,\alpha;p)
\le
2\left(A_1\log Y+\kappa C_\theta+C_\alpha+\frac{2.04A_2}{X_2}+1.02Y\right).
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.OnSum -->
**Proposition 15 (Summation over places with bad primes).** Let \(K\) be as above, let \(S\) be a finite set of height-one primes, let \(\mathrm{Bad}\) be a finite set of natural numbers, and let \(b=(b_p)_{p\in\mathbb N}\) be a sequence of nonnegative real numbers. Let \(Y,X_2,A_1,A_2,\kappa,T,C_\theta,C_\alpha\) be real numbers and let \(\theta,\alpha:\mathbb N\to\mathbb R\). Assume the same hypotheses as in Proposition 14:
\[
1<Y,\quad 0<X_2,\quad 0\le A_1,\quad 0\le A_2,\quad 0\le \kappa,\quad 0\le T,
\]
\[
\theta_p\ge 0,\qquad \alpha_p\ge 0\ \text{for all }p,
\]
and the prime-sum hypotheses of Proposition 13. Let \(e_w\) be real numbers indexed by \(w\in S\), and assume that for every \(w\in S\),
\[
e_w\le
\begin{cases}
b_{\chi_w}, & \chi_w\in \mathrm{Bad},\\
E(Y,X_2,A_1,A_2,\kappa,T;\theta,\alpha;\chi_w), & \chi_w\notin \mathrm{Bad}.
\end{cases}
\]
Then
\[
\sum_{w\in S}\lambda_w\varrho_w e_w
\le
2\left(A_1\log Y+\kappa C_\theta+C_\alpha+\frac{2.04A_2}{X_2}+1.02Y\right)
+\sum_{p\in \mathrm{Bad}}\log p\, b_p.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.AbsorbOn -->
**Proposition 16 (Absorption inequality).** Let \(C,\gamma_b,L,x_e,\phi,m,b,\kappa,w_s,S_e,Y,X_2,\omega\) be real numbers. Assume
\[
1\le C,\quad 0\le \gamma_b,\quad 1\le L,\quad L\le x_e,\quad 1\le \phi,\quad 1\le m,\quad 0<b,
\]
\[
1\le \kappa,\quad \log\kappa\le L,\quad 0\le w_s,\quad w_s\le 2\phi b,\quad 0\le S_e,\quad \kappa S_e L\le mb,
\]
\[
1<Y,\quad \log Y\le 2L,\quad Y\le mb,\quad \kappa\le X_2,\quad \omega\le \gamma_b(\phi m b L).
\]
Then
\[
\begin{aligned}
&2\Big(C(\log\kappa\cdot m w_s+\phi\kappa S_e)\log Y
+C\kappa w_s(C/\kappa)+Cmb
+\frac{2.04C\kappa w_s}{X_2}+1.02Y\Big)\\
&\qquad+\omega+12\phi mb
\le
(4C^2+25C+\gamma_b+12)x_e(\phi m b L).
\end{aligned}
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.UnitChange -->
**Proposition 17 (Unit scaling identity).** Let \(\rho,x,y,d,r,\zeta,\delta,\epsilon\) be real numbers with \(\rho>0\) and \(\delta>0\). Then
\[
(x+y)d+\frac{r+\zeta y}{\delta}+\epsilon
=
\rho\left(\left(\frac{x}{\rho}+\frac{y}{\rho}\right)d
+\frac{r/\rho+\zeta(y/\rho)}{\delta}
+\frac{\epsilon}{\rho}\right).
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.OnExport -->
**Proposition 18 (Export inequality for lattice indices).** Let \(K\) be as above and let \(D\) be a positive natural number. Let \(\mathcal T\) be a set of parameters and let \(\mu_w\in\mathcal T\) be given for each height-one prime \(w\) of \(\mathcal O_K\). Let \(J\) be a finite index set and let \(d_j\in\mathbb N\) satisfy \(d_j=D\) for all \(j\in J\). For each \(j\in J\), let \(M_j\subseteq K^{d_j}\) be an \(\mathcal O_K\)-submodule; for each \(j\in J\) and \(t\in\mathcal T\), let \(T_j(t)\subseteq K^{d_j}\) be an \(\mathcal O_K\)-submodule and let \(\theta_j(t)\) be a \(d_j\times d_j\) matrix over \(K\). For each height-one prime \(w\) and \(j\in J\), put
\[
L_{j,w}=\theta_j(\mu_w)\,T_j(\mu_w).
\]
Let \(S\) be a finite set of height-one primes. Let
\[
e_{w,j},\quad r_{w,j},\quad \epsilon_{w,j},\quad F_{w,j},\quad \mathcal E_{w,j},\quad \mathcal J_{w,j}
\]
be real numbers defined for all height-one primes \(w\) and all \(j\in J\), let \(U_w,G_w\) be real numbers defined for all height-one primes \(w\), let \(\Delta_j,A_j,B_j,\mathsf E_j\) be real numbers for \(j\in J\), and let \(\delta,E_3\) be real with \(\delta>0\).

Assume the following ten conditions.

1. For every \(w\in S\) and \(j\in J\),
\[
\operatorname{ind}_w(M_j,L_{j,w})
\le
\varrho_w\left((e_{w,j}+U_w)d_j+\frac{r_{w,j}+\Delta_j U_w}{\delta}+\epsilon_{w,j}\right).
\]
2. For every \(w\in S\) and \(j\in J\),
\[
\operatorname{ind}_{\overline w}(M_j,L_{j,w})
\le
\varrho_{\overline w}\left((e_{\overline w,j}+U_{\overline w})d_j
+\frac{r_{\overline w,j}+\Delta_j U_{\overline w}}{\delta}
+\epsilon_{\overline w,j}\right).
\]
3. For every \(j\in J\),
\[
\frac{\Delta_j}{\delta}\le 3D.
\]
4. For every \(w\in S\),
\[
0\le U_w,\qquad U_{\overline w}=U_w,\qquad 4U_w\le G_w.
\]
5. For every \(w\in S\) and \(j\in J\),
\[
e_{w,j}+e_{\overline w,j}-2F_{w,j}+2G_w\le \mathcal E_{w,j}.
\]
6. For every \(w\in S\),
\[
\sum_{j\in J}\left(\epsilon_{w,j}+\epsilon_{\overline w,j}\right)\le \frac{1}{\chi_w^2}.
\]
7. For every \(j\in J\),
\[
\sum_{w\in S}\lambda_w\varrho_w\mathcal E_{w,j}\le A_j.
\]
8. For every \(j\in J\) and every finite set \(S'\) of height-one primes,
\[
\sum_{w\in S'}\lambda_w\varrho_w r_{w,j}\le B_j.
\]
9. For every \(j\in J\),
\[
\sum_{w\in S}\lambda_w\mathcal J_{w,j}\le \mathsf E_j.
\]
10.
\[
\sum_{w\in S}\lambda_w\varrho_w\frac{2}{\chi_w^2}\le E_3.
\]

Then the following three conclusions hold.

(A) For every \(w\in S\),
\[
\begin{aligned}
&\sum_{j\in J}\left(\operatorname{ind}_w(M_j,L_{j,w})
+\operatorname{ind}_{\overline w}(M_j,L_{j,w})\right)\\
&\qquad\le
\left(
\sum_{j\in J}\left(2\varrho_w F_{w,j}
+\varrho_w\left(\mathcal E_{w,j}
+\frac{r_{w,j}+r_{\overline w,j}}{\delta D}\right)\right)
+\frac{2}{\eta_w^2}
\right)D.
\end{aligned}
\]

(B) For every \(j\in J\),
\[
\sum_{w\in S}\lambda_w\left(
\varrho_w\left(\mathcal E_{w,j}
+\frac{r_{w,j}+r_{\overline w,j}}{\delta D}\right)
+\mathcal J_{w,j}
\right)
\le
A_j+\frac{2B_j}{\delta D}+\mathsf E_j.
\]

(C)
\[
\sum_{w\in S}\lambda_w\frac{2}{\eta_w^2}\le E_3.
\]
