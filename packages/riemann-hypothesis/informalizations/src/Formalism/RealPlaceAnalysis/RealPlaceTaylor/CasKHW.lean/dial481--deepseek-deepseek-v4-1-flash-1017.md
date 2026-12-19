---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/CasKHW.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the highest-weight Casimir eigenvalue formula: on a complex vector space equipped with a matrix of endomorphisms satisfying the \(\mathfrak{gl}_n\)-type commutation relations, every highest-weight vector for a two-colouring is acted on by the colour-restricted Casimir operator by the scalar \(Q(\mu+\rho_\varepsilon)-Q(\rho_\varepsilon)\). The central idea is to evaluate the Casimir summand by summand using the commutation relation and the highest-weight annihilation conditions, and then to reduce the total scalar to an elementary combinatorial identity involving the signed colour count \(\rho_\varepsilon\).

Fix \(n\in\mathbb N\) and write \(I_n=\{0,1,\ldots,n-1\}\) with its usual order. Let \(\varepsilon:I_n\to\{\mathrm{true},\mathrm{false}\}\) be a two-valued colouring. For \(a\in I_n\), define
\[
\rho_\varepsilon(a)
=
\frac12\left(
\#\{b\in I_n:a<b,\ \varepsilon(b)=\varepsilon(a)\}
-
\#\{b\in I_n:b<a,\ \varepsilon(b)=\varepsilon(a)\}
\right).
\]
For real vectors \(u,v:I_n\to\mathbb R\), write
\[
\langle u,v\rangle=\sum_{a\in I_n}u_a v_a,
\qquad
Q(u)=\langle u,u\rangle=\sum_{a\in I_n}u_a^2.
\]
Let \(V\) be a complex vector space, and let \(E=(E_{ab})_{a,b\in I_n}\) be a family of complex-linear endomorphisms of \(V\). Products are composition in the order
\[
E_{ab}E_{cd}=E_{ab}\circ E_{cd},
\]
so \(E_{cd}\) acts first and \(E_{ab}\) acts second. The commutation relation under consideration is
\[
E_{ab}E_{cd}-E_{cd}E_{ab}
=
\delta_{bc}E_{ad}-\delta_{da}E_{cb}
\tag{C}
\]
for all \(a,b,c,d\in I_n\), where \(\delta\) is the Kronecker delta.

Given \(\mu:I_n\to\mathbb R\) and \(w\in V\), call \(w\) a weight vector with real weights \(\mu\) if
\[
E_{aa}w=\mu_a w
\]
for every \(a\in I_n\), identifying the real number \(\mu_a\) with the corresponding complex scalar. Call \(w\) highest-weight with respect to \(\varepsilon\) if it is a weight vector and, in addition,
\[
E_{ab}w=0
\]
whenever \(a<b\) and \(\varepsilon(a)=\varepsilon(b)\).

The colour-restricted Casimir operator is
\[
\mathcal C_{\varepsilon,E}
=
\sum_{a\in I_n}\sum_{b\in I_n}
\mathbf 1_{\varepsilon(a)=\varepsilon(b)}\,E_{ab}E_{ba},
\]
where \(\mathbf 1_P\) denotes \(1\) if \(P\) holds and \(0\) otherwise. The highest-weight Casimir proposition asserts that for every complex vector space \(V\), every \(n\), every colouring \(\varepsilon\), every family \(E\) satisfying (C), every real weight vector \(\mu\), and every highest-weight vector \(w\), one has
\[
\mathcal C_{\varepsilon,E}w
=
\bigl(Q(\mu+\rho_\varepsilon)-Q(\rho_\varepsilon)\bigr)w,
\]
with the real scalar again viewed as a complex scalar.

