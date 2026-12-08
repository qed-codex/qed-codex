---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/OneArc.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.spMap_comp", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.val_exists", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.val_unique", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.j_s", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.oneArc"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "fca642f2ac3a5be4b6d79090802a0d989d7ec00dc3d9911884755cd34ee95c3c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 2, "verified": 5, "wrong": 0}
---

# Setting

The module is a noncomputable section inside the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. It opens the namespaces `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `NumberField`, and `ReciprocityTheory.ChartRestriction.G.Semi`.

I write $a \mathbin{;} b$ for the composite morphism “first $a$, then $b$” (Lean’s $a \gg b$). For a commutative ring $R$, $Sp(R)$ denotes its spectrum and $spMap(f):Sp(R') \to Sp(R)$ is the morphism induced by a ring homomorphism $f:R \to R'$. The canonical morphism $Sp(\operatorname{Frac} R)\to Sp(R)$ is denoted by $jK_R$ in the statements below, i.e. it is `Out.jK R`.

From D5 onward, the module fixes a CM number field $E$ (a field, number field, and CM field in Type), a Host $H$ over $E$, a Datum $D$ over $H$, a Level $l$ over $H$, a Moduli $Xo$ for $D,l$, and a Coeff $c$ for $l$. These are implicit parameters of D5 and D6. The theorem D7 is closed and does not mention these ambient variables in its type.

All rings named $A,B,C,R,O,O_0,O'$ etc. in the declarations are in Type, and all schemes such as $X,S,S',T$ are in `Scheme.{0}` unless another universe is explicitly indicated.

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.spMap_comp`

Let $A,B,C$ be commutative rings in Type. For ring homomorphisms

$$
f:A\to B,\qquad g:B\to C,
$$

the canonical morphism induced by $g\circ f$ is the composite of the canonical morphisms induced by $g$ and $f$:

$$
spMap(g\circ f)=spMap(g)\mathbin{;}spMap(f).
$$

Equivalently, $spMap(g\circ f):Sp(C)\to Sp(A)$ equals $Sp(C)\xrightarrow{spMap(g)}Sp(B)\xrightarrow{spMap(f)}Sp(A)$.

Proof: this is exactly the functoriality of `Spec.map` for the opposite-ring functor. The proof invokes `Spec.map_comp` for the homomorphisms $f$ and $g$.

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.val_exists`

Let $R$ be a commutative ring in Type which is a domain and a valuation ring. Let $X$ and $S$ be schemes in `Scheme.{0}`, and let $s:X\to S$ be a proper morphism. Let

$$
y:Sp(\operatorname{Frac}R)\to X,\qquad r:Sp(R)\to S
$$

and assume

$$
y\mathbin{;}s = jK_R\mathbin{;}r.
$$

Then there exists a morphism $x:Sp(R)\to X$ such that

$$
jK_R\mathbin{;}x=y
\quad\text{and}\quad
x\mathbin{;}s=r.
$$

Thus $x$ extends the generic point $y$ over $Sp(\operatorname{Frac}R)$ and has base morphism $r$.

Proof: properness of $s$ supplies the existence part of the valuative criterion and quasi-compactness. The proof obtains this from the equivalence between properness and the conjunction of `ValuativeCriterion.Existence` with `QuasiCompact` (via `UniversallyClosed.eq_valuativeCriterion`). Applying the existence statement to the commutative square determined by $y,r$, and the equation $y\mathbin{;}s=jK_R\mathbin{;}r$, produces a lift $l$. The proof returns the underlying morphism of $l$, together with the two factorization equations `fac_left` and `fac_right`.

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.val_unique`

Let $R$ be a commutative ring in Type which is a domain and a valuation ring. Let $X,S$ be schemes in `Scheme.{0}`, and let $s:X\to S$ be separated. Let

$$
x,x':Sp(R)\to X.
$$

Assume

$$
jK_R\mathbin{;}x = jK_R\mathbin{;}x'
\quad\text{and}\quad
x\mathbin{;}s = x'\mathbin{;}s.
$$

Then $x=x'$.

