---
module: "src/Formalism/LocalToGlobal/UnitaryNorms/IsUnitaryNormOf.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the foundational vocabulary and elementary properties of continuous idele-class (Hecke) characters of a number field \(L\). It defines the group of continuous characters of the idele group trivial on principal ideles, their finite and infinite local components, ramification levels, unramified and tame conditions, conductors, uniformizer values, twisted values, unitarity, infinity types, algebraic and absolute-power characters, the unitary norm relation, the product rule, and restriction to a subfield \(F\subseteq L\) together with the quadratic eta factors. The main proved results are the existence of global lifts of local uniformizers, the equivalence between being unramified and having level zero, the independence of an unramified character's uniformizer value from the choice of uniformizer, pointwise multiplicativity and inversion formulas for local and infinite components, and the finiteness of the set of finite places of \(L\) lying over a given finite place of \(F\).

Let \(L\) be a number field with ring of integers \(\mathcal O_L\), adele ring \(\mathbb A_L=\mathbb A_{L,\infty}\times\mathbb A_{L,\mathrm{fin}}\), and idele group \(\mathbb I_L=\mathbb A_L^\times\). Write \(\Delta_L:L^\times\to\mathbb I_L\) for the diagonal embedding sending each \(k\in L^\times\) to the principal idele with component \(k\) at every finite and infinite place. A finite place of \(L\) is a nonzero prime ideal \(v\) of \(\mathcal O_L\), whose underlying prime ideal we also write as \(\mathfrak p_v\) and whose absolute norm is \(N(\mathfrak p_v)=|\mathcal O_L/\mathfrak p_v|\). For a finite place \(v\), write \(L_v\) for the \(v\)-adic completion of \(L\) and \(|\cdot|_v\) for the normalized multiplicative valuation on \(L_v\) taking values in the ordered group with zero \(\{0\}\cup\{\varepsilon_n : n\in\mathbb Z\}\), where \(\varepsilon_n=\exp(-n)\) satisfies \(\varepsilon_0=1\) and \(\varepsilon_m\le\varepsilon_n\iff m\ge n\). Let \(\iota_v:L_v^\times\to\mathbb I_L\) be the local idele embedding placing \(x\in L_v^\times\) in the \(v\)-component and \(1\) at all other places. An infinite place \(w\) of \(L\) is an equivalence class of embeddings \(L\to\mathbb C\) up to complex conjugation, with completion \(L_w\) and local idele embedding \(\iota_w:L_w^\times\to\mathbb I_L\) placing \(x\in L_w^\times\) in the \(w\)-component and \(1\) at all other places.

<!-- lean: Formalism.L2.Host.hcharSub -->
**Definition 1 (Continuous idele-class characters).** Let \(G_L\) be the subgroup of the group of multiplicative homomorphisms \(\mathbb I_L\to\mathbb C^\times\) consisting of those \(\chi\) such that \(\chi\) is continuous and
\[
\chi(\Delta_L(k))=1
\]
for every \(k\in L^\times\). Continuity and diagonal triviality are preserved by pointwise multiplication, inversion, and the identity character, so \(G_L\) is a subgroup.

<!-- lean: Formalism.L2.Host.HChar -->
**Definition 2 (The group of idele-class characters).** Let \(\mathcal X_L\) be the underlying group of \(G_L\). Thus an element \(\chi\in\mathcal X_L\) is a continuous homomorphism \(\mathbb I_L\to\mathbb C^\times\) that is trivial on \(\Delta_L(L^\times)\).

<!-- lean: Formalism.L2.Host.atFin -->
**Definition 3 (Finite local embedding).** For a finite place \(v\), define
\[
\alpha_v : L^\times\to L_v^\times
\]
to be the unit-group homomorphism induced by the completion embedding \(L\to L_v\).

<!-- lean: Formalism.L2.Host.atInf -->
**Definition 4 (Infinite local embedding).** For an infinite place \(w\), define
\[
\beta_w : L^\times\to L_w^\times
\]
to be the unit-group homomorphism induced by the completion embedding \(L\to L_w\).

