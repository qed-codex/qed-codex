---
module: "src/Development/AbelianVarietyTheory/Proofs/UnitaryExistence/LcscAdelicUnitaryGroup.lean"
declarations: ["GlobalTheory.AdelicUnitaryTop.properSpace_adicCompletion", "GlobalTheory.AdelicUnitaryTop.compactSpace_adicCompletionIntegers", "GlobalTheory.AdelicUnitaryTop.countable_heightOneSpectrum", "GlobalTheory.AdelicUnitaryTop.nonempty_homeomorph", "GlobalTheory.AdelicUnitaryTop.continuous_sigR", "GlobalTheory.AdelicUnitaryTop.lcsc_HA", "GlobalTheory.AdelicUnitaryTop.lcsc_adelicUnitary"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "71cee189d6a239e759a5034bc6a3cb73e4e31145bedd4121a461ca863e47f471", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 16, "undecided": 0, "verified": 7, "wrong": 9}
---

# Setting

This module lies in the namespace `GlobalTheory.AdelicUnitaryTop`. Every declaration listed below is a theorem. There are no definitions, structures, classes, or instances declared in this module.

All type parameters mentioned below are taken in `Type`, not in an arbitrary universe. The module uses the following ambient objects from the referenced material:

- For a number field $F$, $\mathcal O_F$ denotes its ring of integers.
- For a height-one prime $v$ of $\mathcal O_F$, $v.\mathrm{adicCompletion}(F)$ denotes the corresponding adic completion, and $v.\mathrm{adicCompletionIntegers}(F)$ denotes its integer ring.
- $\mathrm{FiniteAdeleRing}(\mathcal O_F,F)$ denotes the finite adele ring.
- $\mathrm{InfiniteAdeleRing}(F)$ denotes the infinite adele ring.
- $\mathrm{AdeleRing}(\mathcal O_F,F)$ denotes the full adele ring.
- The abbreviation $AF(F)$ denotes the adele ring $\mathrm{AdeleRing}(\mathcal O_F,F)$.
- For fields $F\subseteq E$, a commutative $F$-algebra $R$, an endomorphism $\sigma$ of $E$ over $F$, a natural number $M$, and an $M\times M$ matrix $J$ over $E$, the symbol $HA(R,\sigma,J)$ denotes the object defined in the referenced material.
- For the same data, $\mathrm{sigR}(R,\sigma)$ denotes the ring endomorphism of $R\otimes_F E$ induced by the identity on $R$ and $\sigma$ on $E$, as defined in the referenced material.

The module uses the restricted-product topology on restricted products of topological spaces relative to open subsets. It uses the module topology on tensor products over a topological ring. All declarations are mathematical theorems; none introduces noncomputable data beyond what is inherited from the referenced objects.

## D1. `GlobalTheory.AdelicUnitaryTop.secondCountable_restrictedProduct` (theorem)

Let $\iota$ be a countable type. Let $R_i$ be a topological space for each $i\in\iota$, and assume each $R_i$ is second countable. Let $A_i\subseteq R_i$ be open for each $i$. Then the restricted product of the family $R_i$ relative to the subsets $A_i$ is second countable.

Proof: For each finite subset $T\subseteq\iota$, consider the principal restricted product where coordinates outside $T$ are required to lie in the designated open subsets. Because $T$ is finite, the cofinite filter is contained in the principal filter at the complement of $T$. The principal restricted product is second countable by `RestrictedProduct.isEmbedding_coe_of_principal.secondCountableTopology`. The inclusion of this principal restricted product into the full restricted product is an open embedding by `RestrictedProduct.isOpenEmbedding_inclusion_principal`, using openness of the $A_i$. Hence each such range is open and second countable. These ranges cover the full restricted product: given a point, the set of indices where it fails to lie in $A_i$ is finite, and `RestrictedProduct.exists_inclusion_eq_of_eventually` puts the point into the range for that finite set. Since $\iota$ is countable, the finite subsets of $\iota$ form a countable cover. Applying `TopologicalSpace.secondCountableTopology_of_countable_cover` gives second countability of the restricted product.

## D2. `GlobalTheory.AdelicUnitaryTop.properSpace_adicCompletion` (theorem)

Let $F$ be a number field, and let $v$ be a height-one prime of $\mathcal O_F$. Then the adic completion $v.\mathrm{adicCompletion}(F)$ is a proper space.

Proof: Apply the criterion `Valued.integer.properSpace_iff_completeSpace_and_isDiscreteValuationRing_integer_and_finite_residueField`. The completion is complete. The integer ring $v.\mathrm{adicCompletionIntegers}(F)$ is a discrete valuation ring. Its residue field is finite by `Formalism.UG.P.glint_finite_residueField`. These three facts give properness.

## D3. `GlobalTheory.AdelicUnitaryTop.compactSpace_adicCompletionIntegers` (theorem)

Let $F$ be a number field, and let $v$ be a height-one prime of $\mathcal O_F$. Then the adic completion integers $v.\mathrm{adicCompletionIntegers}(F)$ form a compact space.

