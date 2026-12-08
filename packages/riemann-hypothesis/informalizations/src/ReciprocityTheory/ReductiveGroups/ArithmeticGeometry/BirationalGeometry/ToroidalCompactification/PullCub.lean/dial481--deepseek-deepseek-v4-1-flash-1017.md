---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/PullCub.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.exists_chart", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.mem_pull", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.mem_pull₂", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.pullCubComp", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.pullCubCancel"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "474a7dd25361427ffe5e131eb42a20bbf7cf747fa51567fcdd6a35713c643b48", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 31, "undecided": 23, "verified": 5, "wrong": 3}
---

# Setting

This module is a noncomputable section in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. It opens the namespaces `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `TopologicalSpace`, `Opposite`, and `ReciprocityTheory.ChartRestriction.G.Semi`.

All scheme variables occurring in the module are schemes in the universe `Scheme.{0}`. For a scheme $X$, an open $U\subseteq X$, and a point $x\in X$, we write $\Gamma(X,U)^\times$ for the group of units of sections over $U$, and $X_x$ for the stalk `X.presheaf.stalk x`; its unit group is denoted $X_x^\times$. For a morphism $f:Y\to X$, $f^{-1}U$ denotes the preimage open `f ⁻¹ᵁ U`. We use the operations `res` and `pullU` from the reference material: `res` restricts units along an inclusion of opens, and `pullU f U` pulls units back along $f$. Composition is categorical composition; $f\gg g$ means first $f$, then $g$.

The objects `LB`, `LB.IsLB`, `LB.Gen`, `LB.Iso`, `LB.pull`, `LB.wchart`, `LB.LinComb`, `LB.div`, `RigLB`, `CubicalStr`, `CubeMap`, `eSec`, `x3`, `thφ`, `thε`, etc. are those from the reference material. In particular, for $w:\mathrm{LB.Iso}(L',L.\mathrm{pull}(F))$, the field $w.s$ is indexed by pairs $(j,k)$ with $j$ an index of $L.\mathrm{pull}(F)$ and $k$ an index of $L'$.

The one-point type is written $PUnit$, with unique element $*$.

---

### D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm`

For implicit schemes $X,Y:\mathrm{Scheme}.{0}$, and explicit data

$$
f:Y\to X,\qquad y:Y,\qquad U:X\text{ open},
$$

the definition `gm` gives a monoid homomorphism

$$
\operatorname{gm}(f,y,U):\Gamma(X,U)^\times \longrightarrow Y_y^\times .
$$

If $h:f(y)\in U$, then for a unit $a\in\Gamma(X,U)^\times$,

$$
\operatorname{gm}(f,y,U)(a)
$$

is the germ at $y$ on $f^{-1}U$ of the pulled-back section $\operatorname{pullU}(f,U)(a)$, viewed as a unit in the stalk. If $f(y)\notin U$, then $\operatorname{gm}(f,y,U)$ is the trivial homomorphism sending every unit to $1$. The definition is noncomputable and uses classical decidability for the membership test.

---

### D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_val`

Let $X,Y$ be schemes, $f:Y\to X$, $y:Y$, $U:X$ open, $h:f(y)\in U$, and $a\in\Gamma(X,U)^\times$. Then

$$
(\operatorname{gm}(f,y,U)(a)).\mathrm{val}
=
(Y.\mathrm{presheaf}.\mathrm{germ}(f^{-1}U,y,h))((f.\mathrm{app}\,U)(a.\mathrm{val})).
$$

Here the right side is the germ at $y$ of the section obtained by applying $f$ to the underlying section $a.\mathrm{val}$. The proof is by unfolding `gm`, using the hypothesis $h$, and unfolding `pullU`.

---

### D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_res`

Let $f:Y\to X$, $y:Y$, and let $U,V:X$ be opens with $hle:V\le U$. Assume $h:f(y)\in V$ and $a\in\Gamma(X,U)^\times$. Then

$$
\operatorname{gm}(f,y,V)(\operatorname{res}_{V\le U}(a))
=
\operatorname{gm}(f,y,U)(a).
$$

The proof compares underlying stalk values using `gm_val` at $V$ and at $U$. It uses naturality of $f$ on the inclusion $V\le U$, the germ restriction formula for $f^{-1}V\le f^{-1}U$, and cancellation of the two section maps.

---

### D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_pull`

Let $f:Z\to Y$, $g:Y\to X$, $z:Z$, $U:X$ open, $h:g(f(z))\in U$, and $a\in\Gamma(X,U)^\times$. Then

$$
\operatorname{gm}(f,z,g^{-1}U)(\operatorname{pullU}(g,U)(a))
=
\operatorname{gm}(f\gg g,z,U)(a).
$$

The proof takes underlying values using `gm_val` on both sides, unfolds `pullU`, and observes that the two expressions are definitionally the same germ.

---

### D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.unit_ext`

