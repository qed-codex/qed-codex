---
module: "src/Lib/General/Geometry/GeometricPoints.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ec42f96eb3384fc779b9506b1a7d20087f50e6e008f79adccdbd89467b3c3cb8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 21, "undecided": 4, "verified": 9, "wrong": 8}
---

# Setting

The module is split into sections.

- The first section is inside `namespace New`. It opens `CategoryTheory`, `AlgebraicGeometry`, `MonoidalCategory`, `Scheme`, `Over`, `Limits.pullback`, `Pullback` and `Set`.
- The second section is inside `namespace New.Variety`.
- The third section is outside any namespace for D14, and D13 is declared there with its full name `New.Variety.AllSpecializeTo`.
- The last part is again in `namespace New`.

Notation:
- $\mathbb 1_{\,}$ is the monoidal unit of `Over (Spec k)`. It is $\operatorname{Spec}k$ with the identity map, so a morphism from it to $X$ is a section of $X$.
- `Spec (.of k)` and `Spec ⟨k⟩` both mean $\operatorname{Spec}$ of the commutative ring $k$ viewed as an object of `CommRingCat`.
- $s\rightsquigarrow t$ is specialization of points: $t$ lies in the closure of $s$.
- `closedPoint k` is the unique point of $\operatorname{Spec}k$ for a field $k$.
- "Point of a morphism $\operatorname{Spec}K\to X$" means the image of that unique point.

Universes: in D1–D3, `k` lives in an arbitrary universe, and the schemes are in the matching universe. Wherever the statement says `Type` (not `Type*`) for a ring, field, index type or indexing set, it must lie in `Type` (universe 0). This applies to `k` in D5, D12 and D13, and to the indexing types $\kappa, Z, W, V, J$ in D4, D8 and D17–D21. In D11 the schemes are `Scheme.{0}`. Throughout, $\mathbb C$ is regarded as an object of `CommRingCat`. Nothing is marked `noncomputable`, and all declarations are lemmas or instances, apart from the Prop-valued definition D13.

---

## D1. `New.exists_section_mem`

Let $k$ be an algebraically closed field and $X$ a scheme. Let $s : X\to\operatorname{Spec}k$ be locally of finite type, and let $S\subseteq X$ be a locally closed subset which is nonempty. Then there is $x:\operatorname{Spec}k\to X$ with $x\circ s=\mathrm{id}$ and with the point of $x$ lying in $S$.

Proof.
1. $X$ is a Jacobson space, since it is locally of finite type over a field (`LocallyOfFiniteType.jacobsonSpace`).
2. In a Jacobson space a nonempty locally closed set contains a closed point $x$ (`nonempty_inter_closedPoints`).
3. Take the section `pointOfClosedPoint s x hx` attached to this closed point. It satisfies `pointOfClosedPoint_comp`, i.e. it is a section of $s$.
4. Its point lies in $S$ because its image is the chosen $x$.

## D2. `New.exists_point_mem`

Let $k$ be an algebraically closed field and $X$ an object of `Over (Spec k)` whose structure map is locally of finite type. Let $S\subseteq X.\mathrm{left}$ be locally closed and nonempty. Then there is a morphism $x:\mathbb 1\to X$ in `Over (Spec k)`, i.e. a section, such that the point of $x.\mathrm{left}$ lies in $S$.

Proof. Apply D1 to `X.hom` and $S$. The section obtained, together with the proof that it is a section, is packaged as a morphism in `Over` by `homMk`.

## D3. `New.exists_point_over`

Let $k$ be an algebraically closed field, $X, S$ schemes, and $f:X\to S$ locally of finite type. Let $t:\operatorname{Spec}k\to S$ be such that $t(\text{closed point})\in\operatorname{range}f$. Then there is $y:\operatorname{Spec}k\to X$ with $y\circ f=t$.

Proof.
1. Form the pullback $X\times_S\operatorname{Spec}k$, with projections `fst f t` and `snd f t`.
2. By `range_snd`, the closed point of $\operatorname{Spec}k$ lies in the range of `snd f t`, which gives a point $q$ of the pullback.
3. `snd f t` is locally of finite type, so apply D1 to it with $S=$ the whole space, which is open and hence locally closed, and nonempty because it contains $q$. This gives a section $x$ of `snd f t`.
4. Put $y = x\circ\mathrm{fst}$. Then $y\circ f = x\circ\mathrm{snd}\circ$ (via the pullback square condition) $=t$, because $x$ is a section.

