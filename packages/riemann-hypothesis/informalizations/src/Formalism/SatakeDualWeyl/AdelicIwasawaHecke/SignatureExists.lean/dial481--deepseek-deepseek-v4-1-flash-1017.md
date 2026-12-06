---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/SignatureExists.lean"
declarations: ["Formalism.UG.P.sigex_cT_conj_eq", "Formalism.UG.P.scal", "Formalism.UG.P.star_scal", "Formalism.UG.P.scal_sq", "Formalism.UG.P.herm_diag", "Formalism.UG.P.eig_ne_zero", "Formalism.UG.P.sign_pos", "Formalism.UG.P.sign_neg", "Formalism.UG.P.signature_exists"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "be6123b2e165f4b69f7753830ff1425e962c5437a0bcd481ce84d821af71f2c0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 0, "verified": 9, "wrong": 0}
---

# Setting

The module lives in the namespace `Formalism.UG.P`, and it opens the `Matrix` namespace. There are no global variables or section variables: every declaration introduces its own parameters.

All index types occurring in this module are ordinary Lean types in `Type` (universe 0), not types in an arbitrary universe. Matrices are over the complex numbers `ℂ`, except where real numbers `ℝ` occur. The symbol `starRingEnd ℂ` denotes complex conjugation as a ring endomorphism, and `Mᴴ` denotes the conjugate transpose of a matrix `M`. The operation `Formalism.UG.cT` is the reference operation taking the transpose after applying a ring homomorphism entrywise; for `starRingEnd ℂ` it is entrywise complex conjugation followed by transpose. The star operation on functions is pointwise complex conjugation.

The only noncomputable declaration in the module is `Formalism.UG.P.scal`. The remaining declarations are theorems. The predicate `J.IsHermitian` appearing below is the Mathlib Hermitian-matrix predicate, not the reference predicate `Formalism.UG.IsHerm`.

## D1. `Formalism.UG.P.sigex_cT_conj_eq`

This is a theorem. For arbitrary types `m` and `p` in `Type`, and for every matrix `M` with rows indexed by `m` and columns indexed by `p`, with entries in `ℂ`, the complex conjugate transpose of `M` is obtained by applying `Formalism.UG.cT` with complex conjugation:

$$
\mathrm{cT}(\operatorname{conj},M)=M^{H}.
$$

Equivalently, applying entrywise complex conjugation and then transposing gives the conjugate transpose. No finiteness or decidable-equality assumptions on `m` or `p` are required.

The proof either observes that the two sides are definitionally equal, or proves equality by matrix extensionality: for each pair of indices, the entry on the left is the conjugate of the transposed entry of `M`, which is exactly the corresponding entry of the conjugate transpose.

## D2. `Formalism.UG.P.scal`

This is a noncomputable definition. It takes an arbitrary type `n` in `Type` and an explicit function `ev : n → ℝ`. It returns a function `n → ℂ`, defined at each `i : n` by

$$
\operatorname{scal}(ev)(i)
  =
  \left(\frac{1}{\sqrt{|ev(i)|}}\right)
$$

where the real inverse square root is then regarded as a complex number. Lean’s usual convention for division by zero applies, so if `ev(i)=0`, then the value is `0`.

The index type `n` is implicit, and `ev` is explicit.

## D3. `Formalism.UG.P.star_scal`

This is a theorem. For every type `n` in `Type` and every explicit function `ev : n → ℝ`, the pointwise complex conjugate of `scal ev` is equal to `scal ev` itself:

$$
\operatorname{star}(\operatorname{scal} ev)=\operatorname{scal} ev.
$$

Equivalently, for every `i : n`, the complex number `scal ev i` is fixed by complex conjugation, because it is the image of a real number.

The proof uses function extensionality and reduces to the fact that the complex conjugate of a real number embedded into `ℂ` is itself, via `Complex.conj_ofReal`.

## D4. `Formalism.UG.P.scal_sq`

This is a theorem. For every type `n` in `Type`, every explicit function `ev : n → ℝ`, and every explicit index `i : n`, one has

$$
\operatorname{scal} ev(i)\cdot (ev(i):\mathbb C)\cdot \operatorname{scal} ev(i)
  =
  \left(\frac{ev(i)}{|ev(i)|}:\mathbb C\right).
$$

Here the quotient $ev(i)/|ev(i)|$ is a real number, then embedded into `ℂ`; if `ev(i)=0`, both sides are `0` under Lean’s division-by-zero convention.

The proof sets $t=\sqrt{|ev(i)|}$. Since $t\cdot t=|ev(i)|$, one rewrites the inverse square root expression and uses ring manipulation to prove

$$
t^{-1}\cdot ev(i)\cdot t^{-1}
  =
  \frac{ev(i)}{|ev(i)|}.
$$

Then it casts this real identity to `ℂ` and simplifies the complex expression. The proof uses the definition of `scal`, `Real.mul_self_sqrt`, nonnegativity of absolute value, and elementary field algebra.

## D5. `Formalism.UG.P.herm_diag`

This is a theorem. Let `n` be a type in `Type` equipped with a `Fintype` instance and a `DecidableEq` instance. Let `J` be a square matrix indexed by `n` over `ℂ`, and let `hJ` be an explicit proof that `J` is Hermitian in the Mathlib sense. Let

$$
U = (hJ.\mathrm{eigenvectorUnitary} : \mathrm{Matrix}\ n\ n\ \mathbb C)
$$

be the unitary eigenvector matrix supplied by the Hermitian spectral theorem, and let

$$
\lambda_i = hJ.\mathrm{eigenvalues}(i)
$$

be the real eigenvalues. Let `scal hJ.eigenvalues` be the complex-valued function from D2, and let $D$ be the diagonal matrix with entries `scal hJ.eigenvalues i`. Then the theorem states

$$
(U D)^H J (U D)
  =
  \operatorname{diag}\!\left(i\mapsto
    \left(\frac{\lambda_i}{|\lambda_i|}:\mathbb C\right)\right).
$$

Thus conjugating the Hermitian matrix `J` by $UD$ yields a diagonal matrix whose entries are the complex embeddings of the real quotients $\lambda_i/|\lambda_i|$.

The proof uses the spectral theorem in the form

$$
U^H J U = \operatorname{diag}(\lambda_i)
$$

with the real eigenvalues embedded into `ℂ`. It also uses that $U$ is unitary, so $U^H U = 1$. The conjugate transpose of $UD$ is rewritten as $D^H U^H$, and D3 gives $D^H=D$ because the diagonal entries of $D$ are real. Then

$$
(UD)^H J (UD)
  =
  D\,(U^H J U)\,D.
$$

Since both factors are diagonal, the resulting diagonal entry at `i` is

$$
\operatorname{scal}(\lambda_i)\cdot \lambda_i \cdot \operatorname{scal}(\lambda_i),
$$

and D4 identifies this with $\lambda_i/|\lambda_i|$ embedded into `ℂ`.

## D6. `Formalism.UG.P.eig_ne_zero`

This is a theorem. Let `n` be a finite type in `Type` with decidable equality. Let `J` be a square matrix over `ℂ`, let `hJ` be an explicit proof that `J` is Hermitian, and let `hdet` be an explicit proof that the determinant of `J` is a unit. Then for every index `i : n`, the corresponding eigenvalue is nonzero:

$$
hJ.\mathrm{eigenvalues}(i)\neq 0.
$$

The proof argues by contradiction. If some eigenvalue were zero, then the product of all eigenvalues would be zero. By the spectral determinant formula

$$
\det J = \prod_i \lambda_i,
$$

the determinant of `J` would be zero. But `hdet` says the determinant is a unit, hence nonzero. This contradiction proves that every eigenvalue is nonzero.

## D7. `Formalism.UG.P.sign_pos`

This is a theorem. For every real number `x`, if the explicit hypothesis `h : 0 < x` holds, then

$$
\frac{x}{|x|}=1.
$$

The proof rewrites $|x|$ as `x` using positivity, and then uses that a nonzero number divided by itself is `1`.

## D8. `Formalism.UG.P.sign_neg`

This is a theorem. For every real number `x`, if the explicit hypothesis `h : x < 0` holds, then

$$
\frac{x}{|x|}=-1.
$$

The proof rewrites $|x|$ as `-x` using negativity, changes the quotient into a negative quotient, and then uses that a nonzero number divided by itself is `1`.

## D9. `Formalism.UG.P.signature_exists`

This is a theorem with no parameters. Its type is the proposition

$$
\texttt{Formalism.UG.SigExists}.
$$

Using the reference definitions, this proposition says: for every type `n` in `Type` with `Fintype` and `DecidableEq` instances, for every square complex matrix `J` indexed by `n`, if `Formalism.UG.IsHerm (starRingEnd ℂ) J` holds and if the determinant of `J` is a unit, then there exist natural numbers `p` and `q` such that `Formalism.UG.HasSignature J p q` holds. Equivalently, after unfolding the reference definitions, every finite Hermitian invertible complex matrix is congruent by an invertible change of basis to the block-diagonal matrix `Jpq p q`, whose first block is the $p\times p$ identity and whose second block is the negative of the $q\times q$ identity.

The proof unfolds `Formalism.UG.SigExists`, `Formalism.UG.IsHerm`, and `Formalism.UG.HasSignature`, and then proceeds as follows.

1. From the hypothesis `Formalism.UG.cT (starRingEnd ℂ) J = J` and D1, obtain the Mathlib statement that `J` is Hermitian.

2. Let `U` be the unitary eigenvector matrix of `J` and let $\lambda_i$ be its real eigenvalues. Define
   

$$
Q = U \operatorname{diag}(\operatorname{scal}\lambda).
$$

   By D5,
   

$$
Q^H J Q
     =
     \operatorname{diag}\!\left(i\mapsto
       \left(\frac{\lambda_i}{|\lambda_i|}:\mathbb C\right)\right).
$$

3. Choose
   

$$
p = \#\{i : 0 < \lambda_i\},\qquad
     q = \#\{i : \neg(0 < \lambda_i)\}.
$$

   Using the equivalence between `n` and `Fin p ⊕ Fin q` obtained from the subtype of positive eigenvalues and the complementary subtype, reindex the matrix `Q` accordingly. Thus the positive eigenvalues correspond to the left block and the nonpositive eigenvalues correspond to the right block.

4. Show that the reindexed matrix `Q` has unit determinant. Indeed, reindexing does not change the determinant. Also,
   

$$
\det Q = \det U \cdot \prod_i \operatorname{scal}(\lambda_i).
$$

   The determinant of `U` is a unit because $U$ is unitary, equivalently because $U^H U=1$. Each factor `scal λ_i` is nonzero: D6 gives $\lambda_i\neq 0$, hence $|\lambda_i|>0$, so $\sqrt{|\lambda_i|}$ is positive and its inverse is nonzero. Therefore the reindexed `Q` is invertible, and it gives an element `P` of the general linear group over the index type `Fin p ⊕ Fin q`.

5. The required congruence equation is then
   

$$
P^H \, J.\mathrm{reindex}(e,e) \, P = Jpq(p,q).
$$

   By D1, the conjugate transpose of the reindexed `Q` is the reindexed conjugate transpose. Using the reindexing identities and D5, the left-hand side reduces to the reindexing of the diagonal matrix with entries $\lambda_i/|\lambda_i|$. On the positive block, D7 gives entry $1$. On the right block, the eigenvalue is not positive and is nonzero by D6, hence is negative; D8 gives entry $-1$. Off-diagonal entries are zero. Hence the resulting matrix is exactly the block-diagonal matrix with identity block of size `p` and negative identity block of size `q`, namely `Jpq p q`.

Thus the constructed `p`, `q`, equivalence `e`, and invertible matrix `P` witness `Formalism.UG.HasSignature J p q`, and therefore the proposition `Formalism.UG.SigExists` holds.
