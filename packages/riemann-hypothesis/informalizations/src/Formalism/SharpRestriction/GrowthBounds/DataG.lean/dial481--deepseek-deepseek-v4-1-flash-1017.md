---
module: "src/Formalism/SharpRestriction/GrowthBounds/DataG.lean"
declarations: ["Formalism.MainNotions.G.Places", "Formalism.MainNotions.G.Places.Xsp", "Formalism.MainNotions.G.Places.ArV", "Formalism.MainNotions.G.Places.gPos"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4da4df482ee3629a91388b822d54fedac041fddae0bba55a1122d852f715093b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 43, "undecided": 22, "verified": 4, "wrong": 17}
---

# Setting

The module is noncomputable and lies in the namespace `Formalism.MainNotions.G`. It opens the multivariate-polynomial notation and the namespace `Formalism.GradedWeylDivisibility`. Throughout, for a commutative ring $R$, a field $K$, and an $R$-algebra structure on $K$, $\operatorname{MvPoly}_I(K)$ denotes the multivariate polynomial ring over $K$ with variables indexed by $I$. For an $R$-module $M$, $\operatorname{Sub}_R(M)$ denotes the type of $R$-submodules of $M$. We write $\operatorname{span}_R(S)$ for the $R$-submodule spanned by a set $S$, $\operatorname{im}$ for image, and $\operatorname{preim}$ for preimage.

All definitions are noncomputable. Types written as universe-polymorphic in the source are described as such; types required to lie in Lean’s `Type 0` are explicitly noted. In particular, in `Places` the parameters $O$ and $Kf$ lie in `Type 0`, and the fields $W(v)$ and $Qq(v)$ lie in `Type 0`; in `Level` the field $\Gamma$ lies in `Type 0`; in `GAtP` the fields $O$, $Kf$, and `comp` lie in `Type 0`. The types `Places.Tup`, `Places.Xsp`, and `GAtP.Fn` also lie in `Type 0`.

The reference definitions `rowAct`, `weyl`, `nuOf`, `colSpan`, `tensorLat`, `lamAt`, `Hten`, `extO`, `Vsp`, `Ar`, `IsLattice`, `IsEdge`, `HidaSetting`, and `IsDominant` are used below without restating their contents.

---

### D1. `Formalism.MainNotions.G.deltaL`

Let $R$ and $K$ be universe-polymorphic types, with $R$ a commutative ring, $K$ a field, and $K$ an $R$-algebra. Let $k$ be a natural number, let $\nu : \operatorname{Fin}(k) \to \mathbb N$, and let $g$ be a $k\times k$ matrix over $K$. The explicit parameters are $R,K,k,\nu,g$.

Define $\delta_L(R,K,k,\nu,g)$ to be the $R$-submodule of $\operatorname{MvPoly}_{\operatorname{Fin}(k)\times \operatorname{Fin}(k)}(K)$ consisting of all polynomials $f$ such that the result of applying the $K$-algebra endomorphism $\operatorname{rowAct}_K(g)$ to $f$ lies in the image, under coefficient extension from $R$ to $K$, of the reference submodule $\operatorname{weyl}(R,k,k,\nu)$. Equivalently, it is the preimage under $\operatorname{rowAct}_K(g)$, restricted to scalars from $R$, of the image of $\operatorname{weyl}(R,k,k,\nu)$ under coefficient extension $R\to K$.

---

### D2. `Formalism.MainNotions.G.deltaLTw`

Let $R$ be a commutative ring, $K$ a field and an $R$-algebra, $m$ a natural number, $\lambda : \operatorname{Fin}(m+1) \to \mathbb Z$, and $g$ an $(m+1)\times(m+1)$ matrix over $K$. The explicit parameters are $R,K,m,\lambda,g$.

Define $\delta_{L,Tw}(R,K,m,\lambda,g)$ to be the image of $\delta_L(R,K,m+1,\operatorname{nuOf}(\lambda),g)$ under multiplication by the scalar

$$
(\det g)^{-\lambda_{\mathrm{last}}},
$$

where $\lambda_{\mathrm{last}}$ denotes the value of $\lambda$ at the last element of $\operatorname{Fin}(m+1)$. The scalar multiplication is on the polynomial ring over $K$, restricted to $R$-scalars.