<!-- lean: Formalism.L2.Host.IsUnitAt -->
**Definition 5 (Unit at a finite place).** An element \(x\in L_v^\times\) is a unit at \(v\) if
\[
|x|_v=1.
\]

<!-- lean: Formalism.L2.Host.IsUnifAt -->
**Definition 6 (Uniformizer at a finite place).** An element \(x\in L_v^\times\) is a uniformizer at \(v\) if
\[
|x|_v=\varepsilon_1.
\]

<!-- lean: Formalism.L2.Host.ordF -->
**Definition 7 (Order at a finite place).** For a finite place \(v\) and \(k\in L^\times\), define \(\operatorname{ord}_v(k)\in\mathbb Z\) to be the unique integer such that
\[
|k|_v=\varepsilon_{\operatorname{ord}_v(k)},
\]
that is, the negative of the additive logarithm of the \(v\)-adic valuation of \(k\).

<!-- lean: Formalism.L2.Host.infDiag -->
**Definition 8 (Infinite diagonal embedding).** Define \(\Delta_\infty:L^\times\to\mathbb I_L\) by
\[
\Delta_\infty=\prod_{w}\iota_w\circ\beta_w,
\]
the product over all infinite places \(w\) of \(L\).

<!-- lean: Formalism.L2.Host.exists_unif -->
**Theorem 9 (Existence of a global lift of a local uniformizer).** For every finite place \(v\) of \(L\), there exists \(k\in L^\times\) such that \(\alpha_v(k)\) is a uniformizer at \(v\).

*Proof.* Choose a uniformizer \(\pi\in L\) for the \(v\)-adic valuation on \(L\). Then \(|\pi|_v=\varepsilon_1\) and \(\pi\neq0\), so \(\pi\) defines an element of \(L^\times\). Its image \(\alpha_v(\pi)\) has valuation \(\varepsilon_1\), hence is a uniformizer at \(v\). \(\square\)

<!-- lean: Formalism.L2.Host.unif -->
**Definition 10 (Chosen global uniformizer lift).** For each finite place \(v\), let \(\lambda_v\in L^\times\) be the chosen element from Theorem 9 whose image \(\alpha_v(\lambda_v)\) is a uniformizer at \(v\).

<!-- lean: Formalism.L2.Host.unif_spec -->
**Theorem 11 (Specification of the chosen uniformizer lift).** For every finite place \(v\), the element \(\alpha_v(\lambda_v)\) is a uniformizer at \(v\).

*Proof.* This is the defining property of the chosen element \(\lambda_v\) in Theorem 9. \(\square\)

For \(\chi\in\mathcal X_L\), define its local components as follows.

<!-- lean: Formalism.L2.Host.HChar.loc -->
**Definition 12 (Finite local component).** For a finite place \(v\), define
\[
\chi_v:L_v^\times\to\mathbb C^\times
\]
by
\[
\chi_v=\chi\circ\iota_v.
\]

<!-- lean: Formalism.L2.Host.HChar.locInf -->
**Definition 13 (Infinite local component).** For an infinite place \(w\), define
\[
\chi_w:L_w^\times\to\mathbb C^\times
\]
by
\[
\chi_w=\chi\circ\iota_w.
\]

<!-- lean: Formalism.L2.Host.HChar.locK -->
**Definition 14 (Local value on \(L^\times\)).** For a finite place \(v\), define
\[
\chi_{K,v}:L^\times\to\mathbb C^\times
\]
by
\[
\chi_{K,v}=\chi_v\circ\alpha_v.
\]

<!-- lean: Formalism.L2.Host.HChar.inf -->
**Definition 15 (Infinite diagonal value).** Define
\[
\chi_\infty:L^\times\to\mathbb C^\times
\]
by
\[
\chi_\infty=\chi\circ\Delta_\infty.
\]

<!-- lean: Formalism.L2.Host.HChar.LevelLe -->
**Definition 16 (Level at a finite place).** For a finite place \(v\) and \(m\in\mathbb N\), say that \(\chi\) has level at most \(m\) at \(v\), written \(\operatorname{LevelLe}_\chi(v,m)\), if for every \(x\in L_v^\times\) with \(|x|_v=1\) and
\[
|x-1|_v\le \varepsilon_m,
\]
one has
\[
\chi_v(x)=1.
\]

