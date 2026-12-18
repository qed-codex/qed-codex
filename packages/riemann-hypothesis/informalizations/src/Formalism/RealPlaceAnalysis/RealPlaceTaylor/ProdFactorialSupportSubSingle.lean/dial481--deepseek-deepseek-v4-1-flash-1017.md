---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/ProdFactorialSupportSubSingle.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module studies the Fischer pairing on complex multivariate polynomials with factorial weights. Its main result is Fock adjointness: the lowering and raising oscillator operators are adjoint up to explicit signs, and the two families of pair operators obtained by summing these oscillator operators satisfy the corresponding adjointness identities. The central idea is that the factorial weight makes partial differentiation adjoint to multiplication by the corresponding variable, and the sign identities then combine the one-variable adjointness relations into the full oscillator adjointness theorem.

Standing notation. Let \(\mathcal I\) be an index set for the variables. A multi-index is a finitely supported function \(m:\mathcal I\to\mathbb N\). For a polynomial \(f\), let \(f_m\) be its coefficient at the monomial \(x^m\). Put
\[
W(m)=\prod_{k\in\operatorname{supp}(m)} (m_k)!,
\]
viewed as a complex number. The Fischer pairing is
\[
F(f,g)=\sum_{m\in\operatorname{supp}(f)} f_m\,\overline{g_m}\,W(m),
\]
where the sum is finite and \(\overline{\phantom{x}}\) denotes complex conjugation. Thus \(F\) is additive in each variable, conjugate-symmetric, and weighted by the factorial product.

<!-- lean: Formalism.REAL.fischerInner_eq_sum_of_subset -->
**Lemma 1 (Finite-subset formula for the Fischer pairing).** Let \(f,g\) be complex polynomials and let \(S\) be a finite set of multi-indices containing \(\operatorname{supp}(f)\). Then
\[
F(f,g)=\sum_{m\in S} f_m\,\overline{g_m}\,W(m).
\]

Indeed, for \(m\in S\) outside \(\operatorname{supp}(f)\), the coefficient \(f_m\) is zero, so extending the defining sum from \(\operatorname{supp}(f)\) to \(S\) adds only zero terms.

<!-- lean: Formalism.REAL.fischerInner_add_left -->
**Lemma 2 (Additivity in the first argument).** For complex polynomials \(f_1,f_2,g\),
\[
F(f_1+f_2,g)=F(f_1,g)+F(f_2,g).
\]

Use Lemma 1 with \(S=\operatorname{supp}(f_1)\cup\operatorname{supp}(f_2)\). The coefficient of \(f_1+f_2\) at \(m\) is the sum of the two coefficients, and the finite sum splits accordingly.

<!-- lean: Formalism.REAL.fischerInner_add_right -->
**Lemma 3 (Additivity in the second argument).** For complex polynomials \(f,g_1,g_2\),
\[
F(f,g_1+g_2)=F(f,g_1)+F(f,g_2).
\]

This follows directly from the defining formula and the additivity of complex conjugation.

<!-- lean: Formalism.REAL.fischerInnerLeftHom -->
**Definition 4 (Left additive homomorphism determined by a polynomial).** For a fixed complex polynomial \(g\), the map
\[
L_g(f)=F(f,g)
\]
is the additive homomorphism from the additive group of complex polynomials to \(\mathbb C\). Its additivity is Lemma 2.

<!-- lean: Formalism.REAL.fischerInnerRightHom -->
**Definition 5 (Right additive homomorphism determined by a polynomial).** For a fixed complex polynomial \(f\), the map
\[
R_f(g)=F(f,g)
\]
is the additive homomorphism from the additive group of complex polynomials to \(\mathbb C\). Its additivity is Lemma 3.

