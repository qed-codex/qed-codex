---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylRowGraded.lean"
declarations: ["Formalism.GradedWeylDivisibility.dualWeylModuleRowGraded"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4db5e7bb4eb143fcb91f077e9f2195efaae0d2076b2cbe5e2d6d0ade5bd98de1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `MvPolynomial`, lies inside a `noncomputable section`, and places its declaration in the namespace `Formalism.GradedWeylDivisibility`. It introduces no ambient variables, typeclass assumptions, local notation, or additional universe parameters. The only declaration is a theorem, and it has no explicit or implicit parameters. Its proof uses classical logic.

## D1. `Formalism.GradedWeylDivisibility.dualWeylModuleRowGraded`

**Statement.** This is a theorem with no explicit arguments. Its conclusion is the closed proposition `Formalism.GradedWeylDivisibility.DualWeylRowGraded`. Thus, at the level of this declaration, there are no hypotheses to introduce; all quantifiers and assumptions are those contained in the named proposition `DualWeylRowGraded`.

**Proof.** The proof begins with classical logic and unfolds the definition of `DualWeylRowGraded` together with membership in `dualWeyl`. After unfolding, it fixes a commutative ring $R$, natural numbers $r,n$, weights $\nu : \mathrm{Fin}\,n \to \mathbb{N}$, row weights $\mu : \mathrm{Fin}\,r \to \mathbb{N}$, a polynomial $f$ in variables $\mathrm{Fin}\,r \times \mathrm{Fin}\,n$ over $R$, and assumes $f \in \mathrm{dualWeyl}(R,r,n,\nu)$. The target is to prove that the homogeneous component of $f$ of degree $\mu$ with respect to the row weight `rowW r n` again belongs to $\mathrm{dualWeyl}(R,r,n,\nu)$.

Unfolding membership in `dualWeyl` splits the hypothesis into two parts:

1. $f$ is weighted homogeneous for the column weight `colW r n` with total weight $\nu$.
2. For every pair $l<j$ of column indices, the generator map `colAddGen R l j` sends $f$ to the same polynomial as the map induced by `rename some`.

Let $g$ be the row-weighted homogeneous component of $f$ of degree $\mu$. The proof checks the same two conditions for $g$.

For the first condition, the proof uses the coefficient description of `weightedHomogeneousComponent`. For any exponent $d$, the coefficient of $d$ in $g$ is either the coefficient of $d$ in $f$, when $d$ has row weight $\mu$, or it is zero. If the coefficient in $g$ is nonzero, it must be the first case, so the coefficient of $d$ in $f$ is nonzero. The column-homogeneity of $f$ then gives that the column weight of $d$ is $\nu$. Hence $g$ is weighted homogeneous for `colW r n` with total weight $\nu$.

For the second condition, fix $l<j$. The proof needs to show that `colAddGen R l j` and `rename some` agree on $g$. It first defines a weight $w'$ on the enlarged index set `Option (Fin r × Fin n)` by assigning weight $0$ to `none` and weight `rowW r n v` to `some v`. It then proves a general commutation lemma by induction on polynomials using `MvPolynomial.induction_on'`.

The commutation lemma says that if a family $F$ assigns to each index $v$ a polynomial that is $w'$-homogeneous of degree `rowW r n v`, then for every polynomial $\varphi$,

$$
\operatorname{weightedHomogeneousComponent}_{w'}^{\mu}(\operatorname{aeval}_F(\varphi))
=
\operatorname{aeval}_F\!\left(\operatorname{weightedHomogeneousComponent}_{\mathrm{rowW}}^{\mu}(\varphi)\right).
$$

The monomial case uses `aeval_monomial`, `Finsupp.prod`, `Finsupp.weight_apply`, `Finsupp.sum`, and `algebraMap_eq`. It shows that the image of a monomial under `aeval F` is $w'$-homogeneous of degree the row weight of the monomial, while the monomial itself is row-homogeneous of the same degree. Therefore both weighted components are either the original object, when the row weight equals $\mu$, or zero otherwise. This uses `isWeightedHomogeneous_C`, closure of weighted homogeneity under multiplication, products, and powers, `isWeightedHomogeneous_monomial`, and `weightedHomogeneousComponent_of_mem`. The addition case follows from `map_add` and the induction hypotheses.

Next the proof applies this lemma to the family

$$
G(v)=
\begin{cases}
X(\mathrm{some}\,v)+X(\mathrm{none})\,X(\mathrm{some}(v_1,l)), & v_2=j,\\
X(\mathrm{some}\,v), & v_2\ne j,
\end{cases}
$$

which is exactly the family defining `colAddGen R l j`. It verifies that each $G(v)$ is $w'$-homogeneous of degree `rowW r n v`. In the case $v_2=j$, the term $X(\mathrm{some}\,v)$ has the required degree, and the product $X(\mathrm{none})X(\mathrm{some}(v_1,l))$ also has degree `rowW r n v`, because $X(\mathrm{none})$ has weight $0$ and `rowW r n (v_1,l) = rowW r n v` when $v_2=j$. In the other case, $X(\mathrm{some}\,v)$ itself has the required degree. These homogeneity facts use `isWeightedHomogeneous_X` together with closure under addition and multiplication.

The proof also applies the commutation lemma to the family $v \mapsto X(\mathrm{some}\,v)$, which is $w'$-homogeneous of degree `rowW r n v`. It observes that `rename some` is the algebra map induced by this family. Finally, from the hypothesis on $f$, the proof has the equality

$$
\operatorname{aeval}_G(f)=\operatorname{aeval}_{v\mapsto X(\mathrm{some}\,v)}(f)
$$

for the chosen $l<j$. Rewriting the goal for $g$ using the commutation lemma turns the desired equality into the image under `weightedHomogeneousComponent` of this already-known equality for $f$. Hence `colAddGen R l j` and `rename some` agree on $g$.

Thus $g$ satisfies both defining conditions of `dualWeyl`, so it belongs to `dualWeyl(R,r,n,\nu)`. This proves `DualWeylRowGraded`.
