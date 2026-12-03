---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/TwoWeightEqOneAddRoot.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.unitOn"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "23f8f21e0b921c7b9875a67e3955b14b9740271be79ca237ec5c9418280cf38a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 3, "verified": 1, "wrong": 15}
---

# Setting

The module is a noncomputable section in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. It works with an ambient type $E$ in `Type` (Type 0) equipped with `Field E`, `NumberField E`, and `IsCMField E`. The ring of integers is denoted $\mathcal O_E$, and the CM complex conjugation is `IsCMField.complexConj E`. The maximal real subfield is `maximalRealSubfield E`.

There is also an ambient scheme variable $S$ with $S:\mathrm{Scheme}_{0}$, i.e. a scheme in `Scheme.{0}`. In the Lie-theoretic section, there is an additional ambient type $k$ in `Type` (Type 0) with `Field k`.

All ordinary type parameters appearing below—such as $E,k,O,R,B,B',Q,\mathrm{La}$—are required to lie in `Type` (Type 0). Schemes are required to lie in `Scheme.{0}`. The type field `La` of `Datum` is in `Type` (Type 0), so the structure `Datum H` itself lives one universe higher. The module is noncomputable throughout.

The reference declarations `Sp`, `spMap`, `PSpace`, `IsProjOver`, `IsQProjOver`, `IsNormalScheme`, `IsCompletedStrictHens`, `abLocus`, `OAct`, `IsGrpPullback`, `resG`, `secOn`, `LBIso`, `Rigidified`, `Sym`, `powOver`, `nonzeroLocus`, `RelAmple`, `translDiff`, `KTriv`, `PolAV`, `overRes`, `overResι`, `unitRes`, `WeilIs`, `IsAbelianScheme`, `TorusExtension`, `IsSemiAbelian`, `LB.linCombIso`, `LB.Gen.Maps`, `CubeMap`, `rigPull_le`, `rigPullOf`, `CubeMap.theta_le`, `CubeMap.thetaPull`, `CubeMap.rigLB`, `CubeMap.IsPullCubical`, `RigLB.IsSymmetric`, `foldr_padd_comp`, `foldr_padd_pre`, `x3`, `x4`, `eSec`, `RigLB`, `cubeLB`, `abelian₂`, `Theta`, `thK`, `thφ`, `thε`, `faceMap`, and `CubicalStr` are used as black boxes with their given meanings.

---

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Host` (structure)

For an explicit type $E$ in `Type` (Type 0), with implicit assumptions `Field E`, `NumberField E`, and `IsCMField E`, a `Host E` is a structure with the following fields, in order.

1. `d`: a natural number.
2. `d_mod`: a proof that $d \bmod 16 = 7$.
3. `d_prime`: a proof that $d$ is prime.
4. `rt`: an element of $\mathcal O_E$.
5. `rt_sq`: a proof that $\mathrm{rt}^2 = -d$ in $\mathcal O_E$.
6. `w0`: an element of $\mathcal O_E$.
7. `two_weight_eq_one_add_root`: a proof that $2 w_0 = 1 + \mathrm{rt}$ in $\mathcal O_E$.
8. `bar`: a ring automorphism of $\mathcal O_E$.
9. `bar_eq`: for every $a\in\mathcal O_E$, after coercing $\mathrm{bar}(a)$ to $E$, one has
   

$$
\mathrm{bar}(a) = \mathrm{complexConj}_E(a).
$$

10. `unram`: a proof that the algebra $\mathcal O_{\mathrm{maximalRealSubfield}(E)}\to\mathcal O_E$ is unramified.
11. `rt0`: a complex number.
12. `sqrt_neg_disc_sq`: a proof that $\mathrm{rt}_0^2 = -d$ in $\mathbb C$.

---

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Datum` (structure)

For an explicit `H : Host E`, a `Datum H` is a structure with the following fields, in order.

1. `La`: a type in `Type` (Type 0).
2. `acg`: an instance giving `AddCommGroup La`.
3. `mod`: an instance giving `Module (𝓞 E) La`.
4. `fin`: a proof that `La` is finite as a module over $\mathcal O_E$.
5. `proj`: a proof that `La` is projective as a module over $\mathcal O_E$.
6. `EF`: a $\mathbb Z$-bilinear form on `La`.
7. `alt`: for every $x\in\mathrm{La}$, $EF(x,x)=0$.
8. `unimod`: the induced $\mathbb Z$-linear map from `La` to its $\mathbb Z$-linear dual is bijective.
9. `adj`: for every $a\in\mathcal O_E$ and all $x,y\in\mathrm{La}$,
   