Let $V:X$ be open and $a,b\in\Gamma(X,V)^\times$. Suppose that for every $x\in V$,

$$
\operatorname{gm}(\mathrm{id}_X,x,V)(a)
=
\operatorname{gm}(\mathrm{id}_X,x,V)(b).
$$

Then $a=b$. The proof extends the two units to sections, uses the sheaf section extensionality principle on $V$, and for each $x\in V$ applies the hypothesis after taking underlying values. `gm_val` identifies those values with the corresponding germs at $x$, so the germs of the two sections agree everywhere and hence the sections agree.

---

### D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.glue_unit`

Let $J$ be a type, $V:X$ open, $W:J\to X.\mathrm{Opens}$, and assume

$$
\forall i,\ W_i\le V,\qquad V\le \bigcup_i W_i.
$$

Let $u_i\in\Gamma(X,W_i)^\times$ for each $i$. Suppose the family is compatible in the sense that for all $i,j$ and all $x\in W_i\cap W_j$,

$$
\operatorname{gm}(\mathrm{id}_X,x,W_i)(u_i)
=
\operatorname{gm}(\mathrm{id}_X,x,W_j)(u_j).
$$

Then there exists $s\in\Gamma(X,V)^\times$ such that for every $i$,

$$
\operatorname{res}_{W_i\le V}(s)=u_i.
$$

The proof first converts the compatibility hypothesis into compatibility of the underlying sections using `gm_val`. It applies the sheaf gluing theorem once to the sections $u_i$ and once to the inverse sections $u_i^{-1}$, obtaining sections $s$ and $s'$. A section extensionality argument on $V$, using the cover $V\le\bigcup_i W_i$, shows $s\cdot s'=1$. The resulting unit has the required restrictions.

---

### D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.exists_chart`

Let $L$ be an `LB` on $X$, suppose $L.\mathrm{IsLB}$ holds, and let $x:X$. Then there exists an index $i$ of $L$ such that $x\in L.U_i$. The proof uses the cover condition $\bigcup_i L.U_i=X$ from `L.IsLB` and the characterization of membership in a union of opens.

---

### D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_cocycle`

Let $L$ be an `LB` on $X$, suppose $L.\mathrm{IsLB}$, let $f:Y\to X$, $y:Y$, and let $i,j,k$ be indices of $L$. Assume

$$
f(y)\in L.U_i,\qquad f(y)\in L.U_j,\qquad f(y)\in L.U_k.
$$

Then

$$
\operatorname{gm}(f,y,L.U_i\cap L.U_j)(L.g_{ij})
\cdot
\operatorname{gm}(f,y,L.U_j\cap L.U_k)(L.g_{jk})
=
\operatorname{gm}(f,y,L.U_i\cap L.U_k)(L.g_{ik}).
$$

The proof restricts all three units to the triple intersection

$$
L.U_i\cap L.U_j\cap L.U_k
$$

using `gm_res`, applies `map_mul`, and then uses the cocycle identity in the structure `L.IsLB`.

---

### D9. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_self`

Let $L$ be an `LB` on $X$, suppose $L.\mathrm{IsLB}$, let $f:Y\to X$, $y:Y$, and let $i$ be an index of $L$. Assume $f(y)\in L.U_i$. Then

$$
\operatorname{gm}(f,y,L.U_i\cap L.U_i)(L.g_{ii})=1.
$$

The proof rewrites from the diagonal intersection $L.U_i\cap L.U_i$ to $L.U_i$ using `gm_res`, applies the condition $L.g_{ii}=1$ from `L.IsLB`, and uses that the unit homomorphism sends $1$ to $1$.

---

### D10. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.mem_pull`

Let $L$ be an `LB` on $X$, let $F:X'\to X$, let $x:X'$, and let $J:PUnit\to L.\iota$. Then

$$
x\in (L.\mathrm{pull}(F)).U_J
\iff
F(x)\in L.U_{J(*)}.
$$

The proof is a direct simplification of the definition of `LB.pull` as a one-index `LinComb` and of `LB.wchart`.

---

### D11. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gw`

Let $X,X'$ be schemes, $L$ an `LB` on $X$, $L'$ an `LB` on $X'$, $F:X'\to X$, and

