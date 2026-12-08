---
module: "src/Lib/Cohomology/Hodge/FixedPointFormula.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e8ec3c00b6ef4e77352f50f10190f0c98adbf795083a06c829edba08fdd74c64", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 24, "undecided": 9, "verified": 1, "wrong": 14}
---

# Account of the module `New.Variety` (isolated coincidences and fixed-point formula)

## Setting

Everything is in the namespace `New.Variety`. The module has three sections.

**Section "IsolatedCoincidences"** (D1–D10). The ambient variables are:
- `k`, `E`, both in `Type` (not a higher universe), and a natural number `d`;
- `k` and `E` are fields, and `k` is an `E`-algebra;
- `W`, `X`: functors from `CommAlg k` (commutative $k$-algebras in `Type`) to `Type 1`.

Some statements rebind `X` as a functor on `CommAlg E`. The functor `restrictAlg E k` goes from `CommAlg k` to `CommAlg E`, regarding a $k$-algebra as an $E$-algebra through $E\to k$. So $X\circ\mathrm{restrictAlg}_{E,k}$ is again a functor $\mathrm{CommAlg}\,k\to\mathrm{Type}\,1$.

Notation:
- $k[\varepsilon]$ is the dual numbers, i.e. the trivial square-zero extension $k\oplus k$.
- $\mathrm{fst}:k[\varepsilon]\to k$ is the projection $a+b\varepsilon\mapsto a$.
- $\mathrm{str}$ is the structure map $k\to A$ of a $k$-algebra $A$.
- "Kill $\varepsilon$" means the composite $k[\varepsilon]\xrightarrow{\mathrm{fst}}k\xrightarrow{\mathrm{str}}k[\varepsilon]$.

**Section "FixedPointFormula"** (D11–D22). The ambient variables are a field `k : Type` of characteristic zero, `d : ℕ`, and `W, X : CommAlg k ⥤ Type 1`.
- Declarations D13, D14, D15 and D21, and the private helper lemmas, omit the characteristic-zero assumption.
- All other declarations of the section assume it.
- Nothing is marked noncomputable.

**Section "PointClassProduct"** (D23, D24). The declarations carry their full names and their own variables (`k : Type`, a field of characteristic zero, etc.). The option making definitional-equality checks ignore transparency is turned off in this section.

---

## D1. `New.Variety.ConstIfCoincident` (abbrev)

Parameters (explicit): $u,c:W\to X$ and a point $x\in W(k[\varepsilon])$. It is a proposition.

It says: if $c_{k[\varepsilon]}(x)=u_{k[\varepsilon]}(x)$, then $x$ equals its image under $W(\text{kill }\varepsilon)$. That is, a first-order point at which $c$ and $u$ agree is constant.

## D2. `New.Variety.IsCoincidenceSet` (def)

Parameters (explicit): $u,c:W\to X$ and a finite set $s\subseteq W(k)$. It is the conjunction of three clauses.

1. Every $x\in W(k[\varepsilon])$ satisfies `ConstIfCoincident u c`.
2. For every $w\in s$, $c_k(w)=u_k(w)$.
3. For every field $K$ in `CommAlg k` and every $x\in W(K)$ with $c_K(x)=u_K(x)$, there is $w\in s$ with $x=W(\mathrm{str})(w)$.

## D3. `New.Variety.exists_isCoincidenceSet` (theorem)

Hypotheses, in order:
- $u,c:W\to X$;
- $k$ algebraically closed;
- $X$ separated (`IsSeparatedFunctor X`);
- `h_red`: every $x\in W(k[\varepsilon])$ satisfies `ConstIfCoincident u c`;
- a finite index type $\iota$ (in any `Sort`) and charts $a_i$ of $W$ of dimension $d$;
- `h_cover`: for every field $K$ and every $x\in W(K)$ with $c_Kx=u_Kx$ there is $i$ with $x$ in the locus of $a_i$.

Conclusion: there is a finite $s\subseteq W(k)$ with `IsCoincidenceSet u c s`.