<!-- lean: Formalism.REAL.fischerInner_sum_left -->
**Lemma 6 (Finite sums in the first argument).** Let \(T\) be a finite set, and let \(p_a\) be complex polynomials indexed by \(a\in T\). For every complex polynomial \(g\),
\[
F\!\left(\sum_{a\in T}p_a,g\right)=\sum_{a\in T}F(p_a,g).
\]

This is the finite-sum property of the additive homomorphism \(L_g\).

<!-- lean: Formalism.REAL.fischerInner_sum_right -->
**Lemma 7 (Finite sums in the second argument).** Let \(T\) be a finite set, and let \(p_a\) be complex polynomials indexed by \(a\in T\). For every complex polynomial \(f\),
\[
F\!\left(f,\sum_{a\in T}p_a\right)=\sum_{a\in T}F(f,p_a).
\]

This is the finite-sum property of the additive homomorphism \(R_f\).

<!-- lean: Formalism.REAL.fischerInner_neg_left -->
**Lemma 8 (Negatives in the first argument).** For complex polynomials \(f,g\),
\[
F(-f,g)=-F(f,g).
\]

This follows from the additivity in the first argument, or directly from the defining sum.

<!-- lean: Formalism.REAL.fischerInner_neg_right -->
**Lemma 9 (Negatives in the second argument).** For complex polynomials \(f,g\),
\[
F(f,-g)=-F(f,g).
\]

This follows from the additivity in the second argument, or directly from the defining sum.

<!-- lean: Formalism.REAL.fischerInner_eq_star -->
**Lemma 10 (Conjugate symmetry).** For complex polynomials \(f,g\),
\[
F(f,g)=\overline{F(g,f)}.
\]

Using Lemma 1 with \(S=\operatorname{supp}(f)\cup\operatorname{supp}(g)\), compare the two sums termwise. The weight \(W(m)\) is a real number, and
\[
f_m\,\overline{g_m}=\overline{g_m\,\overline{f_m}},
\]
so conjugation interchanges the two sides.

<!-- lean: Formalism.REAL.fischerInner_monomial_left -->
**Lemma 11 (Pairing against a monomial on the left).** Let \(u\) be a multi-index, \(c\in\mathbb C\), and let \(g\) be a complex polynomial. Then
\[
F(c x^u,g)=c\,\overline{g_u}\,W(u).
\]

Apply Lemma 1 with \(S=\{u\}\). The only possibly nonzero term is the coefficient at \(u\), where the coefficient of \(c x^u\) is \(c\).

<!-- lean: Formalism.REAL.prod_factorial_support_sub_single -->
**Lemma 12 (Factorial weight after removing one from a multi-index).** Assume the index set has decidable equality. Let \(u\) be a multi-index and let \(v\) be an index with \(u(v)\neq0\). Let \(e_v\) be the multi-index equal to \(1\) at \(v\) and \(0\) elsewhere. Then
\[
\prod_{k\in\operatorname{supp}(u)} u(k)! =
u(v)\prod_{k\in\operatorname{supp}(u-e_v)} (u-e_v)(k)!.
\]

Since \(u(v)\neq0\), the index \(v\) belongs to \(\operatorname{supp}(u)\). The support of \(u-e_v\) is contained in the support of \(u\). For \(k\neq v\), the values of \(u-e_v\) and \(u\) agree, while at \(v\) the value is \(u(v)-1\). Splitting off the factor at \(v\) gives \(u(v)!\), and the identity \(u(v)! = u(v)\,(u(v)-1)!\) proves the claim.

<!-- lean: Formalism.REAL.fischerInner_pderiv_left -->
**Lemma 13 (Adjointness of partial derivative and variable multiplication).** Assume the index set has decidable equality. For an index \(v\) and complex polynomials \(f,g\),
\[
F(\partial_v f,g)=F(f,x_v g),
\]
where \(\partial_v\) is the partial derivative in the variable \(x_v\).

