---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/UnipotentNumeric.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We establish seven elementary numerical and bookkeeping assertions used in the eigenvalue-level ceiling argument: a depth-case inequality, a unipotent bound, a budget bound, a share bound, a level-pair inequality, a normaliser-pair valuation identity, and a unit-change identity. The arguments rely only on linear arithmetic, positivity and monotonicity of multiplication, and the additivity and star-compatibility of principal-ideal valuations.

We use the total real division convention \(x/0=0\); in the statements where a denominator is assumed positive, this coincides with ordinary division.

For a number field \(\mathbb{K}\) with a star-ring structure, a height-one prime \(\mathfrak{p}\) of its ring of integers, and nonzero \(a\in\mathbb{K}\), let \(v_{\mathfrak{p}}(a)\) denote the exponent of \(\mathfrak{p}\) in the principal fractional ideal \(a\mathcal{O}_{\mathbb{K}}\). The star operation induces a ring automorphism of \(\mathcal{O}_{\mathbb{K}}\); write \(\mathfrak{p}^{c}\) for the image of \(\mathfrak{p}\) under this automorphism, and write \(x^{*}\) for the star of \(x\in\mathbb{K}\).

<!-- lean: Formalism.EigenvalueLevelCeiling.depth_cases -->
**Theorem 1 (Depth-case inequalities).** Let \(e_D,e_{D,c},\Phi_D\) be real numbers. Then the following five assertions hold.

(i) For every real \(a_D\), if \(e_D\le \Phi_D+a_D+1\) and \(e_{D,c}\le \Phi_D+a_D+1\), then
\[
e_D+e_{D,c}-2\Phi_D\le 2a_D+2.
\]

(ii) If \(e_D=0\), \(e_{D,c}=0\), and \(0\le\Phi_D\), then
\[
e_D+e_{D,c}-2\Phi_D\le 0.
\]

(iii) For all real \(s,t,\beta_D\), if
\[
e_D\le s+t+1,\qquad
e_{D,c}\le s+t+1,\qquad
-2\beta_D\le\Phi_D,\qquad
\Phi_D\le0,
\]
then
\[
e_D+e_{D,c}-2\Phi_D\le 2(s+t+1)+4\beta_D.
\]

(iv) For all real \(s,t\), if
\[
e_D\le s+t+1,\qquad
e_{D,c}\le s+t+1,\qquad
\Phi_D=0,
\]
then
\[
e_D+e_{D,c}-2\Phi_D\le 2s+2t+2.
\]

(v) For all real \(t,n_D,n_{D,c},g_D\), if
\[
e_D\le 2t-n_D,\qquad
e_{D,c}\le 2t-n_{D,c},\qquad
n_D+n_{D,c}=-2\Phi_D,
\]
then
\[
e_D+e_{D,c}-2\Phi_D+2g_D\le 4t+2g_D.
\]

**Proof.** Each clause is a direct linear consequence of the displayed hypotheses. For example, in (v) the first two inequalities give
\[
e_D+e_{D,c}\le 4t-(n_D+n_{D,c})=4t+2\Phi_D,
\]
so subtracting \(2\Phi_D\) and adding \(2g_D\) gives the stated bound. The other clauses are obtained similarly by adding the given upper bounds and simplifying.

<!-- lean: Formalism.EigenvalueLevelCeiling.unipotent_numeric -->
**Theorem 2 (Unipotent numerical bound).** For all real \(f_U,r_U,d_U,\kappa_U,\Delta_U\), if
\[
0\le f_U,\qquad 1\le r_U,\qquad 0\le d_U,\qquad \frac{\kappa_U}{\Delta_U}\le 3d_U,
\]
then
\[
\frac{f_U r_U(r_U-1)}{2}\left(d_U+\frac{\kappa_U}{\Delta_U}\right)\le 2 f_U r_U^2 d_U.
\]

**Proof.** Set
\[
A_U=\frac{f_U r_U(r_U-1)}{2}.
\]
Since \(0\le f_U\) and \(1\le r_U\), we have \(A_U\ge0\). The hypothesis \(\kappa_U/\Delta_U\le 3d_U\) and \(0\le d_U\) give
\[
d_U+\frac{\kappa_U}{\Delta_U}\le 4d_U.
\]
Multiplying by \(A_U\ge0\),
\[
A_U\left(d_U+\frac{\kappa_U}{\Delta_U}\right)\le 4A_U d_U.
\]
Now
\[
4A_U d_U=2f_U r_U^2 d_U-2f_U r_U d_U,
\]
and \(f_U r_U d_U\ge0\), so the right-hand side is at most \(2f_U r_U^2 d_U\). This proves the claim.

