---
module: "src/Lib/Adelic/Witt/WittTheorem.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9b7e4dbc77cc394df8056cd0bafb3b959805904fa725f138153a74aa8bcf72c4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 46, "undecided": 28, "verified": 8, "wrong": 10}
---

# Account of the module (namespace `New`)

**Notation used throughout.** For vectors $u,v\in R^n$ and a matrix $J$, write $h_J(u,v)=\bar u^{\top}(Jv)$. This is the dot product of the entrywise conjugate of $u$ with the vector $Jv$. $M^{H}$ is the conjugate transpose. $X_{\bullet i}$ is the $i$-th column of $X$. For vectors $a,b$, the rank-one matrix $a\otimes b$ has entries $a_ib_j$. The row vector $\bar v^{\top}J$ is written $v^{*}J$.

## Setting

The module consists of several sections, all inside the namespace `New`.

**Section QuasiReflection (D1–D7).**
- Variables: types $R,n,k$ in any universe (not necessarily `Type`).
- Instances in force: `DecidableEq k`, `CommRing R`, `Fintype n`, `DecidableEq n`.
- Explicit variables: a subring $O\subseteq R$ and a matrix $X:\mathrm{Matrix}\ n\ k\ R$.
- Also in force: `StarRing R`, and an implicit $J:\mathrm{Matrix}\ n\ n\ R$.
- A declaration takes only the variables and instances it actually uses. So some early declarations carry an extra instance argument `StarRing R` that their statements do not mention.
- `U J` is the unitary group of $J$ (reference material).
- D4 and D6 are noncomputable.

**Section Witt (D8–D17).**
- Variables: types $R,n,k$ in any universe.
- $R$ is a field. $n$ and $k$ carry `Fintype` and `DecidableEq` instances.
- $X,Y:\mathrm{Matrix}\ n\ k\ R$ are implicit.
- From D13 on, `StarRing R` and an implicit $J:\mathrm{Matrix}\ n\ n\ R$ are also in force.

**Section OrthonormalFrame (D18–D19).**
- Variables: $E,n$ in any universe.
- Instances: `Field E`, `NumberField E`, `IsCMField E`, `Fintype n`, `DecidableEq n`.
- $\hat O_E$ is the ring of integral finite adeles, with its star structure from the reference material. $\mathbb A_f(E)$ is the finite adele ring, and $\mathcal O_E$ the ring of integers.

**Section OrthonormalAdelic (D20–D21).**
- Variables: $E,n$ in any universe.
- Instances: `Field E`, `NumberField E`, `Fintype n`, `IsCMField E`, `HasPrimitiveRoot5040 E`.
- Declarations are written with the full prefix `New.`.

**Section WittAdelic (D22–D28).**
- Variables: $E,n,k$ in any universe.
- Instances: `Field E`, `NumberField E`, `IsCMField E`, `Fintype`/`DecidableEq` on $n$ and on $k$.

**Section FrameAction (D29–D40).**
- Opens `Matrix`, `Fin`, `Sum`, `Function` and `BesselIndex`.
- Variables: a commutative ring $A$ with `StarRing A`; an implicit shape $\mathfrak s$; an implicit form $T:\mathfrak s.\mathrm{Form}\ A$.
- Implicit elements $x,x',\gamma$ of $T.G$, the unitary group of `T.splitGram`.
- The index type is $\mathfrak s.\mathrm{BesselIndex}=\mathrm{Fin}\,\varrho\oplus(\kappa\oplus\mathrm{Unit})\oplus\mathrm{Fin}\,\varrho$. The constructors are written $\mathrm{inl}$ and $\mathrm{inr}$.

**Section EichlerMaps (D41–D46).**
- Variables: $A$ a commutative ring with star; $n$ a finite type with decidable equality.
- Later, $\mathfrak s$, $T$, $\gamma:T.G$ are implicit.
- `eichlerMap` is noncomputable.

No declaration needs a type to lie in `Type` rather than a general universe.

---

## D1. `New.HasLeftInv` (abbrev)
For $X:\mathrm{Matrix}\ n\ k\ R$ (explicit), $\mathrm{HasLeftInv}(X)$ is the proposition: there is $L:\mathrm{Matrix}\ k\ n\ R$ with $LX=1$.

## D2. `New.colSpan` (abbrev)
Assume `Fintype k`. For $X$ explicit, $\mathrm{colSpan}(X)$ is the submodule of $R^n$ given by the range of the linear map $v\mapsto Xv$. This is the column span.

## D3. `New.IsPrimitiveMatrix` (def)
Take explicit $O:\mathrm{Subring}\ R$ and $X:\mathrm{Matrix}\ n\ k\ R$. $\mathrm{IsPrimitiveMatrix}(O,X)$ is the proposition that all entries of $X$ lie in $O$, and there is $L:\mathrm{Matrix}\ k\ n\ R$ with all entries in $O$ and $LX=1$.