$$
EF(a\cdot x,y)=EF(x,\mathrm{bar}(a)\cdot y).
$$

10. `p`: a natural number.
11. `q`: a natural number.
12. `rank`: the $\mathcal O_E$-rank of `La` equals $p+q$.
13. `dom`: there exists an $\mathbb R$-linear endomorphism $J$ of $\mathbb R\otimes_{\mathbb Z}\mathrm{La}$ such that:
    - $J(Jx)=-x$ for all $x$;
    - $EF_{\mathbb R}(Jx,Jy)=EF_{\mathbb R}(x,y)$ for all $x,y$, where $EF_{\mathbb R}$ is the real base change of $EF$;
    - for every nonzero $x$, $0<EF_{\mathbb R}(Jx,x)$;
    - for every $a\in\mathcal O_E$, every $\mathbb R$-linear $A$ on $\mathbb R\otimes_{\mathbb Z}\mathrm{La}$ satisfying $A(1\otimes x)=1\otimes(a\cdot x)$ for all $x\in\mathrm{La}$, and every complex number $z$ satisfying
      

$$
z=\sum_{\substack{\tau:E\to\mathbb C\\ \tau(\mathrm{rt})=\mathrm{rt}_0}}
      \bigl(p\,\tau(a)+q\,\overline{\tau(a)}\bigr),
$$

      one has
      

$$
J\circ A=A\circ J,\qquad
      \operatorname{tr}(A)=2\operatorname{Re}(z),\qquad
      \operatorname{tr}(J\circ A)=-2\operatorname{Im}(z).
$$

      Here $p,q$ are viewed in $\mathbb C$, and the sum runs over all ring homomorphisms $\tau:E\to\mathbb C$ with $\tau(\mathrm{rt})=\mathrm{rt}_0$.

The fields `acg` and `mod` are registered as instances.

---

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Level` (structure)

For an explicit `H : Host E`, a `Level H` is a structure with the following fields, in order.

1. `M`: a natural number.
2. `three_le`: a proof that $3\le M$.
3. `odd`: a proof that $M$ is odd.
4. `Mb`: an ideal of $\mathcal O_E$.
5. `fromK`: a proof that `Mb` equals the ideal generated by the set of elements $a\in\mathcal O_E$ such that $a\in\mathrm{Mb}$ and $a$ lies in the $\mathbb Z$-subalgebra of $\mathcal O_E$ generated by $H.w_0$.
6. `prod`: a proof that
   

$$
\mathrm{Mb}\cdot \mathrm{bar}(\mathrm{Mb})
   =
   \operatorname{span}\{(M: \mathcal O_E)\},
$$

   where $\mathrm{bar}(\mathrm{Mb})$ is the image ideal of `Mb` under the ring automorphism `H.bar`.
7. `coprime`: a proof that
   

$$
\mathrm{Mb}\sqcup \mathrm{bar}(\mathrm{Mb})=\top.
$$

8. `A`: a natural number.
9. `A_pos`: a proof that $0<A$.

---

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Level.M'` (def)

For implicit `H : Host E` and an explicit level $l:\mathrm{Level}(H)$, define

$$
l.M' = \operatorname{lcm}(l.M,l.A),
$$

the least common multiple of the natural numbers $l.M$ and $l.A$.

---

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Level.Dvd` (def)

For implicit `H : Host E` and explicit levels $l,l_2:\mathrm{Level}(H)$, the proposition

$$
l \mid l_2
$$

is defined to mean the conjunction of the following three conditions:

1. $l.M$ divides $l_2.M$ in $\mathbb N$;
2. the ideal $l_2.\mathrm{Mb}$ is contained in the ideal $l.\mathrm{Mb}$;
3. $l.A$ divides $l_2.A$ in $\mathbb N$.

---

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Level.GoodAt` (def)

For implicit `H : Host E`, an explicit level $l:\mathrm{Level}(H)$, and an explicit natural number $p$, the proposition $l.\mathrm{GoodAt}(p)$ is defined as

$$
3\le \frac{l.M}{p^{v_p(l.M)}},
$$

where $v_p(l.M)$ is the exponent of $p$ in the prime factorization of $l.M$. There is no assumption that $p$ is prime.

