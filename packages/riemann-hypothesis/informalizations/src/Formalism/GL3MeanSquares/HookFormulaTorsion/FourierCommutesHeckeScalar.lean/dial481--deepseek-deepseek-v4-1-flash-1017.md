---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/FourierCommutesHeckeScalar.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module assembles elementary algebraic, lattice-theoretic, and operator-theoretic estimates used in a local-lattice analysis. The main structural results are the Fourier–Hecke scalar commutation, the Hecke product commutation, quotient-length formulas, the support coset and support-volume statements, and a Kronecker root-of-unity criterion. The remaining results are explicit sign, summation, coefficient, and determinant bounds. The central method is to translate operator intertwinings and lattice inclusions into exact sequences, quotient-length identities, and direct inequalities.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.odd_half_shift_sign_dichotomy_bound -->
**Lemma (odd half-shift sign dichotomy).** Let \(t_1\in\mathbb Z\) be odd and nonnegative, let \(\varepsilon_1\in\{1,-1\}\), and let \(v_1,W_1,C_1,N_1\in\mathbb R\) satisfy
\[
|v_1|\le 2W_1+C_1N_1.
\]
Put
\[
s_1=\frac{t_1+1}{2}+\varepsilon_1\frac{t_1+1}{2}.
\]
Then \(s_1=0\) or \(s_1=t_1+1\), and
\[
|s_1+v_1|\le t_1+1+2W_1+C_1N_1.
\]

Indeed, if \(\varepsilon_1=1\), then \(s_1=t_1+1\); if \(\varepsilon_1=-1\), then \(s_1=0\). Nonnegativity of \(t_1\) gives \(t_1+1\ge0\), and the triangle inequality together with \(|v_1|\le 2W_1+C_1N_1\) yields the displayed bound.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.exponent_loss_per_embedding -->
**Lemma (per-embedding exponent loss).** Let \(\Psi_2\) be a finite set, let \(\pi_2\) be a predicate on \(\Psi_2\), let \(W_2,\nu_2:\Psi_2\to\mathbb R\), and let \(C_2,N_2,t_2\in\mathbb R\). Assume that \(W_2(\tau)\ge0\) for all \(\tau\in\Psi_2\), that \(0\le t_2\le N_2\), and that
\[
\nu_2(\tau)\le 2W_2(\tau)+t_2
\]
whenever \(\pi_2(\tau)\) holds. Then
\[
\sum_{\tau\in\Psi_2}\Bigl(2W_2(\tau)+C_2N_2+\mathbf 1_{\pi_2(\tau)}\nu_2(\tau)\Bigr)
\le
4\sum_{\tau\in\Psi_2}W_2(\tau)+(C_2+1)|\Psi_2|N_2.
\]

For each summand, if \(\pi_2(\tau)\) holds, then \(\nu_2(\tau)\le2W_2(\tau)+t_2\le2W_2(\tau)+N_2\); if not, the summand is only \(2W_2(\tau)+C_2N_2\). In both cases the summand is at most \(4W_2(\tau)+(C_2+1)N_2\). Summing gives the claim.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.interlacing_degree_difference -->
**Lemma (interlacing degree difference).** Let \(n_3\ge0\), let \(\lambda_3(0),\dots,\lambda_3(n_3)\in\mathbb Z\), and let \(\sigma_3(0),\dots,\sigma_3(n_3-1)\in\mathbb Z\). Suppose that for every \(i=0,\dots,n_3-1\),
\[
\sigma_3(i)\le \lambda_3(i)
\qquad\text{and}\qquad
\lambda_3(i+1)\le \sigma_3(i).
\]
Then
\[
\sum_{i=0}^{n_3}\lambda_3(i)-\sum_{i=0}^{n_3-1}\sigma_3(i)\le \lambda_3(0),
\]
and
\[
\lambda_3(n_3)\le \sum_{i=0}^{n_3}\lambda_3(i)-\sum_{i=0}^{n_3-1}\sigma_3(i).
\]
Moreover, if \(n_3>0\) and \(W_3\in\mathbb Z\) satisfies \(\sigma_3(0)\le W_3\) and \(-W_3\le \lambda_3(n_3)\), then
\[
\lambda_3(0)-2W_3\le \sum_{i=0}^{n_3}\lambda_3(i)-\sum_{i=0}^{n_3-1}\sigma_3(i).
\]