## D4. `New.instStarRingResidueField_lib` (noncomputable instance)
For a local ring $R$ (commutative, with `StarRing`), the residue field is made a `StarRing`.
- The involution is the map induced on the residue field by the star ring automorphism of $R$.
- Involutivity is proved by passing through the surjective residue map.
- Multiplicativity of star follows from commutativity.
- Additivity is by simplification.

## D5. `New.star_dotProduct_mulVec_comm` (theorem)
The statement omits `DecidableEq n`. Hypotheses: $J^{H}=J$, and $u,v\in R^n$. Conclusion: $\overline{h_J(u,v)}=h_J(v,u)$.

Proof: automated (`grind`), using `star_dotProduct` and `star_mulVec_dotProduct`.

## D6. `New.quasiReflection` (noncomputable def)
Explicit arguments, in order:
- $J^{H}=J$;
- $J$ is a unit;
- $v\in R^n$;
- a unit $\sigma\in R^\times$;
- the identity $\sigma+\bar\sigma=h_J(v,v)$.

The value lies in $U(J)$, built by `U.of` from the unit hypothesis on $J$. Its matrix is
$$M=1-\sigma^{-1}\,v\otimes(v^{*}J).$$

The condition $M^{H}JM=J$ is proved as follows.
1. Put $\tau=\sigma^{-1}$. From $\tau\sigma=1$, $\bar\tau\bar\sigma=1$ and the trace identity, one gets $\tau\bar\tau\,h_J(v,v)=\bar\tau+\tau$.
2. Compare entries, expanding with the product rules for rank-one matrices and $J^H=J$.
3. The difference of the two sides is the entry $(Jv)_i(v^*J)_j$ times the identity in step 1.

## D7. `New.quasiReflection_mulVec` (theorem)
Same hypotheses as D6, and $x\in R^n$. Conclusion: the quasi-reflection (as a matrix) applied to $x$ equals
$$x-\sigma^{-1}\,h_J(v,x)\,v.$$

Proof: unfold the definition and simplify with the rules for subtraction, scalars, rank-one matrices and dot products.

---

## D8. `New.HasLeftInv.injective_mulVec` (theorem)
Statement omits `DecidableEq n`. $R$ is a field. Hypothesis: $X$ has a left inverse. Conclusion: $v\mapsto Xv$ is injective.

Proof: with $LX=1$, the map $v\mapsto Lv$ is a left inverse of $v\mapsto Xv$, so the latter is injective.

## D9. `New.HasLeftInv.of_ker_le_bot` (theorem)
Hypothesis: the kernel of $v\mapsto Xv$ is contained in $\{0\}$. Conclusion: $X$ has a left inverse.

Proof:
1. Over a field, the injective linear map has a linear left inverse $g$.
2. Its matrix $L$ satisfies $LX=1$. This is seen by injectivity of the matrix-to-linear-map correspondence, together with its compatibility with products and the identity.

## D10. `New.HasLeftInv.of_ne_zero` (theorem)
Hypothesis: $x\in R^n$, $x\ne0$. Conclusion: the $n\times1$ column matrix with column $x$ (indexed by `Unit`) has a left inverse.

Proof: choose $i$ with $x_i\ne0$. The row matrix with the single nonzero entry $x_i^{-1}$ in position $i$ is a left inverse.

## D11. `New.HasLeftInv.exists_dotProduct_mulVec_col_eq_ite` (theorem)
Statement omits `Fintype k`. Hypotheses: $X$ has a left inverse; an implicit matrix $A:\mathrm{Matrix}\ n\ n\ R$ that is a unit; an index $j\in k$. Conclusion: there is $a\in R^n$ with $a\cdot(AX_{\bullet i})=\delta_{ji}$ for all $i\in k$.

Proof:
1. Take $L$ with $LX=1$.
2. Since $A$ is a unit, multiplication of row vectors by $A$ is surjective. So there is $a$ with $aA=L_j$, row $j$ of $L$.
3. Then $a\cdot AX_{\bullet i}=L_j\cdot X_{\bullet i}=(LX)_{ji}=\delta_{ji}$.

## D12. `New.Filling.exists_hasLeftInv_colSpan_eq` (theorem)
$R$ a field. Hypothesis: a submodule $L\subseteq R^n$. Conclusion: there is a matrix $x:\mathrm{Matrix}\ n\ (\mathrm{Fin}(\mathrm{finrank}_R L))\ R$ with a left inverse and column span exactly $L$.

