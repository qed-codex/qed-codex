---
module: "src/Formalism/LocalRingCardinality/DataForced.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We develop the Frobenius orbit action on place pairs, prove its periodicity and the shift invariance of a linear-programming orbit functional, and define the forced local values assigned to primes and places in a size datum. We establish the case-splitting and above-scale vanishing properties of these forced values, prove that conjugate places share the same residue characteristic and therefore the same forced value, show that replacing the place function of a size datum by the forced value satisfies the forced-value condition, and formulate the Fock-degree, ramified, and inert size bounds.

Fix an ambient arithmetic datum \(D\). Its rank parameters are natural numbers \(k,m,n\) with \(f_D=2n\), and its host data supply a host prime \(\delta_D\), two distinguished primes \(g_0,g_1\) with \(\mathrm{gt}_D=\{g_0,g_1\}\), a prime-class function \(\mathrm{cls}_D\) taking values in the six classes
\[
\mathrm{splitK},\quad \mathrm{signal},\quad \mathrm{inertClass},\quad \mathrm{ram2},\quad \mathrm{ramQ},\quad \mathrm{ramD},
\]
and a finite additive abelian group \(A\) of order \(n\). Let \(M_A\) be the multiplicative copy of \(A\) with canonical isomorphism \(\iota:A\xrightarrow{\sim} M_A\), let \(G_0=(\mathbb Z^\times)^2\), and set \(G=G_0\times M_A\) and \(\mathbb B=\{0,1\}\). Let \(\chi:G\to\mathbb Z^\times\) be the second projection on \(G_0\), so that \(\Psi=\ker\chi\) is an index-two subgroup of \(G\). Define
\[
\tau_1(u)=((1,1),\iota(u)),\qquad \tau_2(u)=((-1,1),\iota(u))
\qquad (u\in A).
\]
Set
\[
\mathrm{Sg}(p)\iff \mathrm{cls}_D(p)=\mathrm{signal},\qquad
\mathrm{Zero}(p)\iff \mathrm{cls}_D(p)=\mathrm{inertClass}.
\]
The row data of \(D\) provide a finite index set \(\mathcal T_D\) with a bijection \(\theta_D:\mathcal T_D\xrightarrow{\sim}\Psi\), a set \(\mathcal P_D\) of places of the ambient number field \(LL\), a conjugation involution \(w\mapsto\overline w\) on \(\mathcal P_D\), and for each \(w\in\mathcal P_D\) its prime residue characteristic \(\operatorname{resChar}(w)\), its additive valuation \(v_w:LL\to\mathbb Z\cup\{\infty\}\), and its positive ramification index \(\operatorname{ramIdx}(w)\). They also provide a base tuple \(\mu_0\) and a tuple \(\mu_w\) for each place \(w\in\mathcal P_D\).

