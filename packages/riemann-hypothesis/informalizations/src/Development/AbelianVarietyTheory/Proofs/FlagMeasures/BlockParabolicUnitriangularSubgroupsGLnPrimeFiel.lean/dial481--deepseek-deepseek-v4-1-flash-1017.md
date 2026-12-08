---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/BlockParabolicUnitriangularSubgroupsGLnPrimeFiel.lean"
declarations: ["GlobalTheory.GLm.ParBasic.tl_apply", "GlobalTheory.GLm.ParBasic.br_apply", "GlobalTheory.GLm.ParBasic.ur", "GlobalTheory.GLm.ParBasic.inPar_iff", "GlobalTheory.GLm.ParBasic.isUnit_blocks", "GlobalTheory.GLm.ParBasic.blocks_mul", "GlobalTheory.GLm.ParBasic.exists_subgroup", "GlobalTheory.GLm.ParBasic.inPar_one", "GlobalTheory.GLm.ParBasic.toG_val", "GlobalTheory.GLm.ParBasic.isUniUp_one", "GlobalTheory.GLm.ParBasic.isUniUp_mul"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "90647810bccb0e0a38402828208626123f805b72006944abc85fee531f645acb", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 23, "undecided": 12, "verified": 11, "wrong": 0}
---

# Setting

The module is in namespace `GlobalTheory.GLm.ParBasic`. It opens `Polynomial`, `Formalism.MainNotions.ArithmeticCylinders`, `GlobalTheory.GLq`, and `GlobalTheory.GLm`, and it uses `open scoped Classical`.

Throughout D1–D15 and D17–D22, `g` is an implicit natural number with the instance assumption `[Fact g.Prime]`; `a` and `b` are implicit natural numbers. D16 does not use these ambient variables. D23 quantifies its own explicit `g` with a prime assumption and explicit `a,b,n`.

I write `Mt g n` for `GlobalTheory.GLq.Mt g n`, the type of `n × n` matrices over `ZMod g`, and `Gn g n` for `GlobalTheory.GLq.Gn g n`, the general linear group of such matrices. These are as in the reference material. All types appearing are ordinary types in `Type`; in D16 the group type `G` is explicitly required to lie in `Type` (universe 0). No declaration is marked noncomputable; the two definitions are computable.

---

D1. `GlobalTheory.GLm.ParBasic.tl_apply`

For the ambient implicit prime `g` and implicit natural numbers `a,b`, let `M : Mt g (a+b)` and let `i,j : Fin a`. Then

$$
\operatorname{tl}_a(M)(i,j)=M(\operatorname{castAdd}_b(i),\operatorname{castAdd}_b(j)).
$$

Here `castAdd_b i` and `castAdd_b j` are the first-block indices in `Fin (a+b)` corresponding to `i,j`.

Proof: one checks that both underlying natural indices are less than `a+b`. Unfolding `tl` and `entN`, the conditional defining `entN` becomes true on both sides, and the two sides are the same matrix entry.

---

D2. `GlobalTheory.GLm.ParBasic.br_apply`

For the ambient implicit prime `g` and implicit natural numbers `a,b`, let `M : Mt g (a+b)` and let `i,j : Fin b`. Then

$$
\operatorname{br}_{a,b}(M)(i,j)=M(\operatorname{natAdd}_a(i),\operatorname{natAdd}_a(j)).
$$

Here `natAdd_a i` and `natAdd_a j` are the second-block indices in `Fin (a+b)` corresponding to `i,j`.

Proof: both indices `a+i` and `a+j` are less than `a+b`. Unfolding `br` and `entN`, the defining conditional is true on both sides, and the entries agree.

---

D3. `GlobalTheory.GLm.ParBasic.blkM`

The ambient data are implicit `g` with the prime assumption and implicit `a,b : ℕ`. The definition has explicit parameters

$$
A : Mt g a,\qquad B : \operatorname{Matrix}(\operatorname{Fin} a)(\operatorname{Fin} b)(\mathbb Z/g\mathbb Z),\qquad D : Mt g b.
$$

