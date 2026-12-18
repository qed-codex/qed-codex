---
module: "src/Formalism/SizeWindowBrackets/ErrorFormsWeakWindowsFalse.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module sets up numerical error windows and size choices for an \(L\)-function chain formalism. Its central objects are a weighted mean datum \(\mathcal D\), a constants datum \(\mathcal C\), the error text \(\operatorname{ErrText}(\mathcal D)\), the constant \(\operatorname{CErr}(\mathcal C)\), a large-\(x\) condition, several window predicates, and named propositions asserting that the imported error term is bounded by \(x^{\operatorname{CErr}(\mathcal C)\varepsilon}\operatorname{ErrText}(\mathcal D)\) under those windows. It then defines size functions \(b_{\mathrm{Tx}},a_{\mathrm{Tx}},X'_{\mathrm{Tx}},b'_{\mathrm{Tx}},w''_{\mathrm{Tx}},X''_{\mathrm{Tx}}\), a bracket expression, and a joint leading-term growth proposition. All declarations in the module are definitions or named propositions; no theorem is proved.

Throughout, \(U_0\) is a base type, \(W\) assigns a finite set \(W_{u_0}\) to each \(u_0\in U_0\), \(\mathcal I\) is a finite top index set, and \(m,f\in\mathbb N\). When a statement requires nonempty fibers, this is stated explicitly. A weighted mean datum
\[
\mathcal D=(x,\varepsilon,a,b,b',k,L,L_a,B_0,N_c,\gamma,L_{pL},v,\ell_g,\log\gamma,\delta_0,\eta_0,e_0;
a_T,w,d,T,\mu_N,\mu_{\max N},h,\mu_M,\mu_{\max M},E_{eJ},\mu_{CC},\mu_{\min CC},F_o,G_a,T_a,A_{SK},I_O,H_H,\delta,\eta,e)
\]
consists of the displayed real parameters, a function \(a_T:\mathcal I\to\mathbb R\), weights \(w:U_0\to \mathrm{Fin}\,m\to \mathrm{Fin}\,f\to\mathbb R\), and, for each \(u_0\in U_0\) and \(u\in W_{u_0}\), real numbers \(d(u_0,u),T(u_0,u),\mu_N(u_0,u),\mu_{\max N}(u_0,u),h(u_0,u),\mu_M(u_0,u),\mu_{\max M}(u_0,u)\), together with \(E_{eJ}(u_0,u,j)\in\mathbb R\) for \(j\in\mathrm{Fin}\,m\), and real-valued functions \(\mu_{CC},\mu_{\min CC},F_o,G_a,T_a,A_{SK},I_O,H_H,\delta,\eta,e\) on \(U_0\). A constants datum \(\mathcal C\) has real entries
\[
c_{\mathrm{Div}},e_{\mathrm{Div}},c_E,c_H,c_{\mathrm{Count}},c_{\mathrm{Slope}},c_{S1},c_{\mathrm{Loss}},e_{\mathrm{Loss}},c_{HH}.
\]
We write \(n_T=|\mathcal I|\) as a real number and \(S_A=\sum_{t\in\mathcal I}a_T(t)\). For a finite index set, \(\operatorname{mean}(X)\) denotes the average of \(X\), and \(\operatorname{wmean}(d,X)=\sum_i d_iX_i/\sum_i d_i\). Also set
\[
\phi(y)=y\log y-y,\qquad \log\Omega=\gamma+\log(\pi/v)-L_{pL},\qquad
E_e(u_0,u)=\sum_{j=1}^m E_{eJ}(u_0,u,j),
\]
\[
s(u_0)=\operatorname{wmean}\bigl(d(u_0,\cdot),\mu_N(u_0,\cdot)-h(u_0,\cdot)\bigr).
\]
When all fibers \(W_{u_0}\) are nonempty, set
\[
u_F(u_0)=\sup_{u\in W_{u_0}}\bigl(\mu_{\max N}(u_0,u)-h(u_0,u)\bigr)-s(u_0).
\]
The imported main term is
\[
\operatorname{Main}(u_0)=\sum_{j=1}^m\sum_{t\in\mathcal I}a_T(t)\left(\log a_T(t)-1-\gamma+L_{pL}-\frac1f\sum_{\rho=1}^f\log w(u_0,j,\rho)\right).
\]
The imported error term \(\operatorname{Err}(\mathcal D,\mathcal C,X_{\mathrm{pp}})\) is the sum
\[
S_A\,c_{\mathrm{Count}}\left(L_a+\frac{m^2L_a}{k}\right)
+c_{\mathrm{Div}}n_TaL_a
+c_{\mathrm{Div}}m(B_0+N_c)x^{e_{\mathrm{Div}}\varepsilon}
+m c_E B_0
+c_{\mathrm{Slope}}n_TaL_a\left(1+\frac{m}{k}\right)
+\operatorname{mean}_{u_0}\bigl(\log |W_{u_0}|\bigr)
+L_P+\operatorname{MLo5}
\]
\[
+\frac{1}{1-\delta_0}\left(4\log(1+x^{c_{HH}})\bigl(U+b\bigr)
+(\eta_0+4\sqrt{e_0})(x^{c_{HH}}b)\right),
\]
where
\[
L_P=c_{\mathrm{Loss}}n_Tmbx^{e_{\mathrm{Loss}}\varepsilon},
\]
\[
\operatorname{MLo5}=c_{S1}L_P+c_{S1}n_Tm\left(\frac{a}{k}+b'\right)(c_{\mathrm{Count}}mL)+c_{S1}X_{\mathrm{pp}}+1,
\]
\[
V=2m c_E B_0+c_H(n_TaL_a+mB_0)+S_A(c_{\mathrm{Count}}\log k),
\]
\[
U=c_{\mathrm{Slope}}n_TaL_a\left(2+\frac{m}{k}\right)+V+c_{S1}mB_0+\operatorname{MLo5},
\]
and
\[
\operatorname{Lo5}(u_0,u)=c_{S1}I_O(u_0)+c_{S1}n_Tm\left(\frac{a}{k}+b'\right)\log T(u_0,u)+c_{S1}X_{\mathrm{pp}}+1.
\]
The imported condition \(\operatorname{HidaSetting}(\mathcal D,\mathcal C)\) requires \(x>0\), \(b>0\), \(a\ge0\), \(b'\ge0\), \(k>0\), \(v>0\), \(f>0\), \(a_T(t)\ge0\), \(w(u_0,j,\rho)>0\), \(d(u_0,u)>0\), \(T(u_0,u)>0\), \(\mu_N(u_0,u)\le\mu_{\max N}(u_0,u)\), \(c_{S1}\ge0\), \(\delta_0<1\), \(\eta_0\ge0\), and \(0\le e_0\le1/4\). The imported condition \(\operatorname{DIV}(\mathcal D,\mathcal C)\) says
\[
\mu_{CC}(u_0)+h(u_0,u)-F_o(u_0)
\le \sum_{t\in\mathcal I}\Bigl(m(\phi(a_T(t))-a_T(t)\log\Omega)-a_T(t)\log T(u_0,u)\Bigr)
+c_{\mathrm{Div}}n_TaL_a+c_{\mathrm{Div}}m(B_0+N_c)x^{e_{\mathrm{Div}}\varepsilon}.
\]
The imported condition \(\operatorname{EComp5}\) says
\[
|E_e(u_0,u)-mS_A\ell_g|\le c_E mB_0,
\]
and \(\operatorname{HComp}\) says
\[
\left|\left(h(u_0,u)+\sum_t a_T(t)\log T(u_0,u)\right)
-\left(h(u_0,u')+\sum_t a_T(t)\log T(u_0,u')\right)\right|
\le c_H(n_TaL_a+mB_0).
\]
The imported condition \(\operatorname{Count5}\) consists of
\[
\sum_{j=1}^m\left(\frac1f\sum_{\rho=1}^f\log\frac{w(u_0,j,\rho)v}{\pi}\right)+m\ell_g
-c_{\mathrm{Count}}\left(L_a+\frac{m^2L_a}{k}\right)\le\log T(u_0,u),
\]
\[
\log T(u_0,u)\le c_{\mathrm{Count}}mL,\qquad
|\log T(u_0,u)-\log T(u_0,u')|\le c_{\mathrm{Count}}\log k.
\]
The imported condition \(\operatorname{Slopes}\) says
\[
-c_{\mathrm{Slope}}n_TaL_a\left(1+\frac{m}{k}\right)\le\mu_M(u_0,u),\qquad
\mu_{\max M}(u_0,u)\le c_{\mathrm{Slope}}n_TaL_a.
\]
The imported condition \(\operatorname{QuotientSlopeBoundsWith}(\mathcal D,\mathcal C,X_{\mathrm{pp}})\) says
\[
\mu_{\max N}(u_0,u)\le \mu_{\max M}(u_0,u)+G_a(u_0)+F_o(u_0)-E_e(u_0,u)+c_{S1}mB_0,
\]
\[
(\mu_M(u_0,u)+G_a(u_0)+F_o(u_0)-E_e(u_0,u))-\operatorname{Lo5}(u_0,u)\le \mu_N(u_0,u).
\]
The imported condition \(\operatorname{LossBounds}\) says
\[
A_{SK}(u_0)-G_a(u_0)\le L_P,\qquad I_O(u_0)\le L_P.
\]
For a weighted mean datum with all fibers \(W_{u_0}\) nonempty, the imported condition \(\operatorname{SlopeIneq}\) says that for every \(u_0\), if \(0\le\delta(u_0)<1\), \(0\le\eta(u_0)\), \(0\le e(u_0)\le1/4\), \(s(u_0)-\mu_{\min CC}(u_0)\le H_H(u_0)\), and \(0<H_H(u_0)\), then
\[
s(u_0)-\log|W_{u_0}|-\frac{1}{1-\delta(u_0)}
\left(4u_F(u_0)\log\left(1+\frac{H_H(u_0)}{u_F(u_0)}\right)+(\eta(u_0)+4\sqrt{e(u_0)})H_H(u_0)\right)
\le \mu_{CC}(u_0).
\]
The imported condition \(\operatorname{HHBound}(\mathcal D,\mathcal C)\) says
\[
s(u_0)-\mu_{\min CC}(u_0)\le H_H(u_0),\quad 0<H_H(u_0),\quad H_H(u_0)\le x^{c_{HH}}b.
\]
The imported condition \(\operatorname{FParams}\) says
\[
0\le\delta(u_0)\le\delta_0,\qquad 0\le\eta(u_0)\le\eta_0,\qquad 0\le e(u_0)\le e_0.
\]
For a finite base type \(U_0\), finite fibers \(W_{u_0}\), and all fibers \(W_{u_0}\) nonempty, the imported mean-bound condition \(\operatorname{MeanBoundWith}(\mathcal D,\mathcal C,X_{\mathrm{pp}})\) is the implication: if \(U_0\) is nonempty and \(\operatorname{HidaSetting}\), \(\operatorname{DIV}\), \(\operatorname{EComp5}\), \(\operatorname{HComp}\), \(\operatorname{Count5}\), \(\operatorname{Slopes}\), \(\operatorname{QuotientSlopeBoundsWith}\), \(\operatorname{LossBounds}\), \(\operatorname{SlopeIneq}\), \(\operatorname{HHBound}\), and \(\operatorname{FParams}\) hold, then
\[
\operatorname{mean}(A_{SK})\le \operatorname{mean}(\operatorname{Main})+\operatorname{Err}(\mathcal D,\mathcal C,X_{\mathrm{pp}}).
\]
The imported size-window predicate \(\operatorname{SizeWindows}(C_{\mathrm{sw}},\epsilon_{\mathrm{sw}},\xi_{\mathrm{sw}},n_{\mathrm{sw}},n_{\mathrm{T,sw}},n_{\mathrm{T2,sw}},m_{\mathrm{sw}},b_{\mathrm{sw}},k_{\mathrm{sw}},a_{E,\mathrm{sw}},\mathrm{Err}_0)\) is the conjunction of
\[
3\le\xi_{\mathrm{sw}},\quad 0<\epsilon_{\mathrm{sw}},\quad 0\le C_{\mathrm{sw}},\quad 0<n_{\mathrm{sw}},\quad 0<b_{\mathrm{sw}},\quad 0\le a_{E,\mathrm{sw}},\quad a_{E,\mathrm{sw}}\le 2\xi_{\mathrm{sw}} b_{\mathrm{sw}},
\]
\[
\frac{\xi_{\mathrm{sw}}^{-\epsilon_{\mathrm{sw}}/8}n_{\mathrm{sw}}}{2}\le n_{\mathrm{T,sw}},\qquad
\xi_{\mathrm{sw}}^{-\epsilon_{\mathrm{sw}}}\le \frac{n_{\mathrm{T2,sw}}}{n_{\mathrm{sw}}},\qquad
n_{\mathrm{T2,sw}}\le n_{\mathrm{sw}},
\]
\[
\xi_{\mathrm{sw}}^{1/2-\epsilon_{\mathrm{sw}}}\le m_{\mathrm{sw}},\quad
m_{\mathrm{sw}}\le \xi_{\mathrm{sw}}^{1/2+\epsilon_{\mathrm{sw}}/2},\quad
\xi_{\mathrm{sw}} m_{\mathrm{sw}}\le k_{\mathrm{sw}},\quad
k_{\mathrm{sw}}\le n_{\mathrm{sw}}^2\xi_{\mathrm{sw}}^{1/2-\epsilon_{\mathrm{sw}}},
\]
\[
\mathrm{Err}_0\le \xi_{\mathrm{sw}}^{C_{\mathrm{sw}}\epsilon_{\mathrm{sw}}}\left(n_{\mathrm{T,sw}}a_{E,\mathrm{sw}}\left(1+\frac{m_{\mathrm{sw}}^2}{k_{\mathrm{sw}}}\right)
+m_{\mathrm{sw}}\left(2n_{\mathrm{sw}}m_{\mathrm{sw}}b_{\mathrm{sw}}\xi_{\mathrm{sw}}^{\epsilon_{\mathrm{sw}}}
+\frac{n_{\mathrm{T2,sw}}k_{\mathrm{sw}}b_{\mathrm{sw}}\xi_{\mathrm{sw}}^{\epsilon_{\mathrm{sw}}}}{n_{\mathrm{sw}}(n_{\mathrm{sw}}\xi_{\mathrm{sw}}^{-\epsilon_{\mathrm{sw}}})}\right)\right),
\]
and \(26\le \xi_{\mathrm{sw}}^{3\epsilon_{\mathrm{sw}}/8}\), where natural numbers are regarded as real numbers in the displayed inequalities.

Let \(H\) be a finite additive commutative group with decidable equality and put \(E_0=\mathbb Z/2\times\mathbb Z/2\). Let \(\Phi(H)=\{((a,b),h)\in E_0\times H: a=0\}\), and let \(\mathrm{chC}\) be the additive character of \(E_0\times H\) taking value \(1\) on \(\Phi(H)\) and \(-1\) off it. Arithmetic data \(\mathfrak A\) on \(H\) consist of natural numbers \(q_1,d\), additive subgroups \(\mathrm{inertia}(p)\le E_0\times H\), and Frobenius elements \(\mathrm{frob}(p)\in E_0\times H\) for \(p\in\mathbb N\). Let \(\mathrm{cconj}=((1,1),0)\) and \(\mathrm{topPl}(t)=((0,0),t)\). The imported arithmetic sum \(\mathrm{ASK}(\mathfrak A,N,a,t,w)\) is
\[
\sum_{\substack{p\le N\\ p\ \text{inert}}}2\log p\;\mathrm{askP}(p)+\log d\;\mathrm{askD},
\]
where inert means \(p\) prime, \(p\ne2\), \(p\ne q_1\), \(p\ne d\), and \(\mathrm{frob}(p)\notin\Phi(H)\),
\[
\mathrm{askP}(p)=\sum_{\substack{1\le i\le N\\ i\,\mathrm{frob}(p)\notin\Phi(H)}}
\max\left(\frac{a}{p^i}-w\bigl(\mathrm{cconj}+i\,\mathrm{frob}(p)+\mathrm{topPl}(t)\bigr),0\right),
\]
and
\[
\mathrm{askD}=\sum_{i=1}^N
\sum_{\substack{g\in E_0\times H\\ g-i\,\mathrm{frob}(d)\in\mathrm{inertia}(d)\\ g\notin\Phi(H)}}
\max\left(\frac{a}{d^i}-w\bigl(\mathrm{cconj}+g+\mathrm{topPl}(t)\bigr),0\right).
\]
The imported top excess is
\[
\operatorname{topExcess}(\mathfrak A,N,\ell,TT,\alpha,\omega)
=\frac{1}{|H|}\sum_{u_0\in H}\sum_{t\in TT}\sum_{j=1}^m
\left(\mathrm{ASK}(\mathfrak A,N,\alpha(t),t,\omega(u_0,j))
-\Re\operatorname{MAIN}(\ell,\alpha(t),\omega(u_0,j))\right),
\]
where
\[
\operatorname{MAIN}(\ell,a,w)
=a\left(\log a-1-\gamma_{\mathrm{Euler}}+\ell(\mathrm{chC})
-\frac{1}{|\Phi(H)|}\sum_{\rho\in\Phi(H)}\log w(\rho)\right).
\]
The imported leading-term translate mean property for \(H\) says: for every type family \(W\) over \(H\) with finite nonempty fibers, every weighted mean datum over \(H,W\), every arithmetic data, \(N\), additive-character function \(\ell\), finite set \(TT\subseteq H\), functions \(\alpha:H\to\mathbb R\) and \(\omega:H\to\mathrm{Fin}\,m\to E_0\times H\to\mathbb R\), bijections \(e_T:\mathcal I\to TT\) and \(e_P:\mathrm{Fin}\,f\to\Phi(H)\), and real \(E\), if the compatibility equations
\[
a_T(\tau)=\alpha(e_T(\tau)),\qquad
w(u_0,j,\rho)=\omega(u_0,j,e_P(\rho)),\qquad
\gamma=\gamma_{\mathrm{Euler}},\qquad
L_{pL}=\Re(\ell(\mathrm{chC})),
\]
\[
A_{SK}(u_0)=\sum_{t\in TT}\sum_{j=1}^m \mathrm{ASK}(\mathfrak A,N,\alpha(t),t,\omega(u_0,j))
\]
hold and \(\operatorname{mean}(A_{SK})\le\operatorname{mean}(\operatorname{Main})+E\), then
\[
\operatorname{topExcess}(\mathfrak A,N,\ell,TT,\alpha,\omega)\le E.
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.ErrText -->
**Definition 1 (Error text).** For a weighted mean datum \(\mathcal D\),
\[
\operatorname{ErrText}(\mathcal D)
=n_T\,a\left(1+\frac{m^2}{k}\right)+m(B_0+N_c).
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.CErr -->
**Definition 2 (Error exponent constant).** For a constants datum \(\mathcal C\),
\[
\operatorname{CErr}(\mathcal C)=e_{\mathrm{Div}}+e_{\mathrm{Loss}}+3.
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.KBig -->
**Definition 3 (Large constant).** For real \(K,c_{HH},e_K\),
\[
\operatorname{KBig}(K,c_{HH},e_K)=200(1+K)^2(1+c_{HH})(1+e_K).
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.ConstsBound -->
**Definition 4 (Constant bounds).** For a constants datum \(\mathcal C\) and real \(K\), \(\operatorname{ConstsBound}(\mathcal C,K)\) is the conjunction
\[
0\le c_{\mathrm{Div}}\le K,\quad
0\le c_E\le K,\quad
0\le c_H\le K,\quad
0\le c_{\mathrm{Count}}\le K,\quad
0\le c_{\mathrm{Slope}}\le K,
\]
\[
0\le c_{S1}\le K,\quad
0\le c_{\mathrm{Loss}}\le K,\quad
0\le e_{\mathrm{Div}},\quad
0\le e_{\mathrm{Loss}},\quad
0\le c_{HH}.
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.ErrWindows0 -->
**Definition 5 (Basic error windows).** For a base type \(U_0\), a finite-fiber family \(W\), a finite top index set \(\mathcal I\), natural numbers \(m,f\), a weighted mean datum \(\mathcal D\), constants \(\mathcal C\), and reals \(X_{\mathrm{pp}},e_K,K\), the predicate \(\operatorname{ErrWindows0}(\mathcal D,\mathcal C,X_{\mathrm{pp}},e_K,K)\) asserts
\[
1\le x,\quad 0<\varepsilon\le1,\quad 1\le b,\quad xb\le a,\quad 1\le n_T,
\]
\[
m\le x^{1/2+\varepsilon/2},\quad xm\le k,\quad
0\le e_K,\quad 1\le k,\quad k\le x^{e_K},\quad k\le a,
\]
\[
0\le L\le 2x^\varepsilon,\quad
0\le L_a\le 2x^\varepsilon,\quad
0\le b',\quad kb'\le a,\quad
0\le X_{\mathrm{pp}}\le a,
\]
\[
\forall t\in\mathcal I,\ 0\le a_T(t)\le 2a,\qquad
0\le B_0,\quad 0\le N_c,
\]
\[
\forall u_0,\ \log|W_{u_0}|\le(k-3)\log2,\qquad
\delta_0\le\frac12,\quad 0\le\eta_0,\quad 0\le e_0,
\]
and \(\operatorname{ConstsBound}(\mathcal C,K)\).

<!-- lean: Formalism.LFunctionChainParameters.LErr.ErrWindows -->
**Definition 6 (Error windows).** \(\operatorname{ErrWindows}(\mathcal D,\mathcal C,X_{\mathrm{pp}},e_K,K)\) is \(\operatorname{ErrWindows0}(\mathcal D,\mathcal C,X_{\mathrm{pp}},e_K,K)\) together with
\[
(\eta_0+4\sqrt{e_0})(x^{c_{HH}}b)\le K x^\varepsilon(n_Ta).
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.ErrWindowsWeak -->
**Definition 7 (Weak error windows).** \(\operatorname{ErrWindowsWeak}(\mathcal D,\mathcal C,X_{\mathrm{pp}},e_K,K)\) is \(\operatorname{ErrWindows0}(\mathcal D,\mathcal C,X_{\mathrm{pp}},e_K,K)\) together with
\[
\eta_0\le1,\qquad e_0\le1.
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.LargeX -->
**Definition 8 (Large \(x\) condition).** For reals \(\xi,\epsilon,K,c_{HH},e_K\),
\[
\operatorname{LargeX}(\xi,\epsilon,K,c_{HH},e_K)
\quad\Longleftrightarrow\quad
\log\xi\le \xi^\epsilon\ \text{ and }\ \operatorname{KBig}(K,c_{HH},e_K)\le\xi^\epsilon.
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.ErrorFormsUnderWindows -->
**Definition 9 (Error forms under windows).** \(\operatorname{ErrorFormsUnderWindows}\) is the proposition that for every finite base type \(U_0\), every finite nonempty fiber family \(W\), every finite top index set \(\mathcal I\), natural numbers \(m,f\), weighted mean datum \(\mathcal D\), constants \(\mathcal C\), and reals \(X_{\mathrm{pp}},e_K,K\), if \(\operatorname{ErrWindows}(\mathcal D,\mathcal C,X_{\mathrm{pp}},e_K,K)\) and \(\operatorname{LargeX}(x,\varepsilon,K,c_{HH},e_K)\) hold, then
\[
\operatorname{Err}(\mathcal D,\mathcal C,X_{\mathrm{pp}})
\le x^{\operatorname{CErr}(\mathcal C)\varepsilon}\operatorname{ErrText}(\mathcal D).
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.ErrorFormsWeakWindowsFalse -->
**Definition 10 (Weak-window error forms).** \(\operatorname{ErrorFormsWeakWindowsFalse}\) is the proposition that for every finite base type \(U_0\), every finite nonempty fiber family \(W\), every finite top index set \(\mathcal I\), natural numbers \(m,f\), weighted mean datum \(\mathcal D\), constants \(\mathcal C\), and reals \(X_{\mathrm{pp}},e_K,K\), if \(\operatorname{ErrWindowsWeak}(\mathcal D,\mathcal C,X_{\mathrm{pp}},e_K,K)\) and \(\operatorname{LargeX}(x,\varepsilon,K,c_{HH},e_K)\) hold, then
\[
\operatorname{Err}(\mathcal D,\mathcal C,X_{\mathrm{pp}})
\le x^{\operatorname{CErr}(\mathcal C)\varepsilon}\operatorname{ErrText}(\mathcal D).
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.TraceTermLeErrorTerm -->
**Definition 11 (Trace term bounded by error term).** \(\operatorname{TraceTermLeErrorTerm}\) is the proposition that for every finite base type \(U_0\), every finite nonempty fiber family \(W\), every finite top index set \(\mathcal I\), natural numbers \(m,f\), weighted mean datum \(\mathcal D\), constants \(\mathcal C\), and reals \(X_{\mathrm{pp}},e_K,K\), if \(\operatorname{ErrWindows0}(\mathcal D,\mathcal C,X_{\mathrm{pp}},e_K,K)\) and \(0\le\delta_0\), then
\[
(\eta_0+4\sqrt{e_0})(x^{c_{HH}}b)\le \operatorname{Err}(\mathcal D,\mathcal C,X_{\mathrm{pp}}).
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.ErrWindowsModel -->
**Definition 12 (Model error windows).** \(\operatorname{ErrWindowsModel}\) is the proposition that there exist a weighted mean datum \(\mathcal D\) on the one-point base with one-point fibers, top index set one point, \(m=f=1\), constants \(\mathcal C\), and reals \(X_{\mathrm{pp}},e_K,K\), such that \(\operatorname{ErrWindows}(\mathcal D,\mathcal C,X_{\mathrm{pp}},e_K,K)\), \(\operatorname{LargeX}(x,\varepsilon,K,c_{HH},e_K)\), \(\eta_0>0\), and
\[
c_{\mathrm{Div}}=c_E=c_H=c_{\mathrm{Count}}=c_{\mathrm{Slope}}=c_{S1}=c_{\mathrm{Loss}}=1.
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.LargeXEv -->
**Definition 13 (Eventual large \(x\)).** \(\operatorname{LargeXEv}\) is the proposition that for all reals \(\epsilon,K,c_{HH},e_K\) with \(\epsilon>0\), there exists \(\xi_0\) such that every \(\xi\ge\xi_0\) satisfies \(\operatorname{LargeX}(\xi,\epsilon,K,c_{HH},e_K)\).

<!-- lean: Formalism.LFunctionChainParameters.LErr.ErrorFormsEventual -->
**Definition 14 (Eventual error forms).** \(\operatorname{ErrorFormsEventual}\) is the proposition that for all reals \(\epsilon,K,c_{HH,0},e_K\) with \(\epsilon>0\), there exists \(\xi_0\) such that for every finite base type \(U_0\), every finite nonempty fiber family \(W\), every finite top index set \(\mathcal I\), natural numbers \(m,f\), weighted mean datum \(\mathcal D\), constants \(\mathcal C\), and real \(X_{\mathrm{pp}}\), if \(\varepsilon=\epsilon\), the \(c_{HH}\)-component of \(\mathcal C\) satisfies \(c_{HH}=c_{HH,0}\), \(\xi_0\le x\), and \(\operatorname{ErrWindows}(\mathcal D,\mathcal C,X_{\mathrm{pp}},e_K,K)\), then
\[
\operatorname{Err}(\mathcal D,\mathcal C,X_{\mathrm{pp}})
\le x^{\operatorname{CErr}(\mathcal C)\varepsilon}\operatorname{ErrText}(\mathcal D).
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.bTx -->
**Definition 15 (Base size \(b_{\mathrm{Tx}}\)).** For reals \(\xi,\epsilon\),
\[
b_{\mathrm{Tx}}(\xi,\epsilon)=\exp(\xi^\epsilon).
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.aTx -->
**Definition 16 (Size \(a_{\mathrm{Tx}}\)).** For reals \(\xi,\epsilon\),
\[
a_{\mathrm{Tx}}(\xi,\epsilon)=\xi\,b_{\mathrm{Tx}}(\xi,\epsilon).
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.XpTx -->
**Definition 17 (Size \(X'_{\mathrm{Tx}}\)).** For reals \(\xi,\epsilon\),
\[
X'_{\mathrm{Tx}}(\xi,\epsilon)=\exp(\xi^{\epsilon/3}).
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.bpTx -->
**Definition 18 (Size \(b'_{\mathrm{Tx}}\)).** For reals \(\xi,\epsilon\),
\[
b'_{\mathrm{Tx}}(\xi,\epsilon)=\frac{a_{\mathrm{Tx}}(\xi,\epsilon)}{X'_{\mathrm{Tx}}(\xi,\epsilon)}.
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.wppTx -->
**Definition 19 (Size \(w''_{\mathrm{Tx}}\)).** For reals \(\xi,\epsilon,n\),
\[
w''_{\mathrm{Tx}}(\xi,\epsilon,n)=\frac{b'_{\mathrm{Tx}}(\xi,\epsilon)}{\xi n}.
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.XppTx -->
**Definition 20 (Size \(X''_{\mathrm{Tx}}\)).** For reals \(\xi,\epsilon,n\),
\[
X''_{\mathrm{Tx}}(\xi,\epsilon,n)=\frac{a_{\mathrm{Tx}}(\xi,\epsilon)}{w''_{\mathrm{Tx}}(\xi,\epsilon,n)}.
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.TextSizesWindows -->
**Definition 21 (Size windows for text sizes).** \(\operatorname{TextSizesWindows}\) is the proposition that for all reals \(\epsilon,\rho\) with \(\epsilon>0\), there exists \(\xi_0\) such that for all \(\xi,k,n,\ell_{rd}\) with \(\xi_0\le\xi\), \(0<k\), \(k\le\xi^\rho\), \(0<n\), \(n\le\xi^\rho\), and \(\ell_{rd}\le\xi^{\epsilon/3}\), one has
\[
1\le\xi,\quad 1\le b_{\mathrm{Tx}}(\xi,\epsilon),\quad \log b_{\mathrm{Tx}}(\xi,\epsilon)=\xi^\epsilon,
\]
\[
\log a_{\mathrm{Tx}}(\xi,\epsilon)+\ell_{rd}\le 2\xi^\epsilon,\quad
k\le a_{\mathrm{Tx}}(\xi,\epsilon),\quad
0\le b'_{\mathrm{Tx}}(\xi,\epsilon),
\]
\[
k\,b'_{\mathrm{Tx}}(\xi,\epsilon)\le a_{\mathrm{Tx}}(\xi,\epsilon),\quad
0\le X''_{\mathrm{Tx}}(\xi,\epsilon,n),\quad
X''_{\mathrm{Tx}}(\xi,\epsilon,n)\le a_{\mathrm{Tx}}(\xi,\epsilon).
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.TextSizes -->
**Definition 22 (Text sizes for a datum).** For a base type \(U_0\), a finite-fiber family \(W\), a finite top index set \(\mathcal I\), natural numbers \(m,f\), a weighted mean datum \(\mathcal D\), constants \(\mathcal C\), and reals \(X_{\mathrm{pp}},e_K,K,n,\ell_{rd}\), the predicate \(\operatorname{TextSizes}(\mathcal D,\mathcal C,X_{\mathrm{pp}},e_K,K,n,\ell_{rd})\) asserts
\[
b=b_{\mathrm{Tx}}(x,\varepsilon),\quad a=a_{\mathrm{Tx}}(x,\varepsilon),\quad b'=b'_{\mathrm{Tx}}(x,\varepsilon),\quad
X_{\mathrm{pp}}=X''_{\mathrm{Tx}}(x,\varepsilon,n),
\]
\[
L=\log b,\quad L_a=\log a+\ell_{rd},\quad
0\le\ell_{rd},\quad \ell_{rd}\le x^{\varepsilon/3},
\]
\[
0<n,\quad n\le x^{e_K},\quad \varepsilon\le1,\quad 1\le n_T,
\]
\[
m\le x^{1/2+\varepsilon/2},\quad xm\le k,\quad
0\le e_K,\quad 1\le k,\quad k\le x^{e_K},
\]
\[
\forall t\in\mathcal I,\ 0\le a_T(t)\le 2a,\qquad
0\le B_0,\quad 0\le N_c,
\]
\[
\forall u_0,\ \log|W_{u_0}|\le(k-3)\log2,\qquad
\delta_0\le\frac12,\quad 0\le\eta_0,\quad 0\le e_0,
\]
\[
(\eta_0+4\sqrt{e_0})(x^{c_{HH}}b)\le K x^\varepsilon(n_Ta),
\]
and \(\operatorname{ConstsBound}(\mathcal C,K)\).

<!-- lean: Formalism.LFunctionChainParameters.LErr.ErrorFormsEventualUnderSizeParameters -->
**Definition 23 (Eventual error forms under size parameters).** \(\operatorname{ErrorFormsEventualUnderSizeParameters}\) is the proposition that for all reals \(\epsilon,K,c_{HH,0},e_K\) with \(\epsilon>0\), there exists \(\xi_0\) such that for every finite base type \(U_0\), every finite nonempty fiber family \(W\), every finite top index set \(\mathcal I\), natural numbers \(m,f\), weighted mean datum \(\mathcal D\), constants \(\mathcal C\), and reals \(X_{\mathrm{pp}},n,\ell_{rd}\), if \(\varepsilon=\epsilon\), the \(c_{HH}\)-component of \(\mathcal C\) satisfies \(c_{HH}=c_{HH,0}\), \(\xi_0\le x\), and \(\operatorname{TextSizes}(\mathcal D,\mathcal C,X_{\mathrm{pp}},e_K,K,n,\ell_{rd})\), then
\[
\operatorname{Err}(\mathcal D,\mathcal C,X_{\mathrm{pp}})
\le x^{\operatorname{CErr}(\mathcal C)\varepsilon}\operatorname{ErrText}(\mathcal D).
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.errorBracketSizeWindows -->
**Definition 24 (Error bracket for size windows).** For reals \(\xi,\epsilon,b_{\mathrm{sw}},k_{\mathrm{sw}},a_{E,\mathrm{sw}}\) and natural numbers \(n_{\mathrm{sw}},n_{\mathrm{T,sw}},n_{\mathrm{T2,sw}},m_{\mathrm{sw}}\),
\[
B_{\mathrm{br}}(\xi,\epsilon,n_{\mathrm{sw}},n_{\mathrm{T,sw}},n_{\mathrm{T2,sw}},m_{\mathrm{sw}},b_{\mathrm{sw}},k_{\mathrm{sw}},a_{E,\mathrm{sw}})
=n_{\mathrm{T,sw}}a_{E,\mathrm{sw}}\left(1+\frac{m_{\mathrm{sw}}^2}{k_{\mathrm{sw}}}\right)
+m_{\mathrm{sw}}\left(2n_{\mathrm{sw}}m_{\mathrm{sw}}b_{\mathrm{sw}}\,\xi^\epsilon+\frac{n_{\mathrm{T2,sw}}k_{\mathrm{sw}}b_{\mathrm{sw}}\,\xi^\epsilon}{n_{\mathrm{sw}}(n_{\mathrm{sw}}\xi^{-\epsilon})}\right).
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.SizeWindowsOfBracket -->
**Definition 25 (Size windows of the bracket).** \(\operatorname{SizeWindowsOfBracket}\) is the proposition that for all reals \(C_{\mathrm{sw}},\epsilon_{\mathrm{sw}},\xi_{\mathrm{sw}}\), natural numbers \(n_{\mathrm{sw}},n_{\mathrm{T,sw}},n_{\mathrm{T2,sw}},m_{\mathrm{sw}}\), and reals \(b_{\mathrm{sw}},k_{\mathrm{sw}},a_{E,\mathrm{sw}},\mathrm{Err}_0\), if
\[
\operatorname{SizeWindows}(C_{\mathrm{sw}},\epsilon_{\mathrm{sw}},\xi_{\mathrm{sw}},n_{\mathrm{sw}},n_{\mathrm{T,sw}},n_{\mathrm{T2,sw}},m_{\mathrm{sw}},b_{\mathrm{sw}},k_{\mathrm{sw}},a_{E,\mathrm{sw}},\mathrm{Err}_0),
\]
then
\[
\operatorname{SizeWindows}\bigl(C_{\mathrm{sw}},\epsilon_{\mathrm{sw}},\xi_{\mathrm{sw}},n_{\mathrm{sw}},n_{\mathrm{T,sw}},n_{\mathrm{T2,sw}},m_{\mathrm{sw}},b_{\mathrm{sw}},k_{\mathrm{sw}},a_{E,\mathrm{sw}},
\xi_{\mathrm{sw}}^{C_{\mathrm{sw}}\epsilon_{\mathrm{sw}}}B_{\mathrm{br}}(\xi_{\mathrm{sw}},\epsilon_{\mathrm{sw}},n_{\mathrm{sw}},n_{\mathrm{T,sw}},n_{\mathrm{T2,sw}},m_{\mathrm{sw}},b_{\mathrm{sw}},k_{\mathrm{sw}},a_{E,\mathrm{sw}})\bigr).
\]

<!-- lean: Formalism.LFunctionChainParameters.LErr.LeadingTermGrowthJoint -->
**Definition 26 (Joint leading-term growth).** Let \(H\) be a finite additive commutative group with decidable equality. \(\operatorname{LeadingTermGrowthJoint}\) is the proposition that, assuming the leading-term translate mean property for \(H\), for every type family \(W\) over \(H\) with finite nonempty fibers, every finite top index set \(\mathcal I\), natural numbers \(m,f\), weighted mean datum \(\mathcal D\) over \(H,W,\mathcal I,m,f\), constants \(\mathcal C\), reals \(X_{\mathrm{pp}},e_K,K\), arithmetic data \(\mathfrak A\) on \(H\), natural number \(N\), additive-character function \(\ell\), finite sets \(TT,T_2\subseteq H\), functions \(\alpha:H\to\mathbb R\) and \(\omega:H\to\mathrm{Fin}\,m\to E_0\times H\to\mathbb R\), bijections \(e_T:\mathcal I\to TT\) and \(e_P:\mathrm{Fin}\,f\to\Phi(H)\), if
\[
\operatorname{MeanBoundWith}(\mathcal D,\mathcal C,X_{\mathrm{pp}}),
\]
\[
\operatorname{HidaSetting},\ \operatorname{DIV},\ \operatorname{EComp5},\ \operatorname{HComp},\ \operatorname{Count5},\ \operatorname{Slopes},\ \operatorname{QuotientSlopeBoundsWith},\ \operatorname{LossBounds},\ \operatorname{SlopeIneq},\ \operatorname{HHBound},\ \operatorname{FParams}
\]
all hold, together with
\[
\operatorname{ErrWindows}(\mathcal D,\mathcal C,X_{\mathrm{pp}},e_K,K),\qquad
\operatorname{LargeX}(x,\varepsilon,K,c_{HH},e_K),
\]
\[
B_0\le 2|H|\,m\,b\,x^\varepsilon,\qquad
N_c\le \frac{|T_2|\,k\,b\,x^\varepsilon}{|H|\,(|H|\,x^{-\varepsilon})},
\]
and the compatibility equations
\[
a_T(\tau)=\alpha(e_T(\tau)),\qquad
w(u_0,j,\rho)=\omega(u_0,j,e_P(\rho)),
\]
\[
\gamma=\gamma_{\mathrm{Euler}},\qquad
L_{pL}=\Re(\ell(\mathrm{chC})),\qquad
A_{SK}(u_0)=\sum_{t\in TT}\sum_{j=1}^m \mathrm{ASK}(\mathfrak A,N,\alpha(t),t,\omega(u_0,j)),
\]
then
\[
\operatorname{topExcess}(\mathfrak A,N,\ell,TT,\alpha,\omega)
\le x^{\operatorname{CErr}(\mathcal C)\varepsilon}
B_{\mathrm{br}}(x,\varepsilon,|H|,|TT|,|T_2|,m,b,k,a),
\]
where \(a\) is the field \(a\) of \(\mathcal D\).
