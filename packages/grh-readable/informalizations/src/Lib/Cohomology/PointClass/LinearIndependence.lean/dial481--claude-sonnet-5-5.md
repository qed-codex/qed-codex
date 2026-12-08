---
module: "src/Lib/Cohomology/PointClass/LinearIndependence.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "fcd844eadeadc9e9017ce0ded92c5a9d11c57ada73832876fc5f3a1590c0864e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 4, "verified": 6, "wrong": 9}
---

# Account of the module

## Setting

- Everything lies in the namespace `New.Variety`. Many namespaces are opened. Two local instances are in force: one makes a fraction field an algebra over a subring (`FractionRing.liftAlgebra`), and one makes separable algebraic extensions formally étale (`FormallyEtale.of_isSeparable`).
- Nothing is a computable definition. The two structures (D1, D6) are `Prop`-valued, and all other declarations are theorems.
- Standing data and conventions:
  - $k$ is a field in `Type`.
  - $R$ is an object of `CommRingCat`, and $k$ carries an $R$-algebra structure.
  - $Y$ is an object of `Over (Spec R)`.
  - $\iota$ is a finite index type in `Type`.
  - $L$ is a `LineBundle Y.left ι`. In most statements the assumption that $L$ is a projective embedding of $Y$ over $\operatorname{Spec} R$ (`L.IsProjEmbedding Y.hom`) is supplied as an instance.
  - $X_Y$ denotes `algPointsOf k R Y`, the functor of points $\mathrm{CommAlg}_k\to \mathrm{Type}\,1$. Here $\mathrm{CommAlg}_k$ is the category of small commutative $k$-algebras, whose objects live in `Type 1`.
  - `PointsIn Y A` is the set of $A$-points of $Y$, and $\mathbf k$ denotes `of k k`, the algebra $k$ as an object.
  - Whenever a field $F$ occurs, it is a field in `Type` with a $k$-algebra structure.
- $\Lambda:\mathrm{Fin}(n+1)\to \mathrm{homogeneousSubmodule}\ \iota\ k\ 1$ is a tuple of linear forms in $k[x_i : i\in\iota]$, and $\mathrm{ev}_\Lambda(v)_j=\Lambda_j(v)$ is `evalForms`.
- `IsHomogeneousSolution k g v` means that every homogeneous polynomial over $k$ vanishing at $g$ also vanishes at $v$. The tuples $g,v$ may have entries in different $k$-algebras.

---

## D1. `New.Variety.IsGenericChart` (structure in `Prop`)

**Parameters.**
- Implicit: $k$, $R$ with the algebra structure on $k$, $Y$, $d\in\mathbb N$, finite $\iota$.
- Explicit: $L$ and a point $z\in Y(\mathbf k)$.
- Explicit: a chart $c$ of dimension $d$ of $X_Y$ (`EtaleChart d`).
- Implicit: a field $F$.
- Explicit: a morphism $\kappa:c.\mathrm{coordRing}\to \mathrm{of}\,k\,F$ in $\mathrm{CommAlg}_k$ and $w:\iota\to c.\mathrm{coordRing}$.
- Implicit: $n$.
- Explicit: $\Lambda:\mathrm{Fin}(n+1)\to$ degree-one forms, and $v:\iota\to k$.

**Fields**, all propositions, in order:
1. `injective`: $\kappa$ is injective.
2. `isCoordsWithUnit_point`: $w$ is a vector of homogeneous coordinates for $L$ of the chart point $c.\mathrm{point}$, with some entry a unit (`IsCoordsWithUnit`).
3. `evalForms_zero`: $\Lambda_0(w)=1$.
4. `isNoetherNormalization`: $\Lambda$ is a Noether normalisation of $\kappa\circ w$ (`IsNoetherNormalization`).
5. `isCoordsWithUnit_z`: $v$ is a unit-containing coordinate vector for $z$.
6. `isHomogeneousSolution`: $v$ is a homogeneous solution relative to $\kappa\circ w$.

---

## D2. `New.Variety.exists_generic_chart` (theorem)

**Hypotheses.**
- $k$ is a field of characteristic zero, with $R$, $Y$, $d$ as in the Setting.
- $X_Y$ has an atlas of dimension $d$ (instance `HasAtlas d`).
- $\iota$ is finite, $L$ is a projective embedding (instance), and $z\in Y(\mathbf k)$.

**Conclusion.** There exist a chart $c$ of dimension $d$ of $X_Y$, a field $F$ over $k$, a map $\kappa:c.\mathrm{coordRing}\to F$, a family $w$ in the coordinate ring, an integer $n$, forms $\Lambda_0,\dots,\Lambda_n$, and $v:\iota\to k$, such that `IsGenericChart L z c κ w Λ v` holds.