$$
w:\mathrm{LB.Iso}(L',L.\mathrm{pull}(F)).
$$

The parameters $X,X',L,L',F$ are implicit. The explicit parameters are

$$
f:Y\to X',\qquad y:Y,\qquad j:L.\iota,\qquad k:L'.\iota.
$$

The definition gives an element

$$
\operatorname{gw}(w,f,y,j,k)\in Y_y^\times
$$

by applying `gm` to the unit

$$
w.s((\lambda *\mapsto j),k)
$$

on the open

$$
(L.\mathrm{pull}(F)).U_{\lambda *\mapsto j}\cap L'.U_k,
$$

with morphism $f$ and point $y$.

---

### D12. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PGen`

Let $w:\mathrm{LB.Iso}(L',L.\mathrm{pull}(F))$. The explicit parameter is $w$. The proposition `PGen w` says that for every scheme $Y$, every morphism $f:Y\to X'$, every $y:Y$, every $j,j':L.\iota$, and every $k,k':L'.\iota$, if

$$
F(f(y))\in L.U_j,\quad F(f(y))\in L.U_{j'},\quad
f(y)\in L'.U_k,\quad f(y)\in L'.U_{k'},
$$

then

$$
\operatorname{gw}(w,f,y,j,k)
=
\operatorname{gm}(f\gg F,y,L.U_j\cap L.U_{j'})(L.g_{jj'})
\cdot
\bigl(\operatorname{gm}(f,y,L'.U_k\cap L'.U_{k'})(L'.g_{kk'})\bigr)^{-1}
\cdot
\operatorname{gw}(w,f,y,j',k').
$$

---

### D13. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_div_g`

Let $f:Y\to X'$, $y:Y$, $j,j':L.\iota$, $k,k':L'.\iota$, and assume

$$
F(f(y))\in L.U_j,\quad F(f(y))\in L.U_{j'},\quad
f(y)\in L'.U_k,\quad f(y)\in L'.U_{k'}.
$$

Put

$$
A=(L.\mathrm{pull}(F)).U_{\lambda *\mapsto j}\cap L'.U_k,\qquad
B=(L.\mathrm{pull}(F)).U_{\lambda *\mapsto j'}\cap L'.U_{k'}.
$$

Then

$$
\operatorname{gm}\bigl(f,y,A\cap B\bigr)
\left((\mathrm{LB.div}(L.\mathrm{pull}(F),L')).g_{((\lambda *\mapsto j),k),((\lambda *\mapsto j'),k')}\right)
=
\operatorname{gm}(f\gg F,y,L.U_j\cap L.U_{j'})(L.g_{jj'})
\cdot
\bigl(\operatorname{gm}(f,y,L'.U_k\cap L'.U_{k'})(L'.g_{kk'})\bigr)^{-1}.
$$

The proof unfolds the definition of `LB.div`, splits the product and inverse using `map_mul` and `map_inv`, restricts to the common quadruple intersection using `gm_res`, and evaluates the pullback factor using `gm_pull`. The remaining factor is the inverse of the corresponding $L'$-unit.

---

### D14. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.isGen_iff`

For $w:\mathrm{LB.Iso}(L',L.\mathrm{pull}(F))$,

$$
w.\mathrm{IsGen}
\iff
\operatorname{PGen}(w).
$$

Here $w.\mathrm{IsGen}$ is the generator condition for the element $w$ of `LB.Gen (LB.div (L.pull F) L')`.

Proof. If $w$ is a generator, take arbitrary $Y,f,y,j,j',k,k'$ satisfying the four membership hypotheses. Let

$$
W=((L.\mathrm{pull}(F)).U_{\lambda *\mapsto j}\cap L'.U_k)
\cap
((L.\mathrm{pull}(F)).U_{\lambda *\mapsto j'}\cap L'.U_{k'}).
$$

Apply the generator identity of $w$ at the two indices $((\lambda *\mapsto j),k)$ and $((\lambda *\mapsto j'),k')$, then apply $\operatorname{gm}(f,y,W)$. Rewriting with `map_mul`, `gm_res`, and `gm_div_g` gives exactly `PGen w`.

Conversely, assume `PGen w`. To prove the generator identity for arbitrary indices $p,q$ of `LB.div (L.pull F) L'`, it suffices by `unit_ext` to compare germs at each point $x$ of the intersection of the two opens. Write $p=((\lambda *\mapsto j),k)$ and $q=((\lambda *\mapsto j'),k')$. The point $x$ supplies the four membership hypotheses. The hypothesis `PGen w` gives the desired equality at the stalk; rewriting `gm_div_g` turns it into the generator identity after restriction to the intersection. This proves `w.IsGen`.

---

### D15. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PMaps`

Let $w:\mathrm{LB.Iso}(L',L.\mathrm{pull}(F))$. The explicit parameter $w$ is followed by implicit $K$ with a `Fintype K` instance, implicit schemes $Y,Y'$, and explicit parameters

$$
\varphi':K\to (Y'\to X'),\qquad
\varphi:K\to (Y\to X),\qquad
\varepsilon:K\to\mathbb Z,
$$

$$
a\in\mathrm{LB.Gen}(\mathrm{LB.LinComb}(L',\varphi',\varepsilon)),\qquad
t\in\mathrm{LB.Gen}(\mathrm{LB.LinComb}(L,\varphi,\varepsilon)),\qquad
h:Y'\to Y.
$$

The proposition `PMaps w φ' φ ε a t h` says that for every scheme $Z$, every $r:Z\to Y'$, every $z:Z$, every $p:K\to L.\iota$, and every $q:K\to L'.\iota$, if

$$
\forall k,\ F(\varphi'_k(r(z)))\in L.U_{p(k)},
\qquad
\forall k,\ \varphi'_k(r(z))\in L'.U_{q(k)},
$$

then

$$
\operatorname{gm}(r\gg h,z,\operatorname{wchart}(L,\varphi,p))(t.s_p)
=
\left(\prod_{k} \operatorname{gw}(w,r\gg\varphi'_k,z,p(k),q(k))^{\varepsilon(k)}\right)
\cdot
\operatorname{gm}(r,z,\operatorname{wchart}(L',\varphi',q))(a.s_q).
$$

---

### D16. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.maps_iff`

Let $w:\mathrm{LB.Iso}(L',L.\mathrm{pull}(F))$, let $K$ be a finite type, let

$$
\varphi':K\to(Y'\to X'),\quad
\varphi:K\to(Y\to X),\quad
\varepsilon:K\to\mathbb Z,
$$

let

$$
a\in\mathrm{LB.Gen}(\mathrm{LB.LinComb}(L',\varphi',\varepsilon)),\quad
t\in\mathrm{LB.Gen}(\mathrm{LB.LinComb}(L,\varphi,\varepsilon)),
$$

and let $h:Y'\to Y$. Let

$$
b\in\mathrm{LB.Gen}(\mathrm{LB.LinComb}(L.\mathrm{pull}(F),\varphi',\varepsilon)).
$$

Assume

$$
\forall j:K\to PUnit\to L.\iota,\quad
\operatorname{wchart}(L.\mathrm{pull}(F),\varphi',j)
\le
h^{-1}\operatorname{wchart}(L,\varphi,\lambda k.\,j(k,*))
$$

and

$$
\forall j,\quad
b.s_j
=
\operatorname{res}\bigl(\operatorname{pullU}(h,\operatorname{wchart}(L,\varphi,\lambda k.\,j(k,*)))(t.s_{\lambda k.\,j(k,*)})\bigr).
$$

Then

$$
\mathrm{LB.Gen.Maps}(\mathrm{LB.linCombIso}(w,\varphi',\varepsilon),a,b)
\iff
\operatorname{PMaps}(w,\varphi',\varphi,\varepsilon,a,t,h).
$$

Proof. In the forward direction, evaluate `Gen.Maps` at the pair of index functions $((\lambda k\,* \mapsto p(k)),q)$, apply `gm` at an arbitrary point, and rewrite using `map_mul`, `gm_res`, the hypothesis on $b$, `gm_pull`, and the auxiliary calculation for `linCombIso`: on the relevant open, the stalk of the `linCombIso` section is the product $\prod_k \operatorname{gw}(w,\cdot,p(k),q(k))^{\varepsilon(k)}$. This yields `PMaps`.

Conversely, assume `PMaps`. To prove `Gen.Maps`, use `unit_ext` and compare germs at a point $x$ in the relevant intersection. Set $p$ and $q$ from the index pair at $x$, use the membership conditions coming from `mem_wchart_lemma`, and apply `PMaps` at $Y'$, $r=\mathrm{id}_{Y'}$, and $z=x$. The same rewriting sequence, now in reverse, gives the generator-map equality.

---

### D17. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Tri`

Let

$$
w:\mathrm{LB.Iso}(L',L.\mathrm{pull}(F)),\quad
w':\mathrm{LB.Iso}(L'',L'.\mathrm{pull}(F')),\quad
w'':\mathrm{LB.Iso}(L'',L.\mathrm{pull}(F'\gg F)).
$$

The parameters $w,w',w''$ are explicit; the schemes $X,X',X''$, the `LB`s $L,L',L''$, and the morphisms $F,F'$ are implicit. The proposition `Tri w w' w''` says that for every scheme $Y$, every $f:Y\to X''$, every $y:Y$, every $j:L.\iota$, $i:L'.\iota$, $k:L''.\iota$, if

$$
F(F'(f(y)))\in L.U_j,\qquad
F'(f(y))\in L'.U_i,\qquad
f(y)\in L''.U_k,
$$

then

$$
\operatorname{gw}(w'',f,y,j,k)
=
\operatorname{gw}(w,f\gg F',y,j,i)
\cdot
\operatorname{gw}(w',f,y,i,k).
$$

---

### D18. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.mem_pull₂`

Let $x:X''$ and $J:PUnit\to L.\iota$. Then

$$
x\in (L.\mathrm{pull}(F'\gg F)).U_J
\iff
F(F'(x))\in L.U_{J(*)}.
$$

The proof is the same direct simplification as for `mem_pull`, now for the composite morphism $F'\gg F$.

---

### D19. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.indep_comp`

Let $w:\mathrm{LB.Iso}(L',L.\mathrm{pull}(F))$, $w':\mathrm{LB.Iso}(L'',L'.\mathrm{pull}(F'))$, assume `PGen w` and `PGen w'`, assume $L.\mathrm{IsLB}$ and $L''.\mathrm{IsLB}$. Let $f:Y\to X''$, $y:Y$, $j:L.\iota$, $i,i':L'.\iota$, $k:L''.\iota$, and assume

$$
F(F'(f(y)))\in L.U_j,\quad
F'(f(y))\in L'.U_i,\quad
F'(f(y))\in L'.U_{i'},\quad
f(y)\in L''.U_k.
$$

Then

$$
\operatorname{gw}(w,f\gg F',y,j,i)\operatorname{gw}(w',f,y,i,k)
=
\operatorname{gw}(w,f\gg F',y,j,i')\operatorname{gw}(w',f,y,i',k).
$$

The proof applies `PGen w` with the two $L'$-indices $i,i'$ and the same $j$, and applies `PGen w'` with the two $L'$-indices $i,i'$ and the same $k$. The resulting expression contains the inverse of the $L'$-cocycle factor from the first relation and the same factor from the second, so those cancel. The self-cocycle factors for $L$ and $L''$ are $1$ by `gm_self`.

---

### D20. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.indep_cancel`

Let $w:\mathrm{LB.Iso}(L',L.\mathrm{pull}(F))$, $w'':\mathrm{LB.Iso}(L'',L.\mathrm{pull}(F'\gg F))$, assume `PGen w` and `PGen w''`, assume $L'.\mathrm{IsLB}$ and $L''.\mathrm{IsLB}$. Let $f:Y\to X''$, $y:Y$, $j,j':L.\iota$, $i:L'.\iota$, $k:L''.\iota$, and assume

$$
F(F'(f(y)))\in L.U_j,\quad
F(F'(f(y)))\in L.U_{j'},\quad
F'(f(y))\in L'.U_i,\quad
f(y)\in L''.U_k.
$$

Then

$$
\bigl(\operatorname{gw}(w,f\gg F',y,j,i)\bigr)^{-1}
\operatorname{gw}(w'',f,y,j,k)
=
\bigl(\operatorname{gw}(w,f\gg F',y,j',i)\bigr)^{-1}
\operatorname{gw}(w'',f,y,j',k).
$$

The proof applies `PGen w` with the two $L$-indices $j,j'$ and the same $i$, and applies `PGen w''` with the two $L$-indices $j,j'$ and the same $k$. After substitution, the self-cocycle factors for $L'$ and $L''$ are $1$ by `gm_self`; the remaining common $L$-cocycle factor cancels by group algebra.

---

### D21. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.exists_comp`

Assume $L'.\mathrm{IsLB}$. Let

$$
w:\mathrm{LB.Iso}(L',L.\mathrm{pull}(F)),\quad
w':\mathrm{LB.Iso}(L'',L'.\mathrm{pull}(F')),
$$

assume `PGen w` and `PGen w'`, and assume $L.\mathrm{IsLB}$ and $L''.\mathrm{IsLB}$. Then there exists

$$
w'':\mathrm{LB.Iso}(L'',L.\mathrm{pull}(F'\gg F))
$$

such that `Tri w w' w''` holds.

The proof constructs $w''$ indexwise. For each index $p=(J,k)$ of `LB.div (L.pull (F'≫F)) L''`, one must produce a unit on

$$
(L.\mathrm{pull}(F'\gg F)).U_J\cap L''.U_k.
$$

Using the cover $L'.U_i$ and `exists_chart`, one glues local sections over the opens

$$
\bigl((L.\mathrm{pull}(F'\gg F)).U_J\cap L''.U_k\bigr)\cap F'^{-1}(L'.U_i).
$$

On such a local piece the section is the product of the pullback of $w.s(J,i)$ and the restriction of $w'.s(i,k)$. The compatibility of these local sections is proved using `indep_comp` after computing their germs. The gluing is supplied by `glue_unit`. The resulting $w''$ is then checked to satisfy `Tri` by comparing germs and using the same local formula.

---

### D22. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.exists_cancel`

Assume $L.\mathrm{IsLB}$. Let

$$
w:\mathrm{LB.Iso}(L',L.\mathrm{pull}(F)),\quad
w'':\mathrm{LB.Iso}(L'',L.\mathrm{pull}(F'\gg F)),
$$

assume `PGen w` and `PGen w''`, and assume $L'.\mathrm{IsLB}$ and $L''.\mathrm{IsLB}$. Then there exists

$$
w':\mathrm{LB.Iso}(L'',L'.\mathrm{pull}(F'))
$$

such that `Tri w w' w''` holds.

The proof is dual to the previous one. For each index $p=(I,k)$ of `LB.div (L'.pull F') L''`, one glues local sections over the cover $L.U_j$ of $X$. On the piece

$$
\bigl((L'.\mathrm{pull}(F')).U_I\cap L''.U_k\bigr)\cap F'^{-1}(F^{-1}(L.U_j))
$$

the local section is

$$
\bigl(\text{pullback of }w.s((\lambda *\mapsto j),I(*))\bigr)^{-1}
\cdot
\text{restriction of }w''.s((\lambda *\mapsto j),k).
$$

Compatibility follows from `indep_cancel`. `glue_unit` produces the required unit for each index, and the resulting $w'$ satisfies `Tri`.

---

### D23. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Tri.pgen_comp`

Let `Tri w w' w''`, assume $L'.\mathrm{IsLB}$, `PGen w`, and `PGen w'`. Then `PGen w''`.

Proof. Let $Y,f,y,j,j',k,k'$ satisfy the four membership hypotheses. Using $L'.\mathrm{IsLB}$ and `exists_chart`, choose $i:L'.\iota$ with $F'(f(y))\in L'.U_i$. The relation `Tri` at $(j,i,k)$ and at $(j',i,k')$ expresses $\operatorname{gw}(w'',\dots,j,k)$ and $\operatorname{gw}(w'',\dots,j',k')$ in terms of $\operatorname{gw}(w,\dots,j,i)$, $\operatorname{gw}(w',\dots,i,k)$, and their primed analogues. Apply `PGen w` with $j,j'$ and the same $i$, and `PGen w'` with $i,i$ and $k,k'$. The self-cocycle factor for $L'$ is $1$ by `gm_self`. The resulting identity is exactly the defining relation for `PGen w''`; it is checked by the elementary commutative-group rearrangement

$$
b\cdot 1^{-1}\cdot p \cdot (1\cdot c^{-1}\cdot q)=b\cdot c^{-1}\cdot(pq).
$$

---

### D24. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Tri.pgen_cancel`

Let `Tri w w' w''`, assume $L.\mathrm{IsLB}$, `PGen w`, and `PGen w''`. Then `PGen w'`.

Proof. Let $Y,f,y,i,i',k,k'$ satisfy the four membership hypotheses. Using $L.\mathrm{IsLB}$ and `exists_chart`, choose $j:L.\iota$ with $F(F'(f(y)))\in L.U_j$. The relation `Tri` at $(j,i,k)$ gives

$$
(\operatorname{gw}(w,\dots,j,i))^{-1}\operatorname{gw}(w'',\dots,j,k)
=
\operatorname{gw}(w',\dots,i,k),
$$

and similarly with $i',k'$. Apply `PGen w''` with $j,j$ and $k,k'$, and `PGen w` with $j,j$ and $i,i'$. The self-cocycle factor for $L$ is $1$ by `gm_self`. The remaining identity is exactly `PGen w'`; it follows from the commutative-group rearrangement

$$
(1\cdot a^{-1}\cdot p)^{-1}(1\cdot d^{-1}\cdot q)=a\cdot d^{-1}\cdot(p^{-1}q).
$$

---

### D25. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Tri.prod`

Let `Tri w w' w''`. Let $K$ be a finite type, let $\varepsilon:K\to\mathbb Z$, and let

$$
\varphi:K\to(Y\to X),\quad
\varphi':K\to(Y'\to X'),\quad
\varphi'':K\to(Y''\to X''),
$$

with $h:Y'\to Y$ and $h':Y''\to Y'$. Assume

$$
\forall k,\quad \varphi''_k\gg F' = h'\gg \varphi'_k.
$$

Let $Z$ be a scheme, $r:Z\to Y''$, $z:Z$, $p:K\to L.\iota$, $i:K\to L'.\iota$, $q:K\to L''.\iota$. Assume

$$
\forall k,\ F(F'(\varphi''_k(r(z))))\in L.U_{p(k)},
$$

$$
\forall k,\ F'(\varphi''_k(r(z)))\in L'.U_{i(k)},
$$

$$
\forall k,\ \varphi''_k(r(z))\in L''.U_{q(k)}.
$$

Then

$$
\prod_k \operatorname{gw}(w'',r\gg\varphi''_k,z,p(k),q(k))^{\varepsilon(k)}
=
\left(\prod_k \operatorname{gw}(w,(r\gg h')\gg\varphi'_k,z,p(k),i(k))^{\varepsilon(k)}\right)
\cdot
\left(\prod_k \operatorname{gw}(w',r\gg\varphi''_k,z,i(k),q(k))^{\varepsilon(k)}\right).
$$

The proof applies `Tri` pointwise to each factor with $f=r\gg\varphi''_k$, then uses the hypothesis $\varphi''_k\gg F'=h'\gg\varphi'_k$ to identify the first factor with the one involving $(r\gg h')\gg\varphi'_k$. Finally it combines the two products via the product-of-powers rule.

---

### D26. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.pt_eq`

Assume $\forall k,\ \varphi''_k\gg F'=h'\gg\varphi'_k$. For every $k:K$ and $y:Y''$,

$$
\varphi'_k(h'(y))=F'(\varphi''_k(y)).
$$

The proof rewrites both sides using composition of morphisms on points and the assumed equality of composites.

---

### D27. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Tri.pmaps_comp`

Let `Tri w w' w''`, assume $L'.\mathrm{IsLB}$, and assume

$$
\forall k,\quad \varphi''_k\gg F'=h'\gg\varphi'_k.
$$

Suppose

$$
H:\operatorname{PMaps}(w,\varphi',\varphi,\varepsilon,t',t,h)
$$

and

$$
H':\operatorname{PMaps}(w',\varphi'',\varphi',\varepsilon,t'',t',h').
$$

Then

$$
\operatorname{PMaps}(w'',\varphi'',\varphi,\varepsilon,t'',t,h'\gg h).
$$

Proof. Take arbitrary $Z,r,z,p,q$ and the two membership hypotheses. Using $L'.\mathrm{IsLB}$ and `exists_chart`, choose $i(k):L'.\iota$ with $F'(\varphi''_k(r(z)))\in L'.U_{i(k)}$. The equality `pt_eq` transfers the needed membership statements to $(r\gg h')\gg\varphi'_k$. Apply `Tri.prod` to split the product of `gw`'s, then apply $H$ at $(r\gg h')$ with indices $p,i$, and $H'$ at $r$ with indices $i,q$. The resulting right-hand sides multiply associatively to the required expression.

---

### D28. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Tri.pmaps_cancel`

Let `Tri w w' w''`, assume $L.\mathrm{IsLB}$, and assume

$$
\forall k,\quad \varphi''_k\gg F'=h'\gg\varphi'_k.
$$

Suppose

$$
H:\operatorname{PMaps}(w,\varphi',\varphi,\varepsilon,t',t,h)
$$

and

$$
H'':\operatorname{PMaps}(w'',\varphi'',\varphi,\varepsilon,t'',t,h'\gg h).
$$

Then

$$
\operatorname{PMaps}(w',\varphi'',\varphi',\varepsilon,t'',t',h').
$$

Proof. Take arbitrary $Z,r,z,p,q$ and memberships. Using $L.\mathrm{IsLB}$ and `exists_chart`, choose $j(k):L.\iota$ with $F(F'(\varphi''_k(r(z))))\in L.U_{j(k)}$. The equality `pt_eq` transfers the relevant memberships to $(r\gg h')\gg\varphi'_k$. Let $e_1$ be the equality from $H$ at $(r\gg h')$ with indices $j,p$, and $e_2$ the equality from $H''$ at $r$ with indices $j,q$. Rewrite $e_2$ and `Tri.prod` into $e_1$. Both sides acquire the same left factor, which is cancelled, yielding exactly the `PMaps` relation for $w'$.

---

### D29. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.isPullCubical_iff`

Let $G$ and $G'$ be commutative group objects over schemes $S$ and $S'$, respectively. Let $m:\mathrm{CubeMap}(G',G)$, let $L$ be a `RigLB` for $G$, let $L'$ be a `RigLB` for $G'$, let $c$ be a `CubicalStr` for $G,L$, and let $c'$ be a `CubicalStr` for $G',L'$. Then

$$
m.\mathrm{IsPullCubical}(c',c)
\iff
\exists w:\mathrm{LB.Iso}(L'.L,L.L.\mathrm{pull}(m.F)),
$$

such that

$$
\operatorname{PGen}(w),
$$

$$
\operatorname{PMaps}\bigl(w,\ (\lambda *\mapsto eSec(G')),\ (\lambda *\mapsto eSec(G)),\ (\lambda *\mapsto 1),\ L'.rig,\ L.rig,\ m.e\bigr),
$$

and

$$
\operatorname{PMaps}\bigl(w,\ thφ(G',x3(G')),\ thφ(G,x3(G)),\ thε,\ c'.t,\ c.t,\ m.F3\bigr).
$$

Proof. The definition of `CubeMap.IsPullCubical` is an existential over $w$ together with `w.IsGen` and two `LB.Gen.Maps` conditions. Rewrite the existential by `exists_congr`. Replace `w.IsGen` by `PGen w` using `isGen_iff`. For the first `Gen.Maps`, apply `maps_iff` with $K=PUnit$, the constant families $eSec(G')$, $eSec(G)$, exponent $1$, sections $L'.rig$, $L.rig$, and $h=m.e$. The required open inequality is `rigPull_le`, and the section compatibility is by the definition of `rigPull`. For the second `Gen.Maps`, apply `maps_iff` with the families $thφ(G',x3(G'))$, $thφ(G,x3(G))$, exponent $thε$, sections $c'.t$, $c.t$, and $h=m.F3$. The required open inequality is `CubeMap.theta_le`, and the section compatibility is by the definition of `thetaPull`.

---

### D30. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.pullCubComp`

The theorem has no explicit parameters. Its conclusion is the proposition

$$
\mathrm{PullCubCompSt}.
$$

Concretely, it says the following. For all schemes $S,S',S''$ in `Scheme.{0}`, all commutative group objects $G$ over $S$, $G'$ over $S'$, $G''$ over $S''$, all cube maps

$$
m:\mathrm{CubeMap}(G',G),\quad
m':\mathrm{CubeMap}(G'',G'),\quad
n:\mathrm{CubeMap}(G'',G),
$$

all rigs

$$
L:\mathrm{RigLB}(G),\quad
L':\mathrm{RigLB}(G'),\quad
L'':\mathrm{RigLB}(G''),
$$

and all cubical structures

$$
c:\mathrm{CubicalStr}(G,L),\quad
c':\mathrm{CubicalStr}(G',L'),\quad
c'':\mathrm{CubicalStr}(G'',L''),
$$

if

$$
n.F=m'.F\gg m.F,\qquad
n.F3=m'.F3\gg m.F3,\qquad
n.e=m'.e\gg m.e,
$$

and if

$$
m.\mathrm{IsPullCubical}(c',c),\qquad
m'.\mathrm{IsPullCubical}(c'',c'),
$$

then

$$
n.\mathrm{IsPullCubical}(c'',c).
$$

Proof. Introduce the quantified data and typeclass assumptions. Destructure the cube map $n$ into its fields and substitute the three given equalities into the goal. Rewrite the two pull-cubical hypotheses and the goal using `isPullCubical_iff`. From the first hypothesis obtain $w$ with `PGen w` and the two `PMaps` conditions; from the second obtain $w'$ with `PGen w'` and its two `PMaps` conditions. Apply `exists_comp` to $w,w'$ using the `IsLB` fields of $L'$, $L$, and $L''$. This produces $w''$ and `Tri w w' w''`. Then:
- `Tri.pgen_comp` gives `PGen w''`.
- `Tri.pmaps_comp` applied to the unit-section conditions gives the `PMaps` condition for $n.e$; the required composite equality is supplied by $m'.e\_comm$.
- `Tri.pmaps_comp` applied to the theta-section conditions gives the `PMaps` condition for $n.F3$; the required composite equality is supplied by $m'.psum\_comm$ on each finite subset.
Finally rewrite back using `isPullCubical_iff`.

---

### D31. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.pullCubCancel`

The theorem has no explicit parameters. Its conclusion is the proposition

$$
\mathrm{PullCubCancelSt}.
$$

Concretely, it says the following. For all schemes $S,S',S''$ in `Scheme.{0}`, all commutative group objects $G$ over $S$, $G'$ over $S'$, $G''$ over $S''$, all cube maps

$$
m:\mathrm{CubeMap}(G',G),\quad
m':\mathrm{CubeMap}(G'',G'),\quad
n:\mathrm{CubeMap}(G'',G),
$$

all rigs

$$
L:\mathrm{RigLB}(G),\quad
L':\mathrm{RigLB}(G'),\quad
L'':\mathrm{RigLB}(G''),
$$

and all cubical structures

$$
c:\mathrm{CubicalStr}(G,L),\quad
c':\mathrm{CubicalStr}(G',L'),\quad
c'':\mathrm{CubicalStr}(G'',L''),
$$

if

$$
n.F=m'.F\gg m.F,\qquad
n.F3=m'.F3\gg m.F3,\qquad
n.e=m'.e\gg m.e,
$$

and if

$$
m.\mathrm{IsPullCubical}(c',c),\qquad
n.\mathrm{IsPullCubical}(c'',c),
$$

then

$$
m'.\mathrm{IsPullCubical}(c'',c').
$$

Proof. Introduce the quantified data and typeclass assumptions. Destructure $n$ and substitute the three equalities. Rewrite the pull-cubical hypotheses and the goal using `isPullCubical_iff`. From $m.\mathrm{IsPullCubical}(c',c)$ obtain $w$ with `PGen w` and its two `PMaps` conditions; from $n.\mathrm{IsPullCubical}(c'',c)$ obtain $w''$ with `PGen w''` and its two `PMaps` conditions. Apply `exists_cancel` to $w,w''$ using the `IsLB` fields of $L$, $L'$, and $L''$. This produces $w'$ and `Tri w w' w''`. Then:
- `Tri.pgen_cancel` gives `PGen w'`.
- `Tri.pmaps_cancel` applied to the unit-section conditions gives the `PMaps` condition for $m'.e$; the required composite equality is supplied by $m'.e\_comm$.
- `Tri.pmaps_cancel` applied to the theta-section conditions gives the `PMaps` condition for $m'.F3$; the required composite equality is supplied by $m'.psum\_comm$ on each finite subset.
Finally rewrite back using `isPullCubical_iff`.