<!-- lean: Formalism.EigenvalueLevelCeiling.budget_numeric -->
**Theorem 3 (Budget numerical bound).** For all real \(\kappa_B,\Delta_B,D_B,B_B\), if
\[
0<\Delta_B,\qquad 0<D_B,\qquad 0\le B_B,\qquad \frac{\kappa_B}{\Delta_B}\le 3D_B,
\]
then
\[
\frac{4\kappa_B B_B}{\Delta_B D_B}\le 12B_B.
\]

**Proof.** Since \(\Delta_B>0\), the inequality \(\kappa_B/\Delta_B\le 3D_B\) is equivalent to
\[
\kappa_B\le 3D_B\Delta_B.
\]
Multiplying by \(B_B\ge0\),
\[
\kappa_B B_B\le 3D_B\Delta_B B_B.
\]
Hence
\[
4\kappa_B B_B\le 12D_B\Delta_B B_B.
\]
Because \(\Delta_B D_B>0\), dividing by \(\Delta_B D_B\) yields the desired inequality.

<!-- lean: Formalism.EigenvalueLevelCeiling.share_numeric -->
**Theorem 4 (Share numerical bound).** For all real
\(\kappa_S,d_{0,S},d_S,U_S,\Delta_S,\epsilon_S,y_S,\delta_S\), if
\[
0<U_S,\quad 0<\Delta_S,\quad 0\le\kappa_S,\quad 0\le d_{0,S},\quad
0\le\epsilon_S,\quad \epsilon_S\le y_S,\quad y_S\le \frac18,
\]
\[
0\le\delta_S,\quad \delta_S\le \frac14,\quad
(1-\epsilon_S)\kappa_S\le U_S d_{0,S},\quad
(1-y_S)U_S\le \Delta_S,\quad
(1-\delta_S)d_{0,S}\le d_S,
\]
then
\[
\frac{\kappa_S}{\Delta_S}\le 2d_S.
\]

**Proof.** From \(\epsilon_S\le y_S\le 1/8\) and \(\kappa_S\ge0\),
\[
\frac78\kappa_S\le (1-\epsilon_S)\kappa_S\le U_S d_{0,S}.
\]
From \(y_S\le 1/8\) and \(U_S>0\),
\[
\frac78 U_S\le (1-y_S)U_S\le \Delta_S.
\]
From \(\delta_S\le 1/4\) and \(d_{0,S}\ge0\),
\[
\frac34 d_{0,S}\le (1-\delta_S)d_{0,S}\le d_S.
\]
In particular, \(d_S\ge0\). Thus \(U_S\le \frac87\Delta_S\) and \(d_{0,S}\le \frac43 d_S\). Since \(U_S,d_{0,S},\Delta_S,d_S\) are nonnegative, multiplying gives
\[
U_S d_{0,S}\le \frac{32}{21}\Delta_S d_S.
\]
Combining with \(\frac78\kappa_S\le U_S d_{0,S}\),
\[
\frac78\kappa_S\le \frac{32}{21}\Delta_S d_S,
\]
so
\[
\kappa_S\le \frac{256}{147}\Delta_S d_S\le 2\Delta_S d_S,
\]
because \(\frac{256}{147}<2\) and \(\Delta_S d_S\ge0\). Finally, \(\Delta_S>0\), so \(\kappa_S/\Delta_S\le 2d_S\).

<!-- lean: Formalism.EigenvalueLevelCeiling.level_pair -->
**Theorem 5 (Level-pair inequalities).** For all real
\[
e_L,e_{L,c},T_L,v_{L,s},v_{L,sc},n_L,n_{L,c},f_{L,rn},D_{L,p},D_{L,m},F_L,
\]
if
\[
e_L\le T_L+1,\qquad e_{L,c}\le T_L+1,\qquad 1\le T_L,\qquad 0\le f_{L,rn},
\]
\[
v_{L,s}=n_L+f_{L,rn},\qquad
v_{L,sc}=n_{L,c}+f_{L,rn},
\]
\[
n_L+n_{L,c}=D_{L,p}+D_{L,m},\qquad
F_L=-\frac{D_{L,p}+D_{L,m}}{2},
\]
then
\[
e_L-v_{L,s}\le 2T_L-n_L,\qquad
e_{L,c}-v_{L,sc}\le 2T_L-n_{L,c},
\]
\[
n_L+n_{L,c}=-2F_L,
\]
and
\[
(e_L-v_{L,s})+(e_{L,c}-v_{L,sc})-2F_L\le 4T_L.
\]

