---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/SabComp.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.mul_left_congr", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.pushPt", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsGrpPullback.comp", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsGrpPullback.cancel", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.psum_single", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.hom_ext_triple", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.cubeMap_comp_proj_three", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.sabComp", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.sabCancel"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "033a088869467ac6182b021f921cb3c17ad0de2f09e7f4d00227da934522bc0c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 0, "verified": 9, "wrong": 0}
---

# Setting

The entire module is a `noncomputable section`. All declarations below live in the namespace  
`ReciprocityTheory.ChartRestriction.G.Geo.Tor`. The module opens `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `NumberField`, and the namespace `ReciprocityTheory.ChartRestriction.G.Semi`.

All scheme variables occurring directly in the declarations are objects of `Scheme.{0}`. For a scheme $S$, `Over S` denotes the slice category of schemes over $S$. For an object $G$ of `Over S`, `GrpObj G` denotes a group-object structure, and `IsCommMonObj G` a commutative-monoid-object structure. If $x$ is a morphism in a slice category, its underlying scheme morphism is written $x_{\mathrm{left}}$.

The symbols `G3`, `x3`, `psum`, `padd`, `pzero`, `eSec`, `CubeMap`, `IsGrpPullback`, `SAB`, `SABMap`, `PullCubCompSt`, `PullCubCancelSt`, `SABCompSt`, and `SABCancelSt` are those of the referenced development. In particular, `G3 G` is the triple tensor product $G\otimes G\otimes G$ in `Over S`, and `x3 G : Fin 3 → (G3 G ⟶ G)` are its three projections.

The only definition introduced in this module is `pushPt`; it is noncomputable because the whole module is in a noncomputable section. All other declarations are theorems.

---

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.mul_left_congr` (theorem)

Let $S$ and $X$ be schemes in `Scheme.{0}`, let $G$ be an object over $S$ with a group-object structure, and let $a,b:X\to S$ be morphisms. Assume $h:a=b$. Let

$$
x,y:\operatorname{Over.mk}(a)\to G,\qquad
x',y':\operatorname{Over.mk}(b)\to G
$$

be slice morphisms, and assume

$$
h_x:x_{\mathrm{left}}=x'_{\mathrm{left}},\qquad
h_y:y_{\mathrm{left}}=y'_{\mathrm{left}}.
$$

Then the underlying morphism of the product $x*y$ equals the underlying morphism of the product $x'*y'$:

$$
(x*y)_{\mathrm{left}}=(x'*y')_{\mathrm{left}}.
$$

Here the products are taken in the group structure on the Hom-sets in the slice category.

The explicit parameters are $h,x,y,x',y',h_x,h_y$; the others are implicit.

Proof: substitute $a=b$. Then the hypotheses $h_x$ and $h_y$, using extensionality of slice morphisms, give $x=x'$ and $y=y'$. After substituting these equalities, both sides are definitionally equal, so the result is reflexivity.

---

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.pushPt` (def)

Let $S,S'$ be schemes in `Scheme.{0}`, let $G'$ be over $S'$, let $G$ be over $S$, let $f:S'\to S$, and let $\varphi:G'_{\mathrm{left}}\to G_{\mathrm{left}}$. Assume

$$
w:\quad G_{\mathrm{hom}}\circ\varphi = f\circ G'_{\mathrm{hom}}.
$$

For an object $T$ over $S'$ and a slice morphism $x:T\to G'$, `pushPt` defines a slice morphism

$$
\operatorname{pushPt}(w,x):\operatorname{Over.mk}(T_{\mathrm{hom}}\circ f)\to G.
$$

Its underlying scheme morphism is

$$
x_{\mathrm{left}}\circ\varphi:T_{\mathrm{left}}\to G_{\mathrm{left}}.
$$

The structure-map condition is

$$
(x_{\mathrm{left}}\circ\varphi)\circ G_{\mathrm{hom}}
=
T_{\mathrm{hom}}\circ f,
$$

which follows from $w$ and the compatibility of $x$ with the structure maps.

The explicit parameters are $w$ and $x$; $S,S',G',G,f,\varphi,T$ are implicit. This definition is noncomputable.

---

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsGrpPullback.comp` (theorem)

Let $S,S',S''$ be schemes in `Scheme.{0}`. Let $G$ be over $S$, $G'$ over $S'$, and $G''$ over $S''$, each with a group-object structure. Let

$$
f:S'\to S,\qquad g:S''\to S',\qquad
\varphi:G'_{\mathrm{left}}\to G_{\mathrm{left}},\qquad
\varphi':G''_{\mathrm{left}}\to G'_{\mathrm{left}}.
$$

