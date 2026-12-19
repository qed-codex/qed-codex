---
module: "src/Formalism/LocalRingCardinality/DataKap.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We develop the numerical constants used in a sharp row-lattice bound. Rational parameter arrays parametrized by a tuple are converted into integer block arrays, a normalized trace on isotypic components is defined, and a positive constant is extracted from the determinant of a base-level Gram operator divided by a product of lambda factors. The main theorem shows that, when the ambient row dimension is positive, the existence of some sharp lattice-bound constant is equivalent to the sharp lattice-bound condition holding for the single extracted constant.

We fix an ambient arithmetic datum \(D\). Its rank datum supplies natural numbers \(k, m, t, r, n_V\) satisfying \(m \ge 2\), \(m + 3 \le k\), \(t\) odd, and
\[
r = k + m - 1, \qquad n_V = r + t.
\]
Write \(\operatorname{Fin}(n) = \{0, \ldots, n-1\}\). The arithmetic datum \(D\) further supplies:
- a set of archimedean indices \(\mathcal T\), a set of finite types \(\mathrm{FT}\), a set of tuples \(\mathrm{Tup}\), and a base tuple \(\mu_0 \in \mathrm{Tup}\);
- for each \(\tau \in \mathcal T\), rational parameters
\[
v_i(\tau)\quad (0 \le i < k - 1), \qquad
b_j(\tau)\quad (0 \le j < m), \qquad
e_j(\tau)\quad (0 \le j < m),
\]
such that all \(v_i(\tau), b_j(\tau), e_j(\tau)\) are integers and satisfy the gap inequalities \(e_j(\tau) - b_j(\tau) \ge (t+3)/2\) and \(b_{j+1}(\tau) - e_j(\tau) \ge (t+3)/2\);
- for each \(j \in \mathbb N\), a finite-dimensional complex inner-product space \(M_j\), and for each \(\pi \in \mathrm{FT}\), an isotypic subspace \(V_{j,\pi} \subseteq M_j\) with orthogonal projection \(P_{j,\pi} : M_j \to M_j\);
- for each \(\mu \in \mathrm{Tup}\) and \(j \in \mathbb N\), a finite-dimensional complex inner-product space \(W_{\mu,j}\), a complex-linear map \(\Theta_{\mu,j} : W_{\mu,j} \to M_j\) with adjoint \(\Theta_{\mu,j}^* : M_j \to W_{\mu,j}\), and real scalar parameters \(\ell_{\mu,j,\pi}\) for \(\pi \in \mathrm{FT}\);
- integer arrays \(\mathrm{kaBig}_{j,\tau} : \operatorname{Fin}(k + j - 1) \to \mathbb Z\) and \(\mathrm{kaSmall}_{j,\tau} : \operatorname{Fin}(m - j) \to \mathbb Z\), with block sizes
\[
\operatorname{sigW}(j) = (k + j - 1,\; m - j).
\]

<!-- lean: Formalism.BasicNotions.DV.eQ -->
**Definition 1 (The size function).** For \(j \in \mathbb N\) and \(\tau \in \mathcal T\), define
\[
\epsilon_j(\tau) =
\begin{cases}
e_{j-1}(\tau), & 1 \le j \le m,\\
0, & \text{otherwise}.
\end{cases}
\]

<!-- lean: Formalism.BasicNotions.DV.sigPar -->
**Definition 2 (The signed parameter function).** For \(i \in \mathbb N\) and \(\tau \in \mathcal T\), define
\[
\varsigma_\tau(i) =
\begin{cases}
v_i(\tau), & i < k - 1,\\
-b_{\,i-(k-1)}(\tau), & k - 1 \le i < k - 1 + m,\\
0, & \text{otherwise}.
\end{cases}
\]

