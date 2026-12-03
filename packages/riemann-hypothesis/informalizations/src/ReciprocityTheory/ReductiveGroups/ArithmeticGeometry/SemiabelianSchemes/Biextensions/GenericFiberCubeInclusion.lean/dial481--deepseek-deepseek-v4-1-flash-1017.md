---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/SemiabelianSchemes/Biextensions/GenericFiberCubeInclusion.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Semi.LB.genPull"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "017a9c8e9d71a447216618048ab83aa0c88d9d7b13d0efdaa14a741f48692c7e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 3, "verified": 1, "wrong": 6}
---

# Setting

The module is in the namespace `ReciprocityTheory.ChartRestriction.G.Semi` and is a noncomputable section. There is one universe parameter `u`. Unless stated otherwise, all schemes are `Scheme.{u}`. The local instance `Over.cartesianMonoidalCategory` is active, so for an object $G$ over a base scheme $S$, the tensor products $G \otimes G$, $G \otimes G \otimes G$, and $G \otimes G \otimes G \otimes G$ are the cartesian monoidal products in `Over S`. The abbreviations `G2 G`, `G3 G`, `G4 G`, the coordinate maps `x2 G`, `x3 G`, `x4 G`, the group addition `padd G`, the zero `pzero G`, the finite sum `psum G`, and the unit section `eSec G` are used as in the reference material. In particular, `padd G a b` is the composite of the pairing `lift a b` with the group multiplication, and `eSec G` is the underlying scheme morphism of the group unit.

The source has two variable blocks. In the Biext block, $S$ is an implicit scheme, $G$ is an explicit object of `Over S`, with assumptions `[GrpObj G]` and `[IsCommMonObj G]` present in the source context. In the DVR block, $V$ and $K$ are types in `Type u` with the assumptions `[CommRing V]`, `[IsDomain V]`, `[IsDiscreteValuationRing V]`, `[Field K]`, `[Algebra V K]`, `[IsFractionRing V K]`; and $G$ is an object of `Over (Spec V)` with assumptions `[GrpObj G]`, `[IsCommMonObj G]`, `[Smooth G.hom]`, `[IsSeparated G.hom]`, `[QuasiCompact G.hom]`, `[GeometricallyConnected G.hom]`. Lean omits section variables that do not occur in a declaration’s elaborated type or value. The parameter lists below are the actual elaborated parameters of each declaration.

---

## D1. `ReciprocityTheory.ChartRestriction.G.Semi.LB.genPull`

This defines a generated section after pulling back an `LB`-datum along a morphism of schemes.

Parameters:

- implicit $X,Y:\mathrm{Scheme}_{u}$;
- explicit $M:\mathrm{LB}(X)$;
- explicit $c:\mathrm{LB.Gen}(M)$;
- explicit $f:Y\to X$.

The result is an element of $\mathrm{LB.Gen}(M.\mathrm{pull}(f))$. Here $M.\mathrm{pull}(f)$ is the pullback `LB`-datum on $Y$, defined via `LB.LinComb` with index type `PUnit`, constant map $f$, and constant coefficient $1$. Its index type is therefore `PUnit → M.ι`.

For an index $j:\mathrm{PUnit}\to M.\iota$, let $a=j(\mathrm{unit})$. The section field at $j$ is the unit on the open set

$$
\mathrm{wchart}(M, f, j)
$$

obtained by restricting, along the inclusion

$$
\mathrm{wchart}(M,f,j)\le f^{-1}(M.U(a)),
$$

the pullback along $f$ of the section $c.s(a)$. The pullback map is `pullU f (M.U a)`, and the restriction map is `res` along the cited inclusion. This is exactly the section field of the resulting `LB.Gen`; there are no further conditions.

---

## D2. `ReciprocityTheory.ChartRestriction.G.Semi.law1φ`

Parameters:

- implicit $S:\mathrm{Scheme}_{u}$;
- explicit $G:\mathrm{Over}(S)$;
- implicit `[GrpObj G]`;
- implicit $T:\mathrm{Over}(S)$;
- explicit $x,x',y:T\to G$.

It defines a function

$$
\mathrm{ULift}_{u}(\mathrm{Fin}\,3)\to \bigl(T^{\mathrm{left}}\to (G2\,G)^{\mathrm{left}}\bigr).
$$