## D4. `New.IsDenseFamily.of_fibres`

Let $A,S$ be schemes. Let $\kappa,Z$ be types in `Type`. Let $\eta:\kappa\to(\operatorname{Spec}\mathbb C\to S)$ be a dense family (`IsDenseFamily`, meaning the points of the maps $\eta_i$ form a dense subset). Let $f:A\to S$ be smooth, and let $\xi:Z\to(\operatorname{Spec}\mathbb C\to A)$.

Hypothesis: for every $i\in\kappa$ and every $y:\operatorname{Spec}\mathbb C\to A$ with $y\circ f=\eta_i$, there is $z$ with $\xi_z=y$.

Conclusion: $\xi$ is a dense family.

Proof.
1. $f$ is an open map, being smooth. So the preimage under $f$ of the dense set of points of $\eta$ is dense.
2. It therefore suffices to show that each point $x$ of this preimage lies in the closure of the set of points of $\xi$. Say $f(x)$ is the point of $\eta_i$.
3. Take an open neighbourhood $U$ of $x$, regarded as the open subscheme $V$.
4. Apply D3 to $V.\iota\circ f$, using that $f(x)$ is the point of $\eta_i$. This gives $y:\operatorname{Spec}\mathbb C\to V$ with $y\circ V.\iota\circ f=\eta_i$.
5. The hypothesis, applied to $y\circ V.\iota$, gives $z$ with $\xi_z=y\circ V.\iota$.
6. The point of $\xi_z$ lies in $U$, so every neighbourhood of $x$ meets the points of $\xi$.

## D5. `New.AddObj.property_of_isOpenImmersion`

Let $k$ be an algebraically closed field in `Type`, $X$ a scheme, and $s:X\to\operatorname{Spec}k$ locally of finite type. Let $P$ be a property of morphisms of schemes, and let $Q$ be a property of ring homomorphisms between commutative rings in `Type`. Assume `HasRingHomProperty P Q`. Let `grp` be a commutative group object structure `AddObj (Over.mk s)`; it is an explicit argument. Let $Y$ be a scheme and $i:Y\to X$ an open immersion, with $Y$ nonempty. Assume $P(i\circ s)$. Then $P(s)$.

Proof.
1. Let $Pt$ be the set of sections $\mathbb 1\to \mathrm{Over.mk}\,s$ and $c$ the point of $\operatorname{Spec}k$.
2. By D2 applied to the locally closed range of $i$, which is nonempty, there is a section $y$ whose point lies in the range of $i$, say $y(c)=i(a)$.
3. For each section $z$, let $t_z = i\circ(\text{translation by }z).\mathrm{left}:Y\to X$. This is an open immersion, since translation is an isomorphism.
4. Let $U=\bigcup_z \operatorname{range}(t_z)$, an open set.
5. Claim: the $t_z$ jointly cover $X$. Suppose $x\notin U$. D2 applied to the closed, hence locally closed, nonempty complement of $U$ gives a section $z$ whose point lies in $U^c$. Now $y\circ\text{translation}(z-y)=z$, so the translation by $z-y$ sends $i(a)=y(c)$ to $z(c)$. Thus $z(c)\in\operatorname{range}t_{z-y}\subseteq U$, a contradiction.
6. Hence the family $(t_z)$ is an open cover of $X$.
7. By Zariski-locality of $P$ at the source (`IsZariskiLocalAtSource.of_openCover`), it suffices to check $P(t_z\circ s)$ for each $z$.
8. Since translation is a morphism over $\operatorname{Spec}k$, $t_z\circ s=i\circ s$, and this satisfies $P$ by hypothesis.

## D6. `New.exists_isStandardSmoothOfRelativeDimension`

Let $R,T$ be commutative rings in `Type` and $\varphi:R\to T$ a ring homomorphism which is standard smooth. Then there is $n\in\mathbb N$ such that $\varphi$ is standard smooth of relative dimension $n$.

Proof. Regard $T$ as an $R$-algebra via $\varphi$. Unpack standard smoothness into index types $\iota,\sigma$ with finiteness data and a standard smooth presentation $P$. Take $n=P.\mathrm{dimension}$; the same data witnesses relative dimension $n$.

