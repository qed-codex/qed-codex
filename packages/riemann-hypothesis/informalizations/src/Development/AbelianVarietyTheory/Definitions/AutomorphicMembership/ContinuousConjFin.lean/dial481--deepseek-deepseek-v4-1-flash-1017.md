---
module: "src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/ContinuousConjFin.lean"
declarations: ["GlobalTheory.CuspRep.map_qdet", "GlobalTheory.CuspRep.qdet_shift"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d7a7bc13b9ba8d8a2f2de5ee9d3442037d99dab9da82745be38bedc7270a1eb9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 58, "undecided": 11, "verified": 2, "wrong": 45}
---

# Setting

This is a noncomputable module in the namespace `GlobalTheory.CuspRep`. It uses the ambient variables $E$ and $a$: $E$ is a type in `Type` (universe $0$), with instances `[Field E]`, `[NumberField E]`, and `[IsTotallyComplex E]`; $a$ is a natural number. Several declarations explicitly omit one or more of the number-field or total-complexity assumptions, as indicated below. Local type variables such as $A,B,R$ are also types in `Type` (universe $0$) with the ring, commutative-ring, algebra, or star-ring structures stated in each declaration.

We use the abbreviations from the reference material:

$$
Cinf(E)=\operatorname{InfinitePlace}(E)\to \mathbb C,\qquad
Ad(E)=\operatorname{AdeleRing}(\mathcal O_E,E),
$$

$$
Af(E)=\operatorname{FiniteAdeleRing}(\mathcal O_E,E),\qquad
GA(E,a)=GL_a(Ad(E)),
$$

and

$$
Lie(E,a)=Fin(a)\to Fin(a)\to Cinf(E).
$$

Also `HChar E` is the Hecke-character type from the reference material. We write $I$ for the imaginary unit $i$, and $\overline z$ or `starRingEnd ℂ z` for complex conjugation. Multiplication in $Cinf(E)$ is pointwise. The notation `Matrix.single i j x` denotes the matrix unit with entry $x$ at $(i,j)$, and `toL` identifies a matrix with an element of $Lie(E,a)$; `oneL E a` is the identity matrix in $Lie(E,a)$. The set `invSet E a` is the set of matrices whose `Matrix.of` is a unit. The module uses `Sm`, `chart`, `rt`, `lie`, `qdet`, `GlRel`, `IsHW`, and related notions from the reference material.

---

## D1. `GlobalTheory.CuspRep.coord`

Assumptions: $E$ is a type with `[Field E]` only; no number-field or total-complexity assumption. The embedding $\tau:E\to^+\mathbb C$ is an explicit parameter. The definition is noncomputable and uses classical choice.

For $\tau:E\to^+\mathbb C$, define a ring hom

$$
\operatorname{coord}_\tau:Cinf(E)\to \mathbb C
$$

as follows. Let $w=\operatorname{InfinitePlace.mk}(\tau)$. If the chosen embedding of $w$ is equal to $\tau$, then $\operatorname{coord}_\tau$ is evaluation at $w$. Otherwise $\operatorname{coord}_\tau$ is evaluation at $w$ followed by complex conjugation.

---

## D2. `GlobalTheory.CuspRep.coord_algebraMap`

Assumptions: $E$ has `[Field E]`, `[NumberField E]`, and `[IsTotallyComplex E]`. Let $\tau:E\to^+\mathbb C$ and $x:E$. Then

$$
\operatorname{coord}_\tau\!\left(\operatorname{pInf}_E\!\left(\operatorname{algebraMap}_{E,Ad(E)}(x)\right)\right)=\tau(x).
$$

Proof: unfold `coord` and split on whether the embedding of $\operatorname{InfinitePlace.mk}(\tau)$ equals $\tau$. In the positive case use `pInf_algebraMap`. In the negative case use `InfinitePlace.embedding_mk_eq` to identify the embedding with the conjugate of $\tau$, apply `pInf_algebraMap`, and simplify using complex conjugation.

---

## D3. `GlobalTheory.CuspRep.atEmb`

Assumptions: $E$ has `[Field E]` only. The parameters $\tau:E\to^+\mathbb C$ and $z:\mathbb C$ are explicit. Define

$$
\operatorname{atEmb}_\tau(z):Cinf(E)
$$

to be the function supported at the infinite place $w=\operatorname{InfinitePlace.mk}(\tau)$: its value at $w$ is $z$ if the chosen embedding of $w$ is $\tau$, and is $\overline z$ otherwise; its value at every other place is $0$.

---

## D4. `GlobalTheory.CuspRep.coord_atEmb`

Assumptions: $E$ has `[Field E]` only. For $\tau:E\to^+\mathbb C$ and $z:\mathbb C$,

$$
\operatorname{coord}_\tau(\operatorname{atEmb}_\tau(z))=z.
$$

Proof: unfold `coord` and `atEmb`, split on the relevant embedding conditions, and simplify. In the non-real case the complex conjugation in `coord` cancels the complex conjugation built into `atEmb`.

---

## D5. `GlobalTheory.CuspRep.atEmb_mul`

Assumptions: $E$ has `[Field E]` only. For $\tau:E\to^+\mathbb C$ and $z,z':\mathbb C$,

$$
\operatorname{atEmb}_\tau(z)\operatorname{atEmb}_\tau(z')=\operatorname{atEmb}_\tau(zz').
$$

Proof: use the multiplication rule for `Pi.single`, then split on the embedding condition and simplify.

---

## D6. `GlobalTheory.CuspRep.atEmb_eq`

Assumptions: $E$ has `[Field E]` only. For $\tau:E\to^+\mathbb C$ and $z:\mathbb C$,

$$
\operatorname{atEmb}_\tau(z)
=
\operatorname{Re}(z)\bullet \operatorname{atEmb}_\tau(1)
+
\operatorname{Im}(z)\bullet \operatorname{atEmb}_\tau(I),
$$