Writing $k$ for an element of $\mathrm{ULift}_{u}(\mathrm{Fin}\,3)$ and $i=k.\mathrm{down}\in\mathrm{Fin}\,3$, its value is the underlying scheme morphism of the following morphism $T\to G2\,G$ in `Over S`:

- if $i=0$, the pairing `lift (padd G x x') y`;
- if $i=1$, the pairing `lift x y`;
- if $i=2$, the pairing `lift x' y`.

Thus `law1φ` is the three-term family expressing the first linearity law, using group addition in the first argument.

---

## D3. `ReciprocityTheory.ChartRestriction.G.Semi.law2φ`

Parameters:

- implicit $S:\mathrm{Scheme}_{u}$;
- explicit $G:\mathrm{Over}(S)$;
- implicit `[GrpObj G]`;
- implicit $T:\mathrm{Over}(S)$;
- explicit $x,y,y':T\to G$.

It defines a function

$$
\mathrm{ULift}_{u}(\mathrm{Fin}\,3)\to \bigl(T^{\mathrm{left}}\to (G2\,G)^{\mathrm{left}}\bigr).
$$

For $k$ with $i=k.\mathrm{down}$, its value is the underlying scheme morphism of the following morphism $T\to G2\,G$ in `Over S`:

- if $i=0$, the pairing `lift x (padd G y y')`;
- if $i=1$, the pairing `lift x y`;
- if $i=2$, the pairing `lift x y'`.

Thus `law2φ` is the three-term family expressing the second linearity law, using group addition in the second argument.

---

## D4. `ReciprocityTheory.ChartRestriction.G.Semi.lawε`

This defines a function

$$
\mathrm{law}\varepsilon:\mathrm{ULift}_{u}(\mathrm{Fin}\,3)\to \mathbb{Z}.
$$

For $k$ with $i=k.\mathrm{down}$, its value is:

- $1$ if $i=0$;
- $-1$ if $i=1$;
- $-1$ if $i=2$.

Equivalently it is the vector $[1,-1,-1]$ indexed by `Fin 3` and lifted through `ULift`.

---

## D5. `ReciprocityTheory.ChartRestriction.G.Semi.IsBiext`

Parameters:

- implicit $S:\mathrm{Scheme}_{u}$;
- explicit $G:\mathrm{Over}(S)$;
- implicit `[GrpObj G]`;
- explicit $P:\mathrm{LB}((G2\,G)^{\mathrm{left}})$.

`IsBiext P` is a structure. Its fields, in order, are the following.

1. `isLB : P.IsLB`.  
   The `LB`-datum $P$ satisfies the cover, self-inverse, and cocycle conditions of `LB.IsLB`.

2. `law1 : LB.Gen (LB.LinComb P L_1 lawε)`, where
   

$$
L_1=\mathrm{law1φ}\bigl(G,\ x3_G(0),\ x3_G(1),\ x3_G(2)\bigr).
$$

   Here $x3_G(i)$ denotes the $i$-th coordinate projection $G3_G\to G$. This is a generated section for the pulled-back `LB` along the three-term family $L_1$ with coefficients `lawε`.

3. `law2 : LB.Gen (LB.LinComb P L_2 lawε)`, where
   

$$
L_2=\mathrm{law2φ}\bigl(G,\ x3_G(0),\ x3_G(1),\ x3_G(2)\bigr).
$$

   This is the analogous generated section for the second three-term family.

4. `isGen1 : law1.IsGen`.  
   The section `law1` satisfies the generator condition `LB.Gen.IsGen` for the corresponding `LinComb`.

5. `isGen2 : law2.IsGen`.  
   The section `law2` satisfies the generator condition.

For the remaining fields, write $x_i=x3_G(i)$ for $i=0,1,2$, and $y_i=x4_G(i)$ for $i=0,1,2,3$, where $x4_G(i)$ is the $i$-th coordinate projection $G4_G\to G$. Let $L_1$ and $L_2$ be as above and $\varepsilon=\mathrm{law}\varepsilon$. For a morphism $h:Z\to G3_G$ in `Over S`, write $P_1(h)$ for the generated section

$$
\mathrm{LB.pullGen}(P,L_1,\varepsilon,\mathrm{law1},h^{\mathrm{left}}),
$$

