---
module: "src/Formalism/FockGram/FockGramProofs/HermitianTensorMulHermitian.lean"
declarations: ["Formalism.E.hermitian_tensor_mul_apply", "Formalism.E.hermitian_tensor_mul_gram", "Formalism.E.hermitian_tensor_mul_hermitian"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ec7c1b0c7fadbc6d44579426561f8efa9e383e2035f19802d0050689f41d0e9b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module lies in the namespace `Formalism.E` and is marked noncomputable. It opens the namespaces Matrix, LinearMap, Module, and TensorProduct. It introduces no ambient variables or assumptions of its own. The three declarations are closed theorems, with no explicit arguments, whose types are the imported propositions `HTmulApply`, `HTmulGram`, and `HTmulHerm`, respectively. In these propositions every quantified type is in Type (Type 0), not in an arbitrary universe. The ring $R$ is a commutative ring with a star-ring structure; $M_1,M_2$ are additive commutative groups with $R$-module structures; and $B_1,B_2$ are star-linear maps from $M_i$ to the $R$-linear dual of $M_i$. Tensor products are over $R$, and $\star$ denotes the star operation on $R$.

## D1. `Formalism.E.hermitian_tensor_mul_apply` (theorem)

The theorem has type `HTmulApply`. Unfolded, it states: for every $R,M_1,M_2$ and every $B_1,B_2$ as in Setting, and for all $x_1,y_1\in M_1$ and $x_2,y_2\in M_2$,

$$
\operatorname{htmul}(B_1,B_2)(x_1\otimes_R x_2)(y_1\otimes_R y_2)
= B_1(x_1,y_1)\,B_2(x_2,y_2).
$$

The proof introduces all quantified variables and then unfolds the definitions of `htmul` and `tensorFunctional`; simplification reduces both sides to the displayed product. No earlier named theorem is used.

## D2. `Formalism.E.hermitian_tensor_mul_gram` (theorem)

The theorem has type `HTmulGram`. Unfolded, it states: for every $R,M_1,M_2$ as in Setting, finite index types $\iota_1,\iota_2$ with decidable equality, star-linear maps $B_1,B_2$, and families $v_1:\iota_1\to M_1$, $v_2:\iota_2\to M_2$, let $W:\iota_1\times\iota_2\to M_1\otimes_R M_2$ be

$$
W(i,j)=v_1(i)\otimes_R v_2(j).
$$

Then

$$
\operatorname{sgram}(\operatorname{htmul}(B_1,B_2),W)
=
\operatorname{kroneckerMap}\bigl((a,b)\mapsto ab,\,
\operatorname{sgram}(B_1,v_1),\,
\operatorname{sgram}(B_2,v_2)\bigr),
$$

and

$$
\det\bigl(\operatorname{sgram}(\operatorname{htmul}(B_1,B_2),W)\bigr)
=
\det(\operatorname{sgram}(B_1,v_1))^{|\iota_2|}
\cdot
\det(\operatorname{sgram}(B_2,v_2))^{|\iota_1|}.
$$

The first equality is an equality of matrices indexed by $\iota_1\times\iota_2$; the second is an equality in $R$.

The proof introduces all variables, proves the matrix equality by extensionality on row and column pairs, and unfolds `sgram`, `htmul`, and `tensorFunctional`; each entry reduces to

$$
B_1(v_1(i),v_1(k))\,B_2(v_2(j),v_2(l)),
$$

the corresponding Kronecker-product entry. This is the same computation as D1, but the proof does not explicitly invoke D1. It then splits the conjunction, rewrites the determinant goal using the matrix equality, and applies `Matrix.det_kronecker`.

## D3. `Formalism.E.hermitian_tensor_mul_hermitian` (theorem)

The theorem has type `HTmulHerm`. Unfolded, it states: for every $R,M_1,M_2$ as in Setting, with no finite-type assumptions, and every star-linear maps $B_1,B_2$, if $B_1$ is symmetric and $B_2$ is symmetric, then $\operatorname{htmul}(B_1,B_2)$ is symmetric. Symmetry of a form $B$ means

$$
\star(B(x,y))=B(y,x)
$$

for all $x,y$.

The proof introduces the variables and hypotheses, rewrites the symmetry hypotheses and the goal using `LinearMap.isSymm_def`, and must show for all $z,w$ in the tensor product that

$$
\star(\operatorname{htmul}(B_1,B_2)(z,w))
=
\operatorname{htmul}(B_1,B_2)(w,z).
$$

It inducts on $z$ using `TensorProduct.induction_on`; the zero case is immediate. For a pure tensor $z=x_1\otimes x_2$, it inducts on $w$: the zero case is immediate; for $w=y_1\otimes y_2$, unfolding `htmul` and `tensorFunctional` reduces the claim to

$$
\star(B_1(x_1,y_1)B_2(x_2,y_2))
=
B_1(y_1,x_1)B_2(y_2,x_2).
$$

The symmetry hypotheses give

$$
\star(B_1(x_1,y_1))=B_1(y_1,x_1),
\qquad
\star(B_2(x_2,y_2))=B_2(y_2,x_2);
$$

using the star-of-product rule, commutativity of $R$, and `starRingEnd_apply`/`mul_comm`, this equality follows. The addition cases in $w$, and then in $z$, follow from additivity of `htmul` in each argument and the induction hypotheses by simplification. The proof does not use D1 or D2.