Proof:
1. Choose a linear isomorphism $e:R^{\mathrm{finrank}L}\to L$.
2. Let $f$ be the composite of $e$ with the inclusion $L\to R^n$. Let $x$ be the matrix of $f$, so $x$ acts as $f$.
3. $f$ has trivial kernel, so D9 gives a left inverse.
4. The range of $f$ is $L$.

## D13. `New.HasLeftInv.of_isUnit_gram` (theorem)
Statement omits `DecidableEq n`. Hypothesis: $X^{H}JX$ is a unit. Conclusion: $X$ has a left inverse.

Proof: $(X^HJX)^{-1}X^{H}J$ is a left inverse, by associativity and the inverse property.

## D14. `New.exists_units_add_star_eq` (theorem)
Hypotheses: there is $z$ with $z-\bar z$ a unit; an implicit $c$ with $\bar c=c$. Conclusion: there is a unit $\sigma$ with $\sigma+\bar\sigma=c$.

Proof:
1. $z-\bar z\ne0$, hence $z\ne0$.
2. Also $c-\bar z\ne0$, because otherwise $z=\bar c=c=\bar z$, contradicting step 1.
3. Take $\sigma=z(c-\bar z)/(z-\bar z)$, a nonzero element, hence a unit.
4. By field arithmetic, $\frac{z(c-\bar z)}{z-\bar z}+\frac{\bar z(c-z)}{\bar z-z}=c$.
5. Since $\bar c=c$, the second summand equals $\bar\sigma$.

## D15. `New.exists_quasiReflection_mulVec_eq` (theorem)
$R$ a field with star. Hypotheses, in order:
- implicit $J$ with $J^H=J$ and $J$ a unit;
- implicit $x,y\in R^n$ with $h_J(x,x)=h_J(y,y)$;
- $h_J(y,y-x)\ne0$.

Conclusion: there are a unit $\sigma$ and a proof of $\sigma+\bar\sigma=h_J(x-y,x-y)$ such that the quasi-reflection built from $v=x-y$ and $\sigma$ sends $x$ to $y$.

Proof:
1. The nonzero element $h_J(y,y-x)$ is a unit; call it $\sigma$.
2. Then $h_J(x-y,x)=\sigma$, by expanding and using the hypothesis on norms.
3. The trace identity follows by expanding with D5 and the norm hypothesis, then `ring`.
4. By D7 the image of $x$ is $x-\sigma^{-1}\sigma(x-y)=y$.

## D16. `New.witt_of_quasiReflection_mem` (theorem)
$R$ a field with star. Hypotheses, in order:
- there is $z$ with $z-\bar z$ a unit;
- $J^H=J$ and $J$ a unit;
- $X$ and $Y$ have left inverses;
- $X^{H}JX=Y^{H}JY$;
- a subgroup $H\le U(J)$;
- for every $v\in R^n$ and unit $\sigma$ with $\sigma+\bar\sigma=h_J(v,v)$, the quasi-reflection $\rho_{v,\sigma}$ lies in $H$.

Conclusion: there is $g\in H$ whose matrix satisfies $gX=Y$.

Proof:
1. The Gram hypothesis gives $h_J(X_{\bullet i},X_{\bullet j})=h_J(Y_{\bullet i},Y_{\bullet j})$ for all $i,j$.
2. It suffices to show, for each finite set $s$ of column indices, that some $g\in H$ satisfies $gX_{\bullet i}=Y_{\bullet i}$ for all $i\in s$. Taking $s$ to be everything gives $gX=Y$.
3. Induct on $s$. For the empty set take $g=1$. For $s\cup\{j\}$, start from $g$ working for $s$.
4. *Reflect step.* Suppose $g\in H$ works for $s$ and $h_J(Y_j,\,Y_j-gX_j)\ne0$. Then some element of $H$ works for $s\cup\{j\}$.
   - $g$ preserves the form, so $h_J(gX_j,gX_j)=h_J(Y_j,Y_j)$ by step 1.
   - D15 with $x=gX_j$ and $y=Y_j$ gives a quasi-reflection $\rho$ with $\rho gX_j=Y_j$.
   - $\rho\in H$ by the hypothesis, so $\rho g\in H$.
   - For $i\in s$, $h_J(gX_j-Y_j,\,gX_i)=0$, since $gX_i=Y_i$ and by step 1. By D7, $\rho$ fixes $gX_i$, so $\rho gX_i=Y_i$.
