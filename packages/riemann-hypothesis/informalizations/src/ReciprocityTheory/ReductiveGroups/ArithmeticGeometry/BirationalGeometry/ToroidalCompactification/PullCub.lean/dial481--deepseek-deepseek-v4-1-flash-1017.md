---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/PullCub.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module studies pullback compatibility for cubical structures on commutative group schemes. The main results are the composition theorem and the cancellation theorem for pull-cubical structures: if a cubical structure is pulled back successively along two cube maps, then the composite pullback is again pull-cubical, and conversely one can cancel a known pullback factor. The central device is the reduction of pullback compatibility to two conditions on section families: a relative generation condition and a relative map condition. These conditions are stable under the sheaf-theoretic gluing needed for composition and cancellation.

Throughout, \(X,X',X'',Y,Z\) are schemes, \(\Gamma(X,U)^\times\) denotes the group of units in the structure sheaf on an open subset \(U\subset X\), and \(\mathcal O_{Y,y}^\times\) denotes the unit group of the stalk at \(y\in Y\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm -->
**Definition 1 (Germ map induced by a morphism).** Let \(f:Y\to X\), \(y\in Y\), and let \(U\subset X\) be open. For \(a\in\Gamma(X,U)^\times\), define \(\gamma_f^y(U)(a)\in\mathcal O_{Y,y}^\times\) to be the germ at \(y\) of the pulled-back section \(f^\sharp a\) on \(f^{-1}U\) when \(f(y)\in U\); if \(f(y)\notin U\), define it to be \(1\). This gives a group homomorphism
\[
\gamma_f^y(U):\Gamma(X,U)^\times\longrightarrow \mathcal O_{Y,y}^\times .
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_val -->
**Theorem 2 (Value on a section).** Let \(f:Y\to X\), \(y\in Y\), \(U\subset X\) open, and assume \(f(y)\in U\). For every \(a\in\Gamma(X,U)^\times\),
\[
\gamma_f^y(U)(a)=\operatorname{germ}_{Y,y}(f^\sharp a).
\]
This is immediate from the definition.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_res -->
**Theorem 3 (Compatibility with restriction).** Let \(f:Y\to X\), \(y\in Y\), and let \(V\subset U\) be open subsets of \(X\) with \(f(y)\in V\). For \(a\in\Gamma(X,U)^\times\),
\[
\gamma_f^y(V)\bigl(\rho_{V\subset U}a\bigr)=\gamma_f^y(U)(a),
\]
where \(\rho_{V\subset U}\) is restriction of units. Both sides are the germ at \(y\) of the same pulled-back section; the proof uses naturality of pullback of sheaves and compatibility of germs with restriction.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_pull -->
**Theorem 4 (Compatibility with composition).** Let \(f:Z\to Y\), \(g:Y\to X\), \(z\in Z\), and let \(U\subset X\) be open with \(g(f(z))\in U\). For \(a\in\Gamma(X,U)^\times\),
\[
\gamma_f^z(g^{-1}U)\bigl(\operatorname{pu}_g(U)a\bigr)
=
\gamma_{g\circ f}^z(U)(a),
\]
where \(\operatorname{pu}_g(U)\) is pullback of units along \(g\). This follows from the identity \((g\circ f)^\sharp = f^\sharp\circ g^\sharp\) on sections and from the definition of germs.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.unit_ext -->
**Theorem 5 (Separation of units by germs).** Let \(V\subset X\) be open and \(a,b\in\Gamma(X,V)^\times\). If for every \(x\in V\),
\[
\gamma_{\mathrm{id}_X}^x(V)(a)=\gamma_{\mathrm{id}_X}^x(V)(b),
\]
then \(a=b\). The proof applies section extensionality for the structure sheaf: equality of all germs in \(V\) forces equality of sections.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.glue_unit -->
**Theorem 6 (Gluing compatible units).** Let \(V\subset X\) be open and let \(\{W_i\}_{i\in J}\) be opens with \(W_i\subset V\) for all \(i\) and \(V\subset\bigcup_i W_i\). Suppose \(u_i\in\Gamma(X,W_i)^\times\) satisfy
\[
\gamma_{\mathrm{id}_X}^x(W_i)(u_i)=\gamma_{\mathrm{id}_X}^x(W_j)(u_j)
\]
for all \(i,j\) and all \(x\in W_i\cap W_j\). Then there exists \(s\in\Gamma(X,V)^\times\) such that \(s|_{W_i}=u_i\) for every \(i\). The proof glues the sections \(u_i\) by the sheaf property, glues the inverse sections using the homomorphism property of germs, and checks that the two glued sections multiply to \(1\).

Recall that a chart datum on \(X\) consists of an index set \(I\), opens \(U_i\subset X\), and units \(c_{ij}\in\Gamma(X,U_i\cap U_j)^\times\). It is a local-covering chart datum if \(X=\bigcup_i U_i\), \(c_{ii}=1\), and \(c_{ij}c_{jk}=c_{ik}\) on \(U_i\cap U_j\cap U_k\). We write \(L=(I,U_i,c_{ij})\) for such data.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.exists_chart -->
**Theorem 7 (Every point lies in a chart).** If \(L=(I,U_i,c_{ij})\) is a local-covering chart datum on \(X\), then for every \(x\in X\) there exists \(i\in I\) with \(x\in U_i\). This is exactly the covering condition.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_cocycle -->
**Theorem 8 (Cocycle identity in stalks).** Let \(L=(I,U_i,c_{ij})\) be a local-covering chart datum on \(X\), let \(f:Y\to X\), \(y\in Y\), and \(i,j,k\in I\). Assume \(f(y)\in U_i\cap U_j\cap U_k\). Then
\[
\gamma_f^y(U_i\cap U_j)(c_{ij})\,
\gamma_f^y(U_j\cap U_k)(c_{jk})
=
\gamma_f^y(U_i\cap U_k)(c_{ik}).
\]
The proof restricts all three transition units to \(U_i\cap U_j\cap U_k\), where the cocycle identity holds, and uses Theorem 3 to compare germs.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_self -->
**Theorem 9 (Self-transition is trivial).** With the same notation, if \(f(y)\in U_i\), then
\[
\gamma_f^y(U_i\cap U_i)(c_{ii})=1.
\]
This follows by restricting \(c_{ii}=1\) to \(U_i\cap U_i\) and applying the homomorphism property.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.mem_pull -->
**Theorem 10 (Membership in a pulled chart).** Let \(F:X'\to X\) and let \(L=(I,U_i,c_{ij})\) be a chart datum on \(X\). The pullback \(F^*L\) has opens \(U_{F^*L,J}=F^{-1}U_{J(\ast)}\) indexed by one-point families \(J:\{\ast\}\to I\). For \(x\in X'\) and \(J:\{\ast\}\to I\),
\[
x\in U_{F^*L,J}
\quad\Longleftrightarrow\quad
F(x)\in U_{J(\ast)}.
\]
This is the defining formula for the pulled-back opens.

A section family for a chart datum \(L=(I,U_i,c_{ij})\) is a choice of units \(s_i\in\Gamma(X,U_i)^\times\). It is a generator if
\[
s_i=c_{ij}s_j
\]
on \(U_i\cap U_j\) for all \(i,j\).

Let \(F:X'\to X\), let \(L=(I,U_i,c_{ij})\) be a chart datum on \(X\), and let \(L'=(I',U'_k,c'_{k\ell})\) be a chart datum on \(X'\). For \(j,j'\in I\), write \(F^*c_{jj'}\) for the pullback \(\operatorname{pu}_F(U_j\cap U_{j'})(c_{jj'})\), viewed on \(F^{-1}(U_j\cap U_{j'})\). The relative chart \((F^*L)/L'\) has index pairs \((j,k)\in I\times I'\), opens \(F^{-1}U_j\cap U'_k\), and transition units \(F^*c_{jj'}(c'_{kk'})^{-1}\). A relative isomorphism datum \(w:L'\to F^*L\) is a section family for this relative chart; we write its component on \(F^{-1}U_j\cap U'_k\) as \(w_{j,k}\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.gw -->
**Definition 11 (Relative transition factor).** For a relative isomorphism datum \(w:L'\to F^*L\), a morphism \(f:Y\to X'\), a point \(y\in Y\), and indices \(j\in I\), \(k\in I'\), define
\[
gw_w(f,y,j,k)
=
\gamma_f^y\bigl(F^{-1}U_j\cap U'_k\bigr)(w_{j,k}).
\]
This is a unit in the stalk \(\mathcal O_{Y,y}^\times\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.PGen -->
**Definition 12 (Relative generation condition).** Let \(w:L'\to F^*L\). The condition \(\mathrm{PG}(w)\) holds if for every \(Y\), every \(f:Y\to X'\), every \(y\in Y\), every \(j,j'\in I\), and every \(k,k'\in I'\), assuming
\[
F(f(y))\in U_j\cap U_{j'},\qquad f(y)\in U'_k\cap U'_{k'},
\]
one has
\[
gw_w(f,y,j,k)
=
\gamma_{F\circ f}^y(U_j\cap U_{j'})(c_{jj'})
\,
\gamma_f^y(U'_k\cap U'_{k'})(c'_{kk'})^{-1}
\,
gw_w(f,y,j',k').
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_div_g -->
**Theorem 13 (Transition of the relative chart).** Let \(F:X'\to X\), \(f:Y\to X'\), \(y\in Y\), \(j,j'\in I\), and \(k,k'\in I'\). Assume
\[
F(f(y))\in U_j\cap U_{j'},\qquad f(y)\in U'_k\cap U'_{k'}.
\]
Then
\[
\gamma_f^y\bigl((F^{-1}U_j\cap U'_k)\cap(F^{-1}U_{j'}\cap U'_{k'})\bigr)
\bigl((F^*c_{jj'})(c'_{kk'})^{-1}\bigr)
=
\gamma_{F\circ f}^y(U_j\cap U_{j'})(c_{jj'})
\,
\gamma_f^y(U'_k\cap U'_{k'})(c'_{kk'})^{-1}.
\]
The proof restricts to the large intersection, uses multiplicativity and inversion in the stalk, and applies Theorems 3 and 4 to separate the pulled-back \(L\)-transition from the \(L'\)-transition.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.isGen_iff -->
**Theorem 14 (Generation is equivalent to relative generation).** For \(w:L'\to F^*L\), the relative datum \(w\) is a generator of \((F^*L)/L'\) if and only if \(\mathrm{PG}(w)\) holds. In one direction, apply \(\gamma_f^y\) to the generator identity and use Theorem 13. In the other direction, use Theorem 5 to reduce the generator identity to equality of all germs, and then invoke \(\mathrm{PG}(w)\) at \(f=\mathrm{id}\) together with Theorem 13.

For a finite set \(K\), morphisms \(\phi_k:Y\to X\), and integers \(\epsilon_k\), the linear-combination chart \(L[\phi,\epsilon]\) on \(Y\) has index set \(I^K\), opens
\[
W_L(\phi,p)=\bigcap_{k\in K}\phi_k^{-1}U_{p_k},
\]
and transition units obtained by restricting the products \(\prod_{k\in K}\operatorname{pu}_{\phi_k}(c_{p_k p'_k})^{\epsilon_k}\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.PMaps -->
**Definition 15 (Relative map condition).** Let \(w:L'\to F^*L\). Let \(K\) be finite, let \(\phi':K\to\operatorname{Hom}(Y',X')\), \(\phi:K\to\operatorname{Hom}(Y,X)\), and \(\epsilon:K\to\mathbb Z\). Let \(a\) be a section family for \(L'[\phi',\epsilon]\), let \(t\) be a section family for \(L[\phi,\epsilon]\), and let \(h:Y'\to Y\). The condition \(\mathrm{PM}(w;\phi',\phi,\epsilon,a,t,h)\) holds if for every \(Z\), every \(r:Z\to Y'\), every \(z\in Z\), every \(p:K\to I\), and every \(q:K\to I'\), assuming
\[
F(\phi'_k(r(z)))\in U_{p_k},\qquad \phi'_k(r(z))\in U'_{q_k}
\]
for all \(k\), one has
\[
\gamma_{h\circ r}^z\bigl(W_L(\phi,p)\bigr)(t_p)
=
\left(\prod_{k\in K} gw_w(\phi'_k\circ r,z,p_k,q_k)^{\epsilon_k}\right)
\gamma_r^z\bigl(W_{L'}(\phi',q)\bigr)(a_q).
\]
Here the convention of Definition 1 is used if the relevant point does not lie in the displayed open.

For chart data \(A,B\) on the same scheme with index sets \(I_A\) and \(I_B\), an isomorphism datum \(u:A\to B\) is a section family for the relative chart \(B/A\). For section families \(\alpha\) for \(A\) and \(\beta\) for \(B\), we write \(\mathrm{Maps}(u,\alpha,\beta)\) if for every pair \(p=(i_B,i_A)\in I_B\times I_A\), the component \(\beta_{i_B}\) restricted to the relative component equals \(u_p\) multiplied by the restricted component \(\alpha_{i_A}\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.maps_iff -->
**Theorem 16 (Maps are equivalent to relative maps).** Let \(w:L'\to F^*L\), let \(K\) be finite, and let \(\phi':K\to\operatorname{Hom}(Y',X')\), \(\phi:K\to\operatorname{Hom}(Y,X)\), \(\epsilon:K\to\mathbb Z\). Let \(a\) be a section family for \(L'[\phi',\epsilon]\), \(t\) a section family for \(L[\phi,\epsilon]\), and \(b\) a section family for \((F^*L)[\phi',\epsilon]\). Let \(h:Y'\to Y\). Assume the chart containment
\[
W_{F^*L}(\phi',j)\subset h^{-1}W_L(\phi,\bar j),
\qquad \bar j(k)=j(k)(\ast),
\]
for every \(j:K\to\{\ast\}\to I\), and assume \(b_j\) is the restriction of the pullback along \(h\) of \(t_{\bar j}\). Then
\[
\mathrm{Maps}\bigl(\operatorname{linCombIso}(w,\phi',\epsilon),a,b\bigr)
\quad\Longleftrightarrow\quad
\mathrm{PM}(w;\phi',\phi,\epsilon,a,t,h),
\]
where \(\operatorname{linCombIso}(w,\phi',\epsilon)\) is the induced relative isomorphism between \(L'[\phi',\epsilon]\) and \((F^*L)[\phi',\epsilon]\). The proof applies \(\gamma\) to the defining identity of \(\mathrm{Maps}\), uses Theorems 3 and 4 to pass between the charts, and conversely uses Theorem 5 to recover equality of sections from equality of all germs.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Tri -->
**Definition 17 (Compatible triple of relative isomorphisms).** Let \(F:X'\to X\), \(F':X''\to X'\), and let \(L=(I,U_i,c_{ij})\), \(L'=(I',U'_i,c'_{ij})\), and \(L''=(I'',U''_k,c''_{k\ell})\) be chart data on \(X,X',X''\). Let
\[
w:L'\to F^*L,\qquad
w':L''\to F'^*L',\qquad
w'':L''\to (F\circ F')^*L.
\]
We write \(\mathrm{Tri}(w,w',w'')\) if for every \(f:Y\to X''\), \(y\in Y\), \(j\in I\), \(i\in I'\), \(k\in I''\), assuming
\[
F(F'(f(y)))\in U_j,\qquad F'(f(y))\in U'_i,\qquad f(y)\in U''_k,
\]
one has
\[
gw_{w''}(f,y,j,k)
=
gw_w(F'\circ f,y,j,i)\,
gw_{w'}(f,y,i,k).
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.mem_pull₂ -->
**Theorem 18 (Membership in a double pullback).** Let \(F:X'\to X\), \(F':X''\to X'\). For the pullback \((F\circ F')^*L\), for \(x\in X''\) and \(J:\{\ast\}\to I\),
\[
x\in U_{(F\circ F')^*L,J}
\quad\Longleftrightarrow\quad
F(F'(x))\in U_{J(\ast)}.
\]
This follows from the definition of pullback of chart data, applied twice.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.indep_comp -->
**Theorem 19 (Independence in the first factor).** Let \(F:X'\to X\), \(F':X''\to X'\). Let \(w:L'\to F^*L\), \(w':L''\to F'^*L'\), and assume \(\mathrm{PG}(w)\), \(\mathrm{PG}(w')\), that \(L\) is local-covering, and that \(L''\) is local-covering. For \(f:Y\to X''\), \(y\in Y\), \(j\in I\), \(i,i'\in I'\), and \(k\in I''\), assuming
\[
F(F'(f(y)))\in U_j,\qquad
F'(f(y))\in U'_i\cap U'_{i'},\qquad
f(y)\in U''_k,
\]
one has
\[
gw_w(F'\circ f,y,j,i)\,gw_{w'}(f,y,i,k)
=
gw_w(F'\circ f,y,j,i')\,gw_{w'}(f,y,i',k).
\]
The proof applies \(\mathrm{PG}(w)\) with repeated indices \(i,i'\) and \(\mathrm{PG}(w')\) with repeated indices \(k,k\), then uses the local-covering hypotheses for \(L\) and \(L''\) and Theorem 9 to replace the self-transition factors by \(1\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.indep_cancel -->
**Theorem 20 (Independence in the second factor).** With the same notation, let \(w:L'\to F^*L\) and \(w'':L''\to(F\circ F')^*L\). Assume \(\mathrm{PG}(w)\), \(\mathrm{PG}(w'')\), that \(L'\) is local-covering, and that \(L''\) is local-covering. For \(f:Y\to X''\), \(y\in Y\), \(j,j'\in I\), \(i\in I'\), and \(k\in I''\), assuming
\[
F(F'(f(y)))\in U_j\cap U_{j'},\qquad
F'(f(y))\in U'_i,\qquad
f(y)\in U''_k,
\]
one has
\[
gw_w(F'\circ f,y,j,i)^{-1}\,gw_{w''}(f,y,j,k)
=
gw_w(F'\circ f,y,j',i)^{-1}\,gw_{w''}(f,y,j',k).
\]
The proof applies \(\mathrm{PG}(w)\) and \(\mathrm{PG}(w'')\) with repeated indices, then uses Theorem 9 for the local-covering chart data \(L'\) and \(L''\) and cancels the resulting trivial factors.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.exists_comp -->
**Theorem 21 (Existence of a composite relative isomorphism).** Let \(F:X'\to X\), \(F':X''\to X'\). Assume \(L'\) is local-covering. Let \(w:L'\to F^*L\) and \(w':L''\to F'^*L'\) satisfy \(\mathrm{PG}(w)\) and \(\mathrm{PG}(w')\). Assume \(L\) and \(L''\) are local-covering. Then there exists
\[
w'':L''\to (F\circ F')^*L
\]
such that \(\mathrm{Tri}(w,w',w'')\) holds. The proof constructs each component \(w''_{j,k}\) by gluing, over the open cover of \((F\circ F')^{-1}U_j\cap U''_k\) by the opens \(F'^{-1}U'_i\), the local units obtained by restricting to
\[
\bigl((F\circ F')^{-1}U_j\cap U''_k\bigr)\cap F'^{-1}U'_i
\]
the product \((F')^*w_{j,i}\cdot w'_{i,k}\), where \((F')^*w_{j,i}\) is the pullback along \(F'\) of the section \(w_{j,i}\) on \(F^{-1}U_j\cap U'_i\), and \(w'_{i,k}\) is the section on \(F'^{-1}U'_i\cap U''_k\). The local-covering hypothesis for \(L'\) supplies the cover and Theorem 7 supplies a chart through each point; Theorem 19 shows that the local units agree on overlaps; Theorem 6 performs the gluing. The triple identity follows from the construction.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.exists_cancel -->
**Theorem 22 (Existence of a cancelled relative isomorphism).** Let \(F:X'\to X\), \(F':X''\to X'\). Assume \(L\) is local-covering. Let \(w:L'\to F^*L\) and \(w'':L''\to(F\circ F')^*L\) satisfy \(\mathrm{PG}(w)\) and \(\mathrm{PG}(w'')\). Assume \(L'\) and \(L''\) are local-covering. Then there exists
\[
w':L''\to F'^*L'
\]
such that \(\mathrm{Tri}(w,w',w'')\) holds. The proof glues, over the open cover of \((F'^*L')\)-components by the opens \(F'^{-1}(F^{-1}U_j)\), the local units obtained by restricting to
\[
\bigl(U_{F'^*L',I}\cap U''_k\bigr)\cap F'^{-1}(F^{-1}U_j)
\]
the product \(\bigl((F')^*w_{j,i}\bigr)^{-1}\cdot w''_{j,k}\), where \(i=I(\ast)\), \((F')^*w_{j,i}\) is the pullback along \(F'\) of the section \(w_{j,i}\) on \(F^{-1}U_j\cap U'_i\), and \(w''_{j,k}\) is the section on \((F\circ F')^{-1}U_j\cap U''_k\). The local-covering hypothesis for \(L\) supplies the cover and Theorem 7 supplies a chart through each point; Theorem 20 gives agreement on overlaps; Theorem 6 performs the gluing.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Tri.pgen_comp -->
**Theorem 23 (Relative generation passes to the composite).** Let \(\mathrm{Tri}(w,w',w'')\). Assume \(L'\) is local-covering, \(\mathrm{PG}(w)\), and \(\mathrm{PG}(w')\). Then \(\mathrm{PG}(w'')\). The proof chooses, for each point, an index \(i\) with \(F'(f(y))\in U'_i\) using Theorem 7. The triple identity rewrites both sides through \(i\), and \(\mathrm{PG}(w)\), \(\mathrm{PG}(w')\) together with Theorem 9 for \(L'\) reduce the required identity to a rearrangement in a commutative group.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Tri.pgen_cancel -->
**Theorem 24 (Relative generation cancels).** Let \(\mathrm{Tri}(w,w',w'')\). Assume \(L\) is local-covering, \(\mathrm{PG}(w)\), and \(\mathrm{PG}(w'')\). Then \(\mathrm{PG}(w')\). The proof chooses an index \(j\) with \(F(F'(f(y)))\in U_j\) using Theorem 7. The triple identity is used twice, and \(\mathrm{PG}(w)\), \(\mathrm{PG}(w'')\), together with Theorem 9 for \(L\), reduce the identity to a rearrangement in a commutative group.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Tri.prod -->
**Theorem 25 (Product form of the triple identity).** Let \(\mathrm{Tri}(w,w',w'')\). Let \(K\) be finite, let \(Y'\) and \(Y''\) be schemes, let
\[
\phi':K\to\operatorname{Hom}(Y',X'),\qquad
\phi'':K\to\operatorname{Hom}(Y'',X''),
\]
with integer exponents \(\epsilon:K\to\mathbb Z\), and let \(h':Y''\to Y'\). Assume
\[
F'\circ\phi''_k=\phi'_k\circ h'
\]
for every \(k\in K\). For every scheme \(Z\), morphism \(r:Z\to Y''\), point \(z\in Z\), and index maps \(p:K\to I\), \(i:K\to I'\), \(q:K\to I''\), assuming the memberships
\[
F(F'(\phi''_k(r(z))))\in U_{p_k},\qquad
F'(\phi''_k(r(z)))\in U'_{i_k},\qquad
\phi''_k(r(z))\in U''_{q_k}
\]
for all \(k\), one has
\[
\prod_{k\in K} gw_{w''}(\phi''_k\circ r,z,p_k,q_k)^{\epsilon_k}
=
\left(\prod_{k\in K} gw_w(\phi'_k\circ h'\circ r,z,p_k,i_k)^{\epsilon_k}\right)
\left(\prod_{k\in K} gw_{w'}(\phi''_k\circ r,z,i_k,q_k)^{\epsilon_k}\right).
\]
The proof applies the triple identity pointwise and uses the compatibility \(F'\circ\phi''_k=\phi'_k\circ h'\) to identify the middle maps; commutativity of the stalk unit group \(\mathcal O_{Z,z}^\times\) converts the pointwise product into the displayed product (via \((xy)^{\epsilon_k}=x^{\epsilon_k}y^{\epsilon_k}\) and rearranging the finite product).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.pt_eq -->
**Theorem 26 (Pointwise compatibility).** Under the same hypothesis \(F'\circ\phi''_k=\phi'_k\circ h'\), for every \(k\) and every \(y\in Y''\),
\[
\phi'_k(h'(y))=F'(\phi''_k(y)).
\]
This follows by evaluating the equality of morphisms at \(y\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Tri.pmaps_comp -->
**Theorem 27 (Relative maps compose).** Let \(\mathrm{Tri}(w,w',w'')\). Assume \(L'\) is local-covering and
\[
F'\circ\phi''_k=\phi'_k\circ h'
\]
for all \(k\). Suppose
\[
\mathrm{PM}(w;\phi',\phi,\epsilon,t',t,h)
\]
and
\[
\mathrm{PM}(w';\phi'',\phi',\epsilon,t'',t',h').
\]
Then
\[
\mathrm{PM}(w'';\phi'',\phi,\epsilon,t'',t,h\circ h')
\]
holds. The proof chooses charts \(U'_i\) covering the relevant points using the local-covering hypothesis for \(L'\), applies the two relative map conditions, and combines them with Theorem 25. The composition \(h\circ h'\) is the one obtained by applying \(h'\) first and then \(h\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Tri.pmaps_cancel -->
**Theorem 28 (Relative maps cancel).** Let \(\mathrm{Tri}(w,w',w'')\). Assume \(L\) is local-covering and \(F'\circ\phi''_k=\phi'_k\circ h'\) for all \(k\). Suppose
\[
\mathrm{PM}(w;\phi',\phi,\epsilon,t',t,h)
\]
and
\[
\mathrm{PM}(w'';\phi'',\phi,\epsilon,t'',t,h\circ h').
\]
Then
\[
\mathrm{PM}(w';\phi'',\phi',\epsilon,t'',t',h')
\]
holds. The proof chooses charts \(U_j\) covering the relevant points using the local-covering hypothesis for \(L\), applies the two relative map conditions, and cancels the common factor using Theorem 25.

Now let \(G\) be a commutative group scheme over a scheme \(S\), with identity section \(e_G:S\to G\). Let \(G^3=G\times_S(G\times_S G)\), and let \(\pi_{G,0},\pi_{G,1},\pi_{G,2}:G^3\to G\) be the three projections. For a subset \(I\subseteq\{0,1,2\}\), let \(\theta_G(I):G^3\to G\) be the product in the group law of \(G\) of the projections \(\pi_{G,k}\) for \(k\in I\), and set \(\varepsilon_\theta(I)=(-1)^{3-|I|}\). The theta chart \(\Theta(G,L)\) is the linear-combination chart \(L[\theta_G,\varepsilon_\theta]\) on \(G^3\).

A rigidified chart datum \(\mathcal L\) on \(G\) consists of a local-covering chart datum \(L_{\mathcal L}\) on \(G\) together with a generator \(\mathrm{rig}_{\mathcal L}\) of the pullback \(e_G^*L_{\mathcal L}\). A cubical structure \(c\) on a rigidified chart datum \(\mathcal L\) consists of a generator \(t_c\) of the theta chart \(\Theta(G,L_{\mathcal L})\) satisfying the standard face, swap-symmetry (in the first two and last two coordinates), and cocycle identities. A cubical morphism \(m:G'\to G\) between commutative group schemes over \(S'\) and \(S\) consists of morphisms \(F_m:G'\to G\), \(F_{3,m}:G'^3\to G^3\), and \(e_m:S'\to S\) satisfying identity-section compatibility \(F_m\circ e_{G'}=e_G\circ e_m\) and partial-sum compatibility \(F_m\circ\theta_{G'}(I)=\theta_G(I)\circ F_{3,m}\) for every \(I\subseteq\{0,1,2\}\).

Given a cubical morphism \(m:G'\to G\) and cubical structures \(c'\) on \(\mathcal L'\) (over \(G'\)) and \(c\) on \(\mathcal L\) (over \(G\)), let \(\mathrm{rigPull}_m(\mathcal L)\) denote the generator of \((F_m^*L_{\mathcal L})[e_{G'},1]\) obtained by pulling back \(\mathrm{rig}_{\mathcal L}\) along \(e_m\), and let \(\mathrm{thetaPull}_m(L_{\mathcal L},t_c)\) denote the generator of \((F_m^*L_{\mathcal L})[\theta_{G'},\varepsilon_\theta]\) obtained by pulling back \(t_c\) along \(F_{3,m}\). We say that \(m\) *pulls back \(c\) to \(c'\)* (or is *pull-cubical* for \((c',c)\)) if there exists a relative isomorphism datum \(w:L_{\mathcal L'}\to F_m^*L_{\mathcal L}\) such that \(w\) is a generator, the rigidification condition
\[
\mathrm{Maps}\bigl(\operatorname{linCombIso}(w,e_{G'},1),\,\mathrm{rig}_{\mathcal L'},\,\mathrm{rigPull}_m(\mathcal L)\bigr)
\]
holds, and the theta condition
\[
\mathrm{Maps}\bigl(\operatorname{linCombIso}(w,\theta_{G'},\varepsilon_\theta),\,t_{c'},\,\mathrm{thetaPull}_m(L_{\mathcal L},t_c)\bigr)
\]
holds.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.isPullCubical_iff -->
**Theorem 29 (Characterization of pull-cubical structures).** Let \(S,S'\) be schemes, let \(G\) and \(G'\) be commutative group schemes over \(S\) and \(S'\), and let \(m:G'\to G\) be a cubical morphism. Let \(\mathcal L\) and \(\mathcal L'\) be rigidified chart data on \(G\) and \(G'\) with underlying chart data \(L=L_{\mathcal L}\) and \(L'=L_{\mathcal L'}\), and let \(c,c'\) be cubical structures on them. Then \(m\) pulls back \(c\) to \(c'\) if and only if there exists
\[
w:L'\to F_m^*L
\]
such that:
1. \(\mathrm{PG}(w)\) holds;
2. with singleton index set \(K=\{\ast\}\), the relative map condition
\[
\mathrm{PM}(w;\,e_{G'},e_G,1,\mathrm{rig}_{\mathcal L'},\mathrm{rig}_{\mathcal L},e_m)
\]
holds;
3. the relative map condition
\[
\mathrm{PM}(w;\,\theta_{G'},\theta_G,\varepsilon_\theta,t_{c'},t_c,F_{3,m})
\]
holds.

The proof unfolds the definition of pullback compatibility, which asks for a generating relative isomorphism \(w\) together with the two \(\mathrm{Maps}\) conditions for the rigidification and theta generators. Theorem 14 replaces the generation condition by \(\mathrm{PG}(w)\), and Theorem 16 replaces the two \(\mathrm{Maps}\) conditions by the two relative map conditions; the required chart containments and restriction identities are precisely the defining identities for \(\mathrm{rigPull}_m\) and \(\mathrm{thetaPull}_m\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.pullCubComp -->
**Theorem 30 (Composition of pull-cubical structures).** Let \(S,S',S''\) be schemes, let \(G,G',G''\) be commutative group schemes over them, and let
\[
m:G'\to G,\qquad m':G''\to G',\qquad n:G''\to G
\]
be cubical morphisms such that
\[
F_n=F_m\circ F_{m'},\qquad
F_{3,n}=F_{3,m}\circ F_{3,m'},\qquad
e_n=e_m\circ e_{m'}.
\]
Let \(\mathcal L,\mathcal L',\mathcal L''\) be rigidified chart data on \(G,G',G''\), and let \(c,c',c''\) be cubical structures on them. If \(m\) pulls back \(c\) to \(c'\) and \(m'\) pulls back \(c'\) to \(c''\), then \(n\) pulls back \(c\) to \(c''\).

The proof applies Theorem 29 to \(m\) and \(m'\), obtaining relative isomorphisms \(w\) and \(w'\) satisfying the relative generation and map conditions. The rigidified chart data supply the local-covering hypotheses. Theorem 21 produces \(w''\) with \(\mathrm{Tri}(w,w',w'')\). Theorem 23 gives \(\mathrm{PG}(w'')\), and Theorem 27 gives the two required relative map conditions for \(w''\), using identity-section and partial-sum compatibility of \(m'\) together with the factorization of \(n\). Applying Theorem 29 once more gives the conclusion.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.pullCubCancel -->
**Theorem 31 (Cancellation of pull-cubical structures).** With the same notation and the same factorization identities
\[
F_n=F_m\circ F_{m'},\qquad
F_{3,n}=F_{3,m}\circ F_{3,m'},\qquad
e_n=e_m\circ e_{m'},
\]
if \(m\) pulls back \(c\) to \(c'\) and \(n\) pulls back \(c\) to \(c''\), then \(m'\) pulls back \(c'\) to \(c''\).

The proof applies Theorem 29 to \(m\) and \(n\), obtaining \(w\) and \(w''\) satisfying the relative generation and map conditions. The rigidified chart data supply the local-covering hypotheses. Theorem 22 produces \(w'\) with \(\mathrm{Tri}(w,w',w'')\). Theorem 24 gives \(\mathrm{PG}(w')\), and Theorem 28 gives the two required relative map conditions for \(w'\), again using the compatibility identities for \(m'\) and the factorization of \(n\). Applying Theorem 29 gives the conclusion.