## D7. `New.smoothOfRelativeDimension_fromSpec_comp`

Let $X,S$ be schemes and $f:X\to S$. Let $U\subseteq S$ and $V\subseteq X$ be affine opens with $V\le f^{-1}U$ (proof `hVU`). Let $n\in\mathbb N$, and assume the ring map $f.\mathrm{appLE}\,U\,V\,hVU:\Gamma(S,U)\to\Gamma(X,V)$ is standard smooth of relative dimension $n$. Then $hV.\mathrm{fromSpec}\circ f$ is smooth of relative dimension $n$, where $hV.\mathrm{fromSpec}:\operatorname{Spec}\Gamma(X,V)\to X$.

Proof.
1. Rewrite $hV.\mathrm{fromSpec}\circ f$ as $\operatorname{Spec}(f.\mathrm{appLE})\circ hU.\mathrm{fromSpec}$ (lemma `SpecMap_appLE_fromSpec`).
2. $\operatorname{Spec}(f.\mathrm{appLE})$ is smooth of relative dimension $n$. This holds because the ring-hom property is local, and being standard smooth of relative dimension $n$ respects isomorphisms.
3. `hU.fromSpec` is an open immersion, hence smooth of relative dimension $0$.
4. Compose, using `smoothOfRelativeDimension_comp n 0`.

## D8. `New.AddObj.smoothOfRelativeDimension_of_fibres`

Let $S$ be a scheme, $\kappa$ a type in `Type`, $g\in\mathbb N$, and $A$ an object of `Over S` that is an abelian scheme (`IsAbelianScheme A`). Let $\eta:\kappa\to(\operatorname{Spec}\mathbb C\to S)$, and for each $i$ let $y_i:\mathrm{Over.mk}(\eta_i)\to A$ in `Over S`.

Hypotheses:
- (`hy`) The family of underlying maps $(y_i).\mathrm{left}:\operatorname{Spec}\mathbb C\to A.\mathrm{left}$ is a dense family.
- (`h_dim`) For all $i$ and all $n$, if `snd A.hom (η i)` is smooth of relative dimension $n$, then $n=g$.

Conclusion: `A.hom` is smooth of relative dimension $g$.

Proof.
1. The structure `SmoothOfRelativeDimension` is checked at each point $x$ of $A.\mathrm{left}$. Since `A.hom` is smooth, there are affine opens $U\subseteq S$ and $V\subseteq A.\mathrm{left}$ with $x\in V\le A.\mathrm{hom}^{-1}U$ and with the ring map standard smooth.
2. By D6 this map is standard smooth of some relative dimension $n$.
3. By density (`hy`), pick $i$ such that the point of $(y_i).\mathrm{left}$ lies in $V$.
4. It suffices to show that `snd A.hom (η i)` is smooth of relative dimension $n$. Then `h_dim` gives $n=g$, and the same data witnesses relative dimension $g$ at $x$.
5. Set $\pi=\mathrm{fst}:A\times_S\operatorname{Spec}\mathbb C\to A$, and $j=\mathrm{snd}(hV.\mathrm{fromSpec},\pi)$. This is the open immersion of the pullback of $\operatorname{Spec}\Gamma(V)\to A$ along $\pi$ into $A\times_S\operatorname{Spec}\mathbb C$.
6. The map $p=\mathrm{lift}((y_i).\mathrm{left},\mathrm{id})$ is a $\mathbb C$-point of $A\times_S\operatorname{Spec}\mathbb C$. Its point lies in the range of $j$, since the range of `hV.fromSpec` is $V$.
7. Apply D5 to the abelian group object structure `pullbackAddObj (η i)` on the pullback of $A$ along $\eta_i$, with the morphism `snd A.hom (η i)` over $\operatorname{Spec}\mathbb C$, the open immersion $j$, and $P=$ "smooth of relative dimension $n$".
8. It remains to see that $j\circ\mathrm{snd}$ is smooth of relative dimension $n$. This composite sits in a pasted pullback square over $hV.\mathrm{fromSpec}\circ A.\mathrm{hom}$ and $\eta_i$. By D7 the map $hV.\mathrm{fromSpec}\circ A.\mathrm{hom}$ is smooth of relative dimension $n$, and stability under base change finishes.