<!-- lean: Formalism.BasicNotions.DV.aPlusQ -->
**Definition 3 (The plus numbers).** For \(j, i \in \mathbb N\) and \(\tau \in \mathcal T\), define
\[
a_j^+(\tau, i)
=
\varsigma_\tau(i) + \epsilon_j(\tau)
- \frac{n_V - 1 - 2i}{2}
- \frac{(k + j - 1) - (m - j)}{2} \in \mathbb Q.
\]

<!-- lean: Formalism.BasicNotions.DV.aMinusQ -->
**Definition 4 (The minus numbers).** For \(j, c \in \mathbb N\) and \(\tau \in \mathcal T\), define
\[
a_j^-(\tau, c)
=
\begin{cases}
b_{j+c}(\tau), & j + c < m,\\
0, & j + c \ge m,
\end{cases}
- \epsilon_j(\tau) - \frac{t + 1 + 2c}{2} \in \mathbb Q.
\]

<!-- lean: Formalism.BasicNotions.DV.aPlus -->
**Definition 5 (The real plus numbers).** For \(j, i \in \mathbb N\) and \(\tau \in \mathcal T\), let \(\alpha_j^+(\tau, i) \in \mathbb R\) be the image of \(a_j^+(\tau, i)\) under the inclusion \(\mathbb Q \hookrightarrow \mathbb R\).

<!-- lean: Formalism.BasicNotions.DV.aMinus -->
**Definition 6 (The real minus numbers).** For \(j, c \in \mathbb N\) and \(\tau \in \mathcal T\), let \(\alpha_j^-(\tau, c) \in \mathbb R\) be the image of \(a_j^-(\tau, c)\) under the inclusion \(\mathbb Q \hookrightarrow \mathbb R\).

<!-- lean: Formalism.BasicNotions.DV.KapDef -->
**Definition 7 (The integer block condition).** The integer block condition for \(D\) holds if for every \(j\) with \(1 \le j \le m\) and every \(\tau \in \mathcal T\),
\[
\mathrm{kaBig}_{j,\tau}(i) = a_j^+(\tau, i) \quad (0 \le i < k + j - 1),
\]
and
\[
\mathrm{kaSmall}_{j,\tau}(c) = -a_j^-(\tau, c) \quad (0 \le c < m - j),
\]
with all equalities in \(\mathbb Q\).

<!-- lean: Formalism.BasicNotions.DV.eQ_cast -->
**Theorem 8 (Real cast of the size function).** For every \(j \in \mathbb N\) and \(\tau \in \mathcal T\), the image of \(\epsilon_j(\tau)\) in \(\mathbb R\) equals the real-valued size \(\omega_j(\tau)\) defined by \(e_{j-1}(\tau)\) for \(1 \le j \le m\) and \(0\) otherwise:
\[
\epsilon_j(\tau) = \omega_j(\tau) \quad \text{in }\mathbb R.
\]
Indeed, both functions are defined by the same case distinction, so inclusion into \(\mathbb R\) preserves the value.

<!-- lean: Formalism.BasicNotions.DV.eQ_int -->
**Theorem 9 (The size function is integral).** For every \(j \in \mathbb N\) and \(\tau \in \mathcal T\), there exists an integer \(z \in \mathbb Z\) such that \(\epsilon_j(\tau) = z\) in \(\mathbb Q\). If \(1 \le j \le m\), this is the integrality of \(e_{j-1}(\tau)\); otherwise it is \(0\).

<!-- lean: Formalism.BasicNotions.DV.sigPar_int -->
**Theorem 10 (The signed parameter function is integral).** For every \(i \in \mathbb N\) and \(\tau \in \mathcal T\), there exists an integer \(z \in \mathbb Z\) such that \(\varsigma_\tau(i) = z\) in \(\mathbb Q\). In the first branch this is the integrality of \(v_i(\tau)\); in the second branch it is the negative of the integer \(b_{i-(k-1)}(\tau)\); in the remaining case it is \(0\).