Proof.
1. Let $R_i$ be the coordinate ring of $a_i$. Separatedness of $X$, applied to the two points $c(\mathrm{pt}_i)$ and $u(\mathrm{pt}_i)$ of $X(R_i)$ and combined with naturality, gives an ideal $J_i\subseteq R_i$. For every $\varphi:R_i\to B$, $c$ and $u$ agree on $W(\varphi)\mathrm{pt}_i$ iff $J_i\subseteq\ker\varphi$.
2. For each minimal prime $p$ of $J_i$, `nullstellensatz_exists_le_ker` gives a $k$-algebra map $o_p:R_i\to k$ with $p\subseteq\ker o_p$.
3. $R_i$ is of finite type over $k$, hence Noetherian, so each $J_i$ has finitely many minimal primes. Let $s$ be the finite set of all points $W(o_p)(\mathrm{pt}_i)$, over all $i$ and all minimal primes $p$ of $J_i$.
4. Clause 1 is `h_red`.
5. Clause 2: $J_i\subseteq p\subseteq\ker o_p$, so $c=u$ at the point $W(o_p)\mathrm{pt}_i$.
6. Clause 3: let $x\in W(K)$ with $c=u$ at $x$. By `h_cover`, $x=W(\varphi)\mathrm{pt}_i$ for some $\varphi:R_i\to K$. Then $\ker\varphi$ is prime and contains $J_i$, so it contains a minimal prime $p$ of $J_i$.
7. Any $k$-algebra map $v:R_i\to k[\varepsilon]$ that lifts $o_p$ modulo $\varepsilon$ and kills $J_i$ has zero $\varepsilon$-part. Indeed $v$ gives a coincidence, which is constant by `h_red`, and chart injectivity (`eq_comp_of_map_point_eq`) shows $v$ factors through "kill $\varepsilon$".
8. So `exists_mem_colon_of_tangent` gives $b\in(J_i:\ker o_p)$ with $o_p(b)\neq0$.
9. Then $\ker o_p\subseteq p$. If $r\in\ker o_p$, then $br\in J_i\subseteq p$, and $b\notin p$ because $o_p(b)\ne0$ whereas $p\subseteq\ker o_p$.
10. Hence $\ker o_p\subseteq\ker\varphi$. By `eq_comp_structureMap_of_ker_le`, $\varphi=o_p$ followed by $\mathrm{str}$. So $x=W(\mathrm{str})$ of a point of $s$.

## D4. `New.Variety.HasJacobianRatio` (def)

Here $X$ is a functor on `CommAlg E` (implicit). Parameters (explicit): $u,c:W\to X\circ\mathrm{restrictAlg}_{E,k}$, then $d\in\mathbb N$, $t,n\in k$, and $w\in W(k)$. It is a proposition.

It says: for every chart $A$ of $X$ of dimension $d$ such that $c_k(w)$ lies in the locus of $A$ (evaluated at $k$ viewed as an $E$-algebra), the following holds.

For $\gamma:A.\mathrm{coordRing}\to k[\varepsilon]$ (as $E$-algebras), put $\xi(\gamma)=\big(\text{the }\varepsilon\text{-part of }\gamma(\text{coordinate}_i)\big)_{i<d}\in k^d$. There is a $d\times d$ matrix $N$ over $k$ with $\det N=n$ such that for every $v\in W(k[\varepsilon])$ and all $\alpha,\gamma$ with
- $W(\mathrm{fst})v=w$,
- $X(\alpha)(A.\mathrm{point})=u(v)$,
- $X(\gamma)(A.\mathrm{point})=c(v)$,

we have $t\,\xi(\alpha)-\xi(\gamma)=N\,(\xi(\alpha)-\xi(\gamma))$.

## D5. `New.Variety.jetTangent` (abbrev)

Parameters: a finitely generated $k$-module $T$ (implicit), a point $v\in W(k\oplus T^*)$ (the trivial square-zero extension by the dual of $T$), and $\varphi\in T$. The result lies in $W(k[\varepsilon])$.

Definition: $W(\theta_\varphi)(v)$, where $\theta_\varphi:k\oplus T^*\to k\oplus k$ is induced by evaluation $T^*\to k$ at $\varphi$.

## D6. `New.Variety.EtaleChart.tangent_mem_range_of_jet` (theorem)

Hypotheses, in order:
- $X$ on `CommAlg E`;
- a chart $A$ of $X$ of dimension $d$;
- a finitely generated $k$-module $T$ with $\dim_kT=d$;
- a point $v$ of $(X\circ\mathrm{restrictAlg})(k\oplus T^*)$;
- `hv`: the image of $v$ under projection to $k$ lies in the locus of $A$;
- `h_inj`: $\varphi\mapsto\mathrm{jetTangent}\,v\,\varphi$ is injective, with $W:=X\circ\mathrm{restrictAlg}_{E,k}$.

Conclusion: both of the following.
- **(i)** Every $w\in(X\circ\mathrm{restrictAlg})(k[\varepsilon])$ with the same image under projection as $v$ lies in the range of $\mathrm{jetTangent}\,v$.
- **(ii)** There is a $k$-linear isomorphism $D:T\cong k^d$ such that, whenever $\alpha:A.\mathrm{coordRing}\to k[\varepsilon]$ satisfies $X(\alpha)A.\mathrm{point}=\mathrm{jetTangent}\,v\,\varphi$, the vector of $\varepsilon$-parts of the $\alpha(\text{coordinate}_i)$ equals $D\varphi$.