It produces a matrix `blkM A B D : Mt g (a+b)`.

Mathematically, this is the block matrix

$$
\begin{pmatrix}
A & B\\
0 & D
\end{pmatrix}
$$

where the zero block is the zero `b × a` matrix over `ZMod g`. More precisely, one forms the block matrix indexed by `Fin a ⊕ Fin b` with blocks `A,B,0,D`, and reindexes rows and columns by the inverse of the canonical equivalence between `Fin a ⊕ Fin b` and `Fin (a+b)`, so that the first `a` indices correspond to the `A,B` rows and the last `b` indices to the `0,D` rows.

---

D4. `GlobalTheory.GLm.ParBasic.ur`

The ambient implicit data are `g` with the prime assumption. The definition has explicit natural parameters `a,b : ℕ` and explicit

$$
M : Mt g (a+b).
$$

It returns an `a × b` matrix over `ZMod g`, denoted `ur a b M`, whose entry at `(i,j)`, with `i : Fin a` and `j : Fin b`, is

$$
M(\operatorname{castAdd}_b(i),\operatorname{natAdd}_a(j)).
$$

Thus `ur a b M` is the upper-right block of `M`.

---

D5. `GlobalTheory.GLm.ParBasic.tl_blkM`

For the ambient implicit prime `g` and implicit `a,b`, and for explicit

$$
A : Mt g a,\qquad B : \operatorname{Matrix}(\operatorname{Fin} a)(\operatorname{Fin} b)(\mathbb Z/g\mathbb Z),\qquad D : Mt g b,
$$

one has

$$
\operatorname{tl}_a(\operatorname{blkM} A B D)=A.
$$

Proof: extend matrices entrywise. By D1, an entry of the left side is an entry of the block matrix `blkM A B D` in the first-block rows and first-block columns. By the definition of `blkM`, that block is exactly `A`.

---

D6. `GlobalTheory.GLm.ParBasic.br_blkM`

For the same explicit parameters `A,B,D`, one has

$$
\operatorname{br}_{a,b}(\operatorname{blkM} A B D)=D.
$$

Proof: extend matrices entrywise. By D2, an entry of the left side is an entry of `blkM A B D` in the second-block rows and second-block columns. By the definition of `blkM`, that block is exactly `D`.

---

D7. `GlobalTheory.GLm.ParBasic.ur_blkM`

For the same explicit parameters `A,B,D`, one has

$$
\operatorname{ur}_{a,b}(\operatorname{blkM} A B D)=B.
$$

Proof: extend matrices entrywise. By D4, the entry of the left side is the upper-right block entry of `blkM A B D`, which is exactly the corresponding entry of `B`.

---

D8. `GlobalTheory.GLm.ParBasic.inPar_iff`

For the ambient implicit prime `g` and implicit `a,b`, let `M : Mt g (a+b)`. Then

$$
\operatorname{InPar}_a(M)
$$

holds if and only if for every `i : Fin b` and every `j : Fin a`,

$$
M(\operatorname{natAdd}_a(i),\operatorname{castAdd}_b(j))=0.
$$

Equivalently, the lower-left `b × a` block of `M` is zero.

Proof: for the forward implication, apply the defining condition of `InPar` to the row `a+i`, which satisfies `a ≤ a+i`, and the column `j`, which satisfies `j < a`. For the reverse implication, suppose all entries in the lower-left block vanish. Given any row `r` and column `c` of `M` with `c < a` and `a ≤ r`, write `r = a+i` with `i : Fin b` and take `j = c : Fin a`; the assumed vanishing gives the required entry zero.

---

D9. `GlobalTheory.GLm.ParBasic.inPar_blkM`

For the ambient implicit prime `g` and implicit `a,b`, and explicit `A,B,D` as in D3, one has

$$
\operatorname{InPar}_a(\operatorname{blkM} A B D).
$$