<!-- lean: Formalism.BasicNotions.DV.nV_cast -->
**Theorem 11 (Rational cast of the rank volume).** One has
\[
n_V = k + m - 1 + t \quad \text{in }\mathbb Q.
\]
This follows from \(n_V = r + t\) and \(r = k + m - 1\), since \(m \ge 2\) ensures \(k + m \ge 1\).

<!-- lean: Formalism.BasicNotions.DV.aPlusQ_eq -->
**Theorem 12 (Simplified form of the plus numbers).** For all \(j, i \in \mathbb N\) and \(\tau \in \mathcal T\),
\[
a_j^+(\tau, i)
=
\varsigma_\tau(i) + \epsilon_j(\tau)
- (k + j - 2 - i)
- \frac{t + 1}{2} \quad \text{in }\mathbb Q.
\]
Using Theorem 11, substituting \(n_V = k + m - 1 + t\) into Definition 3 cancels the \(m\)-dependent term and yields the displayed formula.

<!-- lean: Formalism.BasicNotions.DV.aPlusQ_int -->
**Theorem 13 (The plus numbers are integral).** For every \(j, i \in \mathbb N\) and \(\tau \in \mathcal T\), there exists an integer \(z \in \mathbb Z\) such that \(a_j^+(\tau, i) = z\) in \(\mathbb Q\). By Theorems 9 and 10, \(\epsilon_j(\tau)\) and \(\varsigma_\tau(i)\) are integers. Since \(t\) is odd, write \(t = 2s + 1\); then \((t+1)/2 = s + 1\) is an integer. The remaining term \(k + j - 2 - i\) is an integer, so \(a_j^+(\tau, i)\) is integral.

<!-- lean: Formalism.BasicNotions.DV.aMinusQ_int -->
**Theorem 14 (The minus numbers are integral).** For every \(j, c \in \mathbb N\) and \(\tau \in \mathcal T\), there exists an integer \(z \in \mathbb Z\) such that \(a_j^-(\tau, c) = z\) in \(\mathbb Q\). The \(b\)-term is either an integer \(b_{j+c}(\tau)\) or \(0\), \(\epsilon_j(\tau)\) is integral by Theorem 9, and writing \(t = 2s + 1\) gives \((t + 1 + 2c)/2 = s + 1 + c \in \mathbb Z\).

<!-- lean: Formalism.BasicNotions.DV.aPlusQ_last -->
**Theorem 15 (The last plus number is at least one).** Let \(1 \le j \le m\). For every \(\tau \in \mathcal T\),
\[
1 \le a_j^+(\tau, k + j - 2).
\]
At \(i = k + j - 2\), the inequalities \(k \ge 5\) and \(1 \le j \le m\) place \(i\) in the second branch of \(\varsigma_\tau\), giving \(\varsigma_\tau(i) = -b_{j-1}(\tau)\) and \(\epsilon_j(\tau) = e_{j-1}(\tau)\). The linear term \(k + j - 2 - i\) in Theorem 12 vanishes, so
\[
a_j^+(\tau, k + j - 2) = e_{j-1}(\tau) - b_{j-1}(\tau) - \frac{t + 1}{2} \ge \frac{t + 3}{2} - \frac{t + 1}{2} = 1.
\]

<!-- lean: Formalism.BasicNotions.DV.aMinusQ_last -->
**Theorem 16 (The zeroth minus number is at least one).** Let \(1 \le j < m\). For every \(\tau \in \mathcal T\),
\[
1 \le a_j^-(\tau, 0).
\]
Since \(1 \le j < m\), we have \(j + 0 < m\), so Definition 4 and the gap inequality \(b_j(\tau) - e_{j-1}(\tau) \ge (t+3)/2\) give
\[
a_j^-(\tau, 0) = b_j(\tau) - e_{j-1}(\tau) - \frac{t + 1}{2} \ge 1.
\]

