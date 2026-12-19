---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/QkToAkU.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module defines the uniformized quotient-to-abelian condition, a predicate that links a \(k\)-torsion point on the polarized abelian variety \(A\) to a \(k\)-th quotient point of the underlying degeneration datum over a field extension \(F\) of the fraction field \(K = \operatorname{Frac} R\). The condition requires that, for every generating line-bundle isomorphism identifying the pullback of the polarizing bundle on \(A\) with the pullback of the line bundle on the uniformizing group scheme \(G\), the quotient-to-abelian compatibility holds with respect to the induced expansion relation between sections on \(A_F\) and families of sections on the abelian part of the degeneration datum.

We fix the following setup and notation. Let \(R\) be an integral domain with fraction field \(K = \operatorname{Frac} R\), and let \(I \subseteq R\) be an ideal. Let \(D\) be a degeneration datum for \(I\) over \(R\), with underlying pre-degeneration datum \(D_{\mathrm{pre}}\), character group \(X\), abelian scheme \(B \to \operatorname{Spec} R\) (with identity section \(\eta_B : \operatorname{Spec} R \to B\) and structure morphism \(\pi_B : B \to \operatorname{Spec} R\)) equipped with a polarizing line bundle \(L_B\), and section homomorphism \(\alpha \mapsto c_\alpha : \operatorname{Spec} R \to B\) for \(\alpha \in X\). For each \(k \in \mathbb{N}\) and \(\alpha \in X\), let \(t_{c_\alpha} : B \to B\) denote translation by \(c_\alpha\), and define the line bundle on \(B\)
\[
\mathcal F^B_{k,\alpha}
= L_B^{\otimes(k-1)} \otimes t_{c_\alpha}^* L_B \otimes (c_\alpha \circ \pi_B)^* L_B^{\otimes(-1)} \otimes (\eta_B \circ \pi_B)^* L_B.
\]
Let \(A\) be a polarized abelian variety over \(\operatorname{Spec} K\) with polarizing line bundle \(L_A\), and let \(G\) be a commutative group scheme over \(\operatorname{Spec} R\) with generic fiber \(G_K = G \times_{\operatorname{Spec} R} \operatorname{Spec} K\) and projection \(\operatorname{pr}_G : G_K \to G\). Let \(U\) be uniformizing data for \((I, D, A, G)\), supplying a line bundle \(L_G\) on \(G\), a uniformization morphism \(\gamma : G_K \to A\) over \(\operatorname{Spec} K\), and for every thickening order \(e \in \mathbb{N}\) (setting \(G_e = G \times_{\operatorname{Spec} R} \operatorname{Spec}(R/I^{e+1})\) with projection \(\operatorname{pr}_{G,e} : G_e \to G\)) a projection \(p_{G,e} : G_e \to B\), a generating isomorphism \(w_e : \operatorname{pr}_{G,e}^* L_G \xrightarrow{\sim} p_{G,e}^* L_B\), and for each \(\alpha \in X\) a generating section \(t_{e,\alpha}\) of \((p_{G,e} + c_\alpha)^* L_B^{\otimes(-1)} \otimes c_\alpha^* L_B \otimes p_{G,e}^* L_B \otimes \eta_B^* L_B^{\otimes(-1)}\) on \(G_e\). Let \(F\) be a field equipped with a \(K\)-algebra structure, let \(k \in \mathbb{N}\), and set \(B_F = \operatorname{Spec} F \times_{\operatorname{Spec} R} B\) with projection \(\operatorname{pr}_B : B_F \to B\), \(0_F : \operatorname{Spec} F \to B\) and \(c_{F,\alpha} : \operatorname{Spec} F \to B\) for the base changes of \(\eta_B\) and \(c_\alpha\), \(\mathcal F_{k,\alpha} = \operatorname{pr}_B^* \mathcal F^B_{k,\alpha}\) on \(B_F\), and \(g_{F,K} : \operatorname{Spec} F \times_{\operatorname{Spec} K} G_K \to G\) for the composite of the second projection \(\operatorname{Spec} F \times_{\operatorname{Spec} K} G_K \to G_K\) with \(\operatorname{pr}_G : G_K \to G\). Two generating sections of tensor combinations of pullbacks of \(L_B\) are called *compatible* if they agree upon restriction to every coherent chart overlap (meaning that whenever two pullback morphisms into \(B\) coincide, they are assigned the same trivializing chart of \(L_B\)).

