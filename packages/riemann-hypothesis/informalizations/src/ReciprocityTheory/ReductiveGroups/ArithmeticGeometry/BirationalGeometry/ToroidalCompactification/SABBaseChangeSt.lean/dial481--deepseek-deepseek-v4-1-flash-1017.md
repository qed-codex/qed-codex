---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/SABBaseChangeSt.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsSemiAbelian.pullback", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.SABBaseChangeSt"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7ebea3e73ee60c05e79db3abe54f18d7c9d74d1d55ae8dec271e27f6331c3386", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 5, "verified": 2, "wrong": 1}
---

# Setting

The whole module is a `noncomputable` section in the namespace
`ReciprocityTheory.ChartRestriction.G.Geo.Tor`. It opens
`AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`,
`CartesianMonoidalCategory`, `MonObj`, and `NumberField`; it also opens
`ReciprocityTheory.ChartRestriction.G.Semi` and the scoped notation
`CategoryTheory.Obj`.

There are two local variable contexts.

- In the “Transport” part, $K$ is a type with `Field K`, and $G_1,G_2$ are
  objects of the category of schemes over $\operatorname{Spec}(K)$ (more
  precisely over `Spec (CommRingCat.of K)`), each equipped with a group-object
  structure `GrpObj`. The declaration D1 explicitly omits these group-object
  assumptions.

- In the “Pull” part, $T,S,S'$ are schemes in universe $0$
  (`Scheme.{0}`), $p:T\to S'$, $f:S'\to S$, and $G$ is an object over
  $S$ equipped with a group-object structure `GrpObj G`. The declaration D7
  additionally assumes $G$ is a commutative monoid object.

All schemes appearing in the pullback constructions are in universe $0$. The
host field $E$ in D8 is a type in a universe with `Field`, `NumberField`, and
`IsCMField` instances.

---

### D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.isIso_inv_left`

Let $K$ be a field, and let $G_1,G_2$ be objects over
$\operatorname{Spec}(K)$ (group-object structures are omitted for this
statement). For every isomorphism

$$
e : G_1 \cong G_2
$$

in the over-category, the underlying scheme morphism $e^{-1}_{\mathrm{left}}$
(the left component of the inverse isomorphism $e^{-1}$) is an isomorphism of
schemes.

Proof: apply the forgetful functor from over-schemes to schemes to the inverse
isomorphism $e^{-1}$. A functor sends isomorphisms to isomorphisms; the proof
uses `Functor.map_isIso`.

---

### D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.torusExtOfIso`

Let $K$ be a field, and let $G_1,G_2$ be group objects over
$\operatorname{Spec}(K)$. Given an isomorphism

$$
e : G_1 \cong G_2,
$$

an assumption that $e_{\hom}$ is a monoid homomorphism, and a torus
extension $T$ of $G_1$, this definition constructs a torus extension of
$G_2$.

The resulting torus extension has the following fields.

- The lattice $X$ is $T.X$, with the same additive group structure, the same
  proof that it is a free $\mathbb Z$-module, and the same proof that it is a
  finite $\mathbb Z$-module.
- The abelian scheme $B$ is $T.B$, with the same group-object structure and
  the same proof that it is an abelian scheme.
- The quotient morphism is
  

$$
q := e^{-1} \circ T.q : G_2 \to B.
$$

  Its monoid-homomorphism property is inferred from the corresponding property
  of $T.q$ and the fact that $e^{-1}$ is a monoid homomorphism.
- Flatness of $q$ is obtained from flatness of $T.q$ and the fact that
  $e^{-1}$ has isomorphic underlying scheme morphism, using D1. After
  rewriting the underlying morphism of a composite, the relevant instance is
  inferred.
- Surjectivity of $q$ is obtained similarly from surjectivity of $T.q$ and
  the isomorphism $e^{-1}_{\mathrm{left}}$.
- Quasi-compactness of $q$ is obtained similarly from quasi-compactness of
  $T.q$ and the isomorphism $e^{-1}_{\mathrm{left}}$.
- The inclusion of the split torus is
  

$$
i := T.i \circ e : \operatorname{splitTorus}(\operatorname{Spec} K,X) \to G_2.
$$

  Its monoid-homomorphism property is inferred from $T.i$ and $e$.
- The kernel/pullback square is transported from the corresponding square for
  $T$ along the isomorphism $e$. The proof uses `IsPullback.of_iso` with
  identity isomorphisms on the other corners and $e$ on the relevant leg, and
  then simplification closes the required compatibility conditions.

---

