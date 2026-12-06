---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/NablaLDiag.lean"
declarations: ["Formalism.GradedWeylDivisibility.nablaLDiag_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "610e8634142680fc4f22252f453203a425c68b81b11688343581b689ae4fa690", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is a noncomputable section. It opens `MvPolynomial` and places its declarations in the namespace `Formalism.GradedWeylDivisibility`. There are no ambient variables or typeclass assumptions declared once for the module. The only declaration is a theorem whose hypotheses and conclusion are the propositions `RowActMul`, `RowActDiagWeight`, `NablaLBasis`, and `NablaLDiag`. In the unfolded statements of these propositions, the quantified ring, field, and index types are ordinary `Type` (universe 0), as in the reference material; the theorem itself has no universe parameters.

## D1. `Formalism.GradedWeylDivisibility.nablaLDiag_of`

The theorem takes three explicit hypotheses in order:

1. `h1 : Formalism.GradedWeylDivisibility.RowActMul`,
2. `h2 : Formalism.GradedWeylDivisibility.RowActDiagWeight`,
3. `h3 : Formalism.GradedWeylDivisibility.NablaLBasis`,

and concludes

`Formalism.GradedWeylDivisibility.NablaLDiag`.

Thus it proves the implication

$$
\text{RowActMul}\to \text{RowActDiagWeight}\to \text{NablaLBasis}\to \text{NablaLDiag}.
$$

For the proof, unfold `NablaLDiag` and fix arbitrary data

$$
R,K,\quad [\text{CommRing }R],\ [\text{IsDomain }R],\ [\text{Field }K],\ [\text{Algebra }R\,K],
$$

an injective algebra map $R\to K$, natural numbers $k,n$, a weight vector $\nu:\operatorname{Fin}n\to\mathbb N$, an index type $\iota$, families

$$
b:\iota\to \operatorname{MvPolynomial}(\operatorname{Fin}k\times \operatorname{Fin}n,R),
\qquad
\mu:\iota\to(\operatorname{Fin}k\to\mathbb N),
$$

a proof $hb$ that $b$ is a weight basis, a matrix $g$ over $K$, a vector $t:\operatorname{Fin}k\to K$, a proof that $\det g$ is a unit, and a proof that every $t_a$ is nonzero.

Let $D$ be the diagonal matrix with entries $t_a$. The proof proceeds as follows.

1. It first shows that $\det D$ is a unit. Since $\det D=\prod_a t_a$ and every $t_a\neq 0$, the product is nonzero, hence a unit in the field $K$.
2. It then shows that $\det(gD)$ is a unit, using multiplicativity of determinant and the fact that $\det g$ and $\det D$ are units.
3. It proves the inverse identity
   

$$
D^{-1}=\operatorname{diag}(a\mapsto t_a^{-1}),
$$

   because multiplying the two diagonal matrices gives the identity, using $t_a t_a^{-1}=1$.
4. It proves a pointwise equality of families:
   

$$
\bigl(i\mapsto \operatorname{rowAct}_K((gD)^{-1})(b_i\otimes_R K)\bigr)
   =
   \bigl(i\mapsto
   \bigl(\prod_a t_a^{\mu_i(a)}\bigr)^{-1}
   \cdot
   \operatorname{rowAct}_K(g^{-1})(b_i\otimes_R K)\bigr).
$$

   For each $i$, this uses, in order: the inverse-product identity for matrices, the hypothesis `RowActMul` to rewrite the action of the inverse product as a composition, the inverse diagonal identity above, the hypothesis `RowActDiagWeight` applied to the weighted-homogeneous element $b_i\otimes_R K$, and finally the identity
   

$$
\prod_a (t_a^{-1})^{\mu_i(a)}
   =
   \bigl(\prod_a t_a^{\mu_i(a)}\bigr)^{-1}.
$$

   The weighted homogeneity of $b_i\otimes_R K$ is obtained from the corresponding weighted homogeneity of $b_i$ supplied by $hb$, using `ldlat_isWH_map`.
5. It applies the hypothesis `NablaLBasis` to the matrix $gD$, whose determinant is a unit. This gives two conclusions: the family
   

$$
i\mapsto \operatorname{rowAct}_K((gD)^{-1})(b_i\otimes_R K)
$$

   is linearly independent over $R$, and its $R$-span is
   

$$
\nabla_L(R,K,k,n,\nu,gD).
$$

6. Using the family equality from step 4, these two conclusions become exactly the two assertions required by `NablaLDiag`: linear independence of the scaled family
   

$$
i\mapsto
   \bigl(\prod_a t_a^{\mu_i(a)}\bigr)^{-1}
   \cdot
   \operatorname{rowAct}_K(g^{-1})(b_i\otimes_R K),
$$

   and equality of its $R$-span with
   

$$
\nabla_L(R,K,k,n,\nu,gD).
$$

The proof therefore combines determinant and inverse-diagonal calculations, `RowActMul`, `RowActDiagWeight`, `ldlat_isWH_map`, and finally `NablaLBasis` to deduce `NablaLDiag`.
