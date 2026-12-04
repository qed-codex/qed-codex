---
module: "src/Formalism/LatticeTheta/LatticeThetaProofs/DualLattice.lean"
declarations: ["Formalism.H.innerₗ_isSymm"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0ebc7ddc367274baaaa5c4cd713ffb7b4d961266b79c7fe1294ce16885cebb26", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 1, "verified": 1, "wrong": 3}
---

# Setting

The module is a `noncomputable` section in the namespace `Formalism.H`. It uses a universe `u` and an ambient real inner product space $V : \mathrm{Type}\ u$, with assumptions `[NormedAddCommGroup V]` and `[InnerProductSpace ℝ V]`. For the declarations after D2, the additional assumption `[FiniteDimensional ℝ V]` is in force.

The symbol `innerₗ V` denotes the real bilinear form on $V$ induced by the real inner product. All spans occurring below are $\mathbb{Z}$-spans, while all bases are $\mathbb{R}$-bases. The module declares no new definitions, structures, or classes; all five declarations are theorems. The whole section is noncomputable.

For D3, the existential index type lies in the same universe `u` as $V$. For D4 and D5, the index type is universe-polymorphic (`Type*`).

## D1. `Formalism.H.dualLattice_innerₗ_nondegenerate`

For every real inner product space $V$ satisfying the ambient assumptions, without any finite-dimensionality assumption, the bilinear form `innerₗ V` is nondegenerate: it satisfies `LinearMap.BilinForm.Nondegenerate`. In ordinary terms, if a vector has zero inner product with every vector, then it is zero.

The proof uses the standard nondegeneracy criterion for a symmetric bilinear form, together with positivity of the real inner product, the symmetry `isSymm_inner`, and the fact that an inner product of a vector with itself is zero only for the zero vector. Equivalently, one may unfold nondegeneracy and evaluate the hypothesis at the vector itself. No earlier declaration of this module is used.

## D2. `Formalism.H.innerₗ_isSymm`

For every real inner product space $V$ satisfying the ambient assumptions, again without finite-dimensionality, the bilinear form `innerₗ V` is symmetric: it satisfies `LinearMap.BilinForm.IsSymm`. Concretely, for all $x,y \in V$, the inner product of $x$ with $y$ equals the inner product of $y$ with $x$.

The proof unfolds the definition of `innerₗ V` and applies commutativity of the real inner product, `real_inner_comm`. No earlier declaration of this module is used.

## D3. `Formalism.H.exists_basis_span_eq`

Let $V$ be a finite-dimensional real inner product space satisfying the ambient assumptions. Let $\Lambda$ be a $\mathbb{Z}$-submodule of $V$. Assume that $\Lambda$ has discrete topology and that it is an $\mathbb{R}$-$\mathbb{Z}$-lattice, i.e. `DiscreteTopology Λ` and `IsZLattice ℝ Λ` hold.

Then there exists a type $\iota$ in the same universe `u` as $V$, equipped with a `Fintype` instance and a `DecidableEq` instance, and there exists an $\mathbb{R}$-basis $e$ of $V$ indexed by $\iota$, such that the $\mathbb{Z}$-span of the range of $e$ is exactly $\Lambda$. In symbols, the conclusion is that there are $\iota$, finite and decidable equality, and a basis $e : \mathrm{Basis}(\iota,\mathbb{R},V)$ with

$$
\operatorname{span}_{\mathbb{Z}}(\operatorname{range} e)=\Lambda.
$$

The proof is classical. It chooses a free $\mathbb{Z}$-basis index type for $\Lambda$, infers finiteness and decidable equality for that index type, chooses a $\mathbb{Z}$-basis of $\Lambda$, converts it to an $\mathbb{R}$-basis of $V$ using `Module.Basis.ofZLatticeBasis`, and uses `Module.Basis.ofZLatticeBasis_span` to prove that the $\mathbb{Z}$-span of the resulting real basis is $\Lambda$. No earlier declaration of this module is used.

## D4. `Formalism.H.isLattice_of_eq_span`

Let $V$ be a finite-dimensional real inner product space satisfying the ambient assumptions. Let $\iota$ be any type with a `Fintype` instance, and let $e$ be an $\mathbb{R}$-basis of $V$ indexed by $\iota$. Let $L$ be a $\mathbb{Z}$-submodule of $V$. Assume that

$$
L=\operatorname{span}_{\mathbb{Z}}(\operatorname{range} e).
$$

Then $L$ has discrete topology, and moreover, for any discreteness instance on $L$, it is an $\mathbb{R}$-$\mathbb{Z}$-lattice. The conclusion is the conjunction of `DiscreteTopology L` and the conditional statement that `IsZLattice ℝ L` holds under an arbitrary instance `[DiscreteTopology L]`.

The proof substitutes the equality, so $L$ becomes the $\mathbb{Z}$-span of the range of the finite real basis $e$. The first component is then obtained by typeclass inference: such a $\mathbb{Z}$-span has discrete topology. After introducing an arbitrary discreteness instance, the second component is also obtained by typeclass inference, giving `IsZLattice ℝ L`. No earlier declaration of this module is used.

## D5. `Formalism.H.dualLattice_dual_span_eq`

Let $V$ be a finite-dimensional real inner product space satisfying the ambient assumptions. Let $\iota$ be any type with `Fintype` and `DecidableEq` instances, and let $e$ be an $\mathbb{R}$-basis of $V$ indexed by $\iota$. Let `dual` be the operation from the reference material. Then

$$
\operatorname{dual}\bigl(\operatorname{span}_{\mathbb{Z}}(\operatorname{range} e)\bigr)
=
\operatorname{span}_{\mathbb{Z}}\bigl(\operatorname{range} d\bigr),
$$

where $d$ is the basis `LinearMap.BilinForm.dualBasis` associated to the bilinear form `innerₗ V`, the nondegeneracy proof from D1, and the basis $e$. Thus $d$ is the basis dual to $e$ with respect to the nondegenerate bilinear form `innerₗ V`, and the dual of the $\mathbb{Z}$-span of $e$ is the $\mathbb{Z}$-span of the range of this dual basis.

The proof applies the Mathlib theorem `LinearMap.BilinForm.dualSubmodule_span_of_basis` to the bilinear form `innerₗ V` and to the nondegeneracy result `dualLattice_innerₗ_nondegenerate` from D1. Hence it uses D1; it does not use D2, D3, or D4.