### D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.pullCompMon`

Let $T,S,S'$ be schemes in universe $0$, let

$$
p:T\to S', \qquad f:S'\to S,
$$

and let $G$ be an object over $S$ equipped with a group-object structure.
Let $\operatorname{Mon}(G)$ denote the associated monoid object.

This definition gives an isomorphism of monoid objects over $T$:

$$
(\operatorname{pullback}_{p\circ f})_{\mathrm{Mon}}(\operatorname{Mon}(G))
\cong
(\operatorname{pullback}_{p})_{\mathrm{Mon}}\!\left(
  (\operatorname{pullback}_{f})_{\mathrm{Mon}}(\operatorname{Mon}(G))
\right).
$$

Equivalently, in the source notation, it is an isomorphism

$$
(\text{Over.pullback }(p\circ f)).\mathrm{mapMon}.\mathrm{obj}(\mathrm{Mon.mk}\,G)
\cong
(\text{Over.pullback }p).\mathrm{mapMon}.\mathrm{obj}
\bigl((\text{Over.pullback }f).\mathrm{mapMon}.\mathrm{obj}(\mathrm{Mon.mk}\,G)\bigr).
$$

It is constructed as the canonical comparison isomorphism obtained from the
natural isomorphism `Over.pullbackComp p f` between pullback along the composite
and iterated pullback, transported to monoid objects, and then composed with the
coherence isomorphism `Functor.mapMonCompIso`, evaluated at $\mathrm{Mon.mk}\,G$.

---

### D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.pullCompIso`

With the same data $T,S,S',p,f,G$ as in D3, this definition gives an
isomorphism in the over-category over $T$:

$$
(\operatorname{pullback}_{p\circ f})(G)
\cong
(\operatorname{pullback}_{p})\bigl((\operatorname{pullback}_{f})(G)\bigr).
$$

In source notation,

$$
(\text{Over.pullback }(p\circ f)).\mathrm{obj}\,G
\cong
(\text{Over.pullback }p).\mathrm{obj}
\bigl((\text{Over.pullback }f).\mathrm{obj}\,G\bigr).
$$

It is obtained by applying the forgetful functor from monoid objects to
underlying objects to the monoid-object isomorphism `pullCompMon p f G`.

---

### D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.instIsMonHomOverSchemeHomPullCompIso`

With the same data $T,S,S',p,f,G$, the forward morphism

$$
(\texttt{pullCompIso }p\,f\,G).\hom
$$

is a monoid homomorphism, i.e. it satisfies `IsMonHom`.

Proof: after unfolding `pullCompIso`, this morphism is the underlying morphism
of the monoid-object isomorphism `pullCompMon p f G`. Since `pullCompMon` is an
isomorphism in monoid objects, its forward component is a monoid homomorphism.
Lean changes the goal to the corresponding statement for
`pullCompMon p f G` and then uses typeclass inference.

---

### D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsSemiAbelian.pullback`

Let $S,S'$ be schemes in universe $0$, let $f:S'\to S$, let $G$ be an
object over $S$ with a group-object structure, and suppose $G$ is
semi-abelian:

$$
h : \operatorname{IsSemiAbelian}(G).
$$

Then the pullback

$$
(\operatorname{pullback}_{f})(G)
$$

with its canonical pulled-back group-object structure is also semi-abelian.

Proof: one constructs the `IsSemiAbelian` structure field by field.

- Commutativity is inherited from `h.comm`, using that pullback preserves
  commutative monoid objects.
- Smoothness is inherited from `h.smooth`. The structural morphism of the
  pulled-back object is rewritten as
  $\mathrm{pullback.snd}(G.\hom,f)$, and smoothness is stable under this base
  change.
- Separatedness is inherited similarly from `h.separated`.
- Quasi-compactness is inherited similarly from `h.quasiCompact`.
- Geometric connectedness is inherited similarly from `h.geomConnected`.
- For the fibre condition, let $\Omega$ be an algebraically closed field and
  let $q:\operatorname{Spec}\Omega\to S'$. Applying `h.fibres` to
  $q\circ f:\operatorname{Spec}\Omega\to S$ produces a torus extension $E$
  of
  

$$
(\operatorname{pullback}_{q\circ f})(G).
$$

  The comparison isomorphism `pullCompIso q f G`, whose forward morphism is a
  monoid homomorphism by D5, identifies this pullback with
  

$$
(\operatorname{pullback}_{q})\bigl((\operatorname{pullback}_{f})(G)\bigr).
$$

  D2 then transports $E$ along this isomorphism to a torus extension of the
  latter pullback.