Proof.
1. Projection $k[\varepsilon]\to k$ and $k\oplus T^*\to k$ are square-zero extensions (`fst_surjective_and_kerIdeal_sq_eq_bot`). The chart locus is open, so `mem_of_isSquareZero` gives $\gamma:A.\mathrm{coordRing}\to k\oplus T^*$ with $v=X(\gamma)A.\mathrm{point}$.
2. By `EtaleChart.lift_unique`, two maps $A.\mathrm{coordRing}\to k[\varepsilon]$ with equal base maps and equal $\varepsilon$-parts on the coordinates coincide.
3. Put $g(\varphi)=\gamma$ followed by the map induced by evaluation at $\varphi$. Then $\mathrm{jetTangent}\,v\,\varphi=X(g\varphi)A.\mathrm{point}$, and $g(\varphi)$ has the same base map as $\gamma$.
4. Let $L:T\to k^d$ be the linear map whose $i$th coordinate is the $T^*$-component of $\gamma(\text{coordinate}_i)$. The coordinate $\varepsilon$-parts of $g\varphi$ equal $L\varphi$.
5. $L$ is injective. If $L\varphi=L\psi$, then $g\varphi=g\psi$ by step 2. Hence the jets agree, so $\varphi=\psi$ by `h_inj`.
6. As $\dim T=d$, $L$ is an isomorphism; call it $D$.
7. For (ii): $\alpha=g\varphi$ by chart injectivity, then step 4.
8. For (i):
   - Lift $w$ to some $\alpha$ by openness of the locus.
   - The base map of $\alpha$ equals that of $\gamma$, by chart injectivity and the hypothesis on $w$.
   - Choose $\varphi$ with $D\varphi$ equal to the coordinate $\varepsilon$-parts of $\alpha$.
   - Then $g\varphi=\alpha$ by step 2, so $w=\mathrm{jetTangent}\,v\,\varphi$.

## D7. `New.Variety.EtaleChart.mem_range_jetTangent_of_injective` (theorem)

Hypotheses: those of D6, then $w\in(X\circ\mathrm{restrictAlg})(k[\varepsilon])$ with the same image as $v$ under projection to $k$.

Conclusion: $w\in\mathrm{range}(\mathrm{jetTangent}\,v)$.

Proof: this is part (i) of D6.

## D8. `New.Variety.EtaleChart.exists_linearEquiv_coordinate_jetTangent` (theorem)

Hypotheses: exactly those of D6.

Conclusion: there is a $k$-linear isomorphism $D:T\cong k^d$ with the property of part (ii) of D6.

Proof: this is part (ii) of D6.

## D9. `New.Variety.IsTangentPoly.hasJacobianRatio_eval_div` (theorem)

Hypotheses, in order:
- $X$ on `CommAlg E`;
- $c,u:W\to X\circ\mathrm{restrictAlg}_{E,k}$ and $w\in W(k)$ (implicit), and a polynomial $P\in k[x]$;
- `hP`: $P$ is a tangent polynomial of rank $d$ for $c,u$ at $w$;
- `hW`: $W$ is chart-covered in dimension $d$;
- $P(1)\ne0$;
- $t\in k$.

Conclusion: $\mathrm{HasJacobianRatio}\ u\ c\ d\ t\ (P(t)/P(1))\ w$. Note that $u,c$ are swapped relative to the order in `IsTangentPoly`.

Proof.
1. Unpack `hP`: a module $T$ of rank $d$, a point $v\in W(k\oplus T^*)$ over $w$, and an endomorphism $B$ of $T$. Here $c$ is injective on jets, $u(\mathrm{jet}\,\varphi)=c(\mathrm{jet}\,B\varphi)$, and $P(s)=P(0)\det(1-sB)$.
2. $P(1)\neq0$ gives $\det(1-B)\ne0$. So $1-B=S$ for a linear automorphism $S$ of $T$, and $u(\mathrm{jet}\,\varphi)=c(\mathrm{jet}(\varphi-S\varphi))$.
3. A chart of $W$ around the base point of $v$ exists since $W$ is chart-covered. D7 with $E=k$ (and injectivity of $c$ on jets) shows every first-order point over $w$ is a jet $\mathrm{jet}\,v\,\varphi$.
4. Let $A$ be a chart of $X$ with $c_k(w)$ in its locus. Then $c(v)$ has $\mathrm{jetTangent}(cv)\varphi=c(\mathrm{jet}\,v\,\varphi)$ (naturality), injective in $\varphi$. D8 gives $D:T\cong k^d$ with $\xi(\alpha)=D\varphi$ whenever $X(\alpha)\mathrm{pt}=\mathrm{jetTangent}(cv)\varphi$.
5. Let $N_T=(1-t(1-S))\circ S^{-1}$ and let $N$ be the matrix of $D N_TD^{-1}$.
6. Determinant:
   - $P(1)=P(0)\det S$, so $P(0)\ne0$.
   - $\det N_T=\det(1-tB)/\det S=P(t)/P(1)$, cancelling $P(0)$.