<!-- lean: Formalism.L2.Host.HChar.UnrAt -->
**Definition 17 (Unramified at a finite place).** The character \(\chi\) is unramified at a finite place \(v\) if
\[
\chi_v(x)=1
\]
for every \(x\in L_v^\times\) with \(|x|_v=1\).

<!-- lean: Formalism.L2.Host.HChar.TameAt -->
**Definition 18 (Tame at a finite place).** The character \(\chi\) is tame at \(v\) if \(\operatorname{LevelLe}_\chi(v,1)\) holds.

<!-- lean: Formalism.L2.Host.HChar.IsCond -->
**Definition 19 (Conductor condition).** For an ideal \(\mathfrak f\) of \(\mathcal O_L\), say that \(\mathfrak f\) is a conductor for \(\chi\) if \(\mathfrak f\neq(0)\) and, for every finite place \(v\) and every \(m\in\mathbb N\),
\[
\operatorname{LevelLe}_\chi(v,m)
\iff
\mathfrak p_v^{\,m+1}\nmid \mathfrak f.
\]

<!-- lean: Formalism.L2.Host.HChar.val -->
**Definition 20 (Uniformizer value).** For a finite place \(v\), define
\[
c_\chi(v)=\chi_{K,v}(\lambda_v)=\chi_v(\alpha_v(\lambda_v))\in\mathbb C^\times.
\]

<!-- lean: Formalism.L2.Host.HChar.onId -->
**Definition 21 (Extension to fractional ideals).** For a fractional ideal \(J\) of \(L\), let \(\operatorname{ord}_v(J)\in\mathbb Z\) be the exponent of \(\mathfrak p_v\) in the prime ideal factorization of \(J\), and define
\[
\chi(J)=\prod_{v} c_\chi(v)^{\operatorname{ord}_v(J)}\in\mathbb C^\times,
\]
where the product is finite because \(\operatorname{ord}_v(J)=0\) for all but finitely many \(v\).

<!-- lean: Formalism.L2.Host.HChar.valTw -->
**Definition 22 (Norm-twisted uniformizer value).** For a real number \(s\) and a finite place \(v\), define
\[
\chi_{\mathrm{tw}}(s,v)=c_\chi(v)\,N(\mathfrak p_v)^{-s}\in\mathbb C,
\]
where \(c_\chi(v)\) is regarded in \(\mathbb C\) and the exponent is the complex power.

<!-- lean: Formalism.L2.Host.HChar.IsUnitary -->
**Definition 23 (Unitary character).** The character \(\chi\) is unitary if
\[
\lVert \chi(x)\rVert=1
\]
for every idele \(x\in\mathbb I_L\), where \(\lVert\cdot\rVert\) is the complex modulus.

<!-- lean: Formalism.L2.Host.HChar.OrderDvd -->
**Definition 24 (Finite order condition).** For \(m\in\mathbb N\), say that \(m\) annihilates \(\chi\) if
\[
\chi^m=1
\]
in \(\mathcal X_L\).

<!-- lean: Formalism.L2.Host.HChar.HasInf -->
**Definition 25 (Prescribed infinite part).** Let \(I\) be a finite index set, let \(\phi_i:L\to\mathbb C\) be ring homomorphisms for \(i\in I\), and let \(n_i\in\mathbb Z\). Say that \(\chi\) has infinite part given by \((\phi_i,n_i)\) if for every \(k\in L^\times\),
\[
\chi_\infty(k)=\prod_{i\in I}\left(\frac{\phi_i(k)}{\lVert \phi_i(k)\rVert}\right)^{n_i},
\]
where \(\chi_\infty(k)\) is regarded in \(\mathbb C\).

<!-- lean: Formalism.L2.Host.HChar.HasInfQ -->
**Definition 26 (Rational infinite exponents).** Let \(I\) be a finite index set, let \(\phi_i:L\to\mathbb C\) be ring homomorphisms, and let \(a_i\in\mathbb Q\). Say that \(\chi\) has infinite part with rational exponents \(a_i\) if there exist integers \(n_i\) such that \(n_i=2a_i\) for all \(i\) and \(\chi\) has infinite part given by \((\phi_i,n_i)\) in the sense of Definition 25.