---

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SAB` (structure)

For an explicit `H : Host E` and an explicit scheme $S:\mathrm{Scheme}_{0}$, a `SAB H S` is a structure with the following fields, in order.

1. `G`: an object of the slice category `Over S`.
2. `grp`: an instance giving `GrpObj G`.
3. `comm`: an instance giving `IsCommMonObj G`.
4. `semi`: a proof of `IsSemiAbelian G`.
5. `act`: an object `OAct (𝓞 E) G`, i.e. an action of $\mathcal O_E$ on the group object $G$ by group-scheme endomorphisms.
6. `PP`: a rigidified line bundle `RigLB G` on $G$.
7. `cub`: a cubical structure `CubicalStr G PP`.
8. `sym`: a proof that `PP` satisfies `RigLB.IsSymmetric`.
9. `adj`: for every $a\in\mathcal O_E$, an `LBIso` between the two line bundles obtained by applying `cubeLB` to $G$ with the following two pairs of morphisms:
   - first pair: $(\mathrm{fst}_{G,G}\circ \mathrm{act}(a),\ \mathrm{snd}_{G,G})$;
   - second pair: $(\mathrm{fst}_{G,G},\ \mathrm{snd}_{G,G}\circ \mathrm{act}(\mathrm{bar}(a)))$,
   both applied to `PP.L`.
10. `prim`: an `LBIso` between `PP.L` and the line bundle obtained by applying `cubeLB` to $G$ with the pair of morphisms $(\mathrm{id}_G,\ \mathrm{act}(H.w_0))$ and line bundle `PP.L`.

The fields `grp` and `comm` are registered as instances.

---

## D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SABMap` (structure)

For implicit `H : Host E`, implicit `S' : Scheme.{0}`, the ambient implicit $S:\mathrm{Scheme}_{0}$, and explicit objects

$$
t':\mathrm{SAB}(H,S'),\qquad t:\mathrm{SAB}(H,S),\qquad f:S'\to S,
$$

a `SABMap t' t f` is a structure with the following fields, in order.

1. `cm`: a `CubeMap t'.G t.G`.
2. `cart`: a proof of `IsGrpPullback t'.G t.G f cm.F`; thus the underlying morphism `cm.F` is a group pullback along $f$.
3. `base`: a proof that `cm.e = f`, after identifying the unit object over $S'$ with $S'$ and the unit object over $S$ with $S$.
4. `act`: for every $a\in\mathcal O_E$,
   

$$
(t'.\mathrm{act}.\mathrm{act}(a))_{\mathrm{left}}\circ cm.F
   =
   cm.F\circ (t.\mathrm{act}.\mathrm{act}(a))_{\mathrm{left}}.
$$

   In other words, `cm.F` is equivariant for the two $\mathcal O_E$-actions.
5. `lin`: a proof of `cm.IsPullCubical t'.cub t.cub`.

---

## D9. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SABMap.φ` (abbrev)

For implicit `H`, implicit `S'`, implicit $S$, implicit $t'$, implicit $t$, implicit $f$, and an explicit map $m:\mathrm{SABMap}(t',t,f)$, the abbreviation

$$
m.\varphi
$$

is the underlying scheme morphism

$$
m.cm.F : t'.G_{\mathrm{left}}\to t.G_{\mathrm{left}}.
$$

---

## D10. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.unitOn` (def)

For an implicit type $R$ in `Type` (Type 0) with `CommRing R`, and an explicit unit $u:R^\times$, the definition `unitOn u` produces a unit of the global sections

$$
\Gamma(\operatorname{Spec}R,\top)^\times.
$$

It is obtained by transporting $u$ along the canonical ring isomorphism between $R$ and $\Gamma(\operatorname{Spec}R,\top)$, in the direction $R\to\Gamma(\operatorname{Spec}R,\top)$ (via the inverse of `Scheme.ΓSpecIso`).

---

## D11. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.epsPt` (abbrev)

In the Lie section, for an implicit field $k$ in `Type` (Type 0), ambient implicit $S$, and an explicit morphism $t:\operatorname{Sp}k\to S$, the abbreviation `epsPt t` is the object of `Over S` whose underlying scheme is

$$
\operatorname{Sp}(k[\varepsilon]/(\varepsilon^2)),
$$

the spectrum of the dual numbers over $k$, and whose structure morphism to $S$ is the composition