Proof: This follows from D2 and the equivalence `Valued.integer.properSpace_iff_compactSpace_integer`, which states that properness of the valued completion is equivalent to compactness of its integer ring.

## D4. `GlobalTheory.AdelicUnitaryTop.countable_heightOneSpectrum` (theorem)

Let $F$ be a number field. Then the height-one spectrum of $\mathcal O_F$ is countable.

Proof: First, $F$ is countable: a finite basis of $F$ over $\mathbb Q$ gives an injection of $F$ into functions from a finite type to $\mathbb Q$, and $\mathbb Q$ is countable. The ring of integers $\mathcal O_F$ is a subtype of $F$, hence countable. Next, the ideals of $\mathcal O_F$ are countable: the ring is Noetherian, so every ideal is finitely generated; the map from finite subsets of $\mathcal O_F$ to ideals, sending a finite set to the ideal it spans, is surjective, and finite subsets of a countable type are countable. Finally, the height-one spectrum injects into the ideals by sending a prime to its underlying ideal, with injectivity following from `HeightOneSpectrum.ext`. Hence the height-one spectrum is countable.

## D5. `GlobalTheory.AdelicUnitaryTop.locallyCompact_finiteAdele` (theorem)

Let $F$ be a number field. Then the finite adele ring $\mathrm{FiniteAdeleRing}(\mathcal O_F,F)$ is locally compact.

Proof: For each height-one prime $v$, the adic completion integers are open in the adic completion by `Valued.isOpen_valuationSubring`. The completions are proper by D2, hence locally compact. The integer rings are compact by D3. The finite adele ring is the restricted product of the additive groups $v.\mathrm{adicCompletion}(F)$ with respect to these compact open integer subrings. Applying `RestrictedProduct.locallyCompactSpace_of_addGroup` gives local compactness.

## D6. `GlobalTheory.AdelicUnitaryTop.secondCountable_finiteAdele` (theorem)

Let $F$ be a number field. Then the finite adele ring $\mathrm{FiniteAdeleRing}(\mathcal O_F,F)$ is second countable.

Proof: The height-one spectrum is countable by D4. For each $v$, the adic completion integers are open in $v.\mathrm{adicCompletion}(F)$ by `Valued.isOpen_valuationSubring`. Applying D1 to the family of adic completions with the open subsets $v.\mathrm{adicCompletionIntegers}(F)$ yields second countability of the restricted product, which is the finite adele ring.

## D7. `GlobalTheory.AdelicUnitaryTop.t2Space_finiteAdeleRing_of_numberField` (theorem)

Let $F$ be a number field. Then the finite adele ring $\mathrm{FiniteAdeleRing}(\mathcal O_F,F)$ is Hausdorff, i.e. it satisfies the $T_2$ separation axiom.

Proof: The finite adele ring is the restricted product of the completions $v.\mathrm{adicCompletion}(F)$ with respect to the integer subrings. A restricted product of Hausdorff spaces is Hausdorff. The conclusion is obtained from the corresponding instance for that restricted product.

## D8. `GlobalTheory.AdelicUnitaryTop.secondCountable_infiniteAdele` (theorem)

Let $F$ be a number field. Then the infinite adele ring $\mathrm{InfiniteAdeleRing}(F)$ is second countable.

Proof: The infinite adele ring is the product over the infinite places $v$ of $F$ of the completions $v.\mathrm{Completion}$. For each infinite place $v$, the extension embedding is an isometry, hence an embedding, so each completion is second countable. The product over the finite set of infinite places is second countable.

## D9. `GlobalTheory.AdelicUnitaryTop.t2Space_infiniteAdeleRing_of_numberField_field` (theorem)

Let $F$ be a number field. Then the infinite adele ring $\mathrm{InfiniteAdeleRing}(F)$ is Hausdorff, i.e. it satisfies the $T_2$ separation axiom.

Proof: The infinite adele ring is the product over the infinite places of the completions $v.\mathrm{Completion}$. Each completion is Hausdorff, and a product of Hausdorff spaces is Hausdorff. The result follows from the corresponding instance for the product.

## D10. `GlobalTheory.AdelicUnitaryTop.locallyCompact_adele` (theorem)

Let $F$ be a number field. Then the adele ring $\mathrm{AdeleRing}(\mathcal O_F,F)$ is locally compact.

Proof: The adele ring is the product of the infinite adele ring and the finite adele ring. The finite adele ring is locally compact by D5. The infinite adele ring is a product over the finite set of infinite places of locally compact completions, hence locally compact. The product of locally compact spaces is locally compact, giving the result.

## D11. `GlobalTheory.AdelicUnitaryTop.secondCountable_adele` (theorem)

Let $F$ be a number field. Then the adele ring $\mathrm{AdeleRing}(\mathcal O_F,F)$ is second countable.

Proof: The adele ring is the product of the infinite adele ring and the finite adele ring. The finite adele ring is second countable by D6. The infinite adele ring is second countable by D8. A product of second-countable spaces is second countable.