where $\bullet$ denotes real scalar multiplication on $Cinf(E)$.

Proof: rewrite the right-hand side using `Pi.single_smul` and `Pi.single_add`; then reduce to a complex-number identity and use real and imaginary parts.

---

## D7. `GlobalTheory.CuspRep.atEmb_conj`

Assumptions: $E$ has `[Field E]` and `[IsTotallyComplex E]`; the number-field assumption is omitted. For $\tau:E\to^+\mathbb C$ and $z:\mathbb C$,

$$
\operatorname{atEmb}_{\overline\tau}(z)
=
\operatorname{atEmb}_{\tau}(\overline z),
$$

where $\overline\tau$ is `ComplexEmbedding.conjugate τ`.

Proof: first show that the conjugate embedding is not equal to $\tau$, using total complexity. Then use `InfinitePlace.mk_conjugate_eq`; split according to whether the chosen embedding of $\operatorname{InfinitePlace.mk}(\tau)$ equals $\tau$, and simplify the conjugation.

---

## D8. `GlobalTheory.CuspRep.atEmb_mul_of_ne`

Assumptions: $E$ has `[Field E]` only. Let $\tau,\tau':E\to^+\mathbb C$ be implicit, let $h:\operatorname{InfinitePlace.mk}(\tau)\ne\operatorname{InfinitePlace.mk}(\tau')$ be explicit, and let $z,z':\mathbb C$. Then

$$
\operatorname{atEmb}_\tau(z)\operatorname{atEmb}_{\tau'}(z')=0.
$$

Proof: use function extensionality. At any place $w$, either $w$ is the support of the first function or the second; the hypothesis $h$ ensures the two supports are disjoint. Apply `Pi.single_eq_of_ne`.

---

## D9. `GlobalTheory.CuspRep.lieS`

Assumptions: $E$ has `[Field E]`, `[NumberField E]`, and `[IsTotallyComplex E]`. The parameters $E$ and $a$ are explicit, and $i,j:Fin(a)$ are explicit. Define a real-linear map

$$
\operatorname{lieS}_{E,a,i,j}:Cinf(E)\to \operatorname{End}_{\mathbb C}(Sm(E,a))
$$

by

$$
x\mapsto \operatorname{lie}_{E,a}\bigl(\operatorname{toL}(\operatorname{Matrix.single}_{i,j}(x))\bigr).
$$

Equivalently, it is the composite of `lie E a` with the real-linear map sending $x$ to the matrix unit with entry $x$ at $(i,j)$.

---

## D10. `GlobalTheory.CuspRep.lieS_apply`

Assumptions: full ambient assumptions. For $i,j:Fin(a)$ and $x:Cinf(E)$,

$$
\operatorname{lieS}_{E,a,i,j}(x)
=
\operatorname{lie}_{E,a}\bigl(\operatorname{toL}(\operatorname{Matrix.single}_{i,j}(x))\bigr).
$$

Proof: this is the definition, so it holds by reflexivity.

---

## D11. `GlobalTheory.CuspRep.lieS_comm`

Assumptions: full ambient assumptions. For $i,j,k,l:Fin(a)$ and $x,y:Cinf(E)$,

$$
\begin{aligned}
&\operatorname{lieS}_{i,j}(x)\operatorname{lieS}_{k,l}(y)
-\operatorname{lieS}_{k,l}(y)\operatorname{lieS}_{i,j}(x)\\
&=
\begin{cases}
\operatorname{lieS}_{i,l}(xy),& j=k,\\
0,& j\ne k,
\end{cases}
-
\begin{cases}
\operatorname{lieS}_{k,j}(xy),& l=i,\\
0,& l\ne i.
\end{cases}
\end{aligned}
$$

Here composition is multiplication in the endomorphism ring.

Proof: rewrite both `lieS` terms using D10, then apply `lie_comm`. The commutator of the two Lie derivatives becomes the Lie derivative of the commutator of the corresponding matrix units. The matrix-unit commutator is computed with `Matrix.single_mul_single_same` and `Matrix.single_mul_single_of_ne`, yielding exactly the two displayed conditional terms.

---

## D12. `GlobalTheory.CuspRep.Eop`

Assumptions: full ambient assumptions. The parameters $\tau:E\to^+\mathbb C$ and $i,j:Fin(a)$ are explicit. Define

$$
\operatorname{Eop}_\tau(i,j)
=
\frac12\left(
\operatorname{lieS}_{i,j}(\operatorname{atEmb}_\tau(1))
-
I\cdot \operatorname{lieS}_{i,j}(\operatorname{atEmb}_\tau(I))
\right),
$$

as an element of $\operatorname{End}_{\mathbb C}(Sm(E,a))$. The scalar multiplication is complex.

---

## D13. `GlobalTheory.CuspRep.Eop_comm_aux`

Assumptions: full ambient assumptions. Let $\tau,\tau':E\to^+\mathbb C$ and $i,j,k,l:Fin(a)$. Then