Proof: rewrite using D8. The lower-left block of `blkM A B D` is the explicitly inserted zero block, so all required entries vanish.

---

D10. `GlobalTheory.GLm.ParBasic.blkM_eq`

For the ambient implicit prime `g` and implicit `a,b`, let `M : Mt g (a+b)` be implicit and let `h : InPar_a(M)` be explicit. Then

$$
\operatorname{blkM}\bigl(\operatorname{tl}_a(M)\bigr)
 \bigl(\operatorname{ur}_{a,b}(M)\bigr)
 \bigl(\operatorname{br}_{a,b}(M)\bigr)=M.
$$

Thus, if the lower-left block of `M` is zero, then `M` is reconstructed from its upper-left, upper-right, and lower-right blocks.

Proof: use D8 to know that the lower-left entries of `M` vanish. Extend matrices entrywise and split the row and column indices into the first `a` indices and the last `b` indices. In the four resulting cases, use D1 for the upper-left block, the definition of `ur` for the upper-right block, D2 for the lower-right block, and the lower-left vanishing from `h` for the lower-left block.

---

D11. `GlobalTheory.GLm.ParBasic.det_blkM`

For the ambient implicit prime `g` and implicit `a,b`, and explicit `A,B,D` as in D3,

$$
\det(\operatorname{blkM} A B D)=\det(A)\det(D)
$$

in `ZMod g`.

Proof: reindexing rows and columns by an equivalence does not change the determinant, so the determinant of `blkM A B D` is the determinant of the block matrix with blocks `A,B,0,D`. For an upper triangular block matrix with zero lower-left block, the determinant is the product of the determinants of the diagonal blocks. The proof uses the Mathlib results `Matrix.det_submatrix_equiv_self` and `Matrix.det_fromBlocks_zero₂₁`.

---

D12. `GlobalTheory.GLm.ParBasic.isUnit_blkM`

For the ambient implicit prime `g` and implicit `a,b`, and explicit `A,B,D` as in D3,

$$
\operatorname{IsUnit}(\operatorname{blkM} A B D)
\iff
\operatorname{IsUnit}(A)\ \text{and}\ \operatorname{IsUnit}(D).
$$

Here `IsUnit` is the unit predicate in the matrix monoid.

Proof: over a commutative ring, a matrix is a unit if and only if its determinant is a unit. By D11,

$$
\det(\operatorname{blkM} A B D)=\det(A)\det(D).
$$

A product is a unit if and only if both factors are units, so the claimed equivalence follows. The proof uses `Matrix.isUnit_iff_isUnit_det`, D11, and `IsUnit.mul_iff`.

---

D13. `GlobalTheory.GLm.ParBasic.blkM_mul`

For the ambient implicit prime `g` and implicit `a,b`, let

$$
A,A' : Mt g a,\qquad
B,B' : \operatorname{Matrix}(\operatorname{Fin} a)(\operatorname{Fin} b)(\mathbb Z/g\mathbb Z),\qquad
D,D' : Mt g b.
$$

Then

$$
\operatorname{blkM} A B D \cdot \operatorname{blkM} A' B' D'
=
\operatorname{blkM}\bigl(A A'\bigr)\bigl(A B' + B D'\bigr)\bigl(D D'\bigr).
$$

This is the usual multiplication formula for block matrices of the form
$\begin{pmatrix}A&B\\0&D\end{pmatrix}$.

Proof: unfold `blkM`, use compatibility of matrix submatrix with multiplication, and use the block multiplication formula for `Matrix.fromBlocks`. The four blocks multiply as

$$
\begin{pmatrix}A&B\\0&D\end{pmatrix}
\begin{pmatrix}A'&B'\\0&D'\end{pmatrix}
=
\begin{pmatrix}
AA'&AB'+BD'\\
0&DD'
\end{pmatrix}.
$$

---

D14. `GlobalTheory.GLm.ParBasic.isUnit_blocks`

For the ambient implicit prime `g` and implicit `a,b`, let

$$
x : Gn g (a+b)
$$