---

### D3. `Formalism.MainNotions.G.Dl0`

Let $O$ be a universe-polymorphic commutative ring, let $Kf$ be a universe-polymorphic field and an $O$-algebra, let $m$ be a natural number, let $\lambda : \operatorname{Fin}(m+1) \to \mathbb Z$, and let $\Lambda$ be an $O$-submodule of the function space $\operatorname{Fin}(m+1) \to Kf$. The explicit parameters are $O,m,\lambda,\Lambda$; the field $Kf$ is implicit.

If $\lambda$ is antitone, define $Dl_0(O,Kf,m,\lambda,\Lambda)$ to be the intersection, over all $(m+1)\times(m+1)$ matrices $g$ over $Kf$ whose determinant is a unit and which satisfy $\Lambda = \operatorname{colSpan}_O(g)$, of the submodules $\delta_{L,Tw}(O,Kf,m,\lambda,g)$. If $\lambda$ is not antitone, $Dl_0(O,Kf,m,\lambda,\Lambda)$ is the bottom submodule.

---

### D4. `Formalism.MainNotions.G.HtenW`

Let $O$ be a commutative ring, $Kf$ a field and an $O$-algebra, $n'$ and $m$ natural numbers, $\lambda_0 : \operatorname{Fin}(n') \to \operatorname{Fin}(m+1) \to \mathbb Z$, and $\Lambda$ assign to each $s : \operatorname{Fin}(n')$ an $O$-submodule of $\operatorname{Fin}(m+1) \to Kf$. The explicit parameters are $O,\lambda_0,\Lambda$; the parameters $Kf,n',m$ are implicit.

Define

$$
\operatorname{HtenW}(O,\lambda_0,\Lambda)
=
\operatorname{tensorLat}\bigl(O,Kf,\; s \mapsto Dl_0(O,m,\operatorname{lamAt}(\lambda_0,s),\Lambda(s))\bigr).
$$

It is an $O$-submodule of the polynomial ring over $Kf$ with variables indexed by
$\operatorname{Fin}(n') \times (\operatorname{Fin}(m+1)\times \operatorname{Fin}(m+1))$.

---

### D5. `Formalism.MainNotions.G.Places`

This is a structure. Its explicit parameters are a natural number $p$ and types $O$ and $Kf$ in `Type 0`. The implicit assumptions are: $O$ is a commutative ring, an integral domain, and a discrete valuation ring; $Kf$ is a field; and $Kf$ is an $O$-algebra.

The fields, in order, are:

1. `w` : an element of $O$.
2. `nV` : a natural number.
3. `n'` : a function $\operatorname{Fin}(nV) \to \mathbb N$.
4. `W` : a function $\operatorname{Fin}(nV) \to \text{Type 0}$.
5. `Qq` : a function $\operatorname{Fin}(nV) \to \text{Type 0}$.
6. `ringW` : for each $v$, a commutative-ring instance on $W(v)$. This is an instance field.
7. `domW` : for each $v$, an integral-domain instance on $W(v)$. This is an instance field.
8. `dvrW` : for each $v$, a discrete-valuation-ring instance on $W(v)$. This is an instance field.
9. `fieldQ` : for each $v$, a field instance on $Qq(v)$. This is an instance field.
10. `algWQ` : for each $v$, an algebra instance of $Qq(v)$ over $W(v)$. This is an instance field.
11. `ι` : for each $v$, a ring homomorphism $Qq(v) \to Kf$.
12. `σ` : for each $v$, a ring equivalence $Qq(v) \simeq Qq(v)$.
13. `j` : for each $v$, a ring homomorphism $W(v) \to O$.
14. `setting` : for each $v$, a proof of
    

$$
\operatorname{HidaSetting}\bigl(p,n'(v),W(v),Qq(v),O,Kf,\iota(v),\sigma(v),j(v),w\bigr).
$$

15. `m` : a natural number.
16. `r` : a natural number.
17. `lam0` : for each $v$, a function $\operatorname{Fin}(n'(v)) \to \operatorname{Fin}(m+1) \to \mathbb Z$.
18. `dom` : for each $v$, a proof that $\operatorname{lam0}(v)$ is dominant, i.e. satisfies `IsDominant`.

The instance fields `ringW`, `domW`, `dvrW`, `fieldQ`, and `algWQ` are registered as instances.

---

### D6. `Formalism.MainNotions.G.Places.Tup`

Let $p,O,Kf$ be implicit as in `Places`, and let $P : \operatorname{Places}(p,O,Kf)$ be explicit. Define $P.\mathrm{Tup}$ to be the type

$$
\forall v : \operatorname{Fin}(P.nV),\;
\operatorname{Sub}_{P.W(v)}\bigl((P.Qq(v))^{P.m+1}\bigr).
$$

Thus an element of $P.\mathrm{Tup}$ assigns to each $v$ a $P.W(v)$-submodule of the vector space of functions $\operatorname{Fin}(P.m+1) \to P.Qq(v)$. This type lies in `Type 0`.

---

### D7. `Formalism.MainNotions.G.Places.IsLatTup`

With the same implicit parameters and explicit $P : \operatorname{Places}(p,O,Kf)$, let $L : P.\mathrm{Tup}$ be explicit. Define $P.\mathrm{IsLatTup}(L)$ to be the proposition

$$
\forall v : \operatorname{Fin}(P.nV),\;
\operatorname{IsLattice}\bigl(P.W(v),L(v)\bigr).
$$

So every component of $L$ is a lattice in the sense of the reference definition `IsLattice`.

---

### D8. `Formalism.MainNotions.G.Places.Xsp`

With implicit $p,O,Kf$ and explicit $P : \operatorname{Places}(p,O,Kf)$, define the abbreviation $P.\mathrm{Xsp}$ to be the polynomial ring over $Kf$ whose variables are indexed by the dependent sum

$$
\sum_{v : \operatorname{Fin}(P.nV)}
\bigl(\operatorname{Fin}(P.n'(v)) \times
(\operatorname{Fin}(P.m+1)\times \operatorname{Fin}(P.m+1))\bigr).
$$

Thus the variables are quadruples $(v,s,a,b)$ with $v:\operatorname{Fin}(P.nV)$, $s:\operatorname{Fin}(P.n'(v))$, and $a,b:\operatorname{Fin}(P.m+1)$. This type lies in `Type 0`.

---

### D9. `Formalism.MainNotions.G.Places.vEmb`

With implicit $p,O,Kf$ and explicit $P : \operatorname{Places}(p,O,Kf)$, let $v : \operatorname{Fin}(P.nV)$ be explicit. Define $P.\mathrm{vEmb}(v)$ to be the $Kf$-algebra homomorphism

$$
\operatorname{MvPoly}_{\operatorname{Fin}(P.n'(v)) \times
(\operatorname{Fin}(P.m+1)\times \operatorname{Fin}(P.m+1))}(Kf)
\longrightarrow P.\mathrm{Xsp}
$$

given by renaming variables: a variable indexed by $(s,a,b)$ is sent to the variable of $P.\mathrm{Xsp}$ indexed by $(v,s,a,b)$.

---

### D10. `Formalism.MainNotions.G.Places.tenV`

With implicit $p,O,Kf$ and explicit $P : \operatorname{Places}(p,O,Kf)$, let

$$
M : \forall v : \operatorname{Fin}(P.nV),\;
\operatorname{Sub}_{O}\Bigl(
\operatorname{MvPoly}_{\operatorname{Fin}(P.n'(v)) \times
(\operatorname{Fin}(P.m+1)\times \operatorname{Fin}(P.m+1))}(Kf)
\Bigr)
$$

be explicit. Define $P.\mathrm{tenV}(M)$ to be the $O$-submodule of $P.\mathrm{Xsp}$ spanned by all products

$$
\prod_{v : \operatorname{Fin}(P.nV)} P.\mathrm{vEmb}(v)(F_v),
$$

where $F_v \in M(v)$ for every $v$.

---

### D11. `Formalism.MainNotions.G.Places.Htup`

With implicit $p,O,Kf$ and explicit $P : \operatorname{Places}(p,O,Kf)$, let $L : P.\mathrm{Tup}$ be explicit. Define $P.\mathrm{Htup}(L)$ to be

$$
P.\mathrm{tenV}\left(
v \mapsto \operatorname{Hten}\bigl(O,P.\mathrm{lam0}(v),
s \mapsto \operatorname{extO}(O,P.\iota(v),P.\sigma(v),s.\mathrm{val},L(v))\bigr)
\right).
$$

It is an $O$-submodule of $P.\mathrm{Xsp}$.

---

### D12. `Formalism.MainNotions.G.Places.HtupW`

With the same parameters and explicit $L : P.\mathrm{Tup}$, define $P.\mathrm{HtupW}(L)$ by the same construction as `Htup`, but using `HtenW` instead of the reference `Hten`:

$$
P.\mathrm{HtupW}(L)
=
P.\mathrm{tenV}\left(
v \mapsto \operatorname{HtenW}\bigl(O,P.\mathrm{lam0}(v),
s \mapsto \operatorname{extO}(O,P.\iota(v),P.\sigma(v),s.\mathrm{val},L(v))\bigr)
\right).
$$

It is an $O$-submodule of $P.\mathrm{Xsp}$.

---

### D13. `Formalism.MainNotions.G.Places.sys`

With implicit $p,O,Kf$ and explicit $P : \operatorname{Places}(p,O,Kf)$, let

$$
\Phi : \forall v,\;
\operatorname{Sub}_{P.W(v)}\bigl(\operatorname{Fin}(P.m+1) \to P.Qq(v)\bigr)
\to
\operatorname{Sub}_{O}\Bigl(
\operatorname{MvPoly}_{\operatorname{Fin}(P.n'(v)) \times
(\operatorname{Fin}(P.m+1)\times \operatorname{Fin}(P.m+1))}(Kf)
\Bigr)
$$

and let $L : P.\mathrm{Tup}$ be explicit. Define $P.\mathrm{sys}(\Phi,L)$ to be

$$
P.\mathrm{tenV}\bigl(v \mapsto \Phi(v)(L(v))\bigr).
$$

Thus `sys` builds a tensor-product submodule by applying the chosen operator $\Phi(v)$ to each component $L(v)$.

---

### D14. `Formalism.MainNotions.G.Places.Vtup`

With implicit $p,O,Kf$ and explicit $P : \operatorname{Places}(p,O,Kf)$, define $P.\mathrm{Vtup}$ to be the $Kf$-submodule of $P.\mathrm{Xsp}$ spanned by all products

$$
\prod_{v : \operatorname{Fin}(P.nV)} P.\mathrm{vEmb}(v)(F_v),
$$

where for every $v$,

$$
F_v \in \operatorname{Vsp}(Kf,P.\mathrm{lam0}(v)).
$$

Here `Vsp` is the reference submodule. Thus $P.\mathrm{Vtup}$ is the tensor product over all places of the corresponding `Vsp` spaces, embedded into $P.\mathrm{Xsp}$.

---

### D15. `Formalism.MainNotions.G.Places.ArV`

With implicit $p,O,Kf$ and explicit $P : \operatorname{Places}(p,O,Kf)$, let $v : \operatorname{Fin}(P.nV)$ be explicit. Define $P.\mathrm{ArV}(v)$ to be the integer

$$
\operatorname{Ar}(P.r,P.\mathrm{lam0}(v)),
$$

using the reference definition `Ar`.

---

### D16. `Formalism.MainNotions.G.Places.gPos`

With implicit $p,O,Kf$ and explicit $P : \operatorname{Places}(p,O,Kf)$, let $v : \operatorname{Fin}(P.nV)$, $s : \operatorname{Fin}(P.n'(v))$, and

$$
A : \operatorname{Matrix}\bigl(\operatorname{Fin}(P.m+1),\operatorname{Fin}(P.m+1),P.Qq(v)\bigr)
$$

be explicit. Define $P.\mathrm{gPos}(v,s,A)$ to be the matrix over $Kf$ of the same size whose $(a,b)$-entry is

$$
P.\iota(v)\bigl((P.\sigma(v))^{s.\mathrm{val}}(A_{a,b})\bigr).
$$

Thus each entry of $A$ is first acted on by the $s.\mathrm{val}$-th power of the ring equivalence $P.\sigma(v)$, and then mapped to $Kf$ by $P.\iota(v)$.

---

### D17. `Formalism.MainNotions.G.Places.subst`

With implicit $p,O,Kf$ and explicit $P : \operatorname{Places}(p,O,Kf)$, let

$$
G : \forall v : \operatorname{Fin}(P.nV),\;
\operatorname{Fin}(P.n'(v)) \to
\operatorname{Matrix}\bigl(\operatorname{Fin}(P.m+1),\operatorname{Fin}(P.m+1),Kf\bigr)
$$

be explicit. Define $P.\mathrm{subst}(G)$ to be the $Kf$-algebra endomorphism of $P.\mathrm{Xsp}$ determined on variables by

$$
X_{v,s,a,c} \longmapsto
\sum_{b : \operatorname{Fin}(P.m+1)} G(v,s)_{a,b}\, X_{v,s,b,c}.
$$

Here $c$ is the second coordinate of the pair $(a,c)$, which is kept fixed.

---

### D18. `Formalism.MainNotions.G.Places.natAct`

With implicit $p,O,Kf$ and explicit $P : \operatorname{Places}(p,O,Kf)$, let

$$
A : \forall v : \operatorname{Fin}(P.nV),\;
GL\bigl(\operatorname{Fin}(P.m+1),P.Qq(v)\bigr)
$$

be explicit. Define $P.\mathrm{natAct}(A)$ to be the $Kf$-linear endomorphism of $P.\mathrm{Xsp}$ given by scalar multiplication by

$$
\prod_{v : \operatorname{Fin}(P.nV)}\ \prod_{s : \operatorname{Fin}(P.n'(v))}
\det\bigl(P.\mathrm{gPos}(v,s,A(v))\bigr)^{-\operatorname{lamAt}(P.\mathrm{lam0}(v),s)(\mathrm{last})}
$$

composed with the substitution endomorphism $P.\mathrm{subst}$ using the inverse matrices

$$
(v,s) \mapsto P.\mathrm{gPos}\bigl(v,s,A(v)^{-1}\bigr).
$$

Here `last` denotes the last element of $\operatorname{Fin}(P.m+1)$.

---

### D19. `Formalism.MainNotions.G.Level`

This is a structure. Its implicit parameters are $p : \mathbb N$, types $O$ and $Kf$ in `Type 0`, the assumptions that $O$ is a commutative ring, an integral domain, a discrete valuation ring, that $Kf$ is a field, and that $Kf$ is an $O$-algebra. Its explicit parameter is $P : \operatorname{Places}(p,O,Kf)$.

The fields, in order, are:

1. `Γ` : a type in `Type 0`.
2. `grp` : a group instance on $\Gamma$. This is an instance field.
3. `act` : for each $v$, a monoid homomorphism $\Gamma \to GL(\operatorname{Fin}(P.m+1),P.Qq(v))$.
4. `χ` : a monoid homomorphism $\Gamma \to O^\times$.

The field `grp` is registered as an instance.

---

### D20. `Formalism.MainNotions.G.Level.smul`

The implicit parameters are $p,O,Kf$, the typeclass assumptions, and $P : \operatorname{Places}(p,O,Kf)$. The explicit parameters are $C : \operatorname{Level}(P)$, $\gamma : C.\Gamma$, and $L : P.\mathrm{Tup}$.

Define $C.\mathrm{smul}(\gamma,L)$ to be the tuple whose $v$-th component is the image of $L(v)$ under the linear map on $(P.Qq(v))^{P.m+1}$ given by multiplication by the matrix underlying $C.\mathrm{act}(v)(\gamma)$, restricted to scalars from $P.W(v)$. Thus

$$
(C.\mathrm{smul}(\gamma,L))(v)
=
\{ (C.\mathrm{act}(v)(\gamma))\cdot x \mid x \in L(v)\}.
$$

---

### D21. `Formalism.MainNotions.G.Level.actX`

With implicit $P$ and explicit $C : \operatorname{Level}(P)$, let $\gamma : C.\Gamma$ be explicit. Define $C.\mathrm{actX}(\gamma)$ to be the $Kf$-linear endomorphism of $P.\mathrm{Xsp}$

$$
P.\mathrm{natAct}\bigl(v \mapsto C.\mathrm{act}(v)(\gamma)\bigr).
$$

So it is the action on $P.\mathrm{Xsp}$ obtained by applying `natAct` to the family of general linear matrices specified by $\gamma$.

---

### D22. `Formalism.MainNotions.G.Level.ActH`

With implicit $P$ and explicit $C : \operatorname{Level}(P)$, define $C.\mathrm{ActH}$ to be the proposition:
for every $\gamma : C.\Gamma$ and every $L : P.\mathrm{Tup}$, if $P.\mathrm{IsLatTup}(L)$, then

$$
(P.\mathrm{Htup}(L)).\mathrm{map}\bigl((C.\mathrm{actX}(\gamma))|_{O}\bigr)
=
P.\mathrm{Htup}(C.\mathrm{smul}(\gamma,L)).
$$

Here the map is taken after restricting the $Kf$-linear endomorphism $C.\mathrm{actX}(\gamma)$ to $O$-scalars.

---

### D23. `Formalism.MainNotions.G.Level.ActHW`

With implicit $P$ and explicit $C : \operatorname{Level}(P)$, define $C.\mathrm{ActHW}$ to be the same statement as `ActH`, but with `HtupW` in place of `Htup`:
for every $\gamma : C.\Gamma$ and every $L : P.\mathrm{Tup}$, if $P.\mathrm{IsLatTup}(L)$, then

$$
(P.\mathrm{HtupW}(L)).\mathrm{map}\bigl((C.\mathrm{actX}(\gamma))|_{O}\bigr)
=
P.\mathrm{HtupW}(C.\mathrm{smul}(\gamma,L)).
$$

---

### D24. `Formalism.MainNotions.G.Level.funMod`

With implicit $P$ and explicit $C : \operatorname{Level}(P)$, let

$$
Hv : P.\mathrm{Tup} \to \operatorname{Sub}_{O}(P.\mathrm{Xsp})
$$

be explicit. Define $C.\mathrm{funMod}(Hv)$ to be the $O$-submodule of the function space $P.\mathrm{Tup} \to P.\mathrm{Xsp}$ consisting of all functions $F$ satisfying the following three conditions:

1. For every $L : P.\mathrm{Tup}$ with $P.\mathrm{IsLatTup}(L)$, one has $F(L) \in Hv(L)$.
2. For every $L : P.\mathrm{Tup}$ with not $P.\mathrm{IsLatTup}(L)$, one has $F(L) = 0$.
3. For every $\gamma : C.\Gamma$ and every $L : P.\mathrm{Tup}$,

$$
F(C.\mathrm{smul}(\gamma,L))
=
(C.\chi(\gamma))\bullet (C.\mathrm{actX}(\gamma))(F(L)),
$$

where $C.\chi(\gamma)$ is regarded as an element of $O$ via the unit, and the scalar multiplication is the $O$-module structure on $P.\mathrm{Xsp}$.

Equivalently, it is the intersection of the preimages of $Hv(L)$ under evaluation at lattice tuples, the kernels of evaluation at non-lattice tuples, and the kernels of the equivariance equations.

---

### D25. `Formalism.MainNotions.G.Level.Mna`

With explicit $C : \operatorname{Level}(P)$, define

$$
C.\mathrm{Mna} = C.\mathrm{funMod}(P.\mathrm{Htup}).
$$

It is an $O$-submodule of $P.\mathrm{Tup} \to P.\mathrm{Xsp}$.

---

### D26. `Formalism.MainNotions.G.Level.M`

With explicit $C : \operatorname{Level}(P)$, define

$$
C.\mathrm{M} = C.\mathrm{funMod}(P.\mathrm{HtupW}).
$$

It is an $O$-submodule of $P.\mathrm{Tup} \to P.\mathrm{Xsp}$.

---

### D27. `Formalism.MainNotions.G.Level.dna`

With explicit $C : \operatorname{Level}(P)$, define $C.\mathrm{dna}$ to be the $O$-finrank of $C.\mathrm{Mna}$.

---

### D28. `Formalism.MainNotions.G.Level.d`

With explicit $C : \operatorname{Level}(P)$, define $C.\mathrm{d}$ to be the $O$-finrank of $C.\mathrm{M}$.

---

### D29. `Formalism.MainNotions.G.Level.yv`

This definition does not depend on a particular `Level`. The implicit parameters are $p,O,Kf$, the typeclass assumptions, and $P : \operatorname{Places}(p,O,Kf)$. The explicit parameters are $v : \operatorname{Fin}(P.nV)$ and $F : P.\mathrm{Tup} \to P.\mathrm{Xsp}$.

Define $\mathrm{yv}(v,F)$ to be the function on $P.\mathrm{Tup}$ given by

$$
L \longmapsto
(p : Kf)^{P.\mathrm{ArV}(v)}
\sum^{f}_{L'' : \operatorname{Sub}_{P.W(v)}((P.Qq(v))^{P.m+1}),\;
\operatorname{IsEdge}(p,P.n'(v),P.r,\langle L'',L(v)\rangle)}
F\bigl(\operatorname{update}(L,v,L'')\bigr).
$$

Here the sum is the finite-sum operator (finsum) over all $L''$ such that the edge with source $L''$ and target $L(v)$ satisfies `IsEdge`; and $\operatorname{update}(L,v,L'')$ is the tuple equal to $L$ except in the $v$-th component, where it is $L''$.

---

### D30. `Formalism.MainNotions.G.Level.Sandwich`

With implicit $P$ and explicit $C : \operatorname{Level}(P)$, let $e : \mathbb N$ be explicit. Define $C.\mathrm{Sandwich}(e)$ to be the proposition

$$
C.\mathrm{Mna}.\mathrm{map}\bigl((p:O)^e \cdot \mathrm{id}\bigr) \le C.\mathrm{M}
\quad\text{and}\quad
C.\mathrm{M} \le C.\mathrm{Mna}.
$$

Here $(p:O)^e \cdot \mathrm{id}$ denotes the $O$-linear endomorphism of $P.\mathrm{Tup} \to P.\mathrm{Xsp}$ given by multiplication by $p^e$.

---

### D31. `Formalism.MainNotions.G.Level.TrivStab`

With explicit $C : \operatorname{Level}(P)$, define $C.\mathrm{TrivStab}$ to be the proposition:
for every $\gamma : C.\Gamma$ and every $L : P.\mathrm{Tup}$, if $P.\mathrm{IsLatTup}(L)$ and $C.\mathrm{smul}(\gamma,L) = L$, then $\gamma = 1$.
Thus the action on lattice tuples has trivial stabilizers.

---

### D32. `Formalism.MainNotions.G.Level.FinClasses`

With explicit $C : \operatorname{Level}(P)$, define $C.\mathrm{FinClasses}$ to be the proposition:
there exists a finite set $R$ of elements of $P.\mathrm{Tup}$ such that:
1. every $L \in R$ satisfies $P.\mathrm{IsLatTup}(L)$;
2. every lattice tuple $L$ (i.e. every $L$ with $P.\mathrm{IsLatTup}(L)$) is of the form $C.\mathrm{smul}(\gamma,L_0)$ for some $L_0 \in R$ and some $\gamma : C.\Gamma$.

So the action has finitely many orbits on lattice tuples.

---

### D33. `Formalism.MainNotions.G.GAtP`

This is a structure. Its explicit parameter is $p : \mathbb N$.

The fields, in order, are:

1. `O` : a type in `Type 0`.
2. `Kf` : a type in `Type 0`.
3. `ringO` : a commutative-ring instance on $O$. This is an instance field.
4. `domO` : an integral-domain instance on $O$. This is an instance field.
5. `dvrO` : a discrete-valuation-ring instance on $O$. This is an instance field.
6. `fieldK` : a field instance on $Kf$. This is an instance field.
7. `algOK` : an algebra instance of $Kf$ over $O$. This is an instance field.
8. `P` : an element of $\operatorname{Places}(p,O,Kf)$.
9. `comp` : a type in `Type 0`.
10. `finComp` : a finite-type instance on `comp`. This is an instance field.
11. `lev` : a function $\mathrm{comp} \to \operatorname{Level}(P)$.
12. `e` : a natural number.

The instance fields `ringO`, `domO`, `dvrO`, `fieldK`, `algOK`, and `finComp` are registered as instances.

---

### D34. `Formalism.MainNotions.G.GAtP.Fn`

Let $p$ be implicit and let $G : \operatorname{GAtP}(p)$ be explicit. Define the abbreviation $G.\mathrm{Fn}$ to be the type

$$
G.\mathrm{comp} \to G.P.\mathrm{Tup} \to G.P.\mathrm{Xsp}.
$$

Thus an element of $G.\mathrm{Fn}$ is a function assigning to each component $i : G.\mathrm{comp}$ a function from tuples of lattices to the polynomial ring $G.P.\mathrm{Xsp}$. This type lies in `Type 0`.

---

### D35. `Formalism.MainNotions.G.GAtP.funMod`

Let $G : \operatorname{GAtP}(p)$ be explicit, and let

$$
Hv : G.P.\mathrm{Tup} \to \operatorname{Sub}_{G.O}(G.P.\mathrm{Xsp})
$$

be explicit. Define $G.\mathrm{funMod}(Hv)$ to be the $G.O$-submodule of $G.\mathrm{Fn}$ consisting of all functions $F$ such that for every component $i : G.\mathrm{comp}$, the component $F(i)$ belongs to

$$
(G.\mathrm{lev}(i)).\mathrm{funMod}(Hv).
$$

Equivalently, it is the product over all components of the corresponding level submodules.

---

### D36. `Formalism.MainNotions.G.GAtP.Mna`

With explicit $G : \operatorname{GAtP}(p)$, define

$$
G.\mathrm{Mna} = G.\mathrm{funMod}(G.P.\mathrm{Htup}).
$$

It is a $G.O$-submodule of $G.\mathrm{Fn}$.

---

### D37. `Formalism.MainNotions.G.GAtP.M`

With explicit $G : \operatorname{GAtP}(p)$, define

$$
G.\mathrm{M} = G.\mathrm{funMod}(G.P.\mathrm{HtupW}).
$$

It is a $G.O$-submodule of $G.\mathrm{Fn}$.

---

### D38. `Formalism.MainNotions.G.GAtP.d`

With explicit $G : \operatorname{GAtP}(p)$, define $G.\mathrm{d}$ to be the $G.O$-finrank of $G.\mathrm{M}$.

---

### D39. `Formalism.MainNotions.G.GAtP.dna`

With explicit $G : \operatorname{GAtP}(p)$, define $G.\mathrm{dna}$ to be the $G.O$-finrank of $G.\mathrm{Mna}$.

---

### D40. `Formalism.MainNotions.G.GAtP.yv`

With implicit $p$ and explicit $G : \operatorname{GAtP}(p)$, let $v : \operatorname{Fin}(G.P.nV)$ and $F : G.\mathrm{Fn}$ be explicit. Define $G.\mathrm{yv}(v,F)$ to be the element of $G.\mathrm{Fn}$ whose $i$-th component is

$$
\operatorname{Level.yv}(G.P,v,F(i)),
$$

using the definition from D29 componentwise. Thus for each component $i$, it applies the `yv` construction to $F(i)$.

---

### D41. `Formalism.MainNotions.G.GAtP.Sandwich`

With explicit $G : \operatorname{GAtP}(p)$, define $G.\mathrm{Sandwich}$ to be the proposition

$$
G.\mathrm{Mna}.\mathrm{map}\bigl((p:G.O)^{G.e} \cdot \mathrm{id}\bigr) \le G.\mathrm{M}
\quad\text{and}\quad
G.\mathrm{M} \le G.\mathrm{Mna}.
$$

Here $p$ is the parameter of $\operatorname{GAtP}(p)$, and $(p:G.O)^{G.e} \cdot \mathrm{id}$ is the $G.O$-linear endomorphism of $G.\mathrm{Fn}$ given by multiplication by $p^{G.e}$.

---

### D42. `Formalism.MainNotions.G.GAtP.TrivStab`

With explicit $G : \operatorname{GAtP}(p)$, define $G.\mathrm{TrivStab}$ to be the proposition

$$
\forall i : G.\mathrm{comp},\; (G.\mathrm{lev}(i)).\mathrm{TrivStab}.
$$

So every component level has trivial stabilizers.

---

### D43. `Formalism.MainNotions.G.GAtP.FinClasses`

With explicit $G : \operatorname{GAtP}(p)$, define $G.\mathrm{FinClasses}$ to be the proposition

$$
\forall i : G.\mathrm{comp},\; (G.\mathrm{lev}(i)).\mathrm{FinClasses}.
$$

So every component level has finitely many orbits on lattice tuples.
