---
module: "src/Formalism/LocalRingCardinality/DataIdx.lean"
declarations: ["Formalism.BasicNotions.Idx.HermRat", "Formalism.BasicNotions.Idx.PrRat", "Formalism.BasicNotions.Idx.Z0", "Formalism.BasicNotions.Idx.ProjectionIsSpectralProjector", "Formalism.BasicNotions.Idx.ThetaRat", "Formalism.BasicNotions.Idx.jM_inj", "Formalism.BasicNotions.Idx.thetaL", "Formalism.BasicNotions.Idx.thetaL_spec", "Formalism.BasicNotions.NForms.IsLatIn"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e399872640202b9719682c9a349dba98202aff67247b2846a858e668b5137ded", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 42, "undecided": 13, "verified": 9, "wrong": 20}
---

# Setting

The module is a `noncomputable section`. It works with an object $D$ of type `Formalism.BasicNotions.D7`, and with fields such as $D.\mathrm{what}_2$, $D.R$, $D.\mathrm{plEq}$, $D.\mathrm{ntw}$, $D.\mathrm{nexp}$, etc. throughout. I use the following abbreviations in the account:

- $LL = D.\mathrm{what}_2.LL$, and $\mathcal O = \mathcal O_{LL}$ is its ring of integers.
- $Pl = D.\mathrm{what}_2.places.Pl$.
- For $\mu : D.\mathrm{what}_2.Tup$ and $j : \mathbb N$, write
  

$$
M_{\mu,j}=D.\mathrm{what}_2.MtL(\mu,j),\qquad
  T_{\mu,j}=D.\mathrm{what}_2.Mt(\mu,j),\qquad
  Mj_j=D.\mathrm{what}_2.Mj(j).
$$

- $jMt_{\mu,j}:M_{\mu,j}\to T_{\mu,j}$ is the semilinear map over $D.\mathrm{what}_2.embLL$; $\theta P_{\mu,j}:T_{\mu,j}\to Mj_j$ is the complex-linear map $D.\mathrm{what}_2.thetaP(\mu,j)$; $eMt_{\mu,j}$ is $D.\mathrm{what}_2.eMt(\mu,j)$.
- For $X : \mathrm{DivX}(D)$, write
  

$$
V^X_j=(X.MjH(j)).V,\qquad L^X_j=(X.MjH(j)).L,
$$

  and $jM^X_j:V^X_j\to D.\mathrm{what}_2.Mj(j)$ for $X.jM(j)$.

The declarations in the `Idx` namespace use an ambient $D$; where the source has `variable (D : D7)` the parameter $D$ is explicit, and where it has `variable {D} (X : DivX D)` the parameter $D$ is implicit and $X$ is explicit. The module also uses namespaces `Formalism.BasicNotions`, `Formalism.BasicNotions.NForms`, `Formalism.BasicNotions.NChoice`, and `Formalism.BasicNotions.NMj`. In declarations whose source writes types as `(K V : Type)` or `{R W : Type}`, those types are in `Type` (universe $0$), not arbitrary universes.

## D1. `Formalism.BasicNotions.Idx.modO`

For $D:D7$, $\mu:D.\mathrm{what}_2.Tup$, and $j:\mathbb N$, this is the instance of $\mathcal O$-module structure on $M_{\mu,j}$. It is obtained by restricting scalars along the algebra map $\mathcal O\to LL$, using the existing $LL$-module structure on $M_{\mu,j}$. Explicit parameters are $D,\mu,j$.

## D2. `Formalism.BasicNotions.Idx.smul_def`

For $D:D7$, $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, $s:\mathcal O$, and $x:M_{\mu,j}$, one has

$$
s\cdot x = (s:LL)\cdot x,
$$

where the left scalar action is the $\mathcal O$-module structure from D1 and the right scalar action is the $LL$-module structure. The proof is by reflexivity from the definition of D1. Explicit parameters are $D,\mu,j,s,x$.

## D3. `Formalism.BasicNotions.Idx.towO`

For $D:D7$, $\mu:D.\mathrm{what}_2.Tup$, and $j:\mathbb N$, this is the instance of the scalar tower

$$
\mathcal O \longrightarrow LL \longrightarrow M_{\mu,j}.
$$

The proof takes $a:\mathcal O$, $b:LL$, $x:M_{\mu,j}$, rewrites $a\cdot x$ using D2, rewrites $a$ acting on $b$ using the algebra action $a\cdot b=(a:LL)b$, and then uses associativity of scalar multiplication. Explicit parameters are $D,\mu,j$.

## D4. `Formalism.BasicNotions.Idx.TjL`

For $D:D7$, $\mu:D.\mathrm{what}_2.Tup$, and $j:\mathbb N$, this is the $\mathcal O$-submodule of $M_{\mu,j}$

$$
TjL(D,\mu,j)
=
\operatorname{span}_{\mathcal O}
\{x:M_{\mu,j}\mid jMt_{\mu,j}(x)\in D.\mathrm{what}_2.TjSet(\mu,j)\}.
$$

Explicit parameters are $D,\mu,j$.

## D5. `Formalism.BasicNotions.Idx.TjV`

For $D:D7$, $\mu:D.\mathrm{what}_2.Tup$, and $j:\mathbb N$, this is the $LL$-submodule of $M_{\mu,j}$

$$
TjV(D,\mu,j)
=
\operatorname{span}_{LL}(TjL(D,\mu,j)).
$$

Thus it is the $LL$-span of the $\mathcal O$-submodule from D4. Explicit parameters are $D,\mu,j$.

## D6. `Formalism.BasicNotions.Idx.TjDual`

For $D:D7$, $\mu:D.\mathrm{what}_2.Tup$, and $j:\mathbb N$, this is the $\mathcal O$-submodule of $M_{\mu,j}$ whose carrier consists of all $x:M_{\mu,j}$ such that:

1. $x\in TjV(D,\mu,j)$;
2. for every $a\in TjL(D,\mu,j)$, there exists $c:\mathcal O$ with
   

$$
\langle jMt_{\mu,j}(a),\,jMt_{\mu,j}(x)\rangle_{\mathbb C}
   =
   D.\mathrm{what}_2.embLL(c).
$$

The submodule closure proofs use additivity of $jMt$ and the inner product, the zero element, and for scalar $s:\mathcal O$ the identity from D2 together with semilinearity of $jMt$; the chosen integer for $s\cdot x$ is $s\cdot c$. Explicit parameters are $D,\mu,j$.

## D7. `Formalism.BasicNotions.Idx.thImg`

Here $D$ is implicit, $X:\mathrm{DivX}(D)$ is explicit, and $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, and an $\mathcal O$-submodule $A\subseteq M_{\mu,j}$ are explicit. The definition gives the $\mathcal O$-submodule of $V^X_j$ whose carrier is

$$
\{y:V^X_j\mid \exists x\in A,\; jM^X_j(y)=\theta P_{\mu,j}(jMt_{\mu,j}(x))\}.
$$

The submodule structure is proved by linearity of $jM^X_j$, $jMt_{\mu,j}$, and $\theta P_{\mu,j}$, and by compatibility of the $\mathcal O$-scalar action from D2.

## D8. `Formalism.BasicNotions.Idx.thTj`

Here $D$ is implicit, $X:\mathrm{DivX}(D)$ is explicit, and $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$ are explicit. It is defined by

$$
thTj(X,\mu,j)=thImg(X,\mu,j,TjL(D,\mu,j)).
$$

Thus it is the image in $V^X_j$ of the lattice $TjL(D,\mu,j)$ under the relation defining D7.

## D9. `Formalism.BasicNotions.Idx.IjIdx`

Here $D$ is implicit, $X:\mathrm{DivX}(D)$ is explicit, and $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, $w:Pl$ are explicit. It is the integer

$$
IjIdx(X,\mu,j,w)
=
\mathrm{lidx}\big((D.\mathrm{plEq}(w)).asIdeal,\; L^X_j,\; thTj(X,\mu,j)\big),
$$

where `lidx` is `Formalism.HermitianLatticesTheory.lidx`.

## D10. `Formalism.BasicNotions.Idx.jwIdx`

Here $D:D7$, $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, and $w:Pl$ are explicit. It is the integer

$$
jwIdx(D,\mu,j,w)
=
\mathrm{lidx}\big((D.\mathrm{plEq}(w)).asIdeal,\; TjL(D,\mu,j),\; TjDual(D,\mu,j)\big).
$$

## D11. `Formalism.BasicNotions.IdxDefs`

This is a proposition-valued structure with explicit parameters $D:D7$ and $X:\mathrm{DivX}(D)$. It has two fields, in order:

1. `Ij_def`: for all $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, $w:Pl$, if $1\le j$ and $j\le D.R.m$, then
   

$$
D.\mathrm{what}_2.Ij(\mu,j,w)=IjIdx(X,\mu,j,w).
$$

2. `jw_def`: for all $\mu,j,w$ with $1\le j\le D.R.m$,
   

$$
D.\mathrm{what}_2.jw(\mu,j,w)=jwIdx(D,\mu,j,w).
$$

## D12. `Formalism.BasicNotions.Idx.HermRat`

For explicit $D:D7$, this is the proposition: for all $\mu:D.\mathrm{what}_2.Tup$ and $j:\mathbb N$, if $1\le j\le D.R.m$, then for all $x,y:M_{\mu,j}$ there exists $c:LL$ such that

$$
D.\mathrm{what}_2.embLL(c)
=
\langle jMt_{\mu,j}(x),\,jMt_{\mu,j}(y)\rangle_{\mathbb C}.
$$

Thus the complex inner product of any two $jMt$-images lies in the image of $embLL$.

## D13. `Formalism.BasicNotions.Idx.PrRat`

For explicit $D:D7$, this is the proposition: for all $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, if $1\le j\le D.R.m$, then for every $x:M_{\mu,j}$ there exists $y:M_{\mu,j}$ such that

$$
jMt_{\mu,j}(y)
=
eMt_{\mu,j}\big((Zj_{\mu,j}).starProjection(jMt_{\mu,j}(x))\big),
$$

where $Zj_{\mu,j}=D.\mathrm{what}_2.Zj(\mu,j)$.

## D14. `Formalism.BasicNotions.Idx.Z0`

For explicit $D:D7$, $\mu:D.\mathrm{what}_2.Tup$, and $j:\mathbb N$, this is the complex submodule of $T_{\mu,j}$

$$
Z0(D,\mu,j)
=
(\ker \theta P_{\mu,j})^{\perp}\cap \operatorname{range}(eMt_{\mu,j}).
$$

Here $(\cdot)^\perp$ is the orthogonal complement for the complex inner product on $T_{\mu,j}$.

## D15. `Formalism.BasicNotions.Idx.ProjectionIsSpectralProjector`

For explicit $D:D7$, this is the proposition: for all $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, if $1\le j\le D.R.m$, then for every $x:T_{\mu,j}$,

$$
eMt_{\mu,j}\big((Zj_{\mu,j}).starProjection(x)\big)
=
(Z0(D,\mu,j)).starProjection(x).
$$

Thus the projection onto $Z0(D,\mu,j)$ agrees with $eMt_{\mu,j}$ applied to the projection onto $Zj_{\mu,j}$.

## D16. `Formalism.BasicNotions.Idx.ThetaBij`

For explicit $D:D7$, this is the proposition: for all $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, if $1\le j\le D.R.m$, then the restriction of $\theta P_{\mu,j}$ to the domain $Z0(D,\mu,j)$,

$$
Z0(D,\mu,j)\to Mj_j,
$$

is bijective.

## D17. `Formalism.BasicNotions.Idx.hLL`

For explicit $D:D7$, $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, and $x,y:M_{\mu,j}$, this is defined using classical choice. If there exists $c:LL$ with

$$
D.\mathrm{what}_2.embLL(c)
=
\langle jMt_{\mu,j}(x),\,jMt_{\mu,j}(y)\rangle_{\mathbb C},
$$

then $hLL(D,\mu,j,x,y)$ is one such chosen $c$. Otherwise it is $0$.

## D18. `Formalism.BasicNotions.Idx.hLL_spec`

Explicit parameters are $D:D7$, a proof $h:\mathrm{HermRat}(D)$, $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, proofs $h_1:1\le j$ and $h_2:j\le D.R.m$, and $x,y:M_{\mu,j}$. The conclusion is

$$
D.\mathrm{what}_2.embLL(hLL(D,\mu,j,x,y))
=
\langle jMt_{\mu,j}(x),\,jMt_{\mu,j}(y)\rangle_{\mathbb C}.
$$

The proof unfolds $hLL$, uses the existence supplied by $h(\mu,j,h_1,h_2,x,y)$ to take the positive branch of the choice, and then applies the specification of the chosen element.

## D19. `Formalism.BasicNotions.Idx.gramDet`

For explicit $D:D7$, $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, implicit $n:\mathbb N$, and explicit $b:\mathrm{Fin}(n)\to M_{\mu,j}$, this is the element of $LL$

$$
\det\big(hLL(D,\mu,j,b(i),b(k))\big)_{i,k\in \mathrm{Fin}(n)}.
$$

Thus it is the Gram determinant with respect to the chosen $LL$-valued pairing $hLL$.

## D20. `Formalism.BasicNotions.Idx.IsLocBasis`

Explicit parameters are $D:D7$, an $\mathcal O$-submodule $A$ of $V$, a place $w:Pl$, and $b:\mathrm{Fin}(n)\to V$, with $V:\mathrm{Type}$ and $n:\mathbb N$ implicit. The typeclass assumptions are additive commutative group structure on $V$, an $LL$-module structure on $V$, and an $\mathcal O$-module structure on $V$. The proposition is

$$
\operatorname{LinearIndependent}_{LL}(b)
\;\wedge\;
\mathrm{loc}_{(D.\mathrm{plEq}(w)).asIdeal}
\big(\operatorname{span}_{\mathcal O}(\operatorname{range} b)\big)
=
\mathrm{loc}_{(D.\mathrm{plEq}(w)).asIdeal}(A),
$$

where `loc` is `Formalism.HermitianLatticesTheory.loc`. Thus $b$ is an $LL$-linearly independent local basis of $A$ at the prime corresponding to $w$.

## D21. `Formalism.BasicNotions.Idx.FactGram`

For explicit $D:D7$, this is the proposition: assuming $\mathrm{HermRat}(D)$, for all $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, $w:Pl$, if $1\le j\le D.R.m$ and $TjL(D,\mu,j)$ is finitely generated, then for every $n:\mathbb N$ and every $b:\mathrm{Fin}(n)\to M_{\mu,j}$ satisfying $IsLocBasis(D,TjL(D,\mu,j),w,b)$, one has

$$
\mathrm{vAdd}(D.\mathrm{plEq}(w),\, gramDet(D,\mu,j,b))
=
-\,jwIdx(D,\mu,j,w).
$$

## D22. `Formalism.BasicNotions.Idx.FactJwConj`

For explicit $D:D7$, this is the proposition: assuming $\mathrm{HermRat}(D)$, for all $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, $w:Pl$, if $1\le j\le D.R.m$ and $TjL(D,\mu,j)$ is finitely generated, then

$$
jwIdx(D,\mu,j,D.\mathrm{what}_2.places.conj(w))
=
jwIdx(D,\mu,j,w).
$$

Thus $jwIdx$ is invariant under conjugation of places.

## D23. `Formalism.BasicNotions.Idx.ThetaRat`

Here $D$ is implicit, $X:\mathrm{DivX}(D)$ is explicit. The proposition says: for all $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, if $1\le j\le D.R.m$, then for every $x:M_{\mu,j}$ there exists $y:V^X_j$ such that

$$
jM^X_j(y)=\theta P_{\mu,j}(jMt_{\mu,j}(x)).
$$

Thus the image of $\theta P_{\mu,j}\circ jMt_{\mu,j}$ is contained in the range of $jM^X_j$.

## D24. `Formalism.BasicNotions.Idx.FullRank`

Here $D$ is implicit, $X:\mathrm{DivX}(D)$ is explicit. The proposition says: for all $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, if $1\le j\le D.R.m$, then

$$
TjL(D,\mu,j)\text{ is finitely generated},\quad
thTj(X,\mu,j)\text{ is finitely generated},
$$

and

$$
\operatorname{span}_{LL}(thTj(X,\mu,j))=V^X_j.
$$

The span is taken inside $V^X_j$.

## D25. `Formalism.BasicNotions.Idx.jM_inj`

Here $D$ is implicit, $X:\mathrm{DivX}(D)$ and $j:\mathbb N$ are explicit. The conclusion is that

$$
jM^X_j:V^X_j\to D.\mathrm{what}_2.Mj(j)
$$

is injective. The proof applies `Formalism.BasicNotions.inj_of_li` to the semilinear map $jM^X_j$, the basis $(X.MjH(j)).b$, and the first component of the hypothesis $X.jM\_basis(j)$, which gives complex-linear independence of the images of that basis.

## D26. `Formalism.BasicNotions.Idx.thetaL`

Here $D$ is implicit, $X:\mathrm{DivX}(D)$ is explicit, and $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, and a proof

$$
h:\forall x:M_{\mu,j},\;\exists y:V^X_j,\; jM^X_j(y)=\theta P_{\mu,j}(jMt_{\mu,j}(x))
$$

are explicit. The definition produces an $LL$-linear map

$$
thetaL(X,\mu,j,h):M_{\mu,j}\to V^X_j.
$$

It is defined by descending the complex-linear map $\theta P_{\mu,j}$ along the semilinear maps $jMt_{\mu,j}$ and $jM^X_j$, using injectivity of $jM^X_j$ from D25 and the existence hypothesis $h$. Thus, for each $x$, its value is the chosen $y$ with $jM^X_j(y)=\theta P_{\mu,j}(jMt_{\mu,j}(x))$.

## D27. `Formalism.BasicNotions.Idx.thetaL_spec`

With $D$ implicit, $X:\mathrm{DivX}(D)$, $\mu,j,h,x$ explicit as in D26, the conclusion is

$$
jM^X_j\big(thetaL(X,\mu,j,h)(x)\big)
=
\theta P_{\mu,j}(jMt_{\mu,j}(x)).
$$

The proof is exactly the specification lemma for the descent construction, `Formalism.BasicNotions.descend_spec`, applied to the same data.

## D28. `Formalism.BasicNotions.Idx.thImg_eq_map`

With $D$ implicit, $X:\mathrm{DivX}(D)$, $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, a proof $h$ as in D26, and an $\mathcal O$-submodule $A\subseteq M_{\mu,j}$ explicit, the theorem states

$$
thImg(X,\mu,j,A)
=
A.\mathrm{map}\big(thetaL(X,\mu,j,h)\text{ restricted to }\mathcal O\text{-scalars}\big).
$$

The proof uses extensionality of submodules. If $y\in thImg(X,\mu,j,A)$, choose $x\in A$ with $jM^X_j(y)=\theta P_{\mu,j}(jMt_{\mu,j}(x))$. By D27, $jM^X_j(thetaL(x))$ has the same value, so injectivity D25 gives $y=thetaL(x)$, hence $y$ is in the map of $A$. Conversely, if $y=thetaL(x)$ for $x\in A$, then D27 shows $y\in thImg(X,\mu,j,A)$.

## D29. `Formalism.BasicNotions.Idx.FactStepBz`

Here $D$ is implicit, $X:\mathrm{DivX}(D)$ is explicit. The proposition says: assuming $\mathrm{ThetaRat}(X)$, for all $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, $w:Pl$, if $1\le j\le D.R.m$, then for all $n:\mathbb N$, maps

$$
b:\mathrm{Fin}(n)\to M_{\mu,j},\qquad
b_0:\mathrm{Fin}(n)\to M_{\mu_0,j}
$$

where $\mu_0=D.\mathrm{what}_2.mu0$, and a matrix $Z:\mathrm{Mat}_{n,n}(LL)$, suppose:

1. $b$ is a local basis of $TjL(D,\mu,j)$ at $w$;
2. $b_0$ is a local basis of $TjL(D,\mu_0,j)$ at $w$;
3. the vectors $\theta P_{\mu_0,j}(jMt_{\mu_0,j}(b_0(k)))$ are complex-linearly independent;
4. their complex span is the whole $Mj_j$;
5. the vectors $\theta P_{\mu,j}(jMt_{\mu,j}(b(k)))$ are complex-linearly independent;
6. for every $i$,
   

$$
\theta P_{\mu,j}(jMt_{\mu,j}(b(i)))
   =
   \sum_{k} D.\mathrm{what}_2.embLL(Z_{k i})\cdot
   \theta P_{\mu_0,j}(jMt_{\mu_0,j}(b_0(k))).
$$

Then

$$
\mathrm{vAdd}(D.\mathrm{plEq}(w),\det Z)
=
IjIdx(X,\mu,j,w)-IjIdx(X,\mu_0,j,w).
$$

## D30. `Formalism.BasicNotions.bridge_lidx_det`

This is a proposition with no outer parameters. It says: for all types $K,V:\mathrm{Type}$, with $K$ a field and number field, $V$ an additive commutative group with a $K$-module structure, finite-dimensional over $K$, and also a module over $\mathcal O_K$ satisfying the scalar tower $\mathcal O_K\to K\to V$, for every height-one prime $w$ of $\mathcal O_K$, every two $\mathcal O_K$-submodules $A,B\subseteq V$, and every $K$-linear equivalence $\gamma:V\simeq V$, if $A$ is a $K$-lattice, i.e. $\mathrm{Submodule.IsLattice}(K,A)$, and if

$$
\mathrm{localization}_2(w.asIdeal,\; A.\mathrm{map}(\gamma\text{ restricted to }\mathcal O_K))
=
\mathrm{localization}_2(w.asIdeal,B),
$$

then

$$
\mathrm{lidx}(w.asIdeal,A,B)
=
\mathrm{vAdd}(w,\det \gamma).
$$

## D31. `Formalism.BasicNotions.Idx.IjIdx_of_subsingleton`

Here $D:D7$ is implicit, $X:\mathrm{DivX}(D)$, $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, $w:Pl$ are explicit, and there is an implicit instance `[Subsingleton (X.MjH j).V]`. The conclusion is

$$
IjIdx(X,\mu,j,w)=0.
$$

The proof uses the subsingleton assumption to show that $L^X_j=thTj(X,\mu,j)$ as submodules: every element of either side is forced to be $0$, and both sides contain $0$. Then unfolding $IjIdx$ and `lidx` reduces the expression to a difference of two identical local lengths, hence to $0$.

## D32. `Formalism.BasicNotions.Idx.jwIdx_of_subsingleton`

Here $D:D7$, $\mu:D.\mathrm{what}_2.Tup$, $j:\mathbb N$, $w:Pl$ are explicit, and there is an implicit instance `[Subsingleton (D.what₂.MtL μ j)]`. The conclusion is

$$
jwIdx(D,\mu,j,w)=0.
$$

The proof uses the subsingleton assumption to show $TjL(D,\mu,j)=TjDual(D,\mu,j)$ as submodules, since every element is $0$ and both sides contain $0$. Then `jwIdx` becomes a local index of a submodule against itself, which is $0$.

## D33. `Formalism.BasicNotions.NForms.eG`

For explicit $D:D7$, $i:D.\mathrm{ntw}.Tw$, $j:\mathbb N$, and $b:\mathrm{Bool}$, this defines an endomorphism of the module $D.\mathrm{nexp}.Fm(i,j,b)$ over

$$
K_i=\operatorname{Frac}(D.\mathrm{ntw}.O(i)).
$$

It is obtained by lifting the monoid algebra $K_i[G0g(D.nd)]$ to module endomorphisms: group elements act through $D.\mathrm{nexp}.actG(i,j,b)$, and algebra coefficients act through the idempotent coefficient map $D.\mathrm{nexp}.eAlg(i,b)$. Explicit parameters are $D,i,j,b$.

## D34. `Formalism.BasicNotions.NForms.Fm0`

For explicit $D:D7$, $i:D.\mathrm{ntw}.Tw$, $j:\mathbb N$, $b:\mathrm{Bool}$, this is the $K_i$-submodule of $D.\mathrm{nexp}.Fm(i,j,b)$

$$
Fm0(D,i,j,b)
=
\bigcap_{u\in D.\mathrm{nexp}.U}
\ker\big(actG(i,j,b)(u)- \psi U(i,b)(u)\cdot \mathrm{id}\big),
$$

where $K_i=\operatorname{Frac}(D.\mathrm{ntw}.O(i))$ and $\psi U(i,b)(u)$ is viewed as a scalar in $K_i$. It consists of the simultaneous eigenvectors for the $U$-action with the prescribed characters.

## D35. `Formalism.BasicNotions.NForms.V0`

For explicit $D:D7$, $i:D.\mathrm{ntw}.Tw$, $j:\mathbb N$, $b:\mathrm{Bool}$, this is the $K_i$-submodule

$$
V0(D,i,j,b)
=
eG(D,i,j,b)\big(Fm0(D,i,j,b)\big),
$$

the image of $Fm0(D,i,j,b)$ under the endomorphism from D33.

## D36. `Formalism.BasicNotions.NForms.IsLatIn`

This is a proposition-valued definition with implicit type parameters $R,W:\mathrm{Type}$, a commutative ring structure on $R$, an additive commutative group structure on $W$, and an $R$-module structure on $W$. For explicit $R$-submodules $M,V\subseteq W$, the proposition says

$$
M\text{ is finitely generated},\quad
M\le V,\quad
\forall x\in V,\;\exists c:R,\; c\ne 0 \text{ and } c\cdot x\in M.
$$

Thus $M$ is a finite-type $R$-lattice inside $V$.

## D37. `Formalism.BasicNotions.NChoice.thPe`

Let $D:D7$, $c:\mathrm{NChoice}(D)$, $w:Pl$, $j:\mathbb N$ be explicit. Put

$$
i=c.twI(w),\quad b=c.sd(w),\quad k=c.k'(w),\quad Q=c.Q(w),
$$

and

$$
\psi=(c.psi'(w))\circ D.\mathrm{ntw}.art(i,Q).
$$

Then `thPe` is the linear map over $K=\operatorname{Frac}(c.Oe(w))$

$$
K\otimes_{D.\mathrm{ntw}.Ok(i,k)}
D.\mathrm{nexp}.MtV(i,j,b,k,Q,\psi)
\longrightarrow
K\otimes_{D.\mathrm{ntw}.O(i)}
D.\mathrm{nexp}.Fm(i,j,b).
$$

It is defined as the composite of:

1. the base change to $K$ of the map
   

$$
D.\mathrm{nexp}.thP(i,j,b,k,Q,\psi):
   D.\mathrm{nexp}.MtV(i,j,b,k,Q,\psi)
   \to
   D.\mathrm{ntw}.Ok(i,k)\otimes_{D.\mathrm{ntw}.O(i)}
   D.\mathrm{nexp}.Fm(i,j,b);
$$

2. the canonical `cancelBaseChange` identification
   

$$
K\otimes_{Ok(i,k)}
   \big(Ok(i,k)\otimes_{O(i)}Fm(i,j,b)\big)
   \simeq
   K\otimes_{O(i)}Fm(i,j,b).
$$

## D38. `Formalism.BasicNotions.NChoice.toFracE`

Let $D:D7$, $c:\mathrm{NChoice}(D)$, $w:Pl$, $j:\mathbb N$ be explicit, and put $i=c.twI(w)$, $b=c.sd(w)$. This is the $D.\mathrm{ntw}.O(i)$-linear map

$$
c.Oe(w)\otimes_{O(i)}D.\mathrm{nexp}.Fm(i,j,b)
\longrightarrow
\operatorname{Frac}(c.Oe(w))\otimes_{O(i)}D.\mathrm{nexp}.Fm(i,j,b)
$$

induced by applying the algebra map

$$
c.Oe(w)\to \operatorname{Frac}(c.Oe(w))
$$

on the left tensor factor, after restricting scalars along $O(i)$, and tensoring on the right with the identity on $D.\mathrm{nexp}.Fm(i,j,b)$.

## D39. `Formalism.BasicNotions.NChoice.thPe_one`

Let $D:D7$, $c:\mathrm{NChoice}(D)$, $w:Pl$, $j:\mathbb N$, and

$$
m\in D.\mathrm{nexp}.MtV(i,j,b,k,Q,\psi)
$$

be explicit, where $i=c.twI(w)$, $b=c.sd(w)$, $k=c.k'(w)$, $Q=c.Q(w)$, and $\psi=(c.psi'(w))\circ D.\mathrm{ntw}.art(i,Q)$. The theorem states

$$
thPe(D,c,w,j)\big(1\otimes m\big)
=
\big(\text{the left-factor map }Ok(i,k)\to \operatorname{Frac}(c.Oe(w))\big)
\otimes \mathrm{id}_{Fm(i,j,b)}
\;\big(D.\mathrm{nexp}.thP(i,j,b,k,Q,\psi)(m)\big).
$$

Equivalently, on the pure tensor $1\otimes m$, the composite D37 reduces to applying $thP$ and then extending scalars from $Ok(i,k)$ to $\operatorname{Frac}(c.Oe(w))$ on the left tensor factor.

The proof unfolds the definition of `thPe`, rewrites the base-changed map on a pure tensor using `LinearMap.baseChange_tmul`, and then inducts on the tensor expression for $D.\mathrm{nexp}.thP(i,j,b,k,Q,\psi)(m)$. The zero and addition cases are immediate; for a pure tensor $a\otimes f$, the proof uses the `cancelBaseChange_tmul` and `rTensor_tmul` simplifications and the algebra scalar identity.

## D40. `Formalism.BasicNotions.NMj`

This is a structure with explicit parameters $D:D7$, $X:\mathrm{DivX}(D)$, and $c:\mathrm{NChoice}(D)$. Its fields, in order, are:

1. `eMj`: for every $w:Pl$ and $j:\mathbb N$, an additive homomorphism
   

$$
eMj(w,j):V^X_j
   \to
   c.Oe(w)\otimes_{D.\mathrm{ntw}.O(c.twI(w))}
   D.\mathrm{nexp}.Fm(c.twI(w),j,c.sd(w)).
$$

2. `eMj_smul`: for every $w,j$, $a:LL$, $r:c.Oe(w)$, and $x:V^X_j$, if
   

$$
c.embW(w,a)=\operatorname{algebraMap}_{c.Oe(w)\to \operatorname{Frac}(c.Oe(w))}(r),
$$

   then
   

$$
eMj(w,j)(a\cdot x)=r\cdot eMj(w,j)(x).
$$

3. `eMj_li`: for every $w,j$, if $D.\mathrm{what}_2.muAt(w)\ne D.\mathrm{what}_2.mu0$ and $1\le j\le D.R.m$, then the family
   

$$
a\mapsto eMj(w,j)\big((X.MjH(j)).b(a)\big)
$$

   is linearly independent over $c.Oe(w)$.

4. `eMj_lat`: for every $w,j$ under the same hypotheses, if
   

$$
M=\operatorname{span}_{c.Oe(w)}
   \big(eMj(w,j)\text{ applied to }L^X_j\big)
$$

   and $V$ is the base change to $c.Oe(w)$ of $V0(D,c.twI(w),j,c.sd(w))$, restricted to $D.\mathrm{ntw}.O(c.twI(w))$, then
   

$$
\mathrm{IsLatIn}(M,V).
$$

   Thus $M$ is a finite-type $c.Oe(w)$-lattice inside that base-changed $V0$.

5. `eMj_th`: for every $w,j$ under the same hypotheses, for every
   

$$
x\in TjV(D,D.\mathrm{what}_2.muTw(w),j)
$$

   and every $y:V^X_j$, if
   

$$
jM^X_j(y)
   =
   \theta P_{D.\mathrm{what}_2.muTw(w),j}
   \big(jMt_{D.\mathrm{what}_2.muTw(w),j}(x)\big),
$$

   then
   

$$
toFracE(D,c,w,j)(eMj(w,j)(y))
   =
   thPe(D,c,w,j)(c.eMt(w,j)(x)).
$$

## D41. `Formalism.BasicNotions.NMj.SupTie`

Here $D,X,c$ are implicit and $T:\mathrm{NMj}(D,X,c)$ is explicit. The proposition says: for all $w:Pl$, $j:\mathbb N$, if

$$
D.\mathrm{what}_2.muAt(w)\ne D.\mathrm{what}_2.mu0,\qquad 1\le j\le D.R.m,
$$

then

$$
\operatorname{span}_{c.Oe(w)}
\big(T.eMj(w,j)\text{ applied to }L^X_j\big)
=
\left(
D.\mathrm{nexp}.Bsup(c.twI(w),j,c.sd(w))
\cap
V0(D,c.twI(w),j,c.sd(w))
\right)
$$

where the right-hand side is first viewed over $D.\mathrm{ntw}.O(c.twI(w))$ by restricting $V0$, and then base-changed to $c.Oe(w)$.

## D42. `Formalism.BasicNotions.NCutCompat`

Here $D:D7$ and $c:\mathrm{NChoice}(D)$ are explicit. The proposition says: for all $w:Pl$ and $j:\mathbb N$, if

$$
D.\mathrm{what}_2.muAt(w)\ne D.\mathrm{what}_2.mu0,\qquad 1\le j\le D.R.m,
$$

then for all

$$
x,x':M_{D.\mathrm{what}_2.muTw(w),j},
$$

if

$$
jMt_{D.\mathrm{what}_2.muTw(w),j}(x')
=
eMt_{D.\mathrm{what}_2.muTw(w),j}
\left(
(Zj_{D.\mathrm{what}_2.muTw(w),j}).starProjection
\big(jMt_{D.\mathrm{what}_2.muTw(w),j}(x)\big)
\right),
$$

then

$$
thPe(D,c,w,j)(c.eMt(w,j)(x'))
=
\left(
\operatorname{baseChange}_{\operatorname{Frac}(c.Oe(w))}
\big(eG(D,c.twI(w),j,c.sd(w))\text{ restricted to }D.\mathrm{ntw}.O(c.twI(w))\big)
\right)
\big(thPe(D,c,w,j)(c.eMt(w,j)(x))\big).
$$

Thus the `thPe`-image of the projected/cut element $x'$ is obtained from the `thPe`-image of $x$ by the base-changed endomorphism $eG$ from D33.
