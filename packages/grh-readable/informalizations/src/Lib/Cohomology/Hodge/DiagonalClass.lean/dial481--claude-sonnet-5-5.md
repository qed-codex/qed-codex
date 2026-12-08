---
module: "src/Lib/Cohomology/Hodge/DiagonalClass.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "62a2e18342fe2e9099d994dd41915cf75fcd2f3d693b86c0664c1b57487e3e89", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 4, "verified": 1, "wrong": 1}
---

# Account of the module (namespace `New.Variety`)

## Setting

- The module lives in the namespace `New.Variety`. The namespaces `CategoryTheory`, `MonoidalCategory`, `Ideal`, `Set` and `EtaleChart` are open.
- Ambient variables for all declarations:
  - $k$ is a field, with `k : Type` (not a higher universe).
  - $X : \mathrm{CommAlg}_k \to \mathrm{Type}\,1$ is a functor, so `X : CommAlg k ⥤ Type 1`.
  - $d \in \mathbb N$.
  - $k$, $X$ and $d$ are implicit arguments wherever they occur.
- Nothing is declared noncomputable.
- The product $X\otimes X$ is the Cartesian product of functors. A point of $(X\otimes X)(B)$ is a pair $p=(p.\mathrm{fst},p.\mathrm{snd})$.
- The sections below use these notions from the reference material:
  - Hodge cohomology `HodgeH`.
  - `relFreeAb`.
  - `CutsOutLocus`, which is stated for a field $k$.
  - `IsLocalSymbol`.
  - The subfunctors `EtaleChart.locus` and `offDiagonal`.
- Throughout, "the diagonal predicate" means the property $P(C,q):\ q.\mathrm{fst}=q.\mathrm{snd}$ of points $q\in (X\otimes X)(C)$.

---

## D1. `New.Variety.EtaleChart.isCohomEquiv_relFreeAb_map_pointMap`

**Statement.** Let:
- $c$ be an étale chart of $X$ with $d$ coordinates (`EtaleChart d X`);
- $U$ be a subfunctor of $X$;
- $W$ be a subfunctor of $X$ (implicit);
- $hc : c.\mathrm{locus}=W$.

The point $c.\mathrm{point}\in X(R)$, with $R=c.\mathrm{coordRing}$, lies in $W(R)$. This follows from $c.\mathrm{point}\in c.\mathrm{locus}(R)$ (`EtaleChart.point_mem_locus`) and $hc$. Call the resulting point of $W$ over $R$ $y_W$.

The Yoneda map `pointMap` $y_W : \mathrm{Hom}(R,-)\to W$ sends the preimage of $U\cap W$ into $U\cap W$. This is the preimage of $U.\mathrm{preimage}(W.\iota)$ along the point map, so the inequality needed for `relFreeAb.map` is `le_rfl`. This gives a map of functors
$$\mathrm{relFreeAb}\big((U\cap W)\text{ pulled back to }\mathrm{Hom}(R,-)\big)\longrightarrow \mathrm{relFreeAb}(U.\mathrm{preimage}\,W.\iota),$$
that is, $\mathbb Z[\mathrm{Hom}(R,-)]/\mathbb Z[\cdot]\to \mathbb Z[W]/\mathbb Z[U\cap W]$.

The conclusion is that the whiskering of this map along `HodgeTest.sqZeroExt` satisfies `IsCohomEquiv hodgeCoeff`. That is, it induces bijections on $\mathrm{Ext}^n(-,\text{hodgeCoeff})$ for all $n$.