$$
\operatorname{Sp}(k[\varepsilon]/(\varepsilon^2))
\longrightarrow \operatorname{Sp}k
\longrightarrow S,
$$

where the first map is induced by the algebra map $k\to k[\varepsilon]/(\varepsilon^2)$.

---

## D12. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.epsScale` (def)

For an implicit field $k$ in `Type` (Type 0) and an explicit element $c\in k$, the definition `epsScale c` is the ring endomorphism of the dual numbers $k[\varepsilon]/(\varepsilon^2)$ induced by the $k$-linear map $c\cdot \mathrm{id}$ on the square-zero component. Concretely, on $a+b\varepsilon$ it sends

$$
a+b\varepsilon\longmapsto a+c\,b\,\varepsilon.
$$

---

## D13. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsLieEigen` (def)

For implicit types and structures

$$
O \text{ with } \mathtt{CommRing},\qquad
G:\mathrm{Over}\,S \text{ with } \mathtt{GrpObj},
$$

implicit field $k$, implicit scheme $S$, and explicit data

$$
\mathrm{act}:\mathrm{OAct}(O,G),\quad
t:\operatorname{Sp}k\to S,\quad
\tau:O\to k,\quad
v:\mathrm{epsPt}(t)\to G,
$$

the proposition `IsLieEigen act t τ v` says the following two conditions hold.

1. After reducing $v$ modulo $\varepsilon$, i.e. precomposing its underlying morphism with the map
   

$$
\operatorname{Sp}k\longrightarrow \operatorname{Sp}(k[\varepsilon]/(\varepsilon^2))
$$

   induced by the projection $k[\varepsilon]/(\varepsilon^2)\to k$, one obtains the identity element of the group
   

$$
\operatorname{Hom}_{\mathrm{Over}\,S}(\mathrm{Over.mk}(t),G).
$$

2. For every $a\in O$, composing $v$ with the action $\mathrm{act}(a)$ on the target equals precomposing $v$ with the map on spectra induced by `epsScale (τ a)`. Equivalently,
   

$$
\mathrm{act}(a)\circ v
   =
   v\circ \operatorname{Spec}(\mathrm{epsScale}(\tau(a))).
$$

---

## D14. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.LieMult` (def)

For implicit $O$ with `CommRing O`, implicit $G:\mathrm{Over}\,S$ with `GrpObj G`, implicit field $k$, implicit scheme $S$, and explicit data

$$
\mathrm{act}:\mathrm{OAct}(O,G),\quad
t:\operatorname{Sp}k\to S,\quad
\tau:O\to k,\quad
n:\mathbb N,
$$

the proposition `LieMult act t τ n` says that there exists a family

$$
v:\mathrm{Fin}(n)\to \operatorname{Hom}_{\mathrm{Over}\,S}(\mathrm{epsPt}(t),G)
$$

such that:

1. every $v_i$ satisfies `IsLieEigen act t τ (v i)`;
2. for every $w:\mathrm{epsPt}(t)\to G$ satisfying `IsLieEigen act t τ w`, there is a unique coefficient vector
   

$$
c:\mathrm{Fin}(n)\to k
$$

   for which there exists a family
   

$$
u:\mathrm{Fin}(n)\to \operatorname{Hom}_{\mathrm{Over}\,S}(\mathrm{epsPt}(t),G)
$$

   such that for every $i$,
   

$$
(u_i)_{\mathrm{left}}
   =
   \operatorname{Spec}(\mathrm{epsScale}(c_i))\circ (v_i)_{\mathrm{left}},
$$

   and such that $w$ equals the product in the group $\operatorname{Hom}_{\mathrm{Over}\,S}(\mathrm{epsPt}(t),G)$ of the list $u_0,u_1,\dots,u_{n-1}$.

Thus $n$ is the dimension of the $\tau$-eigenspace, with $v$ a basis in the sense of unique coefficients.

---

## D15. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.DetCond` (def)

For implicit `H : Host E`, an explicit datum $D:\mathrm{Datum}(H)$, an implicit group object $G:\mathrm{Over}\,S$ with `GrpObj G`, an explicit action

$$
\mathrm{act}:\mathrm{OAct}(\mathcal O_E,G),
$$

an explicit morphism $t:\operatorname{Sp}k\to S$, and an explicit element $\rho\in k$, the proposition `DetCond D act t ρ` says:
for every ring homomorphism