5. If the quantity in step 4 is nonzero, apply the reflect step directly.
6. Otherwise it is $0$, and we first change $g$ by a further quasi-reflection to make it nonzero.
   - D11 applied to $X$ with the unit $Jg$ gives $a$ with $a\cdot Jg X_{\bullet i}=\delta_{ji}$.
   - D11 applied to $Y$ with the unit $J$ gives $b$ with $b\cdot JY_{\bullet i}=\delta_{ji}$.
   - For $i\in s$ both $a$ and $b$ pair to zero with $JY_i$, because $gX_i=Y_i$.
   - Choose $u\in\{a,b,a+b\}$ with $u\cdot JY_i=0$ for $i\in s$, $u\cdot JY_j\ne0$, and $u\cdot JgX_j\ne0$. This is a case split on whether $a\cdot JY_j$ and $b\cdot JgX_j$ vanish.
7. Apply D14 to the scalar $h_J(\bar u,\bar u)$, which is self-conjugate by D5. This gives $\sigma$. Let $\rho$ be the quasi-reflection with vector $\bar u$. By D7 it sends $x\mapsto x-\sigma^{-1}(u\cdot Jx)\,\bar u$.
8. Then $\rho g\in H$ still works for $s$, because $u\cdot JY_i=0$ there. For $\rho g$, the quantity of step 4 equals $\sigma^{-1}(u\cdot JgX_j)\overline{(u\cdot JY_j)}$, which is nonzero.
9. The reflect step applied to $\rho g$ finishes.

## D17. `New.witt` (theorem)
$R$ a field with star. Hypotheses: $z$ with $z-\bar z$ a unit; $J^H=J$; $J$ a unit; $X,Y$ with left inverses; $X^HJX=Y^HJY$. Conclusion: there is $g\in U(J)$ whose matrix satisfies $gX=Y$.

Proof: apply D16 with $H$ the whole group, where the hypothesis on $H$ is trivial.

---

## D18. `New.exists_isUnit_sub_star_Ô` (theorem)
Assume `HasPrimitiveRoot5040 E`. Conclusion: there is $z\in\hat O_E$ with $z-\bar z$ a unit.

Proof:
1. `HasPrimitiveRoot5040.exists_isUnit_sub_star` gives such a $z$ in $\mathcal O_E$.
2. The algebra map $\mathcal O_E\to\hat O_E$ commutes with star. This is checked place by place.
3. A ring homomorphism preserves units, so the image of $z$ works.

## D19. `New.exists_orthonormal_frame_Ô` (theorem)
Assume `HasPrimitiveRoot5040 E`. Hypotheses: an implicit $b:\mathrm{Matrix}\ n\ n\ \hat O_E$ that is a unit with $b^{H}=b$. Conclusion: there are matrices $g,W$ over $\hat O_E$ with $g=1+W(b-1)$ and $g^{H}bg=1$.

Proof:
1. Take $z$ from D18.
2. Apply `exists_fixed_orthonormal_frame` with these choices:
   - profiniteness of $\hat O_E$ from `isProfiniteRing_intAdeles`;
   - tameness `isTameAtLevel_one`, so the endomorphism is the identity and $p=1$;
   - $c=z$, with fixedness trivial;
   - $h=b$, which is fixed by the identity trivially.
3. The fixedness conclusion about $g$ is discarded.

---

## D20. `New.exists_orthonormal_Ô` (theorem)
Assume `DecidableEq n`. Hypothesis: an implicit $b:\mathrm{Matrix}\ n\ n\ \mathbb A_f(E)$ with $\mathrm{IsUnimodular}(\hat O_E,b)$. This means $b^H=b$ and $b$ is the matrix of an element of $\mathrm{intGL}_n(\hat O_E)$. Conclusion: there is $k\in\mathrm{intGL}_n(\hat O_E)$ with $k^{H}bk=1$ (as matrices over $\mathbb A_f(E)$).

Proof:
1. Unpack $b=u$ with $u\in\mathrm{intGL}_n(\hat O_E)$. Write $u$ as the image of some $B\in GL_n(\hat O_E)$ under the map induced by the inclusion.
2. $B$ is hermitian, since the inclusion is injective and commutes with star.
3. D19 applied to $B$ gives $g$ with $g^{H}Bg=1$.
4. Let $G\in GL_n(\hat O_E)$ have value $g$ and inverse $g^{H}B$.
5. The image of $G$ is the required $k$. The Gram identity transfers by `map_conjTranspose_mul_mul`.

## D21. `New.exists_unit_star_mul_self_eq` (theorem)
Hypotheses: an implicit $u\in\mathbb A_f(E)$ with $\bar u=u$, and for every finite place $w$, $v(u_w)=1$. Conclusion: there is a unit $x\in\hat O_E^\times$ with $\bar x\,x=u$ in $\mathbb A_f(E)$.

