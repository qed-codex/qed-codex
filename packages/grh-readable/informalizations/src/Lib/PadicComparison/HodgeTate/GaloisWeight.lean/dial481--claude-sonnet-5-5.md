---
module: "src/Lib/PadicComparison/HodgeTate/GaloisWeight.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7445c9b3f94999fbad6c167f93b631f1088925b4772e06a464e9a42df31738aa", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 4, "verified": 2, "wrong": 2}
---

# Setting

The whole module lies in `noncomputable section`, inside the namespace `New.Variety`. It has two sections.

**Section GaloisTwist.**
- The namespaces `CategoryTheory`, `Period`, `PadicTest`, `MulSemiringAction`, `AddCommGrpCat` and `TotalH` are open.
- The variables are `p : ℕ` and `k : Type` (in `Type`, not a larger universe), with `[Field k]`.
- The lemmas about tests carry an explicit instance hypothesis `[ThePrime p]`. The remaining declarations carry `[EmbeddedInQpBar p k]`, or `[ThePrime p]` for `twistGenericCoeff`. Here `ThePrime p` means $p$ is prime, and `EmbeddedInQpBar p k` embeds $k$ into $\overline{\mathbb Q}_p$ (`PadicAlgCl p`) by making `PadicAlgCl p` a $k$-algebra (and in particular implies `ThePrime p`).
- Just before the last lemma of this section the module makes the definition `contraction` irreducible, for the rest of the file (`seal contraction in`). This only affects proof elaboration.

**Section GaloisWeight.**
- The namespaces `CategoryTheory`, `Functor`, `TotalH` and `HodgeTatePair` are open.
- The variables are `p : ℕ`, `k E : Type` (both in `Type`), `[Field k]`, `[EmbeddedInQpBar p k]`, an implicit `g : Gp p` (an element of the absolute Galois group of $\mathbb Q_p$), `[Field E]` and `[Algebra E k]`.

**Notation used throughout.**
- $\mathrm{twist}\ g$ is the endofunctor of $p$-adic tests that keeps the ring $S$ and replaces the structure map $\mathcal O_C\to S$ by its composite with the action of $g$ on $\mathcal O_C$.
- A test $c$ and its twist $\mathrm{twist}\ g\ c$ have the same underlying product ring. Hence `GenericRing` ($=S[1/p]$), `Thickening` ($=W(S^\flat)[1/p]/(\ker\theta)^2$), `thickeningProj`, `thetaGeneric`, and the tilt are the same types for $c$ and $\mathrm{twist}\ g\ c$. Only the maps coming from the structure map $\mathcal O_C\to S$ differ, namely `genericStructureMap` and `uniqueLift`.
- $\chi=$ `cyclotomicGp`, the $p$-adic cyclotomic character $G_p\to\mathbb Z_p^\times$.

---

## D1. `New.Variety.PadicTest.genericStructureMap_twist`

**Statement.** Assume `ThePrime p`. For $g\in G_p$, a test $c$ and $z\in\mathbb C_p$:
$$(\mathrm{twist}\ g\ c).\mathrm{genericStructureMap}(z)=c.\mathrm{genericStructureMap}(g\cdot z).$$

**Proof.**
1. Show the equality of ring maps $(\mathrm{twist}\ g\ c).\mathrm{genericStructureMap}=c.\mathrm{genericStructureMap}\circ(g\text{ acting on }\mathbb C_p)$.
2. Since $\mathbb C_p$ is the localisation of $\mathcal O_C$ away from $p$, it suffices to check this on elements $x\in\mathcal O_C$ (ring-hom extensionality for localisations, with the submonoid of powers of $p$).
3. On $x\in\mathcal O_C$, apply `genericStructureMap_coe` to both sides. The left side becomes the image in $S[1/p]$ of the twisted structure map applied to $x$, that is of $c.\mathrm{structureMap}(g\cdot x)$. The right side becomes the same by `genericStructureMap_coe` for $c$.
4. Evaluate the ring-map equality at $z$.