Assume

$$
h':\operatorname{IsGrpPullback}(G'',G',g,\varphi')
$$

and

$$
h:\operatorname{IsGrpPullback}(G',G,f,\varphi).
$$

Then

$$
\operatorname{IsGrpPullback}(G'',G,\;S''\xrightarrow{g}S'\xrightarrow{f}S,\;\varphi\circ\varphi').
$$

The explicit parameters are $h'$ and $h$; the others are implicit.

Proof: the cartesian-square part is obtained by horizontal pasting of the cartesian squares contained in $h'$ and $h$. For the compatibility with multiplication, take an object $T$ over $S''$, morphisms $x,y:T\to G''$, and morphisms $x_0,y_0$ over the composite base $T_{\mathrm{hom}}\circ f\circ g$ to $G$, with the required underlying equalities. The second part of $h'$ is applied first, after pushing $x$ and $y$ along the square equality of $h'$ to objects over $T_{\mathrm{hom}}\circ g$. Then the second part of $h$ is applied on the resulting object over $S'$. The two resulting product equalities are identified using `mul_left_congr` to compare the two associativity-related base morphisms $T_{\mathrm{hom}}\circ(g\circ f)$ and $(T_{\mathrm{hom}}\circ g)\circ f$, and then composition associativity gives the required equality.

---

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsGrpPullback.cancel` (theorem)

Let $S,S',S''$ be schemes in `Scheme.{0}`, let $G,G',G''$ be group objects over $S,S',S''$, respectively, and let

$$
f:S'\to S,\qquad g:S''\to S',\qquad
\varphi:G'_{\mathrm{left}}\to G_{\mathrm{left}},\qquad
\varphi':G''_{\mathrm{left}}\to G'_{\mathrm{left}}.
$$

Assume

$$
h:\operatorname{IsGrpPullback}(G',G,f,\varphi),
$$

$$
n:\operatorname{IsGrpPullback}(G'',G,\;S''\xrightarrow{g}S'\xrightarrow{f}S,\;\varphi\circ\varphi'),
$$

and the square-compatibility equality

$$
w:\quad G'_{\mathrm{hom}}\circ\varphi' = g\circ G''_{\mathrm{hom}}.
$$

Then

$$
\operatorname{IsGrpPullback}(G'',G',g,\varphi').
$$

The explicit parameters are $h,n,w$; the others are implicit.

Proof: the cartesian-square part is obtained by right cancellation of pullback squares, using the square of $n$, the compatibility $w$, and the square of $h$. For the multiplication compatibility, take $T$ over $S''$, $x,y:T\to G''$, and $x_0,y_0$ over $T_{\mathrm{hom}}\circ g$ to $G'$ with the required underlying equalities. Apply the multiplicative property of $h$ on the object $\operatorname{Over.mk}(T_{\mathrm{hom}}\circ g)$, using $x_0,y_0$ and their pushforwards to $G$. Apply the multiplicative property of $n$ on $T$, using $x,y$ and their pushforwards to $G$. The two pushed products are compared by `mul_left_congr` using the associativity comparison between $T_{\mathrm{hom}}\circ(g\circ f)$ and $(T_{\mathrm{hom}}\circ g)\circ f$. Finally, the desired equality of morphisms to $G'_{\mathrm{left}}$ is checked by pullback extensionality for the square of $h$: one checks equality after composing to $G$, which is exactly the comparison just obtained, and equality after composing to $S'$, which follows from the structure-map equalities of $x_0,y_0,x,y$ and from $w$.

---

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.psum_single` (theorem)

Let $S$ be a scheme in `Scheme.{0}`, let $G$ be an object over $S$ with both a group-object and a commutative-monoid-object structure, let $T$ be over $S$, let

$$
x:Fin 3\to (T\to G)
$$

be a triple of slice morphisms, and let $i:Fin 3$. Then the partial sum over the singleton $\{i\}$ satisfies

$$
\operatorname{psum}(G,x,\{i\})=x(i).
$$

The explicit parameters are $G,x,i$; $S,T$ are implicit.

Proof: one first checks by finite case analysis that filtering `List.finRange 3` by membership in the singleton $\{i\}$ gives the one-element list $[i]$. Then `psum` unfolds to a fold of `padd` over that singleton, ending at `pzero`. The resulting expression is `padd G (x i) (pzero G T)`, and the group/monoid identity law for `pzero` gives $x(i)$. The proof uses the monoid-object identity lemma `MonObj.lift_comp_one_right`.

---

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.hom_ext_triple` (theorem)

Let $S$ be a scheme in `Scheme.{0}`, let $G$ be an object over $S$, let $X$ be a scheme in `Scheme.{0}`, and let

$$
a,b:X\to (G3 G)_{\mathrm{left}}
$$

be morphisms of schemes. Assume that for every $i:Fin 3$,

$$
a\circ (x3(G,i))_{\mathrm{left}}
=
b\circ (x3(G,i))_{\mathrm{left}}.
$$

Then $a=b$. No group-object structure on $G$ is assumed. The explicit parameter is $h$; $S,G,X,a,b$ are implicit.

Proof: using $i=0$ and the structure-map equality of the projection $x3(G,0)$, one obtains

$$
b\circ (G3 G)_{\mathrm{hom}}=a\circ (G3 G)_{\mathrm{hom}}.
$$

Set $T=\operatorname{Over.mk}(a\circ (G3 G)_{\mathrm{hom}})$. Define two slice morphisms $A,B:T\to G3 G$ whose underlying morphisms are $a$ and $b$, respectively. To prove $A=B$, use extensionality for the cartesian monoidal triple product: first compare the two morphisms after the first projection, which is the hypothesis at $i=0$; then compare after the second projection, which is the hypothesis at $i=1$; then compare after the third projection, which is the hypothesis at $i=2$. Extracting underlying scheme morphisms from $A=B$ gives $a=b$.

---

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.cubeMap_comp_proj_three` (theorem)

Let $S,S'$ be schemes in `Scheme.{0}`, let $G'$ be over $S'$ and $G$ over $S$, each with group-object and commutative-monoid-object structures. Let

$$
m:\operatorname{CubeMap}(G',G)
$$

and let $i:Fin 3$. Then the $i$-th projection compatibility holds:

$$
(x3(G,i))_{\mathrm{left}}\circ m_{F3}
=
m_F\circ (x3(G',i))_{\mathrm{left}}.
$$

Equivalently, the triple-product morphism $m_{F3}$ is compatible with the three projections $x3$. The explicit parameters are $m$ and $i$; all schemes and objects are implicit.

Proof: apply the `psum_comm` field of the cube map $m$ to the singleton finset $\{i\}$. Rewrite both sides using `psum_single` from D5. The resulting equality is exactly the desired one, up to symmetry.

---

## D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.sabComp` (theorem)

The theorem has one explicit parameter

$$
h_C:\operatorname{PullCubCompSt}.
$$

Its conclusion is

$$
\operatorname{SABCompSt}.
$$

Thus, assuming the reference proposition `PullCubCompSt`, the proposition `SABCompSt` holds.

Proof: `SABCompSt` is a universally quantified statement. Given a CM field $E$, a host $H$, schemes $S,S',S''$, SAB objects $t,t',t''$ over them, morphisms $f:S'\to S$, $g:S''\to S'$, an `SABMap` $m:t'\to t$ over $f$, and an `SABMap` $m':t''\to t'$ over $g$, one must produce an `SABMap` $n:t''\to t$ over the composite $S''\xrightarrow{g}S'\xrightarrow{f}S$, with

$$
n_\varphi=m'_\varphi\circ m_\varphi.
$$

The constructed `SABMap` $n$ has the following data.

- Its cube map is the composite cube map: the underlying morphism is $m'_F\circ m_F$, the triple-product morphism is $m'_{F3}\circ m_{F3}$, and the unit morphism is $m'_e\circ m_e$. The compatibility fields `e_comm` and `psum_comm` are obtained by associativity from the corresponding fields of $m$ and $m'$.
- The cartesian/group-pullback condition is obtained from D3, `IsGrpPullback.comp`, applied to the cartesian conditions of $m'$ and $m$.
- The base equality is $m'_e\circ m_e=g\circ f$, which follows from the base equalities of $m'$ and $m$.
- The action compatibility is checked by associativity: for each $a$, compose the two action equalities of $m'$ and $m$.
- The pull-cubical condition is exactly the hypothesis $h_C=\operatorname{PullCubCompSt}$, applied to the two cube maps $m$ and $m'$, their composite, the rigid line bundles and cubical structures of $t,t',t''$, with the three composite equalities for $F,F3,e$ holding reflexively, and using the pull-cubical conditions of $m$ and $m'$.
- The required equality $n_\varphi=m'_\varphi\circ m_\varphi$ is true by the definition of the composite underlying morphism.

---

## D9. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.sabCancel` (theorem)

The theorem has one explicit parameter

$$
h_C:\operatorname{PullCubCancelSt}.
$$

Its conclusion is

$$
\operatorname{SABCancelSt}.
$$

Thus, assuming `PullCubCancelSt`, the proposition `SABCancelSt` holds.

Proof: `SABCancelSt` is again universally quantified. Given $E,H,S,S',S''$, SAB objects $t,t',t''$, morphisms $f:S'\to S$, $g:S''\to S'$, an `SABMap` $m:t'\to t$ over $f$, and an `SABMap` $n:t''\to t$ over the composite $S''\xrightarrow{g}S'\xrightarrow{f}S$, one must produce an `SABMap` $m':t''\to t'$ over $g$, with

$$
n_\varphi=m'_\varphi\circ m_\varphi.
$$

Let $h_P$ be the cartesian square contained in the group-pullback condition of $m$. Since

$$
n_F\circ t_{\hom}=t''_{\hom}\circ(g\circ f),
$$

the pullback property of $h_P$ gives a lift

$$
F':t''.G_{\mathrm{left}}\to t'.G_{\mathrm{left}}
$$

such that

$$
F'\circ m_F=n_F
\quad\text{and}\quad
F'\circ t'.G_{\hom}=t''.G_{\hom}\circ g.
$$

Next one constructs the triple-product morphism $F'_3$. Let

$$
T=\operatorname{Over.mk}((G3(t''.G))_{\hom}\circ g).
$$

For each $i:Fin 3$, define a slice morphism $p_i:T\to t'.G$ with underlying morphism

$$
(x3(t''.G,i))_{\mathrm{left}}\circ F'.
$$

Let $L_3:T\to G3(t'.G)$ be the product/lift of $p_0,p_1,p_2$, and set

$$
F'_3=(L_3)_{\mathrm{left}}.
$$

Then for every $i$,

$$
(x3(t'.G,i))_{\mathrm{left}}\circ F'_3
=
F'\circ (x3(t''.G,i))_{\mathrm{left}}.
$$

Using the triple-product extensionality theorem D6 and the projection compatibility theorem D7 for $m$ and $n$, one obtains

$$
F'_3\circ m_{F3}=n_{F3}.
$$

Also, from the definition of $L_3$,

$$
F'_3\circ (G3(t'.G))_{\hom}
=
(G3(t''.G))_{\hom}\circ g.
$$

Now define the cube map $m'$ from $t''.G$ to $t'.G$ by taking the underlying morphism $F'$, the triple-product morphism $F'_3$, and the unit morphism $g$. The `e_comm` and `psum_comm` fields are verified using pullback extensionality for $h_P$: after composing to $t.G$, one uses the corresponding compatibility of $m$ and $n$ together with $F'\circ m_F=n_F$ and $F'_3\circ m_{F3}=n_{F3}$; after composing to $S'$, one uses $F'\circ t'.G_{\hom}=t''.G_{\hom}\circ g$ together with the structure-map equalities for the relevant unit sections and partial sums.

Let $h_{\mathrm{cart}}$ be the group-pullback condition of $n$, rewritten via $F'\circ m_F=n_F$. Then the group-pullback condition for $m'$ is obtained from D4, `IsGrpPullback.cancel`, applied to the cartesian condition of $m$, the rewritten cartesian condition $h_{\mathrm{cart}}$, and the equality $F'\circ t'.G_{\hom}=t''.G_{\hom}\circ g$. The base equality of $m'$ is $g=g$. The action compatibility for $m'$ is proved by pullback extensionality for $h_P$: after composing to $t.G$, it follows from the action compatibilities of $m$ and $n$ together with $F'\circ m_F=n_F$; after composing to $S'$, it follows from $F'\circ t'.G_{\hom}=t''.G_{\hom}\circ g$ and the structure-map equalities of the action morphisms.

Finally, the pull-cubical condition for $m'$ is exactly the hypothesis $h_C=\operatorname{PullCubCancelSt}$, applied to the cube maps $m$, $m'$, and $n$, with the required composite equalities:

$$
n_F=F'\circ m_F,\qquad
n_{F3}=F'_3\circ m_{F3},\qquad
n_e=g\circ m_e.
$$

The first two are the defining equalities of $F'$ and $F'_3$; the third follows from the base equalities of $n$ and $m$. The pull-cubical conditions of $m$ and $n$ are supplied, and the conclusion is the pull-cubical condition for $m'$. The final equality

$$
n_\varphi=m'_\varphi\circ m_\varphi
$$

is exactly $n_F=F'\circ m_F$, with $m'_\varphi=F'$ and $m_\varphi=m_F$.
