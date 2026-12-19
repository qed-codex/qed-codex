---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/IsNsmul.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This is a definitional module: it contains no theorem statements. Its central idea is to build a point-level calculus for theta points on a polarized abelian scheme equipped with a cubical line bundle, and then to define degree \(k\) points over an open subscheme together with their addition, equivalence, and pullback relations. All notions below are definitions.

Fix a commutative domain \(R\) and put \(S=\operatorname{Spec}R\). Let \(D\) be a pre-degeneration datum over \(R\). It contains a polarized abelian scheme datum \(P\) over \(S\), whose abelian scheme we denote by \(A\), with line-bundle cocycle \(\mathcal L\) on \(A\). It also contains a finitely generated free abelian group \(X\) (the character group), an additive map
\[
c:X\longrightarrow \operatorname{Hom}_S(\mathbf{1},A),
\]
where \(\mathbf{1}\) is the terminal object over \(S\), and for each \(\chi\in X\) a generator \(\psi^D_\chi\) of \(\mathcal L\) pulled back to \(S_K=\operatorname{Spec}\operatorname{Frac}R\) with coefficient \(-1\) along the composite \(S_K\to \mathbf{1}\to A\) given by \(c(\chi)\). The datum also includes a cubical structure on \(A\) with respect to \(\mathcal L\), whose theta generator is denoted \(t\), and a rigidification generator of \(\mathcal L\) along the identity section \(e_A:\mathbf{1}\to A\).