---

## D2. `New.Variety.PadicTest.uniqueLift_comp_eq_uniqueLift_twist`

**Statement.** Assume `ThePrime p`. For $g\in G_p$ and a test $c$, the following equality holds of $\mathbb Z_p$-algebra maps $\overline{\mathbb Q}_p\to c.\mathrm{Thickening}$:
$$c.\mathrm{uniqueLift}\circ(g,\text{ regarded as a }\mathbb Z_p\text{-algebra endomorphism of }\overline{\mathbb Q}_p)=(\mathrm{twist}\ g\ c).\mathrm{uniqueLift}.$$

**Proof.** Apply `eq_uniqueLift` for the test $\mathrm{twist}\ g\ c$ to the left-hand side. It remains to show that for $z\in\overline{\mathbb Q}_p$ the left side composed with `thickeningProj` equals $(\mathrm{twist}\ g\ c).\mathrm{genericStructureMap}(z)$.
1. Rewrite the right side using D1 and `smul_coe_Cp`, which gives $c.\mathrm{genericStructureMap}(\widehat{g z})$.
2. Conclude by `thickeningProj_uniqueLift` applied to $g z$.

---

## D3. `New.Variety.thickeningOver.mulMu_twist`

**Statement.** Assume `EmbeddedInQpBar p k`. For $g\in G_p$, a test $c$ and $t\in c.\mathrm{GenericRing}$ (so $t\in S[1/p]$), the additive map `mulMu` satisfies
$$\mathrm{mulMu}_c(t)=\mathrm{mulMu}_{\mathrm{twist}\ g\ c}\bigl(c.\mathrm{genericStructureMap}(\widehat{\chi(g^{-1})})\cdot t\bigr).$$
Here $\widehat{\chi(g^{-1})}$ is the image in $\overline{\mathbb Q}_p$, then in $\mathbb C_p$, of the $\mathbb Z_p$-element underlying the unit $\chi(g^{-1})$.

**Proof.** Put $c'=\mathrm{twist}\ g\ c$.
1. Since `thickeningProj` is surjective, write $t=\mathrm{thickeningProj}(x)$ for some $x\in c.\mathrm{Thickening}$.
2. By `Lift.mu_sq_dvd_smul_mu_sub` for $g^{-1}$, choose $a\in A_{\inf}$ with $g^{-1}\cdot\mu-\chi(g^{-1})\cdot\mu=\mu^2a$.
3. This gives $\mu=g\cdot(\chi(g^{-1})\cdot\mu+\mu^2a)$.
4. Show that for $a\in A_{\inf}$, the image of $g\cdot a$ in $c.\mathrm{Thickening}$ equals the image of $a$ in $c'.\mathrm{Thickening}$. This holds because $g$ acts on Witt vectors through `tiltMap` of its action on $\mathcal O_C$, and `tiltMap_comp` applies.
5. The image of $\mu$ in $c'.\mathrm{Thickening}$ squares to zero. Indeed $\mu\in\ker\theta$ by `thetaGeneric_mu`, and $(\ker\mathrm{thickeningProj})^2=0$.
6. Rewrite the left side with `mulMu_thickeningProj`. It becomes the image of $\mu$ times $x$, and by steps 3 and 4 this is the image in $c'.\mathrm{Thickening}$ of $\chi(g^{-1})\cdot\mu+\mu^2a$, times $x$.
7. On the right side, write $c.\mathrm{genericStructureMap}(\widehat{\chi(g^{-1})})$ as `thickeningProj` of the $\mathbb Z_p$-algebra lift of that element (`thickeningProj_uniqueLift`).
8. Apply `mulMu_proj_mul` and `mulMu_thickeningProj`. The right side becomes (lift of $\chi(g^{-1})$) $\cdot\,\mu\cdot x$.
9. Simplify with the definition of the scalar action and the scalar-tower property. The $\mu^2a$ term vanishes by step 5. Associativity finishes the proof.