Proof:
1. $u$ lies in $\hat O_E$; call this element $u'$. It is star-fixed, and a unit by `isUnit_Ô`.
2. Apply D19 with $n=\mathrm{Unit}$ and $b$ the scalar matrix of $u'$.
3. This gives a $1\times1$ matrix with entry $c$, and $\bar c\,u'\,c=1$.
4. Then $\overline{(\bar cu')}\,(\bar cu')=u'$, by expanding with $\bar{u'}=u'$.
5. The unit with value $\bar cu'$ and inverse $c$ works.

---

## D22. `New.IsPrimitiveMatrix.exists_map_subtype_eq` (theorem)
Statement omits `DecidableEq n` and `Fintype k`. $R$ is a commutative ring, with implicit $O$ and $X$. Hypothesis: $\mathrm{IsPrimitiveMatrix}(O,X)$. Conclusion: there is $Y:\mathrm{Matrix}\ n\ k\ O$ with a left inverse and with image $X$ under the inclusion $O\to R$.

Proof:
1. Lift $X$ and the integral left inverse $L$ entrywise to $X'$ and $L'$ over $O$.
2. The images of $L'X'$ and $1$ agree.
3. Injectivity of the inclusion, via `map_injective`, gives $L'X'=1$.
4. Take $Y=X'$.

## D23. `New.isPrimitiveMatrix_iff` (theorem)
$R$ commutative, $O$ and $g:\mathrm{Matrix}\ n\ n\ R$ implicit. Conclusion: $\mathrm{IsPrimitiveMatrix}(O,g)$ iff some $x\in\mathrm{intGL}_n(O)$ has matrix $g$.

Proof:
- (⇒) With integral $g$ and integral $L$ satisfying $Lg=1$, build the unit with value $L$ and inverse $g$. Its inverse has value $g$ and lies in $\mathrm{intGL}_n(O)$ by `mem_intGL`.
- (⇐) The entries of $x$ and $x^{-1}$ lie in $O$ by `mem_intGL`. Take $L=x^{-1}$.

## D24. `New.isUnit_of_forall_isUnit_reduceAt` (theorem)
Statement omits `IsCMField E`. Hypotheses: an implicit $M:\mathrm{Matrix}\ n\ n\ \hat O_E$ such that for every finite place $w$, the entrywise reduction of $M$ by the ring map `reduceAt w` is a unit. Conclusion: $M$ is a unit.

Proof:
1. $M$ is a unit iff $\det M$ is a unit. By `isUnit_Ô` this holds iff $v((\det M)_w)=1$ for all $w$.
2. The reduction of $\det M$ is nonzero. The reduction commutes with the determinant, and the reduced matrix is a unit.
3. $\det M\in\hat O_E$, so its valuation is $\le1$.
4. By `reduceAt_eq_zero` it is not $<1$, hence it equals $1$.

## D25. `New.exists_isUnit_add_Ô` (theorem)
Statement omits `IsCMField E`. Hypotheses: $a,x,y$ matrices over $\hat O_E$ of size $n\times n$. Conclusion: there is a matrix $c$ with $a+(1-ax)\,c\,(1-ya)$ a unit.

Proof (classical):
1. By `IsValuationPair.smith_normal_form` (using `isValuationPair_Ô`), $a=pDq$. Here $p,q$ are invertible over $\hat O_E$ and $D=\mathrm{diag}(d)$.
2. Let $S_i=\{w:\ \mathrm{reduceAt}_w(d_i)=0\}$, $\varepsilon_i=\mathrm{idem}(S_i)$, and $e=\mathrm{diag}(\varepsilon)$. Take $c=peq$.
3. By D24 it suffices to show unitness after reduction at each $w$. Write $r$ for entrywise reduction.
4. Then:
   - $\mathrm{reduceAt}_w(\varepsilon_i)$ is $1$ if $\mathrm{reduceAt}_w(d_i)=0$, and $0$ otherwise;
   - $rD\cdot re=0$, $re\cdot rD=0$ and $re\cdot re=re$;
   - $rD+re$ is diagonal with nonzero entries, hence a unit.
5. A direct expansion shows $r\big((1+DqxpE)\,p^{-1}\,N\,q^{-1}(1+eqypD)\big)=rD+re$. Here $N$ is the matrix in question with $a=pDq$ and $c=peq$, and $E=e$.
6. So $r(\text{outer factors})\cdot r(N)$ is a unit. Hence $r(N)$ is a unit.

## D26. `New.exists_isUnit_mul_eq_and_conjTranspose_mul_eq` (theorem)
Hypotheses: $X,Y:\mathrm{Matrix}\ n\ k\ \hat O_E$ with left inverses, and $X^HX=Y^HY$. Conclusion: there is $a$ over $\hat O_E$ that is a unit with $aX=Y$ and $a^{H}Y=X$.

