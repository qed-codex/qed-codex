---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/DvrData.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main results of this module are two statements about local models attached to valuation points of a toroidal compactification. First, for every valuation point \(P\) and every finite unramified complete discrete valuation ring extension \(\mathcal W\) of the valuation ring of \(P\), the induced map \(\xi_P(\mathcal W)\) from \(\operatorname{Spec} W\) to the underlying scheme \(X_Y\) of the model meets the abelian locus of the semiabelian scheme \(t_Y\). Second, assuming the local uniformity condition \(N_3(Y)\), any valuation point that splits locally over such an extension actually carries full discrete valuation ring data. The central idea is to lift the fraction field of the valuation ring into the fraction field of the unramified extension, use the defining equality between the abelian locus and the open chart \(j_Y^\circ\) in the model, and then invoke the local uniformity condition \(N_3(Y)\) to produce the required PEL uniformization and torsion isomorphism.

We fix the following ambient data. \(E\) is a CM number field. \(H\) is a host datum for \(E\): it contains a prime \(d\equiv 7\pmod{16}\), an element \(r\in\mathcal O_E\) with \(r^2=-d\), an element \(w_0\) with \(2w_0=1+r\), the complex conjugation on \(\mathcal O_E\), the unramifiedness of \(\mathcal O_{E^+}\subset\mathcal O_E\), and a complex square root of \(-d\). \(\mathcal D\) is a toroidal datum over \(H\): a finite projective \(\mathcal O_E\)-module with an alternating unimodular integer-valued form, compatibility with conjugation, integers \(p,q\) with rank \(p+q\), and a compatible complex structure. \(l\) is a level over \(H\): an odd integer \(M\ge 3\), an ideal \(M_b\) whose product with its conjugate is \((M)\) and which is coprime to its conjugate, together with a positive integer \(A\). \(\mathcal X_0\) is the associated moduli space over the reflex field, \(c\) is a coefficient field \(F\subset\mathbb C\) finite over \(\mathbb Q\) containing the conjugates of \(E\), the relevant root of unity, and the reflex field, \(O\) is a commutative coefficient ring, and \(\beta:O\to F\) is a ring map. Write \(\mathcal X_{0,F}\) for the base change of \(\mathcal X_0\) to \(F\). A model \(Y\) over \(\mathcal X_0,c,\beta\) has an underlying scheme \(X_Y\) that is normal, flat, and projective over \(\operatorname{Spec}O\), carries a semiabelian scheme \(t_Y\) over \(X_Y\) with the prescribed \(H\)-structure and underlying group scheme \(G_Y\), and has an open dense chart \(j_Y^\circ:\mathcal X_{0,F}\to X_Y\times_{\operatorname{Spec}O}\operatorname{Spec}F\). Let \(\operatorname{pr}_1\) be the first projection of this pullback, and put \(j_Y=\operatorname{pr}_1\circ j_Y^\circ\). The model satisfies
\[
\operatorname{pr}_1^{-1}\bigl(\operatorname{ab}(G_Y)\bigr)=\operatorname{im}(j_Y^\circ),
\]
where \(\operatorname{ab}(G_Y)\) is the abelian locus of \(G_Y\): the set of points \(s\in X_Y\) such that for every algebraically closed field \(K\) and every \(K\)-point \(x:\operatorname{Spec}K\to X_Y\) with image \(s\), the pullback of the structure morphism \(G_Y\to X_Y\) along \(x\) is proper.

A valuation point \(P\) of \(Y\) consists of a complete discrete valuation ring \(V_P\) with fraction field \(K_P\), a ring map \(O\to V_P\), a ring map \(F\to K_P\), a \(K_P\)-point \(y_P:\operatorname{Spec}K_P\to\mathcal X_{0,F}\), a \(V_P\)-point \(\tilde y_P:\operatorname{Spec}V_P\to X_Y\) satisfying the compatibility
\[
\tilde y_P\circ \operatorname{Spec}(V_P\to K_P)=j_Y\circ y_P,
\]
a semiabelian scheme \(t_P\) over \(\operatorname{Spec}V_P\) with \(H\)-structure, and a morphism \(t_P\to t_Y\) over \(\tilde y_P\). We assume \(K_P\) has characteristic zero.