---

## D4. `New.Variety.twistGenericCoeff`

**Definition.** Assume `ThePrime p`, with $g\in G_p$ explicit. It is a natural transformation of functors $\mathrm{PadicTest}\to\mathrm{AddCommGrpCat}$:
$$\mathrm{twist}\ g\ ⋙\ \mathrm{genericCoeff}\ \longrightarrow\ \mathrm{genericCoeff}.$$
Its component at a test $c$ is the identity additive homomorphism of $\mathrm{ULift}(c.\mathrm{GenericRing})$. This makes sense because $c$ and $\mathrm{twist}\ g\ c$ have the same generic ring.

---

## D5. `New.Variety.HodgeTatePair.galTwist`

**Definition.** Assume `EmbeddedInQpBar p k`, with $g\in G_p$ explicit. It is an endofunctor of the category `HodgeTatePair`.
- On objects: $X\mapsto(\mathrm{twist}\ g\ X.\mathrm{test},\ X.\mathrm{rank})$.
- On a morphism $f=\langle f_1,f_2\rangle$: $f\mapsto\langle(\mathrm{twist}\ g).\mathrm{map}\ f_1,\ f_2\rangle$. The module map $f_2$ is reused unchanged, since the generic rings agree.

---

## D6. `New.Variety.HodgeTatePair.twistForms`

**Definition.** Assume `EmbeddedInQpBar p k`, with $g\in G_p$ explicit. It is a natural transformation
$$\mathrm{formCoeff}\longrightarrow \mathrm{galTwist}\ g\ ⋙\ \mathrm{formCoeff}.$$
Its component at a pair $X$ is the identity additive homomorphism of $\mathrm{ULift}\bigl(\bigwedge_{T}(T^{\mathrm{Fin}\,X.\mathrm{rank}})\bigr)$, where $T=X.\mathrm{test}.\mathrm{GenericRing}$. Here $\mathrm{Fin}\,X.\mathrm{rank}$ is the index type of `toHodgeTest.obj X`, and the exterior algebra is taken over $T$.

---

## D7. `New.Variety.HodgeTatePair.contractionPow_galTwist`

**Statement.** Assume `EmbeddedInQpBar p k`. For $g\in G_p$ and $h\in\mathbb N$, in `TotalH formCoeff scalarCoeff`:
$$\mathrm{pullbackAlong}(\mathrm{twistForms}\ g)\Bigl(\mathrm{comp}\bigl(\mathrm{TotalH.map}(\mathrm{restrictAlong}(\mathrm{galTwist}\ g))(\mathrm{contractionPow}\ h),\ \mathrm{homClass}(\mathrm{toTest.whiskerLeft}(\mathrm{twistGenericCoeff}\ g))\bigr)\Bigr)=\mathrm{contractionPow}\ h.$$

**Proof.** Induction on $h$.
- **Case $h=0$.**
  1. Unfold `contractionPow 0`, which is `homClass` of the projection of the exterior algebra onto its scalar part.
  2. Use `map_homClass` and `pullbackAlong_pullbackAlong`.
  3. Collapse the `homClass` terms with `homClass_comp`.
  4. The resulting natural transformations agree definitionally. All maps involved are identities or the scalar projection.
- **Case $h+1$.**
  1. Unfold `contractionPow (h+1)`, which is `comp` of the class of `contractionCocycle` with `contractionPow h`.
  2. Distribute `TotalH.map` using `map_comp_assoc`.
  3. Identify the image of the cocycle class under `restrictAlong (galTwist g)` with the class of the restricted cocycle (component $f\mapsto D(\mathrm{galTwist}\ g\ f)$), by `Cocycle.map_cohomClass_restrict`.
  4. Use `comp_assoc_of_sq` together with `Cocycle.cohomClass_naturality` applied to `twistForms`. The commutation of components holds by `rfl`.
  5. Apply the induction hypothesis.

