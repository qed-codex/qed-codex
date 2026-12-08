---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraInductionRestrictionIsClassFunction.lean"
declarations: ["GlobalTheory.GLq.HcClass.hcT_isClass", "GlobalTheory.GLq.HcClass.conj_blk", "GlobalTheory.GLq.HcClass.blkM_one", "GlobalTheory.GLq.HcClass.dg", "GlobalTheory.GLq.HcClass.dg_mul", "GlobalTheory.GLq.HcClass.dg_one", "GlobalTheory.GLq.HcClass.dg_inv", "GlobalTheory.GLq.HcClass.Cnd", "GlobalTheory.GLq.HcClass.cnd_conj", "GlobalTheory.GLq.HcClass.cnd_iff", "GlobalTheory.GLq.HcClass.res_conj", "GlobalTheory.GLq.HcClass.hc_class"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3c61e88daee75336aa87911745d23d29cb61d13301a7848fedec03711e712d97", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 0, "verified": 12, "wrong": 0}
---

# Setting

The module works in the namespace `GlobalTheory.GLq.HcClass`. For D1 through D11, there is an implicit natural number `g` satisfying that `g` is prime, and for D2 through D11 there are also implicit natural numbers `a` and `b`. D12 quantifies `g`, its primality assumption, and `a`, `b`, `n` explicitly.

The relevant matrix group and matrix monoid are denoted `Gn g n` and `Mt g n`; both are types in `Type`, not in a higher universe. `Gn g n` is the group of invertible `n` by `n` matrices over `ZMod g`, and `Mt g n` is the monoid of all such matrices. An element of `Gn g n` is silently coerced to its underlying element of `Mt g n`. The coefficient field is the complex numbers `ℂ`. The symbol `1` denotes the identity of the relevant group or monoid, and a `0` inside `blkM` denotes the zero rectangular matrix of the appropriate shape.

The module uses the imported notions `InPar`, `tl`, `br`, `blkM`, `hcT`, `res`, and `IsClass`. The module itself introduces no noncomputable definitions. All definitions and theorems below are as stated over these ambient data.

---

## D1. `GlobalTheory.GLq.HcClass.hcT_isClass`

Let `g` be prime. Let `a`, `b`, `n` be natural numbers, and let

$$
\Phi : Gn\,g\,a \to Gn\,g\,b \to \mathbb C
$$

be a two-variable function. Then the function

$$
hcT\,a\,b\,\Phi\,n : Gn\,g\,n \to \mathbb C
$$

is a class function on `Gn g n`. Equivalently, for all `x` and `w` in `Gn g n`,

$$
hcT\,a\,b\,\Phi\,n\,(w x w^{-1})
=
hcT\,a\,b\,\Phi\,n\,(x).
$$

The proof unfolds `hcT`. The scalar coefficient depending on the cardinality is unchanged. The finite sum over `Gn g n` is reindexed by the bijection sending `y` to `w^{-1}y`. For the summand, one uses the group identity

$$
((w^{-1}y)^{-1}\,x\,(w^{-1}y))
=
y^{-1}\,(w x w^{-1})\,y,
$$

so the reindexed summand for `wxw^{-1}` is exactly the original summand for `x`. Hence the sums agree.

---

## D2. `GlobalTheory.GLq.HcClass.conj_blk`

Let `g` be prime, and let `a` and `b` be natural numbers. Let
`P` and `P'` be elements of `Mt g a`, let `Q` and `Q'` be elements of `Mt g b`, let `M` be an element of `Mt g (a+b)`, and assume

$$
\operatorname{InPar}(a,M).
$$

Then

$$
\operatorname{InPar}\!\left(a,\;
\operatorname{blkM}(P,0,Q)\cdot M\cdot \operatorname{blkM}(P',0,Q')
\right),
$$

and

$$
\operatorname{tl}\!\left(a,\;
\operatorname{blkM}(P,0,Q)\cdot M\cdot \operatorname{blkM}(P',0,Q')
\right)
=
P\cdot \operatorname{tl}(a,M)\cdot P',
$$

and

$$
\operatorname{br}\!\left(a,b,\;
\operatorname{blkM}(P,0,Q)\cdot M\cdot \operatorname{blkM}(P',0,Q')
\right)
=
Q\cdot \operatorname{br}(a,b,M)\cdot Q'.
$$

The proof first rewrites `M` using the imported equality `blkM_eq` applied to the hypothesis `InPar a M`. Thus `M` is replaced by the block matrix built from its `tl`, `ur`, and `br` blocks. Then the imported multiplication formula `blkM_mul` is applied twice to multiply the three block matrices. The upper-left and lower-right blocks are read off by `tl_blkM` and `br_blkM`, which yields the displayed identities. The parabolic condition for the resulting matrix is supplied by `inPar_blkM`.

---

## D3. `GlobalTheory.GLq.HcClass.blkM_one`

Let `g` be prime, and let `a` and `b` be natural numbers. Then

$$
\operatorname{blkM}\!\left(1_{Mt(g,a)},\,0,\,1_{Mt(g,b)}\right)
=
1_{Mt(g,a+b)}.
$$

Here `0` denotes the zero matrix with `a` rows and `b` columns.

The proof unfolds `blkM` and uses the imported matrix identity `Matrix.fromBlocks_one`. It then applies `Matrix.submatrix_one_equiv` to identify the reindexed identity matrix with the identity matrix on `Fin (a+b)`.

---

## D4. `GlobalTheory.GLq.HcClass.dg`

Let `g` be prime, and let `a` and `b` be natural numbers. For

$$
u : Gn\,g\,a,\qquad v : Gn\,g\,b,
$$

the definition constructs an element

$$
dg(u,v) : Gn\,g\,(a+b).
$$

Its underlying matrix is

$$
\operatorname{blkM}(u,0,v),
$$

with upper-left block `u`, upper-right block `0`, lower-left block `0`, and lower-right block `v`. Its inverse underlying matrix is

$$
\operatorname{blkM}(u^{-1},0,v^{-1}).
$$

The inverse-law fields are verified by multiplying the proposed matrix and inverse using `blkM_mul` and then simplifying with D3 `blkM_one`. Both products reduce to

$$
\operatorname{blkM}(u u^{-1},0,v v^{-1})
=
\operatorname{blkM}(1,0,1)
=
1.
$$

---

## D5. `GlobalTheory.GLq.HcClass.dg_mul`

Let `g` be prime, and let `a` and `b` be natural numbers. For

$$
u,u' : Gn\,g\,a,\qquad v,v' : Gn\,g\,b,
$$

one has

$$
dg(u,v)\cdot dg(u',v')
=
dg(u u',\,v v').
$$

The proof compares underlying matrices. By `blkM_mul`, the product of the matrices
`blkM(u,0,v)` and `blkM(u',0,v')` has diagonal blocks `u u'` and `v v'`, while the upper-right block is

$$
u\cdot 0 + 0\cdot v' = 0.
$$

Thus the two elements of `Gn g (a+b)` have the same underlying matrix, so they are equal.

---

## D6. `GlobalTheory.GLq.HcClass.dg_one`

Let `g` be prime, and let `a` and `b` be natural numbers. Then

$$
dg(1_{Gn(g,a)},1_{Gn(g,b)})
=
1_{Gn(g,a+b)}.
$$

The proof compares underlying matrices and uses D3 `blkM_one`.

---

## D7. `GlobalTheory.GLq.HcClass.dg_inv`

Let `g` be prime, and let `a` and `b` be natural numbers. For

$$
u : Gn\,g\,a,\qquad v : Gn\,g\,b,
$$

one has

$$
(dg(u,v))^{-1}
=
dg(u^{-1},v^{-1}).
$$

The proof uses the criterion that an element `z` equals the inverse of `dg(u,v)` when the product `z · dg(u,v)` is the identity. By D5 `dg_mul`,

$$
dg(u^{-1},v^{-1})\cdot dg(u,v)
=
dg(u^{-1}u,\,v^{-1}v)
=
dg(1,1).
$$

By D6 `dg_one`, this is the identity. Hence `dg(u^{-1},v^{-1})` is the inverse of `dg(u,v)`.

---

## D8. `GlobalTheory.GLq.HcClass.Cnd`

Let `g` be prime, and let `a` and `b` be natural numbers. For

$$
h_1 : Gn\,g\,a,\qquad h_2 : Gn\,g\,b,\qquad x : Gn\,g\,(a+b),
$$

the predicate

$$
Cnd(h_1,h_2,x)
$$

is defined to mean the conjunction of the following three conditions:

$$
\operatorname{InPar}(a,x),
$$

$$
\operatorname{tl}(a,x) = h_1,
$$

and

$$
\operatorname{br}(a,b,x) = h_2.
$$

Here `x`, `h_1`, and `h_2` are regarded as their underlying matrices in the displayed equalities. Thus `Cnd` says that `x` lies in the parabolic subgroup determined by `a`, and its invertible upper-left and lower-right diagonal blocks are exactly `h_1` and `h_2`. The upper-right block is unrestricted.

---

## D9. `GlobalTheory.GLq.HcClass.cnd_conj`

Let `g` be prime, and let `a` and `b` be natural numbers. Let

$$
u : Gn\,g\,a,\quad v : Gn\,g\,b,\quad
h_1 : Gn\,g\,a,\quad h_2 : Gn\,g\,b,\quad
x : Gn\,g\,(a+b),
$$

and assume

$$
Cnd(h_1,h_2,x).
$$

Then

$$
Cnd\!\left(
u h_1 u^{-1},\;
v h_2 v^{-1},\;
dg(u,v)\,x\,(dg(u,v))^{-1}
\right).
$$

The proof first rewrites `(dg(u,v))^{-1}` as `dg(u^{-1},v^{-1})` using D7. It unfolds the hypothesis into the three facts `InPar a x`, `tl a x = h_1`, and `br a b x = h_2`. Applying D2 `conj_blk` to the underlying matrix of `x`, with the block matrices determined by `u`, `v`, `u^{-1}`, and `v^{-1}`, gives the parabolic condition for the conjugated matrix and formulas for its `tl` and `br` blocks. Substituting the equalities from the hypothesis yields the conjugated blocks.

---

## D10. `GlobalTheory.GLq.HcClass.cnd_iff`

Let `g` be prime, and let `a` and `b` be natural numbers. Let

$$
u : Gn\,g\,a,\quad v : Gn\,g\,b,\quad
h_1 : Gn\,g\,a,\quad h_2 : Gn\,g\,b,\quad
x : Gn\,g\,(a+b).
$$

Then

$$
Cnd\!\left(
u h_1 u^{-1},\;
v h_2 v^{-1},\;
dg(u,v)\,x\,(dg(u,v))^{-1}
\right)
\iff
Cnd(h_1,h_2,x).
$$

The reverse implication is exactly D9 `cnd_conj`. For the forward implication, assume the conjugated condition and apply D9 again with `u^{-1}` and `v^{-1}`. After rewriting using D7, a direct group calculation shows that conjugating

$$
dg(u,v)\,x\,(dg(u,v))^{-1}
$$

by `dg(u^{-1},v^{-1})` returns `x`. Likewise,

$$
u^{-1}(u h_1 u^{-1})u = h_1,
\qquad
v^{-1}(v h_2 v^{-1})v = h_2.
$$

Thus the original `Cnd` condition holds.

---

## D11. `GlobalTheory.GLq.HcClass.res_conj`

Let `g` be prime, and let `a` and `b` be natural numbers. Let

$$
\chi : Gn\,g\,(a+b) \to \mathbb C
$$

be a class function, so `IsClass χ` holds. Let

$$
u : Gn\,g\,a,\quad v : Gn\,g\,b,\quad
h_1 : Gn\,g\,a,\quad h_2 : Gn\,g\,b.
$$

Then

$$
res\,a\,b\,\chi\,(u h_1 u^{-1})\,(v h_2 v^{-1})
=
res\,a\,b\,\chi\,h_1\,h_2.
$$

The proof unfolds `res`. The common scalar factor involving the cardinality `g^{ab}` cancels, so it suffices to compare the finite sums over `Gn g (a+b)`. The sum on the left is reindexed by the inner automorphism

$$
x \mapsto dg(u,v)\,x\,(dg(u,v))^{-1}.
$$

For each `x`, D10 `cnd_iff` shows that the indicator condition for the left-hand residue at
`(u h_1 u^{-1}, v h_2 v^{-1})` and `dg(u,v)x(dg(u,v))^{-1}` is equivalent to the indicator condition for the right-hand residue at `(h_1,h_2)` and `x`. The class-function hypothesis on `χ` gives

$$
\chi\!\left(dg(u,v)\,x\,(dg(u,v))^{-1}\right)
=
\chi(x).
$$

Therefore the reindexed sums are equal.

---

## D12. `GlobalTheory.GLq.HcClass.hc_class`

Let `g` be a natural number satisfying that `g` is prime. Let `a`, `b`, and `n` be natural numbers, and assume

$$
n = a+b.
$$

Then the following two statements hold.

First, for every function

$$
\Phi : Gn\,g\,a \to Gn\,g\,b \to \mathbb C,
$$

the function `hcT a b Φ n` is a class function on `Gn g n`:

$$
\forall \Phi,\quad IsClass(hcT\,a\,b\,\Phi\,n).
$$

Second, for every function

$$
\chi : Gn\,g\,n \to \mathbb C
$$

that is a class function on `Gn g n`, both of the following hold:

$$
\forall h : Gn\,g\,a,\quad IsClass(res\,a\,b\,\chi\,h),
$$

where `res a b χ h` is regarded as a function on `Gn g b`, and

$$
\forall h : Gn\,g\,b,\quad
IsClass\bigl(x \mapsto res\,a\,b\,\chi\,x\,h\bigr),
$$

where the displayed function is regarded as a function on `Gn g a`.

The proof substitutes `n = a+b`. The first assertion is exactly D1 `hcT_isClass`. For the second assertion, fix `χ` with `IsClass χ`.

For the first part, fix `h : Gn g a` and prove that `res a b χ h` is a class function on `Gn g b`. Given `x,y : Gn g b`, apply D11 `res_conj` with `u = 1`, `v = y`, `h_1 = h`, and `h_2 = x`. Since `1 h 1^{-1} = h`, this gives

$$
res\,a\,b\,\chi\,h\,(y x y^{-1})
=
res\,a\,b\,\chi\,h\,x.
$$

For the second part, fix `h : Gn g b` and prove that `x ↦ res a b χ x h` is a class function on `Gn g a`. Given `x,y : Gn g a`, apply D11 `res_conj` with `u = y`, `v = 1`, `h_1 = x`, and `h_2 = h`. Since `1 h 1^{-1} = h`, this gives

$$
res\,a\,b\,\chi\,(y x y^{-1})\,h
=
res\,a\,b\,\chi\,x\,h.
$$

Thus both partial residue functions are class functions whenever the original character is.