Proceed by induction on \(f\). It suffices to check a monomial \(c x^u\). If \(u(v)=0\), both sides vanish. If \(u(v)\neq0\), then
\[
\partial_v(c x^u)=c\,u(v)\,x^{u-e_v}.
\]
Using Lemma 11 on both sides and Lemma 12 to compare the factorial weights gives the identity. The additive case follows from Lemma 2.

<!-- lean: Formalism.REAL.fischerInner_X_mul_left -->
**Lemma 14 (Adjointness of variable multiplication and partial derivative).** Assume the index set has decidable equality. For an index \(v\) and complex polynomials \(f,g\),
\[
F(x_v f,g)=F(f,\partial_v g).
\]

By conjugate symmetry, Lemma 10,
\[
F(x_v f,g)=\overline{F(g,x_v f)}.
\]
Lemma 13 gives \(F(\partial_v g,f)=F(g,x_v f)\). Applying conjugate symmetry once more yields
\[
\overline{F(g,x_v f)}
=\overline{F(\partial_v g,f)}
=F(f,\partial_v g).
\]

Now let \(M,N\) be natural numbers, let \(\varepsilon:\{1,\dots,M\}\to\{\text{true},\text{false}\}\) and \(\varepsilon':\{1,\dots,N\}\to\{\text{true},\text{false}\}\) be Boolean assignments, and let \(i,j\in\{1,\dots,M\}\), \(a,b\in\{1,\dots,N\}\). Write \(x_{i,a}\) for the variable indexed by \((i,a)\). Define
\[
\delta_{\varepsilon,\varepsilon'}(i,a)=
\begin{cases}
\text{true}, & \varepsilon(i)=\varepsilon'(a),\\
\text{false}, & \varepsilon(i)\neq\varepsilon'(a),
\end{cases}
\]
and
\[
\tau_{\varepsilon,\varepsilon'}(i,a)=
\begin{cases}
1, & \delta_{\varepsilon,\varepsilon'}(i,a)=\text{true},\\
-1, & \delta_{\varepsilon,\varepsilon'}(i,a)=\text{false}.
\end{cases}
\]
Also define the real signs
\[
\chi_\varepsilon(i,j)=
\begin{cases}
1, & \varepsilon(i)=\varepsilon(j),\\
-1, & \varepsilon(i)\neq\varepsilon(j),
\end{cases}
\qquad
\chi_{\varepsilon'}(a,b)=
\begin{cases}
1, & \varepsilon'(a)=\varepsilon'(b),\\
-1, & \varepsilon'(a)\neq\varepsilon'(b).
\end{cases}
\]
These real signs are regarded as complex numbers when they appear in pairing identities. Define the two families of linear endomorphisms of the complex polynomial ring in the variables \(x_{i,a}\) by
\[
B^{\mathrm{op}}_{i,a}=
\begin{cases}
\partial_{i,a}, & \delta_{\varepsilon,\varepsilon'}(i,a)=\text{true},\\
x_{i,a}\cdot, & \delta_{\varepsilon,\varepsilon'}(i,a)=\text{false},
\end{cases}
\qquad
B^{\mathrm{pl}}_{i,a}=
\begin{cases}
x_{i,a}\cdot, & \delta_{\varepsilon,\varepsilon'}(i,a)=\text{true},\\
-\partial_{i,a}, & \delta_{\varepsilon,\varepsilon'}(i,a)=\text{false}.
\end{cases}
\]
Here \(x_{i,a}\cdot\) denotes multiplication by \(x_{i,a}\), and \(\partial_{i,a}\) is the partial derivative in \(x_{i,a}\).

<!-- lean: Formalism.REAL.fischerInner_oscillatorLower -->
**Lemma 15 (Oscillator lowering identity).** For all \(i,a\) and complex polynomials \(f,g\),
\[
F(B^{\mathrm{op}}_{i,a} f,g)
=
\tau_{\varepsilon,\varepsilon'}(i,a)\,
F(f,B^{\mathrm{pl}}_{i,a} g).
\]

If \(\delta_{\varepsilon,\varepsilon'}(i,a)\) is true, then \(B^{\mathrm{op}}_{i,a}=\partial_{i,a}\), \(B^{\mathrm{pl}}_{i,a}=x_{i,a}\cdot\), and the sign is \(1\); the identity is Lemma 13. If the sign is false, then \(B^{\mathrm{op}}_{i,a}=x_{i,a}\cdot\), \(B^{\mathrm{pl}}_{i,a}=-\partial_{i,a}\), and the sign is \(-1\); Lemma 14 and Lemma 9 give the result.

<!-- lean: Formalism.REAL.fischerInner_oscillatorRaise -->
**Lemma 16 (Oscillator raising identity).** For all \(i,a\) and complex polynomials \(f,g\),
\[
F(B^{\mathrm{pl}}_{i,a} f,g)
=
\tau_{\varepsilon,\varepsilon'}(i,a)\,
F(f,B^{\mathrm{op}}_{i,a} g).
\]

If \(\delta_{\varepsilon,\varepsilon'}(i,a)\) is true, this is Lemma 14 with sign \(1\). If it is false, then \(B^{\mathrm{pl}}_{i,a}=-\partial_{i,a}\), \(B^{\mathrm{op}}_{i,a}=x_{i,a}\cdot\), and Lemma 13 together with Lemma 8 gives the sign \(-1\).

<!-- lean: Formalism.REAL.signMatch_mul_left -->
**Lemma 17 (Sign product identity on the first index).** For all \(i,j,a\),
\[
\tau_{\varepsilon,\varepsilon'}(i,a)\,
\tau_{\varepsilon,\varepsilon'}(j,a)
=
\chi_\varepsilon(i,j).
\]

For fixed \(a\), the factor \(\tau_{\varepsilon,\varepsilon'}(i,a)\) is \(+1\) exactly when \(\varepsilon(i)=\varepsilon'(a)\), and \(-1\) otherwise. If \(\varepsilon(i)=\varepsilon(j)\), the two factors have the same relation to \(\varepsilon'(a)\), so their product is \(+1\). If \(\varepsilon(i)\neq\varepsilon(j)\), exactly one of them equals \(\varepsilon'(a)\), so the product is \(-1\). This is precisely \(\chi_\varepsilon(i,j)\).

<!-- lean: Formalism.REAL.signMatch_mul_right -->
**Lemma 18 (Sign product identity on the second index).** For all \(i,a,b\),
\[
\tau_{\varepsilon,\varepsilon'}(i,b)\,
\tau_{\varepsilon,\varepsilon'}(i,a)
=
\chi_{\varepsilon'}(a,b).
\]

For fixed \(i\), the product is \(+1\) exactly when \(\varepsilon'(a)\) and \(\varepsilon'(b)\) are either both equal to \(\varepsilon(i)\) or both different from \(\varepsilon(i)\), which is equivalent to \(\varepsilon'(a)=\varepsilon'(b)\). Otherwise the product is \(-1\). This is precisely \(\chi_{\varepsilon'}(a,b)\).

For \(i,j\in\{1,\dots,M\}\) and \(a,b\in\{1,\dots,N\}\), define the endomorphisms
\[
E_{ij}=\sum_{a=1}^{N} B^{\mathrm{pl}}_{i,a}\circ B^{\mathrm{op}}_{j,a},
\qquad
E'_{ab}=-\sum_{i=1}^{M} B^{\mathrm{pl}}_{i,b}\circ B^{\mathrm{op}}_{i,a}.
\]
All products of endomorphisms are compositions, with the right factor applied first; for example, \(B^{\mathrm{pl}}_{i,a}\circ B^{\mathrm{op}}_{j,a}\) applies \(B^{\mathrm{op}}_{j,a}\) first, then \(B^{\mathrm{pl}}_{i,a}\). The Fock adjointness property is the assertion that for every choice of \(M,N,\varepsilon,\varepsilon'\) and complex polynomials \(f,g\), the oscillator lowering identity of Lemma 15 holds for all \(i,a\), and for all \(i,j,a,b\),
\[
F(E_{ij} f,g)=\chi_\varepsilon(i,j)\,F(f,E_{ji}g),
\qquad
F(E'_{ab} f,g)=\chi_{\varepsilon'}(a,b)\,F(f,E'_{ba}g).
\]

<!-- lean: Formalism.REAL.fischerAdjointness_holds -->
**Theorem 19 (Fock adjointness).** The Fock adjointness property holds.

The first family of identities is exactly Lemma 15. For the \(E_{ij}\)-identity, use the definitions of \(E_{ij}\) and additivity of \(F\) in the first argument, then Lemma 16 with \(B^{\mathrm{pl}}_{i,a}\) acting on \(B^{\mathrm{op}}_{j,a}f\):
\[
F(E_{ij}f,g)
=
\sum_a F\bigl(B^{\mathrm{pl}}_{i,a}(B^{\mathrm{op}}_{j,a}f),g\bigr)
=
\sum_a \tau_{\varepsilon,\varepsilon'}(i,a)\,
F\bigl(B^{\mathrm{op}}_{j,a}f,B^{\mathrm{op}}_{i,a}g\bigr).
\]
Applying Lemma 15 to \(F(B^{\mathrm{op}}_{j,a}f,B^{\mathrm{op}}_{i,a}g)\) gives
\[
F(E_{ij}f,g)
=
\sum_a
\tau_{\varepsilon,\varepsilon'}(i,a)\,
\tau_{\varepsilon,\varepsilon'}(j,a)\,
F\bigl(f,B^{\mathrm{pl}}_{j,a}(B^{\mathrm{op}}_{i,a}g)\bigr).
\]
By Lemma 17, the product of signs is \(\chi_\varepsilon(i,j)\). Additivity of \(F\) in the second argument, Lemma 7, then yields
\[
F(E_{ij}f,g)
=
\chi_\varepsilon(i,j)\,
F\!\left(f,\sum_a B^{\mathrm{pl}}_{j,a}(B^{\mathrm{op}}_{i,a}g)\right)
=
\chi_\varepsilon(i,j)\,F(f,E_{ji}g).
\]
For the \(E'_{ab}\)-identity, use the definition of \(E'_{ab}\) and additivity together with negativity in the first argument:
\[
F(E'_{ab}f,g)
=
-\sum_i F\bigl(B^{\mathrm{pl}}_{i,b}(B^{\mathrm{op}}_{i,a}f),g\bigr).
\]
Lemma 16 gives
\[
F(E'_{ab}f,g)
=
-\sum_i
\tau_{\varepsilon,\varepsilon'}(i,b)\,
F\bigl(B^{\mathrm{op}}_{i,a}f,B^{\mathrm{op}}_{i,b}g\bigr),
\]
and Lemma 15 gives
\[
F(E'_{ab}f,g)
=
-\sum_i
\tau_{\varepsilon,\varepsilon'}(i,b)\,
\tau_{\varepsilon,\varepsilon'}(i,a)\,
F\bigl(f,B^{\mathrm{pl}}_{i,a}(B^{\mathrm{op}}_{i,b}g)\bigr).
\]
By Lemma 18, the product of signs is \(\chi_{\varepsilon'}(a,b)\). Using additivity and negativity in the second argument, Lemma 7 and Lemma 9, we obtain
\[
F(E'_{ab}f,g)
=
\chi_{\varepsilon'}(a,b)\,
F\!\left(f,-\sum_i B^{\mathrm{pl}}_{i,a}(B^{\mathrm{op}}_{i,b}g)\right)
=
\chi_{\varepsilon'}(a,b)\,F(f,E'_{ba}g).
\]
Thus all three components of Fock adjointness hold.