For a prime \(p\), let \(\mathrm{frobSet}(D,p)\subseteq G\) be the set of elements \(g\in G\) such that there exist a prime ideal \(\mathfrak P\) of the ring of integers \(\mathcal O_E\) of the host number field \(E\) lying over \((p)\) and a Galois automorphism \(\sigma\in\operatorname{Gal}(E/\mathbb Q)\) that is an arithmetic Frobenius at \(\mathfrak P\) and corresponds to \(g\) under the host Galois identification \(\operatorname{Gal}(E/\mathbb Q)\xrightarrow{\sim} G\). Choose an element \(\gamma_p\in\mathrm{frobSet}(D,p)\) (when this set is nonempty, and a fixed element of \(G\) otherwise), and define \(h_p\in A\) as the image under \(\iota^{-1}:M_A\to A\) of the \(M_A\)-component of \(\gamma_p\). Define the parity bit
\[
\mathrm{odd}_p(e)=
\begin{cases}
1,& \mathrm{Sg}(p)\text{ and }e\text{ is odd},\\
0,&\text{otherwise},
\end{cases}
\]
and for \(t\in A\) and \(e\in\mathbb N\), set
\[
\operatorname{partner}(D,p,t,e)=(\mathrm{odd}_p(e),\,t+e\,h_p).
\]
Define the additive period
\[
n_p=
\begin{cases}
2\operatorname{addOrderOf}(2h_p),& \mathrm{Sg}(p),\\
\operatorname{addOrderOf}(h_p),& \text{otherwise}.
\end{cases}
\]
For each \(\rho\in\mathcal T_D\), the base parameter \(h_\rho\) has rational coordinates \(e_{\rho,i}\) (\(0\le i<m\)). For \(j\in\mathbb N\) and \(\rho\in\mathcal T_D\), set
\[
\mathrm{wj}_D(j,\rho)=
\begin{cases}
e_{\rho,\,j\dot-1},& j\dot-1<m,\\
0,& j\dot-1\ge m,
\end{cases}
\]
where \(j\dot-1=\max(j-1,0)\) is truncated subtraction and \(e_{\rho,\,j\dot-1}\) is regarded as a real number. For a size datum \(L\), let \(\xi_L>1\) and \(\varepsilon_L>0\) be its scale parameters, let \(Sc_L\) and \(\eta_L\) be its real size parameters, let \(\mathrm{supp}_L\subseteq\mathcal P_D\) be its finite support, and let \(F_L(j,w)\) be its real-valued place function. Define
\[
X''_L(N)=\xi_L\,N\,\exp\!\bigl(\xi_L^{\varepsilon_L/3}\bigr),
\qquad
\beta_L=\xi_L\exp\!\bigl(\xi_L^{\varepsilon_L}-\xi_L^{\varepsilon_L/3}\bigr),
\]
and set \(\mathrm{lifts}_D=\{j\in\mathbb N\mid 1\le j\le m\}\). For \(\ell,d\in\mathbb N\) with \(d\neq0\) and \(\Delta:\mathbb Z/d\mathbb Z\to\mathbb R\), define \(\mathcal F(\ell,d,\Delta)\) to be the set of \(\eta\in\mathbb R\) for which there exist nonnegative reals \(x_{s,i}\), indexed by \(s\in\mathbb Z/d\mathbb Z\) and \(i\in\mathbb N\), such that \(x_{s,i}=0\) whenever \(i\) is even or \(d\le i\), and
\[
\sum_{i=0}^{d-1}\ell^i x_{s,i}+\sum_{i=0}^{d-1}x_{s-i,i}\le \Delta_s
\quad\text{for all }s,
\qquad
\eta=\sum_{s\in\mathbb Z/d\mathbb Z}\sum_{i=0}^{d-1}x_{s,i}.
\]
Define
\[
\Lambda(\ell,d,\Delta)=
\frac{\ell}{\ell^2-1}\sum_{s\in\mathbb Z/d\mathbb Z}\Delta_s
-\sup \mathcal F(\ell,d,\Delta).
\]

<!-- lean: Formalism.BasicNotions.plGG_mem_Psi -->
**Theorem (The place map lands in the kernel subgroup).** For \(z=(b,u)\in\mathbb B\times A\), define
\[
\pi_D(z)=
\begin{cases}
\tau_2(u),& b=1,\\
\tau_1(u),& b=0.
\end{cases}
\]
Then \(\pi_D(z)\in\Psi\).

Proof. Both \(\tau_1(u)\) and \(\tau_2(u)\) have second \(G_0\)-coordinate equal to \(1\), hence lie in the kernel of \(\chi\). Therefore every \(\pi_D(z)\) lies in \(\Psi\).

<!-- lean: Formalism.BasicNotions.tauPl -->
**Definition (Parameter label of a place pair).** Using the equivalence \(\theta_D:\mathcal T_D\to\Psi\), define
\[
\tau\mathrm{Pl}_D(z)=\theta_D^{-1}(\pi_D(z))\in\mathcal T_D.
\]
This is well defined by the preceding theorem.

<!-- lean: Formalism.BasicNotions.wPl -->
**Definition (Weight of a place pair).** For \(j\in\mathbb N\) and \(z\in\mathbb B\times A\), set
\[
\mathrm{WPl}_{D,j}(z)=\mathrm{wj}_D(j,\tau\mathrm{Pl}_D(z)).
\]