$$
\begin{aligned}
&\operatorname{Eop}_\tau(i,j)\operatorname{Eop}_{\tau'}(k,l)
-\operatorname{Eop}_{\tau'}(k,l)\operatorname{Eop}_\tau(i,j)\\
&=
\mathbf 1_{j=k}\frac14\Bigl(
\ell_{i,l}(a_\tau(1)a_{\tau'}(1))
-\ell_{i,l}(a_\tau(I)a_{\tau'}(I))
-I\bigl(\ell_{i,l}(a_\tau(1)a_{\tau'}(I))
+\ell_{i,l}(a_\tau(I)a_{\tau'}(1))\bigr)
\Bigr)\\
&\quad
-
\mathbf 1_{l=i}\frac14\Bigl(
\ell_{k,j}(a_\tau(1)a_{\tau'}(1))
-\ell_{k,j}(a_\tau(I)a_{\tau'}(I))
-I\bigl(\ell_{k,j}(a_\tau(1)a_{\tau'}(I))
+\ell_{k,j}(a_\tau(I)a_{\tau'}(1))\bigr)
\Bigr),
\end{aligned}
$$

where $a_\tau(z)=\operatorname{atEmb}_\tau(z)$ and $\ell_{i,j}(x)=\operatorname{lieS}_{i,j}(x)$.

Proof: apply D11 four times, to the pairs $(1,1)$, $(1,I)$, $(I,1)$, and $(I,I)$. Substitute these four commutator identities into the expansion of `Eop`, collect terms, and use $I^2=-1$ together with the case distinctions $j=k$ and $l=i$.

---

## D14. `GlobalTheory.CuspRep.glRel_Eop`

Assumptions: full ambient assumptions. For every $\tau:E\to^+\mathbb C$, the family

$$
(i,j)\mapsto \operatorname{Eop}_\tau(i,j)
$$

satisfies the general linear relation `Formalism.REAL.GlRel`: for all $i,j,k,l:Fin(a)$,

$$
\operatorname{Eop}_\tau(i,j)\operatorname{Eop}_\tau(k,l)
-\operatorname{Eop}_\tau(k,l)\operatorname{Eop}_\tau(i,j)
=
\mathbf 1_{j=k}\operatorname{Eop}_\tau(i,l)
-
\mathbf 1_{l=i}\operatorname{Eop}_\tau(k,j).
$$

Proof: use D13 with $\tau'=\tau$. Rewrite products of `atEmb` using D5 and use $I\cdot I=-1$ to identify the resulting expression with the `GlRel` right-hand side. The proof splits on the indicator conditions and simplifies with ring identities.

---

## D15. `GlobalTheory.CuspRep.Eop_comm`

Assumptions: full ambient assumptions. Let $\tau,\tau':E\to^+\mathbb C$ be implicit, let $h:\tau\ne\tau'$ be explicit, and let $i,j,k,l:Fin(a)$. Then

$$
\operatorname{Eop}_\tau(i,j)\operatorname{Eop}_{\tau'}(k,l)
=
\operatorname{Eop}_{\tau'}(k,l)\operatorname{Eop}_\tau(i,j).
$$

Proof: rewrite the difference as zero using D13. If $\operatorname{InfinitePlace.mk}(\tau)=\operatorname{InfinitePlace.mk}(\tau')$, then the assumption $h$ forces $\tau'$ to be the conjugate embedding of $\tau$; use D7 and the identities for `atEmb` at $1$ and $I$ to show the right-hand side of D13 vanishes. If the two infinite places differ, use D8 to make all mixed products zero.

---

## D16. `GlobalTheory.CuspRep.cap`

Assumptions: full ambient assumptions. The parameters $\tau:E\to^+\mathbb C$ and $u:\mathbb C$ are explicit. Define

$$
\operatorname{cap}_\tau(u)
=
\operatorname{qdet}_{\operatorname{Eop}_\tau}\!\left(u+\frac{a-1}{2}\right),
$$

an element of $\operatorname{End}_{\mathbb C}(Sm(E,a))$. Here $a$ is coerced to $\mathbb C$.

---

## D17. `GlobalTheory.CuspRep.cap_comm`

Assumptions: full ambient assumptions. For $\tau:E\to^+\mathbb C$, $u:\mathbb C$, and $i,j:Fin(a)$,

$$
\operatorname{cap}_\tau(u)\operatorname{Eop}_\tau(i,j)
=
\operatorname{Eop}_\tau(i,j)\operatorname{cap}_\tau(u).
$$

Proof: apply `Formalism.REAL.qDetCentral` to the algebra $A=\operatorname{End}_{\mathbb C}(Sm(E,a))$, the family `Eop τ`, and the scalar parameter $u+(a-1)/2$. The required `GlRel` hypothesis is D14.

---

## D18. `GlobalTheory.CuspRep.cap_highest`

Assumptions: full ambient assumptions. Let $\tau:E\to^+\mathbb C$, $\nu:Fin(a)\to\mathbb C$, $\varphi:Sm(E,a)$, let $h$ be the hypothesis that $\varphi$ is a highest-weight vector for `Eop τ` with weight $\nu$ (i.e. `Formalism.REAL.IsHW (Eop τ) ν φ`), and let $u:\mathbb C$. Then

$$
\operatorname{cap}_\tau(u)\varphi
=
\left(\prod_{k\in Fin(a)}
\left(u+\nu_k+\frac{a-1}{2}-k\right)\right)\varphi,
$$

where $k$ in the final summand is the natural-number value of $k:Fin(a)$, coerced to $\mathbb C$.

Proof: apply `Formalism.REAL.qDetHW` to `Eop τ`, its `GlRel` property D14, and the highest-weight hypothesis. This gives the product $\prod_k(u+(a-1)/2+\nu_k-k)$. Then use a product congruence and ring simplification to match the displayed formula.

---

## D19. `GlobalTheory.CuspRep.Zalg`

Assumptions: full ambient assumptions. The parameters $E$ and $a$ are explicit. Define `Zalg E a` to be the $\mathbb C$-subalgebra of $\operatorname{End}_{\mathbb C}(Sm(E,a))$ generated by all endomorphisms of the form $\operatorname{cap}_\tau(u)$, where $\tau:E\to^+\mathbb C$ and $u:\mathbb C$.

---

## D20. `GlobalTheory.CuspRep.map_qdet`

Assumptions: $a$ is an implicit natural number. Let $A$ and $B$ be types in `Type` with `[Ring A]`, `[Algebra ℂ A]`, `[Ring B]`, `[Algebra ℂ B]`. Let $f:A\to_{\mathbb C} B$ be a $\mathbb C$-algebra homomorphism, let $X:Fin(a)\to Fin(a)\to A$, and let $u:\mathbb C$. Then

$$
f\bigl(\operatorname{qdet}_X(u)\bigr)
=
\operatorname{qdet}_{f\circ X}(u),
$$

where $f\circ X$ means the matrix obtained by applying $f$ entrywise.

Proof: unfold `qdet` and `qminor`. The algebra homomorphism preserves sums, products, integer casts, list products, and if-then-else expressions. Use `Finset.sum_congr` and function extensionality to compare the permutation summands term by term.

---

## D21. `GlobalTheory.CuspRep.qdet_shift`

Assumptions: $a$ is implicit. Let $A$ be a type in `Type` with `[Ring A]` and `[Algebra ℂ A]`. Let $X:Fin(a)\to Fin(a)\to A$, $s,u:\mathbb C$. Then

$$
\operatorname{qdet}_{X+sI}(u)=\operatorname{qdet}_X(u+s),
$$

where $X+sI$ has entries $X_{ij}+s$ on the diagonal and $X_{ij}$ off the diagonal; the scalar $s$ is inserted via the algebra map $\mathbb C\to A$.

Proof: unfold `qdet`, `qminor`, and `Tm`. Apply `Finset.sum_congr` and function extensionality. For each diagonal entry, split on whether the row and column indices agree; use that the algebra map preserves addition and subtraction, then simplify with additive cancellation.

---

## D22. `GlobalTheory.CuspRep.Zalg_stable`

Assumptions: full ambient assumptions. Let $V$ be a $\mathbb C$-submodule of $Sm(E,a)$. Suppose that for every $X:Lie(E,a)$ and every $\varphi\in V$, one has $\operatorname{lie}_{E,a}(X)\varphi\in V$. Let $z\in \operatorname{Zalg}(E,a)$. Then for every $\varphi\in V$, one has $z\varphi\in V$.

Proof: define the subalgebra $S$ of endomorphisms that preserve $V$. The hypothesis on Lie derivatives shows that every `Eop τ i j` lies in $S$, because `Eop` is a linear combination of `lieS` terms and $S$ is closed under scalar multiplication and subtraction. The subalgebra `Zalg` is generated by the `cap τ u`. Expanding `cap` via `qdet` and `qminor` expresses it as a sum over permutations of products of terms that are either scalar multiplications or `Eop` endomorphisms. Since $S$ is closed under sums, products, integer casts, scalar maps, and list products, every generator `cap τ u` lies in $S$. Hence the whole algebra `Zalg` lies in $S$, giving the conclusion.

---

## D23. `GlobalTheory.CuspRep.chiDet`

Assumptions: $E$ has `[Field E]` and `[NumberField E]`; the total-complexity assumption is omitted. The natural number $a$ and the Hecke character $\chi:HChar(E)$ are explicit. Define a monoid hom

$$
\operatorname{chiDet}_a(\chi):GA(E,a)\to \mathbb C^\times
$$

by

$$
g\mapsto \chi(\det g),
$$

where $\det g\in (Ad(E))^\times$ and $\chi$ is viewed as a character on the ideles $Ad(E)^\times$.

---

## D24. `GlobalTheory.CuspRep.chiInf`

Assumptions: full ambient assumptions. For $\chi:HChar(E)$, define

$$
\operatorname{chiInf}(\chi):(Cinf(E))^\times\to \mathbb C^\times
$$

as the composite $\chi\circ \operatorname{infId}_E$, where $\operatorname{infId}_E:(Cinf(E))^\times\to (Ad(E))^\times$ is the map from the reference material.

---

## D25. `GlobalTheory.CuspRep.continuous_chiInf`

Assumptions: full ambient assumptions. For every $\chi:HChar(E)$, the monoid hom `chiInf χ` is continuous.

Proof: $\chi$ has continuous underlying character by definition of `HChar`. Compose it with `continuous_infId E`.

---

## D26. `GlobalTheory.CuspRep.dchi`

Assumptions: full ambient assumptions. For $\chi:HChar(E)$, define

$$
\operatorname{dchi}(\chi)
=
D_{\mathbb R}\bigl(\operatorname{extZero}(\operatorname{chiInf}\chi)\bigr)(1),
$$

a continuous real-linear map $Cinf(E)\to_{\mathbb R}\mathbb C$. Here `extZero` extends the character on units to all of $Cinf(E)$ by zero off the units, and the derivative is taken at the unit $1$ (the constant function $1$).

---

## D27. `GlobalTheory.CuspRep.chiInf_expU`

Assumptions: full ambient assumptions. For $\chi:HChar(E)$ and $z:Cinf(E)$,

$$
\operatorname{chiInf}_\chi(\operatorname{expU}(z))
=
\exp(\operatorname{dchi}_\chi(z)),
$$

where the left-hand side is the complex value of the unit $\operatorname{chiInf}_\chi(\operatorname{expU}(z))$.

Proof: use `exists_lin` for the continuous character `chiInf χ` to obtain a real-linear $L$ such that $\chi(\operatorname{expU}(z))=\exp(L(z))$ for all $z$. The theorem `fderiv_extZero` identifies the derivative `dchi χ` at $1$ with $L$. Substitute this identification.

---

## D28. `GlobalTheory.CuspRep.expo`

Assumptions: full ambient assumptions. For $\chi:HChar(E)$ and $\tau:E\to^+\mathbb C$, define

$$
\operatorname{expo}_\chi(\tau)
=
\frac12\left(
\operatorname{dchi}_\chi(\operatorname{atEmb}_\tau(1))
-
I\,\operatorname{dchi}_\chi(\operatorname{atEmb}_\tau(I))
\right)\in\mathbb C.
$$

---

## D29. `GlobalTheory.CuspRep.chiInf_expU_atEmb`

Assumptions: full ambient assumptions. For $\chi:HChar(E)$, $\tau:E\to^+\mathbb C$, and $z:\mathbb C$,

$$
\operatorname{chiInf}_\chi\bigl(\operatorname{expU}(\operatorname{atEmb}_\tau(z))\bigr)
=
\exp\left(
\operatorname{expo}_\chi(\tau)\,z
+
\operatorname{expo}_\chi(\overline\tau)\,\overline z
\right),
$$

where $\overline\tau$ is `ComplexEmbedding.conjugate τ` and the left side is the complex value of the character on the exponential unit.

Proof: use D27, then rewrite $\operatorname{atEmb}_\tau(z)$ using D6 as a real-linear combination of $\operatorname{atEmb}_\tau(1)$ and $\operatorname{atEmb}_\tau(I)$. Apply real linearity of `dchi`. Use D7 to identify the conjugate-embedding term. Finally reduce the complex-number identity using $I^2=-1$ and the real-imaginary decomposition of $z$.

---

## D30. `GlobalTheory.CuspRep.expo_eq_of_exp`

Assumptions: full ambient assumptions. Let $\chi:HChar(E)$, $\tau:E\to^+\mathbb C$, $p,q:\mathbb C$, and suppose that for all $z:\mathbb C$,

$$
\operatorname{chiInf}_\chi(\operatorname{expU}(\operatorname{atEmb}_\tau(z)))
=
\exp(pz+q\overline z).
$$

Then

$$
\operatorname{expo}_\chi(\tau)=p.
$$

Proof: for each $z$, differentiate the real variable $t\mapsto \operatorname{chiInf}_\chi(\operatorname{expU}(\operatorname{atEmb}_\tau(tz)))$ at $t=0$ in two ways. Using D27 gives $dchi_\chi(\operatorname{atEmb}_\tau(z))$. Using the assumed exponential formula gives $pz+q\overline z$. Thus $dchi_\chi(\operatorname{atEmb}_\tau(z))=pz+q\overline z$ for all $z$. Evaluate at $z=1$ and $z=I$, then solve the two linear equations using $I^2=-1$ to obtain $\operatorname{expo}_\chi(\tau)=p$.

---

## D31. `GlobalTheory.CuspRep.chart_mul_chi`

Assumptions: full ambient assumptions. For $\chi:HChar(E)$, $\varphi:GA(E,a)\to\mathbb C$, and $g:GA(E,a)$, the following equality of functions on $Lie(E,a)$ holds:

$$
\operatorname{chart}\bigl(x\mapsto \varphi(x)\,(\chi(\det x):\mathbb C)\bigr)(g)(y)
=
\operatorname{chart}\varphi(g)(y)\,
(\chi(\det g):\mathbb C)\,
\operatorname{extZero}(\operatorname{chiInf}\chi)\bigl(\det(\operatorname{Matrix.of} y)\bigr),
$$

where units in $\mathbb C^\times$ are coerced to $\mathbb C$.

Proof: use function extensionality at $y$. If `Matrix.of y` is a unit, write $y=\operatorname{toL}(u)$ for some $u\in GL_a(Cinf(E))$. Apply `chart_val` twice, use multiplicativity of `chiDet`, and use `det_infGL` to identify the determinant of the image under `infGL` with the determinant of $u$. Then use `extZero_unit` to replace `extZero(chiInf χ)(det u)` by the character value. If `Matrix.of y` is not a unit, both sides are zero by the definition of `chart`.

---

## D32. `GlobalTheory.CuspRep.contDiffAt_chi_det`

Assumptions: full ambient assumptions. Let $\chi:HChar(E)$, let $x:Lie(E,a)$ be implicit, and suppose $x\in\operatorname{invSet}(E,a)$. Then the function

$$
y\mapsto \operatorname{extZero}(\operatorname{chiInf}\chi)\bigl(\det(\operatorname{Matrix.of} y)\bigr)
$$

is $C^\infty$ at $x$.

Proof: from $x\in\operatorname{invSet}$, the determinant of `Matrix.of x` is a unit. Choose a unit $u$ with `Matrix.of x` equal to the matrix of $u$. Use `contDiffAt_extZero` for the smoothness of `extZero(chiInf χ)` at $u$, and compose it with the smoothness of the determinant map `contDiff_det`.

---

## D33. `GlobalTheory.CuspRep.mul_chi_mem_Sm`

Assumptions: full ambient assumptions. Let $\chi:HChar(E)$, let $\varphi:GA(E,a)\to\mathbb C$ be implicit, and suppose $\varphi\in Sm(E,a)$. Then the function

$$
x\mapsto \varphi(x)\,(\chi(\det x):\mathbb C)
$$

belongs to $Sm(E,a)$.

Proof: for every $g$, use D31 to express the chart of the product. The chart of $\varphi$ is $C^\infty$ on `invSet` by the definition of `Sm`. The remaining factor is constant times $\operatorname{extZero}(\operatorname{chiInf}\chi)(\det(\operatorname{Matrix.of} x))$, which is $C^\infty$ on `invSet` by D32. Products of $C^\infty$ functions are $C^\infty$.

---

## D34. `GlobalTheory.CuspRep.mulChi`

Assumptions: full ambient assumptions. The natural number $a$ is an explicit parameter, and $\chi:HChar(E)$ is explicit. Define a $\mathbb C$-linear equivalence

$$
\operatorname{mulChi}_a(\chi):Sm(E,a)\simeq_{\mathbb C} Sm(E,a)
$$

by sending $\varphi$ to

$$
x\mapsto \varphi(x)\,(\chi(\det x):\mathbb C).
$$

The inverse sends $\varphi$ to

$$
x\mapsto \varphi(x)\,(\chi^{-1}(\det x):\mathbb C).
$$

Addition and scalar multiplication are pointwise. The left and right inverse laws follow from cancellation of a unit and its inverse.

---

## D35. `GlobalTheory.CuspRep.mulChi_apply`

Assumptions: full ambient assumptions. For $\chi:HChar(E)$, $\varphi:Sm(E,a)$, and $g:GA(E,a)$,

$$
(\operatorname{mulChi}_a(\chi)\varphi)(g)
=
\varphi(g)\,(\chi(\det g):\mathbb C).
$$

Proof: this is the definition of the forward map, so it holds by reflexivity.

---

## D36. `GlobalTheory.CuspRep.mulChi_mul`

Assumptions: full ambient assumptions. For $\chi,\chi':HChar(E)$ and $\varphi:Sm(E,a)$,

$$
\operatorname{mulChi}_a(\chi\chi')\varphi
=
\operatorname{mulChi}_a(\chi')\bigl(\operatorname{mulChi}_a(\chi)\varphi\bigr).
$$

Proof: use subtype extensionality and function extensionality. At each point, the identity reduces to associativity of multiplication of complex numbers, after coercing the unit character values to $\mathbb C$.

---

## D37. `GlobalTheory.CuspRep.mulChi_one`

Assumptions: full ambient assumptions. For $\varphi:Sm(E,a)$,

$$
\operatorname{mulChi}_a(1)\varphi=\varphi.
$$

Proof: use subtype extensionality and function extensionality; the character value of the trivial character is $1$, so the pointwise multiplication is by $1$.

---

## D38. `GlobalTheory.CuspRep.rt_mulChi`

Assumptions: full ambient assumptions. For $\chi:HChar(E)$, $h:GA(E,a)$, and $\varphi:Sm(E,a)$,

$$
\operatorname{rt}_{E,a}(h)\bigl(\operatorname{mulChi}_a(\chi)\varphi\bigr)
=
\operatorname{mulChi}_a(\chi)\Bigl(
(\chi(\det h):\mathbb C)\bullet \operatorname{rt}_{E,a}(h)\varphi
\Bigr).
$$

Proof: use subtype extensionality and function extensionality at an arbitrary $g:GA(E,a)$. Unfold `rt_apply` and `mulChi_apply`, use multiplicativity of the character and determinant, and simplify the resulting complex multiplication by associativity and commutativity.

---

## D39. `GlobalTheory.CuspRep.fderiv_det_one`

Assumptions: $E$ has `[Field E]` and `[NumberField E]`; the total-complexity assumption is omitted. For $X:Lie(E,a)$,

$$
D_{\mathbb R}\bigl(x\mapsto \det(\operatorname{Matrix.of} x)\bigr)_{\operatorname{oneL}(E,a)}(X)
=
\operatorname{trace}(\operatorname{Matrix.of} X).
$$

Proof: consider the curve $t\mapsto \operatorname{oneL}(E,a)+tX$ and the determinant along it. Use the smoothness of the determinant to differentiate at $t=0$. Expand

$$
\det(1+tX)=1+t\,\operatorname{trace}(X)+t^2P(t)
$$

using `Matrix.det_one_add_smul`, where $P$ is a polynomial expression in $t$ and $X$. Differentiating at $0$ leaves the trace term.

---

## D40. `GlobalTheory.CuspRep.lie_mulChi`

Assumptions: full ambient assumptions. For $\chi:HChar(E)$, $X:Lie(E,a)$, and $\varphi:Sm(E,a)$,

$$
\operatorname{lie}_{E,a}(X)\bigl(\operatorname{mulChi}_a(\chi)\varphi\bigr)
=
\operatorname{mulChi}_a(\chi)\Bigl(
\operatorname{lie}_{E,a}(X)\varphi
+
\operatorname{dchi}_\chi(\operatorname{trace}(\operatorname{Matrix.of} X))\bullet \varphi
\Bigr).
$$

Proof: use subtype extensionality and function extensionality at $g:GA(E,a)$. Use D31 to rewrite the chart of the multiplied function. Differentiate the product at the identity matrix. The derivative of the first factor is the Lie derivative of $\varphi$. The derivative of the second factor is computed using D39 and the definition of `dchi`. Use $\det(1)=1$, `extZero(chiInf χ)(1)=1`, and `chart φ g (oneL)=φ(g)`, then simplify by ring identities.

---

## D41. `GlobalTheory.CuspRep.Eop_mulChi`

Assumptions: full ambient assumptions. For $\chi:HChar(E)$, $\tau:E\to^+\mathbb C$, $i,j:Fin(a)$, and $\varphi:Sm(E,a)$,

$$
\operatorname{Eop}_\tau(i,j)\bigl(\operatorname{mulChi}_a(\chi)\varphi\bigr)
=
\operatorname{mulChi}_a(\chi)\Bigl(
\operatorname{Eop}_\tau(i,j)\varphi
+
\mathbf 1_{i=j}\operatorname{expo}_\chi(\tau)\bullet\varphi
\Bigr).
$$

Proof: use D40 for the two Lie-derivative terms defining `Eop`. The trace of the matrix unit `Matrix.single i j x` is $x$ when $i=j$ and $0$ otherwise. Substitute the definition of `expo`, collect the two contributions at $1$ and $I$, and simplify using the definition of `Eop`.

---

## D42. `GlobalTheory.CuspRep.cap_mulChi`

Assumptions: full ambient assumptions. For $\chi:HChar(E)$, $\tau:E\to^+\mathbb C$, $u:\mathbb C$, and $\varphi:Sm(E,a)$,

$$
\operatorname{cap}_\tau(u)\bigl(\operatorname{mulChi}_a(\chi)\varphi\bigr)
=
\operatorname{mulChi}_a(\chi)\bigl(
\operatorname{cap}_\tau(u+\operatorname{expo}_\chi(\tau))\varphi
\bigr).
$$

Proof: apply D20 (`map_qdet`) to the algebra equivalence given by conjugation by `mulChi a χ`, to the matrix

$$
(i,j)\mapsto \operatorname{Eop}_\tau(i,j)
+
\mathbf 1_{i=j}\operatorname{expo}_\chi(\tau)
$$

and the parameter $u+(a-1)/2$. D41 shows that conjugation by `mulChi` sends this shifted `Eop` matrix back to the original `Eop` matrix. Then use the shift formula D21 for `qdet` to identify the parameter shift by `expo`.

---

## D43. `GlobalTheory.CuspRep.Phi_mul_transpose`

Assumptions: $R$ is a type in `Type` with `[CommRing R]`; the natural number $a$ is explicit. Let `Phi a R` be the matrix from the reference material with entries

$$
(\operatorname{Phi})_{ij}=
\begin{cases}
(-1)^i,& i+j+1=a,\\
0,& \text{otherwise}.
\end{cases}
$$

Then

$$
\operatorname{Phi}\, \operatorname{Phi}^{T}=1.
$$

Proof: use matrix extensionality at $(i,j)$. In the sum over $k$, the only contributing index is $k=i^{\mathrm{rev}}$, the reverse index. Use `Fin.val_rev` to verify the condition $i+i^{\mathrm{rev}}+1=a$. If $i=j$, the product of signs is $(-1)^i(-1)^i=1$; if $i\ne j$, the corresponding entry of the identity is $0$, and the summand vanishes.

---

## D44. `GlobalTheory.CuspRep.PhiU`

Assumptions: $R$ is a type in `Type` with `[CommRing R]`; $a$ and $R$ are explicit. Define an element

$$
\operatorname{PhiU}_a(R)\in GL_a(R)
$$

whose underlying matrix is `Phi a R` and whose inverse is the transpose of `Phi a R`. The two inverse laws are supplied by D43 and the commutativity of $R$.

---

## D45. `GlobalTheory.CuspRep.thetaGL`

Assumptions: $R$ is a type in `Type` with `[CommRing R]`. The natural number $a$ and ring homomorphism $c:R\to^+R$ are explicit. Define a monoid hom

$$
\operatorname{thetaGL}_a(c):GL_a(R)\to GL_a(R)
$$

by

$$
g\mapsto \operatorname{PhiU}_a(R)\,
\bigl(\operatorname{invT}_a(R)(c(g))\bigr)\,
\operatorname{PhiU}_a(R)^{-1},
$$

where `invT` is the transpose-inverse monoid hom from the reference material and $c(g)$ means applying $c$ entrywise.

---

## D46. `GlobalTheory.CuspRep.thetaGL_val`

Assumptions: $R$ has `[CommRing R]` and `[StarRing R]`; $a$ is implicit and $g:GL_a(R)$ is explicit. Then

$$
(\operatorname{thetaGL}_a(\operatorname{starRingEnd} R)(g))_{\mathrm{val}}
=
\operatorname{Tw.theta}(g_{\mathrm{val}}),
$$

where `Tw.theta` is the reference definition

$$
\theta(g)=\operatorname{Phi}\,(g^{-1})^{\mathrm H}\,\operatorname{Phi}^{T}.
$$

Proof: unfold `thetaGL`, `PhiU`, `invT`, and `Tw.theta`; identify the inverse-transpose operation with the conjugate-transpose operation under `starRingEnd`, and simplify the matrix expression.

---

## D47. `GlobalTheory.CuspRep.det_thetaGL`

Assumptions: $R$ has `[CommRing R]`; $a$ is implicit, $c:R\to^+R$, and $g:GL_a(R)$. Then

$$
\det(\operatorname{thetaGL}_a(c)(g))
=
\bigl(c(\det g)\bigr)^{-1},
$$

as an element of $R^\times$, i.e.

$$
\det(\operatorname{thetaGL}_a(c)(g))
=
\Bigl(\operatorname{Units.map}(c)(\det g)\Bigr)^{-1}.
$$

Proof: unfold `thetaGL` as conjugation by `PhiU` of `invT(map c g)`. The determinant of a conjugate is unchanged, and the determinant of `PhiU` cancels against its inverse. The determinant of `invT(map c g)` is the inverse of the determinant of `map c g`. Use `Matrix.det_transpose`, `RingHom.map_det`, and the fact that the determinant of $g$ times its inverse determinant is $1$.

---

## D48. `GlobalTheory.CuspRep.conjSrc`

Assumptions: $E$ has `[Field E]` and `[NumberField E]`; the total-complexity assumption is omitted. Let $c:E\simeq^+E$ and let $v$ be a height-one place of $\mathcal O_E$. Define

$$
\operatorname{conjSrc}(c,v)
$$

to be the unique height-one place $v'$ satisfying

$$
\operatorname{ConjPl}(c^{\mathrm{symm}}, v, v'),
$$

as supplied by `existsUnique_conjPl`. Equivalently, by `conjPl_symm_iff`, this is the unique $v'$ such that $\operatorname{ConjPl}(c,v',v)$.

---

## D49. `GlobalTheory.CuspRep.conjPl_conjSrc`

Assumptions: $E$ has `[Field E]` and `[NumberField E]`. For $c:E\simeq^+E$ and a height-one place $v$,

$$
\operatorname{ConjPl}(c,\operatorname{conjSrc}(c,v),v).
$$

Proof: by the defining choice of `conjSrc`, one has $\operatorname{ConjPl}(c^{\mathrm{symm}},v,\operatorname{conjSrc}(c,v))$. Apply `conjPl_symm_iff` to convert this to the displayed statement.

---

## D50. `GlobalTheory.CuspRep.eq_conjSrc`

Assumptions: $E$ has `[Field E]` and `[NumberField E]`. Let $c:E\simeq^+E$, $v,v'$ be implicit height-one places, and suppose

$$
\operatorname{ConjPl}(c,v,v').
$$

Then

$$
v=\operatorname{conjSrc}(c,v').
$$

Proof: use uniqueness in `existsUnique_conjPl` for $c^{\mathrm{symm}}$ and $v'$. The hypothesis $\operatorname{ConjPl}(c,v,v')$ is equivalent by symmetry to $\operatorname{ConjPl}(c^{\mathrm{symm}},v',v)$. D49 gives $\operatorname{ConjPl}(c,\operatorname{conjSrc}(c,v'),v')$, equivalent by symmetry to $\operatorname{ConjPl}(c^{\mathrm{symm}},v',\operatorname{conjSrc}(c,v'))$. Uniqueness gives $v=\operatorname{conjSrc}(c,v')$.

---

## D51. `GlobalTheory.CuspRep.conjSrc_injective`

Assumptions: $E$ has `[Field E]` and `[NumberField E]`. For every $c:E\simeq^+E$, the map

$$
v\mapsto \operatorname{conjSrc}(c,v)
$$

is injective.

Proof: suppose $\operatorname{conjSrc}(c,x)=\operatorname{conjSrc}(c,y)$. Use uniqueness in `existsUnique_conjPl` for $c$ and the place $\operatorname{conjSrc}(c,x)$. Both $x$ and $y$ satisfy the relevant conjugate-place relation by D49 and the assumed equality; uniqueness gives $x=y$.

---

## D52. `GlobalTheory.CuspRep.conjLoc`

Assumptions: $E$ has `[Field E]` and `[NumberField E]`. Let $c:E\simeq^+E$ and let $v$ be a height-one place. Define a ring hom

$$
\operatorname{conjLoc}(c,v):
E_{\operatorname{conjSrc}(c,v)}\to E_v
$$

between the corresponding adic completions. It is chosen using `exists_finCompl_map` applied to $c$ and the conjugate-place relation D49. Its properties are stated in D53.

---

## D53. `GlobalTheory.CuspRep.conjLoc_spec`

Assumptions: $E$ has `[Field E]` and `[NumberField E]`. For $c:E\simeq^+E$ and a height-one place $v$, the map $\operatorname{conjLoc}(c,v)$ satisfies:
1. it is continuous;
2. for every $k:E$,

$$
\operatorname{conjLoc}(c,v)\bigl(\operatorname{algebraMap}_{E,E_{\operatorname{conjSrc}(c,v)}}(k)\bigr)
=
\operatorname{algebraMap}_{E,E_v}(c(k));
$$

3. for every $x:E_{\operatorname{conjSrc}(c,v)}$,

$$
\operatorname{Valued.v}_v(\operatorname{conjLoc}(c,v)(x))
=
\operatorname{Valued.v}_{\operatorname{conjSrc}(c,v)}(x).
$$

In words, it is continuous, agrees with $c$ on the embedded number field, and preserves the valuation.

Proof: this is the `choose_spec` property of the map chosen by `exists_finCompl_map` in D52.

---

## D54. `GlobalTheory.CuspRep.conjFin`

Assumptions: $E$ has `[Field E]` and `[NumberField E]`. For $c:E\simeq^+E$, define a ring hom

$$
\operatorname{conjFin}(c):Af(E)\to Af(E)
$$

on finite adeles. It is induced by the permutation $v\mapsto\operatorname{conjSrc}(c,v)$ of finite places and the local ring homomorphisms $\operatorname{conjLoc}(c,v)$. Concretely, the component at $v$ of $\operatorname{conjFin}(c)(x)$ is

$$
\operatorname{conjLoc}(c,v)\bigl(x_{\operatorname{conjSrc}(c,v)}\bigr).
$$

Well-definedness uses the injectivity of `conjSrc` (D51) and the valuation-preservation part of D53.

---

## D55. `GlobalTheory.CuspRep.pLoc_conjFin`

Assumptions: $E$ has `[Field E]` and `[NumberField E]`. For $c:E\simeq^+E$, $x:Af(E)$, and a height-one place $v$,

$$
\operatorname{pLoc}_v(\operatorname{conjFin}(c)(x))
=
\operatorname{conjLoc}(c,v)\bigl(
\operatorname{pLoc}_{\operatorname{conjSrc}(c,v)}(x)
\bigr).
$$

Proof: this is the defining component formula for the restricted-product map `conjFin`, so it holds by reflexivity.

---

## D56. `GlobalTheory.CuspRep.conjFin_algebraMap`

Assumptions: $E$ has `[Field E]` and `[NumberField E]`. For $c:E\simeq^+E$ and $k:E$,

$$
\operatorname{conjFin}(c)\bigl(\operatorname{algebraMap}_{E,Af(E)}(k)\bigr)
=
\operatorname{algebraMap}_{E,Af(E)}(c(k)).
$$

Proof: use extensionality for finite adeles. At each finite place $v$, compare the components using D55 and the agreement property in D53: $\operatorname{conjLoc}(c,v)$ sends the embedded $k$ at $\operatorname{conjSrc}(c,v)$ to the embedded $c(k)$ at $v$.

---

## D57. `GlobalTheory.CuspRep.continuous_conjFin`

Assumptions: $E$ has `[Field E]` and `[NumberField E]`. For every $c:E\simeq^+E$, the ring hom `conjFin c` is continuous.

Proof: use the continuity criterion for maps of restricted products, `RestrictedProduct.mapAlong_continuous`. The local maps `conjLoc c v` are continuous by D53, and the valuation compatibility needed for the restricted-product topology is also supplied by D53.

---

## D58. `GlobalTheory.CuspRep.pInf_complexConj`

Assumptions: $E$ is a type in `Type` with `[Field E]`, `[NumberField E]`, and `[IsCMField E]`. Let $x:E$. Then

$$
\operatorname{pInf}_E\bigl(\operatorname{algebraMap}_{E,Ad(E)}
(\operatorname{IsCMField.complexConj}_E(x))\bigr)
=
\overline{\operatorname{pInf}_E\bigl(\operatorname{algebraMap}_{E,Ad(E)}(x)\bigr)},
$$

where the bar on the right is pointwise complex conjugation on $Cinf(E)$.

Proof: use function extensionality at an infinite place $w$. Apply `Pi.star_apply`, then rewrite both sides with `pInf_algebraMap`. The desired identity becomes

$$
w(\operatorname{complexConj}_E(x))=\overline{w(x)},
$$

which is exactly `IsCMField.complexEmbedding_complexConj`.