For a scheme \(S\), a semiabelian scheme with \(H\)-structure over \(S\) is a commutative group scheme over \(S\) that is semiabelian, equipped with an action of \(\mathcal O_E\), a rigidified line bundle with cubical structure, symmetry, adjunction, and primitivity. For any such semiabelian scheme \(t\), we write \(G_t\) for its underlying group scheme. A map of such semiabelian schemes \(m:t\to t_Y\) over a morphism \(\xi:\operatorname{Spec}R\to X_Y\) is a morphism compatible with the group laws, the \(\mathcal O_E\)-actions, and the cubical line-bundle structures.

For a local domain \(R\) with maximal ideal \(\mathfrak m_R\), an ideal \(I\subset R\), and a semiabelian scheme \(t\) over \(\operatorname{Spec}R\) with \(H\)-structure, a PEL uniformization package \(\mathcal Q\) over \(I\) consists of a degree datum \(\Delta\) over \(R,I\), a module and action of \(\mathcal O_E\), a polarizable abelian variety \(A\) over \(\operatorname{Frac}R\) with \(\mathcal O_E\)-action, and a uniformization of \(G_t\) satisfying the prescribed bundle equality, linearity, and trace-twist conditions. We write \(\Delta_0\) for the underlying degree pre-datum of \(\Delta\) and \(X(\Delta_0)\) for its character lattice. For a character \(y\in X(\Delta_0)\) and a subset \(U\subset\operatorname{Spec}R\), let \(j_K(R):\operatorname{Spec}(\operatorname{Frac}R)\to\operatorname{Spec}R\) be the morphism induced by \(R\hookrightarrow\operatorname{Frac}R\); the \(\psi\)-unit condition for \((\Delta_0,y)\) on \(U\) says that, for every affine open \(V\subset\operatorname{Spec}R\) contained in \(U\) and in the pullback of the relevant line-bundle chart along \(c(y)\), the restriction of the component of \(\psi(y)\) to \(j_K(R)^{-1}(V)\) is the image under the localization map \(\Gamma(\operatorname{Spec}R,V)\to\Gamma(\operatorname{Spec}(\operatorname{Frac}R),j_K(R)^{-1}(V))\) of a unit \(r\in\Gamma(\operatorname{Spec}R,V)^\times\). The torsion isomorphism condition for \(\mathcal Q\) says that for every algebraically closed field \(K\) over \(\operatorname{Frac}R\) and every \(k\ge1\), there is a bijection from the \(k\)-torsion points of \(\Delta_0\) to the \(k\)-torsion points of \(A\), preserving the identification map, equality, addition, the \(\mathcal O_E\)-action, and the Weil pairing.

For a scheme \(S\), a split extension over \(S\) consists of an abelian scheme \(B\) over \(S\), a finite free \(\mathbb Z\)-module \(X\), and line bundles \(\mathcal O(\chi)\) for \(\chi\in X\) with additivity, zero triviality, and primitivity. A split-extension presentation of a group scheme \(G\) over \(S\) consists of a quotient \(q:G\to B\) whose kernel is the split torus \(T_X\), with \(q\) flat, surjective, and affine, together with the prescribed coordinates.