---

## D8. `New.Variety.hodgeTateMap_galois_twist`

**Context.** Variables $p,k,E,g$ are as in the Setting of GaloisWeight.

**Hypotheses, in order.**
1. `hg`: for every $z\in E$, $g$ fixes the image of $z$ under $E\to k\to\overline{\mathbb Q}_p$.
2. $N$: a functor from $E$-algebras to abelian groups (`AbFunctor (CommAlg E)`). The natural numbers $q,h,n$ and the elements $x,t,\xi$ below are implicit.
3. $x\in\mathrm{HodgeH}\,N\,q$, $t\in k$, and $\xi\in H(\mathrm{genericOver}⋙\mathrm{restrictAlg}\,E\,k⋙N,\ \mathrm{genericCoeff},\ n)$.
4. `hξ`: $\mathrm{hodgeTateMap}_h(\mathrm{baseChange}\ x)=\mathrm{restrictToPairs}(\xi)$. Here $\mathrm{baseChange}\ x\in\mathrm{HodgeH}(\mathrm{restrictAlg}\,E\,k⋙N)\,q$.
5. `ht`: the image of $t$ in $\overline{\mathbb Q}_p$ equals the image in $\overline{\mathbb Q}_p$ of the $\mathbb Z_p$-element underlying $\chi(g^{-1})$.

**Auxiliary object $\tau$.** The conclusion begins with a `let`. Define $\tau:\mathrm{genericOver}⋙\mathrm{restrictAlg}\,E\,k\to \mathrm{twist}\ g⋙\mathrm{genericOver}⋙\mathrm{restrictAlg}\,E\,k$ as the natural transformation with component at $c$ the identity of $c.\mathrm{GenericRing}$, viewed as an $E$-algebra map. That it respects the $E$-structure follows from D1, `smul_coe_Cp`, and `hg`.

**Conclusion.** With $\mathcal C$ the comparison with functor $\mathrm{twist}\ g$ and coefficient map `twistGenericCoeff g`:
$$\mathrm{restrictToPairs}\bigl(\mathcal C.\mathrm{pull}(\mathrm{whiskerRight}\ \tau\ N)\ n\ \xi\bigr)=\mathrm{restrictToPairs}(t^h\cdot\xi).$$
The scalar action on the right is that of $k$ on $H(\dots,\mathrm{genericCoeff},n)$.

**Proof.**
1. *The functor $A$ and natural transformations $S,T$.*
   - Let $\varphi$ be the functor $\mathrm{HodgeTest}\,k\to\mathrm{HodgeTest}\,E$ of `HodgeTest.baseComparison`, which is restriction of scalars on base algebras with the same index.
   - Define $\sigma:\mathrm{toHodgeTest}⋙\varphi\to\mathrm{galTwist}\,g⋙\mathrm{toHodgeTest}⋙\varphi$ as the composite of the whiskered `scaleModule t φ` with the transformation $X\mapsto\langle\tau_{X.\mathrm{test}},\mathrm{id}\rangle$.
   - Put $B=(\mathrm{toHodgeTest}⋙\varphi)⋙\mathrm{sqZeroExt}$, $S=\mathrm{whiskerRight}\ \sigma\ \mathrm{sqZeroExt}$, and $A=\mathrm{pairAlg}⋙\mathrm{restrictAlg}\,E\,k$.
   - Define $T_0(X):A(X)\to(\mathrm{galTwist}\,g⋙A)(X)$ as the $E$-algebra map induced on the fibre-product subalgebra by (identity on the thickening component) $\times$ ($S_X$ on the square-zero component).
   - The $E$-linearity on the first component uses `hg` and D2. On the second component it uses that $S_X$ is an algebra map.