**Proof.**
1. `exists_chart_coords` gives a chart $a$, a map $\zeta:a.\mathrm{coordRing}\to k$ and coordinates $w_0$. They satisfy $z=\zeta_*(a.\mathrm{point})$, and $w_0$ is unit-containing homogeneous coordinates for $a.\mathrm{point}$.
2. The ring $a.\mathrm{coordRing}$ is reduced (`isReduced_of_etale`) and Noetherian, being of finite type over $k$. The kernel of $\zeta$ is prime.
3. Pick a minimal prime $\mathfrak q$ of the zero ideal contained in $\ker\zeta$. It has the form $\mathrm{Ann}(\gamma)$ for some $\gamma$.
4. Let $\psi:a.\mathrm{coordRing}\to \mathrm{Frac}(A/\mathfrak q)=\mathfrak q.\mathrm{ResidueField}$ be the residue map. Then $\psi(x)=0\iff x\gamma=0$.
5. Some $w_0(i)$ is a unit, so $\psi\circ w_0\ne 0$. By `exists_isNoetherNormalization` there are $n$ and $\Lambda$ with $\Lambda_0(\psi w_0)\neq0$, such that $\Lambda$ is a Noether normalisation of $u\cdot(\psi\circ w_0)$ for every unit $u$ of the residue field.
6. Put $\beta=\gamma\cdot\Lambda_0(w_0)$. Then $\psi(\beta)$ is a unit. So $\psi$ factors as the localisation map $\mathrm{toAway}\,\beta$ followed by a map $\kappa$ out of $A[1/\beta]$ (`exists_toAway_comp_iff`).
7. $\kappa$ is injective. The element $\gamma$ becomes a unit in $A[1/\beta]$. If $\kappa(r)=0$ then $r\gamma=0$, so $r=0$ in the localisation (`injective_of_map_algebraMap_zero`).
8. Let $u$ be the unit of $A[1/\beta]$ given by the image of $\Lambda_0(w_0)$, and set $w=u^{-1}\cdot(\mathrm{toAway}\circ w_0)$.
   - By `IsCoordsWithUnit.map_unit_smul`, $w$ gives unit-containing coordinates of the point of the chart `a.away β`.
   - By `evalForms_smul` and `evalForms_map`, $\Lambda_0(w)=1$.
9. Compare $\kappa\circ w$ with $\kappa\circ\mathrm{toAway}\circ w_0$. `exists_unit_smul_eq` gives a unit $t$ of the residue field relating them. So $\Lambda$ is a Noether normalisation of $\kappa\circ w$, being a unit rescaling of the case in step 5.
10. The vector $\kappa\circ\mathrm{toAway}\circ w_0$ is a homogeneous solution relative to $\kappa\circ w$, by `IsHomogeneousSolution.smul` and `refl`. Applying `IsHomogeneousSolution.of_ker` along $\ker\psi\le\ker\zeta$, the vector $\zeta\circ w_0$ is also one.
11. The required data are: chart `a.away β`, $F=$ residue field of $\mathfrak q$, $\kappa$, $w$, $n$, $\Lambda$, and $v=\zeta\circ w_0$. The unit-containing property of $v$ for $z$ comes from `IsCoordsWithUnit.comp`.

---

## D3. `New.Variety.injective_aeval_of_isNoetherNormalization` (theorem)

**Hypotheses.**
- $k$ a field; $A$ a commutative ring and $k$-algebra; $F$ a field and $k$-algebra; $\iota$ arbitrary; $n\in\mathbb N$.
- An algebra map $\kappa:A\to F$ over $k$, a family $w:\iota\to A$, and forms $\Lambda_0,\dots,\Lambda_n$.
- $\Lambda_0(w)=1$.
- $\Lambda$ is a Noether normalisation of $\kappa\circ w$.

**Conclusion.** The $k$-algebra map $k[x_1,\dots,x_n]\to A$ sending $x_i\mapsto\Lambda_i(w)$ (for $i=1,\dots,n$) is injective.

**Proof.**
1. Reformulate as algebraic independence and take $P$ in the kernel.
2. Apply `exists_homogenization` to the degree-one polynomial $x_0$ and to $P$ with variables shifted by one. This gives a homogeneous $G$ in $n+1$ variables, of the same total degree as $P$, such that any algebra map sending $x_0$ to $1$ agrees on $G$ and on the shifted $P$.
3. Using `evalForms_map`, $\Lambda_0(w)=1$ and $P(\Lambda_\bullet(w))=0$, deduce that $G$ vanishes at the tuple $\mathrm{ev}_\Lambda(\kappa\circ w)$.
4. The first clause of `IsNoetherNormalization` says that these values admit no nonzero homogeneous relation; that is, the variables are a homogeneous solution relative to them. Applied to $G$ and then pushed along $x_0\mapsto 1,\ x_i\mapsto x_i$, this gives $P=0$.

---

## D4. `New.Variety.exists_fibre_mem_of_isOpenSubfunctor` (theorem)

**Hypotheses.**
- $k$ a field of characteristic zero, with $R,Y,\iota,L$ as in the Setting (finite $\iota$, projective embedding).
- $A$ an object of $\mathrm{CommAlg}_k$, a field $F$, and an injective $\kappa:A\to F$.
- $w:\iota\to A$, $n$, forms $\Lambda_i$, with $\Lambda_0(w)=1$.
- `h_root`: for every nonzero $r\in A$ there is a polynomial $P$ over $k[x_1,\dots,x_n]$ such that $P(0)\ne0$ (constant coefficient nonzero) and $P(r)=0$, where $r$ is evaluated through the map $x_i\mapsto\Lambda_i(w)$.
- An $F$-point $\eta$ of $Y$ whose coordinates are $\kappa\circ w$, unit-containing.
- An open subfunctor $V$ of $X_Y$ with $\eta\in V(F)$.