$$
\tau:\mathcal O_E\to k,
$$

one has both implications

$$
\tau(H.\mathrm{rt})=\rho \implies \mathrm{LieMult}(\mathrm{act},t,\tau,D.p),
$$

and

$$
\tau(H.\mathrm{rt})\ne \rho \implies \mathrm{LieMult}(\mathrm{act},t,\tau,D.q).
$$

Thus the $\tau$-eigenspace has dimension $D.p$ exactly when $\tau(H.\mathrm{rt})=\rho$, and dimension $D.q$ otherwise.

---

## D16. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Base` (structure)

For implicit `H : Host E`, an explicit level $l:\mathrm{Level}(H)$, an explicit type $B$ in `Type` (Type 0) with `CommRing B`, a `Base l B` is a structure with the following fields, in order.

1. `unit`: for every natural number $n>0$, the image of $n$ in $B$ is a unit.
2. `ρ`: an element of $B$.
3. `ρ_sq`: a proof that
   

$$
\rho^2=-(H.d)
$$

   in $B$, where $H.d$ is cast to $B$.
4. `ζ`: an element of $B$.
5. `ζ_prim`: a proof that $\zeta$ is a primitive $l.A$-th root of unity in $B$.

---

## D17. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.TateIso` (structure)

For implicit `H : Host E`, explicit datum $D:\mathrm{Datum}(H)$, explicit type $k$ in `Type` (Type 0) with `Field k`, explicit type $Q$ in `Type` (Type 0) with `Group Q`, explicit function

$$
\mathrm{act}:\mathcal O_E\to Q\to Q,
$$

and explicit predicate

$$
e:\mathbb N\to Q\to Q\to k^\times\to \mathrm{Prop},
$$

a `TateIso D k Q act e` is a structure with the following fields, in order.

1. `ζ`: a sequence $\mathbb N\to k^\times$.
2. `ζ_prim`: for every $n>0$, $\zeta_n$ is a primitive $n$-th root of unity in $k$.
3. `ζ_pow`: for all $n,m>0$,
   

$$
\zeta_{nm}^{\,m}=\zeta_n.
$$

4. `ev`: a function $\mathbb N\to \mathrm{La}\to Q$.
5. `add`: for every $n$ and $a,b\in\mathrm{La}$,
   

$$
ev_n(a+b)=ev_n(a)\,ev_n(b).
$$

6. `lin`: for every $n$, $c\in\mathcal O_E$, and $a\in\mathrm{La}$,
   

$$
ev_n(c\cdot a)=\mathrm{act}(c)(ev_n(a)).
$$

7. `ker`: for every $n>0$ and $a\in\mathrm{La}$,
   

$$
ev_n(a)=1 \iff \exists b\in\mathrm{La},\ a=n\cdot b.
$$

8. `onto`: for every $n>0$ and $x\in Q$,
   

$$
x^n=1 \iff \exists a\in\mathrm{La},\ ev_n(a)=x.
$$

9. `tower`: for every $n,m>0$ and $a\in\mathrm{La}$,
   

$$
(ev_{nm}(a))^m=ev_n(a).
$$

10. `isom`: for every $n>0$ and $a,b\in\mathrm{La}$,
    

$$
e\bigl(n,ev_n(a),ev_n(b),\zeta_n^{D.EF(a,b)}\bigr).
$$

---

## D18. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Obj` (structure)

For implicit `H : Host E`, explicit datum $D:\mathrm{Datum}(H)$, explicit level $l:\mathrm{Level}(H)$, implicit type $B$ in `Type` (Type 0) with `CommRing B`, explicit base $b:\mathrm{Base}(l,B)$, ambient implicit $S$, and explicit morphism $s:S\to\operatorname{Sp}B$, an `Obj D l b s` is a structure with the following fields, in order.

1. `t`: a `SAB H S`.
2. `proper`: a proof that the structure morphism $t.G_{\mathrm{hom}}$ is proper.
3. `ample`: a proof of `Out.RelAmple t.G t.PP.L`.
4. `ktriv`: a proof of `Out.KTriv t.G t.PP.L`.
5. `eta`: a function from $D.\mathrm{La}$ to morphisms
   

$$
\mathbf 1_{\mathrm{Over}\,S}\to t.G,
$$

   i.e. sections of $t.G$ over $S$.