<!-- lean: Formalism.BasicNotions.DV.exists_blocks -->
**Theorem 17 (Integer blocks representing the plus and minus numbers).** For every arithmetic datum \(D\), there exist integer arrays
\[
\mathrm{kb}_{j,\tau} : \operatorname{Fin}(k + j - 1) \to \mathbb Z, \qquad
\mathrm{ks}_{j,\tau} : \operatorname{Fin}(m - j) \to \mathbb Z
\]
such that for all \(j \in \mathbb N\) and \(\tau \in \mathcal T\),
\[
\mathrm{kb}_{j,\tau}(i) = a_j^+(\tau, i) \quad (0 \le i < k + j - 1), \qquad
\mathrm{ks}_{j,\tau}(c) = -a_j^-(\tau, c) \quad (0 \le c < m - j),
\]
with equalities in \(\mathbb Q\). For each entry, choose the integer representative given by Theorem 13 or the negative of the integer representative given by Theorem 14.

<!-- lean: Formalism.BasicNotions.DV.lamTr -->
**Definition 18 (Normalized trace on an isotypic component).** For \(\mu \in \mathrm{Tup}\), \(j \in \mathbb N\), and \(\pi \in \mathrm{FT}\), define
\[
\mathcal L(\mu, j, \pi)
=
\frac{\operatorname{Re}\operatorname{tr}_{M_j}\bigl(\Theta_{\mu,j} \circ \Theta_{\mu,j}^* \circ P_{j,\pi}\bigr)}{\dim_{\mathbb C} V_{j,\pi}},
\]
with the convention that division by \(0\) yields \(0\).

<!-- lean: Formalism.BasicNotions.DV.LamDef -->
**Definition 19 (Lambda agreement condition).** The lambda agreement condition for \(D\) holds if for every \(\mu \in \mathrm{Tup}\), every \(j\) with \(1 \le j \le m\), and every \(\pi \in \mathrm{FT}\) with \(V_{j,\pi} \ne 0\),
\[
\ell_{\mu,j,\pi} = \mathcal L(\mu, j, \pi).
\]

<!-- lean: Formalism.BasicNotions.DV.LamScalar -->
**Definition 20 (Scalar action condition).** The scalar action condition for \(D\) holds if for every \(\mu \in \mathrm{Tup}\), every \(j\) with \(1 \le j \le m\), and every \(\pi \in \mathrm{FT}\), there exists \(c \in \mathbb R\) such that
\[
\Theta_{\mu,j}\bigl(\Theta_{\mu,j}^* x\bigr) = c\, x \qquad \text{for all } x \in V_{j,\pi}.
\]

<!-- lean: Formalism.BasicNotions.DV.lamTr_of_scalar -->
**Theorem 21 (Scalar action computes the normalized trace).** Let \(\mu \in \mathrm{Tup}\), \(j \in \mathbb N\), \(\pi \in \mathrm{FT}\), and \(c \in \mathbb R\). Suppose \(V_{j,\pi} \ne 0\) and \(\Theta_{\mu,j}(\Theta_{\mu,j}^* x) = c\, x\) for all \(x \in V_{j,\pi}\). Then
\[
\mathcal L(\mu, j, \pi) = c.
\]
Indeed, since \(P_{j,\pi}\) projects onto \(V_{j,\pi}\), we have \(\Theta_{\mu,j} \circ \Theta_{\mu,j}^* \circ P_{j,\pi} = c\, P_{j,\pi}\). Because the trace of an orthogonal projection is the dimension of its range, \(\operatorname{tr}_{M_j}(c P_{j,\pi}) = c \dim_{\mathbb C} V_{j,\pi}\). Since \(V_{j,\pi} \ne 0\), taking real parts and dividing by \(\dim_{\mathbb C} V_{j,\pi} > 0\) yields \(c\).

<!-- lean: Formalism.BasicNotions.DV.lamProd -->
**Definition 22 (Product of lambda factors).** For \(n \in \mathbb N\) and a labelling \(ty : \operatorname{Fin}(n) \to \mathrm{FT}\), define
\[
\operatorname{lamProd}_D(ty) = \prod_{q=0}^{n-1} \prod_{j=1}^{m} \ell_{\mu_0, j, ty(q)} \in \mathbb R.
\]