**Conclusion.** There is $q\in k^n$ such that for every field $K$ over $k$, every $x\in Y(K)$ and every $v:\iota\to K$ satisfying the following three conditions, we have $x\in V(K)$:
- $v$ is a homogeneous solution relative to $\kappa\circ w$;
- $\mathrm{ev}_\Lambda(v)=(1,q_1,\dots,q_n)$ (images in $K$);
- $v$ is unit-containing coordinates of $x$.

**Proof.**
1. `exists_mem_open_of_isUnit` for $\eta$ and $V$ gives $b$ with $b(\kappa\circ w)\ne0$. Moreover, for every homogeneous solution $w'$ with $b(w')$ a unit there is a point of $V$ with coordinates $w'$.
2. Injectivity of $\kappa$ gives $b(w)\ne0$. Then `h_root` gives $P$.
3. The constant coefficient $P(0)$ is a nonzero polynomial over $k$, an infinite field. So it does not vanish at some $q\in k^n$ (`MvPolynomial.funext`).
4. For $K,x,v$ as given, homogenise (`exists_homogenization`) the element $P(\Lambda_1,\dots,\Lambda_n)$ evaluated at $b$, with $\Lambda_0$ as the degree-one form. This yields homogeneous $G$ vanishing at $w$. Hence $G$ vanishes at $\kappa\circ w$ and at $v$.
5. If $b(v)=0$, then $G(v)=P(0)(q)\ne0$, a contradiction. So $b(v)\ne0$ is a unit in the field $K$.
6. Step 1 gives a point $x'\in V(K)$ with coordinates $v$. By `IsCoordsWithUnit.ext`, $x'=x$.

---

## D5. `New.Variety.EtaleChart.apply_mem_of_coords_mem` (theorem)

**Hypotheses.**
- $k,R,Y,d,\iota,L$ as in the Setting, with finite $\iota$ and projective-embedding instance.
- A chart $c$ of dimension $d$ of $X_Y$, a field $F$, a map $\kappa:c.\mathrm{coordRing}\to F$, and $w:\iota\to c.\mathrm{coordRing}$ giving unit-containing coordinates of $c.\mathrm{point}$.
- An intermediate field $M$ of $F/k$ with $\kappa(w_i)\in M$ for all $i$.
- An element $r\in c.\mathrm{coordRing}$.

**Conclusion.** $\kappa(r)\in M$.

**Proof.**
1. The vector $\kappa\circ w$ gives coordinates of $\kappa_*(c.\mathrm{point})$ (`IsCoordsWithUnit.comp`).
2. Apply `exists_mem_open_of_isUnit` to the open subfunctor $c.\mathrm{locus}$. This gives $b$ with $b(\kappa w)\neq 0$ and a lifting property.
3. View $\kappa\circ w$ as a vector $v$ with entries in $M$. Then $b(v)$ is a unit of the field $M$.
4. The lifting property gives a point of $c.\mathrm{locus}(M)$ with coordinates $v$, that is, $\varphi_*(c.\mathrm{point})$ for some $\varphi:c.\mathrm{coordRing}\to M$.
5. Injectivity of the chart plus `IsCoordsWithUnit.ext` shows $\varphi$ followed by the inclusion $M\subseteq F$ equals $\kappa$.
6. Hence $\kappa(r)=\varphi(r)\in M$.

---

## D6. `New.Variety.IsEtaleProjection` (structure in `Prop`)

**Parameters.**
- Implicit: $k,R,Y,\iota$ (finite), $F$.
- Explicit: $L$ and $g:\iota\to F$.
- Implicit: $n$.
- Explicit: $\Lambda:\mathrm{Fin}(n+1)\to$ degree-one forms.
- Explicit: a chart $U$ of dimension $n$ of $X_Y$, a family $w':\iota\to U.\mathrm{coordRing}$, and $q\in k^n$.

**Fields**, in order:
1. `isCoordsWithUnit`: $w'$ is unit-containing homogeneous coordinates for $U.\mathrm{point}$.
2. `isHomogeneousSolution`: $w'$ is a homogeneous solution relative to $g$.
3. `evalForms_zero`: $\Lambda_0(w')=1$.
4. `coordinate_eq`: the chart coordinates of $U$ are $j\mapsto\Lambda_{j+1}(w')$, $j=0,\dots,n-1$ (the tuple $\mathrm{ev}_\Lambda(w')$ with its first entry removed).
5. `mem_locus`: for every field $K$ over $k$, every $x\in Y(K)$ and every $v:\iota\to K$ that is a homogeneous solution relative to $g$, has $\mathrm{ev}_\Lambda(v)=(1,q)$, and is unit-containing coordinates of $x$, we have $x\in U.\mathrm{locus}(K)$.

---

## D7. `New.Variety.exists_etale_projection` (theorem)

**Hypotheses.**
- $k$ a field of characteristic zero; $R,Y,d,\iota,L$ as in the Setting.
- A chart $c$ of dimension $d$ of $X_Y$, a field $F$, a map $\kappa:c.\mathrm{coordRing}\to F$ that is injective, and $w:\iota\to c.\mathrm{coordRing}$.
- $n$ and forms $\Lambda$.
- $w$ gives unit-containing coordinates of $c.\mathrm{point}$.
- $\Lambda_0(w)=1$.
- $\Lambda$ is a Noether normalisation of $\kappa\circ w$.