7. Tangent relation: for $x=\mathrm{jet}\,v\,\varphi$ with $\alpha,\gamma$ as in the definition, $\xi\gamma=D\varphi$ and $\xi\alpha=D(\varphi-S\varphi)$.
8. Hence $t\xi\alpha-\xi\gamma=D(t(\varphi-S\varphi)-\varphi)=D(N_T(-S\varphi))=N(\xi\alpha-\xi\gamma)$. The last step uses $\xi\alpha-\xi\gamma=D(-S\varphi)$.

## D10. `New.Variety.IsTangentPoly.constIfCoincident` (theorem)

Hypotheses, in order:
- $c,u:W\to X$ with $X$ on `CommAlg k`, and $w\in W(k)$, $P\in k[x]$ (implicit);
- `hP`: $P$ is a tangent polynomial of rank $d$ for $c,u$ at $w$;
- `hW`: $W$ is chart-covered in dimension $d$;
- $P(1)\ne0$;
- $x\in W(k[\varepsilon])$ (implicit) with $W(\mathrm{fst})x=w$.

Conclusion: `ConstIfCoincident u c x`.

Proof.
1. Unpack `hP` as in D9. $\det(1-B)\ne0$, so $1-B$ is injective.
2. Take a chart of $W$ around the base point of $v$. D7 with $E=k$ writes $x=\mathrm{jet}\,v\,\varphi$.
3. If $c(x)=u(x)$, injectivity of $c$ on jets and $u(\mathrm{jet}\,\varphi)=c(\mathrm{jet}\,B\varphi)$ give $\varphi=B\varphi$. So $(1-B)\varphi=0$ and $\varphi=0$.
4. The map induced by evaluation at $0$ equals itself followed by "kill $\varepsilon$". Therefore $x=\mathrm{jet}\,v\,0$ equals its image under $W(\text{kill }\varepsilon)$.

---

## D11. `New.Variety.scaledGraph` (def)

Parameters (explicit): $t\in k$ and $u,c:W\to X$. (Characteristic zero is in force.)

It is a natural transformation of functors on `HodgeTest k`:
$$\mathrm{sqZeroExt}\mathbin{⋙}W\ \longrightarrow\ (\mathrm{sqZeroExt}\mathbin{⋙}X)\otimes(\mathrm{sqZeroExt}\mathbin{⋙}X).$$
It is the cartesian pairing of two maps:
- first component: the natural endomorphism that scales the module part of $A\oplus M$ by $t$ (`scaleModule`), followed by $u$ (whiskered by `sqZeroExt`);
- second component: $c$ whiskered by `sqZeroExt`.

At a test $(A,M)$, a point $x\in W(A\oplus M)$ goes to $(u(W(\mathrm{scale}_t)x),\ c(x))$.

## D12. `New.Variety.constMap` (def)

Parameter: $z\in X(k)$ (explicit); $W,X$ are implicit. It is the natural transformation $W\to X$ whose component at every $A$ is the constant function with value $X(\mathrm{str})(z)$.

## D13. `New.Variety.symbolClass_baseChange` (theorem)

The characteristic-zero assumption on $k$ is omitted. Implicit: a field $E$ of characteristic zero with a $k$-algebra structure.

Statement: the base change, from $k$ to $E$, of the degree-$d$ class `symbolClass` over $k$ equals `symbolClass` over $E$ (same $d$).

Proof: apply `witnessed.pull_cocycleClass` with `exists_jouanolouRel_of_unimodular` for both cocycle data. The comparison is the base comparison, $u$ is the identity, and $v$ is the second projection $(v,l)\mapsto l$. The three remaining side conditions hold by unfolding definitions.

## D14. `New.Variety.preimage_lift_le_preimage_scaledGraph` (theorem)

Characteristic zero is omitted. Hypotheses: $t\in k$, $u,c:W\to X$, a subfunctor $U\subseteq X\otimes X$ (implicit), and `hU`: $U$ is open.

Conclusion: the whiskering by `sqZeroExt` of the preimage of $U$ under $(u,c)$ is contained in the preimage of the whiskering of $U$ under `scaledGraph t u c`.

Proof.
1. Let $x$ lie in the left side at a test $C$.
2. Push both $\mathrm{scaledGraph}(x)$ and $(u,c)(x)$ along the projection $\mathrm{baseProj}:A\oplus M\to A$. The images agree. The second components are literally equal. For the first, use naturality of $u$ and the fact that scaling the module part leaves the base component fixed.
3. The image of $(u,c)(x)$ lies in $U$ by functoriality of $U$.
4. `baseProj` is a square-zero extension and $U$ is open, so `mem_of_isSquareZero` puts $\mathrm{scaledGraph}(x)$ in $U$.

## D15. `New.Variety.ker_le_of_cuts_out_coincidences` (theorem)