<!-- lean: Formalism.BasicNotions.posPl -->
**Definition (Position action).** For \(p\in\mathbb N\), \(z=(b,u)\in\mathbb B\times A\), and \(e\in\mathbb N\), define
\[
\sigma_{D,p}^e(z)=\bigl(b\oplus \mathrm{odd}_p(e),\;u+e\,h_p\bigr),
\]
where \(\oplus\) is addition modulo \(2\).

<!-- lean: Formalism.BasicNotions.positionPlace_conjugate_partner -->
**Theorem (Recovering the partner map).** For \(t\in A\) and \(e\in\mathbb N\),
\[
\sigma_{D,p}^e(0,t)=\operatorname{partner}(D,p,t,e).
\]
Proof. This is immediate from the definitions, since \(0\oplus \mathrm{odd}_p(e)=\mathrm{odd}_p(e)\).

<!-- lean: Formalism.BasicNotions.posPl_zero -->
**Theorem (The action at zero).** For every \(z\in\mathbb B\times A\),
\[
\sigma_{D,p}^0(z)=z.
\]
Proof. The bit \(\mathrm{odd}_p(0)\) is \(0\), and \(0\cdot h_p=0\).

<!-- lean: Formalism.BasicNotions.posPl_add -->
**Theorem (Additivity of the action).** For all \(z\in\mathbb B\times A\) and \(a,b\in\mathbb N\),
\[
\sigma_{D,p}^b(\sigma_{D,p}^a(z))=\sigma_{D,p}^{a+b}(z).
\]
Proof. The \(A\)-coordinate adds the increments \(a h_p\) and \(b h_p\), giving \((a+b)h_p\). The parity bits add modulo \(2\), using that an integer sum is odd exactly when the two summands have opposite parity. If \(\mathrm{Sg}(p)\) fails, all parity bits vanish.

<!-- lean: Formalism.BasicNotions.nP_neZero -->
**Theorem (Nonvanishing of the period).** The natural number \(n_p\) is nonzero; indeed \(n_p>0\).

Proof. Because \(A\) is a finite additive group, every element of \(A\) has finite, positive additive order. In particular, \(\operatorname{addOrderOf}(h_p)>0\) and \(\operatorname{addOrderOf}(2h_p)>0\). If \(\mathrm{Sg}(p)\) holds, \(n_p=2\operatorname{addOrderOf}(2h_p)>0\); otherwise \(n_p=\operatorname{addOrderOf}(h_p)>0\). Hence \(n_p>0\).

<!-- lean: Formalism.BasicNotions.posPl_period -->
**Theorem (Periodicity of the action).** For every \(z\in\mathbb B\times A\),
\[
\sigma_{D,p}^{n_p}(z)=z.
\]
Proof. If \(\mathrm{Sg}(p)\) holds, then \(n_p=2\operatorname{addOrderOf}(2h_p)\), so \(n_p h_p=\operatorname{addOrderOf}(2h_p)(2h_p)=0\); also \(n_p\) is even, so the parity bit is \(0\). If \(\mathrm{Sg}(p)\) fails, then \(n_p h_p=\operatorname{addOrderOf}(h_p)h_p=0\) and the parity bit vanishes by definition. Thus both coordinates return to their original values.

<!-- lean: Formalism.BasicNotions.posPl_mul_period -->
**Theorem (Multiples of the period).** For every \(z\in\mathbb B\times A\) and \(c\in\mathbb N\),
\[
\sigma_{D,p}^{n_p c}(z)=z.
\]
Proof. Induct on \(c\). The case \(c=0\) is the zero-action theorem. For the successor step, use additivity to write \(\sigma_{D,p}^{n_p(c+1)}\) as the \(n_p\)-fold action after \(\sigma_{D,p}^{n_p c}\); the induction hypothesis and periodicity finish.