Proof: separatedness of $s$ supplies the uniqueness part of the valuative criterion together with quasi-separatedness, via `IsSeparated.eq_valuativeCriterion`. The proof forms the commutative square with top morphism $jK_R\mathbin{;}x$ and bottom morphism $x\mathbin{;}s$, and then applies the uniqueness statement to the two lifts $x$ and $x'$. The two assumed equalities identify the corresponding components of the lifts, and the subsingleton nature of the lift type gives equality of lifts, hence $x=x'$.

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.abLocus_pullback`

Assume `AbLocusOneSt` (denoted $hA$). Let $S,S'$ be schemes in `Scheme.{0}`. Let $G$ be a group object over $S$, and let $G'$ be an object over $S'$. Assume $G$ is semiabelian, i.e. `IsSemiAbelian G`. Let

$$
f:S'\to S,\qquad \varphi:G'.\mathrm{left}\to G.\mathrm{left},
$$

and assume that

$$
\begin{array}{ccc}
G'.\mathrm{left} & \xrightarrow{\varphi} & G.\mathrm{left}\\
\downarrow G'.\mathrm{hom} & & \downarrow G.\mathrm{hom}\\
S' & \xrightarrow{f} & S
\end{array}
$$

is a pullback square, i.e. `IsPullback φ G'.hom G.hom f`.

Then for every point $x:S'$,