---

### D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.OAct.pullback`

Let $S,S'$ be schemes in universe $0$, let $f:S'\to S$, let $G$ be a
group object over $S$, and assume $G$ is a commutative monoid object. Let
$O$ be a commutative ring and let

$$
a : \operatorname{OAct}(O,G)
$$

be an action of $O$ on $G$. This definition constructs an action of $O$ on
the pulled-back object

$$
G' := (\operatorname{pullback}_{f})(G).
$$

For each $x\in O$, the action morphism is the image under the pullback functor
of $a.\mathrm{act}(x)$:

$$
(G').\mathrm{act}(x) := (\operatorname{pullback}_{f})_{\mathrm{mor}}(a.\mathrm{act}(x)).
$$

The field saying that each action morphism is a monoid homomorphism is inferred
from the corresponding property of $a.\mathrm{act}(x)$, using that pullback
preserves monoid homomorphisms. The identity law follows from `a.one` and
functoriality on identities. The multiplication law follows from `a.mul` and
functoriality on composition. The addition law follows from `a.add` and the fact
that the pullback functor preserves the relevant multiplication of
endomorphisms (`map_mul`).

---

### D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SABBaseChangeSt`

This declaration defines a proposition with no parameters. It states the
following.

For every type $E$ with `Field E`, `NumberField E`, and `IsCMField E`, for
every host $H$ for $E$, for all schemes $S,S'$ in universe $0$, for every
morphism $f:S'\to S$, for every SAB object $t$ over $S$, and for every
rigid line bundle

$$
PP' : \operatorname{RigLB}\bigl((\operatorname{pullback}_{f})(t.G)\bigr),
$$

if there exists an isomorphism of line bundles

$$
w : \operatorname{LB.Iso}\bigl(PP'.L,\;
  t.PP.L.\mathrm{pull}(\operatorname{pullback.fst}(t.G.\hom,f))\bigr)
$$

such that $w$ is a generator (`w.IsGen`), then there exist:

- a semi-abelian structure
  

$$
\mathrm{semi} : \operatorname{IsSemiAbelian}\bigl((\operatorname{pullback}_{f})(t.G)\bigr);
$$

- an action
  

$$
\mathrm{act} : \operatorname{OAct}\bigl(\mathcal O_E,\;
    (\operatorname{pullback}_{f})(t.G)\bigr);
$$

- a cubical structure
  

$$
\mathrm{cub} : \operatorname{CubicalStr}\bigl((\operatorname{pullback}_{f})(t.G),PP'\bigr);
$$

- a symmetry proof
  

$$
\mathrm{sym} : PP'.\operatorname{IsSymmetric};
$$

- adjunction data: for every $a\in\mathcal O_E$,
  

$$
\operatorname{LBIso}\!\left(
    \operatorname{cubeLB}_{G'}\bigl(\mathrm{fst}_{G',G'}\circ \mathrm{act}.\mathrm{act}(a),\;
      \mathrm{snd}_{G',G'}\bigr)(PP'.L),
    \operatorname{cubeLB}_{G'}\bigl(\mathrm{fst}_{G',G'},\;
      \mathrm{snd}_{G',G'}\circ \mathrm{act}.\mathrm{act}(H.\mathrm{bar}(a))\bigr)(PP'.L)
  \right),
$$

  where $G' := (\operatorname{pullback}_{f})(t.G)$;
- primitivity data
  

$$
\operatorname{LBIso}\!\left(
    PP'.L,\;
    \operatorname{cubeLB}_{G'}\bigl(\operatorname{id}_{G'},\;
      \mathrm{act}.\mathrm{act}(H.w_0)\bigr)(PP'.L)
  \right);
$$

such that the type

$$
\operatorname{SABMap}(t',t,f)
$$

is nonempty. Here $t'$ is the SAB object over $S'$ whose underlying group
object is

$$
G' := (\operatorname{pullback}_{f})(t.G),
$$

whose group-object and commutative-monoid-object structures are the canonical
pulled-back ones (inferred from $t.G$), and whose remaining fields are
respectively $\mathrm{semi}$, $\mathrm{act}$, $PP'$, $\mathrm{cub}$,
$\mathrm{sym}$, the adjunction data above, and the primitivity data above.

The proposition `SABBaseChangeSt` is exactly the assertion that every such
base-changed rigid line bundle satisfying the displayed generator-isomorphism
condition can be completed to a SAB object over $S'$ and admits a nonempty
SAB map to $t$ over $f$.