<!-- lean: Formalism.BasicNotions.posPl_mod -->
**Theorem (Reduction modulo the period).** For every \(e\in\mathbb N\),
\[
\sigma_{D,p}^{e\bmod n_p}(z)=\sigma_{D,p}^{e}(z).
\]
Proof. Write \(e=(e/n_p)n_p+(e\bmod n_p)\). By additivity, applying the action \(e\) times is the same as first applying a multiple of \(n_p\), which is the identity by the preceding theorem, and then applying \(e\bmod n_p\).

<!-- lean: Formalism.BasicNotions.lpFeasible_shift_sub -->
**Theorem (Feasible sets are monotone under shifts of the data).** Let \(\ell,d\in\mathbb N\) with \(d\neq0\), let \(\Delta:\mathbb Z/d\to\mathbb R\), and let \(\gamma\in\mathbb Z/d\). Then
\[
\mathcal F(\ell,d,\Delta\circ(+\gamma))\subseteq\mathcal F(\ell,d,\Delta),
\]
where \((\Delta\circ(+\gamma))(s)=\Delta(s+\gamma)\).
Proof. Suppose \(\eta\) is represented by a family \(x_{s,i}\) for the shifted data \(\Delta_{s+\gamma}\). Define \(x'_{s,i}=x_{s-\gamma,i}\). The support and nonnegativity conditions are inherited. The inequality for \(x'\) at \(s\) is exactly the inequality for \(x\) at \(s-\gamma\), because the right side becomes \(\Delta_{s-\gamma+\gamma}=\Delta_s\). The total sum is unchanged by reindexing \(s\mapsto s-\gamma\). The hypothesis \(d\neq0\) ensures that \(\mathbb Z/d\) is finite and these reindexings are legitimate.

<!-- lean: Formalism.BasicNotions.lpF_shift -->
**Theorem (Shift invariance of the linear-programming functional).** Let \(\ell,d\in\mathbb N\) with \(d\neq0\), let \(\Delta:\mathbb Z/d\to\mathbb R\), and let \(\gamma\in\mathbb Z/d\). Then
\[
\Lambda(\ell,d,\Delta\circ(+\gamma))=\Lambda(\ell,d,\Delta).
\]
Proof. The preceding theorem applied to \(\gamma\) and to \(-\gamma\) gives equality of the two feasible sets. The sum of \(\Delta\) over \(\mathbb Z/d\) is unchanged by the shift \(s\mapsto s+\gamma\). Hence both terms in \(\Lambda\) agree.

<!-- lean: Formalism.BasicNotions.FOrb -->
**Definition (Orbit value).** For \(j,p\in\mathbb N\) and \(z\in\mathbb B\times A\), define
\[
\Phi_{D,j,p}(z)=
\Lambda\!\left(p,n_p,\; s\mapsto (k-1)\mathrm{WPl}_{D,j}(\sigma_{D,p}^{\tilde s}(z))\right).
\]
Here \(s\in\mathbb Z/n_p\mathbb Z\) and \(\tilde s\in\{0,\dots,n_p-1\}\) is its canonical natural representative. This is well defined by periodicity.

<!-- lean: Formalism.BasicNotions.FOrb_step -->
**Theorem (Invariance of the orbit value).** For every \(e\in\mathbb N\),
\[
\Phi_{D,j,p}(\sigma_{D,p}^e(z))=\Phi_{D,j,p}(z).
\]
Proof. By additivity and reduction modulo \(n_p\), the profile \(s\mapsto \mathrm{WPl}_{D,j}(\sigma_{D,p}^{\tilde s}(\sigma_{D,p}^e(z)))\) is the shift by \(e\bmod n_p\) of the profile \(s\mapsto \mathrm{WPl}_{D,j}(\sigma_{D,p}^{\tilde s}(z))\). The shift-invariance theorem for \(\Lambda\) then gives the equality.

<!-- lean: Formalism.BasicNotions.FInert -->
**Definition (Inert value).** For \(j,p\in\mathbb N\), define
\[
\mathrm{Inert}_{D,j}(p)=
\begin{cases}
\displaystyle \sum_{\rho\in\mathcal T_D}\frac{(k-1)\mathrm{wj}_D(j,\rho)}{p^2-1},
& \mathrm{Zero}(p)\text{ and }h_p=0,\\[1.2ex]
\displaystyle \frac{\sum_{z\in\mathbb B\times A}\Phi_{D,j,p}(z)}{n_p},
& \text{otherwise}.
\end{cases}
\]