Characteristic zero is omitted. Hypotheses, in order:
- $u,c:W\to X$ and a finite $s\subseteq W(k)$ (implicit);
- `hs`: `IsCoincidenceSet u c s`;
- a chart $a$ of $W$ of dimension $d$ and a $k$-algebra map $\zeta:a.\mathrm{coordRing}\to k$;
- $W(\zeta)a.\mathrm{point}\in s$;
- the chart point lies in the subfunctor `offPoints` of the finite set $s\setminus\{W(\zeta)a.\mathrm{point}\}$;
- an ideal $I$ (implicit) such that, for every $\alpha:a.\mathrm{coordRing}\to C$: $I\subseteq\ker\alpha$ iff $c$ and $u$ agree on $W(\alpha)a.\mathrm{point}$.

Conclusion: $\ker\zeta\subseteq I$.

Proof.
1. From the three clauses of `hs`: any $k$-algebra map $p:a.\mathrm{coordRing}\to k[\varepsilon]$ lifting $\zeta$ and killing $I$ has zero $\varepsilon$-part. It gives a coincidence in $W(k[\varepsilon])$, which is constant by clause 1, then use `eq_comp_of_map_point_eq`.
2. `exists_mem_colon_of_tangent`, applied with $I\subseteq\ker\zeta$ (from the cut hypothesis and clause 2), gives $b\in(I:\ker\zeta)$ with $\zeta b\ne0$.
3. The colon ideal is the unit ideal. By `map_eq_top_iff_forall_isField`, it suffices to take a map $\kappa$ to a field $K$ killing the colon ideal and derive a contradiction.
4. Such $\kappa$ kills $I$, so $c=u$ at $W(\kappa)\mathrm{pt}$. By clause 3 of `hs`, this point comes from some $z\in s$. The `offPoints` hypothesis forces $z=W(\zeta)\mathrm{pt}$.
5. Then $\kappa=\zeta$ followed by $\mathrm{str}$, so $\kappa b\neq0$. This contradicts $b$ lying in the colon ideal, which $\kappa$ kills.
6. So $(I:\ker\zeta)=\top$, i.e. $\ker\zeta\subseteq I$ (`Submodule.colon_eq_top_iff_subset`).

## D16. `New.Variety.exists_diagonal_local_terms` (theorem)

Hypothesis: `hX`: $X$ has an atlas of dimension $d$ (`HasAtlas d X`).

Conclusion: there is a class $\delta\in\mathrm{HodgeH}(\mathbb Z[X\otimes X])_d$ such that the following holds. Take any field $E$ of characteristic zero with a $k$-algebra structure, any $W:\mathrm{CommAlg}\,E\to\mathrm{Type}\,1$ that is separated and chart-covered in dimension $d$, any $u,c:W\to X\circ\mathrm{restrictAlg}_{k,E}$, any finite $s\subseteq W(E)$, any $t\in E$ and any $n:W(E)\to E$. Suppose
- `IsCoincidenceSet u c s`, and
- `HasJacobianRatio u c d t (n w) w` for every $w\in s$.

Then:
- there exists $\xi\in\mathrm{HodgeH}(\mathrm{relFreeAb}(\mathrm{offPoints}\,s))_d$ with `IsPointSum s n ξ`; and
- the pullback of the base change $\delta_E$ along $\mathbb Z[\mathrm{scaledGraph}\,t\,u\,c]$, in $H^d$ with Hodge coefficients, equals $\sum_{w\in s}n(w)\cdot\mathrm{pointClass}\,d\,w$.

Proof.
1. `exists_diagonal_class hX` gives a relative class $\delta_0\in\mathrm{HodgeH}(\mathrm{relFreeAb}(\mathrm{offDiagonal}\,X))_d$. For every field point $z$ there is a chart $a$ and an open $O\ni(z,z)$ with `IsDiagonalSymbolOn δ₀ a O`. Take $\delta=\mathrm{relFreeAb.π}_*\delta_0$.
2. Let $r=\mathrm{restrictAlg}_{k,E}$. A private lemma shows, using clause 3 of `IsCoincidenceSet`, D14 and openness of the off-diagonal (`isOpenSubfunctor_offDiagonal`), that the whiskered `offPoints s` lies in the preimage under $\mathrm{scaledGraph}$ of the whiskered off-diagonal. This gives the map $q:\mathrm{relFreeAb}(\mathrm{offPoints}\,s)\to\mathrm{relFreeAb}(\mathrm{offDiagonal}\,X)$ after whiskering.
3. It suffices to show `IsPointSum s n` for the class $q^*(\delta_{0,E})$. The first conclusion then holds with this class as witness. The second follows from `IsPointSum.map_eq_sum_pointClass`, together with naturality of base change (`HodgeH.baseChange_map`) and functoriality of pullbacks.
4. Fix $w\in s$. Choose $A$, $O$ with `IsDiagonalSymbolOn` around $(c(w),c(w))$.
5. The subfunctor "preimage under $(u,c)$ of the whiskered $O$, intersected with `offPoints (s \ {w})`" is open and contains $w$. So `exists_mem_locus_and_point_mem` gives a chart $a$ of $W$ with $w=W(\zeta)a.\mathrm{point}$ whose point lies in that subfunctor.
6. `fst_mem_locus` and `snd_mem_locus` give $\varphi,\psi:A.\mathrm{coordRing}\to a.\mathrm{coordRing}$ with $X\varphi\,A.\mathrm{pt}=u(a.\mathrm{pt})$ and $X\psi\,A.\mathrm{pt}=c(a.\mathrm{pt})$.
7. Put $f_i=\varphi(\mathrm{coord}_i)-\psi(\mathrm{coord}_i)$. The local-symbol property says $f$ cuts out the coincidence locus of $u,c$ (after naturality).
8. D15 gives $\ker\zeta\subseteq(f)$. Hence $f$ cuts out `ComesFromPoints {w}` at the chart point. Also the preimage of `offPoints {w}` lies in that of `offPoints s`.
9. The witnessing data $a,f$ and the local-symbol identity with multiplicity $n(w)$ come from a private lemma. That lemma uses:
   - the Jacobian-ratio hypothesis;
   - the section of `exists_section_isCohomEquiv`;
   - `symbolClass_transformation`;
   - a private lemma on tangent vectors showing the relevant entries vanish at $\zeta$;
   - D13.