$$
f(x)\in abLocus(G)
\quad\Longleftrightarrow\quad
x\in abLocus(G').
$$

Here $abLocus(G)\subseteq S$ and $abLocus(G')\subseteq S'$ are the abelian loci.

Proof: the proof first establishes, for every field $K$ and every morphism $t:Sp(K)\to S'$, the equivalence

$$
\operatorname{IsProper}\bigl(\operatorname{pullback.snd}(G'.\mathrm{hom},t)\bigr)
\Longleftrightarrow
\operatorname{IsProper}\bigl(\operatorname{pullback.snd}(G.\mathrm{hom},t\mathbin{;}f)\bigr).
$$

This is obtained by pasting the given pullback square with the pullback of $G'$ along $t$; the resulting comparison morphism is an isomorphism between the two pullback projections, and properness is invariant under isomorphism.

For the forward implication, assume $f(x)\in abLocus(G)$. Take any algebraically closed field $K$ and any $t:Sp(K)\to S'$ whose range contains $x$. Then the range of $t\mathbin{;}f$ contains $f(x)$, so the pullback of $G$ along $t\mathbin{;}f$ is proper. The key equivalence gives properness of the pullback of $G'$ along $t$. Hence $x\in abLocus(G')$.

For the reverse implication, assume $x\in abLocus(G')$. Let $\kappa$ be an algebraic closure of the residue field of $x$ on $S'$, and let $t:Sp(\kappa)\to S'$ be the canonical morphism from the spectrum of that residue field, so that $x\in\operatorname{range}(t)$. The assumption $x\in abLocus(G')$ gives properness of the pullback of $G'$ along $t$. The key equivalence gives properness of the pullback of $G$ along $t\mathbin{;}f$. Applying `AbLocusOneSt` to $G$ and the morphism $t\mathbin{;}f$ then shows that every point in the range of $t\mathbin{;}f$, in particular $f(x)$, lies in $abLocus(G)$.

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.j_s`

Work in the ambient context $E,H,D,l,Xo,c$. Let $O$ be a commutative ring in Type, let $\beta:O\to c.F$ be a ring homomorphism, and let $Y$ be a model `Model Xo c β`.

Let $p_c:Xo.XF(c)\to Sp(c.F)$ be the second projection in the pullback defining $Xo.XF(c)$ from $Xo.s$ and the morphism induced by the inclusion $KA(l)\subseteq c.F$. Then

$$
Y.j\mathbin{;}Y.s
=
p_c\mathbin{;}spMap(\beta).
$$

Equivalently, the composite of the canonical morphism $Y.j:Xo.XF(c)\to Y.X$ with $Y.s:Y.X\to Sp(O)$ is the canonical morphism $Xo.XF(c)\to Sp(O)$ obtained by first projecting to $Sp(c.F)$ and then applying $spMap(\beta)$.

Proof: by definition $Y.j$ is $Y.jQ$ followed by the first projection of the pullback of $Y.s$ along $spMap(\beta)$. The proof unfolds this definition, uses associativity, then uses the pullback identity

$$
\operatorname{pullback.fst}\mathbin{;}Y.s
=
\operatorname{pullback.snd}\mathbin{;}spMap(\beta)
$$

for that pullback, and finally uses the field `Y.jQ_over`, which states that $Y.jQ$ composed with the second projection is the second projection from $Xo.XF(c)$.

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.dom_iff`

Work in the ambient context $E,H,D,l,Xo,c$. Let $O_0,O$ be commutative rings in Type, let

$$
\beta_0:O_0\to c.F,\qquad \beta:O\to c.F,\qquad b:O_0\to O.
$$

Let $Y_g$ be a model over $\beta_0$ and $Y$ a model over $\beta$. Put

$$
P=\operatorname{pullback}(Y_g.s, spMap(b)).
$$

Let

$$
f:P\to Y.X,\qquad t_1:SAB(H,P),
$$

and let

$$
m_1:SABMap(t_1,Y_g.t,\operatorname{pullback.fst}),
\qquad
m_2:SABMap(t_1,Y.t,f).
$$

Assume the following compatibility condition $hc$: for every scheme $T$ in `Scheme.{0}` and every triple of morphisms

$$
g:T\to t_1.G.\mathrm{left},\quad
g_1:T\to Y_g.oF.t.G.\mathrm{left},\quad
g_2:T\to Y.oF.t.G.\mathrm{left},
$$

if

$$
g\mathbin{;}m_1.\varphi = g_1\mathbin{;}Y_g.m.\varphi,
$$

$$
g_1\mathbin{;}Y_g.m0.toSABMap.\varphi
=
g_2\mathbin{;}Y.m0.toSABMap.\varphi,
$$

$$
g_1\mathbin{;}Y_g.oF.t.G.\mathrm{hom}
=
g_2\mathbin{;}Y.oF.t.G.\mathrm{hom},
$$

then

$$
g\mathbin{;}m_2.\varphi = g_2\mathbin{;}Y.m.\varphi.
$$

Let

$$
aF:Xo.XF(c)\to P
$$

satisfy

$$
aF\mathbin{;}\operatorname{pullback.fst}=Y_g.j.
$$

Let $T$ be a scheme in `Scheme.{0}`, let

$$
g:T\to t_1.G.\mathrm{left},\quad
gg:T\to Y_g.oF.t.G.\mathrm{left},\quad
g_2:T\to Y.oF.t.G.\mathrm{left},
$$

and assume

$$
h_0:
gg\mathbin{;}Y_g.m0.toSABMap.\varphi
=
g_2\mathbin{;}Y.m0.toSABMap.\varphi,
$$

$$
h_1:
gg\mathbin{;}Y_g.oF.t.G.\mathrm{hom}
=
g_2\mathbin{;}Y.oF.t.G.\mathrm{hom},
$$

$$
hb:
g\mathbin{;}t_1.G.\mathrm{hom}
=
gg\mathbin{;}Y_g.oF.t.G.\mathrm{hom}\mathbin{;}aF.
$$

Then

$$
g\mathbin{;}m_1.\varphi = gg\mathbin{;}Y_g.m.\varphi
\quad\Longleftrightarrow\quad
g\mathbin{;}m_2.\varphi = g_2\mathbin{;}Y.m.\varphi.
$$

Proof: the forward direction is exactly the assumed compatibility $hc$. For the reverse direction, assume $g\mathbin{;}m_2.\varphi=g_2\mathbin{;}Y.m.\varphi$. The proof first constructs a morphism $k$ as a lift in the pullback square associated to $m_1$, using the compatibility of the base morphisms and the assumption $hb$. It obtains

$$
k\mathbin{;}m_1.\varphi=gg\mathbin{;}Y_g.m.\varphi,
\qquad
k\mathbin{;}t_1.G.\mathrm{hom}=g\mathbin{;}t_1.G.\mathrm{hom}.
$$

Then $hc$ gives

$$
k\mathbin{;}m_2.\varphi=g_2\mathbin{;}Y.m.\varphi.
$$

The pullback square associated to $m_2$ is used to show that the two morphisms $k$ and $g$ are equal, since they have the same composite with $t_1.G.\mathrm{hom}$ and with $Y.m.\varphi$. Substituting $k=g$ into the first equality gives the desired result.

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.oneArc`

Assume the four propositions

$$
\text{SABCompSt},\quad
\text{SABCancelSt},\quad
\text{AbLocusOneSt},\quad
\text{ProjProperSt}.
$$

Then

$$
\text{OneArcSt}
$$

holds.

Proof outline. The proof unfolds `OneArcSt` and starts with arbitrary data

$$
E,H,D,l,Xo,c,k,bF,a,O_0,O,O',\beta_0,\beta,\beta',b,b',Y_g,Y,Y',
$$

together with the assumptions

$$
\beta\circ b=\beta_0,\quad
\beta'\circ b'=\beta_0,\quad
\operatorname{Mono}(spMap(\beta')),
$$

$$
\text{Dominates}(Y_g,Y,b),\quad
\text{Dominates}(Y_g,Y',b'),
$$

and morphisms

$$
\chi:Sp(\text{PowerSeries }k)\to Y.X,
\quad
W:\text{ArcWit}(Y,\dots,\chi),
\quad
y:Sp(\operatorname{Frac}(\text{PowerSeries }k))\to Xo.XF(c),
$$

with the compatibility equations

$$
\chi\mathbin{;}Y.s
=
spMap(\text{PowerSeries}.C)\mathbin{;}spMap(bF\circ\beta),
$$

$$
y\mathbin{;}Y.j = jK_{\text{PowerSeries }k}\mathbin{;}\chi,
$$

$$
y\mathbin{;}\operatorname{pullback.snd}
=
jK_{\text{PowerSeries }k}\mathbin{;}spMap(\text{PowerSeries}.C)\mathbin{;}spMap(bF).
$$

The goal is to produce $\chi',W'$ satisfying the conditions listed in `OneArcSt`.

1. Unpack the two domination hypotheses. For $Y$ this gives morphisms
   

$$
f,\quad t_1,\quad m_1:SABMap(t_1,Y_g.t,\operatorname{pullback.fst}),\quad
   m_2:SABMap(t_1,Y.t,f)
$$

   and a compatibility condition $hc$ exactly of the form used in D6. Similarly, for $Y'$ it gives
   

$$
f',\quad t_1',\quad m_1':SABMap(t_1',Y_g.t,\operatorname{pullback.fst}),\quad
   m_2':SABMap(t_1',Y'.t,f')
$$

   with a compatibility condition $hc'$.

2. Apply `ProjProperSt` to the projective morphisms $Y_g.s$ and $Y.s$. Thus $Y_g.s$ and $Y.s$ are proper. In particular, $Y.s$ is separated, so the uniqueness part D3 is available.

3. Use D1 (`spMap_comp`) and the equations $\beta\circ b=\beta_0$, $\beta'\circ b'=\beta_0$ to rewrite
   

$$
spMap(\beta_0)=spMap(\beta)\mathbin{;}spMap(b),
   \qquad
   spMap(\beta_0)=spMap(\beta')\mathbin{;}spMap(b').
$$

4. Apply D2 (`val_exists`) to the proper morphism $Y_g.s$, the generic morphism $y\mathbin{;}Y_g.j$, and the base morphism
   

$$
spMap(\text{PowerSeries}.C)\mathbin{;}spMap(bF)\mathbin{;}spMap(\beta_0).
$$

   This gives a morphism
   

$$
\chi_g:Sp(\text{PowerSeries }k)\to Y_g.X
$$

   with
   

$$
\chi_g\mathbin{;}Y_g.s
   =
   spMap(\text{PowerSeries}.C)\mathbin{;}spMap(bF)\mathbin{;}spMap(\beta_0),
   \qquad
   jK\mathbin{;}\chi_g=y\mathbin{;}Y_g.j.
$$

5. For each pair $(\beta,b)$ and $(\beta',b')$, use pullback lifts to construct morphisms
   

$$
\chi_1:Sp(\text{PowerSeries }k)\to P,
   \qquad
   aF:Xo.XF(c)\to P,
$$

   where $P=\operatorname{pullback}(Y_g.s,spMap(b))$, such that
   

$$
\chi_1\mathbin{;}\operatorname{pullback.fst}=\chi_g,
   \quad
   \chi_1\mathbin{;}\operatorname{pullback.snd}
   =
   spMap(\text{PowerSeries}.C)\mathbin{;}spMap(bF\circ\beta),
$$

   

$$
aF\mathbin{;}\operatorname{pullback.fst}=Y_g.j,
   \qquad
   jK\mathbin{;}\chi_1=y\mathbin{;}aF.
$$

   The proof uses D5 (`Model.j_s`) and the assumed equation for $y$ with the second pullback projection. It performs the same construction for $(\beta',b')$, obtaining $\chi_1',aF'$.

6. Use D3 (`val_unique`) for the separated morphism $Y.s$ to show
   

$$
\chi=\chi_1\mathbin{;}f.
$$

   The two required equalities are supplied by the generic-point equation for $y$, the equation for $\chi$, and the factorization properties of $aF$. After this, $\chi$ is replaced by $\chi_1\mathbin{;}f$.

7. Use `SABCancelSt` with $m_2$ and $W.m$ to obtain
   

$$
n_1:SABMap(W.t,Y_g.t,p)
$$

   for the appropriate morphism $p$, with
   

$$
W.m.\varphi = n_1.\varphi\mathbin{;}m_2.\varphi.
$$

   Then use `SABCompSt` with $m_1$ and $n_1$ to obtain
   

$$
n_g:SABMap(W.t,Y_g.t,\chi_1\mathbin{;}\operatorname{pullback.fst})
$$

   with
   

$$
n_g.\varphi = n_1.\varphi\mathbin{;}m_1.\varphi.
$$

   Next use `SABCancelSt` with $m_1'$ and $n_g$ to obtain
   

$$
n_1':SABMap(W.t,t_1',\chi_1')
$$

   with $n_g.\varphi=n_1'.\varphi\mathbin{;}m_1'.\varphi$. Finally use `SABCompSt` with $m_2'$ and $n_1'$ to obtain
   

$$
m':SABMap(W.t,Y'.t,\chi_1'\mathbin{;}f')
$$

   with
   

$$
m'.\varphi=n_1'.\varphi\mathbin{;}m_2'.\varphi.
$$

8. Define
   

$$
\chi'=\chi_1'\mathbin{;}f'.
$$

   The proof shows
   

$$
y\mathbin{;}Y'.j=jK\mathbin{;}\chi'
$$

   using the corresponding equation for $aF'$ and the definition of $Y'.j$. It then defines $W'$ by keeping the same underlying $t$, $P$, $\varphi$, $w$, and $e$ as $W$, and replacing $m$ by $m'$.

9. To prove the required compatibility condition for the new $W'$, the proof establishes a general translation statement: for any scheme $T$ and morphisms
   

$$
g:T\to W.t.G.\mathrm{left},\quad
   g':T\to W'.t.G.\mathrm{left},\quad
   g_1:T\to Y.oF.t.G.\mathrm{left},\quad
   g_2:T\to Y'.oF.t.G.\mathrm{left},\quad
   \tau:T\to Sp(\operatorname{Frac}(\text{PowerSeries }k)),
$$

   under the base-change and generic-point hypotheses, one has
   

$$
g\mathbin{;}W.m.\varphi=g_1\mathbin{;}Y.m.\varphi
   \Longleftrightarrow
   g\mathbin{;}m'.\varphi=g_2\mathbin{;}Y'.m.\varphi.
$$

   This is proved by applying D6 (`dom_iff`) twice: once to the pair $(Y_g,Y)$ with $m_1,m_2,hc,aF$, and once to the pair $(Y_g,Y')$ with $m_1',m_2',hc',aF'$. The needed common terms are obtained by lifting through the cartesian square for $Y_g.m0$.

10. The `spec` field of $W'$ is then obtained from the `spec` field of $W$. The `GenRel` parts do not involve $m$, so they are unchanged. For the `ToA` conclusion, the translation statement above converts the equation involving $W.m$ and $Y.m$ into the required equation involving $m'$ and $Y'.m$. The assumption `Mono(spMap β')` is used to show that $Y'.j$ is a monomorphism, which allows the generic-point equation for $yF$ to be rewritten as
    

$$
yF=jK\mathbin{;}y.
$$

    The proof then handles the two alternatives in the hypothesis on the finite-level point $\sigma$: the $A$-torsion case and the $M$-torsion case.

11. Finally, the remaining conditions in `OneArcSt` are checked. The equality
    

$$
\chi'\mathbin{;}Y'.s
    =
    spMap(\text{PowerSeries}.C)\mathbin{;}spMap(bF\circ\beta')
$$

    follows from the construction of $\chi_1'$. The equality
    

$$
y\mathbin{;}Y'.j=jK\mathbin{;}\chi'
$$

    was obtained in step 8. The equivalence
    

$$
\forall x,\quad
    \chi'(x)\in abLocus(Y'.t.G)
    \Longleftrightarrow
    \chi(x)\in abLocus(Y.t.G)
$$

    follows by applying D4 (`abLocus_pullback`) to the pullback square $m'.\mathrm{cart}$ for $Y'.t$ and to the pullback square $W.m.\mathrm{cart}$ for $Y.t$, using `AbLocusOneSt`. The equalities
    

$$
W'.t=W.t,\quad
    W'.P=W.P,\quad
    W'.\varphi=W.\varphi,\quad
    W'.w=W.w,\quad
    W'.e=W.e
$$

    are definitional because $W'$ reuses those fields. The last condition, involving morphisms $g,g',g_1,g_2,\tau$ with a heterogeneous equality $g'=g$, is proved by replacing $g'$ by $g$ using equality from heterogeneous equality, then applying the translation statement from step 9.
