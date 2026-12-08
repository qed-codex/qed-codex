---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/DetCharacterIrreducibleLabel.lean"
declarations: ["GlobalTheory.GLq.LabelDet.isIrr_hom", "GlobalTheory.GLq.LabelDet.level_pos", "GlobalTheory.GLq.LabelDet.theta_gen_pow", "GlobalTheory.GLq.LabelDet.gen_one_mem", "GlobalTheory.GLq.LabelDet.det_inPar", "GlobalTheory.GLq.LabelDet.det_toG", "GlobalTheory.GLq.LabelDet.det_par", "GlobalTheory.GLq.LabelDet.toG_one", "GlobalTheory.GLq.LabelDet.inPar_one", "GlobalTheory.GLq.LabelDet.br_one", "GlobalTheory.GLq.LabelDet.tl_one", "GlobalTheory.GLq.LabelDet.PosMul"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2feb98b4dce3d658271ebd39583838b14bdd21b14913c88bb1bd40f5ea2ff966", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 0, "verified": 12, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `GlobalTheory.GLq.LabelDet`. It opens `GlobalTheory.GLq`, `GlobalTheory.GLp`, `Formalism.MainNotions.ArithmeticCylinders`, `Formalism.CyclotomicNorms`, `Polynomial`, and the scoped `Classical` and `ComplexOrder`.

For D2–D12, $g$ is an implicit natural number together with an implicit instance assumption that $g$ is prime, i.e. `Fact g.Prime`. D1 is independent of $g$. In D1, $G$ is a type in the lowest universe `Type`, with group and finite-type instances.

We write $F_g$ for `Formalism.CyclotomicNorms.Fbar g`, the algebraic closure of $\mathbb Z/g\mathbb Z$. We write $GL_n(\mathbb Z/g)$ for `GlobalTheory.GLq.Gn g n`, and $M_n(\mathbb Z/g)$ for `GlobalTheory.GLq.Mt g n`. The operations $\operatorname{tl}$, $\operatorname{br}$, $\operatorname{InPar}$, $\operatorname{toG}$, $\operatorname{thetaOf}$, and related notions are as in the reference material.

Inequalities on complex numbers use the scoped `ComplexOrder` order. Thus in D12, the conditions $0\le z$ and $0<z$ mean nonnegative and positive real conditions in that scoped complex order.

## D1. `GlobalTheory.GLq.LabelDet.isIrr_hom`

Let $G$ be a type in `Type` with a group structure and a finite-type instance. Let

$$
\varphi : G \to \mathbb C^\times
$$

be a group homomorphism. Then the complex-valued function

$$
x\mapsto \iota(\varphi(x)),
$$

where $\iota:\mathbb C^\times\to\mathbb C$ is the inclusion, satisfies

$$
\mathrm{GlobalTheory.GLq.IsIrr}\bigl(x\mapsto \iota(\varphi(x))\bigr).
$$

Equivalently, there exists a simple finite-dimensional complex representation of $G$ whose character is this function.

Proof: the theorem uses the representation `GlobalTheory.GLp.Model.chRep φ`, whose value at $x$ is scalar multiplication by $\varphi(x)$ on the one-dimensional complex vector space. The result `GlobalTheory.GLp.Model.chRep_apply` identifies the action, so the character of the associated finite-dimensional representation `FDRep.of` is exactly $x\mapsto \varphi(x)$. The proof takes this representation as the witness. Simplicity is proved using `FDRep.simple_iff_char_is_norm_one`; after substituting the character formula and rewriting cardinalities with `Nat.card_eq_fintype_card`, the required condition is discharged by simplification.

## D2. `GlobalTheory.GLq.LabelDet.level_pos`

Let $g$ be prime. Then

$$
0 < g^1 - 1
$$

in the natural numbers.

Proof: primality gives $1<g$, hence $1<g^1$ by `Nat.one_lt_pow`. Applying `Nat.sub_pos_of_lt` gives $0<g^1-1$.

## D3. `GlobalTheory.GLq.LabelDet.theta_gen_pow`

Let $g$ be prime, let $L$ be a `GlobalTheory.GLq.LabelDatum g`, let $x\in F_g$, and assume

$$
x^{g^1-1}=1.
$$

For every natural number $n$,

$$
\operatorname{thetaOf}(L,1,x,L.\mathrm{gen}(1)^n)
=
L.\mathrm{teich}(x)^n.
$$

Here $L.\mathrm{gen}:\mathbb N\to F_g$ and $L.\mathrm{teich}:F_g\to\mathbb C$ are the fields of the label datum.

The parameters are: $g$ implicit with its prime assumption; $L$ explicit; $x$ implicit; the hypothesis $x^{g^1-1}=1$ explicit; $n$ explicit.

Proof: this is exactly the earlier theorem `GlobalTheory.GLq.Model.thetaOf_gen_pow` specialized to $d=1$. The required positivity hypothesis $0<1$ is supplied by `one_pos`.

## D4. `GlobalTheory.GLq.LabelDet.gen_one_mem`

Let $g$ be prime and let $L$ be a `GlobalTheory.GLq.LabelDatum g`. Then there exists a unit

$$
u\in (\mathbb Z/g\mathbb Z)^\times
$$

such that

$$
\operatorname{algebraMap}_{\mathbb Z/g\mathbb Z}^{F_g}(u)=L.\mathrm{gen}(1).
$$

Here the unit $u$ is coerced to $\mathbb Z/g\mathbb Z$ before applying the algebra map.

Proof: apply `GlobalTheory.GLp.Model.exists_gen` to $L$. It produces a unit $u$ together with the equality above and the extra condition $\operatorname{orderOf}(u)=g-1$. The proof keeps only the equality.

## D5. `GlobalTheory.GLq.LabelDet.det_inPar`

Let $g$ be prime, let $a,b\in\mathbb N$, and let

$$
M\in M_{a+b}(\mathbb Z/g).
$$

Assume

$$
\operatorname{InPar}_a(M),
$$

meaning that for all row and column indices $i,j$, if $j<a$ and $a\le i$, then $M_{i,j}=0$. Then

$$
\det(M)=\det(\operatorname{tl}_a M)\cdot \det(\operatorname{br}_{a,b} M).
$$

Here $\operatorname{tl}_a M$ is the top-left $a\times a$ block and $\operatorname{br}_{a,b} M$ is the bottom-right $b\times b$ block starting at row and column $a$.

The parameters are: $g$ implicit with prime assumption; $a,b$ explicit; $M$ explicit; the hypothesis $\operatorname{InPar}_a(M)$ explicit.

Proof: reindex rows and columns by the equivalence between $\operatorname{Fin}(a+b)$ and $\operatorname{Fin}a\oplus\operatorname{Fin}b$. Under this reindexing, $M$ becomes the block matrix

$$
\begin{pmatrix}
\operatorname{tl}_a M & *\\
0 & \operatorname{br}_{a,b} M
\end{pmatrix}.
$$

The top-left block agrees with $\operatorname{tl}_a M$ by definition of `entN`; the bottom-right block agrees with $\operatorname{br}_{a,b} M$ by definition; and the bottom-left block is zero precisely because of $\operatorname{InPar}_a(M)$. Simultaneous row and column reindexing preserves determinant, using `Matrix.det_submatrix_equiv_self`. Finally, the determinant of a block matrix with zero lower-left block is the product of the determinants of the two diagonal blocks, by `Matrix.det_fromBlocks_zero₂₁`.

## D6. `GlobalTheory.GLq.LabelDet.det_toG`

Let $g$ be prime, let $n\in\mathbb N$, and let

$$
M\in M_n(\mathbb Z/g).
$$

Assume

$$
\det(M)\ne 0.
$$

Then

$$
\iota\bigl(\det_{GL}(\operatorname{toG} M)\bigr)=\det(M),
$$

where $\det_{GL}(\operatorname{toG} M)\in(\mathbb Z/g\mathbb Z)^\times$ is the determinant of the general linear group element $\operatorname{toG} M$, and $\iota:(\mathbb Z/g\mathbb Z)^\times\to\mathbb Z/g\mathbb Z$ is the coercion to the base ring.

The parameters are: $g$ implicit with prime assumption; $n$ implicit; $M$ explicit; the hypothesis $\det(M)\ne0$ explicit.

Proof: because $\det(M)\ne0$, the matrix $M$ is a unit, using `Matrix.isUnit_iff_isUnit_det` together with `isUnit_iff_ne_zero`. Therefore the defining `if IsUnit M` branch in $\operatorname{toG}$ selects the unit associated to $M$. The determinant of this general linear group element, coerced to $\mathbb Z/g\mathbb Z$, is its matrix determinant, by `Matrix.GeneralLinearGroup.val_det_apply`; simplification gives $\det(M)$.

## D7. `GlobalTheory.GLq.LabelDet.det_par`

Let $g$ be prime, let $a,b\in\mathbb N$, let

$$
p\in GL_{a+b}(\mathbb Z/g),
$$

and assume

$$
\operatorname{InPar}_a(p)
$$

where $p$ is viewed as its underlying matrix. Then

$$
\det_{GL}(p)
=
\det_{GL}\bigl(\operatorname{toG}(\operatorname{tl}_a p)\bigr)
\cdot
\det_{GL}\bigl(\operatorname{toG}(\operatorname{br}_{a,b} p)\bigr)
$$

in the unit group $(\mathbb Z/g\mathbb Z)^\times$. Here again $\operatorname{tl}_a$ and $\operatorname{br}_{a,b}$ are applied to the underlying matrix of $p$.

The parameters are: $g$ implicit with prime assumption; $a,b$ explicit; $p$ explicit; the hypothesis $\operatorname{InPar}_a(p)$ explicit.

Proof: first apply D5, `GlobalTheory.GLq.LabelDet.det_inPar`, to the underlying matrix of $p$. Since $p$ is invertible, its matrix determinant is nonzero. Rewriting the product equality from D5 into this nonzero condition shows both block determinants are nonzero, using `mul_ne_zero_iff`. The proof then proves equality in the unit group by `Units.ext`, rewrites multiplication of units, and applies D6, `GlobalTheory.GLq.LabelDet.det_toG`, twice to replace the determinants of the two `toG` blocks by the corresponding matrix determinants. Finally it uses `Matrix.GeneralLinearGroup.val_det_apply` and the determinant equality from D5.

## D8. `GlobalTheory.GLq.LabelDet.toG_one`

Let $g$ be prime and let $n\in\mathbb N$. Then

$$
\operatorname{toG}(1:M_n(\mathbb Z/g))=1\in GL_n(\mathbb Z/g).
$$

The parameter $n$ is implicit; $g$ is implicit with prime assumption.

Proof: unfold $\operatorname{toG}$. The identity matrix is a unit, so the `if IsUnit` branch selects the associated unit. Equality of units is proved by extensionality and simplification.

## D9. `GlobalTheory.GLq.LabelDet.inPar_one`

Let $g$ be prime and let $a,n\in\mathbb N$. Then

$$
\operatorname{InPar}_a(1:M_n(\mathbb Z/g))
$$

holds. The parameters $a,n$ are explicit.

Proof: by definition of `InPar`, one must show that the identity matrix has entry $0$ whenever the column index $j$ satisfies $j<a$ and the row index $i$ satisfies $a\le i$. If $i=j$, then $a\le i=j<a$, a contradiction. Hence $i\ne j$, and the identity matrix entry is $0$, using `Matrix.one_apply_ne`.

## D10. `GlobalTheory.GLq.LabelDet.br_one`

Let $g$ be prime and let $a,b\in\mathbb N$. Then

$$
\operatorname{br}_{a,b}(1:M_{a+b}(\mathbb Z/g))=1\in M_b(\mathbb Z/g).
$$

The parameters $a,b$ are explicit.

Proof: apply entrywise extensionality. For $i,j:\operatorname{Fin}b$, the left side is the entry of the identity $(a+b)\times(a+b)$ matrix at indices $a+i,a+j$. This is $1$ exactly when $i=j$, matching the identity matrix in size $b$. The proof uses the definitions of `br`, `entN`, `Matrix.one_apply`, and `Fin.ext_iff`.

## D11. `GlobalTheory.GLq.LabelDet.tl_one`

Let $g$ be prime and let $a,b\in\mathbb N$. Then

$$
\operatorname{tl}_a(1:M_{a+b}(\mathbb Z/g))=1\in M_a(\mathbb Z/g).
$$

The parameters $a,b$ are explicit.

Proof: apply entrywise extensionality. For $i,j:\operatorname{Fin}a$, the indices $i,j$ are less than $a+b$, so `entN` selects the corresponding entry of the identity $(a+b)\times(a+b)$ matrix. This entry is $1$ exactly when $i=j$, matching the identity matrix in size $a$. The proof uses the definitions of `tl`, `entN`, `Matrix.one_apply`, `Fin.ext_iff`, and the bounds $i<a+b$, $j<a+b$.

## D12. `GlobalTheory.GLq.LabelDet.PosMul`

Let $g$ be prime. Let

$$
\chi:(\mathbb Z/g\mathbb Z)^\times\to\mathbb C^\times
$$

be a multiplicative character, let $n\in\mathbb N$, and let

$$
F:GL_n(\mathbb Z/g)\to\mathbb C
$$

be a complex-valued function. The proposition

$$
\mathrm{GlobalTheory.GLq.LabelDet.PosMul}(\chi,F)
$$

is defined as follows: there exists a function

$$
r:GL_n(\mathbb Z/g)\to\mathbb C
$$

such that:

1. for every $x\in GL_n(\mathbb Z/g)$,
   

$$
0\le r(x)
$$

   in the scoped complex order;
2. for the identity element $1\in GL_n(\mathbb Z/g)$,
   

$$
0<r(1)
$$

   in the scoped complex order;
3. for every $x\in GL_n(\mathbb Z/g)$,
   

$$
F(x)=r(x)\cdot \iota\bigl(\chi(\det(x))\bigr),
$$

   where $\det(x)\in(\mathbb Z/g\mathbb Z)^\times$ is the determinant of $x$, $\chi(\det(x))\in\mathbb C^\times$, and $\iota:\mathbb C^\times\to\mathbb C$ is the inclusion.

The parameters are: $g$ implicit with its prime assumption; $\chi$ explicit; $n$ implicit; $F$ explicit. The definition returns a proposition.