which is a `LB.Gen` of $P.\mathrm{LinComb}(h^{\mathrm{left}}\circ L_1,\varepsilon)$ on $Z^{\mathrm{left}}$, and similarly $P_2(h)$ for the pullback of `law2`. For two generated sections $t,t'$ with associated map and coefficient data, write $M(t,t')$ for the result of `LB.mulGen` on $t$ and $t'$, so its index set is the disjoint union and its coefficient function is the corresponding `Sum.elim`. Write $\mathrm{Corr}_P(t,t')$ for `LB.Gen.Corr P` with the map and coefficient data determined by the types of $t$ and $t'$.

6. `assoc1 : Corr_P(M(P_1(h_1),P_1(h_2)), M(P_1(h_3),P_1(h_4)))`, where
   

$$
\begin{aligned}
   h_1&=\text{left of }\mathrm{lift}(\mathrm{padd}\,G\,y_0\,y_1)(\mathrm{lift}\,y_2\,y_3),\\
   h_2&=\text{left of }\mathrm{lift}\,y_0(\mathrm{lift}\,y_1\,y_3),\\
   h_3&=\text{left of }\mathrm{lift}\,y_0(\mathrm{lift}(\mathrm{padd}\,G\,y_1\,y_2)\,y_3),\\
   h_4&=\text{left of }\mathrm{lift}\,y_1(\mathrm{lift}\,y_2\,y_3).
   \end{aligned}
$$

   This is the first associativity coherence for `law1`.

7. `comm1 : Corr_P(law1, P_1(k_1))`, where
   

$$
k_1=\text{left of }\mathrm{lift}\,x_1(\mathrm{lift}\,x_0\,x_2),
$$

   i.e. the permutation swapping the first two coordinates of $G3_G$.

8. `assoc2 : Corr_P(M(P_2(h'_1),P_2(h'_2)), M(P_2(h'_3),P_2(h'_4)))`, where
   

$$
\begin{aligned}
   h'_1&=\text{left of }\mathrm{lift}\,y_0(\mathrm{lift}(\mathrm{padd}\,G\,y_1\,y_2)\,y_3),\\
   h'_2&=\text{left of }\mathrm{lift}\,y_0(\mathrm{lift}\,y_1\,y_2),\\
   h'_3&=\text{left of }\mathrm{lift}\,y_0(\mathrm{lift}\,y_1(\mathrm{padd}\,G\,y_2\,y_3)),\\
   h'_4&=\text{left of }\mathrm{lift}\,y_0(\mathrm{lift}\,y_2\,y_3).
   \end{aligned}
$$

   This is the second associativity coherence for `law2`.

9. `comm2 : Corr_P(law2, P_2(k_2))`, where
   

$$
k_2=\text{left of }\mathrm{lift}\,x_0(\mathrm{lift}\,x_2\,x_1),
$$

   i.e. the permutation swapping the last two coordinates of $G3_G$.

10. `compat : Corr_P(M(M(P_1(a_1),P_2(a_2)),P_2(a_3)), M(M(P_2(b_1),P_1(b_2)),P_1(b_3)))`, where
    

$$
\begin{aligned}
    a_1&=\text{left of }\mathrm{lift}\,y_0(\mathrm{lift}\,y_1(\mathrm{padd}\,G\,y_2\,y_3)),\\
    a_2&=\text{left of }\mathrm{lift}\,y_0(\mathrm{lift}\,y_2\,y_3),\\
    a_3&=\text{left of }\mathrm{lift}\,y_1(\mathrm{lift}\,y_2\,y_3),\\
    b_1&=\text{left of }\mathrm{lift}(\mathrm{padd}\,G\,y_0\,y_1)(\mathrm{lift}\,y_2\,y_3),\\
    b_2&=\text{left of }\mathrm{lift}\,y_0(\mathrm{lift}\,y_1\,y_2),\\
    b_3&=\text{left of }\mathrm{lift}\,y_0(\mathrm{lift}\,y_1\,y_3).
    \end{aligned}
$$

    This is the compatibility condition between the two linearity laws on the fourfold product.

---

## D6. `ReciprocityTheory.ChartRestriction.G.Semi.etaK`

The elaborated parameters are:

- explicit $V:\mathrm{Type}\,u$;
- implicit `[CommRing V]`;
- explicit $K:\mathrm{Type}\,u$;
- implicit `[Field K]`;
- implicit `[Algebra V K]`.

