---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/GlobalBoundRefinements.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module collects quantitative refinements used in global bounds for Hermitian lattices and mean-square problems. The central analytic output is a short-interval lower bound for a weighted prime-counting approximation, together with an absorption estimate that removes an auxiliary prime-divisor count and doubles an error parameter. Around these are assembled independent finite-group, character, tableau, lattice, valuation, Lipschitz, and Euler-product estimates that feed into the same global argument.

We write \(\mathcal E_{\theta}^{\beta}(Y)\) for the fixed main term and \(\varrho_{\alpha,\gamma}(B,Y)\) for the fixed relative error factor appearing in the short-interval estimates.

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.shortIntervalLowerBound -->
**Theorem 1 (Short-interval lower bound).** For every quadruple of positive real constants \(C_{0,1},C_{r,1},c_{r,1},c_{b,1}\), there exist a real number \(C_{0,1}'\ge C_{0,1}\) and a positive real number \(c_1\) such that the following holds. Let \(B_1\ge4\), \(1\le G_1\le B_1\), \(\beta_1\in\mathbb R\), \(\theta_1\in\{-1,0,1\}\), let \(\pi_{1,1},\pi_{2,1}:\mathbb R\to\mathbb N\), and let \(\eta_1:\mathbb R\to\mathbb R\). Assume:

- if \(\theta_1\ne0\), then \(1/2\le\beta_1<1\) and
  \[
  \frac{c_{b,1}}{B_1^2\log B_1}\le 1-\beta_1;
  \]
- for every \(Y_1\ge1\), one has \(\pi_{2,1}(Y_1)\le 2\sqrt{Y_1}\);
- for every \(Y_1\), one has \(0\le\eta_1(Y_1)\le 3\log B_1\);
- for every \(Y_1\) with \(B_1^{C_{0,1}}\le Y_1\),
  \[
  \left|G_1\bigl(\pi_{1,1}(Y_1)+\pi_{2,1}(Y_1)+\eta_1(Y_1)\bigr)-\mathcal E_{\theta_1}^{\beta_1}(Y_1)\right|
  \le \varrho_{C_{r,1},c_{r,1}}(B_1,Y_1)\mathcal E_{\theta_1}^{\beta_1}(Y_1).
  \]

Then for every \(X_1\) with \(B_1^{C_{0,1}'}\le X_1\),
\[
c_1B_1^{-5}\frac{X_1}{\log X_1}\le \mathcal E_{\theta_1}^{\beta_1}(X_1),
\]
and for every \(h_1\le1\) satisfying
\[
\varrho_{C_{r,1},c_{r,1}}(B_1,X_1)\le \frac{h_1}{100}
\quad\text{and}\quad
B_1^7\le h_1X_1^{1/3},
\]
one has
\[
c_1h_1B_1^{-6}\frac{X_1}{\log X_1}
\le \pi_{1,1}\bigl(X_1(1+h_1)\bigr)-\pi_{1,1}(X_1).
\]

*Proof.* Take \(C_{0,1}'=\max(C_{0,1},60,2/c_{b,1})\) and \(c_1=1/100\). The condition \(B_1^{C_{0,1}'}\le X_1\) and \(B_1\ge4\) imply both \(B_1^{60}\le X_1\) and
\[
\frac{2}{c_{b,1}}\log B_1\le\log X_1.
\]
If \(\theta_1=0\), replace \(\beta_1\) by \(1/2\); the main term is unchanged because the exceptional term vanishes. If \(\theta_1\ne0\), the stated lower bound on \(1-\beta_1\) and the displayed logarithmic inequality give
\[
\frac{2}{B_1^2}\le(1-\beta_1)\log X_1
\]
when \(\theta_1=1\). The ambient lower bound for the main term then gives the first conclusion. For the short interval, the proof decomposes the error contributions on \([X_1,X_1(1+h_1)]\), uses the root \(u_1\) with \(u_1^{12}=X_1\), bounds the \(\pi_{2,1}\)-term by \(2\sqrt{Y_1}\), the \(\eta_1\)-term by \(3\log B_1\), and absorbs all remaining terms by a numerical exponential inequality. The hypotheses \(h_1\le1\), \(\varrho\le h_1/100\), and \(B_1^7\le h_1X_1^{1/3}\) are used exactly to make that absorption valid. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.prime_divisor_count_absorption -->
**Theorem 2 (Absorption of the prime-divisor count).** For every quadruple of positive real constants \(C_{0,2},C_{r,2},c_{r,2},c_{b,2}\), there exists \(C_{0,2}'\ge C_{0,2}\) such that the following holds. Let \(B_2\ge4\), \(1\le G_2\le B_2\), \(\beta_2\in\mathbb R\), \(\theta_2\in\{-1,0,1\}\), \(P_2:\mathbb R\to\mathbb R\), and \(\eta_2:\mathbb R\to\mathbb R\). Assume:

- if \(\theta_2\ne0\), then \(1/2\le\beta_2<1\) and
  \[
  \frac{c_{b,2}}{B_2^2\log B_2}\le 1-\beta_2;
  \]
- \(0\le\eta_2(Y_2)\le3\log B_2\) for every \(Y_2\);
- for every \(Y_2\) with \(B_2^{C_{0,2}}\le Y_2\),
  \[
  \left|G_2\bigl(P_2(Y_2)+\eta_2(Y_2)\bigr)-\mathcal E_{\theta_2}^{\beta_2}(Y_2)\right|
  \le \varrho_{C_{r,2},c_{r,2}}(B_2,Y_2)\mathcal E_{\theta_2}^{\beta_2}(Y_2).
  \]

Then for every \(Y_2\) with \(B_2^{C_{0,2}'}\le Y_2\),
\[
\left|G_2P_2(Y_2)-\mathcal E_{\theta_2}^{\beta_2}(Y_2)\right|
\le \varrho_{2C_{r,2},c_{r,2}}(B_2,Y_2)\mathcal E_{\theta_2}^{\beta_2}(Y_2).
\]

*Proof.* Choose \(C_{0,2}'\) larger than \(C_{0,2}\), \(60\), \(2/c_{b,2}\), \(16c_{r,2}^2\), and \(4800/C_{r,2}\). Then \(B_2^{60}\le Y_2\) and the logarithmic lower bounds needed for the numerical exponential inequality hold. Adjusting \(\beta_2\) as in Theorem 1 preserves the main term and gives the required exceptional-exponent inequality. The ambient lower bound yields
\[
\mathcal E_{\theta_2}^{\beta_2}(Y_2)\ge \frac1{100}B_2^{-5}\frac{Y_2}{\log Y_2}.
\]
The numerical inequality
\[
3e^{l}l\le C_{r,2}e^{-c_{r,2}\sqrt L}
\left(\frac1{100}e^{-5l}\frac{e^L}{L}\right),
\qquad L=\log Y_2,\ l=\log B_2,
\]
together with \(G_2\le B_2\) and \(0\le\eta_2\le3\log B_2\), shows that the contribution of \(\eta_2\) is at most \(\varrho_{C_{r,2},c_{r,2}}(B_2,Y_2)\mathcal E_{\theta_2}^{\beta_2}(Y_2)\). The original approximation and the triangle inequality give the result with error factor \(\varrho_{2C_{r,2},c_{r,2}}=2\varrho_{C_{r,2},c_{r,2}}\). \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.shortIntervalImpliesProgressions_statement -->
**Theorem 3 (Short intervals imply progressions).** Assume the short-interval lower-bound property of Theorem 1. Let \(C_{0,3},C_{r,3},c_{r,3},c_{b,3}>0\), and assume the ambient progression asymptotic estimate for these constants. Then there exist \(C_{0,3}'>0\) and \(c_3>0\) such that the following prime-interval lower bound in arithmetic progressions holds. For every modulus \(m_3\ge3\), every residue \(a_3\) coprime to \(m_3\), every \(Y_3\ge(4m_3)^{C_{0,3}'}\), and every \(h_3\le1\) satisfying
\[
\varrho_{C_{r,3},c_{r,3}}(4m_3,Y_3)\le \frac{h_3}{100}
\quad\text{and}\quad
(4m_3)^7\le h_3Y_3^{1/3},
\]
one has
\[
c_3h_3(4m_3)^{-6}\frac{Y_3}{\log Y_3}
\le \pi_3\bigl(Y_3(1+h_3)\bigr)-\pi_3(Y_3),
\]
where \(\pi_3(Z)\) is the number of primes \(p\le Z\) with \(p\equiv a_3\pmod{m_3}\).

*Proof.* Apply the short-interval property with \(B_3=4m_3\), \(G_3=\varphi(m_3)\), \(\pi_{1,3}=\pi_3\), \(\pi_{2,3}=0\), and the auxiliary function \(\eta_3\) supplied by the progression asymptotic estimate. Since \(m_3\ge3\), one has \(1\le\varphi(m_3)\le m_3\le4m_3=B_3\), so the hypotheses of Theorem 1 are met. The resulting interval estimate is exactly the displayed difference of prime counts; the proof writes the count up to \(Y_3(1+h_3)\) as the disjoint union of the counts up to \(Y_3\) and on the remaining interval. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.parallelogram_maximum -->
**Theorem 4 (Parallelogram maximum principle).** Let \(T_4\) be a finite additive commutative group, and let \(M_4,m_4:T_4\to\mathbb R\). Assume that for all \(P_4,Q_4\in T_4\) with \(Q_4\ne0\),
\[
M_4(P_4+Q_4)+M_4(P_4-Q_4)-2M_4(P_4)=2m_4(Q_4),
\]
and assume \(M_4(0)=0\). Then \(m_4(Q_4)=0\) for every nonzero \(Q_4\), and \(M_4(P_4)=0\) for every \(P_4\).

*Proof.* Summing the parallelogram identity over all \(P_4\) and using translation invariance of summation over the finite group gives
\[
2|T_4|\,m_4(Q_4)=0.
\]
Since \(|T_4|>0\), this forces \(m_4(Q_4)=0\). Now choose \(P_4\) at which \(M_4\) is maximal. For any \(R_4\), if \(R_4-P_4\ne0\), the parallelogram identity with \(Q_4=R_4-P_4\) and \(m_4(Q_4)=0\) gives
\[
M_4(R_4)+M_4(2P_4-R_4)=2M_4(P_4).
\]
Both terms on the left are at most \(M_4(P_4)\), so both equal \(M_4(P_4)\). Thus \(M_4\) is constant, and \(M_4(0)=0\) gives \(M_4\equiv0\). \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.prime_sums_short_interval_lower_bound_of_general -->
**Theorem 5 (Specialization to GL2 prime sums).** If the general short-interval lower-bound property of Theorem 1 holds, then the same property holds for the GL2 prime-sum formulation without the auxiliary additive term \(\eta\). Explicitly, for every positive \(C_{0,5},C_{r,5},c_{r,5},c_{b,5}\), there exist \(C_{0,5}'\ge C_{0,5}\) and \(c_5>0\) such that for all \(B_5\ge4\), \(1\le G_5\le B_5\), \(\beta_5\), \(\theta_5\in\{-1,0,1\}\), and all \(\pi_{1,5},\pi_{2,5}:\mathbb R\to\mathbb N\) satisfying the same conditions as in Theorem 1 except that the approximation is
\[
\left|G_5\bigl(\pi_{1,5}(Y_5)+\pi_{2,5}(Y_5)\bigr)-\mathcal E_{\theta_5}^{\beta_5}(Y_5)\right|
\le \varrho_{C_{r,5},c_{r,5}}(B_5,Y_5)\mathcal E_{\theta_5}^{\beta_5}(Y_5),
\]
the two conclusions of Theorem 1 hold without the \(\eta\)-term.

*Proof.* Set \(\eta_5\equiv0\). Since \(B_5\ge4\), we have \(0\le0\le3\log B_5\). The hypotheses and conclusion of Theorem 1 therefore apply verbatim. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.characters_cancel -->
**Theorem 6 (Cancellation of characters).** Let \(A_6,H_6\) be commutative groups, let \(\chi_6,m_6:A_6\to H_6\) be homomorphisms, let \(M_6,M_6',g_6\in\mathbb Z\), and let \(\varpi_6\in A_6\). If \(M_6'-M_6=g_6\), then
\[
\left((m_6\chi_6^{-M_6'})(\varpi_6)\,(m_6^{-1}\chi_6^{M_6})(\varpi_6)\right)^{-1}
=\chi_6(\varpi_6)^{g_6},
\]
and
\[
\chi_6(\varpi_6)^{-g_6}
\left((m_6\chi_6^{-M_6'})(\varpi_6)\,(m_6^{-1}\chi_6^{M_6})(\varpi_6)\right)^{-1}=1.
\]

*Proof.* Evaluating the product pointwise gives
\[
(m_6\chi_6^{-M_6'})(\varpi_6)(m_6^{-1}\chi_6^{M_6})(\varpi_6)
=m_6(\varpi_6)\chi_6(\varpi_6)^{-M_6'}m_6(\varpi_6)^{-1}\chi_6(\varpi_6)^{M_6}.
\]
Commutativity of \(H_6\) lets the \(m_6\)-factors cancel, and the exponents combine to
\[
\chi_6(\varpi_6)^{-M_6'+M_6}=\chi_6(\varpi_6)^{-g_6}.
\]
Inverting gives the first identity; multiplying by \(\chi_6(\varpi_6)^{-g_6}\) gives the second. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.triangular_sum_exponent_bound -->
**Theorem 7 (Triangular sum exponent bound).** For \(m_7,n_7\in\mathbb N\) and real \(t_7,f_7,N_7,W_7,e_7\), if
\[
e_7\le 2W_7+f_7N_7,
\]
then
\[
m_7e_7+n_7\frac{t_7+1}{2}\frac{m_7(m_7+1)}{2}
\le
\sum_{j=0}^{m_7-1}
\left(
2W_7+f_7N_7+n_7\frac{(t_7+1)(m_7+1)}4
\right).
\]

*Proof.* The summand is independent of \(j\), so the right-hand side equals
\[
m_7(2W_7+f_7N_7)+n_7\frac{(t_7+1)m_7(m_7+1)}4.
\]
The inequality \(e_7\le2W_7+f_7N_7\) and \(m_7\ge0\) give the claim after expanding the second term. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.dimension_mass_joint_bound -->
**Theorem 8 (Dimension-mass joint bound).** Let \(f_8\in\mathbb N\), let \(D_8,M_8,I_8\in\mathbb R\), and let \(d_8,\Delta_8:\mathbb N\to\mathbb R\). Assume \(M_8>0\), \(I_8>0\), \(\Delta_8(\sigma_8)\ge0\) for every \(\sigma_8<f_8\),
\[
\frac23\Delta_8(\sigma_8)\le d_8(\sigma_8)
\qquad(\sigma_8<f_8),
\]
and
\[
D_8=M_8I_8\prod_{\sigma_8<f_8}d_8(\sigma_8).
\]
Then
\[
\left(\frac23\right)^{f_8}M_8I_8\prod_{\sigma_8<f_8}\Delta_8(\sigma_8)\le D_8.
\]

*Proof.* For each \(\sigma_8<f_8\), the nonnegative factors satisfy \(\frac23\Delta_8(\sigma_8)\le d_8(\sigma_8)\). Multiplying over \(\sigma_8<f_8\) gives
\[
\left(\frac23\right)^{f_8}\prod_{\sigma_8<f_8}\Delta_8(\sigma_8)
\le \prod_{\sigma_8<f_8}d_8(\sigma_8).
\]
Multiplying by the positive number \(M_8I_8\) and using the definition of \(D_8\) gives the result. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.exponent_bounds -->
**Theorem 9 (Tableau exponent range).** Let \(\mu_9\) be a Young diagram, \(T_9\) a semistandard Young tableau of shape \(\mu_9\), \(j_9\in\mathbb N\), and \(last_9,first_9,s_9,\nu_9\in\mathbb Z\). If
\[
first_9=last_9+\mu_9.\mathrm{rowLen}(0),\qquad
\nu_9=first_9+s_9,\qquad
0\le s_9,\qquad
0\le\nu_9,
\]
then
\[
last_9\le last_9+\#\{c\in\mu_9:T_9(c)=j_9\}\le first_9,
\]
and
\[
\max(first_9,0)\le\nu_9.
\]

*Proof.* The cells of \(\mu_9\) carrying the entry \(j_9\) inject into the columns of the first row: two such cells in the same column would have equal entries, contradicting the strict increase of entries down columns in a semistandard tableau. Hence their number is at most \(\mu_9.\mathrm{rowLen}(0)=first_9-last_9\). This gives the second displayed inequality, while the first is immediate from nonnegativity of the cardinality. Finally \(s_9\ge0\) gives \(first_9\le\nu_9\), and \(\nu_9\ge0\) was assumed, so \(\max(first_9,0)\le\nu_9\). \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.error_term_bound -->
**Theorem 10 (Exponent budget and logarithmic bound).** Let \(\iota_{10}\) be a finite index set with cardinality \(K_{10}=|\iota_{10}|\), let \(W_{10}:\iota_{10}\to\mathbb R\), let \(n_{10},m_{10},t_{10}\in\mathbb N\), and let \(N_{10},b_{10},L_{10},\ell_{10},C_{10}\in\mathbb R\). Assume
\[
0\le W_{10}(\tau_{10})\le2b_{10}
\quad(\tau_{10}\in\iota_{10}),
\]
\[
n_{10}\le K_{10},\qquad
1\le m_{10},\qquad
1\le t_{10},\qquad
0\le N_{10}\le b_{10},\qquad
t_{10}m_{10}\le b_{10},
\]
and
\[
0\le\ell_{10}\le C_{10}m_{10}L_{10}.
\]
Then
\[
0\le
\left(
2\sum_{\tau_{10}\in\iota_{10}}W_{10}(\tau_{10})
+K_{10}N_{10}
+n_{10}\frac{(t_{10}+1)(m_{10}+1)}4
\right)\ell_{10},
\]
and
\[
\left(
2\sum_{\tau_{10}\in\iota_{10}}W_{10}(\tau_{10})
+K_{10}N_{10}
+n_{10}\frac{(t_{10}+1)(m_{10}+1)}4
\right)\ell_{10}
\le
6C_{10}K_{10}b_{10}m_{10}L_{10}.
\]

*Proof.* From \(W_{10}\le2b_{10}\) we get \(\sum W_{10}\le2K_{10}b_{10}\), hence \(2\sum W_{10}\le4K_{10}b_{10}\). Also \(K_{10}N_{10}\le K_{10}b_{10}\), and
\[
n_{10}\frac{(t_{10}+1)(m_{10}+1)}4
\le K_{10}\frac{(2t_{10})(2m_{10})}4
=K_{10}t_{10}m_{10}
\le K_{10}b_{10}.
\]
Thus the whole bracket is at most \(6K_{10}b_{10}\). Multiplying by \(0\le\ell_{10}\le C_{10}m_{10}L_{10}\) gives the upper bound, and nonnegativity of the bracket and of \(\ell_{10}\) gives the lower bound. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.discriminant_term_bound -->
**Theorem 11 (Discriminant term bound).** Let \(k_{11},m_{11}\in\mathbb N\), let \(L_{11},v_{11}\in\mathbb R\), and let \(\pi_0\) denote the usual constant \(3.14159\ldots\). If
\[
1\le m_{11}\le k_{11},\qquad
\pi_0\le v_{11},\qquad
\log v_{11}\le L_{11},
\]
then
\[
-\frac{L_{11}+\log2}{2}
\le
-\frac{m_{11}-1}{2k_{11}}\log(2v_{11})
\le0.
\]

*Proof.* Put
\[
a_{11}=\frac{m_{11}-1}{2k_{11}}.
\]
The inequalities \(1\le m_{11}\le k_{11}\) imply \(0\le a_{11}\le1/2\). Also \(v_{11}\ge\pi_0>1\), so \(\log(2v_{11})=\log2+\log v_{11}\) is nonnegative and
\[
\log(2v_{11})\le \log2+L_{11}.
\]
Hence \(a_{11}\log(2v_{11})\le\frac12(L_{11}+\log2)\), and negating gives the first inequality. The second inequality follows from \(a_{11}\ge0\) and \(\log(2v_{11})\ge0\). \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.hypotheses_of_third_theorem -->
**Theorem 12 (Rank threshold inequality).** Let \(C_{12},L_{12}\in\mathbb R\) and \(f_{12},m_{12},k_{12}\in\mathbb N\). Assume
\[
0\le C_{12},\qquad
1\le L_{12},\qquad
1\le f_{12},\qquad
2\le m_{12},\qquad
m_{12}\text{ even},\qquad
m_{12}\le k_{12}.
\]
Set
\[
r_{12}=k_{12}+m_{12}-1,\qquad
p_{12}=k_{12}+\left\lfloor\frac{m_{12}}2\right\rfloor-1,\qquad
q_{12}=\left\lfloor\frac{m_{12}}2\right\rfloor.
\]
Then
\[
\exp(-r_{12})\le\frac13,\qquad
p_{12}+q_{12}=r_{12},\qquad
\min(p_{12},q_{12})=q_{12},
\]
and
\[
\frac{C_{12}q_{12}(p_{12}q_{12})^3r_{12}\log r_{12}}{(1/3)^2}
\le
9C_{12}r_{12}^{19}f_{12}^5L_{12}.
\]

*Proof.* The inequalities \(k_{12}\ge m_{12}\ge2\) give \(r_{12}\ge3\). Since \(\exp(r_{12})\ge r_{12}+1\), we get \(\exp(-r_{12})\le1/3\). The identities for \(p_{12},q_{12}\) are immediate from \(m_{12}\) being even. For the last inequality, \(q_{12}\le r_{12}\) and \(p_{12}\le r_{12}\), so \(p_{12}q_{12}\le r_{12}^2\), hence \((p_{12}q_{12})^3\le r_{12}^6\). Also \(\log r_{12}\le r_{12}\). Therefore the numerator is at most \(C_{12}r_{12}^{9}\). Dividing by \((1/3)^2=1/9\) gives \(9C_{12}r_{12}^{9}\). Since \(r_{12}\ge1\), \(r_{12}^{9}\le r_{12}^{19}\), and since \(f_{12}\ge1\) and \(L_{12}\ge1\), \(f_{12}^5L_{12}\ge1\). This gives the claim. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.valuation_formula -->
**Theorem 13 (Valuation formula on a signed cycle).** Let \(E_{13}\) be a finite set, let \(\varphi_{13}\) and \(\varsigma_{13}\) be permutations of \(E_{13}\), let \(\kappa_{13}:E_{13}\to\mathbb Z/2\mathbb Z\), and let \(\tau_{13}\in E_{13}\). Put
\[
S_{13}=\{\tau\in E_{13}:\tau\text{ lies in the }\varphi_{13}\text{-cycle of }\tau_{13}\}.
\]
Assume \(S_{13}\cap\varsigma_{13}(S_{13})=\varnothing\). Let \(i_{13}\in\mathbb Z\), and let \(v_{13},s_{13}:E_{13}\to\mathbb Z\). Assume
\[
v_{13}(\tau)=i_{13}\quad(\tau\in S_{13}),\qquad
v_{13}(\tau)=-i_{13}\quad(\tau\in\varsigma_{13}(S_{13})),
\]
and \(v_{13}(\tau)=0\) for \(\tau\notin S_{13}\cup\varsigma_{13}(S_{13})\). Then
\[
\sum_{\substack{\tau\in E_{13}\\\kappa_{13}(\tau)=0}}
-s_{13}(\tau)v_{13}(\tau)
=
-i_{13}
\left(
\sum_{\substack{\tau\in S_{13}\\\kappa_{13}(\tau)=0}}s_{13}(\tau)
-
\sum_{\substack{\tau\in\varsigma_{13}(S_{13})\\\kappa_{13}(\tau)=0}}s_{13}(\tau)
\right).
\]

*Proof.* The disjointness of \(S_{13}\) and \(\varsigma_{13}(S_{13})\) lets us write
\[
v_{13}=i_{13}\mathbf1_{S_{13}}-i_{13}\mathbf1_{\varsigma_{13}(S_{13})}.
\]
Multiplying by \(-s_{13}\), summing over the subset \(\kappa_{13}=0\), and using linearity of finite sums gives the displayed identity. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.character_sum_lipschitz -->
**Theorem 14 (Lipschitz bounds for weighted character sums).** Let \(a_{14}:\mathbb N\to\mathbb C\) and \(S_{14}\in\mathbb C\). Assume that for every \(y_{14}\ge0\),
\[
\sum_{n=1}^{\lfloor y_{14}\rfloor}\lVert a_{14}(n)\rVert\le 2y_{14}.
\]
For \(Z_{14}\in\mathbb R\), define
\[
G_{\mathrm{ch}}(a_{14},S_{14})(Z_{14})
=
\sum_{n=1}^{\lfloor Z_{14}\rfloor}
a_{14}(n)\left(\frac{Z_{14}}n-1\right)
-Z_{14}S_{14}.
\]
Then for all \(A_{14}>0\) and \(0<w_{14,0}\le w_{14,1}\le w_{14,2}\le A_{14}\),
\[
\left\lVert
w_{14,2}G_{\mathrm{ch}}(a_{14},S_{14})\left(\frac{A_{14}}{w_{14,2}}\right)
-
w_{14,1}G_{\mathrm{ch}}(a_{14},S_{14})\left(\frac{A_{14}}{w_{14,1}}\right)
\right\rVert
\le
\frac{3A_{14}}{w_{14,0}}(w_{14,2}-w_{14,1}).
\]
Second, let \(a'_{14}:\mathbb N\to\mathbb R\) satisfy \(a'_{14}(n)\ge0\) for all \(n\) and the same partial-sum bound
\[
\sum_{n=1}^{\lfloor y_{14}\rfloor}a'_{14}(n)\le2y_{14}
\qquad(y_{14}\ge0).
\]
Define
\[
G_{\mathrm{one}}(a'_{14})(Z_{14})
=
\sum_{n=1}^{\lfloor Z_{14}\rfloor}
a'_{14}(n)\left(\frac{Z_{14}}n-1\right)
-Z_{14}\bigl(\log Z_{14}-1-\gamma_{\mathrm{Eu}}\bigr),
\]
where \(\gamma_{\mathrm{Eu}}\) is Euler's constant. Then for all \(A_{14}>0\) and \(0<w_{14,0}\le w_{14,1}\le w_{14,2}\le A_{14}\),
\[
\left|
w_{14,2}G_{\mathrm{one}}(a'_{14})\left(\frac{A_{14}}{w_{14,2}}\right)
-
w_{14,1}G_{\mathrm{one}}(a'_{14})\left(\frac{A_{14}}{w_{14,1}}\right)
\right|
\le
\frac{3A_{14}}{w_{14,0}}(w_{14,2}-w_{14,1}).
\]

*Proof.* For the first part, rewrite \(wG_{\mathrm{ch}}(A/w)\) as
\[
\sum_{n=1}^{\lfloor A/w\rfloor}a_{14}(n)\left(\frac An-w\right)-AS_{14}.
\]
The \(S_{14}\)-terms cancel in the difference. Since \(A/w_{2}\le A/w_{1}\), split the sum at \(\lfloor A/w_{2}\rfloor\). On the common range the difference contributes \(a_{14}(n)(w_{14,1}-w_{14,2})\), and on the added range \(\lfloor A/w_{2}\rfloor<n\le\lfloor A/w_{1}\rfloor\) one has \(w_{14,1}\le A/n\le w_{14,2}\), so the contribution is bounded by \(\lVert a_{14}(n)\rVert(w_{14,2}-w_{14,1})\). The triangle inequality and the partial-sum hypothesis give the bound \(3A_{14}w_{14,0}^{-1}(w_{14,2}-w_{14,1})\). The second part is the same argument for real nonnegative \(a'_{14}\), with the additional logarithmic term \(A_{14}(\log w_{14,2}-\log w_{14,1})\), bounded by \(A_{14}(w_{14,2}-w_{14,1})/w_{14,0}\) using \(\log t\le t-1\). \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.rank_mul_pow_three_halves_le_fourth_power -->
**Theorem 15 (Rank-power inequality).** Let \(f_{15},m_{15},k_{15}\in\mathbb N\) and \(L_{15}\in\mathbb R\). If
\[
2\le m_{15},\qquad
1\le f_{15},\qquad
1\le k_{15},\qquad
1\le L_{15},
\]
then
\[
120(k_{15}+m_{15}-1)\left\lfloor\frac{m_{15}}2\right\rfloor^{3/2}
\le
120(k_{15}+m_{15}-1)^{19}f_{15}^5L_{15}.
\]

*Proof.* Put \(r_{15}=k_{15}+m_{15}-1\). Since \(m_{15}\ge2\), we have \(\lfloor m_{15}/2\rfloor\le r_{15}\), and \(r_{15}\ge1\). Hence
\[
\left\lfloor\frac{m_{15}}2\right\rfloor^{3/2}\le r_{15}^{3/2}\le r_{15}^2.
\]
Thus the left-hand side is at most \(120r_{15}^3\). Since \(r_{15}\ge1\), \(r_{15}^3\le r_{15}^{19}\), and since \(f_{15}\ge1\) and \(L_{15}\ge1\), \(f_{15}^5L_{15}\ge1\). This gives the claim. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.kernel_description -->
**Theorem 16 (Description of an indicator kernel).** Let \(q_{16}\) be prime, let \(n_{16},n'_{16}\in\mathbb N\), let \(f^W_{16}:\{1,\dots,n'_{16}\}\to\mathbb Z\), \(x^0_{16}:\{1,\dots,n_{16}\}\to\mathbb Z\), and let \(X_{16}\) be an \(n'_{16}\times n_{16}\) matrix over \(\mathbb Q\). Assume that the reduction of \(x^0_{16}\) modulo \(q_{16}\) is not zero. Put \(e_{16,j}=x^0_{16,j}/q_{16}\) for \(j=1,\dots,n_{16}\). Let \(\operatorname{int}(X_{16})\) mean that every entry of \(X_{16}\) is an integer. Define \(R_{16}\) to be the assertion that \(\operatorname{int}(X_{16})\) holds and there exists \(z_{16}\in\mathbb Z\) such that
\[
\sum_{i=1}^{n'_{16}}f^W_{16,i}(X_{16}x^0_{16})_i=z_{16},
\qquad
z_{16}\equiv1\pmod{q_{16}}.
\]
For a vector \(x^W\in(\mathbb Z/q_{16}\mathbb Z)^{n'_{16}}\), let \(U_{16}(x^W)\) be the conjunction of
\[
\sum_{i=1}^{n'_{16}}f^W_{16,i}x^W_i=1,
\qquad
\operatorname{int}(X_{16}),
\]
and, for every \(i\),
\[
(X_{16}e_{16})_i-\frac{\operatorname{rep}(x^W_i)}{q_{16}}\in\mathbb Z,
\]
where \(\operatorname{rep}\) denotes the representative in \(\{0,\dots,q_{16}-1\}\). For a vector \(f_{16}\in(\mathbb Z/q_{16}\mathbb Z)^{n_{16}}\), let \(K_{16}(f_{16})\) be the conjunction of
\[
\sum_{j=1}^{n_{16}}f_{16,j}x^0_{16,j}=1\pmod{q_{16}},
\qquad
\operatorname{int}(X_{16}),
\]
and, for every \(j\), the existence of \(z_j\in\mathbb Z\) such that
\[
\sum_{i=1}^{n'_{16}}f^W_{16,i}X_{16,ij}=z_j,
\qquad
z_j\equiv f_{16,j}\pmod{q_{16}}.
\]
Then:

- if \(R_{16}\) holds, the set of \(x^W\) satisfying \(U_{16}\) has exactly one element, and the set of \(f_{16}\) satisfying \(K_{16}\) has exactly one element;
- if \(R_{16}\) fails, both of these sets are empty.

*Proof.* If \(\operatorname{int}(X_{16})\) fails, both \(U_{16}\) and \(K_{16}\) fail for every vector, so both sets are empty. If \(\operatorname{int}(X_{16})\) holds, choose an integer matrix \(Y_{16}\) representing \(X_{16}\). The condition \(U_{16}(x^W)\) is then equivalent to
\[
x^W_i\equiv\sum_{j=1}^{n_{16}}Y_{16,ij}x^0_{16,j}\pmod{q_{16}}
\quad(i=1,\dots,n'_{16}),
\]
together with the scalar condition \(z_{16}\equiv1\pmod{q_{16}}\). Hence there is a unique solution exactly when the scalar condition holds, and no solution otherwise. Similarly, \(K_{16}(f_{16})\) is equivalent to
\[
f_{16,j}\equiv\sum_{i=1}^{n'_{16}}f^W_{16,i}Y_{16,ij}\pmod{q_{16}}
\quad(j=1,\dots,n_{16}),
\]
together with the same scalar condition. This proves both alternatives. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.inv_norm_sq_conj_ratio_pow_identities -->
**Theorem 17 (Inverse norm-square and conjugate-ratio identities).** Let \(z_{17}\in\mathbb C\setminus\{0\}\) and \(g_{17}\in\mathbb N\). Put \(N_{17}(z_{17})=|z_{17}|^2\), regarded as a complex number when raised to powers. Then
\[
\left\lVert
\bigl(N_{17}(z_{17})^{g_{17}}\bigr)^{-1}
\left(\frac{z_{17}}{\overline{z_{17}}}\right)^{g_{17}}
\right\rVert
=
\bigl(N_{17}(z_{17})^{g_{17}}\bigr)^{-1},
\]
\[
\bigl(N_{17}(z_{17})^{g_{17}}\bigr)^{-1}
\left(\frac{z_{17}}{\overline{z_{17}}}\right)^{g_{17}}
=
\bigl(\overline{z_{17}}^{2g_{17}}\bigr)^{-1},
\]
and
\[
\bigl(N_{17}(z_{17})^{g_{17}}\bigr)^{-1}
\left(\frac{\overline{z_{17}}}{z_{17}}\right)^{g_{17}}
=
\bigl(z_{17}^{2g_{17}}\bigr)^{-1}.
\]

*Proof.* Since \(z_{17}\ne0\), the number \(z_{17}/\overline{z_{17}}\) has modulus \(1\), so its \(g_{17}\)-th power also has modulus \(1\). Also \(N_{17}(z_{17})=z_{17}\overline{z_{17}}\). The first identity follows by taking norms. For the second and third, rewrite \(N_{17}(z_{17})^{g_{17}}=(z_{17}\overline{z_{17}})^{g_{17}}\) and simplify the powers of \(z_{17}\) and \(\overline{z_{17}}\). \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.moduli_minimum_bound -->
**Theorem 18 (Minimum of the moduli).** Let \(K_{18}\) be a totally complex number field, and let \(x_{18}\in\mathcal O_{K_{18}}\setminus\{0\}\). Then
\[
|\operatorname{InfPl}(K_{18})|
\le
\sum_{w_{18}\in\operatorname{InfPl}(K_{18})}w_{18}(x_{18})^2,
\]
where \(\operatorname{InfPl}(K_{18})\) is the set of infinite places of \(K_{18}\), and \(w_{18}(x_{18})\) is the positive real absolute value of \(x_{18}\) at the place \(w_{18}\).

*Proof.* For every infinite place \(w_{18}\), the value \(w_{18}(x_{18})\) is positive because \(x_{18}\ne0\). Since \(K_{18}\) is totally complex, every infinite place has multiplicity \(2\), so the product formula gives
\[
\prod_{w_{18}}w_{18}(x_{18})^2
=
|N_{\mathbb Q}(x_{18})|.
\]
The right-hand side is at least \(1\) because \(x_{18}\) is a nonzero algebraic integer. Hence
\[
\sum_{w_{18}}\log\bigl(w_{18}(x_{18})^2\bigr)\ge0.
\]
Using \(1+\log t\le t\) for \(t>0\) with \(t=w_{18}(x_{18})^2\), and summing over all infinite places, yields
\[
|\operatorname{InfPl}(K_{18})|
\le
|\operatorname{InfPl}(K_{18})|
+
\sum_{w_{18}}\log\bigl(w_{18}(x_{18})^2\bigr)
\le
\sum_{w_{18}}w_{18}(x_{18})^2.
\]
This is the desired bound. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.log_l_value_field_bound -->
**Theorem 19 (Logarithmic bound for an \(L\)-value Euler product).** Let \(K_{19}\) be a CM-unramified number field. For every integer \(M_{19}\ge2\), the Euler product over maximal ideals of the local factors \(E_{K_{19},M_{19}}(\mathfrak P_{19})\) is multipliable. Let \(L_{19}(K_{19},M_{19})\) denote its value. Then
\[
0<L_{19}(K_{19},M_{19}),
\]
and
\[
\left|\log L_{19}(K_{19},M_{19})\right|
\le
|\operatorname{InfPl}(K_{19})|\log\zeta_R(M_{19}),
\]
where \(|\operatorname{InfPl}(K_{19})|\) is the number of infinite places of \(K_{19}\) (equal to \([K_{19}:\mathbb Q]/2\) since \(K_{19}\) is totally complex), and \(\zeta_R\) is the ambient zeta-like factor.

*Proof.* Each local Euler factor is positive. The imported partial-sum estimate for the logarithms of the local factors gives absolute summability of those logarithms. Hence the sum of the logarithms converges absolutely, the product is multipliable, and exponentiating the sum of logarithms gives the positive value \(L_{19}(K_{19},M_{19})\). The triangle inequality for the sum of the logarithms, together with the same partial-sum estimate, yields the stated bound by \(|\operatorname{InfPl}(K_{19})|\log\zeta_R(M_{19})\). \(\square\)