<!-- lean: Formalism.REAL.casKHW_two_rhoC -->
**Lemma 1 (A doubled colour-signed rank equals a signed indicator sum).** For every two-valued colouring \(\varepsilon:I_n\to\{\mathrm{true},\mathrm{false}\}\) and every \(a\in I_n\),
\[
2\rho_\varepsilon(a)
=
\sum_{b\in I_n}
\left(
\mathbf 1_{a<b,\ \varepsilon(b)=\varepsilon(a)}
-
\mathbf 1_{b<a,\ \varepsilon(b)=\varepsilon(a)}
\right).
\]

**Proof.** By definition, \(\rho_\varepsilon(a)\) is one half of the difference of the two cardinalities appearing in its definition. Summing the two indicators over \(b\) counts exactly those two cardinalities, so the displayed identity follows immediately.

<!-- lean: Formalism.REAL.casKHW_coef -->
**Definition 2 (The highest-weight coefficient).** For a two-valued colouring \(\varepsilon:I_n\to\{\mathrm{true},\mathrm{false}\}\) and a real weight vector \(\mu:I_n\to\mathbb R\), define
\[
c_{\varepsilon,\mu}(a,b)=
\begin{cases}
\mu_a^2, & \varepsilon(a)=\varepsilon(b),\ a=b,\\[2mm]
\mu_a-\mu_b, & \varepsilon(a)=\varepsilon(b),\ a<b,\\[2mm]
0, & \text{otherwise}.
\end{cases}
\]
Thus \(c_{\varepsilon,\mu}(a,b)\) is a real number, which will be embedded into \(\mathbb C\) whenever it acts as a scalar on \(V\).

<!-- lean: Formalism.REAL.casKHW_term -->
**Lemma 3 (The Casimir summands on a highest-weight vector).** Let \(V\) be a complex vector space, let \(E=(E_{ab})_{a,b\in I_n}\) be a family of complex-linear endomorphisms of \(V\) satisfying (C), let \(\mu:I_n\to\mathbb R\), and let \(w\in V\) be highest-weight with respect to \(\varepsilon\). Then for all \(a,b\in I_n\),
\[
\mathbf 1_{\varepsilon(a)=\varepsilon(b)}\,E_{ab}E_{ba}w
=
c_{\varepsilon,\mu}(a,b)w,
\]
where \(c_{\varepsilon,\mu}(a,b)\) is viewed as a complex scalar.

**Proof.** If \(\varepsilon(a)\neq\varepsilon(b)\), both sides are zero by the definitions of the indicator and of \(c_{\varepsilon,\mu}\). Assume therefore that \(\varepsilon(a)=\varepsilon(b)\).

If \(a=b\), the weight condition gives \(E_{aa}w=\mu_a w\), hence
\[
E_{aa}E_{aa}w=E_{aa}(\mu_a w)=\mu_a^2 w,
\]
which is \(c_{\varepsilon,\mu}(a,a)w\).

If \(a<b\), apply (C) with \((a,b,c,d)=(a,b,b,a)\). This gives
\[
E_{ab}E_{ba}-E_{ba}E_{ab}=E_{aa}-E_{bb}.
\]
Applying both sides to \(w\), the highest-weight condition \(E_{ab}w=0\) kills \(E_{ba}E_{ab}w\), and the weight condition gives
\[
E_{ab}E_{ba}w=(\mu_a-\mu_b)w.
\]
This is \(c_{\varepsilon,\mu}(a,b)w\).

If \(b<a\), then the highest-weight condition applied to the pair \((b,a)\) gives \(E_{ba}w=0\), because \(b<a\) and \(\varepsilon(b)=\varepsilon(a)\). Hence
\[
E_{ab}E_{ba}w=E_{ab}(0)=0,
\]
which is again \(c_{\varepsilon,\mu}(a,b)w\) since \(c_{\varepsilon,\mu}(a,b)=0\) in this case.

<!-- lean: Formalism.REAL.casKHW_arith -->
**Lemma 4 (Sum of the highest-weight coefficients).** For every two-valued colouring \(\varepsilon:I_n\to\{\mathrm{true},\mathrm{false}\}\) and every real weight vector \(\mu:I_n\to\mathbb R\),
\[
\sum_{a\in I_n}\sum_{b\in I_n} c_{\varepsilon,\mu}(a,b)
=
Q(\mu+\rho_\varepsilon)-Q(\rho_\varepsilon).
\]

