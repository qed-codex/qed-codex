---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/IsNsmul.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.TW"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c7974e858ec591d73864d7390de794ce65d92ad6db6faa94b5803d909271c745", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 21, "undecided": 3, "verified": 1, "wrong": 17}
---

# Setting

The module is a noncomputable section. It uses the ambient category-theoretic and algebraic-geometric notation from the reference material. A local instance makes the slice category `Over S` cartesian monoidal, so product pairings and projections such as `lift`, `fst`, and `snd` are available.

Throughout, `R` is a type in `Type` (universe 0), equipped with `[CommRing R]` and `[IsDomain R]`. Let $S=\operatorname{Spec}(R)$. Let $D$ be a `DegPre R`, and write $A=D.P.A$, with underlying scheme $A.left$. Let $L_D=D.P.L$, the line-bundle data on $A.left$. For a generator $t$ of a line bundle of the form `LB.LinComb L φ ε`, we write $\operatorname{Corr}_{L}(t,t')$ for `LB.Gen.Corr` applied to $t,t'$ with their attached index maps and coefficient functions. We write $\operatorname{Mul}_L(t,t')$ for `LB.mulGen`, $\operatorname{Inv}_L(t)$ for `LB.invGen`, and $\operatorname{Pull}_L(t,h)$ for `LB.pullGen` along $h$.

In the first part, $T$ is an object of `Over S`. In the second part, $W$ is an open subset of $S$. In D10 and D21, $F$ is a type in `Type` (universe 0), equipped with `[Field F]` and an algebra structure over `FractionRing R`.

---

D1. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.cT`

This is an abbreviation. Its explicit parameters are `D : DegPre R`, `T : Over S`, and `χ : D.X`. It defines the morphism

$$
c_{T,\chi} : T \longrightarrow A
$$

in `Over S` by composing the canonical morphism $T\to 1_S$ with the section $D.c(\chi):1_S\to A$. Thus

$$
c_{T,\chi}=(\text{canonical }T\to1_S)\circ D.c(\chi).
$$

D2. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.zeroT`

This is an abbreviation. Its explicit parameters are `D : DegPre R` and `T : Over S`. It defines

$$
0_T : T \longrightarrow A
$$

as the composite of the canonical morphism $T\to1_S$ with the unit section $e_A:1_S\to A$ of $A$. Thus $0_T$ is the zero morphism over $T$.

D3. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.gtφT`

This is a definition. Its explicit parameters are `D : DegPre R`, `T : Over S`, `b : T → A`, and `χ : D.X`. It returns a function

$$
\operatorname{gtφT}_T(b,\chi) : \operatorname{Fin}4 \to (T.left \to A.left).
$$

For the four indices $0,1,2,3$, its values are the underlying scheme morphisms of:
1. $c_{T,\chi}+_A b$, using the group addition on morphisms into $A$;
2. $c_{T,\chi}$;
3. $b$;
4. $0_T$.

D4. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.cubAtT`

This is a definition. Its explicit parameters are `D : DegPre R`, `T : Over S`, and morphisms $x,x',y:T\to A$. Let

$$
h_{x,x',y} = \bigl(x\times x'\times y\bigr).left : T.left \longrightarrow (A\otimes A\otimes A).left
$$

be the underlying morphism of the triple product $x\times x'\times y$ in `Over S`. Then `cubAtT` is the generator on $T.left$ obtained by pulling back the cubic generator $D.cub.t$ along $h_{x,x',y}$, using the index set `Semi.thK`, the index maps

$$
k \mapsto h_{x,x',y}\circ \operatorname{thφ}(A,\operatorname{x3}(A),k),
$$

and the coefficient function `Semi.thε`. Equivalently, it is

$$
\operatorname{Pull}_{L_D}\bigl(D.cub.t,\; h_{x,x',y}\bigr)
$$

with the displayed index maps and coefficients.

D5. `ReciprocityTheory.ChartRestriction.G.Out.GtPt`

This is a structure. Its explicit parameters are `D : DegPre R` and `T : Over S`. A term $g:\operatorname{GtPt}(D,T)$ has the following fields, in order.

1. $b:T\to A$, a morphism in `Over S`.

2. For every $\chi:D.X$, a generator

$$
s_\chi : \operatorname{Gen}\bigl(\operatorname{LinComb}(L_D,\operatorname{gtφT}_T(b,\chi),\operatorname{gtε})\bigr)
$$

on $T.left$, where the index set is `Fin 4` and the coefficients are `DegPre.gtε`.

3. `isGen`: for every $\chi:D.X$, the generator $s_\chi$ satisfies `LB.Gen.IsGen`.

4. `s_zero`: the generator $s_0$ (where $0$ is the zero of $D.X$) is correlated via `LB.Gen.Corr` with `LB.oneGen(L_D)`. The latter uses the empty index set.

5. `mult`: for all $\chi,\chi':D.X$, the generator

$$
\operatorname{Mul}_{L_D}\bigl(s_{\chi+\chi'},\; \operatorname{cubAtT}_T(c_{T,\chi},c_{T,\chi'},b)\bigr)
$$

is correlated via `LB.Gen.Corr` with

$$
\operatorname{Mul}_{L_D}(s_\chi,s_{\chi'}).
$$

Here the products use the evident sum index sets and sum coefficient functions.

D6. `ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsZero`

This is a definition. The parameters `D` and `T` are implicit; the explicit parameter is $g:\operatorname{GtPt}(D,T)$. It defines the proposition $\operatorname{IsZero}(g)$ as the conjunction:
1. $g.b=0_T$;
2. for every $\chi:D.X$, $\operatorname{Corr}_{L_D}(g.s_\chi,\operatorname{oneGen}(L_D))$.

D7. `ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsAdd`

This is a definition. The parameters `D` and `T` are implicit; the explicit parameters are $g,g',g'':\operatorname{GtPt}(D,T)$. It defines $\operatorname{IsAdd}(g,g',g'')$ as the conjunction:
1. $g''.b=g.b+_A g'.b$;
2. for every $\chi:D.X$,

$$
\operatorname{Corr}_{L_D}\Bigl(
\operatorname{Mul}_{L_D}\bigl(g''.s_\chi,\operatorname{cubAtT}_T(c_{T,\chi},g.b,g'.b)\bigr),
\operatorname{Mul}_{L_D}(g.s_\chi,g'.s_\chi)
\Bigr).
$$

D8. `ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsNsmul`

This is a definition. The parameters `D` and `T` are implicit; the explicit parameters are $k:\mathbb N$ and $g,h:\operatorname{GtPt}(D,T)$. It defines $\operatorname{IsNsmul}(k,g,h)$ as the existence of a sequence

$$
gs:\operatorname{Fin}(k+1)\to\operatorname{GtPt}(D,T)
$$

such that:
1. $gs(0)$ satisfies `IsZero`;
2. for every $i:\operatorname{Fin}k$, one has $\operatorname{IsAdd}(gs(i),g,gs(i+1))$ (with the standard cast of indices);
3. $gs(\operatorname{last}k)=h$.

Thus $h$ is a $k$-fold sum of $g$.

D9. `ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsPull`

This is a definition. The parameters `D` and `T` are implicit, and there is an implicit further object $T':\operatorname{Over}S$. The explicit parameters are:
- $h:T'.left\to T.left$, a morphism of underlying schemes;
- $g:\operatorname{GtPt}(D,T)$;
- $g':\operatorname{GtPt}(D,T')$.

It defines $\operatorname{IsPull}(h,g,g')$ as the conjunction:
1. $g'.b.left = h\circ g.b.left$;
2. for every $\chi:D.X$,

$$
\operatorname{Corr}_{L_D}\bigl(g'.s_\chi,\operatorname{Pull}_{L_D}(g.s_\chi,h)\bigr).
$$

Here $g'.s_\chi$ uses the maps $\operatorname{gtφT}_{T'}(g'.b,\chi)$ and coefficients `gtε`, while the pulled-back generator uses the maps $h\circ\operatorname{gtφT}_{T}(g.b,\chi)$ and the same coefficients.

D10. `ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsPullF`

This is a definition. The parameters `D` and `T` are implicit. The explicit parameters are $F:\operatorname{Type}$ with `[Field F]` and `[Algebra (FractionRing R) F]`, then
- $x:\operatorname{Spec}(F)\to T.left$;
- $g:\operatorname{GtPt}(D,T)$;
- $g':\operatorname{GtPtF}(D,F)$.

It defines $\operatorname{IsPullF}(F,x,g,g')$ as the conjunction:
1. $g'.b.left = x\circ g.b.left$;
2. for every $\chi:D.X$,

$$
\operatorname{Corr}_{L_D}\bigl(g'.s_\chi,\operatorname{Pull}_{L_D}(g.s_\chi,x)\bigr).
$$

Here $g'.s_\chi$ uses the maps from `DegPre.gtφ` for $D,F,g'.b,\chi$ and coefficients `gtε`.

D11. `ReciprocityTheory.ChartRestriction.G.Out.TW`

This is an abbreviation. For an open $W\subseteq S$, it defines the object

$$
\operatorname{TW}(W)=\operatorname{Over.mk}(W.\iota)
$$

of `Over S`, whose underlying scheme is $W.toScheme$ and whose structure morphism is the open immersion $W.\iota:W.toScheme\to S$. The section variable `D` is not used in this declaration; it depends only on $R$ and $W$.

D12. `ReciprocityTheory.ChartRestriction.G.Out.overW`

This is an abbreviation. For $T:\operatorname{Over}(W.toScheme)$, it defines the object

$$
\operatorname{overW}(W,T)=\operatorname{Over.map}(W.\iota)(T)
$$

of `Over S`, obtained by composing the structure morphism $T.hom:T.left\to W.toScheme$ with $W.\iota$. The section variable `D` is not used; it depends only on $R,W,T$.

D13. `ReciprocityTheory.ChartRestriction.G.Out.PsiOn`

This is a structure. Its explicit parameters are `D : DegPre R` and `W : S.Opens`. A term $\psi W:\operatorname{PsiOn}(D,W)$ has the following fields, in order.

1. For every $\chi:D.X$, a generator

$$
\psi W.\psi_\chi
$$

on $W.toScheme$, for the line bundle `LB.LinComb` of $L_D$ with index set `PUnit`, index map the underlying morphism of

$$
(\text{canonical }\operatorname{TW}(W)\to1_S)\circ D.c(\chi),
$$

and coefficient $-1$.

2. `psi_gen`: for every $\chi:D.X$, the generator $\psi W.\psi_\chi$ satisfies `LB.Gen.IsGen`.

3. `psi_eq`: for every $\chi:D.X$,

$$
\operatorname{Corr}_{L_D}\Bigl(
\operatorname{Pull}_{L_D}(\psi W.\psi_\chi,r_W),
\operatorname{Pull}_{L_D}(D.\psi_\chi,\iota_V)
\Bigr),
$$

where $V=(jK R)^{-1}(W)$, the morphism $r_W:V.toScheme\to W.toScheme$ is the restriction of $jK R$ to the preimage open $W$ (written $jK R\mid_W$ in the source), and $\iota_V:V.toScheme\to\operatorname{Spec}(\operatorname{FractionRing}R)$ is the open inclusion.

D14. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.rigW`

This is a definition. Its explicit parameters are `D : DegPre R` and `W : S.Opens`. It is the generator on $W.toScheme$ obtained by pulling back the rigidification generator $D.rig$ along the underlying morphism of the canonical map $\operatorname{TW}(W)\to1_S$. In symbols,

$$
\operatorname{rigW}(D,W)=\operatorname{Pull}_{L_D}\bigl(D.rig,u_W\bigr),
$$

where $u_W:W.toScheme\to(1_S).left$ is the underlying morphism of that canonical map.

D15. `ReciprocityTheory.ChartRestriction.G.Out.PsiOn.tau`

This is a definition. The parameters `D` and `W` are implicit; the explicit parameters are $\psi W:\operatorname{PsiOn}(D,W)$ and $a,b:D.X$. It defines a generator $\tau(\psi W,a,b)$ on $W.toScheme$ by the composite

$$
\operatorname{Mul}_{L_D}\Bigl(
  \operatorname{Mul}_{L_D}\bigl(
    \operatorname{Mul}_{L_D}(\psi W.\psi_{a+b},\operatorname{Inv}_{L_D}(\psi W.\psi_a)),
    \operatorname{Inv}_{L_D}(\psi W.\psi_b)
  \bigr),
  \operatorname{Inv}_{L_D}(\operatorname{rigW}(D,W))
\Bigr).
$$

Informally, it represents $\psi(a+b)\,\psi(a)^{-1}\,\psi(b)^{-1}\,\operatorname{rigW}^{-1}$, using the `mulGen` and `invGen` operations.

D16. `ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsIotaW`

This is a definition. The parameters `D`, `W`, and $T:\operatorname{Over}(W.toScheme)$ are implicit. The explicit parameters are $\psi W:\operatorname{PsiOn}(D,W)$, $y:D.X$, and $g:\operatorname{GtPt}(D,\operatorname{overW}(W,T))$. It defines $\operatorname{IsIotaW}(\psi W,y,g)$ as the conjunction:
1. $g.b=c_{T,y}$, where $c_{T,y}$ is `cT` for the object $\operatorname{overW}(W,T)$;
2. for every $\chi:D.X$,

$$
\operatorname{Corr}_{L_D}\bigl(g.s_\chi,\operatorname{Pull}_{L_D}(\tau(\psi W,y,\chi),T.hom)\bigr),
$$

where $T.hom:T.left\to W.toScheme$ is the structure morphism of $T$.

D17. `ReciprocityTheory.ChartRestriction.G.Out.QkPtW`

This is a structure. Its explicit parameters are `D : DegPre R`, `W : S.Opens`, $\psi W:\operatorname{PsiOn}(D,W)$, $k:\mathbb N$, and $T:\operatorname{Over}(W.toScheme)$. A term of $\operatorname{QkPtW}(D,W,\psi W,k,T)$ has the following fields, in order.

1. $y:D.X$.

2. $g:\operatorname{GtPt}(D,\operatorname{overW}(W,T))$.

3. `eq`: there exists $h:\operatorname{GtPt}(D,\operatorname{overW}(W,T))$ such that

$$
\operatorname{IsNsmul}(k,g,h)
\quad\text{and}\quad
\operatorname{IsIotaW}(\psi W,y,h).
$$

D18. `ReciprocityTheory.ChartRestriction.G.Out.QkPtW.Equiv`

This is a definition. The parameters `D`, `W`, $\psi W$, $k$, and $T$ are implicit; the explicit parameters are $p,p':\operatorname{QkPtW}(D,W,\psi W,k,T)$. It defines $\operatorname{Equiv}(p,p')$ as the existence of $z:D.X$ such that
1. $p'.y=p.y+k\bullet z$, where $\bullet$ is the natural scalar multiplication in the additive group $D.X$;
2. there exists $h:\operatorname{GtPt}(D,\operatorname{overW}(W,T))$ such that

$$
\operatorname{IsIotaW}(\psi W,z,h)
\quad\text{and}\quad
\operatorname{IsAdd}(p.g,h,p'.g).
$$

D19. `ReciprocityTheory.ChartRestriction.G.Out.QkPtW.IsAdd`

This is a definition. The parameters `D`, `W`, $\psi W$, $k$, and $T$ are implicit; the explicit parameters are $p,p',p'':\operatorname{QkPtW}(D,W,\psi W,k,T)$. It defines $\operatorname{IsAdd}(p,p',p'')$ as the conjunction:
1. $p''.y=p.y+p'.y$;
2. $\operatorname{IsAdd}(p.g,p'.g,p''.g)$.

D20. `ReciprocityTheory.ChartRestriction.G.Out.QkPtW.IsPull`

This is a definition. The parameters `D`, `W`, $\psi W$, $k$, and $T$ are implicit, and there is an implicit further object $T':\operatorname{Over}(W.toScheme)$. The explicit parameters are:
- $h:T'\to T$, a morphism in `Over W.toScheme`;
- $p:\operatorname{QkPtW}(D,W,\psi W,k,T)$;
- $p':\operatorname{QkPtW}(D,W,\psi W,k,T')$.

It defines $\operatorname{IsPull}(h,p,p')$ as the conjunction:
1. $p'.y=p.y$;
2. $\operatorname{IsPull}(h.left,p.g,p'.g)$, where $h.left:T'.left\to T.left$ is the underlying scheme morphism.

D21. `ReciprocityTheory.ChartRestriction.G.Out.QkPtW.IsPullF`

This is a definition. The parameters `D`, `W`, $\psi W$, $k$, and $T$ are implicit. The explicit parameters are $F:\operatorname{Type}$ with `[Field F]` and `[Algebra (FractionRing R) F]`, then
- $x:\operatorname{Spec}(F)\to T.left$;
- $p:\operatorname{QkPtW}(D,W,\psi W,k,T)$;
- $p':\operatorname{QkPt}(D,F,k)$, where `QkPt` is the reference structure.

It defines $\operatorname{IsPullF}(F,x,p,p')$ as the conjunction:
1. $p'.y=p.y$;
2. $\operatorname{IsPullF}(F,x,p.g,p'.g)$, using the predicate from D10.