<!-- lean: Formalism.BasicNotions.FRamD -->
**Definition (Ramified value at the host prime).** For \(j\in\mathbb N\), define
\[
\mathrm{Ram}_{D,j}=
-\frac{k-1}{2}\sum_{u\in A}
\min\!\bigl(\mathrm{WPl}_{D,j}(0,u),\,\mathrm{WPl}_{D,j}(1,u)\bigr).
\]

<!-- lean: Formalism.BasicNotions.fockDeg -->
**Definition (Fock degree).** For each \(j\in\mathbb N\) and \(\rho\in\mathcal T_D\), the row data supply integer weight-parameter families \(\kappa^{\mathrm{big}}_{D,j,\rho}(a)\) for \(0\le a<k+j-1\) and \(\kappa^{\mathrm{small}}_{D,j,\rho}(a)\) for \(0\le a<m-j\). Define
\[
\mathrm{Fock}_{D,j}
=
\sum_{\rho\in\mathcal T_D}
\left(
\sum_{a=0}^{k+j-2}\bigl|\kappa^{\mathrm{big}}_{D,j,\rho}(a)\bigr|
+
\sum_{a=0}^{m-j-1}\bigl|\kappa^{\mathrm{small}}_{D,j,\rho}(a)\bigr|
\right)\in\mathbb Z.
\]

<!-- lean: Formalism.BasicNotions.FTypeG -->
**Definition (Fock-type value).** Define
\[
\mathrm{Type}_{D,j}=-\frac{\mathrm{Fock}_{D,j}}{2}\in\mathbb R.
\]

<!-- lean: Formalism.BasicNotions.FvalP -->
**Definition (Prime-by-prime forced value).** For a size datum \(L\), \(j\in\mathbb N\), and \(p\in\mathbb N\), define
\[
\mathrm{ValP}_{L,j}(p)=
\begin{cases}
\mathrm{Type}_{D,j}, & p\in\mathrm{gt}_D,\\[0.6ex]
\mathrm{Ram}_{D,j}, & p\notin\mathrm{gt}_D\text{ and }\mathrm{cls}_D(p)=\mathrm{ramD},\\[0.6ex]
\mathrm{Inert}_{D,j}(p),
& p\notin\mathrm{gt}_D,\ \mathrm{cls}_D(p)\neq\mathrm{ramD},\\[-0.2ex]
& \quad \bigl(\mathrm{Zero}(p)\text{ or }\mathrm{Sg}(p)\bigr)
\text{ and }p\le X''_L(n),\\[0.6ex]
0, & \text{otherwise}.
\end{cases}
\]

<!-- lean: Formalism.BasicNotions.Fval -->
**Definition (Forced value at a place).** For a place \(w\in\mathcal P_D\), define
\[
\mathrm{Val}_{L,j}(w)=\mathrm{ValP}_{L,j}(\operatorname{resChar}(w)).
\]

<!-- lean: Formalism.BasicNotions.SizeData₂.FDef -->
**Definition (The forced-value condition).** A size datum \(L\) satisfies the forced-value condition if for every \(j\in\mathrm{lifts}_D\) and every place \(w\in\mathcal P_D\),
\[
F_L(j,w)=\mathrm{Val}_{L,j}(w).
\]

<!-- lean: Formalism.BasicNotions.posPl_fix -->
**Theorem (A fixed point forces divisibility by the period).** If \(y\in\mathbb B\times A\) and \(c\in\mathbb N\) satisfy
\[
\sigma_{D,p}^c(y)=y,
\]
then \(n_p\mid c\).