For a local domain \(R\), a semiabelian scheme \(t\) over \(\operatorname{Spec}R\), and a subset \(U\subset\operatorname{Spec}R\), we say that \(t\) admits a PEL uniformization on \(U\) if there exists a PEL uniformization package \(\mathcal Q\) over the maximal ideal \(\mathfrak m_R\) such that the \(\psi\)-unit condition holds on \(U\) for every character \(y\in X(\Delta_0)\) and the torsion isomorphism condition holds for \(\mathcal Q\). The condition \(N_3(Y)\) is the following imported local uniformity condition: for every commutative ring \(R\) that is a local domain of characteristic zero, Noetherian, integrally closed, and complete for its maximal ideal, every morphism \(\xi:\operatorname{Spec}R\to X_Y\), every semiabelian scheme \(t\) over \(\operatorname{Spec}R\) with \(H\)-structure, and every map \(m:t\to t_Y\) over \(\xi\), if \(\xi^{-1}(\operatorname{ab}(G_Y))\) is nonempty and there exists a split extension over the residue field \(\kappa_R\) giving a split-extension presentation of the pullback of \(G_t\) to \(\operatorname{Spec}\kappa_R\), then \(t\) admits a PEL uniformization on \(\xi^{-1}(\operatorname{ab}(G_Y))\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.UnramExt -->
**Definition (Unramified complete discrete valuation ring extension).** Let \(R\) be a commutative ring. An unramified complete discrete valuation ring extension of \(R\) is a tuple \(\mathcal W\) consisting of a commutative ring \(W\) that is a domain and a discrete valuation ring, together with an \(R\)-algebra structure \(R\to W\), such that \(W\) is finite as an \(R\)-module, the map \(R\to W\) is injective, the algebra \(W/R\) is formally unramified, and \(W\) is complete with respect to its maximal ideal \(\mathfrak m_W\). We write \(W\) for the underlying ring of \(\mathcal W\) and \(\mathfrak m_W\) for its maximal ideal.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.ValPt.ξ -->
**Definition (The map \(\xi\)).** Let \(P\) be a valuation point of \(Y\) with valuation ring \(V_P\), and let \(\mathcal W\) be an unramified complete discrete valuation ring extension of \(V_P\) with underlying ring \(W\). The map
\[
\xi_P(\mathcal W):\operatorname{Spec}W\longrightarrow X_Y
\]
is the composite of \(\operatorname{Spec}(V_P\to W):\operatorname{Spec}W\to\operatorname{Spec}V_P\) with \(\tilde y_P:\operatorname{Spec}V_P\to X_Y\). Thus \(\xi_P(\mathcal W)=\tilde y_P\circ\operatorname{Spec}(V_P\to W)\): first apply \(\operatorname{Spec}(V_P\to W)\), then apply \(\tilde y_P\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.DvrDataOver -->
**Definition (DVR data over an extension).** Let \(P\) be a valuation point, let \(\mathcal W\) be an unramified complete discrete valuation ring extension of \(V_P\), and let \(t\) be a semiabelian scheme over \(\operatorname{Spec}W\) with \(H\)-structure. We say that \(P\) has DVR data over \(\mathcal W\) along \(t\) if there exists a PEL uniformization package \(\mathcal Q\) over the maximal ideal \(\mathfrak m_W\) for \(t\) such that, for every character \(y\in X(\Delta_0)\) of the degree pre-datum \(\Delta_0\) of \(\mathcal Q\), the \(\psi\)-unit condition holds for \((\Delta_0,y)\) on \(\xi_P(\mathcal W)^{-1}(\operatorname{ab}(G_Y))\), and the torsion isomorphism condition holds for \(\mathcal Q\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.SplitOver -->
**Definition (Splitting over an extension).** Let \(\mathcal W\) be an unramified complete discrete valuation ring extension of a commutative ring \(R\), with underlying ring \(W\), and let \(t\) be a semiabelian scheme over \(\operatorname{Spec}W\) with \(H\)-structure. We say that \(t\) splits over \(\mathcal W\) if there exists a split extension over the residue field \(\kappa_W=W/\mathfrak m_W\) giving a split-extension presentation of the pullback of \(G_t\) along \(\operatorname{Spec}\kappa_W\to\operatorname{Spec}W\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.DvrDataAt -->
**Definition (DVR data at a valuation point).** A valuation point \(P\) has DVR data if there exist an unramified complete discrete valuation ring extension \(\mathcal W\) of \(V_P\), a semiabelian scheme \(t\) over \(\operatorname{Spec}W\) with \(H\)-structure, and a map \(m:t\to t_Y\) over \(\xi_P(\mathcal W)\) such that \(t\) splits over \(\mathcal W\) and \(P\) has DVR data over \(\mathcal W\) along \(t\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.SplitsAt -->
**Definition (Splitting at a valuation point).** A valuation point \(P\) splits locally if there exist an unramified complete discrete valuation ring extension \(\mathcal W\) of \(V_P\), a semiabelian scheme \(t\) over \(\operatorname{Spec}W\) with \(H\)-structure, and a map \(m:t\to t_Y\) over \(\xi_P(\mathcal W)\) such that \(t\) splits over \(\mathcal W\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.ValPt.ξ_ab -->
**Theorem (The map \(\xi\) meets the abelian locus).** Let \(P\) be a valuation point of \(Y\), and let \(\mathcal W\) be an unramified complete discrete valuation ring extension of \(V_P\). Then the preimage
\[
\xi_P(\mathcal W)^{-1}\bigl(\operatorname{ab}(G_Y)\bigr)
\]
is nonempty.

*Proof.* Because the algebra map \(V_P\to W\) and the localization map \(W\to\operatorname{Frac}W\) are injective, and \(K_P\) is the fraction field of \(V_P\), the composite \(V_P\to W\to\operatorname{Frac}W\) extends uniquely to a ring homomorphism \(f:K_P\to\operatorname{Frac}W\) satisfying \(f\circ(V_P\to K_P)=(W\to\operatorname{Frac}W)\circ(V_P\to W)\). Since \(\operatorname{Frac}W\) is a field, its spectrum contains the zero prime; choose the corresponding point \(z\in\operatorname{Spec}\operatorname{Frac}W\), and set
\[
w=\operatorname{Spec}(W\to\operatorname{Frac}W)(z)\in\operatorname{Spec}W.
\]
Using the defining equality of \(f\), the definition \(\xi_P(\mathcal W)=\tilde y_P\circ\operatorname{Spec}(V_P\to W)\), and the valuation-point compatibility \(\tilde y_P\circ\operatorname{Spec}(V_P\to K_P)=j_Y\circ y_P\), we obtain
\[
\xi_P(\mathcal W)\circ\operatorname{Spec}(W\to\operatorname{Frac}W)
=\tilde y_P\circ\operatorname{Spec}(V_P\to K_P)\circ\operatorname{Spec}f
=j_Y\circ y_P\circ\operatorname{Spec}f.
\]
Evaluating at \(z\) and recalling that \(j_Y=\operatorname{pr}_1\circ j_Y^\circ\) gives
\[
\xi_P(\mathcal W)(w)=\operatorname{pr}_1\Bigl(j_Y^\circ\bigl(y_P(\operatorname{Spec}f(z))\bigr)\Bigr).
\]
By the model identity \(\operatorname{pr}_1^{-1}(\operatorname{ab}(G_Y))=\operatorname{im}(j_Y^\circ)\), every point in the image of \(j_Y^\circ\) lies in \(\operatorname{pr}_1^{-1}(\operatorname{ab}(G_Y))\). Hence \(\xi_P(\mathcal W)(w)\in\operatorname{ab}(G_Y)\), which means \(w\in\xi_P(\mathcal W)^{-1}(\operatorname{ab}(G_Y))\). Thus the preimage is nonempty. ∎

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.dvrData_of_splitting -->
**Theorem (Splitting implies DVR data under local uniformity).** Assume that \(Y\) satisfies the local uniformity condition \(N_3(Y)\). Let \(P\) be a valuation point of \(Y\). If \(P\) splits locally, then \(P\) has DVR data.

*Proof.* Unpack the splitting of \(P\): there exist an unramified complete discrete valuation ring extension \(\mathcal W\) of \(V_P\), a semiabelian scheme \(t\) over \(\operatorname{Spec}W\) with \(H\)-structure, a map \(m:t\to t_Y\) over \(\xi_P(\mathcal W)\), and a split-extension presentation of the pullback of \(G_t\) over the residue field \(\kappa_W\). We apply \(N_3(Y)\) to the ring \(W\). A discrete valuation ring is a local domain, Noetherian, and integrally closed; the extension \(\mathcal W\) supplies completeness with respect to \(\mathfrak m_W\). The ring \(W\) has characteristic zero: \(K_P\) has characteristic zero, the fraction-field map \(V_P\to K_P\) is injective, and the algebra map \(V_P\to W\) is injective, so \(W\) has characteristic zero. The preimage \(\xi_P(\mathcal W)^{-1}(\operatorname{ab}(G_Y))\) is nonempty by the preceding theorem, and the splitting hypothesis is exactly the existence of a split-extension presentation over the residue field required by \(N_3(Y)\). Therefore \(N_3(Y)\) yields that \(t\) admits a PEL uniformization on \(\xi_P(\mathcal W)^{-1}(\operatorname{ab}(G_Y))\): there is a PEL uniformization package \(\mathcal Q\) over \(\mathfrak m_W\) for which the \(\psi\)-unit condition holds for every character on that preimage and the torsion isomorphism condition holds. Hence \(P\) has DVR data over \(\mathcal W\) along \(t\). Together with the original splitting, this proves that \(P\) has DVR data. ∎
