---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/SemiabelianSchemes/SplitTori/SplitTorusAff.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The construction builds split tori over arbitrary schemes by first forming the affine group scheme \(\operatorname{Spec} R[X]_{\mathrm{gp}}\) of a group algebra, then base-changing from the terminal scheme \(\operatorname{Spec}\mathbb Z\) to the given scheme. It also defines the multiplicative group as the split torus with character group \(\mathbb Z\), the type of characters of a group scheme, the \(N\)-th power endomorphism, and the corresponding \(N\)-torsion fiber product. The central mechanism is the Hopf-algebra structure on a group algebra: its dual group law makes the spectrum a group scheme, and base change preserves that group-object structure.

Let \(\mathbb Z_U\) be a fixed commutative ring isomorphic to the ring of integers. Its spectrum is terminal among schemes, so every scheme \(S\) has a unique morphism \(S\to\operatorname{Spec}\mathbb Z_U\). This morphism is the chosen base map for the construction over an arbitrary scheme.

For a commutative ring \(R\) and an additive abelian group \(X\), let \(R[X]_{\mathrm{gp}}\) denote the group algebra of \(X\) over \(R\). It is the free \(R\)-module on symbols \(u_x\) for \(x\in X\), with multiplication determined by \(u_xu_y=u_{x+y}\). Since \(X\) is abelian, this is a commutative \(R\)-algebra. The algebra \(R[X]_{\mathrm{gp}}\) carries a Hopf-algebra structure over \(R\): on basis elements, comultiplication sends \(u_x\) to \(u_x\otimes u_x\), the counit sends \(u_x\) to \(1\), and the antipode sends \(u_x\) to \(u_{-x}\).

The affine split torus over \(\operatorname{Spec}R\) with character group \(X\) is the spectrum \(\operatorname{Spec} R[X]_{\mathrm{gp}}\), regarded as a scheme over \(\operatorname{Spec}R\) via the natural map induced by \(R\to R[X]_{\mathrm{gp}}\). The Hopf-algebra structure makes this affine scheme a group scheme over \(\operatorname{Spec}R\). Its group law is dual to comultiplication, its identity section is dual to the counit, and its inversion is dual to the antipode.

For an arbitrary scheme \(S\), the split torus over \(S\) with character group \(X\) is the base change of the affine split torus over \(\operatorname{Spec}\mathbb Z_U\) along the unique morphism \(S\to\operatorname{Spec}\mathbb Z_U\). Thus it is a scheme over \(S\). Base change preserves group objects, so this split torus carries a group-object structure over \(S\), induced from the affine group scheme. The multiplicative group \(\mathbb G_{m,S}\) over \(S\) is the split torus obtained by taking \(X\) to be the additive group of integers, using the same chosen copy of \(\mathbb Z\). Concretely, its affine coordinate algebra over \(\mathbb Z\) is the Laurent polynomial ring, and over \(S\) it represents the multiplicative group.

For a group scheme \(H\) over \(S\), the characters of \(H\) are the \(S\)-morphisms \(H\to\mathbb G_{m,S}\) that are monoid homomorphisms. The collection of such characters is defined as the subtype of all morphisms \(H\to\mathbb G_{m,S}\) satisfying the monoid-homomorphism condition.

Given any group scheme \(H\) over \(S\), with multiplication \(\mu_H:H\times_S H\to H\), identity section \(e_H:S\to H\), and structure morphism \(\pi_H:H\to S\), the \(N\)-th power endomorphisms \(\operatorname{pow}_N^H:H\to H\), for \(N\in\mathbb N\), are defined recursively by
$$ 
\operatorname{pow}_0^H=e_H\circ \pi_H,\qquad
\operatorname{pow}_{n+1}^H=\mu_H\circ \langle \operatorname{pow}_n^H,\operatorname{id}_H\rangle.
$$
In words, the zero-th power map first projects \(H\) to \(S\) and then uses the identity section, so it is the constant map at the identity. The successor map first forms the pair consisting of the \(n\)-th power map and the identity map, then applies the group multiplication. Thus \(\operatorname{pow}_N^H\) is the usual \(N\)-th power endomorphism of the group-valued functor represented by \(H\).

For \(N\in\mathbb N\), the \(N\)-torsion object \(H[N]\) over \(S\) is the fiber product of \(\operatorname{pow}_N^H:H\to H\) with the identity section \(e_H:S\to H\) over \(H\):
$$ 
\begin{array}{ccc}
H[N] & \to & S\\
\downarrow & & \downarrow e_H\\
H & \xrightarrow{\operatorname{pow}_N^H} & H .
\end{array}
$$
The inclusion \(i_N:H[N]\to H\) is the first projection of this fiber product. Its points over an \(S\)-scheme \(T\) are precisely the points \(x\in H(T)\) satisfying \(\operatorname{pow}_N^H(x)=e_H\), that is, the \(N\)-torsion points of the group-valued functor.

This accounts for all constructions in the development: the integer base ring, the group algebra and its Hopf-algebra structure, the affine and arbitrary split tori, the multiplicative group, characters, the power endomorphisms, and the torsion fiber products with their inclusions.