## D17. `New.Variety.exists_diagonal_map_scaledGraph_eq_sum_pointClass` (theorem)

Hypothesis: `hX`: `HasAtlas d X`.

Conclusion: there is $\delta\in\mathrm{HodgeH}(\mathbb Z[X\otimes X])_d$ such that for all $E$, $W$, $u$, $c$, $s$, $t$, $n$ as in D16 with `IsCoincidenceSet u c s` and the Jacobian-ratio hypotheses,
$$H^d(\mathbb Z[\mathrm{scaledGraph}\,t\,u\,c])(\delta_E)=\sum_{w\in s}n(w)\cdot\mathrm{pointClass}\,d\,w.$$

Proof: take the $\delta$ of D16 and use its second conclusion.

## D18. `New.Variety.exists_diagonal_pointClass` (theorem)

Hypothesis: $X$ has an atlas of dimension $d$.

Conclusion: there is $\delta\in\mathrm{HodgeH}(\mathbb Z[X\otimes X])_d$ such that, for every $z\in X(k)$, all three of the following hold.
1. There is $\xi\in\mathrm{HodgeH}(\mathrm{relFreeAb}(\mathrm{offPoints}\{z\}))_d$ with `IsPointSum {z} 1 ξ`.
2. The pullback of $\delta$ along $\mathbb Z[(\mathrm{constMap}\,z,\ \mathrm{id}_X)]$ equals $\mathrm{pointClass}\,d\,z$.
3. For every separated, chart-covered (dimension $d$) $W:\mathrm{CommAlg}\,k\to\mathrm{Type}\,1$, every $u:W\to X$ and every finite $s\subseteq W(k)$ with `IsCoincidenceSet (constMap z) u s`:
$$\mathrm{HodgeH.map}(\mathbb Z[u])(\mathrm{pointClass}\,d\,z)=\sum_{w\in s}\mathrm{pointClass}\,d\,w.$$

Proof.
1. Take $\delta'$ from D16 and let $\delta$ be its base change along $k\to k$ (that is, with $E=k$).
2. A formula holds for each $W,u,s$ with `hs`. Apply D16 with $E=k$, with $\mathrm{constMap}\,z$ in the role of $u$ and the given $u$ in the role of $c$, and with $t=1$, $n\equiv1$. The Jacobian-ratio hypothesis holds with $N=1$, because $1\cdot\xi\alpha-\xi\gamma=\mathbb 1\cdot(\xi\alpha-\xi\gamma)$ and $\det1=1$. This yields an `IsPointSum s 1` witness and the identity $H^d(\mathbb Z[\mathrm{scaledGraph}\,1\,(\mathrm{constMap}\,z)\,u])\delta=\sum_{w\in s}\mathrm{pointClass}\,d\,w$.
3. $\{z\}$ is a coincidence set for $(\mathrm{constMap}\,z,\mathrm{id}_X)$: clause 1 uses `map_map_structureMap`, and the other clauses are immediate. Step 2 for $W=X$, $u=\mathrm{id}$, $s=\{z\}$ gives parts 1 and 2.
4. For part 3: $\mathbb Z[u]$ followed by $\mathbb Z[\mathrm{scaledGraph}\,1\,(\mathrm{constMap}\,z)\,\mathrm{id}]$ equals $\mathbb Z[\mathrm{scaledGraph}\,1\,(\mathrm{constMap}\,z)\,u]$ (by `freeAb.hom_ext`). Functoriality of the pullback combines the identities of step 2 and step 3.

## D19. `New.Variety.exists_isPointSum_singleton` (theorem)

Hypotheses: $X$ has an atlas of dimension $d$, and $z\in X(k)$.