and let `h : InPar_a(x)` where `x` is viewed as a matrix. Then

$$
\operatorname{IsUnit}\bigl(\operatorname{tl}_a(x)\bigr)
\quad\text{and}\quad
\operatorname{IsUnit}\bigl(\operatorname{br}_{a,b}(x)\bigr).
$$

That is, the upper-left and lower-right blocks of a unit matrix whose lower-left block is zero are themselves unit matrices.

Proof: by D12,

$$
\operatorname{IsUnit}(\operatorname{blkM}(\operatorname{tl}_a x)(\operatorname{ur}_{a,b}x)(\operatorname{br}_{a,b}x))
\iff
\operatorname{IsUnit}(\operatorname{tl}_a x)\wedge \operatorname{IsUnit}(\operatorname{br}_{a,b}x).
$$

By D10 with `h`, the displayed block matrix equals the underlying matrix of `x`. Since `x` is an element of the general linear group, its underlying matrix is a unit. Hence both blocks are units.

---

D15. `GlobalTheory.GLm.ParBasic.blocks_mul`

For the ambient implicit prime `g` and implicit `a,b`, let `x,y : Mt g (a+b)` and assume

$$
h_x : \operatorname{InPar}_a(x),\qquad h_y : \operatorname{InPar}_a(y).
$$

Then

$$
\operatorname{InPar}_a(xy)
$$

and

$$
\operatorname{tl}_a(xy)=\operatorname{tl}_a(x)\operatorname{tl}_a(y),
\qquad
\operatorname{br}_{a,b}(xy)=\operatorname{br}_{a,b}(x)\operatorname{br}_{a,b}(y).
$$

Thus the class of matrices with zero lower-left block is closed under multiplication, and the upper-left and lower-right block maps are multiplicative on this class.

Proof: apply D13 to the block decompositions of `x` and `y` from D10, using `h_x` and `h_y`. After substituting those decompositions, the product is the block matrix

$$
\operatorname{blkM}\bigl(\operatorname{tl}_a x\,\operatorname{tl}_a y\bigr)
\bigl(\operatorname{tl}_a x\,\operatorname{ur}_{a,b}y+\operatorname{ur}_{a,b}x\,\operatorname{br}_{a,b}y\bigr)
\bigl(\operatorname{br}_{a,b}x\,\operatorname{br}_{a,b}y\bigr).
$$

D9 gives the `InPar` conclusion, D5 gives the `tl` equality, and D6 gives the `br` equality.

---

D16. `GlobalTheory.GLm.ParBasic.exists_subgroup`

Let `G` be a type in `Type` (universe 0) with a group structure and a `Finite G` assumption. Let

$$
p : G \to \mathrm{Prop}
$$

be explicit, let `h₁ : p(1)` be explicit, and let

$$
h_m : \forall x\,y,\ p(x)\to p(y)\to p(xy)
$$

be explicit. Then there exists a subgroup `P` of `G` such that for every `x : G`,

$$
x\in P \iff p(x).
$$

No inverse-closure assumption on `p` is required; finiteness supplies it.

Proof: first prove by induction on `k : ℕ` that if `p(x)`, then `p(x^k)` for every `k`; the base case is `h₁`, and the successor case uses `h_m`. Define the subgroup with carrier `{x | p(x)}`. Multiplication closure is `h_m`, and `1 ∈ P` is `h₁`. For inverse closure, use finiteness: the order of `x` is positive and `x^(orderOf x)=1`. Hence

$$
x^{-1}=x^{\operatorname{orderOf}(x)-1},
$$

so power preservation gives `p(x^{-1})`. Membership in the constructed subgroup is then equivalent to `p(x)` by definition.

---

D17. `GlobalTheory.GLm.ParBasic.inPar_one`

For the ambient implicit prime `g`, and for explicit natural numbers `a,n : ℕ`, the identity matrix `1 : Mt g n` satisfies

$$
\operatorname{InPar}_a(1).
$$