Let \(H\) be a finite-dimensional complex inner-product space and let \(S\) be a row side on \(D\) and \(H\). For each \(\mu \in \mathrm{Tup}\), \(S\) supplies a finite-dimensional complex inner-product space \(\operatorname{Amb}_\mu\), a linear operator \(e_\mu\) on \(\operatorname{Amb}_\mu\), and a linear map \(\iota_\mu : \operatorname{Amb}_\mu \to H\). Put
\[
X_\mu = \operatorname{ran} e_\mu, \qquad
U_\mu = X_\mu \cap \ker \iota_\mu, \qquad
Q_\mu = X_\mu \cap U_\mu^\perp,
\]
let \(\iota_\mu^Q : Q_\mu \to H\) be the restriction of \(\iota_\mu\) to \(Q_\mu\), and set
\[
I_{S,\mu} = \iota_\mu^Q \circ (\iota_\mu^Q)^* : H \to H.
\]

<!-- lean: Formalism.BasicNotions.RowSide.iiStar -->
**Definition 23 (The base-level Gram operator).** Define
\[
I_S = I_{S,\mu_0} = \iota_{\mu_0}^Q \circ (\iota_{\mu_0}^Q)^* : H \to H,
\]
where \((\iota_{\mu_0}^Q)^*\) is the Hilbert-space adjoint of \(\iota_{\mu_0}^Q\).

<!-- lean: Formalism.BasicNotions.RowSide.kapRatio -->
**Definition 24 (The row-lattice ratio).** For \(n \in \mathbb N\) and \(ty : \operatorname{Fin}(n) \to \mathrm{FT}\), define
\[
\operatorname{kapRatio}_S(ty) = \frac{\operatorname{Re}\det I_S}{\operatorname{lamProd}_D(ty)}.
\]

<!-- lean: Formalism.BasicNotions.RowSide.kapOf -->
**Definition 25 (The extracted row-lattice constant).** For \(n \in \mathbb N\) and \(ty : \operatorname{Fin}(n) \to \mathrm{FT}\), define
\[
\operatorname{kapOf}_S(ty) =
\begin{cases}
\operatorname{kapRatio}_S(ty)^{1/n}, & \operatorname{kapRatio}_S(ty) > 0,\\
1, & \operatorname{kapRatio}_S(ty) \le 0,
\end{cases}
\]
with the convention \(x^{1/0} = x^0 = 1\) when \(n = 0\).

<!-- lean: Formalism.BasicNotions.RowSide.kapOf_pos -->
**Theorem 26 (Positivity of the extracted constant).** For every \(n \in \mathbb N\), every \(ty : \operatorname{Fin}(n) \to \mathrm{FT}\), and every row side \(S\),
\[
0 < \operatorname{kapOf}_S(ty).
\]
If \(\operatorname{kapRatio}_S(ty) > 0\), then any real power of a positive real number is positive; otherwise the value is \(1 > 0\).

We recall the row-lattice-bound condition. Let \(L\) be the coefficient number field of \(D\), let \(\iota_L : L \hookrightarrow \mathbb C\) be its chosen complex embedding, and let \(\mathrm{Pl}_L\) be its index set of finite places equipped with the involution \(w \mapsto \bar w\), the tuple assignment \(w \mapsto \mu_w \in \mathrm{Tup}\), and the truncated integer-valued additive valuation \(v_w^{\mathrm{add}} : L \to \mathbb Z\) at each \(w \in \mathrm{Pl}_L\) (which agrees with the usual additive valuation \(\operatorname{val}_w(x)\) for \(x \ne 0\) and takes the value \(0\) at \(x = 0\)). For a function \(\rho : \mathrm{Tup} \to \mathbb R\), the local-unit condition \(\operatorname{RhoUnit}_D(\rho)\) holds if for every \(w \in \mathrm{Pl}_L\) there exists a rational number \(r \in \mathbb Q\) such that
\[
r = \bigl(\rho(\mu_w)\bigr)^2 \quad \text{in }\mathbb R, \qquad
v_w^{\mathrm{add}}(r) = 0, \qquad
v_{\bar w}^{\mathrm{add}}(r) = 0,
\]
where \(r\) is embedded into \(L\) via \(\mathbb Q \hookrightarrow L\) in the last two equalities.