Conclusion: there is $\xi\in\mathrm{HodgeH}(\mathrm{relFreeAb}(\mathrm{offPoints}\{z\}))_d$ with `IsPointSum {z} 1 ξ`.

Proof: part 1 of D18.

## D20. `New.Variety.map_pointClass_eq_sum_of_isCoincidenceSet` (theorem)

Hypotheses: $X$ has an atlas of dimension $d$; $z\in X(k)$ (implicit); $W$ separated and chart-covered in dimension $d$; $u:W\to X$; a finite $s\subseteq W(k)$; and `IsCoincidenceSet (constMap z) u s`.

Conclusion: $\mathrm{HodgeH.map}(\mathbb Z[u])(\mathrm{pointClass}\,d\,z)=\sum_{w\in s}\mathrm{pointClass}\,d\,w$.

Proof: part 3 of D18, applied to $z,u,s$.

## D21. `New.Variety.map_constMap_eq_of_forall_affine_eq` (theorem)

Characteristic zero is omitted. Hypotheses, in order:
- $z,z'\in X(k)$ (implicit);
- `h_val`: every natural transformation $g:X\to\mathbb A^1$ takes the same value (its single coordinate) at $z$ and $z'$;
- $a\in\mathbb N$ (implicit) and $x\in\mathrm{HodgeH}(\mathbb Z[X])_a$.

Conclusion: let $W$ be the monoidal unit of $\mathrm{CommAlg}\,k\Rightarrow\mathrm{Type}\,1$. Pulling $x$ back along $\mathbb Z[\mathrm{sqZeroExt}^*(\mathrm{constMap}\,z)]$ gives the same class in $H^a$ with Hodge coefficients as pulling back along the corresponding map for $z'$.

Proof.
1. Let $P$ be the test $(k,\emptyset)$. `projective_and_eval_bijective` applies to $Y=\mathrm{sqZeroExt}\mathbin{⋙}\mathbb 1$. Its hypothesis, that $\mathrm{pointMap}$ at the relevant point is bijective at every test, is checked directly. It shows $\mathbb Z[Y]$ is projective and that evaluating a map to Hodge coefficients at the generator over $P$ is bijective.
2. If $a=m+1$: the group $H^{m+1}$ with source a projective functor is trivial, so the claim holds.
3. If $a=0$: write $x=\mathrm{mk}_0$ of a morphism (via `homEquiv₀`). Pulling back $\mathrm{mk}_0$ gives $\mathrm{mk}_0$ of the composite.
4. By bijectivity of evaluation it suffices to compare the two composites at the generator. These are elements of the exterior algebra over $k$ on $k^{\emptyset}$. They are compared coefficient by coefficient through `formBasis`.
5. Each coefficient functional, via `repr_withIndex_map`, is obtained from a natural transformation $X\to\mathbb A^1$. So `h_val` shows the coefficients agree.

## D22. `New.Variety.pointClass_eq_of_functions_eq` (theorem)

Hypotheses: $X$ has an atlas of dimension $d$; $z,z'\in X(k)$; and `h_val` as in D21.

Conclusion: $\mathrm{pointClass}\,d\,z=\mathrm{pointClass}\,d\,z'$.