**Proof.** Substitute \(v_{L,s}=n_L+f_{L,rn}\). Since \(e_L\le T_L+1\), \(T_L\ge1\), and \(f_{L,rn}\ge0\),
\[
e_L-v_{L,s}=e_L-n_L-f_{L,rn}
\le T_L+1-n_L-f_{L,rn}
\le 2T_L-n_L.
\]
The second inequality is identical. Next,
\[
n_L+n_{L,c}=D_{L,p}+D_{L,m}=-2F_L.
\]
Finally, adding the first two inequalities gives
\[
(e_L-v_{L,s})+(e_{L,c}-v_{L,sc})
\le 4T_L-(n_L+n_{L,c})
=4T_L+2F_L,
\]
so subtracting \(2F_L\) yields the last bound.

<!-- lean: Formalism.EigenvalueLevelCeiling.normaliser_pair -->
**Theorem 6 (Normaliser-pair valuation identity).** Let \(K_N\) be a number field with a star-ring structure, let \(w_N\) be a height-one prime of its ring of integers, and let \(\pi_N\in K_N\) be nonzero. For all natural numbers \(p_N,m_N\),
\[
v_{w_N}\big((\pi_N^*)^{p_N}\pi_N^{m_N}\big)
+
v_{w_N^c}\big((\pi_N^*)^{p_N}\pi_N^{m_N}\big)
=
(p_N+m_N)\,v_{w_N}(\pi_N\pi_N^*).
\]

**Proof.** The basic valuation properties give
\[
v_{w_N}(xy)=v_{w_N}(x)+v_{w_N}(y)
\]
for nonzero \(x,y\), and
\[
v_{w_N^c}(a)=v_{w_N}(a^*)
\]
for nonzero \(a\). Also \(v_{w_N}(1)=0\), so induction gives \(v_{w_N}(x^n)=n v_{w_N}(x)\) for every natural number \(n\) and nonzero \(x\). Since \(\pi_N\neq0\) and the star operation is an involution, \(\pi_N^*\neq0\); hence all powers appearing below are nonzero.

Now
\[
v_{w_N}\big((\pi_N^*)^{p_N}\pi_N^{m_N}\big)
+
v_{w_N^c}\big((\pi_N^*)^{p_N}\pi_N^{m_N}\big)
=
v_{w_N}\big((\pi_N^*)^{p_N}\pi_N^{m_N}\big)
+
v_{w_N}\big(\pi_N^{p_N}(\pi_N^*)^{m_N}\big).
\]
Using additivity and the power rule,
\[
v_{w_N}\big((\pi_N^*)^{p_N}\pi_N^{m_N}\big)
=p_N v_{w_N}(\pi_N^*)+m_N v_{w_N}(\pi_N),
\]
and
\[
v_{w_N}\big(\pi_N^{p_N}(\pi_N^*)^{m_N}\big)
=p_N v_{w_N}(\pi_N)+m_N v_{w_N}(\pi_N^*).
\]
Adding,
\[
(p_N+m_N)\big(v_{w_N}(\pi_N)+v_{w_N}(\pi_N^*)\big)
=
(p_N+m_N)v_{w_N}(\pi_N\pi_N^*),
\]
which is the desired identity.

<!-- lean: Formalism.EigenvalueLevelCeiling.unit_change' -->
**Theorem 7 (Unit-change identity).** For all real
\(\rho_C,x_C,y_C,d_C,r_C,k_C,\delta_C,\epsilon_C\), if
\[
0<\rho_C,\qquad 0<\delta_C,
\]
then
\[
\left((x_C+y_C)d_C+\frac{r_C+k_C y_C}{\delta_C}\right)+\epsilon_C
=
\rho_C\left(
\left(\left(\frac{x_C}{\rho_C}+\frac{y_C}{\rho_C}\right)d_C
+\frac{\frac{r_C}{\rho_C}+k_C\frac{y_C}{\rho_C}}{\delta_C}\right)
+\frac{\epsilon_C}{\rho_C}
\right).
\]

**Proof.** Since \(\rho_C>0\) and \(\delta_C>0\), both are nonzero. Computing the right-hand side termwise gives
\[
\rho_C\left(\frac{x_C}{\rho_C}+\frac{y_C}{\rho_C}\right)d_C=(x_C+y_C)d_C,
\]
\[
\rho_C\left(\frac{\frac{r_C}{\rho_C}+k_C\frac{y_C}{\rho_C}}{\delta_C}\right)
=\frac{r_C+k_C y_C}{\delta_C},
\]
and
\[
\rho_C\frac{\epsilon_C}{\rho_C}=\epsilon_C.
\]
Adding these three identities yields the stated equality.