## D9. `New.Variety.isReduced_of_algebra_etale`

Let $A,B$ be commutative rings with $A$ a domain. Let $B$ be an $A$-algebra that is étale. Then $B$ is reduced.

Proof.
1. Let $K=\operatorname{Frac}(A)$.
2. $K\otimes_A B$ is reduced, being formally unramified over the field $K$.
3. $B$ embeds into $K\otimes_A B$ via `includeRight`, which is injective since $A\to K$ is injective.
4. A subring of a reduced ring is reduced.

## D10. `New.Variety.isReduced_of_etale`

Let $A,B$ be commutative rings with $A$ a domain. Let an algebra structure `alg` on $B$ over $A$ be given as an implicit argument. Assume `h_etale`, that this algebra is étale. Then $B$ is reduced.

Proof. Immediate from D9.

## D11. `New.Variety.instGeometricallyReducedOfSmooth_lib`

Instance. For schemes $X,Y$ in `Scheme.{0}` and $s:X\to Y$ smooth, $s$ is `GeometricallyReduced`.

Proof.
1. Geometric reducedness unfolds to the following. For every field $K$ and $y:\operatorname{Spec}K\to Y$, and every pullback square with corner $Z$ and map $t:Z\to\operatorname{Spec}K$, $Z$ is reduced.
2. $t$ is smooth, by base change.
3. $Z$ is reduced iff all its stalks are reduced (`isReduced_of_isReduced_stalk`).
4. For $x\in Z$, `Smooth.exists_isStandardSmooth` gives an open $U$ of $\operatorname{Spec}K$ and an affine open $V\ni x$ of $Z$ with the ring map standard smooth. $U$ is nonempty since it contains $t(x)$.
5. By `exists_etale_mvPolynomial` there is an étale map $g$ from a polynomial ring over $\Gamma(U)$ to $\Gamma(V)$. $\Gamma(U)$ is a domain, hence so is the polynomial ring.
6. By D10, $\Gamma(Z,V)$ is reduced.
7. The stalk at $x$ is a localization of $\Gamma(Z,V)$ at a prime, so it is reduced by `isReduced_localizationPreserves`.

## D12. `New.Variety.instIsIntegralLeftSchemeOfIsAlgClosedOfIsAbelianScheme`

Instance. Let $k$ be an algebraically closed field in `Type` and $A$ an object of `Over (Spec k)` that is an abelian scheme. Then $A.\mathrm{left}$ is integral.

Proof.
1. $A.\mathrm{left}$ is reduced, because `A.hom` is smooth (hence geometrically reduced by D11 and flat) and $\operatorname{Spec}k$ is locally Noetherian. This uses `GeometricallyReduced.isReduced_of_flat_of_isLocallyNoetherian`.
2. $A.\mathrm{left}$ is locally Noetherian, being locally of finite type over a field. It is quasi-compact, since `A.hom` is proper and hence universally closed. So it is Noetherian, and it has finitely many irreducible components.
3. Let $P$ be the set of sections $\mathbb 1\to A$. It acts additively on the set of irreducible components by $g\cdot C=((\text{translation }g).\mathrm{left})^{-1}(C)$. Translations are open embeddings, so preimages of components are components.
4. Let $G$ be the kernel of the homomorphism from $P$ to the permutations of the components. It has finite index $m$, since the set of components is finite.
5. Let $C$ be the irreducible component of the point of the zero section.
6. Claim: $C$ is all of $A.\mathrm{left}$. Suppose not.
   - Multiplication by $m$ is surjective, by the abelian scheme axiom, as $m\ne0$.
   - The preimage under multiplication by $m$ of the open set $C^c$ is open and nonempty. D2 gives a section $x$ whose point lies in it.
   - $m\cdot x\in G$, so translation by $m\cdot x$ preserves $C$. Hence the point of $0\circ\text{translation}(m\cdot x)$ lies in $C$.
   - But $0\circ\text{translation}(m\cdot x)=x\circ(m\cdot\mathrm{id}_A)$, whose point lies outside $C$. This is a contradiction.
7. So the space is irreducible. An irreducible reduced scheme is integral.

## D13. `New.Variety.AllSpecializeTo`