Proof. Write \(y=(b,u)\). Equality of the parity bits gives that, if \(\mathrm{Sg}(p)\) holds, then \(c\) is even; if \(\mathrm{Sg}(p)\) fails, there is no parity condition. Equality of the \(A\)-coordinates gives \(c\,h_p=0\). If \(\mathrm{Sg}(p)\) holds, write \(c=2a\); then \(a(2h_p)=0\), so \(\operatorname{addOrderOf}(2h_p)\mid a\), and hence \(n_p=2\operatorname{addOrderOf}(2h_p)\mid c\). If \(\mathrm{Sg}(p)\) fails, then \(\operatorname{addOrderOf}(h_p)\mid c\), so \(n_p\mid c\).

<!-- lean: Formalism.BasicNotions.posPl_inj -->
**Theorem (Injectivity on one period).** If \(r,s<n_p\) and
\[
\sigma_{D,p}^r(z)=\sigma_{D,p}^s(z),
\]
then \(r=s\).

Proof. Assume \(r\le s\) and write \(s=r+c\). The equality becomes
\[
\sigma_{D,p}^c(\sigma_{D,p}^r(z))=\sigma_{D,p}^r(z).
\]
By the fixed-point divisibility theorem, \(n_p\mid c\). Since \(s<n_p\) and \(r\ge0\), we have \(c=s-r<n_p\), hence \(c=0\). Thus \(r=s\). The case \(s\le r\) is symmetric.

<!-- lean: Formalism.BasicNotions.sum_orbits -->
**Theorem (Orbit-sum identity).** Let \(T\subseteq\mathbb B\times A\) be a complete set of representatives for the action \(\sigma_{D,p}\): every \(z\) has a unique \(r\in T\) and some \(e\in\mathbb N\) with \(\sigma_{D,p}^e(r)=z\). Then
\[
\frac{1}{n_p}\sum_{z\in\mathbb B\times A}\Phi_{D,j,p}(z)
=
\sum_{r\in T}\Phi_{D,j,p}(r).
\]
Proof. By reduction modulo the period, every \(z\) is represented as \(\sigma_{D,p}^e(r)\) with \(r\in T\) and \(0\le e<n_p\). By injectivity on one period, this representation is unique on the range \(0\le e<n_p\). Hence the map \((r,e)\mapsto\sigma_{D,p}^e(r)\) is a bijection from \(T\times\{0,\dots,n_p-1\}\) to \(\mathbb B\times A\). Summing \(\Phi_{D,j,p}\) over the right side and using invariance of the orbit value, each \(r\) contributes \(n_p\Phi_{D,j,p}(r)\). Dividing by the nonzero integer \(n_p\) gives the identity.

<!-- lean: Formalism.BasicNotions.cls_ramD -->
**Theorem (The ramified class occurs only at the host prime).** If
\[
\mathrm{cls}_D(p)=\mathrm{ramD},
\]
then \(p=\delta_D\).

Proof. The prime-class function is defined by a nested case distinction: first small primes, then the host prime \(q\), then the host prime \(d=\delta_D\), then a Jacobi-symbol split class, then a signal class, and finally the inert class. The value \(\mathrm{ramD}\) can only be produced by the branch \(p=\delta_D\). Hence the equality forces \(p=\delta_D\).

<!-- lean: Formalism.BasicNotions.FvalP_g -->
**Theorem (Value at the two primes \(g_0\) and \(g_1\)).** If \(p\in\mathrm{gt}_D\), then
\[
\mathrm{ValP}_{L,j}(p)=\mathrm{Type}_{D,j}.
\]
Proof. This is the first branch in the definition of \(\mathrm{ValP}\).

<!-- lean: Formalism.BasicNotions.FvalP_d -->
**Theorem (Value at the ramified host prime).** If \(p\notin\mathrm{gt}_D\) and \(\mathrm{cls}_D(p)=\mathrm{ramD}\), then
\[
\mathrm{ValP}_{L,j}(p)=\mathrm{Ram}_{D,j}.
\]
Proof. The first branch fails by \(p\notin\mathrm{gt}_D\), and the second branch is satisfied by \(\mathrm{cls}_D(p)=\mathrm{ramD}\).