6. `eta_add`: for every $a,c\in D.\mathrm{La}$,
   

$$
\eta(a+c)=\eta(a)\eta(c)
$$

   in the group of sections.
7. `eta_ker`: for every $a$ in the submodule
   

$$
l.\mathrm{Mb}\cdot \top\subseteq D.\mathrm{La},
$$

   one has $\eta(a)=1$.
8. `etaA`: another function from $D.\mathrm{La}$ to sections $\mathbf 1_{\mathrm{Over}\,S}\to t.G$.
9. `etaA_add`: for every $a,c\in D.\mathrm{La}$,
   

$$
\eta_A(a+c)=\eta_A(a)\eta_A(c).
$$

10. `etaA_ker`: for every $a\in D.\mathrm{La}$,
    

$$
\eta_A(l.A\cdot a)=1.
$$

11. `geom`: for every algebraically closed field $k$ in `Type` (Type 0), every morphism
    

$$
x:\operatorname{Sp}k\to S,
$$

    and every ring homomorphism $\beta:B\to k$ satisfying
    

$$
x\circ s=\operatorname{Sp}(\beta),
$$

    the following hold:
    - `DetCond D t.act x (β b.ρ)` holds;
    - there exists a `TateIso` $I$ with parameters $D$, $k$, the group
      

$$
Q=\operatorname{Hom}_{\mathrm{Over}\,S}(\mathrm{Over.mk}(x),t.G),
$$

      the action
      

$$
(a,g)\mapsto g\circ t.\mathrm{act}.\mathrm{act}(a),
$$

      and the predicate
      

$$
e(n,g,g',c)=\mathrm{Out.WeilIs}(t.G,t.PP.L,n,g,g',\mathrm{unitOn}(c)),
$$

      such that:
      1. $(I.\zeta_{l.A}:k)=\beta(b.\zeta)$;
      2. for every $a\in D.\mathrm{La}$,
         

$$
\mathrm{toUnit}(\mathrm{Over.mk}(x))\circ \eta_A(a)
         =
         I.ev_{l.A}(a);
$$

      3. for every $a$ in the submodule
         

$$
\mathrm{bar}(l.\mathrm{Mb})\cdot \top\subseteq D.\mathrm{La},
$$

         one has
         

$$
\mathrm{toUnit}(\mathrm{Over.mk}(x))\circ \eta(a)
         =
         I.ev_{l.M}(a).
$$

      Here $\mathrm{toUnit}(\mathrm{Over.mk}(x))$ is the unique morphism from $\mathrm{Over.mk}(x)$ to the terminal object over $S$, used to pull the sections back to the point $x$.

---

## D19. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ObjMap` (structure)

For implicit `H : Host E`, implicit datum $D:\mathrm{Datum}(H)$, implicit level $l:\mathrm{Level}(H)$, implicit types $B,B'$ in `Type` (Type 0) with `CommRing B` and `CommRing B'`, implicit bases

$$
b:\mathrm{Base}(l,B),\qquad b':\mathrm{Base}(l,B'),
$$

implicit schemes $S'$ in `Scheme.{0}` and ambient implicit $S$, implicit morphisms

$$
s':S'\to\operatorname{Sp}B',\qquad s:S\to\operatorname{Sp}B,
$$

and explicit objects

$$
o':\mathrm{Obj}(D,l,b',s'),\qquad o:\mathrm{Obj}(D,l,b,s),\qquad f:S'\to S,
$$

an `ObjMap o' o f` extends the map

$$
\mathrm{SABMap}(o'.t,o.t,f).
$$

Thus it contains the inherited fields `cm`, `cart`, `base`, `act`, and `lin` from D8, with $t'=o'.t$ and $t=o.t$. In addition, it has the following two new fields, in order.

1. `eta`: for every $a\in D.\mathrm{La}$,
   

$$
(o'.\eta(a))_{\mathrm{left}}\circ cm.F
   =
   f\circ (o.\eta(a))_{\mathrm{left}}.
$$

2. `etaA`: for every $a\in D.\mathrm{La}$,
   

$$
(o'.\eta_A(a))_{\mathrm{left}}\circ cm.F
   =
   f\circ (o.\eta_A(a))_{\mathrm{left}}.
$$

Here `cm.F` is the underlying morphism of the inherited cube map, and the equalities state that the sections `eta` and `etaA` are compatible with $f$ and with `cm.F`.