Definition, taking values in `Prop`. Parameters:
- $S$, a scheme (explicit);
- $Q$, an explicit predicate which, for each field $k$ in `Type` (with implicit $k$ and the `Field` instance), assigns a proposition to each morphism $\operatorname{Spec}k\to S$.

The definition: for every point $s$ of $S$ there exist
- a type $k$ in `Type`,
- a field structure on $k$,
- a proof that $k$ is algebraically closed, and
- a morphism $t:\operatorname{Spec}k\to S$,

such that $s\rightsquigarrow t(\text{closed point of }k)$ and $Q(t)$.

## D14. `instFlatFromSpecStalk_lib`

Instance. For a scheme $Z$ and a point $s$ of $Z$, the canonical morphism $Z.\mathrm{fromSpecStalk}(s):\operatorname{Spec}\mathcal O_{Z,s}\to Z$ is flat.

Proof.
1. Choose an affine open $U\ni s$. The stalk is a localization of $\Gamma(Z,U)$ at the prime corresponding to $s$.
2. Hence $\operatorname{Spec}$ of the germ map $\Gamma(Z,U)\to\mathcal O_{Z,s}$ is flat, because localization is flat (`IsLocalization.flat`).
3. `fromSpecStalk` equals `Spec.map germ` followed by `hU.fromSpec`, which is an open immersion and hence flat. The composite of flat morphisms is flat, which is the instance.

## D15. `New.stalkMap_injective_of_flat`

Let $q:X\to Y$ be a flat morphism of schemes and $x\in X$. Then $q.\mathrm{stalkMap}\,x:\mathcal O_{Y,q(x)}\to\mathcal O_{X,x}$ is injective.

Proof.
1. The stalk map of a flat morphism is a flat ring homomorphism (`Flat.stalkMap`), and it is a local homomorphism.
2. A flat local ring homomorphism is faithfully flat (`Module.FaithfullyFlat.of_flat_of_isLocalHom`).
3. A faithfully flat ring homomorphism is injective.

## D16. `New.eventually_specializes_of_finite`

Let $T$ be a topological space, $C\subseteq T$ finite, and $s\in T$. Then eventually in $\mathrm{nhds}(s)$, i.e. for all $t$ in some neighbourhood of $s$: if $t\in C$ then $t\rightsquigarrow s$.

Proof.
1. It suffices to show that eventually, for all $c\in C$, $t=c$ implies $c\rightsquigarrow s$.
2. Since $C$ is finite, "eventually for all $c\in C$" can be interchanged with the quantifier: it suffices to treat each $c$ separately.
3. For fixed $c$, by `eventually_imp_distrib_right` it suffices to show the following. If $t=c$ holds frequently near $s$, then $c\rightsquigarrow s$. In that case $s$ lies in the closure of $\{c\}$, which is equivalent to specialization.

## D17. `New.isSeparatingFamily_stalk`

Let $S$ be a reduced scheme, $W$ a type in `Type`, $A$ a reduced scheme, $z:A\to S$, and $x:W\to(\operatorname{Spec}\mathbb C\to A)$.

Hypotheses (in order):
- `h_dense`: $x$ is a dense family;
- `h_finite`: the set $\{x_w\circ z: w\in W\}$ is finite;
- a point $s$ of $S$ (explicit).

Conclusion: the family indexed by the type $Z=\Sigma'(w:W)(\psi:\mathcal O_{S,s}\to\mathbb C),\ \operatorname{Spec}\psi\circ S.\mathrm{fromSpecStalk}(s)=x_w\circ z$ is a separating family (`IsSeparatingFamily`) of points of $P=A\times_S\operatorname{Spec}\mathcal O_{S,s}$, namely $\langle w,\psi,h\rangle\mapsto\mathrm{lift}(x_w,\operatorname{Spec}\psi,h^{-1})$. Here $P=\mathrm{pullback}(z,S.\mathrm{fromSpecStalk}(s))$, and the lift is a map $\operatorname{Spec}\mathbb C\to P$.