It defines a morphism of schemes

$$
\eta_K:\mathrm{Spec}(K)\to \mathrm{Spec}(V).
$$

It is the morphism induced by the ring homomorphism $\mathrm{algebraMap}(V,K)$. Concretely, it is

$$
\mathrm{Spec.map}(\mathrm{CommRingCat.ofHom}(\mathrm{algebraMap}(V,K))).
$$

It is an abbreviation.

---

## D7. `ReciprocityTheory.ChartRestriction.G.Semi.genA`

The elaborated parameters are:

- explicit $V:\mathrm{Type}\,u$;
- implicit `[CommRing V]`;
- explicit $K:\mathrm{Type}\,u$;
- implicit `[Field K]`;
- implicit `[Algebra V K]`;
- explicit $G:\mathrm{Over}(\mathrm{Spec}(V))$.

It defines a scheme

$$
\mathrm{genA}(V,K,G):\mathrm{Scheme}_{u}
$$

as the pullback (fiber product) of the structure morphism $G.\mathrm{hom}:G^{\mathrm{left}}\to\mathrm{Spec}(V)$ along $\eta_K:\mathrm{Spec}(K)\to\mathrm{Spec}(V)$:

$$
\mathrm{genA}(V,K,G)=\mathrm{pullback}(G.\mathrm{hom},\eta_K).
$$

This is the generic fiber of $G$ over $K$. It is an abbreviation.

---

## D8. `ReciprocityTheory.ChartRestriction.G.Semi.jA`

The elaborated parameters are the same as for `genA`:

- explicit $V:\mathrm{Type}\,u$;
- implicit `[CommRing V]`;
- explicit $K:\mathrm{Type}\,u$;
- implicit `[Field K]`;
- implicit `[Algebra V K]`;
- explicit $G:\mathrm{Over}(\mathrm{Spec}(V))$.

It defines a morphism of schemes

$$
j_A:\mathrm{genA}(V,K,G)\to G^{\mathrm{left}}.
$$

It is the first projection of the pullback defining `genA`, namely

$$
\mathrm{pullback.fst}(G.\mathrm{hom},\eta_K).
$$

It is an abbreviation.

---

## D9. `ReciprocityTheory.ChartRestriction.G.Semi.eK`

The elaborated parameters are:

- explicit $V:\mathrm{Type}\,u$;
- implicit `[CommRing V]`;
- explicit $K:\mathrm{Type}\,u$;
- implicit `[Field K]`;
- implicit `[Algebra V K]`;
- explicit $G:\mathrm{Over}(\mathrm{Spec}(V))$;
- implicit `[GrpObj G]`.

It defines a morphism of schemes

$$
e_K:\mathrm{Spec}(K)\to G^{\mathrm{left}}.
$$

It is the composite

$$
\eta_K \gg eSec(G),
$$

where $\eta_K:\mathrm{Spec}(K)\to\mathrm{Spec}(V)$ is the morphism from D6 and $eSec(G):\mathrm{Spec}(V)\to G^{\mathrm{left}}$ is the identity section of the group object $G$. Thus $e_K$ is the $K$-point of $G$ obtained by pulling back the identity section along $\eta_K$. It is a definition, not an abbreviation.

---

## D10. `ReciprocityTheory.ChartRestriction.G.Semi.genericFiberCubeInclusion`

The elaborated parameters are:

- explicit $V:\mathrm{Type}\,u$;
- implicit `[CommRing V]`;
- explicit $K:\mathrm{Type}\,u$;
- implicit `[Field K]`;
- implicit `[Algebra V K]`;
- explicit $G:\mathrm{Over}(\mathrm{Spec}(V))$.

It defines a morphism of schemes

$$
\mathrm{genericFiberCubeInclusion}:
\mathrm{pullback}((G3\,G).\mathrm{hom},\eta_K)\to (G3\,G)^{\mathrm{left}}.
$$

It is the first projection of the pullback of the structure morphism $(G3\,G).\mathrm{hom}:(G3\,G)^{\mathrm{left}}\to\mathrm{Spec}(V)$ along $\eta_K$, namely

$$
\mathrm{pullback.fst}((G3\,G).\mathrm{hom},\eta_K).
$$

Here $G3\,G=G\otimes G\otimes G$ in `Over (Spec V)`. It is an abbreviation.