Proof: let `i,j : Fin n` and assume `j < a ≤ i`. Then `i ≠ j`, so the identity matrix entry at `(i,j)` is zero. The proof uses `Matrix.one_apply_ne` together with the inequality `j < i` obtained from `j < a ≤ i`.

---

D18. `GlobalTheory.GLm.ParBasic.card_fibre`

For the ambient implicit prime `g` and implicit `a,b`, let

$$
h_1 : Gn g a,\qquad h_2 : Gn g b
$$

be explicit. The number of elements

$$
x : Gn g (a+b)
$$

such that

$$
\operatorname{InPar}_a(x),\qquad
\operatorname{tl}_a(x)=(h_1 : Mt g a),\qquad
\operatorname{br}_{a,b}(x)=(h_2 : Mt g b)
$$

is

$$
g^{a b}.
$$

Here `x` is viewed as a matrix when applying `InPar`, `tl`, and `br`, and `h₁,h₂` are viewed as matrices on the right sides.

Proof: the set of all `a × b` matrices over `ZMod g` has cardinality `g^(a*b)`, because it is the type of functions from `Fin a × Fin b` to `ZMod g`. Define a map from the filtered set to this matrix set by

$$
x \mapsto \operatorname{ur}_{a,b}(x).
$$

This map is bijective. Injectivity uses D10: if two elements have the same upper-right block and both have the same prescribed upper-left and lower-right blocks, then both are reconstructed by `blkM` from those three blocks, hence are equal. Surjectivity uses D12: for any `a × b` matrix `B`, the block matrix `blkM h₁ B h₂` is a unit matrix because `h₁` and `h₂` are units. Let `x` be the corresponding element of `Gn g (a+b)`. D9 gives `InPar_a(x)`, D5 gives its upper-left block `h₁`, D6 gives its lower-right block `h₂`, and D7 gives its upper-right block `B`. Thus the fibre has cardinality `g^(a*b)`.

---

D19. `GlobalTheory.GLm.ParBasic.toG_val`

For the ambient implicit prime `g`, let `n : ℕ` and `M : Mt g n` be implicit, and let `h : IsUnit(M)` be explicit. Then

$$
(\operatorname{toG} M).\mathrm{val}=M.
$$

That is, when `M` is a unit, the group element chosen by `toG M` has underlying matrix exactly `M`.

Proof: unfold `toG`. Since the proof `h` is available, the defining conditional takes the branch returning the unit `h.unit`; the underlying matrix of this unit is `M` by `IsUnit.unit_spec`.

---

D20. `GlobalTheory.GLm.ParBasic.card_par`

For the ambient implicit prime `g` and implicit `a,b`, the number of elements

$$
x : Gn g (a+b)
$$

such that

$$
\operatorname{InPar}_a(x)
$$

is

$$
\#(Gn g a)\cdot \#(Gn g b)\cdot g^{a b}.
$$

Here `x` is viewed as a matrix in the condition.

Proof: decompose the filtered set by the map

$$
x \mapsto \bigl(\operatorname{toG}(\operatorname{tl}_a(x)),\operatorname{toG}(\operatorname{br}_{a,b}(x))\bigr)
$$

with values in `Gn g a × Gn g b`. For `x` satisfying `InPar_a(x)`, D14 shows that its upper-left and lower-right blocks are units, so `toG` applies. The fibre over a pair `(h₁,h₂)` is exactly the set counted in D18: by D19, the equalities after applying `toG` are equivalent to the matrix equalities `tl_a(x)=h₁` and `br_{a,b}(x)=h₂`. By D18 every fibre has cardinality `g^(a*b)`. There are `#(Gn g a)·#(Gn g b)` pairs, so summing over fibres gives the stated product.

---

D21. `GlobalTheory.GLm.ParBasic.isUniUp_one`

For the ambient implicit prime `g`, and for explicit `n : ℕ`, the identity matrix `1 : Mt g n` satisfies

$$
\operatorname{IsUniUp}(1).
$$