Proof.
1. Let $\pi=\mathrm{fst}:P\to A$. $P$ is reduced, since the stalk map of $\pi$ at $y$ is an isomorphism $\mathcal O_{A,\pi y}\cong\mathcal O_{P,y}$. It is injective by D15, applied to $\pi$, which is flat, being a base change of the flat `fromSpecStalk` (D14). It is surjective by the standard stalk-surjectivity lemma for $\pi$. Since $A$ is reduced, the stalks of $P$ are reduced, and so $P$ is reduced.
2. For density, since $\pi$ is an embedding it suffices to show each $\pi(y)$ is in the closure of the $\pi$-images of the points of the family.
3. Let $C$ be the finite set of points of $x_w\circ z$. Then $z(\pi y)\rightsquigarrow s$, since $y$ maps into the pullback with $\operatorname{Spec}\mathcal O_{S,s}$, whose range is the set of generalizations of $s$.
4. By D16 and continuity of $z$, near $\pi(y)$: if $z(a)\in C$ then $z(a)\rightsquigarrow s$.
5. By density of $x$, the points of $x_w$ are frequently near $\pi(y)$. So there are points of the family, near $\pi(y)$, of the form $x_w(c)$ with $z(x_w(c))\rightsquigarrow s$.
6. For such $w$, define $\psi$ as the specialization stalk map $\mathcal O_{S,s}\to\mathcal O_{S,(x_w\circ z)(c)}$ composed with `stalkClosedPointTo`, which maps to $\mathbb C$. It satisfies the factorization condition.
7. The corresponding point of the family projects to $x_w(c)$ under $\pi$, so $x_w(c)$ lies in the image of the family. Hence $\pi(y)$ is in the closure.

## D18. `New.stalk_eq_zero_of_forall_factor`

Let $S$ be a reduced scheme, $J$ a finite type in `Type`, $\xi:J\to(\operatorname{Spec}\mathbb C\to S)$ a dense family, $x\in S$, and $a\in\mathcal O_{S,x}$.

Hypothesis: for all $i\in J$ and all ring maps $\psi:\mathcal O_{S,x}\to\mathbb C$ with $\operatorname{Spec}\psi\circ S.\mathrm{fromSpecStalk}(x)=\xi_i$, we have $\psi(a)=0$.

Conclusion: $a=0$.

Proof.
1. Let $q=\mathrm{snd}:\mathrm{pullback}(\mathrm{id}_S,S.\mathrm{fromSpecStalk}(x))\to\operatorname{Spec}\mathcal O_{S,x}$.
2. Let $f$ be the function on points sending $y:\operatorname{Spec}A\to\mathrm{pullback}$ to the image of $a$ under the ring map $\mathcal O_{S,x}\to A$ corresponding to $y\circ q$. It is regular on $\top$.
3. Show that $f$ agrees at the point $q^{-1}$ with the zero section function $\mathrm{ofSection}\,0$. For this, use `IsSeparatingFamily.pointFn_ext` with the separating family of D17, taken with $z=\mathrm{id}_S$, $W=J$, finite range, and the point $x$. The agreement on the family points reduces to the hypothesis (using `pullback.lift_snd`).
4. Evaluating at $q^{-1}$ gives $a=0$.

## D19. `New.stalk_eq_zero_of_dense`

Same assumptions as D18 on $S,J,\xi,x,a$. The hypothesis is phrased through the $\Sigma'$-type: for every $p=\langle i,\psi,h\rangle$ with $\operatorname{Spec}\psi\circ S.\mathrm{fromSpecStalk}(x)=\xi_i$, we have $\psi(a)=0$, where $\psi$ is the second component of $p$ and its first component is $p.\mathrm{snd}.\mathrm{fst}$. Conclusion: $a=0$.

Proof. Direct application of D18, packing $(i,\psi,h)$ into the sigma type.

## D20. `New.dense_smoothLocus_of_isDenseFamily`

Let $S$ be a reduced, locally Noetherian scheme. Let $J$ be a finite type in `Type` and $\xi:J\to(\operatorname{Spec}\mathbb C\to S)$ a dense family. Let $X$ be a scheme which is reduced and locally Noetherian, and let $f:X\to S$ be locally of finite type and flat. Then the smooth locus of $f$ is dense in $X$ (as a subset).