Proof:
1. Take $LX=1$ and $MY=1$.
2. Put $a_0=YL+M^{H}X^{H}(1-XL)$. Then $a_0X=Y$ and $a_0^HY=X$, by simplification using $LX=1$, $MY=1$ and the Gram equation.
3. D25 applied to $a_0$, $x=L^HY^H$, $y=XM$ gives $c$ with
   $$a=a_0+(1-a_0L^HY^H)\,c\,(1-XMa_0)$$
   a unit.
4. $aX=Y$ and $a^HY=X$ follow by expanding, using $a_0X=Y$, $MY=1$, $a_0^HY=X$ and $LX=1$.

## D27. `New.witt_Ô` (theorem)
Assume `HasPrimitiveRoot5040 E`. Hypotheses: $X,Y:\mathrm{Matrix}\ n\ k\ \mathbb A_f(E)$ both primitive with respect to $\hat O_E$, and $X^HX=Y^HY$. Conclusion: there is $g\in\mathrm{stdLevel}(E,n)$ whose matrix satisfies $gX=Y$.

Proof:
1. By D22, write $X,Y$ as images of matrices over $\hat O_E$ having left inverses. The Gram equation also holds over $\hat O_E$, by injectivity of the inclusion.
2. D26 gives a unit $a$ with $aX=Y$ and $a^HY=X$. Then $a^HaX=X$.
3. $b=a^Ha$ is a unit and hermitian. D19 gives $T=1+W(b-1)$ with $T^HbT=1$.
4. $TX=X$, because $(b-1)X=0$.
5. Then $(aT)^H(aT)=1$. Build the element of $U(1)$ over $\hat O_E$ with matrix $aT$, via `U.of`.
6. Map it to $G_f$ by `U.map` along the inclusion. It lies in `stdLevel`, being in the image of the integral group.
7. Its matrix times $X$ is the image of $aTX=aX=Y$.

## D28. `New.witt_Ô_of_orthonormal` (theorem)
Assume `HasPrimitiveRoot5040 E`. Hypotheses: $X,Y:\mathrm{Matrix}\ n\ k\ \mathbb A_f(E)$ with $X^H\cdot1\cdot X=1$ and $Y^H\cdot1\cdot Y=1$, and with all entries of $X$ and of $Y$ in $\hat O_E$. Conclusion: there is $g\in\mathrm{stdLevel}(E,n)$ with $gX=Y$.

Proof:
1. Simplify the Gram hypotheses to $X^HX=1=Y^HY$.
2. An integral $Z$ with $Z^HZ=1$ is primitive, with integral left inverse $Z^H$. Integrality of $Z^H$ holds because $\hat O_E$ is star-stable (`star_mem_Ô`).
3. Apply D27 with $X^HX=Y^HY$.

---

## D29. `New.besselFrame_castSucc` (simp theorem)
For $a\in\mathrm{Fin}\,\varrho$, $\mathrm{besselFrame}(\mathrm{castSucc}\,a)=\mathrm{inl}\,a$. Proof: unfold the definition (a `snoc`) and simplify.

## D30. `New.besselFrame_top` (simp theorem)
$\mathrm{besselFrame}(\mathrm{top})=\mathfrak s.z$. Proof: unfold and simplify.

## D31. `New.level_besselFrame` (theorem)
For $a\in\mathrm{Fin}(\varrho+1)$, $\mathrm{level}(\mathrm{besselFrame}(a))=a$ (as natural numbers). Proof: induction with `lastCases`. For $\mathrm{castSucc}\,a$ the level of $\mathrm{inl}\,a$ is $a$. For the last index the level of $z$ is $\varrho$.

## D32. `New.besselFrame_injective` (theorem)
$\mathrm{besselFrame}$ is injective. Proof: simplification using `forall_fin_succ'`.

## D33. `New.le_level_inr` (theorem)
For $i\in\mathfrak s.\mathrm{MiddleIndex}\oplus\mathrm{Fin}\,\varrho$, we have $\varrho\le\mathrm{level}(\mathrm{inr}\,i)$. Proof: by cases. A middle index has level $\varrho$. For the $a$-th last-block index the level is $2\varrho-a$, and $\varrho\le2\varrho-a$ since $a<\varrho$ (`omega`).

## D34. `New.frameMatrix_unitriangular` (theorem)
Hypotheses: $x\in T.\mathrm{besselU}$, and $a,b\in\mathrm{Fin}(\varrho+1)$ with $b\le a$. Conclusion: $\mathrm{frameMatrix}(x)_{ab}=1_{ab}$.

Proof: apply `mem_besselU` to the indices $\mathrm{besselFrame}(a)$ and $\mathrm{besselFrame}(b)$. The level condition is $b\le a$, via D31. The identity entries match because $\mathrm{besselFrame}$ is injective (D32).

