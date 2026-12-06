---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/RowActMul.lean"
declarations: ["Formalism.GradedWeylDivisibility.row_action_mul"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "fc62070a2f76f59f5e9c3ebc2c048bc79249db83a7b9895377d9c5dcadf9947d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.GradedWeylDivisibility`, opens `MvPolynomial`, and is placed inside a `noncomputable section`. No ambient variables or assumptions are declared once for all declarations. The only declaration is a theorem whose statement is the proposition `RowActMul`. In that proposition, the commutative ring parameter is required to be a type in `Type` (universe level 0), not an arbitrary universe. No notation is introduced beyond the existing notation for multivariable polynomials, algebra homomorphisms, and matrices.

## D1. `Formalism.GradedWeylDivisibility.row_action_mul`

This theorem has statement exactly `RowActMul`. Unfolding `RowActMul`, it asserts the following. For every commutative ring $R$ (with $R$ in `Type`), every pair of natural numbers $k,n$, and every two matrices

$$
g,h \in M_k(R),
$$

one has

$$
(\operatorname{rowAct}_R g)\circ(\operatorname{rowAct}_R h)
=
\operatorname{rowAct}_R(hg),
$$

as $R$-algebra endomorphisms of

$$
R[X_{i,j} : i\in \mathrm{Fin}\,k,\ j\in \mathrm{Fin}\,n].
$$

Here $\operatorname{rowAct}_R g$ is the $R$-algebra homomorphism sending each variable $X_{i,j}$ to

$$
\sum_{b\in \mathrm{Fin}\,k} g_{i b} X_{b,j},
$$

and $hg$ is the usual matrix product over $R$. The theorem has no additional hypotheses and no explicit parameters in its own declaration; all quantifiers are those appearing in `RowActMul`.

The proof introduces $R$, its commutative ring structure, $k,n$, and $g,h$. It then applies algebra-homomorphism extensionality for multivariable polynomial algebras, reducing the equality of algebra homomorphisms to equality on each polynomial variable $X_{i,j}$. After unfolding `rowAct`, the left-hand side is computed by applying first the action of $h$ and then that of $g$, yielding the double sum

$$
\sum_{a\in \mathrm{Fin}\,k}\sum_{b\in \mathrm{Fin}\,k}
h_{i a} g_{a b} X_{b,j}.
$$

The right-hand side is the action of the product matrix $hg$, whose $(i,b)$-entry is

$$
(hg)_{i b}=\sum_{a\in \mathrm{Fin}\,k} h_{i a} g_{a b},
$$

so it also becomes

$$
\sum_{b\in \mathrm{Fin}\,k}\left(\sum_{a\in \mathrm{Fin}\,k}
h_{i a} g_{a b}\right)X_{b,j}.
$$

The proof rewrites sums and products using the definitions of `rowAct`, evaluation on variables, matrix multiplication, and distributivity, and then identifies the two double sums by commutativity of finite sums. In the Lean proof these steps are carried out using `MvPolynomial.algHom_ext`, simplification with the defining formula for `rowAct`, the matrix-product entry formula, distributivity lemmas for finite sums, and finally `Finset.sum_comm`.