<!-- lean: Formalism.BasicNotions.FvalP_inert -->
**Theorem (Value at inert or signal primes below the scale).** If \(p\notin\mathrm{gt}_D\), and either \(\mathrm{Zero}(p)\) or \(\mathrm{Sg}(p)\) holds, and \(p\le X''_L(n)\), then
\[
\mathrm{ValP}_{L,j}(p)=\mathrm{Inert}_{D,j}(p).
\]
Proof. The first branch fails by \(p\notin\mathrm{gt}_D\). The class is inert or signal, hence is not \(\mathrm{ramD}\), so the second branch fails. The third branch is exactly the stated condition.

<!-- lean: Formalism.BasicNotions.FvalP_split -->
**Theorem (Vanishing at split and auxiliary ramified classes).** If \(p\notin\mathrm{gt}_D\) and
\[
\mathrm{cls}_D(p)\in\{\mathrm{splitK},\mathrm{ram2},\mathrm{ramQ}\},
\]
then
\[
\mathrm{ValP}_{L,j}(p)=0.
\]
Proof. The first branch fails by \(p\notin\mathrm{gt}_D\). The class is neither \(\mathrm{ramD}\) nor inert/signal, so the second and third branches fail. Hence the final branch gives \(0\).

<!-- lean: Formalism.BasicNotions.FvalP_above -->
**Theorem (Vanishing above the scale).** If
\[
X''_L(n)<p,\qquad p\notin\mathrm{gt}_D,\qquad p\neq\delta_D,
\]
then
\[
\mathrm{ValP}_{L,j}(p)=0.
\]
Proof. The first branch fails by \(p\notin\mathrm{gt}_D\). If the second branch held, then \(\mathrm{cls}_D(p)=\mathrm{ramD}\), and the ramified-class theorem would give \(p=\delta_D\), contrary to the hypothesis. The third branch fails because it requires \(p\le X''_L(n)\), whereas \(X''_L(n)<p\). Thus only the final branch remains.

<!-- lean: Formalism.BasicNotions.addVal_natCast_nonneg -->
**Theorem (Natural numbers have nonnegative valuation).** Let \(K\) be a field and let \(v:K\to\mathbb Z\cup\{\infty\}\) be an additive valuation on \(K\). For every natural number \(N\),
\[
0\le v(N).
\]
Proof. Use induction on \(N\). For \(N=0\), \(v(0)=\infty\ge0\). For the successor step,
\[
v(N+1)\ge \min(v(N),v(1)).
\]
The induction hypothesis gives \(v(N)\ge0\), and \(v(1)=0\). Hence \(\min(v(N),v(1))=0\), so \(v(N+1)\ge0\).

<!-- lean: Formalism.BasicNotions.resChar_conj -->
**Theorem (Conjugate places have the same residue characteristic).** For every place \(w\in\mathcal P_D\),
\[
\operatorname{resChar}(\overline w)=\operatorname{resChar}(w).
\]
Proof. Let \(p=\operatorname{resChar}(w)\) and \(q=\operatorname{resChar}(\overline w)\). Suppose \(p\neq q\). Since \(p,q\) are distinct primes, they are coprime; choose \(c\) with \(pc\equiv1\pmod q\). Write \(pc=qN+1\). Put \(v=v_{\overline w}\). The normalization gives \(v(q)=\operatorname{ramIdx}(\overline w)>0\). Also
\[
v(p)=v_{\overline w}(p)=v_w(\overline p)=v_w(p)=\operatorname{ramIdx}(w)>0,
\]
because \(p\) is a natural number and conjugation fixes it. By the preceding theorem, \(v(c)\ge0\) and \(v(N)\ge0\), so \(v(pc)>0\) and \(v(qN)>0\). But \(pc-qN=1\), hence the ultrametric inequality gives
\[
v(1)=v(pc-qN)\ge \min(v(pc),v(qN))>0.
\]
This contradicts \(v(1)=0\). Therefore \(p=q\).