## D35. `New.mem_besselU0_iff` (theorem)
Conclusion: $x\in T.\mathrm{besselU0}$ iff $x\in T.\mathrm{besselU}$ and $\mathrm{frameMatrix}(x)=1$.

Proof:
1. `besselU0` is the meet of `besselU` and `besselFixer`.
2. $x\in\mathrm{besselFixer}$ iff every column $\mathrm{besselFrame}(b)$ of $x$ is a standard basis vector.
3. $\mathrm{frameMatrix}(x)=1$ iff the frame-by-frame entries are those of the identity.
4. Fixer ⇒ frame matrix: specialise the row to a frame index and use injectivity.
5. Converse: let $x\in\mathrm{besselU}$ with $\mathrm{frameMatrix}(x)=1$.
   - Rows $\mathrm{inl}\,a$ are the frame rows $\mathrm{besselFrame}(\mathrm{castSucc}\,a)$, handled by the frame hypothesis.
   - Rows $\mathrm{inr}\,i$ follow from `mem_besselU`. The level of $\mathrm{besselFrame}(b)$ is $b\le\varrho\le\mathrm{level}(\mathrm{inr}\,i)$, by D31 and D33.

## D36. `New.apply_inr_of_mem_besselU` (theorem)
Hypotheses: $x'\in T.\mathrm{besselU}$; $i\in\mathfrak s.\mathrm{MiddleIndex}\oplus\mathrm{Fin}\,\varrho$; $j\in\mathfrak s.\mathrm{BesselIndex}$ with $j\ne\mathrm{eStar}(a)$ for all $a$. Conclusion: $x'_{\mathrm{inr}\,i,\,j}=1$ if $\mathrm{inr}\,i=j$, and $0$ otherwise.

Proof: a non-eStar index $j$ has level $\le\varrho$, by cases. By D33, $\mathrm{level}(j)\le\varrho\le\mathrm{level}(\mathrm{inr}\,i)$, so `mem_besselU` gives the entry.

## D37. `New.eq_one_of_mem_besselU_of_fix` (theorem)
Hypotheses: $x'\in T.\mathrm{besselU}$; an implicit $B:\mathrm{Matrix}\ \mathfrak s.\mathrm{BesselIndex}\ (\mathrm{Fin}\,\varrho)\ A$; $x'B=B$; and the rows of $B$ indexed by the last block form the identity, $B_{\mathrm{eStar}\,a,\,b}=\delta_{ab}$. Conclusion: $x'=1$.

Proof:
1. Let $g$ be the matrix of $x'$.
2. *Row lemma.* If row $i$ of $g$ agrees with the identity on all non-eStar columns, it agrees everywhere. From $x'B=B$ we have $(g-1)B=0$. The $(i,b)$ entry, together with the hypothesis on $B$, gives $g_{i,\mathrm{eStar}\,b}=\delta$.
3. Rows $\mathrm{inr}\,i$: D36 gives the identity on non-eStar columns. The row lemma completes them.
4. Rows $\mathrm{inl}\,a$:
   - Take a non-eStar column $l$.
   - The isometry identity $(g^HJg)_{\mathrm{eStar}\,a,\,l}=J_{\mathrm{eStar}\,a,\,l}$, which comes from membership in $T.G$, is expanded using the known rows $\mathrm{inr}$ and the block structure of `splitGram`.
   - This gives $g_{\mathrm{inl}\,a,\,l}=\delta$. The row lemma then applies.
5. All entries agree with those of the identity, so $x'=1$.

## D38. `New.submatrix_mul_besselFrame` (theorem)
Hypotheses: arbitrary types $m,n$; $x'\in T.\mathrm{besselU}$; $M:\mathrm{Matrix}\ m\ \mathfrak s.\mathrm{BesselIndex}\ A$; a map $e:n\to m$. Conclusion: the submatrix of $Mx'$ with rows $e$ and columns $\mathrm{besselFrame}$ equals the product of the submatrix of $M$ with rows $e$ and columns $\mathrm{besselFrame}$, with $\mathrm{frameMatrix}(x')$.

Proof: take the entry at $(i,b)$ and induct on $b$ with `lastCases`. Expand the sum over all indices. The $\mathrm{inr}$ rows of $x'$ at a frame column are given by D36, since frame indices are never eStar. Only the frame rows remain, matching the product on the right.

## D39. `New.frameMatrix_mul` (theorem)
For $x\in T.G$ and $x'\in T.\mathrm{besselU}$: $\mathrm{frameMatrix}(xx')=\mathrm{frameMatrix}(x)\,\mathrm{frameMatrix}(x')$.

Proof: D38 with $M$ the matrix of $x$ and $e=\mathrm{besselFrame}$.

## D40. `New.frameGram_inv_mul_mul` (theorem)
Hypotheses: $x'\in T.\mathrm{besselU}$ and $x\in T.\mathrm{besselU}$. Conclusion:
$$T.\mathrm{frameGram}\big(\text{matrix of }x'^{-1}\gamma x\big)=\mathrm{frameMatrix}(x')^{H}\;T.\mathrm{frameGram}(\gamma)\;\mathrm{frameMatrix}(x).$$

Proof:
1. Let $c$ be the matrix of $\gamma$ and $J=T.\mathrm{splitGram}$. The frame-indexed submatrix of $x'^{H}Jc$ equals $\mathrm{frameMatrix}(x')^{H}\,\mathrm{frameGram}(\gamma)$. This is D38 applied to $(Jc)^H$, followed by conjugate transpose.
2. Rewrite the left side using `U.form_mul_inv_eq`, which gives $Jx'^{-1}=x'^HJ$.
3. Apply D38 with $M=x'^HJc$ and simplify.