Proof: use the defining conditions of `IsUniUp` (from the reference material). For indices `i,j`, if `j < i`, then `i ≠ j`, so the identity entry is zero. If `i = j`, substituting the equality into the identity matrix gives entry one.

---

D22. `GlobalTheory.GLm.ParBasic.isUniUp_mul`

For the ambient implicit prime `g`, let `n : ℕ` be implicit. For explicit matrices `x,y : Mt g n`, assume

$$
h_x : \operatorname{IsUniUp}(x),\qquad h_y : \operatorname{IsUniUp}(y).
$$

Then

$$
\operatorname{IsUniUp}(xy).
$$

Thus upper unitriangular matrices are closed under multiplication.

Proof: fix row `i` and column `j`. For the lower-triangular vanishing condition, suppose `j < i`. The entry of `xy` is the sum over `k` of `x(i,k)y(k,j)`. For each `k`, either `k < i`, in which case `x(i,k)=0` by `h_x`, or `i ≤ k`, hence `j < k`, in which case `y(k,j)=0` by `h_y`. Every summand is zero. For the diagonal condition, compute the `(i,i)` entry as a sum over `k`. Terms with `k < i` vanish by `h_x`, terms with `i < k` vanish by `h_y`, and the remaining term `k=i` is `x(i,i)y(i,i)=1·1=1`.

---

D23. `GlobalTheory.GLm.ParBasic.par_basic`

This theorem explicitly quantifies over a natural number `g` with the instance assumption that `g` is prime, explicit natural numbers `a,b,n`, and an explicit hypothesis

$$
n=a+b.
$$

Under that hypothesis, it asserts the conjunction of the following six statements.

1. There exists a subgroup `P` of `Gn g n` such that for every `x : Gn g n`,
   

$$
x\in P \iff \operatorname{InPar}_a(x),
$$

   where `x` is viewed as a matrix.

2. There exists a subgroup `U` of `Gn g n` such that for every `x : Gn g n`,
   

$$
x\in U \iff \operatorname{IsUniUp}(x),
$$

   where `x` is viewed as a matrix.

3. For every `x : Gn g n`, if `InPar_a(x)` holds, then
   

$$
\operatorname{IsUnit}(\operatorname{tl}_a(x))
   \quad\text{and}\quad
   \operatorname{IsUnit}(\operatorname{br}_{a,b}(x)).
$$

4. For all matrices `x,y : Mt g n`, if `InPar_a(x)` and `InPar_a(y)`, then
   

$$
\operatorname{tl}_a(xy)=\operatorname{tl}_a(x)\operatorname{tl}_a(y)
$$

   and
   

$$
\operatorname{br}_{a,b}(xy)=\operatorname{br}_{a,b}(x)\operatorname{br}_{a,b}(y).
$$

   This statement does not itself assert that `xy` satisfies `InPar_a`.

5. For all `h_1 : Gn g a` and `h_2 : Gn g b`, the number of `x : Gn g n` satisfying
   

$$
\operatorname{InPar}_a(x),\qquad
   \operatorname{tl}_a(x)=(h_1 : Mt g a),\qquad
   \operatorname{br}_{a,b}(x)=(h_2 : Mt g b)
$$

   is
   

$$
g^{a b}.
$$

6. The number of `x : Gn g n` satisfying `InPar_a(x)` is
   

$$
\#(Gn g a)\cdot \#(Gn g b)\cdot g^{a b}.
$$

Proof: introduce `g`, its prime assumption, `a,b,n`, and the hypothesis `n=a+b`, then substitute `n=a+b`. The six conjuncts are supplied by earlier results in order:
1. Apply D16 to the predicate `InPar_a` on `Gn g (a+b)`. The identity satisfies it by D17, and closure under multiplication is the first component of D15.
2. Apply D16 to the predicate `IsUniUp`. The identity satisfies it by D21, and closure under multiplication is D22.
3. This is exactly D14.
4. This is the second component of D15, dropping the `InPar` part of its conclusion.
5. This is exactly D18.
6. This is exactly D20.
