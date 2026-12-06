---
module: "src/Formalism/SatakeDualWeyl/NablaRepApply.lean"
declarations: ["Formalism.UG.stdRep", "Formalism.UG.tensRep", "Formalism.UG.polyRep", "Formalism.UG.ratEquiv", "Formalism.UG.tensRep_apply", "Formalism.UG.polyRep_apply"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "29ed8998aad5e3925146c39e3b72e780b909b57149942b9ecd3a7b865c96d32b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 2, "verified": 6, "wrong": 0}
---

# Setting

All declarations live in the namespace `Formalism.UG`. The file is inside a noncomputable section, and it opens the `Matrix` and `TensorProduct` namespaces; all definitions below are therefore noncomputable. Every type variable appearing in the module is an element of Lean’s `Type` (universe 0), not of an arbitrary universe.

For a commutative ring $O$, the notation $GL_n(O)$ denotes the general linear group of invertible $n\times n$ matrices over $O$, and $n\to O$ denotes the $O$-module of functions from $n$ to $O$. The notation $\bigotimes_O^k (n\to O)$ denotes the $k$-th tensor power over $O$ of $n\to O$. The notation $MvPolynomial(n,O)$ denotes the multivariate polynomial ring over $O$ with variables indexed by $n$.

A representation `Representation O G M` is a map from $G$ to the $O$-linear endomorphisms of $M$, with fields `toFun`, `map_one'`, and `map_mul'`; the multiplication field says that the action of a product $gh$ is the action of $g$ after the action of $h$.

## D1. `Formalism.UG.stdRep`

For an explicit type parameter $O$ of type `Type`, with implicit assumptions that $O$ is a commutative ring, and an explicit type parameter $n$ of type `Type`, with implicit assumptions that $n$ is finite and has decidable equality, `stdRep O n` is the $O$-linear representation of $GL_n(O)$ on the module $n\to O$.

Its underlying action field `toFun` is `stdAct O n`, so an element $g\in GL_n(O)$ acts by the matrix-vector linear map $v\mapsto gv$. Its `map_one'` field is the second conjunct of `P.standard_action_mul_holds O n 1 1`, namely that `stdAct O n 1` is the identity linear map. Its `map_mul'` field, for $g,h\in GL_n(O)$, is the first conjunct of `P.standard_action_mul_holds O n g h`, namely

$$
\mathrm{stdAct}(gh)=\mathrm{stdAct}(g)\circ \mathrm{stdAct}(h).
$$

These two reference results are exactly what is needed to fill the two representation laws.

## D2. `Formalism.UG.tensRep`

For explicit parameters $O$, $n$, and $k:\mathbb N$, with the same implicit assumptions on $O$ and $n$ as above, `tensRep O n k` is the $O$-linear representation of $GL_n(O)$ on the $k$-th tensor power

$$
\bigotimes_O^k (n\to O).
$$

Its underlying action field `toFun` is `tensAct O n k`. Its `map_one'` field is the second conjunct of `P.tensor_action_mul_holds O n k 1 1`, giving that the action of the identity is the identity linear map. Its `map_mul'` field, for $g,h\in GL_n(O)$, is the first conjunct of `P.tensor_action_mul_holds O n k g h`, giving

$$
\mathrm{tensAct}(gh)=\mathrm{tensAct}(g)\circ \mathrm{tensAct}(h).
$$

## D3. `Formalism.UG.polyRep`

For explicit $O$ and $n$, with $O$ a commutative ring and $n$ finite with decidable equality, `polyRep O n` is the $O$-linear representation of $GL_n(O)$ on the polynomial ring $MvPolynomial(n,O)$.

Its underlying action field is

$$
g\mapsto (\mathrm{polyAct}_g)._{\mathrm{linear}},
$$

the underlying $O$-linear map of the $O$-algebra homomorphism `polyAct O n g`.

For the identity law, the proof rewrites using the second conjunct of `P.polynomial_action_mul_holds O n 1 1`, which says `polyAct O n 1` is the identity algebra homomorphism; it then uses `AlgHom.toLinearMap_id` and reflexivity to obtain the identity linear map. For the multiplication law, the proof uses the first conjunct of `P.polynomial_action_mul_holds O n g h`, namely

$$
\mathrm{polyAct}_{gh}=\mathrm{polyAct}_g\circ \mathrm{polyAct}_h,
$$

then converts composition of algebra homomorphisms to composition of their underlying linear maps via `AlgHom.comp_toLinearMap`, and finishes by reflexivity.

## D4. `Formalism.UG.nablaRep`

For explicit $O$, $n$, and $k:\mathbb N$, with $O$ a commutative ring and $n$ finite with decidable equality, `nablaRep O n k` is the $O$-linear representation of $GL_n(O)$ on the submodule `nabla O n k`.

For $g\in GL_n(O)$, the underlying linear map is the restriction of the underlying linear map of `polyAct O n g` to the submodule `nabla O n k`. This restriction is well-defined because `P.nabla_subspace_stable O n k g P hP` states that `polyAct O n g` sends an element $P$ of `nabla O n k` into `nabla O n k`.

For the identity law, the proof applies extensionality on the subtype, reduces to the equality

$$
\mathrm{polyAct}_1(P)=P
$$

for $P\in$ `nabla O n k`, rewrites using the second conjunct of `P.polynomial_action_mul_holds O n 1 1`, and finishes by reflexivity. For the multiplication law, the proof again uses subtype extensionality and reduces to

$$
\mathrm{polyAct}_{gh}(P)=\mathrm{polyAct}_g(\mathrm{polyAct}_h(P)),
$$

which follows from the first conjunct of `P.polynomial_action_mul_holds O n g h`, again finishing by reflexivity.

## D5. `Formalism.UG.weylRep`

For explicit $O$, $n$, and $k:\mathbb N$, with $O$ a commutative ring and $n$ finite with decidable equality, `weylRep O n k` is the $O$-linear representation of $GL_n(O)$ on the submodule `weylSub O n k`.

For $g\in GL_n(O)$, the underlying linear map is the restriction of the underlying linear map of `polyAct O n g` to `weylSub O n k`. The restriction is well-defined because `P.weyl_module_stable O n k g P hP` says that `polyAct O n g` preserves the submodule `weylSub O n k`.

The proofs of the identity and multiplication laws are the same as for `nablaRep`: subtype extensionality reduces the claims to the identity case and the composition case for `polyAct`, using respectively the second conjunct of `P.polynomial_action_mul_holds O n 1 1` and the first conjunct of `P.polynomial_action_mul_holds O n g h`.

## D6. `Formalism.UG.ratEquiv`

The parameters are as follows. The types $F,E,n$ are implicit; $F$ is a field, $E$ is a commutative ring and an $F$-algebra, and $n$ is finite with decidable equality. The parameters

$$
\sigma:E\to_F E,\qquad J:\mathrm{Matrix}_{n\times n}(E),\qquad R:\text{Type}
$$

are explicit; $R$ is assumed to be a commutative ring, an $F$-algebra, and nontrivial.

`ratEquiv σ J R` is a multiplicative equivalence

$$
UJ(\sigma:E\to E,J)\;\simeq_*\; \mathrm{ratPts}(\sigma,J,R).
$$

The source is the subgroup `UJ` of $GL_n(E)$ determined by $\sigma$ and $J$. The target is the subgroup `ratPts σ J R` of $GL_n(E\otimes_F R)$, which is the image of the source subgroup under the map on general linear groups induced by the ring homomorphism `inclE R : E → E⊗[F]R`.

The equivalence is the canonical map sending an element $x$ of `UJ` to its image under `bc (inclE R)`. It is constructed using `Subgroup.equivMapOfInjective`, applied to `bc (inclE R)`, and the required injectivity is supplied by `P.UG_inclusion_injective F E n R` together with the nontriviality assumption on $R$.

## D7. `Formalism.UG.tensRep_apply`

For explicit parameters $O,n,k,g$, where $O$ is a commutative ring, $n$ is finite with decidable equality, $k:\mathbb N$, and $g\in GL_n(O)$, the theorem states

$$
\mathrm{tensRep}(O,n,k)(g)=\mathrm{tensAct}(O,n,k)(g).
$$

Both sides are $O$-linear endomorphisms of the $k$-th tensor power of $n\to O$. The proof is by reflexivity, because the definition of `tensRep` has underlying action exactly `tensAct O n k`.

## D8. `Formalism.UG.polyRep_apply`

For explicit parameters $O,n,g$, where $O$ is a commutative ring, $n$ is finite with decidable equality, and $g\in GL_n(O)$, the theorem states

$$
\mathrm{polyRep}(O,n)(g)=(\mathrm{polyAct}(O,n,g))_{\mathrm{linear}}.
$$

Both sides are $O$-linear endomorphisms of $MvPolynomial(n,O)$. The proof is by reflexivity, because the definition of `polyRep` has underlying action exactly the underlying linear map of `polyAct O n g`.