<!-- lean: Formalism.L2.Host.HChar.IsAlg -->
**Definition 27 (Algebraic infinite part).** Let
\[
n:(\mathrm{Hom}_{\mathrm{Ring}}(L,\mathbb C))\to\mathbb Z
\]
be a function. Say that \(\chi\) is algebraic with exponent \(n\) if for every \(k\in L^\times\),
\[
\chi_\infty(k)=\prod_{\phi:L\to\mathbb C}\phi(k)^{n(\phi)}.
\]

<!-- lean: Formalism.L2.Host.HChar.IsAbsPow -->
**Definition 28 (Absolute-power character).** For a real number \(s\), say that \(\chi\) is an absolute power \(s\) if:

1. \(\chi\) is unramified at every finite place \(v\);
2. for every finite place \(v\),
\[
c_\chi(v)=N(\mathfrak p_v)^{-s}
\]
as elements of \(\mathbb C\);
3. for every \(k\in L^\times\),
\[
\chi_\infty(k)=\prod_{\phi:L\to\mathbb C}\lVert \phi(k)\rVert^s
\]
as elements of \(\mathbb C\).

<!-- lean: Formalism.L2.Host.HChar.IsUnitaryNormOf -->
**Definition 29 (Unitary norm relation).** For \(\chi,\chi'\in\mathcal X_L\) and \(s\in\mathbb R\), say that \(\chi'\) is a unitary norm of \(\chi\) of weight \(s\) if \(\chi\) is unitary and there exists \(\nu\in\mathcal X_L\) such that \(\nu\) is an absolute power \(s\) and
\[
\chi'=\chi\nu.
\]

<!-- lean: Formalism.L2.Host.HChar.ValuesIn -->
**Definition 30 (Values lying in a subfield).** Let \(s\in\mathbb R\), let \(C\) be a field, and let \(e:C\to\mathbb C\) be a ring homomorphism. Say that the twisted uniformizer values of \(\chi\) lie in \(C\) if for every finite place \(v\) at which \(\chi\) is unramified, there exists \(y\in C\) such that
\[
e(y)=\chi_{\mathrm{tw}}(s,v).
\]

<!-- lean: Formalism.L2.Host.HChar.ProductRule -->
**Definition 31 (Product rule).** The character \(\chi\) satisfies the product rule if for every finite set \(S\) of finite places of \(L\) such that \(\chi\) is unramified at every finite place \(v\notin S\), and for every \(k\in L^\times\),
\[
\chi_\infty(k)\left(\prod_{v\in S}\chi_{K,v}(k)\right)
\left(\prod_{v\notin S}c_\chi(v)^{\operatorname{ord}_v(k)}\right)=1.
\]
The last product is finite because \(\operatorname{ord}_v(k)=0\) for all but finitely many \(v\).

<!-- lean: Formalism.L2.Host.HChar.unrAt_iff -->
**Theorem 32 (Unramified iff level zero).** For every finite place \(v\),
\[
\chi \text{ is unramified at } v
\iff
\operatorname{LevelLe}_\chi(v,0).
\]

*Proof.* If \(\chi\) is unramified at \(v\), then any \(x\) satisfying the level-zero condition has \(|x|_v=1\), so \(\chi_v(x)=1\). Conversely, assume \(\operatorname{LevelLe}_\chi(v,0)\). Let \(x\in L_v^\times\) with \(|x|_v=1\). The nonarchimedean inequality gives
\[
|x-1|_v\le \max\{|x|_v,|1|_v\}=\max\{1,1\}=1=\varepsilon_0.
\]
Hence the level-zero condition applies and yields \(\chi_v(x)=1\). Therefore \(\chi\) is unramified at \(v\). \(\square\)

<!-- lean: Formalism.L2.Host.HChar.val_eq -->
**Theorem 33 (Value on any uniformizer).** Let \(v\) be a finite place. If \(\chi\) is unramified at \(v\) and \(x\in L_v^\times\) is a uniformizer at \(v\), then
\[
\chi_v(x)=c_\chi(v).
\]