---

## D41. `New.eichlerMap` (noncomputable def)
Explicit arguments: $J:\mathrm{Matrix}\ n\ n\ A$; $x,u\in A^n$; $\varsigma\in A$. It is the matrix
$$1+x\otimes(u^{*}J)-(u+\varsigma x)\otimes(x^{*}J).$$

## D42. `New.eichlerMap_mulVec` (theorem)
For implicit $J,x,u,\varsigma$ and $v\in A^n$:
$$\mathrm{eichlerMap}(J,x,u,\varsigma)\,v=v+h_J(u,v)\,x-h_J(x,v)\,(u+\varsigma x).$$

Proof: simplification with the rules for subtraction, addition, rank-one matrices and dot products.

## D43. `New.exists_unitary_eq_eichlerMap` (theorem)
Hypotheses, in order:
- $J^H=J$;
- $h_J(x,x)=0$;
- $h_J(u,x)=0$;
- $\varsigma+\bar\varsigma=h_J(u,u)$.

Conclusion: there is $e\in U(J)$ whose matrix is $\mathrm{eichlerMap}(J,x,u,\varsigma)$.

Proof:
1. Let $e$ be this matrix and $e'=\mathrm{eichlerMap}(J,x,-u,\bar\varsigma)$.
2. From $h_J(u,x)=0$ and D5, $h_J(x,u)=0$.
3. $ee'=1$: test on vectors using D42 and the vanishing hypotheses together with the $\varsigma$ identity. Close by linear-module arithmetic. Then $e'e=1$ by `mul_eq_one_comm`.
4. $e^HJ=Je'$: again test on vectors, expanding conjugate transposes with $J^H=J$.
5. Hence $e^HJe=Je'e=J$.
6. Package $e$ with inverse $e'$ as an element of $U(J)$.

## D44. `New.Filling.frameGram_eq_frameImage` (theorem)
For a matrix $\gamma$ (explicit) over $\mathfrak s.\mathrm{BesselIndex}$:
$$T.\mathrm{frameGram}(\gamma)=\mathrm{frameImage}(1)^{H}\,\big(T.\mathrm{splitGram}\cdot\mathrm{frameImage}(\gamma)\big).$$

Proof: extensionality, then simplification using the definitions of matrix product, identity and `frameGram`.

## D45. `New.Filling.frameGram_inv` (simp theorem)
Assume an instance saying `T.splitGram` is hermitian and a unit. For $\gamma\in T.G$:
$$T.\mathrm{frameGram}(\text{matrix of }\gamma^{-1})=(T.\mathrm{frameGram}(\gamma))^{H}.$$

Proof: simplify using hermitianity of $J$, `U.form_mul_inv_eq`, and the definition of `frameGram`.

## D46. `New.exists_mulVec_eq_single_det` (theorem)
Statement omits `StarRing A`. For $m\in\mathbb N$ and $Z:\mathrm{Matrix}\ (\mathrm{Fin}(m+1))\ (\mathrm{Fin}(m+1))\ A$, there is $y\in A^{\mathrm{Fin}(m+1)}$ with
- $Zy=\det(Z)\,e_{\mathrm{last}}$, the vector with entry $\det Z$ at the last index and $0$ elsewhere;
- $y_{\mathrm{last}}=\mathrm{leadingMinor}(Z,\mathrm{castSucc}(\mathrm{last}))$.

Proof: take $y$ to be the last column of the adjugate of $Z$.
- $Zy$ is the last column of $Z\,\mathrm{adj}(Z)=\det(Z)\cdot1$ (`mul_adjugate`).
- The last entry of $y$ is the last diagonal entry of the adjugate. It equals the determinant of the submatrix of $Z$ on the first $m$ indices (`adjugate_fin_succ_eq_det_submatrix`). This is the leading minor of order $m$.