We use the following conventions. For an \(S\)-scheme \(T\), we denote both the \(S\)-scheme and its underlying scheme by \(T\), specifying "underlying scheme morphism" when forgetting the \(S\)-structure. A line-bundle cocycle on a scheme consists of an open cover and transition units; a generator of such a cocycle is a family of local units, and it is *compatible* when its local units satisfy the transition equations on overlaps. For a finite set of morphisms \(\phi_\alpha:Z\to Y\) and integers \(n_\alpha\), the linear-combination cocycle \(\mathcal L(\phi,n)\) on \(Z\) has transition units given by the products of the pulled-back transition units \(\phi_\alpha^* g\) raised to the powers \(n_\alpha\). Generators support tensor product (written \(s\cdot s'\)), inversion (written \(s^{-1}\)), pullback along a morphism \(u\) (written \(u^* s\)), and the canonical unit generator \(1\) of the empty linear combination. Two generators of linear combinations of \(\mathcal L\) on the same scheme are *correlated* if their restrictions to every coherent common chart refinement agree. The group law on \(A\) is written \(a+_A b\) for \(T\)-points \(a,b:T\to A\) (the composite of \((a,b):T\to A\times_S A\) with the group multiplication \(A\times_S A\to A\)). The fixed four-term coefficient vector is \(\varepsilon_4=(-1,1,1,-1)\).

Let \(T\) be an \(S\)-scheme.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.DegPre.cT -->
**Definition 1 (Point over a test scheme from a character).** For \(\chi\in X\), let \(c_T(\chi):T\to A\) be the composite of the structure morphism \(T\to\mathbf{1}\) followed by the point \(c(\chi):\mathbf{1}\to A\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.DegPre.zeroT -->
**Definition 2 (Zero point over a test scheme).** Let \(0_T:T\to A\) be the composite of the structure morphism \(T\to\mathbf{1}\) followed by the identity section \(e_A:\mathbf{1}\to A\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.DegPre.gtφT -->
**Definition 3 (The four-map family).** For an \(S\)-morphism \(b:T\to A\) and \(\chi\in X\), let \(\Gamma_T(b,\chi)\) be the ordered quadruple of underlying scheme morphisms \(T\to A\) given by
\[
c_T(\chi)+_A b,\qquad c_T(\chi),\qquad b,\qquad 0_T.
\]
These are the four morphisms used with the coefficient vector \(\varepsilon_4=(-1,1,1,-1)\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.DegPre.cubAtT -->
**Definition 4 (Cubical term over a test scheme).** For \(S\)-morphisms \(x,x',y:T\to A\), let \(\operatorname{Cub}_T(x,x',y)\) be the generator obtained by pulling back the cubical theta generator \(t\) of \(D\) along the underlying scheme morphism of \((x,x',y):T\to A^3\), where the theta cocycle on \(A^3\) is the linear combination of \(\mathcal L\) along the partial-sum morphisms \((a_1,a_2,a_3)\mapsto \sum_{i\in I} a_i\) for subsets \(I\subseteq\{1,2,3\}\) with coefficients \((-1)^{3-|I|}\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GtPt -->
**Definition 5 (Theta point over a test scheme).** A *theta point* over \(T\) consists of an \(S\)-morphism \(b:T\to A\) and, for every \(\chi\in X\), a compatible generator \(s_\chi\) of the linear-combination cocycle \(\mathcal L(\Gamma_T(b,\chi),\varepsilon_4)\) on \(T\), subject to two compatibility conditions: \(s_0\) is correlated with the unit generator \(1\), and for all \(\chi,\chi'\in X\), the product \(s_{\chi+\chi'}\cdot \operatorname{Cub}_T(c_T(\chi),c_T(\chi'),b)\) is correlated with the product \(s_\chi\cdot s_{\chi'}\). We write a theta point as \(g=(b,(s_\chi)_{\chi\in X})\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsZero -->
**Definition 6 (Zero theta point).** A theta point \(g=(b,(s_\chi))\) over \(T\) is *zero* if \(b=0_T\) and, for every \(\chi\in X\), the generator \(s_\chi\) is correlated with the unit generator \(1\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsAdd -->
**Definition 7 (Addition of theta points).** For theta points \(g=(b,(s_\chi))\), \(g'=(b',(s'_\chi))\), and \(g''=(b'',(s''_\chi))\) over \(T\), the relation that \(g''\) is the *sum* of \(g\) and \(g'\) means that \(b''=b+_A b'\) and, for every \(\chi\in X\), the product \(s''_\chi\cdot \operatorname{Cub}_T(c_T(\chi),b,b')\) is correlated with the product \(s_\chi\cdot s'_\chi\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsNsmul -->
**Definition 8 (Natural multiple of a theta point).** For a natural number \(k\) and theta points \(g,g^\star\) over \(T\), the relation that \(g^\star\) is a *\(k\)-fold multiple* of \(g\) means that there exist theta points \(g_0,\ldots,g_k\) over \(T\) such that \(g_0\) is zero (Definition 6), for each \(i=0,\ldots,k-1\) the point \(g_{i+1}\) is the sum of \(g_i\) and \(g\) (Definition 7), and \(g_k=g^\star\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsPull -->
**Definition 9 (Pullback of theta points along an underlying morphism).** Let \(u:T'\to T\) be a morphism of underlying schemes. For a theta point \(g=(b,(s_\chi))\) over \(T\) and a theta point \(g'=(b',(s'_\chi))\) over \(T'\), \(g'\) is a *pullback* of \(g\) along \(u\) if the underlying scheme morphism of \(b'\) equals \(b\circ u\) (apply \(u\) first, then \(b\)) and, for every \(\chi\in X\), the generator \(s'_\chi\) is correlated with \(u^* s_\chi\).

Before the next definition, recall that for a field \(F\) equipped with a \(\operatorname{Frac}R\)-algebra structure, let \(S_F=\operatorname{Spec}F\) be the \(S\)-scheme with structure morphism \(S_F\to S_K\to S\), where \(S_K=\operatorname{Spec}\operatorname{Frac}R\). A *field-valued theta point* over \(F\) is the analogous datum over \(S_F\): a morphism \(b_F:S_F\to A\) over \(S\) and, for each \(\chi\in X\), a compatible generator \(s^F_\chi\) of \(\mathcal L\) pulled back with coefficients \(\varepsilon_4\) along the field analogues of \(\Gamma_T\), satisfying the same zero and multiplication compatibility conditions.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsPullF -->
**Definition 10 (Field-valued pullback of a theta point).** Let \(F\) be a field with a \(\operatorname{Frac}R\)-algebra structure, and let \(x:\operatorname{Spec}F\to T\) be a morphism of underlying schemes. For a theta point \(g=(b,(s_\chi))\) over \(T\) and a field-valued theta point \(g_F=(b_F,(s^F_\chi))\) over \(F\), \(g_F\) is a *pullback* of \(g\) along \(x\) if the underlying scheme morphism of \(b_F\) equals \(b\circ x\) and, for every \(\chi\in X\), the generator \(s^F_\chi\) is correlated with \(x^* s_\chi\).

Now let \(W\subseteq S\) be an open subscheme.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.TW -->
**Definition 11 (Open subscheme as a scheme over the base).** Let \(W_S\) be the \(S\)-scheme whose underlying scheme is \(W\) and whose structure morphism is the open immersion \(W\hookrightarrow S\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.overW -->
**Definition 12 (Scheme over an open subscheme viewed over the base).** For a \(W\)-scheme \(Y\), let \(\overline Y\) be the \(S\)-scheme with the same underlying scheme as \(Y\) and with structure morphism given by the composite \(Y\to W\hookrightarrow S\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.PsiOn -->
**Definition 13 (Theta datum on an open subscheme).** A *theta datum* \(\Psi_W\) on \(W\) consists, for every \(\chi\in X\), of a compatible generator \(\psi^W_\chi\) of \(\mathcal L\) pulled back to \(W\) with coefficient \(-1\) along the composite \(W\hookrightarrow S\xrightarrow{c(\chi)} A\), such that for every \(\chi\in X\) the pullback of \(\psi^W_\chi\) along the restriction \(\iota_K|_W:\iota_K^{-1}(W)\to W\) is correlated with the pullback of \(\psi^D_\chi\) along the open immersion \(\iota_K^{-1}(W)\hookrightarrow S_K\), where \(\iota_K:S_K\to S\) is the canonical morphism.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.DegPre.rigW -->
**Definition 14 (Rigidification generator on an open subscheme).** Let \(\operatorname{rig}_W\) be the pullback of the rigidification generator of \(D\) along the open immersion \(W\hookrightarrow S\) (equivalently, along the structure morphism \(W_S\to\mathbf{1}\)).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.PsiOn.tau -->
**Definition 15 (Theta multiplier on an open subscheme).** For a theta datum \(\Psi_W\) on \(W\) and elements \(a,b\in X\), let \(\tau_{\Psi_W}(a,b)\) be the generator on \(W\) defined by the ordered product
\[
\tau_{\Psi_W}(a,b)=\psi^W_{a+b}\cdot (\psi^W_a)^{-1}\cdot (\psi^W_b)^{-1}\cdot \operatorname{rig}_W^{-1}.
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsIotaW -->
**Definition 16 (Iota point with respect to a theta datum).** Let \(Y\) be a \(W\)-scheme, let \(y\in X\), and let \(g=(b,(s_\chi))\) be a theta point over \(\overline Y\). The point \(g\) is an *Iota point* with index \(y\) if \(b=c_{\overline Y}(y)\) and, for every \(\chi\in X\), the generator \(s_\chi\) is correlated with the pullback of \(\tau_{\Psi_W}(y,\chi)\) along the structure morphism \(Y\to W\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.QkPtW -->
**Definition 17 (Degree \(k\) point over an open subscheme).** For a natural number \(k\) and a \(W\)-scheme \(Y\), a *degree \(k\) point* over \(Y\) consists of an element \(y\in X\), a theta point \(g\) over \(\overline Y\), and the existence of a theta point \(g^\star\) over \(\overline Y\) that is simultaneously a \(k\)-fold multiple of \(g\) (Definition 8) and an Iota point with index \(y\) (Definition 16).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.QkPtW.Equiv -->
**Definition 18 (Equivalence relation on degree \(k\) points).** For degree \(k\) points \(q=(y,g)\) and \(q'=(y',g')\) over \(Y\), the relation \(q\sim q'\) holds if there exists \(z\in X\) such that \(y'=y+kz\) (where \(kz\) denotes the \(k\)-fold sum of \(z\) in \(X\)) and there exists a theta point \(g^\star\) over \(\overline Y\) that is an Iota point with index \(z\) (Definition 16) and satisfies that \(g'\) is the sum of \(g\) and \(g^\star\) (Definition 7).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.QkPtW.IsAdd -->
**Definition 19 (Addition of degree \(k\) points).** For degree \(k\) points \(q=(y,g)\), \(q'=(y',g')\), and \(q''=(y'',g'')\) over \(Y\), the relation that \(q''\) is the *sum* of \(q\) and \(q'\) means that \(y''=y+y'\) and \(g''\) is the sum of \(g\) and \(g'\) (Definition 7).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.QkPtW.IsPull -->
**Definition 20 (Pullback of degree \(k\) points).** Let \(u:Y'\to Y\) be a \(W\)-morphism. For a degree \(k\) point \(q=(y,g)\) over \(Y\) and a degree \(k\) point \(q'=(y',g')\) over \(Y'\), \(q'\) is a *pullback* of \(q\) along \(u\) if \(y'=y\) and \(g'\) is a pullback of \(g\) along the underlying scheme morphism of \(u\) (Definition 9).

For the next definition, recall that a *field-valued degree \(k\) point* over a field \(F\) with a \(\operatorname{Frac}R\)-algebra structure consists of an element \(y_F\in X\) and a field-valued theta point \(g_F\) over \(F\), together with the condition that a \(k\)-fold multiple of \(g_F\) is an Iota point with index \(y_F\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.QkPtW.IsPullF -->
**Definition 21 (Field-valued pullback of degree \(k\) points).** Let \(F\) be a field with a \(\operatorname{Frac}R\)-algebra structure, and let \(x:\operatorname{Spec}F\to Y\) be a morphism of underlying schemes. For a degree \(k\) point \(q=(y,g)\) over \(Y\) and a field-valued degree \(k\) point \(q_F=(y_F,g_F)\) over \(F\), \(q_F\) is a *pullback* of \(q\) along \(x\) if \(y_F=y\) and \(g_F\) is a pullback of \(g\) along \(x\) (Definition 10).