*Proof.* By Theorem 11, \(\alpha_v(\lambda_v)\) is a uniformizer at \(v\). Since both \(x\) and \(\alpha_v(\lambda_v)\) have valuation \(\varepsilon_1\), their quotient
\[
x\,\alpha_v(\lambda_v)^{-1}
\]
has valuation \(\varepsilon_1/\varepsilon_1=1\), hence is a unit at \(v\). Because \(\chi\) is unramified at \(v\), \(\chi_v\) takes the value \(1\) on this quotient. Therefore
\[
\chi_v(x)=\chi_v\bigl(x\,\alpha_v(\lambda_v)^{-1}\bigr)\chi_v(\alpha_v(\lambda_v))
=\chi_v(\alpha_v(\lambda_v))=c_\chi(v).
\]
\(\square\)

<!-- lean: Formalism.L2.Host.HChar.val_mul -->
**Theorem 34 (Multiplicativity of uniformizer values).** For \(\chi,\chi'\in\mathcal X_L\) and a finite place \(v\),
\[
c_{\chi\chi'}(v)=c_\chi(v)c_{\chi'}(v).
\]

*Proof.* This follows immediately from the pointwise definition of multiplication in \(\mathcal X_L\). \(\square\)

<!-- lean: Formalism.L2.Host.HChar.loc_mul -->
**Theorem 35 (Multiplicativity of finite local components).** For \(\chi,\chi'\in\mathcal X_L\), a finite place \(v\), and \(x\in L_v^\times\),
\[
(\chi\chi')_v(x)=\chi_v(x)\chi'_v(x).
\]

*Proof.* This follows immediately from the pointwise definition of multiplication in \(\mathcal X_L\). \(\square\)

<!-- lean: Formalism.L2.Host.HChar.loc_inv -->
**Theorem 36 (Inversion of finite local components).** For \(\chi\in\mathcal X_L\), a finite place \(v\), and \(x\in L_v^\times\),
\[
(\chi^{-1})_v(x)=\chi_v(x)^{-1}.
\]

*Proof.* This follows immediately from the pointwise definition of inversion in \(\mathcal X_L\). \(\square\)

<!-- lean: Formalism.L2.Host.HChar.loc_one -->
**Theorem 37 (Identity finite local component).** For a finite place \(v\) and \(x\in L_v^\times\),
\[
(1_{\mathcal X_L})_v(x)=1.
\]

*Proof.* This follows immediately from the pointwise definition of the identity in \(\mathcal X_L\). \(\square\)

<!-- lean: Formalism.L2.Host.HChar.locInf_mul -->
**Theorem 38 (Multiplicativity of infinite local components).** For \(\chi,\chi'\in\mathcal X_L\), an infinite place \(w\), and \(z\in L_w^\times\),
\[
(\chi\chi')_w(z)=\chi_w(z)\chi'_w(z).
\]

*Proof.* This follows immediately from the pointwise definition of multiplication in \(\mathcal X_L\). \(\square\)

<!-- lean: Formalism.L2.Host.HChar.locInf_inv -->
**Theorem 39 (Inversion of infinite local components).** For \(\chi\in\mathcal X_L\), an infinite place \(w\), and \(z\in L_w^\times\),
\[
(\chi^{-1})_w(z)=\chi_w(z)^{-1}.
\]

*Proof.* This follows immediately from the pointwise definition of inversion in \(\mathcal X_L\). \(\square\)

<!-- lean: Formalism.L2.Host.HChar.val_inv -->
**Theorem 40 (Inversion of uniformizer values).** For \(\chi\in\mathcal X_L\) and a finite place \(v\),
\[
c_{\chi^{-1}}(v)=c_\chi(v)^{-1}.
\]

*Proof.* This follows immediately from the pointwise definition of inversion in \(\mathcal X_L\). \(\square\)

<!-- lean: Formalism.L2.Host.HChar.inf_mul -->
**Theorem 41 (Multiplicativity of infinite diagonal values).** For \(\chi,\chi'\in\mathcal X_L\) and \(k\in L^\times\),
\[
(\chi\chi')_\infty(k)=\chi_\infty(k)\chi'_\infty(k).
\]

*Proof.* This follows immediately from the pointwise definition of multiplication in \(\mathcal X_L\). \(\square\)

<!-- lean: Formalism.L2.Host.HChar.inf_inv -->
**Theorem 42 (Inversion of infinite diagonal values).** For \(\chi\in\mathcal X_L\) and \(k\in L^\times\),
\[
(\chi^{-1})_\infty(k)=\chi_\infty(k)^{-1}.
\]

*Proof.* This follows immediately from the pointwise definition of inversion in \(\mathcal X_L\). \(\square\)

<!-- lean: Formalism.L2.Host.HChar.bar -->
**Definition 43 (Complex conjugate character).** For \(\chi\in\mathcal X_L\), define
\[
\bar\chi(x)=\overline{\chi(x)}
\]
for \(x\in\mathbb I_L\), where the bar on the right denotes complex conjugation. Since complex conjugation is continuous and fixes \(1\), \(\bar\chi\) is again an element of \(\mathcal X_L\).

<!-- lean: Formalism.L2.Host.AlgHChar -->
**Definition 44 (Algebraic idele-class characters).** Let \(\mathcal X_L^{\mathrm{alg}}\) be the subset of \(\mathcal X_L\) consisting of those characters \(\chi\) for which there exists a function
\[
n:\mathrm{Hom}_{\mathrm{Ring}}(L,\mathbb C)\to\mathbb Z
\]
such that \(\chi\) is algebraic with exponent \(n\) in the sense of Definition 27.

Now let \(F\) be a field and let \(L\) be an \(F\)-algebra. When \(F\) is a number field, write \(\mathcal O_F\) for its ring of integers, and for a finite place \(u\) of \(F\) write \(\mathfrak p_u\) for its underlying prime ideal. A finite place \(v\) of \(L\) lies over \(u\), written \(v\mid u\), if \(\mathfrak p_v\cap\mathcal O_F=\mathfrak p_u\). An infinite place \(w\) of \(L\) lies over an infinite place \(r\) of \(F\), written \(w\mid r\), if restricting \(w\) along the inclusion \(F\to L\) yields \(r\).

<!-- lean: Formalism.L2.Host.finite_aboveF -->
**Theorem 45 (Finiteness of places above a finite place).** Assume \(L\) and \(F\) are number fields and \(L\) is an \(F\)-algebra. For every finite place \(u\) of \(F\), the set
\[
A_u=\{v : v\mid u\}
\]
is finite.

*Proof.* The extended ideal \(\mathfrak p_u\mathcal O_L\) in \(\mathcal O_L\) is nonzero because \(\mathfrak p_u\neq(0)\) and the map \(\mathcal O_F\to\mathcal O_L\) is injective. If \(v\mid u\), then \(\mathfrak p_v\) divides \(\mathfrak p_u\mathcal O_L\). Since \(\mathcal O_L\) is a Dedekind domain, a nonzero ideal has only finitely many prime divisors. Hence only finitely many finite places \(v\) of \(L\) lie over \(u\). \(\square\)

<!-- lean: Formalism.L2.Host.aboveF -->
**Definition 46 (Finite places above a finite place).** Under the hypotheses of Theorem 45, for a finite place \(u\) of \(F\), define \(A_u\) to be the finite set of finite places \(v\) of \(L\) lying over \(u\).

<!-- lean: Formalism.L2.Host.aboveInf -->
**Definition 47 (Infinite places above an infinite place).** Let \(L\) be a number field, let \(F\) be a field, and let \(L\) be an \(F\)-algebra. For an infinite place \(r\) of \(F\), define
\[
B_r=\{w : w\mid r\},
\]
the finite set of infinite places \(w\) of \(L\) whose restriction to \(F\) is \(r\).

<!-- lean: Formalism.L2.Host.upF -->
**Definition 48 (Inclusion of unit groups).** For any fields \(K\) and \(F\) with an \(F\)-algebra structure on \(K\), let
\[
\rho_{K/F} : F^\times\to K^\times
\]
be the group homomorphism on units induced by the inclusion \(F\to K\). In the number-field setting \(K=L\), write \(\rho=\rho_{L/F}\).

<!-- lean: Formalism.L2.Host.HChar.resFin -->
**Definition 49 (Finite restriction to a subfield).** Assume \(L\) and \(F\) are number fields and \(L\) is an \(F\)-algebra. For \(\chi\in\mathcal X_L\) and a finite place \(u\) of \(F\), define \(\chi_u^{\mathrm{res}} : F^\times\to\mathbb C^\times\) by
\[
\chi_u^{\mathrm{res}}(b)=\prod_{v\in A_u}\chi_{K,v}(\rho(b)).
\]
Equivalently,
\[
\chi_u^{\mathrm{res}}=\prod_{v\in A_u}\chi_{K,v}\circ\rho.
\]

<!-- lean: Formalism.L2.Host.HChar.resInf -->
**Definition 50 (Infinite restriction to a subfield).** Let \(L\) be a number field, let \(F\) be a field, and let \(L\) be an \(F\)-algebra. For \(\chi\in\mathcal X_L\) and an infinite place \(r\) of \(F\), define \(\chi_r^{\mathrm{res},\infty} : F^\times\to\mathbb C^\times\) by
\[
\chi_r^{\mathrm{res},\infty}(b)=\prod_{w\in B_r}\chi_w(\beta_w(\rho(b))).
\]
Equivalently,
\[
\chi_r^{\mathrm{res},\infty}=\prod_{w\in B_r}\chi_w\circ\beta_w\circ\rho.
\]

<!-- lean: Formalism.L2.Host.HChar.TrivOn -->
**Definition 51 (Triviality on a subfield at every place).** Assume \(L\) and \(F\) are number fields and \(L\) is an \(F\)-algebra. Say that \(\chi\in\mathcal X_L\) is trivial on \(F\) at every place if
\[
\chi_u^{\mathrm{res}}(b)=1
\]
for every finite place \(u\) of \(F\) and every \(b\in F^\times\), and
\[
\chi_r^{\mathrm{res},\infty}(b)=1
\]
for every infinite place \(r\) of \(F\) and every \(b\in F^\times\).

<!-- lean: Formalism.L2.Host.etaFin -->
**Definition 52 (Finite eta factor).** Assume \(L\) and \(F\) are number fields and \(L\) is an \(F\)-algebra. For a finite place \(u\) of \(F\) and \(b\in F^\times\), define the function \(\eta_u:F^\times\to\mathbb C^\times\) by
\[
\eta_u(b)=
\begin{cases}
(-1)^{\operatorname{ord}_u(b)}, & \text{if } |A_u|=1,\\
1, & \text{if } |A_u|\neq1.
\end{cases}
\]
Here \(\operatorname{ord}_u(b)\) is the order of \(b\) at the finite place \(u\) of \(F\), defined by the formula of Definition 7 with \(F\) in place of \(L\).

<!-- lean: Formalism.L2.Host.etaInf -->
**Definition 53 (Infinite eta factor).** Let \(F\) be a field. For an infinite place \(r\) of \(F\) with representative complex embedding \(\sigma_r:F\to\mathbb C\), define the function \(\eta_r:F^\times\to\mathbb C^\times\) by
\[
\eta_r(b)=
\begin{cases}
-1, & \text{if } \Re(\sigma_r(b))<0,\\
1, & \text{if } \Re(\sigma_r(b))\ge0,
\end{cases}
\]
where \(b\) is regarded in \(F\). (This depends only on \(r\), since complex conjugation preserves the real part.)

<!-- lean: Formalism.L2.Host.HChar.ResEta -->
**Definition 54 (Eta comparison).** Assume \(L\) and \(F\) are number fields and \(L\) is an \(F\)-algebra. Say that \(\chi\in\mathcal X_L\) satisfies the eta comparison relative to \(F\) if
\[
\chi_u^{\mathrm{res}}(b)=\eta_u(b)
\]
for every finite place \(u\) of \(F\) and every \(b\in F^\times\), and
\[
\chi_r^{\mathrm{res},\infty}(b)=\eta_r(b)
\]
for every infinite place \(r\) of \(F\) and every \(b\in F^\times\).