**Proof.**
1. Apply `hodge_excision` with:
   - ambient functor $W$ (as a functor);
   - $X' = \mathrm{Hom}(R,-)$;
   - $u = $ `pointMap` $y_W$;
   - $U := U.\mathrm{preimage}(W.\iota)$;
   - $U' := U.\mathrm{preimage}(W.\iota)$ pulled back along $u$ (the `rfl` case of the hypothesis `hU'`).
2. Openness of $\mathrm{range}\,u$ comes from the chart `c.comap W.ι y_W rfl` of $W$, which has the same ring, coordinates and étaleness as $c$. Its `isOpenSubfunctor` field says exactly that the range of the point map is open. Here `EtaleChart.comap` uses `W.ι` being a monomorphism.
3. The covering hypothesis of `hodge_excision` is vacuous. After substituting $W=c.\mathrm{locus}$, any point of $W$ over a field $K$ is of the form $\chi(c.\mathrm{point})$ for some $\chi$. It therefore lies in the range of $u$, contradicting the assumption that it does not.

---

## D2. `New.Variety.EtaleChart.subsingleton_hodgeH_offDiagonal`

**Statement.** Let:
- $c$ be an étale chart of $X\otimes X$ with $d+d$ coordinates;
- $h_{\rm cut}$ be the assertion that `CutsOutLocus` holds for the functor $X\otimes X$, the diagonal predicate, the point $c.\mathrm{point}$ and the family $c.\mathrm{coordinate}\circ \mathrm{castAdd}_d - c.\mathrm{coordinate}\circ\mathrm{natAdd}_d : \mathrm{Fin}\,d\to c.\mathrm{coordRing}$, which is the difference of the first $d$ and the last $d$ coordinates;
- $m\in\mathbb N$ be implicit;
- $hm : m<d$.

Then the group
$$\mathrm{HodgeH}\big(\mathrm{relFreeAb}((\mathrm{offDiagonal}\,X).\mathrm{preimage}(c.\mathrm{locus}.\iota)),\,m\big)$$
is a subsingleton.

**Proof.**
1. Take $\mu$ from `EtaleChart.exists_section_isCohomEquiv` applied to $c$. Use its second component $h_\mu$, discarding the left-inverse property.
2. Apply $h_\mu$ with $f$ the difference family and $S$ the preimage of the field-locus of "$\ne$" under the point map of $c.\mathrm{point}$. It applies via `CutsOutLocus.preimage_fieldLocus_not` applied to $h_{\rm cut}$, which identifies $S$ with the preimage of `unimodular` under the point map of $f$. This yields an inclusion `h_le` and the fact `h_univ`: a composite of two `relFreeAb.map`s is a cohomological equivalence for `hodgeCoeff`. The source of this composite is $\mathrm{relFreeAb}(\mathrm{someUnitLocus}\,f)$ on the test $(c.\mathrm{coordRing},\mathrm{Fin}(d+d))$.
3. By `hodge_vanishing_along_diagonal`, applied to `c.etale` and $hm$, the group $H^m(\mathrm{relFreeAb}(\mathrm{someUnitLocus}\,f),\mathrm{hodgeCoeff})$ is a subsingleton.
4. By D1 (`isCohomEquiv_relFreeAb_map_pointMap`) with $U=\mathrm{offDiagonal}\,X$ and $hc=\mathrm{rfl}$, the map from the pulled-back relative chains to $\mathrm{relFreeAb}((\mathrm{offDiagonal}\,X).\mathrm{preimage}\,c.\mathrm{locus}.\iota)$ is a cohomological equivalence.
5. By `IsCohomEquiv.comp_iff`, applied to the equivalence from step 2, the composite with the D1 map is also a cohomological equivalence.
6. Its degree-$m$ map $H^m(\text{target})\to H^m(\mathrm{relFreeAb}(\mathrm{someUnitLocus}\,f))$ is therefore injective into a subsingleton. Hence the source group is a subsingleton.

---

## D3. `New.Variety.IsDiagonalSymbolOn`

A structure with values in `Prop`.

**Parameters, in order:**
- the instance `[CharZero k]`;
- explicit: $\delta \in \mathrm{HodgeH}(\mathrm{relFreeAb}(\mathrm{offDiagonal}\,X), d)$;
- explicit: $a$, an étale chart of $X$ with $d$ coordinates;
- explicit: $O$, a subfunctor of $X\otimes X$.

**Fields, in order.** In each, $B$ is a $k$-algebra and $p\in (X\otimes X)(B)$ is a point with $hp: p\in O(B)$.
1. `fst_mem_locus`: $p.\mathrm{fst}\in a.\mathrm{locus}(B)$.
2. `snd_mem_locus`: $p.\mathrm{snd}\in a.\mathrm{locus}(B)$.
3. `isLocalSymbol`: for all $k$-algebra maps $\varphi,\psi : a.\mathrm{coordRing}\to B$ with $X(\varphi)(a.\mathrm{point})=p.\mathrm{fst}$ and $X(\psi)(a.\mathrm{point})=p.\mathrm{snd}$, the statement `IsLocalSymbol` holds. Its arguments are:
   - the class $\delta$;
   - the point $p$ of $X\otimes X$ over $B$;
   - the diagonal predicate;
   - the family $i\mapsto \varphi(a.\mathrm{coordinate}\,i)-\psi(a.\mathrm{coordinate}\,i)$ in $B^d$;
   - the multiplicity $1\in k$.

---

## D4. `New.Variety.EtaleChart.exists_chart_near_diagonal`

**Statement.** Let $a$ be an étale chart of $X$ with $d$ coordinates. There exist:
- an étale chart $V$ of $X\otimes X$ with $d+d$ coordinates;
- two $k$-algebra maps $\varphi,\psi : a.\mathrm{coordRing}\to V.\mathrm{coordRing}$;

such that all of the following hold.
1. $V.\mathrm{point}=(X(\varphi)(a.\mathrm{point}),\,X(\psi)(a.\mathrm{point}))$.
2. $V.\mathrm{coordinate}\circ\mathrm{castAdd}_d=\varphi\circ a.\mathrm{coordinate}$.
3. $V.\mathrm{coordinate}\circ\mathrm{natAdd}_d=\psi\circ a.\mathrm{coordinate}$.
4. `CutsOutLocus` holds for $X\otimes X$, the diagonal predicate, $V.\mathrm{point}$ and the difference family $V.\mathrm{coordinate}\circ\mathrm{castAdd}_d-V.\mathrm{coordinate}\circ\mathrm{natAdd}_d$.
5. For every $k$-algebra $K$ and every $z\in a.\mathrm{locus}(K)$, the diagonal point $(z,z)$ lies in $V.\mathrm{locus}(K)$.

**Proof.**
1. From `EtaleChart.exists_eq_iff_coordinate_eq` applied to $a$, get an element $e\in a.\mathrm{coordRing}\otimes_k a.\mathrm{coordRing}$. For every $\chi$ out of the tensor square, the two images of $a.\mathrm{point}$ (via `tensorInl` and `tensorInr`) are identified by $\chi$ if and only if $\chi(e)$ is a unit and $\chi$ kills each $a_i\otimes1-1\otimes a_i$ (with $a_i$ the coordinates).
2. Set $V:=(a.\mathrm{prod}\,a).\mathrm{away}\,e$, the localisation of the product chart at $e$. Let $l:=\mathrm{toAway}\,e$ be the localisation map from the tensor square. Take $\varphi=\mathrm{tensorInl}\gg l$ and $\psi=\mathrm{tensorInr}\gg l$.
3. Items 2 and 3 follow from the definition of the coordinates of the product chart as an appended family, using `Fin.append_left` and `Fin.append_right`.
4. Item 1 follows from functoriality of $X\otimes X$ (`map_comp_apply`) and definitional unfolding of the point of the product and away charts.
5. Item 4. Let $\alpha : V.\mathrm{coordRing}\to C$.
   - By `CommAlg.exists_toAway_comp_iff`, $(l\gg\alpha)(e)$ is a unit.
   - The difference family equals $j\mapsto l(a_j\otimes1-1\otimes a_j)$.
   - Together with the equivalence of step 1 for $\chi=l\gg\alpha$, with the unit part discharged, this shows that the span of the difference family lies in $\ker\alpha$ if and only if $\alpha$ identifies the two components of $V.\mathrm{point}$.
6. Item 5. Let $z\in a.\mathrm{locus}(K)$.
   - By `range_pointMap_prod`, the pair $(z,z)$ lies in $(a.\mathrm{prod}\,a).\mathrm{locus}(K)$. So it is $\chi(\text{point})$ for some $\chi$ out of the tensor square.
   - The two components of $\chi(\text{point})$ agree, so $\chi(e)$ is a unit by step 1.
   - Then `EtaleChart.mem_locus_away` shows that $(z,z)$ lies in the locus of the away chart $V$.

---

## D5. `New.Variety.exists_isLocalSymbol_of_charts_near_diagonal`

**Statement.** Assume `[IsSeparatedFunctor X]`. Let:
- $r\in\mathbb N$ be implicit;
- $V : \mathrm{Fin}\,r\to \mathrm{EtaleChart}(d+d)(X\otimes X)$ be a family of charts;
- `h_cut`: for each $i$, `CutsOutLocus` holds for $X\otimes X$, the diagonal predicate, $(V\,i).\mathrm{point}$ and $f_i := (V\,i).\mathrm{coordinate}\circ\mathrm{castAdd}_d-(V\,i).\mathrm{coordinate}\circ\mathrm{natAdd}_d$;
- `h_near`: for every $k$-algebra $K$ that is a field and every $z\in X(K)$, there is $i$ with $(z,z)\in (V\,i).\mathrm{locus}(K)$.

Then there is $\delta\in\mathrm{HodgeH}(\mathrm{relFreeAb}(\mathrm{offDiagonal}\,X),d)$ such that for each $i$, `IsLocalSymbol` holds for $\delta$, $(V\,i).\mathrm{point}$, the diagonal predicate, $f_i$ and multiplicity $1$.

**Proof.**
1. *Local classes.* For each $i$, find $\xi_i\in\mathrm{HodgeH}(\mathrm{relFreeAb}((\mathrm{offDiagonal}\,X).\mathrm{preimage}\,(V\,i).\mathrm{locus}.\iota),d)$ that is a local symbol on the locus functor.
   - Take the class $1\cdot\mathrm{symbolClass}$ pulled back along the `relFreeAb.map` supplied by `preimage_fieldLocus_not` applied to `h_cut i`.
   - By D1 (with $U=\mathrm{offDiagonal}\,X$, $hc=\mathrm{rfl}$, $n=d$), the relevant Hodge map is surjective. So this class is the image of some $\xi_i$.
   - The local-symbol statement for $\xi_i$ at $(V\,i).\mathrm{point}$, with $f_i$, uses the cut condition `h_cut i`, the inequality `le_rfl`, and that equation.
   - Choose such $\xi_i$ for all $i$.
2. *Pushing forward to other points.* For any $\chi:(V\,i).\mathrm{coordRing}\to B$, $\xi_i$ is a local symbol at the point $\chi(\text{point})$ with family $\chi\circ f_i$. This is `IsLocalSymbol.map`.
3. *Gluing.* Produce $\delta$ on $\mathrm{relFreeAb}(\mathrm{offDiagonal}\,X)$ whose restriction to each $(V\,i).\mathrm{locus}$ is $\xi_i$. Use `relFreeAb.exists_glued_class` for:
   - the subfunctor $(\mathrm{offDiagonal}\,X)$ whiskered along `sqZeroExt`;
   - the family $W_i=(V\,i).\mathrm{locus}$ whiskered along `sqZeroExt`;
   - the class $\mathcal S$ of whiskered loci of charts $c$ of $X\otimes X$ of dimension $d+d$ with $c.\mathrm{locus}\le (V\,i).\mathrm{locus}$ for some $i$.
   
   Its hypotheses are checked as follows.
   - *$\mathcal S$ is closed under binary infima.* For $c,b$, `EtaleChart.exists_locus_eq_inf` gives a chart $c'$ with locus $c.\mathrm{locus}\sqcap b.\mathrm{locus}$. This uses separatedness of $X$ (for $X\otimes X$ it is the instance `instIsSeparatedFunctorTensorObjFunctorCommAlgType`). Also $c'.\mathrm{locus}\le (V\,i).\mathrm{locus}$.
   - *Vanishing below degree $d$ on members of $\mathcal S$.* Let $c$ be a chart with $c.\mathrm{locus}\le (V\,i).\mathrm{locus}$ and $m<d$.
     - The point $c.\mathrm{point}$ lies in $(V\,i).\mathrm{locus}$, so it equals $\chi(( V\,i).\mathrm{point})$ for some $\chi$.
     - By step 2 it follows that $\chi\circ f_i$ cuts out the diagonal locus at $c.\mathrm{point}$. This family is the difference of $\chi\circ(V\,i).\mathrm{coordinate}$ composed with $\mathrm{castAdd}_d$ and with $\mathrm{natAdd}_d$.
     - The chart `(V i).restrict hχ c.injective c.isOpenSubfunctor` has ring $c.\mathrm{coordRing}$, point $c.\mathrm{point}$ and coordinates $\chi\circ(V\,i).\mathrm{coordinate}$.
     - Applying D2 to this chart gives the vanishing.
   - *Cohomological density of $\bigsqcup W_i\sqcup\mathrm{offDiagonal}$.* Use `hasZariskiDescent_hodgeCoeff` with `isZariskiLocallyTop_of_open_cover`. For a field $K$ and a point $(z,w)$:
     - if $z=w$, take $i$ from `h_near` and $O=(V\,i).\mathrm{locus}$, which is open;
     - if $z\ne w$, take $O=\mathrm{offDiagonal}\,X$, which is open by `isOpenSubfunctor_offDiagonal`, and use `mem_offDiagonal_of_ne`.
   - *Compatibility.* For $i,j$ the restrictions of $\xi_i$ and $\xi_j$ to the common locus agree. Take a chart $c$ with $c.\mathrm{locus}=(V\,i).\mathrm{locus}\sqcap(V\,j).\mathrm{locus}$.
     - Write $c.\mathrm{point}$ as $\chi(( V\,i).\mathrm{point})$ and as $\chi'((V\,j).\mathrm{point})$.
     - By step 2, both $\xi_i$ and $\xi_j$ are local symbols at $c.\mathrm{point}$. Hence `EtaleChart.symbolClass_eq_of_cutsOutLocus` identifies the two symbol classes.
     - By injectivity of the cohomological equivalence from D1 (for $c$, with $hc$ the chosen equality of loci), the restrictions of $\xi_i$ and $\xi_j$ agree. This uses `HodgeH.map_comp` and `relFreeAb.map_comp_map`.
4. *Conclusion.* Take the glued class $\delta$ with $\delta$ restricted to $(V\,i).\mathrm{locus}$ equal to $\xi_i$. The local-symbol statement for $\delta$ at $(V\,i).\mathrm{point}$ holds with cut condition `h_cut i`, the inequality `le_rfl`, and the equation obtained from that of $\xi_i$ by rewriting with the gluing identity, `HodgeH.map_comp` and `relFreeAb.map_comp_map`.

---

## D6. `New.Variety.exists_diagonal_class`

**Statement.** Assume `[CharZero k]` and `hX : HasAtlas d X`. Then there is $\delta\in\mathrm{HodgeH}(\mathrm{relFreeAb}(\mathrm{offDiagonal}\,X),d)$ such that for every $k$-algebra $K$ and every $z\in X(K)$, if $K$ is a field, then there exist:
- a chart $a$ of $X$ with $d$ coordinates;
- a subfunctor $O$ of $X\otimes X$;

such that:
- $O$ is an open subfunctor;
- $(z,z)\in O(K)$;
- `IsDiagonalSymbolOn δ a O` holds.

**Proof.**
1. From `hX.exists_finite_charts` obtain finitely many charts $a_i$, $i<r$, whose loci cover every field point.
2. Apply D4 to each $a_i$ and choose the data $V_i$, $\varphi_{0,i}$, $\psi_{0,i}$ together with the five properties.
3. For a field $K$ and $z\in X(K)$, pick $i$ with $z\in (a_i).\mathrm{locus}(K)$. Property 5 of D4 gives $(z,z)\in (V_i).\mathrm{locus}(K)$.
4. So the family $V$ satisfies `h_near`. It satisfies `h_cut` by property 4 of D4. Apply D5 to obtain $\delta$ together with, for each $i$, the local-symbol statement `hδ`. This $\delta$ is the one claimed.
5. Given $K$, $z$ and $i$ as above, take the chart $a_i$ and $O=(V_i).\mathrm{locus}$. It is open by the chart's `isOpenSubfunctor` field and contains $(z,z)$.
6. Any point of $O(B)$ has the form $p=(\text{point map of }V_i)(\chi)$ for $\chi:(V_i).\mathrm{coordRing}\to B$. By property 1 of D4 and functoriality, $p=(X(\varphi_{0,i}\gg\chi)(a_i.\mathrm{point}),\,X(\psi_{0,i}\gg\chi)(a_i.\mathrm{point}))$.
7. This gives the first two fields of `IsDiagonalSymbolOn`: $p.\mathrm{fst}$ and $p.\mathrm{snd}$ lie in $(a_i).\mathrm{locus}(B)$, via the maps $\varphi_{0,i}\gg\chi$ and $\psi_{0,i}\gg\chi$.
8. For the third field, let $\varphi,\psi$ satisfy $X(\varphi)(a_i.\mathrm{point})=p.\mathrm{fst}$ and $X(\psi)(a_i.\mathrm{point})=p.\mathrm{snd}$.
   - Injectivity of $a_i$ on points (`EtaleChart.injective`) forces $\varphi=\varphi_{0,i}\gg\chi$ and $\psi=\psi_{0,i}\gg\chi$.
   - By properties 2 and 3 of D4, the difference family $j\mapsto\varphi(a_i.\mathrm{coordinate}\,j)-\psi(a_i.\mathrm{coordinate}\,j)$ equals $\chi\circ\big((V_i).\mathrm{coordinate}\circ\mathrm{castAdd}_d-(V_i).\mathrm{coordinate}\circ\mathrm{natAdd}_d\big)$.
   - Hence `IsLocalSymbol.map` applied to `hδ i` and $\chi$ gives the required statement.