The first two inequalities follow from writing the difference as
\[
\lambda_3(0)+\sum_{i=0}^{n_3-1}\bigl(\lambda_3(i+1)-\sigma_3(i)\bigr)
\]
and as
\[
\lambda_3(n_3)+\sum_{i=0}^{n_3-1}\bigl(\lambda_3(i)-\sigma_3(i)\bigr),
\]
using the interlacing inequalities termwise. For the last bound, the same summands \(\lambda_3(i)-\sigma_3(i)\) are nonnegative, and the single \(i=0\) term contributes at least \(\lambda_3(0)-\sigma_3(0)\). The hypotheses \(\sigma_3(0)\le W_3\) and \(\lambda_3(n_3)\ge -W_3\) give \(\lambda_3(n_3)-\sigma_3(0)\ge -2W_3\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.fourier_commutes_hecke_scalar -->
**Theorem (Fourier–Hecke scalar commutation).** Let \(R_4\) be a commutative ring, let \(M_4,M'_4\) be \(R_4\)-modules, let \(U_4,D_4,G_4\) be endomorphisms of \(M_4\), let \(U'_4,D'_4,G'_4\) be endomorphisms of \(M'_4\), let \(K_4:M_4\to M'_4\) be \(R_4\)-linear, and let \(c_4,a_4,a'_4\in R_4\). Assume
\[
U'_4\circ K_4=c_4\,(K_4\circ U_4),
\]
\[
D'_4\circ U'_4=a'_4\operatorname{id},
\qquad
U_4\circ D_4=a_4\operatorname{id},
\qquad
K_4\circ G_4=G'_4\circ K_4.
\]
Then
\[
a'_4\,(K_4\circ D_4\circ G_4)
=
(c_4a_4)\,(D'_4\circ G'_4\circ K_4).
\]

Starting from \(a'_4(K_4D_4G_4)\), the relation \(D'_4U'_4=a'_4\operatorname{id}\) rewrites it as \(D'_4U'_4K_4D_4G_4\). The intertwining relation \(U'_4K_4=c_4K_4U_4\) moves \(U_4\) past \(K_4\), and then \(U_4D_4=a_4\operatorname{id}\) replaces \(U_4D_4\) by \(a_4\). Finally \(K_4G_4=G'_4K_4\) moves \(G_4\) past \(K_4\), producing the right-hand side.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.hecke_kernel_scalar_invariance -->
**Theorem (Hecke kernel scalar invariance).** Let \(q_5\) be a nonzero natural number, let \(n_5,n'_5\ge0\), let \(w_5\) be a complex-valued function on \(n'_5\times n_5\) matrices over \(\mathbb Z/q_5\mathbb Z\), let \(ph_5\) be a complex-valued function on \((\mathbb Z/q_5\mathbb Z)^{n_5}\), let \(c_5\in(\mathbb Z/q_5\mathbb Z)^\times\), and let \(r_5\in(\mathbb Z/q_5\mathbb Z)^{n'_5}\). For the kernel
\[
\mathcal K(w_5,ph_5,r_5)=\sum_{X\in M_{n'_5\times n_5}(\mathbb Z/q_5\mathbb Z)} w_5(X)\sum_{f\in(\mathbb Z/q_5\mathbb Z)^{n_5}} \mathbf 1_{r_5 X=f}\,ph_5(f),
\]
one has
\[
\mathcal K\bigl(w_5,\; x\mapsto ph_5(c_5x),\; r_5\bigr)
=
\mathcal K\bigl(w_5,\; ph_5,\; c_5r_5\bigr).
\]

Unfolding \(\mathcal K\), the inner sum selects \(f=r_5 X\), so the left-hand side is \(\sum_X w_5(X)\,ph_5(c_5(r_5 X))\) and the right-hand side is \(\sum_X w_5(X)\,ph_5((c_5 r_5)X)\). Linearity of vector-matrix multiplication gives \((c_5 r_5)X=c_5(r_5 X)\), establishing the identity.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.quotient_length_embedding_bound -->
**Lemma (quotient length embedding).** Let \(R_6\) be a ring, let \(M_6\) be an \(R_6\)-module, and let \(A_6,N_6\le M_6\) be submodules. Then
\[
\operatorname{length}_{R_6}\bigl(A_6/(A_6\cap N_6)\bigr)
\le
\operatorname{length}_{R_6}(M_6/N_6).
\]

The natural map
\[
A_6/(A_6\cap N_6)\longrightarrow M_6/N_6,
\qquad
a+(A_6\cap N_6)\longmapsto a+N_6,
\]
is injective: its kernel is exactly \((A_6\cap N_6)/(A_6\cap N_6)\). A module length cannot increase under an injective linear map.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.slope_kronecker_formula -->
**Theorem (additivity of tensor slope).** Let \(I_7,J_7\) be finite nonempty index sets, let \(A_7\) be a real \(I_7\times I_7\) matrix, and let \(B_7\) be a real \(J_7\times J_7\) matrix. Assume \(\det A_7>0\) and \(\det B_7>0\). Then
\[
-\frac{\log\det(A_7\otimes B_7)}{|I_7|\,|J_7|}
=
-\frac{\log\det A_7}{|I_7|}
-\frac{\log\det B_7}{|J_7|},
\]
where \(A_7\otimes B_7\) is the Kronecker product.

The determinant formula for Kronecker products gives
\[
\det(A_7\otimes B_7)=(\det A_7)^{|J_7|}(\det B_7)^{|I_7|}.
\]
The positivity assumptions make the logarithms well behaved, and additivity of the logarithm yields the displayed identity.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.primitive_orbit_functional_unique -->
**Lemma (uniqueness of primitive orbit functional).** Let \(F_8\) be a field, let \(n_8\ge0\), and let \(f_8,g_8,e_8\in F_8^{n_8}\) satisfy \(f_8\cdot e_8=1\). Then
\[
\Bigl(\bigl(\forall l\in F_8^{n_8},\ f_8\cdot l=0\Rightarrow g_8\cdot l=0\bigr)
\ \text{and}\ g_8\cdot e_8=1\Bigr)
\iff
g_8=f_8.
\]

If \(g_8=f_8\), the left-hand condition is immediate. Conversely, for each coordinate \(j\), set \(l=e_j-f_{8,j}e_8\), where \(e_j\) is the \(j\)-th standard basis vector. Then
\[
f_8\cdot l=f_{8,j}-f_{8,j}(f_8\cdot e_8)=0,
\]
so \(g_8\cdot l=0\). On the other hand,
\[
g_8\cdot l=g_{8,j}-f_{8,j}(g_8\cdot e_8)=g_{8,j}-f_{8,j},
\]
because \(g_8\cdot e_8=1\). Hence \(g_{8,j}=f_{8,j}\) for every \(j\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.length_bound_under_twist -->
**Lemma (length bound under a twist).** Let \(k_9\ge0\), let \(\lambda_9(0),\dots,\lambda_9(k_9+1)\in\mathbb Q\), and let \(a_9,W_9,b'_9\in\mathbb Q\). Suppose
\[
\lambda_9(0)=a_9,\qquad
|\lambda_9(i)|\le W_9\ \text{for } i\ne0,\qquad
\lambda_9(k_9+1)=-b'_9.
\]
Then
\[
\frac{\sum_{i=0}^{k_9+1}\bigl(\lambda_9(i)+b'_9\bigr)}{k_9+2}
\le
\frac{a_9}{k_9+2}+2W_9.
\]

The bound on the last entry gives \(W_9\ge0\) and \(b'_9\le W_9\). For every nonzero index \(i\), one has \(\lambda_9(i)+b'_9\le 2W_9\); the first summand is \(a_9+b'_9\le a_9+2W_9\). Summing over all \(k_9+2\) indices and dividing by \(k_9+2\) gives the claim.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.joint_coefficient_formula -->
**Lemma (joint coefficient formula).** Let \(\mathcal I_{10}\) be a type, let \(T_{10}\) be a finite set of indices, let \(\alpha_{10},\omega_{10}:\mathcal I_{10}\to\mathbb R\), and let
\[
L_{10},k_{10},m_{10},f_{10},q_{10},e_{10},
\mathrm{logP}_{10},\mathrm{muM0}_{10},\mathrm{muRam}_{10},
\mathrm{muN}_{10},EP_{10},E0_{10},Eprice_{10}
\]
be real numbers. Assume
\[
L_{10}>0,\quad k_{10}\ge2,\quad m_{10}\ge0,\quad f_{10}\ge0,\quad q_{10}>0,
\]
that for every \(\tau\in T_{10}\),
\[
\alpha_{10}(\tau)\ge0,\qquad 4\alpha_{10}(\tau)<q_{10},\qquad \omega_{10}(\tau)\ge0,
\]
and that
\[
\mathrm{logP}_{10}\le -\Bigl(\sum_{\tau\in T_{10}}\alpha_{10}(\tau)\Bigr)L_{10}+EP_{10},
\]
\[
-\mathrm{muM0}_{10}\le
\frac{\sum_{\tau\in T_{10}}\alpha_{10}(\tau)}{k_{10}}L_{10}+E0_{10},
\]
\[
\mathrm{muM0}_{10}-\mathrm{muRam}_{10}\le f_{10},
\]
and
\[
\mathrm{muRam}_{10}-\mathrm{muN}_{10}+2e_{10}L_{10}
\le
\Bigl(\sum_{\tau\in T_{10}}
m_{10}\Bigl(\frac{\alpha_{10}(\tau)}{k_{10}}+3\omega_{10}(\tau)+k_{10}\Bigr)
\Bigl(1+\frac{2f_{10}}{q_{10}}\Bigr)\Bigr)L_{10}
+Eprice_{10}.
\]
Then
\[
\begin{aligned}
&\mathrm{logP}_{10}-\mathrm{muN}_{10}+2e_{10}L_{10}\\
&\le
-\Bigl(1-\frac{m_{10}+1}{k_{10}}\Bigr)
\Bigl(\sum_{\tau\in T_{10}}\alpha_{10}(\tau)\Bigr)L_{10}\\
&\quad+
\Bigl(\sum_{\tau\in T_{10}}
\Bigl(
m_{10}(3\omega_{10}(\tau)+k_{10})
\Bigl(1+\frac{2f_{10}}{q_{10}}\Bigr)
+\frac{m_{10}f_{10}}{2k_{10}}
\Bigr)\Bigr)L_{10}\\
&\quad+EP_{10}+E0_{10}+f_{10}+Eprice_{10}.
\end{aligned}
\]

Since \(4\alpha_{10}(\tau)<q_{10}\), one has \(\alpha_{10}(\tau)/q_{10}<1/4\). Therefore
\[
m_{10}\Bigl(\frac{\alpha_{10}(\tau)}{k_{10}}+3\omega_{10}(\tau)+k_{10}\Bigr)
\Bigl(1+\frac{2f_{10}}{q_{10}}\Bigr)
\]
is bounded by
\[
\frac{m_{10}}{k_{10}}\alpha_{10}(\tau)
+
m_{10}(3\omega_{10}(\tau)+k_{10})
\Bigl(1+\frac{2f_{10}}{q_{10}}\Bigr)
+
\frac{m_{10}f_{10}}{2k_{10}}.
\]
Summing over \(\tau\), multiplying by \(L_{10}>0\), and combining the four displayed upper bounds gives the result.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.exponent_total_bound -->
**Lemma (exponent total bound).** Let \(\mathcal I_{11}\) be a type, let \(\Psi_{11},T_{11},V_{11}\) be finite sets of indices with \(V_{11}\subseteq T_{11}\), let \(\omega_{11},\beta_{11}:\mathcal I_{11}\to\mathbb R\), and let
\[
m_{11},t_{11},f_{11},N_{11},C1_{11},C2_{11},e1_{11}\in\mathbb R.
\]
Assume
\[
1\le m_{11},\quad 0\le t_{11},\quad t_{11}+1\le N_{11},\quad
0\le f_{11},\quad 0\le C1_{11},\quad 0\le C2_{11},
\]
that \(\omega_{11}(\tau)\ge0\) for \(\tau\in\Psi_{11}\), that \(\beta_{11}(\tau)\ge0\) for \(\tau\in T_{11}\), that
\[
\omega_{11}(\tau)\le2\beta_{11}(\tau)\qquad(\tau\in V_{11}),
\]
and that
\[
e1_{11}\le 4\sum_{\tau\in\Psi_{11}}\omega_{11}(\tau)+C1_{11}f_{11}N_{11}.
\]
Then
\[
\begin{aligned}
&m_{11}e1_{11}
+
\Bigl(\sum_{\tau\in V_{11}}
\bigl(t_{11}+1+2\omega_{11}(\tau)+C2_{11}N_{11}\bigr)\Bigr)
\frac{m_{11}(m_{11}+1)}{2}\\
&\le
(C1_{11}+C2_{11}+9)m_{11}
\Bigl(
\sum_{\tau\in\Psi_{11}}\omega_{11}(\tau)
+f_{11}m_{11}N_{11}
+m_{11}\sum_{\tau\in T_{11}}(\beta_{11}(\tau)+N_{11})
\Bigr).
\end{aligned}
\]

The assumptions \(0\le t_{11}\) and \(t_{11}+1\le N_{11}\) give \(N_{11}\ge1\). For \(\tau\in V_{11}\),
\[
t_{11}+1+2\omega_{11}(\tau)+C2_{11}N_{11}
\le
(C2_{11}+4)(\beta_{11}(\tau)+N_{11}),
\]
using \(t_{11}+1\le N_{11}\) and \(\omega_{11}\le2\beta_{11}\). Summing over \(V_{11}\) and extending to \(T_{11}\) gives the bound \((C2_{11}+4)\sum_{\tau\in T_{11}}(\beta_{11}(\tau)+N_{11})\). Since \(m_{11}\ge1\), one has \(m_{11}(m_{11}+1)/2\le m_{11}^2\). The assumed bound on \(e1_{11}\) and the nonnegativity hypotheses then yield the displayed inequality after expanding and collecting terms.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.consecutive_ratio_power_bound -->
**Lemma (consecutive ratio power bound).** Let \(q_{12},f_{12},N_{12}\in\mathbb N\). Assume \(N_{12}\ge2\), \(f_{12}\ge1\), and
\[
2f_{12}N_{12}+1<q_{12}.
\]
Then, with the left-hand side interpreted in \(\mathbb R\),
\[
\Bigl(\frac{q_{12}-1}{q_{12}-2}\Bigr)^{f_{12}}
\le
1+\frac{2f_{12}}{q_{12}}.
\]

From \(N_{12}\ge2\) and \(2f_{12}N_{12}+1<q_{12}\), one obtains \(4f_{12}+2\le q_{12}\). Put \(x=1/(q_{12}-2)\). Then \(0<x\le1/4\) and \((q_{12}-1)/(q_{12}-2)=1+x\). Bernoulli’s inequality gives
\[
(1-x)^{f_{12}}\ge1-f_{12}x.
\]
Also
\[
(1+x)^{f_{12}}(1-x)^{f_{12}}=(1-x^2)^{f_{12}}\le1.
\]
The elementary estimate
\[
1\le\Bigl(1+\frac{2f_{12}}{q_{12}}\Bigr)(1-f_{12}x)
\]
follows from \(4f_{12}+2\le q_{12}\). Multiplying these inequalities gives the claim.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.length_average_bound -->
**Lemma (length average).** Let \(k_{13},n_{13}\in\mathbb N\), let \(S_{13}\) be a finite set of functions \(w:\{1,\dots,k_{13}\}\to\mathbb N\), and let \(\operatorname{mult}_{13}\) be a multiplicity function on all such functions. Assume that for every permutation \(\sigma\) of the \(k_{13}\) coordinates,
\[
w\circ\sigma\in S_{13}\quad(w\in S_{13}),
\qquad
\operatorname{mult}_{13}(w\circ\sigma)=\operatorname{mult}_{13}(w),
\]
and assume that every \(w\in S_{13}\) satisfies
\[
\sum_{i=1}^{k_{13}}w(i)=n_{13}.
\]
Then for every coordinate \(j\),
\[
k_{13}\sum_{w\in S_{13}}\operatorname{mult}_{13}(w)\,w(j)
=
n_{13}\sum_{w\in S_{13}}\operatorname{mult}_{13}(w).
\]

For any two coordinates \(i,j\), the transposition swapping \(i\) and \(j\) preserves both \(S_{13}\) and the multiplicity, so the weighted sums
\[
\sum_{w\in S_{13}}\operatorname{mult}_{13}(w)w(i)
\quad\text{and}\quad
\sum_{w\in S_{13}}\operatorname{mult}_{13}(w)w(j)
\]
are equal. Summing over \(i\) gives \(k_{13}\) times the \(j\)-sum on the left, while the coordinate-sum hypothesis gives \(n_{13}\) times the total multiplicity on the right.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.commuting_operators -->
**Theorem (Hecke product commutation).** Let \(R_{14}\) be a commutative ring, let \(M_{14,j}\) be \(R_{14}\)-modules for \(j\ge0\), let \(U_{14,j}\) be endomorphisms of \(M_{14,j}\), let \(K_{14,j}:M_{14,j}\to M_{14,j+1}\) be linear, and let \(c_{14,j}\in R_{14}^\times\). Assume that for every \(j\),
\[
U_{14,j+1}\circ K_{14,j}
=
c_{14,j}\,(K_{14,j}\circ U_{14,j}).
\]
For \(m_{14}\ge0\), define
\[
K^{(m_{14})}=K_{14,m_{14}-1}\circ\cdots\circ K_{14,0}
\]
with \(K^{(0)}=\operatorname{id}\), and define
\[
\widetilde K^{(m_{14})}
=
U_{14,m_{14}}\circ K_{14,m_{14}-1}\circ U_{14,m_{14}-1}\circ\cdots\circ U_{14,1}\circ K_{14,0}
\]
for \(m_{14}\ge1\), with \(\widetilde K^{(0)}=\operatorname{id}\). Then
\[
K^{(m_{14})}\circ U_{14,0}^{\,m_{14}}
=
\Bigl(\prod_{j=0}^{m_{14}-1}c_{14,j}^{-(m_{14}-j)}\Bigr)\widetilde K^{(m_{14})},
\]
with the empty product equal to \(1\).

The unit hypothesis on each \(c_{14,j}\) allows inversion and gives
\[
K_{14,j}\circ U_{14,j}^{p}
=
c_{14,j}^{-p}\,U_{14,j+1}^{p}\circ K_{14,j}
\]
for every \(p\ge0\). Composing these relations along the chain, the exponent of \(c_{14,j}\) decreases by one each time the relation is applied at an earlier stage, yielding the product \(\prod_{j=0}^{m_{14}-1}c_{14,j}^{-(m_{14}-j)}\). The resulting alternating chain is exactly \(\widetilde K^{(m_{14})}\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.coset_decomposition -->
**Theorem (support coset structure).** Let \(q_{15}\) be prime, let \(n_{15},n'_{15}\ge0\), let \(r_{15}\in\mathbb F_{q_{15}}^{n'_{15}}\) be nonzero, and let \(f_{15}\in\mathbb F_{q_{15}}^{n_{15}}\). For an integer matrix \(X\in M_{n'_{15}\times n_{15}}(\mathbb Z)\), write \(\operatorname{row}(r_{15},X)\in\mathbb F_{q_{15}}^{n_{15}}\) for the row product
\[
\operatorname{row}(r_{15},X)_j
=
\sum_{i=1}^{n'_{15}}r_{15,i}(X_{ij}\bmod q_{15}).
\]
Then there exists \(X_0\in M_{n'_{15}\times n_{15}}(\mathbb Z)\) such that:
1. for every integer matrix \(X\),
\[
\operatorname{row}(r_{15},X)=f_{15}
\iff
\operatorname{row}(r_{15},X-X_0)=0;
\]
2. \(\operatorname{row}(r_{15},q_{15}X_0)=0\);
3. if \(\operatorname{row}(r_{15},X)=f_{15}\) and \(l\in\mathbb Z^{n_{15}}\) satisfies
\[
\sum_{j=1}^{n_{15}}f_{15,j}(l_j\bmod q_{15})=0,
\]
then
\[
\sum_{i=1}^{n'_{15}}r_{15,i}\bigl((Xl)_i\bmod q_{15}\bigr)=0.
\]

Choose an index \(i_0\) with \(r_{15,i_0}\ne0\). Let the \(i_0\)-th row of \(X_0\) be \(f_{15,j}/r_{15,i_0}\) in \(\mathbb F_{q_{15}}\), represented by an integer, and let all other rows be zero. Then \(\operatorname{row}(r_{15},X_0)=f_{15}\), and linearity gives the coset description in (1). Since \(q_{15}=0\) in \(\mathbb F_{q_{15}}\), (2) follows. For (3), the identity
\[
\sum_i r_{15,i}(Xl)_i
=
\sum_j \operatorname{row}(r_{15},X)_j\,l_j
=
\sum_j f_{15,j}l_j
\]
holds in \(\mathbb F_{q_{15}}\), so the assumption on \(l\) gives the vanishing.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.sum_zero_lattice_spanning -->
**Theorem (sum-zero lattice spanning and Gram determinant).** For every \(n_{16}\ge0\), the following hold.
1. Every integer vector \(v\in\mathbb Z^{n_{16}+1}\) with \(\sum_{i=0}^{n_{16}}v_i=0\) satisfies
\[
v=
\sum_{i=0}^{n_{16}-1}v_i\bigl(e_i^{(16)}-e_{n_{16}}^{(16)}\bigr),
\]
where \(e_i^{(16)}\) are the standard basis vectors of \(\mathbb Z^{n_{16}+1}\).
2. Let \(b_i=e_i^{(16)}-e_{n_{16}}^{(16)}\in\mathbb Q^{n_{16}+1}\) for \(i=0,\dots,n_{16}-1\). Then
\[
\det\bigl(b_i\cdot b_j\bigr)_{0\le i,j<n_{16}}
=
n_{16}+1.
\]

For the first part, compare coordinates: for \(i<n_{16}\), the coefficient of \(e_i^{(16)}\) is \(v_i\), while the last coordinate is \(-\sum_{i<n_{16}}v_i\), which equals \(v_{n_{16}}\) because the total sum is zero. For the second part, the Gram matrix has diagonal entries \(2\) and off-diagonal entries \(1\), so it equals \(I+\mathbf 1\mathbf 1^{T}\). The determinant lemma
\[
\det(I+uv^{T})=1+v^{T}u
\]
applied to \(u=v=\mathbf 1\) gives determinant \(1+n_{16}\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.length_quotient_power_injective -->
**Theorem (quotient length under powers).** Let \(R_{17}\) be a commutative ring, let \(M_{17}\) be an \(R_{17}\)-module, and let \(U_{17}:M_{17}\to M_{17}\) be an injective linear endomorphism. For every \(m_{17}\ge0\),
\[
\operatorname{length}_{R_{17}}\bigl(M_{17}/U_{17}^{m_{17}}(M_{17})\bigr)
=
m_{17}\operatorname{length}_{R_{17}}\bigl(M_{17}/U_{17}(M_{17})\bigr).
\]

Induct on \(m_{17}\). The case \(m_{17}=0\) is immediate because \(U_{17}^0=\operatorname{id}\), so the quotient is zero and has length \(0\). For the induction step, since \(U_{17}\) maps \(U_{17}^{m_{17}}M_{17}\) into \(U_{17}^{m_{17}+1}M_{17}\) and \(U_{17}^{m_{17}+1}M_{17}\subseteq U_{17}M_{17}\subseteq M_{17}\), we obtain a sequence of \(R_{17}\)-linear maps
\[
0\longrightarrow M_{17}/U_{17}^{m_{17}}M_{17}
\xrightarrow{\;U_{17}\;} M_{17}/U_{17}^{m_{17}+1}M_{17}
\longrightarrow M_{17}/U_{17}M_{17}\longrightarrow 0,
\]
where the first map is induced by \(U_{17}\) and the second is the canonical projection induced by the identity. The first map is injective because \(U_{17}(x)=U_{17}^{m_{17}+1}(y)=U_{17}(U_{17}^{m_{17}}(y))\) implies \(x=U_{17}^{m_{17}}(y)\) by injectivity of \(U_{17}\). The second map is surjective, and its kernel is \(U_{17}M_{17}/U_{17}^{m_{17}+1}M_{17}\), which coincides with the image of the first map. By additivity of module length on short exact sequences,
\[
\operatorname{length}_{R_{17}}\bigl(M_{17}/U_{17}^{m_{17}+1}M_{17}\bigr)
=
\operatorname{length}_{R_{17}}\bigl(M_{17}/U_{17}^{m_{17}}M_{17}\bigr)
+
\operatorname{length}_{R_{17}}\bigl(M_{17}/U_{17}M_{17}\bigr),
\]
and the induction hypothesis gives \((m_{17}+1)\operatorname{length}_{R_{17}}(M_{17}/U_{17}M_{17})\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.length_quotient_twist_formula -->
**Theorem (quotient length under a twist).** Let \(R_{18}\) be a commutative ring, let \(M_{18}\) be an \(R_{18}\)-module, and let \(T_{18}\in R_{18}\) be such that multiplication by \(T_{18}\) on \(M_{18}\) is injective. Let \(N_{18}\le M_{18}\) be a submodule and let \(c_{18}\ge0\). Then
\[
\operatorname{length}_{R_{18}}\bigl(M_{18}/T_{18}^{c_{18}}N_{18}\bigr)
=
\operatorname{length}_{R_{18}}(M_{18}/N_{18})
+
c_{18}\operatorname{length}_{R_{18}}\bigl(N_{18}/T_{18}N_{18}\bigr),
\]
where \(T_{18}^{c_{18}}N_{18}\) denotes the image of \(N_{18}\) under multiplication by \(T_{18}^{c_{18}}\).

Multiplication by \(T_{18}\) is injective on \(N_{18}\) because it is injective on \(M_{18}\). Applying the quotient-power formula to the endomorphism of \(N_{18}\) given by multiplication by \(T_{18}\) gives
\[
\operatorname{length}_{R_{18}}\bigl(N_{18}/T_{18}^{c_{18}}N_{18}\bigr)
=
c_{18}\operatorname{length}_{R_{18}}\bigl(N_{18}/T_{18}N_{18}\bigr).
\]
The exact sequence
\[
0\to N_{18}/T_{18}^{c_{18}}N_{18}
\to M_{18}/T_{18}^{c_{18}}N_{18}
\to M_{18}/N_{18}\to0
\]
then yields the displayed additivity.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.linear_form_integrality_on_support -->
**Theorem (linear-form integrality on the support).** Let \(q_{19}\) be prime, let \(n_{19},n'_{19}\ge0\), let \(r_{19}\in\mathbb F_{q_{19}}^{n'_{19}}\), and let \(f_{19}\in\mathbb F_{q_{19}}^{n_{19}}\). For an integer matrix \(X\), write \(\operatorname{row}(r_{19},X)\) as in the support coset statement.
1. Suppose \(X\in M_{n'_{19}\times n_{19}}(\mathbb Z)\) satisfies \(\operatorname{row}(r_{19},X)=f_{19}\). Let \(l\in\mathbb Z^{n_{19}}\) satisfy
\[
\sum_{j=1}^{n_{19}}f_{19,j}(l_j\bmod q_{19})=0.
\]
If \(\eta\in\mathbb Q^{n'_{19}}\) is integral on the lattice kernel of \(r_{19}\), meaning
\[
\sum_{i=1}^{n'_{19}}\eta_i\mu_i\in\mathbb Z
\]
for every \(\mu\in\mathbb Z^{n'_{19}}\) with \(\sum_i r_{19,i}(\mu_i\bmod q_{19})=0\), then
\[
\sum_{i=1}^{n'_{19}}\eta_i (Xl)_i\in\mathbb Z.
\]
2. If \(n_{19}\ge2\), \(r_{19}\ne0\), and \(f_{19}\ne0\), then there exist \(X\in M_{n'_{19}\times n_{19}}(\mathbb Z)\), \(l\in\mathbb Z^{n_{19}}\), and \(\eta\in\mathbb Q^{n'_{19}}\) such that
\[
\sum_j f_{19,j}(l_j\bmod q_{19})=0,
\]
such that \(\eta\) is integral on the lattice kernel of \(r_{19}\), and such that
\[
\sum_i\eta_i (Xl)_i\notin\mathbb Z.
\]

For the first part, the identity
\[
\sum_i r_{19,i}(Xl)_i
=
\sum_j \operatorname{row}(r_{19},X)_j\,l_j
=
\sum_j f_{19,j}l_j
\]
shows that \(Xl\) lies in the integer kernel of \(r_{19}\). Hence the integrality hypothesis on \(\eta\) applies. For the second part, choose \(i_0\) with \(r_{19,i_0}\ne0\) and \(j_0\) with \(f_{19,j_0}\ne0\); since \(n_{19}\ge2\), choose \(j_1\ne j_0\). Take \(X\) with a single \(1\) in position \((i_0,j_1)\), take \(l_{j_1}=1\), \(l_{j_0}=-(f_{19,j_1}/f_{19,j_0})\) in \(\mathbb F_{q_{19}}\) represented by an integer, and take all other entries of \(l\) zero. Take \(\eta_i=(r_{19,i}\bmod q_{19})/q_{19}\). Then \(\eta\) is integral on the kernel because the kernel condition says exactly that \(\sum_i (r_{19,i}\bmod q_{19})\mu_i\) is divisible by \(q_{19}\). The chosen \(l\) satisfies \(f_{19}\cdot l=0\), while
\[
\sum_i\eta_i (Xl)_i
=
\frac{r_{19,i_0}\bmod q_{19}}{q_{19}},
\]
which is not an integer because \(r_{19,i_0}\ne0\) in \(\mathbb F_{q_{19}}\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.supportVolumeIndex_statement -->
**Theorem (support volume index).** Let \(q_{20}\) be prime and let \(n_{20},n'_{20}\ge0\).
1. For every nonzero \(x_0\in\mathbb F_{q_{20}}^{n_{20}}\),
\[
\#\{X\in M_{n'_{20}\times n_{20}}(\mathbb F_{q_{20}}): Xx_0=0\}\,
q_{20}^{n'_{20}}
=
q_{20}^{n'_{20}n_{20}}.
\]
2. For every nonzero \(r_0\in\mathbb F_{q_{20}}^{n'_{20}}\),
\[
\#\{X\in M_{n'_{20}\times n_{20}}(\mathbb F_{q_{20}}): r_0X=0\}\,
q_{20}^{n_{20}}
=
q_{20}^{n'_{20}n_{20}}.
\]

Since \(q_{20}\) is prime, \(\mathbb F_{q_{20}}\) is a field. For the first map \(X\mapsto Xx_0\), nonzero \(x_0\) makes the map surjective onto \(\mathbb F_{q_{20}}^{n'_{20}}\). Rank-nullity over a finite field says that the number of kernel elements times the size of the target equals the size of the domain. The domain has \(q_{20}^{n'_{20}n_{20}}\) elements and the target has \(q_{20}^{n'_{20}}\) elements, giving the first identity. The second part is the same argument for the surjective map \(X\mapsto r_0X\), whose target has size \(q_{20}^{n_{20}}\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.weaker_displayed_bound -->
**Theorem (nonintegral matrix preserves a third-overlattice).** Let
\[
X_{21}=\begin{pmatrix}1&1/3\end{pmatrix}\in M_{1\times2}(\mathbb Q),
\qquad
u_{21}=(1/3,0)\in\mathbb Q^2.
\]
Then:
1. for every \(l\in\mathbb Z^2\) and \(c\in\mathbb Z\), there exist \(\mu\in\mathbb Z\) and \(d\in\mathbb Z\) such that
\[
X_{21}(l+c\,u_{21})=\mu+\frac d3;
\]
2. for the single coordinate, \(X_{21}u_{21}-1/3\in\mathbb Z\);
3. not all entries of \(X_{21}\) are integers.

The first assertion is the direct computation
\[
X_{21}(l+c u_{21})
=
l_0+\frac{l_1}{3}+\frac c3
=
l_0+\frac{l_1+c}{3},
\]
so one may take \(\mu=l_0\) and \(d=l_1+c\). Also \(X_{21}u_{21}=1/3\), so \(X_{21}u_{21}-1/3=0\). Finally, the entry \(1/3\) of \(X_{21}\) is not an integer.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.kronecker_root_of_unity' -->
**Theorem (Kronecker root-of-unity criterion).** Let \(K_{22}\) be a number field and let \(\alpha_{22}\in K_{22}\) be a nonzero algebraic integer. Suppose that for every complex embedding \(\sigma:K_{22}\to\mathbb C\),
\[
\lVert\sigma(\alpha_{22})\rVert\le1,
\]
and suppose that the only roots of unity in \(K_{22}\) are \(1\) and \(-1\). Then \(\alpha_{22}=1\) or \(\alpha_{22}=-1\).

The Kronecker embedding theorem used here states that if a nonzero algebraic integer in a number field has all complex absolute values at most \(1\), then some positive power of it equals \(1\). Thus \(\alpha_{22}\) is a root of unity in \(K_{22}\). By the hypothesis that the only roots of unity are \(1\) and \(-1\), it follows that \(\alpha_{22}=1\) or \(\alpha_{22}=-1\).