Given a line-bundle isomorphism \(w : \gamma^* L_A \xrightarrow{\sim} \operatorname{pr}_G^* L_G\) on \(G_K\), a section \(t\) of the \(k\)-th power bundle \(L_A^{\otimes k}\) pulled back to \(\operatorname{Spec} F \times_{\operatorname{Spec} K} A\), and a \(k\)-family of sections \(s = (s_\alpha)_{\alpha \in X}\) on \(B_F\) with \(s_\alpha \in \Gamma(B_F, \mathcal F_{k,\alpha})\), we say that \(t\) *expands to* \(s\) *relative to* \(w\) if there exists a section \(\sigma'\) of \(g_{F,K}^* L_G^{\otimes k}\) on \(\operatorname{Spec} F \times_{\operatorname{Spec} K} G_K\) such that:

1. on \(\operatorname{Spec} F \times_{\operatorname{Spec} K} G_K\), the pullback of \(\sigma'\) equals the \(k\)-th power of the pullback of \(w\) multiplied by the pullback of \(t\) along \(\operatorname{id}_{\operatorname{Spec} F} \times \gamma\); and
2. there exist \(n \in \mathbb{N}\), scalars \(c_1, \dots, c_n \in F\), sections \(\sigma_1, \dots, \sigma_n\) of \(L_G^{\otimes k}\) on \(G\), and \(X\)-indexed families \(f_1, \dots, f_n\) with \(f_{i,\alpha} \in \Gamma(B, \mathcal F^B_{k,\alpha})\) such that:
   - each \(\sigma_i\) *expands to* \(f_i\) *at every thickening order* \(e \in \mathbb{N}\) *under* \(U\), meaning that for every \(e \in \mathbb{N}\) there exists a finite subset \(S \subseteq X\) such that the pullback \(p_{G,e}^*(f_{i,\alpha})\) vanishes identically for all \(\alpha \notin S\) and, on every coherent chart overlap on \(G_e\) (where equal morphisms into \(B\) receive the same trivializing chart of \(L_B\) and the \(L_G\)-charts match),
     \[
     w_e^k \cdot \operatorname{pr}_{G,e}^*(\sigma_i) = \sum_{\alpha \in S} p_{G,e}^*(f_{i,\alpha}) \cdot t_{e,\alpha};
     \]
   - \(\sigma' = \sum_{i=1}^n c_i \, g_{F,K}^*(\sigma_i)\) on \(\operatorname{Spec} F \times_{\operatorname{Spec} K} G_K\) (on all coherent chart overlaps); and
   - \(s_\alpha = \sum_{i=1}^n c_i \, \operatorname{pr}_B^*(f_{i,\alpha})\) on \(B_F\) (on all coherent chart overlaps) for every \(\alpha \in X\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.QkToAkU -->
**Definition 1 (Uniformized quotient-to-abelian condition).** Let \(p\) be a \(k\)-th quotient point for the pre-degeneration datum \(D_{\mathrm{pre}}\) over \(F\), with character component \(y \in X\), underlying point \(b : \operatorname{Spec} F \to B\), and family of generating sections \((s^p_\alpha)_{\alpha \in X}\), where each \(s^p_\alpha\) is a generating section of \((c_{F,\alpha} + b)^* L_B^{\otimes(-1)} \otimes c_{F,\alpha}^* L_B \otimes b^* L_B \otimes 0_F^* L_B^{\otimes(-1)}\) on \(\operatorname{Spec} F\). Write \(\operatorname{tr}_b : B_F \to B_F\) for the translation morphism \((x, z) \mapsto (x, z + b(x))\). Let \(x : \operatorname{Spec} F \to A\) be an \(F\)-point of \(A\).

The *uniformized quotient-to-abelian condition* holds for \((U, F, k, p, x)\) if, for every generating line-bundle isomorphism
\[
w : \gamma^* L_A \xrightarrow{\sim} \operatorname{pr}_G^* L_G
\]
on \(G_K\), the quotient-to-abelian condition holds for \((D_{\mathrm{pre}}, F, A, k, p, x)\) with respect to the expansion relation relative to \(w\). Explicitly:

1. \(x^k = 1\) in the group of \(F\)-points of \(A\); and
2. for every element \(\theta\) of the theta group of \(L_A^{\otimes k}\) over \(\operatorname{Spec} F\) whose underlying point is \(x\), there exists a generating section \(w_p\) of the line bundle \(0_F^* L_B^{\otimes k} \otimes b^* L_B^{\otimes(-k)}\) on \(\operatorname{Spec} F\) such that whenever sections \(t, t'\) of \(L_A^{\otimes k}\) on \(\operatorname{Spec} F \times_{\operatorname{Spec} K} A\) expand relative to \(w\) to \(k\)-families \(s, s'\) on \(B_F\) and \(t'\) is the image of \(t\) under the theta-group action of \(\theta\), the families \(s\) and \(s'\) satisfy the translation-compatibility relation for \((p, w_p)\): for every \(\alpha \in X\) and every generating section \(u\) of the difference bundle \(\mathcal F_{k,\alpha+y} \otimes \operatorname{tr}_b^* \mathcal F_{k,\alpha}^{\otimes(-1)}\) on \(B_F\) whose pullback along the identity section \(\operatorname{Spec} F \to B_F\) is compatible with \(s^p_\alpha \cdot w_p\) (meaning equality of generating sections on all coherent chart overlaps), the component \(s'_{\alpha + y}\) equals \(\operatorname{tr}_b^*(s_\alpha) \cdot u\) on all coherent chart overlaps.