Let \(b = (b_\sigma)_{\sigma \in \operatorname{Fin}(n)}\) be an orthonormal basis of \(H\), let \(ty : \operatorname{Fin}(n) \to \mathrm{FT}\), and let \(\kappa \in \mathbb R\). The row-lattice-bound condition for \(S, b, ty, \kappa\) states that:
1. \(\iota_\mu^Q : Q_\mu \to H\) is bijective for every \(\mu \in \mathrm{Tup}\);
2. \(\kappa > 0\);
3. there exists a function \(\rho : \mathrm{Tup} \to \mathbb R\) with \(\rho(\mu_0) = 1\), \(\rho(\mu) > 0\) for all \(\mu \in \mathrm{Tup}\), and \(\operatorname{RhoUnit}_D(\rho)\);
4. for every \(\mu \in \mathrm{Tup}\) and every \(\sigma \in \operatorname{Fin}(n)\),
\[
I_{S,\mu}(b_\sigma) = \kappa\, \rho(\mu) \left(\prod_{j=1}^{m} \ell_{\mu, j, ty(\sigma)}\right) b_\sigma.
\]

<!-- lean: Formalism.BasicNotions.RowSide.RowLatticeBoundForBasis.kap_eq -->
**Theorem 27 (Uniqueness of the row-lattice-bound constant).** Let \(S\) be a row side on \(D\) and \(H\), let \(b\) be an orthonormal basis of \(H\) indexed by \(\operatorname{Fin}(n)\), let \(ty : \operatorname{Fin}(n) \to \mathrm{FT}\), and let \(\kappa \in \mathbb R\). If \(S\) satisfies the row-lattice-bound condition for \(b, ty, \kappa\) and \(n > 0\), then
\[
\kappa = \operatorname{kapOf}_S(ty).
\]
For each \(\sigma \in \operatorname{Fin}(n)\), set \(A_\sigma = \prod_{j=1}^{m} \ell_{\mu_0, j, ty(\sigma)}\). Evaluating condition 4 at \(\mu_0\) and using \(\rho(\mu_0) = 1\) gives \(I_S(b_\sigma) = \kappa A_\sigma b_\sigma\). We claim \(A_\sigma \ne 0\): if \(A_\sigma = 0\), then \(I_S(b_\sigma) = 0\), hence \(\|(\iota_{\mu_0}^Q)^* b_\sigma\|^2 = \langle I_S(b_\sigma), b_\sigma \rangle = 0\), so \((\iota_{\mu_0}^Q)^* b_\sigma = 0\). By surjectivity of \(\iota_{\mu_0}^Q\), for every \(v = \iota_{\mu_0}^Q(y) \in H\) we have \(\langle b_\sigma, v \rangle = \langle (\iota_{\mu_0}^Q)^* b_\sigma, y \rangle = 0\), forcing \(b_\sigma = 0\), contradicting \(\|b_\sigma\| = 1\).

In the orthonormal basis \(b\), the operator \(I_S\) is diagonal with entries \(\kappa A_\sigma\), so
\[
\operatorname{Re}\det I_S = \kappa^n \prod_{\sigma \in \operatorname{Fin}(n)} A_\sigma.
\]
Since \(\prod_\sigma A_\sigma \ne 0\), we obtain \(\operatorname{kapRatio}_S(ty) = \kappa^n\). Because \(\kappa > 0\) and \(n > 0\), we have \(\kappa^n > 0\) and \((\kappa^n)^{1/n} = \kappa\), so \(\operatorname{kapOf}_S(ty) = \kappa\).