2. *Naturality of $T_0$.* For $f:X\to Y$ one shows $A.\mathrm{map}\,f\gg T_0(Y)=T_0(X)\gg(\mathrm{galTwist}\,g⋙A).\mathrm{map}\,f$.
   - The second components agree by naturality of $S$.
   - On the first components, first show $Y.\mathrm{test}.\mathrm{genericStructureMap}(\widehat{\chi(g^{-1})})\cdot(f.\mathrm{snd}\,m)_1=(f.\mathrm{snd}(t\cdot m))_1$. This uses `ht`, the semilinearity of $f.\mathrm{snd}$, and the algebra-map property.
   - Then apply D3 for $Y.\mathrm{test}$ to this identity.
   - This yields a natural transformation $T:A\to\mathrm{galTwist}\,g⋙A$ whose second components are given by $S$.
3. *Elements of `TotalH`.* Define:
   - $y\in H(A⋙N,\ \mathrm{toHodgeTest}⋙\mathrm{hodgeCoeff},\ q)$ as the pull-back of $\mathrm{baseChange}\ x$ along `toSqZero`.
   - $\alpha:=\mathrm{homClass}(\mathrm{whiskerRight}\ T\ N)$.
   - $\beta:=\mathrm{homClass}(\mathrm{toTest.whiskerLeft}(\mathrm{twistGenericCoeff}\ g))$.
   - $u:=\mathrm{comp}(\mathrm{TotalH.map}(\mathrm{restrictAlong}(\mathrm{galTwist}\ g))(\mathrm{contractionPow}\ h),\ \beta)$.
   - $s:=\mathrm{toHodgeTest.whiskerLeft}(\mathrm{scaleModule}\ t\ \mathrm{hodgeCoeff})$, an endomorphism of `formCoeff`.
4. *Two facts.*
   - By D7, $\mathrm{pullbackAlong}(\mathrm{twistForms}\ g)\,u=\mathrm{contractionPow}\ h$.
   - `h_pull`: $\mathrm{comp}(\alpha,\ \mathrm{map}(\mathrm{restrictAlong}(\mathrm{galTwist}\ g))\,y)=\mathrm{comp}(y,\ \mathrm{homClass}(s\gg\mathrm{twistForms}\ g))$. This follows from `TotalH.pull_twist` with `Comparison.pull_trans`, the transformation $\sigma$, and the naturality square obtained from $T$ and `hT`.
5. *Calculation in `TotalH`.* Starting from the left side:
   1. It equals $\mathrm{comp}(\alpha,\ \mathrm{comp}(\mathrm{map}(\mathrm{restrictAlong}(\mathrm{galTwist}\ g))(\mathrm{restrictToPairs}\ \xi),\ \beta))$. This follows by unfolding `restrictToPairs` and `Comparison.pull` and using `map_of`, `of_comp_homClass`, `pullbackAlong_of`, `mapExactFunctor_mapExactFunctor` and the naturality squares of $N$ applied to $T$.
   2. Rewrite with `hξ` and `map_comp_assoc` to get $\mathrm{comp}(\alpha,\ \mathrm{comp}(\mathrm{map}(\dots)(y),\ u))$.
   3. Apply `comp_assoc_of_sq` with `h_pull` to get $\mathrm{comp}(y,\ \mathrm{pullbackAlong}(s\gg\mathrm{twistForms}\ g)\,u)$.
   4. Use `pullbackAlong_pullbackAlong` and the D7 identity to get $\mathrm{comp}(y,\ \mathrm{pullbackAlong}\ s\ (\mathrm{contractionPow}\ h))$.
   5. Finally use $k$-linearity of `restrictToPairs` and `hξ` again. Rewrite with `scaleModule_comp_contractionPow`, which says $\mathrm{pullbackAlong}\ s\ (\mathrm{contractionPow}\ h)=t^h\cdot\mathrm{contractionPow}\ h$. Then apply `comp_smul`. This gives $\mathrm{restrictToPairs}(t^h\cdot\xi)$.