## D12. `GlobalTheory.AdelicUnitaryTop.t2Space_adeleRing_numberField` (theorem)

Let $F$ be a number field. Then the adele ring $\mathrm{AdeleRing}(\mathcal O_F,F)$ is Hausdorff, i.e. it satisfies the $T_2$ separation axiom.

Proof: The adele ring is the product of the infinite adele ring and the finite adele ring. The finite adele ring is Hausdorff by D7. The infinite adele ring is Hausdorff by D9. A product of Hausdorff spaces is Hausdorff.

## D13. `GlobalTheory.AdelicUnitaryTop.nonempty_homeomorph` (theorem)

Let $F$ and $E$ be fields in `Type`, with $E$ an $F$-algebra and finite-dimensional over $F$. Let $R$ be a commutative ring in `Type`, an $F$-algebra, equipped with a topology making it a topological ring. Then there exists a homeomorphism

$$
R\otimes_F E \;\cong_{\mathrm{top}}\; \bigl(\mathrm{Fin}(\dim_F E)\to R\bigr),
$$

where the tensor product is given the $R$-module topology and the right-hand side has the product topology. Equivalently, the type of such homeomorphisms is nonempty.

Proof: A basis of $E$ over $F$ induces an $R$-basis of $R\otimes_F E$, giving a linear equivalence between $R\otimes_F E$ and functions from a finite set of size $\dim_F E$ to $R$. The tensor product carries the module topology over $R$. Both the equivalence and its inverse are $R$-linear, hence continuous by `IsModuleTopology.continuous_of_linearMap`. Together they form a homeomorphism, proving nonemptiness of the homeomorphism type.

## D14. `GlobalTheory.AdelicUnitaryTop.continuous_sigR` (theorem)

Let $F$ and $E$ be fields in `Type`, with $E$ an $F$-algebra and finite-dimensional over $F$. Let $R$ be a commutative $F$-algebra in `Type`, equipped with a topology making it a topological ring. Let $\sigma$ be an $F$-algebra endomorphism of $E$. Then the ring homomorphism $\mathrm{sigR}(R,\sigma)$ from $R\otimes_F E$ to itself, induced by the identity on $R$ and $\sigma$ on $E$, is continuous with respect to the module topology on the tensor product.

Proof: The map $\mathrm{sigR}(R,\sigma)$ is the underlying linear map of the tensor-product map induced by the identity on $R$ and $\sigma$ on $E$, hence is $R$-linear. The tensor product is equipped with the module topology over $R$. By `IsModuleTopology.continuous_of_linearMap`, every $R$-linear map between such module-topologized spaces is continuous. Therefore $\mathrm{sigR}(R,\sigma)$ is continuous.

## D15. `GlobalTheory.AdelicUnitaryTop.lcsc_HA` (theorem)

Let $F$ and $E$ be fields in `Type`, with $E$ an $F$-algebra and finite-dimensional over $F$. Let $R$ be a commutative $F$-algebra in `Type`, equipped with a topology making it a topological ring. Assume $R$ is locally compact, second countable, and Hausdorff. Let $\sigma$ be an $F$-algebra endomorphism of $E$, let $M$ be a natural number, and let $J$ be an $M\times M$ matrix over $E$. Then the space $HA(R,\sigma,J)$ is locally compact, second countable, and Hausdorff:

$$
\mathrm{LocallyCompactSpace}(HA(R,\sigma,J))
\ \text{and}\
\mathrm{SecondCountableTopology}(HA(R,\sigma,J))
\ \text{and}\
T_2(HA(R,\sigma,J)).
$$

Proof: This is a direct application of the referenced theorem `UpperTheory.Reformulated.B.Yzd4.lcsc_HA`, with the same hypotheses and the same parameters $R$, $\sigma$, $M$, and $J$.

## D16. `GlobalTheory.AdelicUnitaryTop.lcsc_adelicUnitary` (theorem)

For any types $F$ and $E$ in `Type`, assume $F$ is a number field and $E$ is a number field, with $E$ an $F$-algebra. Let $\sigma$ be an $F$-algebra endomorphism of $E$, let $M$ be a natural number, and let $J$ be an $M\times M$ matrix over $E$. Then the space $HA(AF(F),\sigma,J)$ is locally compact, second countable, and Hausdorff:

$$
\mathrm{LocallyCompactSpace}(HA(AF(F),\sigma,J))
\ \text{and}\
\mathrm{SecondCountableTopology}(HA(AF(F),\sigma,J))
\ \text{and}\
T_2(HA(AF(F),\sigma,J)).
$$

Proof: Take $R=AF(F)$, the adele ring of $F$. By D10, $R$ is locally compact; by D11, it is second countable; by D12, it is Hausdorff. The adele ring is a topological ring. Applying D15 with this $R$ and with the given $\sigma$, $M$, and $J$ yields the required triple of local compactness, second countability, and Hausdorffness for $HA(AF(F),\sigma,J)$.