The arithmetic datum \(D\) provides a sharp row side \(\mathcal S_D\) on a finite-dimensional complex inner-product space \(E_{\mathrm{sh}}\) of dimension \(D_{\mathrm{rows}}\), equipped with an orthonormal basis \(b_{\mathrm{sh}}\) indexed by \(\operatorname{Fin}(D_{\mathrm{rows}})\) and a labelling \(\mathrm{ft}_{\mathrm{sh}} : \operatorname{Fin}(D_{\mathrm{rows}}) \to \mathrm{FT}\). It also provides a base-level complex inner-product space \(E_0\) with an orthonormal basis \(b_0\) and labelling \(\mathrm{ft}_0\).

<!-- lean: Formalism.BasicNotions.kapSharp -->
**Definition 28 (The sharp row-side constant).** Define
\[
\kappa_D = \operatorname{kapOf}_{\mathcal S_D}(\mathrm{ft}_{\mathrm{sh}}).
\]

<!-- lean: Formalism.BasicNotions.BaseLevelRowSide.kap0 -->
**Definition 29 (The base-level extracted constant).** A base-level row side \(B\) consists in particular of a row side \(S_B\) on \(D\) and \(E_0\). Define
\[
\kappa_0(B) = \operatorname{kapOf}_{S_B}(\mathrm{ft}_0).
\]

<!-- lean: Formalism.BasicNotions.DV.KapRBase -->
**Definition 30 (Base compatibility of the divisor’s scaling function).** Let \(Y\) be a divisor datum for \(D\), which supplies a real-valued scaling function \(\kappa_Y\) on the set of ring homomorphisms \(L \to \mathbb C\). The base compatibility condition states that
\[
\kappa_Y(\iota_L) = \kappa_D,
\]
where \(\iota_L : L \hookrightarrow \mathbb C\) is the chosen complex embedding of \(L\).

<!-- lean: Formalism.BasicNotions.SharpLatticeBoundForNumber -->
**Definition 31 (The number-specific sharp lattice bound).** Let \(\operatorname{SharpLatticeBound}(D, \kappa)\) denote the row-lattice-bound condition for \(\mathcal S_D\), \(b_{\mathrm{sh}}\), \(\mathrm{ft}_{\mathrm{sh}}\), and \(\kappa\). The number-specific sharp lattice bound for \(D\) is the condition
\[
\operatorname{SharpLatticeBound}(D, \kappa_D).
\]

<!-- lean: Formalism.BasicNotions.BaseLevelRowSide.BaseLevelSideLevelOneCondition -->
**Definition 32 (The base-level level-one condition).** For a base-level row side \(B\), the base-level level-one condition is the row-lattice-bound condition for \(S_B\), \(b_0\), \(\mathrm{ft}_0\), and \(\kappa_0(B)\).

<!-- lean: Formalism.BasicNotions.SharpLatticeBound.iff_def -->
**Theorem 33 (Existence of a sharp lattice bound is equivalent to the number-specific bound).** Assume \(D_{\mathrm{rows}} > 0\). Then
\[
\bigl(\exists \kappa \in \mathbb R,\ \operatorname{SharpLatticeBound}(D, \kappa)\bigr)
\iff
\operatorname{SharpLatticeBound}(D, \kappa_D).
\]
If \(\kappa \in \mathbb R\) satisfies \(\operatorname{SharpLatticeBound}(D, \kappa)\), then Theorem 27 applied to \(\mathcal S_D\), \(b_{\mathrm{sh}}\), \(\mathrm{ft}_{\mathrm{sh}}\), and \(D_{\mathrm{rows}} > 0\) yields \(\kappa = \kappa_D\), so \(\operatorname{SharpLatticeBound}(D, \kappa_D)\) holds. Conversely, taking \(\kappa = \kappa_D\) immediately gives the existential statement.