**Conclusion.** $n=d$, and there exist a chart $U$ of dimension $n$ of $X_Y$, a family $w'$ in $U.\mathrm{coordRing}$ and $q\in k^n$ with `IsEtaleProjection L (κ∘w) Λ U w' q`.

**Proof.**
1. $c.\mathrm{coordRing}$ is a domain, as it embeds in a field.
2. Let $S=k[x_1,\dots,x_n]$, mapped to $c.\mathrm{coordRing}$ by $x_i\mapsto\Lambda_i(w)$. By D3 this map is injective, so $c.\mathrm{coordRing}$ is faithful over $S$.
3. Let $M$ be the intermediate field of $F/k$ of elements algebraic over $S$.
4. The second part of the Noether normalisation property, applied to the ring $S$, the composite $S\to F$, and the vector $\kappa\circ w$ (which has $\mathrm{ev}_\Lambda=(1,x_1,\dots,x_n)$), shows each $\kappa(w_i)$ is integral, hence algebraic, over $S$. So $\kappa(w_i)\in M$.
5. By D5, $\kappa(r)\in M$ for all $r$. Since $\kappa$ is injective, $c.\mathrm{coordRing}$ is algebraic over $S$.
6. It is finitely presented over $S$, because it is finitely presented over $k$ (restriction-of-scalars argument).
7. It is étale at the zero ideal: the localisation at the zero ideal is the fraction field, formally étale over $S$ via $\mathrm{Frac}(S)$, using the local separability instance.
8. So there is $\delta\ne0$ with $A[1/\delta]$ étale over $S$.
9. Let $w'$ be the image of $w$ in $A[1/\delta]$. Let $U$ be the chart `c.away δ` with its coordinates replaced by $j\mapsto\Lambda_{j+1}(w')$. The étaleness required of a chart follows from step 8.
10. Since $\kappa(\delta)\ne0$, $\kappa_*(c.\mathrm{point})$ lies in the locus of `c.away δ`, which is also the locus of $U$. Hence $A[1/\delta]$ is nontrivial.
11. Both $U.\mathrm{coordRing}$ and the coordinate ring of `c.away δ` have bases of Kähler differentials, indexed by $\mathrm{Fin}\,n$ and $\mathrm{Fin}\,d$ respectively. Hence $n=d$.
12. Algebraicity over $S$ gives `h_root`. D4 applied to $V=U.\mathrm{locus}$ gives $q$.
13. The remaining fields are: `IsCoordsWithUnit.comp`, `IsHomogeneousSolution.map` of the self-solution property, the identity $\Lambda_0(w')=1$ from $\Lambda_0(w)=1$, and the definitional equality for `coordinate_eq`.

---

## D8. `New.Variety.pointClass_eq_of_isHomogeneousSolution` (theorem)

**Hypotheses.**
- $k$ a field of characteristic zero, algebraically closed.
- $R,Y,d$ with an atlas instance of dimension $d$ for $X_Y$; $\iota$ finite; $L$ a projective embedding.
- A field $F$ over $k$, an $F$-point $\eta$ of $Y$, and $g:\iota\to F$ unit-containing coordinates of $\eta$.
- A $k$-point $z_0$ with unit-containing coordinates $v_0:\iota\to k$, and $v_0$ a homogeneous solution relative to $g$.
- A nontrivial $K\in\mathrm{CommAlg}_k$, a $k$-point $y$ of $Y$, and $v:\iota\to K$ giving unit-containing coordinates of the image of $y$ in $Y(K)$.
- $v$ is a homogeneous solution relative to $g$.

**Conclusion.** In the Hodge cohomology of $X_Y$, the classes agree: $\mathrm{pointClass}_d(y)=\mathrm{pointClass}_d(z_0)$.

**Proof.**
1. By `pointClass_eq_of_functions_eq`, it suffices to show that every map $f:X_Y\to\mathbb A^1$ takes the same value on $y$ and $z_0$ at $k$.
2. `exists_app_eq_algebraMap_of_isHomogeneousSolution` gives $a\in k$ such that, for every nontrivial $A$, every $A$-point with unit-containing coordinates that form a homogeneous solution relative to $g$ has $f$-value equal to the image of $a$ in $A$.
3. For $z_0$ the value is $a$.
4. For the image of $y$ in $K$ the value is the image of $a$ in $K$. By naturality it also equals the image of $f(y)$.
5. The structure map $k\to K$ is injective ($K$ nontrivial), so $f(y)=a$.

---

## D9. `New.Variety.map_pointClass_eq_sum` (theorem)

**Hypotheses.**
- $k$ a field of characteristic zero, $d\in\mathbb N$.
- Functors $W,X:\mathrm{CommAlg}_k\to\mathrm{Type}\,1$ with $W$ separated and chart-covered with charts of dimension $d$, and $X$ having an atlas of dimension $d$.
- A $k$-point $x$ of $X$, a map $u:W\to X$, and a finite set $s$ of $k$-points of $W$.
- $s$ is the coincidence set of the constant map at $x$ and $u$ (`IsCoincidenceSet (constMap x) u s`).

**Conclusion.** $(\mathrm{freeAb}\,u)^*\,\mathrm{pointClass}_d(x)=\sum_{y\in s}\mathrm{pointClass}_d(y)$, where the left side is the induced map on Hodge cohomology (`HodgeH.map`).

**Proof.** This is exactly `map_pointClass_eq_sum_of_isCoincidenceSet`.

---

## D10. `New.Variety.isChartCovered_graph_projection` (theorem)

**Hypotheses.**
- $k$ a field of characteristic zero; $R,Y,d,n$; $X_Y$ with an atlas of dimension $d$; $\iota$ finite; $L$ a projective embedding; forms $\Lambda_0,\dots,\Lambda_n$.
- A subfunctor $\Gamma$ of $X_Y\times\mathbb P^n_k$ (`projSpace k n`) satisfying a description `hΓ`. For every algebra $A$ and every pair $x=(x_1,x_2)$ over $A$, we have $x\in\Gamma(A)$ if and only if there is $v:\iota\to A$ such that:
  - the entries of $\mathrm{ev}_\Lambda(v)$ generate the unit ideal,
  - $v$ is unit-containing coordinates of $x_1$, and
  - $x_2$ is the projective point $[\mathrm{ev}_\Lambda(v)]$.
- The first projection $\Gamma\to X_Y$ is a monomorphism.

**Conclusion.** $\Gamma$ (as a functor) is chart-covered with charts of dimension $d$.

**Proof.**
1. Take a field $K$ and a point of $\Gamma(K)$. By `hΓ` there is $v$ as in the description, with $\mathrm{ev}_\Lambda(v)$ unimodular.
2. `exists_chart_coords` gives a chart $a$, a map $\zeta$ to $K$, and coordinates $v'$, with $x_1=\zeta_*(a.\mathrm{point})$.
3. `exists_unit_smul_eq` gives a unit $u$ of $K$ with $u\cdot\zeta\circ v'=v$.
4. Over the field $K$, some $\Lambda_i(v)$ is a unit (`exists_isUnit_of_span_eq_top`). Let $g=\Lambda_i(v')$ in $a.\mathrm{coordRing}$.
5. After localisation at $g$, the vector $\Lambda(\mathrm{toAway}\circ v')$ has its $i$-th entry a unit. So the point $(\ldots,[\mathrm{ev}_\Lambda(\mathrm{toAway}\circ v')])$ lies in $\Gamma$ over $A[1/g]$.
6. Since the projection is mono, `EtaleChart.comap` gives a chart of $\Gamma$ on $A[1/g]$ lying over the chart `a.away g`.
7. The original point lies in its locus. This follows from `range_pointMap_eq_preimage_locus` and `mem_locus_away`: $\zeta(g)=u^{-1}\cdot(\text{a unit})$ is a unit, because the $i$-th entry of $\mathrm{ev}_\Lambda(v)$ is.

---

## D11. `New.Variety.isOpenSubfunctor_fieldLocus_eq_imp_mem` (theorem)

**Hypotheses.**
- $k$ a commutative ring; $W,X:\mathrm{CommAlg}_k\to\mathrm{Type}\,1$ with $X$ separated.
- Two maps $u,u':W\to X$.
- An open subfunctor $V$ of $W$.

**Conclusion.** The subfunctor of $W$ consisting of those $x\in W(A)$ such that, for every map $A\to K$ to a field $K$, the image $\bar x$ of $x$ in $W(K)$ satisfies "$u\bar x=u'\bar x\implies \bar x\in V(K)$" (`fieldLocus` of this predicate) is open.

**Proof.**
1. Apply `isOpenSubfunctor_fieldLocus`. For $x\in W(A)$, separatedness of $X$ gives an ideal $J$ such that $\varphi:A\to B$ identifies $u(x)$ and $u'(x)$ iff $J\le\ker\varphi$. Openness of $V$ gives $I$ with $W\varphi(x)\in V(B)\iff I\cdot B=B$.
2. Use the ideal $I\sqcup J$. For a field $K$ and $\varphi:A\to K$, naturality of $u,u'$ turns the coincidence condition at the image of $x$ into $J\le\ker\varphi$.
3. Over a field, $I\cdot K=K\iff I\not\le\ker\varphi$.
4. The implication $(J\le\ker\varphi\Rightarrow I\not\le\ker\varphi)$ is equivalent to $\neg(I\sqcup J\le\ker\varphi)$.

---

## D12. `New.Variety.mem_offPoints_of_isHomogeneousSolution` (theorem)

**Hypotheses.** The standing data and assumptions of D8, up to and including the homogeneous-solution property of $v_0$ relative to $g$: that is, $k$ algebraically closed of characteristic zero, $R,Y,d$ with atlas, $\iota,L$, a field $F$, $\eta$, $g$ giving unit-containing coordinates, and $z_0$, $v_0$. In addition:
- an algebra $A\in\mathrm{CommAlg}_k$, a point $x\in Y(A)$, and $v:\iota\to A$ giving unit-containing coordinates of $x$;
- $v$ is a homogeneous solution relative to $g$;
- a set $T$ of $k$-points of $Y$.

**Conclusion.** The point $x$ lies in $\mathrm{offPoints}(T')(A)$, where $T'$ is the set of $y\in T$ whose class $\mathrm{pointClass}_d(y)$ differs from $\mathrm{pointClass}_d(z_0)$. That is, no field-valued specialisation of $x$ comes from a point of $T'$.

**Proof.**
1. Unfold `offPoints` and `fieldLocus`. Take a field $K$, a map $\varphi:A\to K$, and $y\in T'$ whose image in $Y(K)$ equals the image of $x$.
2. By `IsCoordsWithUnit.comp`, $\varphi\circ v$ gives unit-containing coordinates of the image of $y$. By `IsHomogeneousSolution.map`, it is a homogeneous solution relative to $g$.
3. $K$ is nontrivial, so D8 gives $\mathrm{pointClass}_d(y)=\mathrm{pointClass}_d(z_0)$. This contradicts $y\in T'$.

---

## D13. `New.Variety.map_pointClass_eq_sum_of_injective` (theorem)

**Hypotheses.**
- $k$ of characteristic zero; $d$; $W,X$ as in D9 ($W$ separated and chart-covered, $X$ with atlas).
- $x\in X(\mathbf k)$, $u:W\to X$ injective on $A$-points for every $A$.
- A finite set $s$ of $k$-points of $W$ such that:
  - for $y\in s$, $u(y)$ equals the constant map's value at $y$, namely the image of $x$;
  - for every field $K$ and $y\in W(K)$ with $u(y)$ equal to the constant-map value, there is $y_0\in s$ with $y$ the image of $y_0$ under the structure map.

**Conclusion.** $(\mathrm{freeAb}\,u)^*\mathrm{pointClass}_d(x)=\sum_{y\in s}\mathrm{pointClass}_d(y)$.

**Proof.**
1. Apply D9. It suffices to show that $s$ is a coincidence set of the constant map at $x$ and $u$. The second and third components of `IsCoincidenceSet` are the two hypotheses on $s$.
2. For the first component (reducedness), let a $k[\varepsilon]$-point $y$ be a coincidence. By injectivity of $u$ at $k[\varepsilon]$, it suffices to show $u(y)$ equals $u$ of the constant version of $y$.
3. By naturality and the coincidence, $u(y)$ is the image of $x$ in $X(k[\varepsilon])$. The same holds for the constant version, using `map_map_structureMap`.

---

## D14. `New.Variety.map_pointClass_app_of_injective` (theorem)

**Hypotheses.** $k$ of characteristic zero, $d$, $W,X$ as in D13, $u:W\to X$ injective at each $A$, and $y\in W(\mathbf k)$.

**Conclusion.** $(\mathrm{freeAb}\,u)^*\mathrm{pointClass}_d(u(y))=\mathrm{pointClass}_d(y)$.

**Proof.** Apply D13 with $x=u(y)$ and $s=\{y\}$.
- Membership of $y$ is a simplification of the constant map.
- For the covering clause: if a field-valued $y'$ has $u(y')$ equal to the image of $u(y)$, then by naturality $u(y')=u(\text{image of }y)$, so injectivity gives $y'=$ the image of $y$.
- The sum over a singleton is the single term.

---

## D15. `New.Variety.map_pointClass_eq_zero_of_injective` (theorem)

**Hypotheses.** $k$ of characteristic zero, $d$, $W,X$ as in D13, $u$ injective at each $A$, a point $z\in X(\mathbf k)$, and:
- for every field $K$ and every $y\in W(K)$, $u(y)$ differs from the value at $y$ of the constant map at $z$.

**Conclusion.** $(\mathrm{freeAb}\,u)^*\mathrm{pointClass}_d(z)=0$.

**Proof.** Apply D13 with $s=\varnothing$. The sum is empty. The covering clause holds vacuously, since its hypothesis contradicts the assumption on $u$.

---

## D16. `New.Variety.hodgeTateMap_ne_zero_of_isCoincidenceSet` (theorem)

**Hypotheses.**
- A natural number $p$, a field $k$ with an embedding in $\overline{\mathbb Q}_p$ (`EmbeddedInQpBar p k`), and $n\in\mathbb N$.
- $O:\mathrm{CommAlg}_k\to\mathrm{Type}\,1$ separated and chart-covered with charts of dimension $n$.
- A map $\mathrm{proj}:O\to\mathbb P^n_k$.
- `h_inj`: the additive map $H^{n+n}(\ldots)$ induced by pulling back along $\mathrm{freeAb}(\mathrm{proj})$ (on cohomology of $T\mapsto \mathbb Z[O(T)]$ over $p$-adic tests, with coefficients `genericCoeff`, in degree $n+n$) is injective.
- A $k$-point $Q$ of $\mathbb P^n$ and a finite set $t$ of $k$-points of $O$ with $t$ the coincidence set of the constant map at $Q$ and $\mathrm{proj}$.
- A class $c\in H^n_{\mathrm{Hodge}}(\mathrm{freeAb}\,O)$ with $\mathrm{pointClass}_n(y)=c$ for all $y\in t$.

**Conclusion.** $\lambda_n(c)\ne0$, where $\lambda_n=$ `hodgeTateMap n` is the Hodge–Tate map of power index $n$ on degree $n$.

**Proof.** Suppose $\lambda_n(c)=0$.
1. `IsChartCovered.pairRestrictBijective.exists_hodgeTateMap_eq`, applied to $\mathrm{pointClass}_n(Q)$, gives $\eta$ in the degree-$(n+n)$ cohomology on tests with $\lambda_n(\mathrm{pointClass}_n(Q))=\mathrm{restrictToPairs}(\eta)$.
2. Since every $\mathrm{pointClass}_n(y)=c$ for $y\in t$, $\lambda_n(\sum_{y\in t}\mathrm{pointClass}_n(y))=0$.
3. Claim $\eta=0$. By `h_inj` and injectivity of `restrictToPairs` (`PairRestrictBijective.injective_restrictToPairs`), it suffices to show that the image of $\eta$ under the pull-back along $\mathrm{proj}$ is killed by `restrictToPairs`.
4. Using `restrictToPairs_map`, then `hodgeTateMap_map`, then D9 ($\mathrm{proj}^*\mathrm{pointClass}_n(Q)=\sum_{y\in t}\mathrm{pointClass}_n(y)$), this quantity equals $\lambda_n$ of that sum, which is $0$.
5. Then $\lambda_n(\mathrm{pointClass}_n(Q))=\mathrm{restrictToPairs}(0)=0$. This contradicts `projSpace.hodgeTateMap_pointClass_ne_zero`.

---

## D17. `New.Variety.isSeparatedFunctor_of_injective` (theorem)

**Hypotheses.** $k$ a commutative ring; $W,X:\mathrm{CommAlg}_k\to\mathrm{Type}\,1$ with $X$ separated; a map $j:W\to X$ injective at every $A$.

**Conclusion.** $W$ is separated.

**Proof.** For $y,y'\in W(A)$, take the ideal $J$ given by separatedness of $X$ for $j(y),j(y')$. For $\varphi:A\to B$, injectivity of $j$ at $B$ and naturality give: $W\varphi(y)=W\varphi(y')\iff X\varphi(jy)=X\varphi(jy')\iff J\le\ker\varphi$.

---

## D18. `New.Variety.exists_map_separating_class` (theorem)

**Hypotheses.**
- A natural number $p$, a field $k$ with `EmbeddedInQpBar p k`, algebraically closed.
- $R,Y,d$ with an atlas of dimension $d$ for $X_Y$; $\iota$ finite.
- $L$ explicit, a projective embedding (instance).
- A $k$-point $z_0$ of $Y$ (explicit), and a finite set $T$ of $k$-points of $Y$.

**Conclusion.** There exist a functor $W:\mathrm{CommAlg}_k\to\mathrm{Type}\,1$ and a map $j:W\to X_Y$ with:
- $\lambda_d\big((\mathrm{freeAb}\,j)^*\mathrm{pointClass}_d(z_0)\big)\ne0$;
- for every $z\in T$ with $\mathrm{pointClass}_d(z)\ne\mathrm{pointClass}_d(z_0)$, $(\mathrm{freeAb}\,j)^*\mathrm{pointClass}_d(z)=0$.

**Proof.**

*Generic chart and projection.*
1. D2 applied to $z_0$ gives $c,F,\kappa,w_0,n,\Lambda,v_0$ with the six properties of `IsGenericChart`.
2. D7 gives $n=d$ and a chart $U$, a family $w$ and $q\in k^n$ with `IsEtaleProjection L (κ∘w₀) Λ U w q`. Write $g=\kappa\circ w_0$, which gives unit-containing coordinates of $\kappa_*(c.\mathrm{point})$.
3. Put $Q$ for the point $\mathrm{affinePoint}\ 0\ q$ of $\mathbb P^n$.

*Graph $\Gamma$, projection $\pi$ and subfunctor $O$.*
4. Let $\Gamma\subseteq X_Y\times\mathbb P^n$ be the subfunctor of pairs $(x,[\mathrm{ev}_\Lambda(v)])$ where $v$ gives unit-containing coordinates of $x$ and $\mathrm{ev}_\Lambda(v)$ is unimodular. Let $\pi=$ first projection restricted to $\Gamma$.
5. $\pi$ is mono. Two coordinate vectors for the same $x$ differ by a unit (`exists_unit_smul_eq`). Then $\mathrm{ev}_\Lambda$ scales accordingly (`evalForms_smul`), so the projective points agree.
6. Let $O$ be the intersection of two subfunctors of $\Gamma$:
   - the preimage under $\pi$ of $\mathrm{offPoints}(T')$, where $T'=T\setminus\{y:\mathrm{pointClass}_n(y)=\mathrm{pointClass}_n(z_0)\}$;
   - the field locus where, whenever the projective coordinate equals the image of $Q$, the point of $Y$ lies in $U.\mathrm{locus}$.
   Put $j=\pi\circ\iota_O$.
7. $j$ is injective at every $A$, being a composite of monos.
8. $\Gamma$ is chart-covered (D10).
9. $\mathrm{Range}(\iota_O)=O$ is open in $\Gamma$. This uses `isOpenSubfunctor_offPoints` (since $T'$ is finite), D11 (with $u=$ the constant map at $Q$, $u'=$ the projective coordinate, $V=\pi^{-1}U.\mathrm{locus}$) and `IsOpenSubfunctor.inf`.
10. Hence $O$ is chart-covered with charts of dimension $n$ (`IsChartCovered.comap`).

*The chart $C$ and the coincidence set.*
11. Let $C$ be the chart of $O$ obtained from $U$ by `EtaleChart.comap` along $j$, at the point built from $U.\mathrm{point}$ and $[\mathrm{ev}_\Lambda(w)]$. Membership of that point in $O$ uses D12 (with $g,z_0,v_0$ and $w$ as in the projection data) and the field-locus condition.
12. Any point of $O$ whose projective component is the image of $Q$ lies in $C.\mathrm{locus}$. This follows because $U.\mathrm{locus}$ is open, from `fieldLocus_le` and the field-locus condition.
13. Put $\mathrm{proj}=$ second projection composed with the inclusions of $O$ and $\Gamma$.
14. By `exists_isCoincidenceSet` (cover by the single chart $C$; separatedness of $O$ from D17), there is a finite $t$ that is the coincidence set of the constant map at $Q$ and $\mathrm{proj}$.
15. For the reducedness part, let $y$ be a $k[\varepsilon]$-valued coincidence. It lies in $C.\mathrm{locus}$, so it comes from a map $\psi:U.\mathrm{coordRing}\to k[\varepsilon]$. Apply `EtaleChart.lift_unique` with the square-zero extension $k[\varepsilon]\to k$ (from `fst_surjective_and_kerIdeal_sq_eq_bot`). The coordinates of $\psi$ agree with those of its constant version, by the cross-multiplication criterion `mk_eq_mk_iff_cross_mul`. So $\psi$ equals the constant version, and $y$ is constant.

*Injectivity of pull-back along $\mathrm{proj}$.*
16. The degree-$(n+n)$ pull-back map along $\mathrm{proj}$ is injective. This is `IsNoetherNormalization.pullback_injective`, applied to $O$ and the hypothesis that points of $\Gamma$ with homogeneous-solution coordinates lie in $O$. That hypothesis is verified by D12 and by the `mem_locus` field of the étale projection, after rescaling by a unit.

*The two properties.*
17. Take $W=O$ and the map $j$.
18. First property: apply D16 with $c=(\mathrm{freeAb}\,j)^*\mathrm{pointClass}_d(z_0)$.
    - Each $y\in t$ lies in $C.\mathrm{locus}(\mathbf k)$, so $\mathrm{proj}$-image of $U.\mathrm{point}$ matches $j(y)$.
    - If $\mathrm{pointClass}_d(j y)\neq\mathrm{pointClass}_d(z_0)$, D12 applied to the singleton $\{j y\}$ contradicts this. So $\mathrm{pointClass}_d(jy)=\mathrm{pointClass}_d(z_0)$.
    - By D14, $(\mathrm{freeAb}\,j)^*\mathrm{pointClass}_d(jy)=\mathrm{pointClass}_d(y)$. Hence $\mathrm{pointClass}_d(y)=c$ for all $y\in t$.
19. Second property: apply D15 to $z\in T$ with class different from that of $z_0$. A field-valued $y\in O$ with $j(y)$ equal to the constant at $z$ would be an image of $z$, contradicting the off-points component of $y$ (`mem_offPoints_iff`).

---

## D19. `New.Variety.linearIndepOn_hodgeTateMap_pointClass` (theorem)

**Hypotheses.**
- A natural number $p$, a field $k$ with `EmbeddedInQpBar p k`, algebraically closed.
- $R,Y,d$ with an atlas of dimension $d$ for $X_Y$.
- `hE`: $Y\to\operatorname{Spec}R$ has a projective embedding with finitely many coordinates (`HasProjEmbedding`).

**Conclusion.** The set $\{\mathrm{pointClass}_d(z)\}$ of classes of $k$-points, in $H^d_{\mathrm{Hodge}}(\mathrm{freeAb}\,X_Y)$, is linearly independent for the $k$-linear map $\lambda_d$. That is, `LinearIndepOn k (hodgeTateMap d)` holds on the range of $\mathrm{pointClass}_d$.

**Proof.**
1. Destructure `hE` into a finite index type $\iota$, a line bundle $L$, and the embedding property.
2. Rewrite independence as: for every point class $\mathrm{pointClass}_d(z)$, its $\lambda_d$-image is not in the $k$-span of the $\lambda_d$-images of the other classes in the range.
3. Suppose it were. Then there are a finite set $t$ of $k$-points, each with class different from $\mathrm{pointClass}_d(z)$, and scalars $n_i$ such that $\lambda_d(\mathrm{pointClass}_d(z))=\sum_{i\in t}n_i\lambda_d(\mathrm{pointClass}_d(i))$.
4. Apply D18 with $L$, $z_0=z$ and $T=t$. This gives $W$ and $j$ with $\lambda_d((\mathrm{freeAb}\,j)^*\mathrm{pointClass}_d(z))\ne0$ and $(\mathrm{freeAb}\,j)^*\mathrm{pointClass}_d(i)=0$ for all $i\in t$.
5. Apply `PairH.map (freeAb.map j)` to the displayed identity. By `hodgeTateMap_map` the right side becomes $\sum n_i\lambda_d((\mathrm{freeAb}\,j)^*\mathrm{pointClass}_d(i))=0$.
6. By `hodgeTateMap_map` the left side is $\lambda_d((\mathrm{freeAb}\,j)^*\mathrm{pointClass}_d(z))$, which is nonzero by step 4. This is a contradiction.