**Proof.** First observe the pointwise identity
\[
c_{\varepsilon,\mu}(a,b)
=
\delta_{ab}\mu_a^2
+
\mathbf 1_{a<b,\ \varepsilon(b)=\varepsilon(a)}\mu_a
-
\mathbf 1_{a<b,\ \varepsilon(a)=\varepsilon(b)}\mu_b.
\]
Set
\[
S_0=\sum_{a,b}\delta_{ab}\mu_a^2=\sum_a\mu_a^2,
\]
\[
S_1=\sum_{a,b}\mathbf 1_{a<b,\ \varepsilon(b)=\varepsilon(a)}\mu_a,
\qquad
S_2=\sum_{a,b}\mathbf 1_{a<b,\ \varepsilon(a)=\varepsilon(b)}\mu_b.
\]
Then the total sum is \(S_0+S_1-S_2\). Swapping the summation indices in \(S_2\) gives
\[
S_2=\sum_{a,b}\mathbf 1_{b<a,\ \varepsilon(b)=\varepsilon(a)}\mu_a.
\]
Therefore
\[
S_1-S_2
=
\sum_a \mu_a
\left(
\sum_b \mathbf 1_{a<b,\ \varepsilon(b)=\varepsilon(a)}
-
\sum_b \mathbf 1_{b<a,\ \varepsilon(b)=\varepsilon(a)}
\right).
\]
By Lemma 1 the inner parentheses equal \(2\rho_\varepsilon(a)\). Hence
\[
\sum_{a,b} c_{\varepsilon,\mu}(a,b)
=
\sum_a\mu_a^2+2\sum_a\mu_a\rho_\varepsilon(a).
\]
On the other hand,
\[
Q(\mu+\rho_\varepsilon)-Q(\rho_\varepsilon)
=
\sum_a\bigl((\mu_a+\rho_\varepsilon(a))^2-\rho_\varepsilon(a)^2\bigr)
=
\sum_a\mu_a^2+2\sum_a\mu_a\rho_\varepsilon(a).
\]
This proves the identity.

<!-- lean: Formalism.REAL.compactCasimirOnHighestWeight_holds -->
**Theorem 5 (The Casimir acts by its highest-weight eigenvalue).** Let \(V\) be a complex vector space, let \(E=(E_{ab})_{a,b\in I_n}\) be a family of complex-linear endomorphisms of \(V\) satisfying (C), let \(\mu:I_n\to\mathbb R\), and let \(w\in V\) be highest-weight with respect to \(\varepsilon\). Then
\[
\mathcal C_{\varepsilon,E}w
=
\bigl(Q(\mu+\rho_\varepsilon)-Q(\rho_\varepsilon)\bigr)w,
\]
where the real scalar on the right is viewed as a complex scalar. Equivalently, the universal highest-weight Casimir proposition stated above holds.

**Proof.** Applying the Casimir operator to \(w\) and using finite linearity of sums gives
\[
\mathcal C_{\varepsilon,E}w
=
\sum_{a\in I_n}\sum_{b\in I_n}
\mathbf 1_{\varepsilon(a)=\varepsilon(b)}\,E_{ab}E_{ba}w.
\]
By Lemma 3, each summand equals \(c_{\varepsilon,\mu}(a,b)w\). Therefore
\[
\mathcal C_{\varepsilon,E}w
=
\left(\sum_{a\in I_n}\sum_{b\in I_n} c_{\varepsilon,\mu}(a,b)\right)w.
\]
Lemma 4 evaluates the coefficient in parentheses as
\[
Q(\mu+\rho_\varepsilon)-Q(\rho_\varepsilon).
\]
This is exactly the asserted eigenvalue formula. The commutation relation (C) and the highest-weight annihilation conditions are used in Lemma 3; the weight condition is used there for the diagonal and commutator terms.