<!-- lean: Formalism.BasicNotions.Fval_conj -->
**Theorem (Conjugation invariance of the forced value).** For every place \(w\in\mathcal P_D\),
\[
\mathrm{Val}_{L,j}(\overline w)=\mathrm{Val}_{L,j}(w).
\]
Proof. By definition, \(\mathrm{Val}_{L,j}\) at a place depends only on its residue characteristic. The conjugate-place theorem gives \(\operatorname{resChar}(\overline w)=\operatorname{resChar}(w)\).

<!-- lean: Formalism.BasicNotions.SizeData₂.withFval -->
**Definition (Replacing the place function by the forced value).** Let \(L\) be a size datum. Suppose:
1. for all \(j\) and all places \(w\), if \(w\notin\mathrm{supp}_L\), then \(\mathrm{Val}_{L,j}(w)=0\);
2. for all places \(w\) with \(\mu_w=\mu_0\) and all \(j\in\mathrm{lifts}_D\), one has \(\mathrm{Val}_{L,j}(w)=0\).

Define \(L^{\mathrm F}\) to be the size datum obtained from \(L\) by replacing its place function \(F_L\) by
\[
F_{L^{\mathrm F}}(j,w)=\mathrm{Val}_{L,j}(w),
\]
leaving all other fields unchanged. The support condition for \(F_{L^{\mathrm F}}\) follows from the first hypothesis. The untwisted condition follows from the second hypothesis together with the unchanged first component. Conjugation invariance follows from the conjugation-invariance theorem. The above-the-scale vanishing condition follows from the vanishing-above-the-scale theorem.

<!-- lean: Formalism.BasicNotions.SizeData₂.withFval_FDef -->
**Theorem (The replacement satisfies the forced-value condition).** Under the two hypotheses of the preceding definition, the size datum \(L^{\mathrm F}\) satisfies the forced-value condition. That is, for every \(j\in\mathrm{lifts}_D\) and every place \(w\),
\[
F_{L^{\mathrm F}}(j,w)=\mathrm{Val}_{L^{\mathrm F},j}(w).
\]
Proof. By construction, \(F_{L^{\mathrm F}}(j,w)=\mathrm{Val}_{L,j}(w)\). The datum \(L^{\mathrm F}\) has the same scale and the same set \(\mathrm{gt}_D\) as \(L\), and the prime-by-prime forced value depends on a size datum only through those data. Hence \(\mathrm{Val}_{L^{\mathrm F},j}(w)=\mathrm{Val}_{L,j}(w)\) for all \(j,w\).

<!-- lean: Formalism.BasicNotions.SizeData₂.FockDegSize -->
**Definition (Fock-degree size bound).** For a real constant \(C\), a size datum \(L\) satisfies the Fock-degree size bound if for every \(j\in\mathrm{lifts}_D\),
\[
\left|
\mathrm{Fock}_{D,j}
-
\sum_{\rho\in\mathcal T_D}(k-1)\mathrm{wj}_D(j,\rho)
\right|
\le
C\,f_D\,\bigl(k\,Sc_L+m\,\eta_L\bigr).
\]

<!-- lean: Formalism.BasicNotions.SizeData₂.FRamDSize -->
**Definition (Ramified size bound).** A size datum \(L\) satisfies the ramified size bound if for every \(j\in\mathrm{lifts}_D\),
\[
\bigl|\mathrm{Ram}_{D,j}\bigr|
\le
f_D\,k\,\beta_L.
\]

<!-- lean: Formalism.BasicNotions.FInertGe -->
**Definition (Inert lower bound).** The arithmetic datum \(D\) satisfies the inert lower bound if for every \(j\in\mathrm{lifts}_D\), every prime \(p\) with \(\mathrm{Zero}(p)\) or \(\mathrm{Sg}(p)\), and with the fixed weights satisfying
\[
0\le \mathrm{wj}_D(j,\rho)\quad\text{for all }\rho\in\mathcal T_D,
\]
one has
\[
\sum_{\rho\in\mathcal T_D}\frac{(k-1)\mathrm{wj}_D(j,\rho)}{p^2-1}
\le
\mathrm{Inert}_{D,j}(p).
\]