Proof.
1. A private lemma (from D18) gives $\delta\in\mathrm{HodgeH}(\mathbb Z[X\otimes X])_d$ with $\mathrm{HodgeH.map}(\mathbb Z[(\mathrm{constMap}\,w,\mathrm{id})])\delta=\mathrm{pointClass}\,d\,w$ for all $w$. Rewrite both sides with it.
2. By `kunneth`, $\delta$ lies in the additive closure of the classes $(\mathrm{freeAb.prod}\ X\ X)^*\,\mathrm{cup}(\mathrm{mulPairing};x,y)$. Two additive maps that agree on a generating set agree on its closure.
3. For a generator, pulling back along $(\mathrm{constMap}\,w,\mathrm{id})$ equals the cup product of the pullback of $x$ along the constant map at $w$ with $y$. This holds up to composition with the unit isomorphism and $\mathrm{freeAb.prod}$. It uses `HodgeH.map_comp` and `cup_map`.
4. The pullback of $x$ along the constant map at $w$ is independent of $w\in\{z,z'\}$ by D21. So the two sides agree on generators.

---

## D23. `New.Variety.pull_cup_along_pair` (theorem)

Variables: $k$ a field of characteristic zero, $d\in\mathbb N$, $R$ in `CommAlg k`, $X,Y$ functors to `Type 1`, subfunctors $U\subseteq X$, $W\subseteq Y$, and $T,S\subseteq\mathrm{Hom}(R,-)$ (all implicit).

Hypotheses, in order:
- $s\in X(R)$ and $t\in Y(R)$;
- $T\le s^{-1}U$, meaning $T\subseteq\mathrm{pointMap}(s)^{-1}(U)$, and $S\le t^{-1}W$ similarly;
- $x\in\mathrm{HodgeH}(\mathrm{relFreeAb}\,U)_d$ and $y\in\mathrm{HodgeH}(\mathrm{relFreeAb}\,W)_1$.

Conclusion, where the cup product (via `exteriorAlg.mulPairing`) lies in degree $1+d$, identified with $d+1$ by commutativity of addition:
- Take the cup product $x\smile y$, push it by $\mathrm{relFreeAb.prod}\,U\,W$, and pull it back along the map $\mathrm{relFreeAb}(U\sqcup W\text{-version})$ induced by $\mathrm{pointMap}(s,t)$ (using monotonicity of $\sqcup$).
- This equals the pullback, along the composite of $\mathrm{relFreeAb.map}$ of the diagonal $(\mathrm{id},\mathrm{id}):\mathrm{Hom}(R,-)\to\mathrm{Hom}(R,-)^{2}$ with $\mathrm{relFreeAb.prod}\,T\,S$, of the cup product of the pulled-back classes $\mathrm{pointMap}(s)^*x$ and $\mathrm{pointMap}(t)^*y$.

Proof: rewrite the left side using functoriality `HodgeH.map_comp` (backwards), then apply `cup_map` with the two whiskered maps induced by $\mathrm{pointMap}(s)$ and $\mathrm{pointMap}(t)$. The commutation hypothesis is proved by `relFreeAb.hom_ext` on the whiskered $T\sqcup S$.

## D24. `New.Variety.IsPointSum.cup_pointClass` (theorem)

Variables: $k$ a field of characteristic zero, $d\in\mathbb N$, $X,Y$ functors to `Type 1`, with `HasAtlas d X` and `HasAtlas 1 Y`.

Hypothesis: $z\in(X\otimes Y)(k)$, a $k$-point of the product, with components $z_1,z_2$.

Conclusion: applying $\mathrm{HodgeH.map}(\mathrm{freeAb.prod}\ X\ Y)$ to the cup product (via `exteriorAlg.mulPairing`, degree identified as $d+1$) of $\mathrm{pointClass}\,d\,z_1$ and $\mathrm{pointClass}\,1\,z_2$ gives $\mathrm{pointClass}\,(d+1)\,z$.

Proof.
1. D19 gives $x$ and $y$ with `IsPointSum {z₁} 1 x` and `IsPointSum {z₂} 1 y`. By `IsPointSum.map_eq_pointClass`, $\mathrm{pointClass}\,d\,z_1=\pi_*x$ and $\mathrm{pointClass}\,1\,z_2=\pi_*y$.
2. The two point-sum hypotheses give a chart $a$ of $X$ containing $z_1$ with $d$ functions $g$, and a chart $b$ of $Y$ containing $z_2$ with one function $g'$. The local symbols are `hx` and `hy`.
3. On the product chart $a\times b$ define $G:\mathrm{Fin}(d+1)\to\mathrm{coordRing}$ by $G_i=g_i\otimes1$ for $i<d$ and $G_d=1\otimes g'_0$. The pair $(g,g')$ cuts out $z$, so $G$ cuts out `ComesFromPoints {z}` at the product chart point.
4. `exists_isLocalSymbol` gives $\xi$ with `IsLocalSymbol ξ pt (ComesFromPoints {z}) G 1` and `IsPointSum {z} 1 ξ`.
5. Let $U=\mathrm{fst}^{-1}(\mathrm{offPoints}\{z_1\})\sqcup\mathrm{snd}^{-1}(\mathrm{offPoints}\{z_2\})$. Then $U\subseteq\mathrm{offPoints}\{z\}$, giving `hU`. Let $\eta=\mathrm{relFreeAb.prod}_*(x\smile y)\in\mathrm{HodgeH}(\mathrm{relFreeAb}\,U)_{d+1}$.
6. Claim: $\eta=\xi$ pulled back along the inclusion $U\subseteq\mathrm{offPoints}\{z\}$. This is proved by `hodge_excision` for the open chart $a\times b$.
   - A field point $q$ outside the product locus has one component outside the corresponding chart locus (`range_pointMap_prod`).
   - Then `exists_isOpenSubfunctor_le_offPoints` gives an open neighbourhood of $q$ inside $U$.
   - It remains to compare the two classes after pulling back along the chart point. This uses D23 (`pull_cup_along_pair`) and the local symbols `hx`, `hy`.
   - It also uses `symbolClass_succ` (the cup of two symbol classes is the symbol class of the map appending a coordinate), `pointMap_comp`, and the local symbol of $\xi$.
7. Finally `cup_map` moves $\pi$ through the cup. With `HodgeH.map_comp`, `π_map`, and `IsPointSum.map_eq_smul_pointClass` (multiplicity $1$), the left side becomes $\pi_*\xi=1\cdot\mathrm{pointClass}\,(d+1)\,z$.