Proof.
1. The generic points of the irreducible components of $X$ have closure all of $X$, so it suffices to show each such point $a$ lies in the smooth locus.
2. The stalk $\mathcal O_{X,a}$ is a field, since $X$ is reduced and the closure of $a$ is an irreducible component. Since $f$ is flat, the stalk map is injective (D15) and local, so $\mathcal O_{S,f(a)}$ is also a field.
3. There exists a ring map $\psi:\mathcal O_{S,f(a)}\to\mathbb C$. Otherwise the hypothesis of D18 with $a=1$ would hold vacuously, forcing $1=0$ in this stalk.
4. $\psi$ forces the field $\mathcal O_{S,f(a)}$ to have characteristic zero, so it is perfect.
5. The stalk map is essentially of finite type, since $f$ is locally of finite type.
6. An essentially finite type algebra over a perfect field that is itself a field is formally smooth (`Algebra.FormallySmooth.of_perfectField`).
7. Therefore $a$ is in the smooth locus.

## D21. `New.IsSeparatingFamily.prod`

Let $S$ be a reduced, locally Noetherian scheme. Let $A,B$ be objects of `Over S` whose structure maps are locally of finite type and flat. Let $V,W,J$ be types in `Type`, with $J$ finite. Let $\xi:J\to(\operatorname{Spec}\mathbb C\to S)$ and $\eta:W\to(\operatorname{Spec}\mathbb C\to S)$. Let $y_w:\mathrm{Over.mk}(\eta_w)\to B$, and let $e_{w,v}:\mathrm{Over.mk}(\eta_w)\to A$ for $w\in W$, $v\in V$.

Hypotheses, in order:
- `hy`: the family $(y_w).\mathrm{left}$ is a separating family;
- `hξ`: $\xi$ is a dense family;
- `h_red`: $A.\mathrm{left}$ is reduced;
- `he`: for each $w$, the family over $v\in V$ given by $\mathrm{lift}((e_{w,v}).\mathrm{left},\mathrm{id},(e_{w,v}).w):\operatorname{Spec}\mathbb C\to A\times_S\operatorname{Spec}\mathbb C$ (pullback of $A.\mathrm{hom}$ and $\eta_w$) is a dense family.

Conclusion: the family indexed by $W\times V$ sending $(w,v)$ to $(\mathrm{lift}(e_{w,v},y_w)).\mathrm{left}:\operatorname{Spec}\mathbb C\to(A\otimes B).\mathrm{left}$ is a separating family. Here $A\otimes B$ is the product over $S$, and the lift is the induced morphism into it.

Proof.
1. From `hy`, $B.\mathrm{left}$ is reduced and the points of $y$ are dense in $B.\mathrm{left}$. Both $A.\mathrm{left}$ and $B.\mathrm{left}$ are locally Noetherian.
2. Let $j:\mathrm{smoothLocus}(A.\mathrm{hom})\to A.\mathrm{left}$ be the open subscheme inclusion. Then $j\circ A.\mathrm{hom}$ is smooth.
3. By D20 applied to $A.\mathrm{hom}$ and $\xi$, the smooth locus is dense. So $j$ is dominant, and hence scheme-theoretically dominant since $A$ is reduced.
4. Let $j':\mathrm{pullback}(j\circ A.\mathrm{hom},B.\mathrm{hom})\to\mathrm{pullback}(A.\mathrm{hom},B.\mathrm{hom})$ be the base change of $j$ along $\mathrm{fst}$, composed with the pullback iso. The source of $j'$ is reduced, the lemma `isReduced j'` applies, and so $A\times_SB$ is reduced. This is the first component of `IsSeparatingFamily`.
5. For density it suffices to show that the points of the family are dense, via `.of_closure`.
6. The points of $y$ are dense in $B.\mathrm{left}$ and `snd` is an open map. So the preimage under $\mathrm{snd}$ of the points of $y$ is dense. It suffices to show each point $t$ in this preimage, with $\mathrm{snd}(t)=y_w(c)$, lies in the closure of the family.
7. Such $t$ lies in the range of $(A\triangleleft y_w).\mathrm{left}$, say $t=(A\triangleleft y_w)(u)$ with $u$ in the pullback of $A.\mathrm{hom}$ and $\eta_w$.
8. By `he w`, $u$ is in the closure of the points of the lifts of $e_{w,v}$. The map $A\triangleleft y_w$ is continuous, so $t$ lies in the closure of the images of those points.
9. The image of the lift of $e_{w,v}$ under $A\triangleleft y_w$ is $\mathrm{lift}(e_{w,v},y_w)$, whose point is the family point at $(w,v)$. Hence $t$ lies in the closure of the family.
