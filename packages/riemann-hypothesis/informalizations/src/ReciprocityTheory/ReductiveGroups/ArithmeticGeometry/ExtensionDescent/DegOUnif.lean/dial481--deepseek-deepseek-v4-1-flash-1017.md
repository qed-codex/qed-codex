---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/DegOUnif.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This material introduces two definitions and no theorems. The first defines when an endomorphism of a split torus realizes a prescribed map on the torus’s canonical character units. The second defines \(O\)-linearity of a uniformization pre-datum: three actions—on a group scheme, on a degeneration datum, and on a polarized abelian variety—must be compatible after fraction-field base change, after each thick quotient base change, and on the kernel torus with the star-twisted character action.

Throughout, \(f\circ g\) means first apply \(g\), then apply \(f\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.TorusEndOf -->
**Definition 1 (Torus endomorphism realizing a character map).** Let \(S\) be a scheme and \(M\) an additive abelian group. For a commutative ring \(R\), write \(R[M]\) for the group ring of the additive group \(M\). The split torus over \(S\) with character group \(M\) is
\[
T_S(M)=\operatorname{Spec}\mathbb Z[M]\times_{\operatorname{Spec}\mathbb Z}S.
\]
For each \(\chi\in M\), let \(u_\chi\) be the canonical global unit on \(T_S(M)\) corresponding to the basis element \(e_\chi\) of the group ring, transported through the identification of global sections of the affine split torus and pulled back along the base change to \(S\).

Given a function \(h:M\to M\) and an \(S\)-morphism \(\theta:T_S(M)\to T_S(M)\), say that \(\theta\) realizes \(h\) on character units if for every \(\chi\in M\),
\[
\theta^*u_\chi = u_{h(\chi)}
\]
as global units on \(T_S(M)\). This property is the definition of torus endomorphism realizing a character map.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.UnifPre.OLinear -->
**Definition 2 (\(O\)-linear uniformization data).** Let \(R\) be a commutative domain, \(I\subset R\) an ideal, and \(O\) a ring with involution \(\star\). Let \(D\) be a degeneration datum over \((R,I)\). Its underlying pre-degeneration datum contains a polarized abelian variety \(\mathcal P\) over \(\operatorname{Spec}R\), with underlying abelian scheme \(\mathcal P_{\mathrm{ab}}\), and a finite free abelian group \(X\), the character group. Suppose \(X\) is a left \(O\)-module.

Let \(A\) be a polarized abelian variety over \(\operatorname{Spec}\operatorname{Frac}R\), with underlying abelian scheme \(A_{\mathrm{ab}}\). Let \(G\) be a commutative group scheme over \(\operatorname{Spec}R\). Let \(U\) be a uniformization pre-datum for \(I,D,A,G\). In particular, \(G\) is smooth and separated over \(\operatorname{Spec}R\), and \(U\) supplies:

- an isomorphism
  \[
  \gamma:j_R^*G\to A_{\mathrm{ab}}
  \]
  of group schemes over \(\operatorname{Spec}\operatorname{Frac}R\), where \(j_R:\operatorname{Spec}\operatorname{Frac}R\to\operatorname{Spec}R\) is induced by the localization map;

- for every integer \(e\ge 0\), with
  \[
  s_e:\operatorname{Spec}\bigl(R/I^{e+1}\bigr)\to\operatorname{Spec}R
  \]
  the quotient morphism, put \(G_e=s_e^*G\) and \(\mathcal P_e=s_e^*\mathcal P_{\mathrm{ab}}\). The datum supplies a flat, surjective, affine group homomorphism
  \[
  q_e:G_e\to \mathcal P_e
  \]
  and a group homomorphism
  \[
  i_e:\mathcal T_e\to G_e,
  \]
  where
  \[
  \mathcal T_e=T_{\operatorname{Spec}(R/I^{e+1})}(X)
  \]
  is the split torus over \(\operatorname{Spec}(R/I^{e+1})\) with character group \(X\). Moreover, \(\mathcal T_e\) is the kernel of \(q_e\) over the unit section.

Let \(\iota_D\) be an \(O\)-action on the degeneration datum \(D\) compatible with the given module structure on \(X\), and let \(\iota_D^{\mathcal P}(a)\) denote the induced endomorphism of \(\mathcal P_{\mathrm{ab}}\). Let \(\iota_A\) be an \(O\)-action on the polarized abelian variety \(A\), with induced endomorphisms \(\iota_A(a)\) of \(A_{\mathrm{ab}}\). Let \(\iota_G\) be a ring action of \(O\) on \(G\) by group endomorphisms, with \(\iota_G(a)\) the endomorphism of \(G\) attached to \(a\in O\).

The triple \((\iota_D,\iota_A,\iota_G)\) is \(O\)-linear for \(U\) if the following three conditions hold.

1. **Fraction-field compatibility.** For every \(a\in O\),
   \[
   \gamma\circ j_R^*\iota_G(a)=\iota_A(a)\circ\gamma
   \]
   as morphisms \(j_R^*G\to A_{\mathrm{ab}}\).

2. **Coordinate quotient compatibility.** For every \(e\ge 0\) and every \(a\in O\),
   \[
   q_e\circ s_e^*\iota_G(a)
   =
   s_e^*\iota_D^{\mathcal P}(a)\circ q_e
   \]
   as morphisms \(G_e\to\mathcal P_e\).

3. **Kernel torus compatibility.** For every \(e\ge 0\) and every \(a\in O\), there exists an endomorphism \(\tau_{e,a}\) of \(\mathcal T_e\) such that \(\tau_{e,a}\) realizes the character map
   \[
   \chi\mapsto \star(a)\cdot\chi
   \]
   on character units in the sense of Definition 1, and
   \[
   s_e^*\iota_G(a)\circ i_e
   =
   i_e\circ\tau_{e,a}
   \]
   as morphisms \(\mathcal T_e\to G_e\).

The endomorphism \(\tau_{e,a}\) is allowed to depend on \(e\) and \(a\). The structure defines the property that given actions satisfy these compatibilities; it does not assert that such actions or such torus endomorphisms exist.
