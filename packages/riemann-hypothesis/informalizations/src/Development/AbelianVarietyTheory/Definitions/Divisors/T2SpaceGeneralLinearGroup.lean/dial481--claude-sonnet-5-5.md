---
module: "src/Development/AbelianVarietyTheory/Definitions/Divisors/T2SpaceGeneralLinearGroup.lean"
declarations: ["GlobalTheory.SplitFlip.mem_KO_iff", "GlobalTheory.SplitFlip.isEmbedding_val_GL", "GlobalTheory.SplitFlip.t2Space_general_linear_group", "GlobalTheory.SplitFlip.secondCountable_GL", "GlobalTheory.SplitFlip.locallyCompact_GL", "GlobalTheory.SplitFlip.isOpen_intMatrix", "GlobalTheory.SplitFlip.isOpen_KO", "GlobalTheory.SplitFlip.isCompact_KO", "GlobalTheory.SplitFlip.hom_eq_one_of_center", "GlobalTheory.SplitFlip.borel_GL"]
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7d5bd62d4127d1dda33d612478dd492a5bffe7650eb8eeae2060b6025fbe810a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 22, "undecided": 5, "verified": 10, "wrong": 7}
---

# Setting

This module records topological and measure-theoretic facts about the general linear group over a nonarchimedean local field: its topology, its standard maximal compact subgroup, diagonal elements, unimodularity, and a normalisation of Haar measure.

All declarations live in the namespace `GlobalTheory.SplitFlip`, inside a noncomputable section. The namespaces for measure theory, valuative relations, matrices and topology are open, together with the scoped notation for nonnegative reals, extended nonnegative reals and pointwise operations. The namespaces `GlobalTheory.SplitWeil` and `GlobalTheory.SplitWeil.Model` are also open. The module uses Mathlib and the earlier results listed in the supplied context.

**Ambient data.** Throughout, $k$ is a type (in an arbitrary universe) carrying a field structure, a valuative relation, a topological space structure, and the property of being a nonarchimedean local field. The index type $n$ is an arbitrary type (independent universe) that is finite (a `Fintype`) with decidable equality. We write $\mathcal O$ for the ring of integers of the valuation attached to the valuative relation on $k$, and $\mathrm{GL}_n(k)$ for Mathlib's general linear group, namely the units of the ring of $n \times n$ matrices over $k$. For $g \in \mathrm{GL}_n(k)$, its underlying matrix is the value of the unit, and $g^{-1}$ denotes the group inverse. Matrices carry the product topology, and the general linear group carries the usual topology on units. The subgroup $K_{\mathcal O} \le \mathrm{GL}_n(k)$ is the one called `GlobalTheory.SplitWeil.KO` in the context: the range of the map of general linear groups induced by the inclusion $\mathcal O \to k$.

Some declarations deliberately drop part of this ambient data; this is stated explicitly in each case. Where nothing is said, all of the hypotheses above are assumed.

A useful input from the context is that $k$ is second countable and Hausdorff.

# Integral points and topology

## D1: `GlobalTheory.SplitFlip.mem_KO_iff` (theorem)

For every $g \in \mathrm{GL}_n(k)$ (explicit argument), $g$ belongs to $K_{\mathcal O}$ if and only if both of the following hold: first, every entry $g_{ij}$ of the matrix of $g$ lies in $\mathcal O$; and second, every entry $(g^{-1})_{ij}$ of the matrix of the inverse lies in $\mathcal O$. Both conditions quantify over all $i, j \in n$.

*Proof idea.* The forward direction is immediate from the definition of the range, using that the induced group map commutes with inverses. Conversely, lift the matrices of $g$ and $g^{-1}$ to matrices over $\mathcal O$; since the entrywise inclusion of matrix rings is injective, the two lifts are mutually inverse and give a unit over $\mathcal O$ mapping to $g$.

## D2: `GlobalTheory.SplitFlip.isEmbedding_val_GL` (theorem)

The map sending $g \in \mathrm{GL}_n(k)$ to its underlying $n \times n$ matrix over $k$ is a topological embedding.

*Proof idea.* Apply the criterion for units to be embedded via their values, using the matrix inverse $A \mapsto A^{-1}$: it is continuous at every invertible matrix because the determinant is then nonzero and inversion in $k$ is continuous there.

## D3: `GlobalTheory.SplitFlip.t2Space_general_linear_group` (instance)

A named instance: the space $\mathrm{GL}_n(k)$ is Hausdorff (T2). It follows from the Hausdorff property of $k$.

## D4: `GlobalTheory.SplitFlip.secondCountable_GL` (instance)

A named instance: the space $\mathrm{GL}_n(k)$ is second countable. This follows from D2 and second countability of the matrix space.

## D5: `GlobalTheory.SplitFlip.locallyCompact_GL` (instance)

A named instance: the space $\mathrm{GL}_n(k)$ is locally compact. The units embed as a closed subspace of the product of the matrix space with its opposite, and the matrix space is locally compact.

## D6: `GlobalTheory.SplitFlip.isOpen_intMatrix` (theorem)

Here the decidable equality on $n$ is omitted; $n$ is still finite, and $k$ keeps all its structure. Let $m$ be a further type (implicit argument, its own universe) which is finite. Then the set of matrices $A$ with rows indexed by $m$ and columns indexed by $n$, over $k$, such that $A_{ij} \in \mathcal O$ for all $i \in m$ and $j \in n$, is open.

*Proof idea.* It is a finite intersection of preimages of the open set $\mathcal O$ under the continuous coordinate maps.

## D7: `GlobalTheory.SplitFlip.isCompact_intMatrix` (theorem)

Here both the finiteness of $n$ and its decidable equality are omitted, so $n$ is an arbitrary type; $k$ keeps all its structure. Let $m$ be an arbitrary type (implicit argument, no finiteness assumed). Then the set of $m \times n$ matrices over $k$ all of whose entries lie in $\mathcal O$ is compact.

*Proof idea.* The set is an iterated product of copies of the compact set $\mathcal O$.

## D8: `GlobalTheory.SplitFlip.isOpen_KO` (theorem)

The subgroup $K_{\mathcal O}$, viewed as a subset of $\mathrm{GL}_n(k)$, is open.

*Proof idea.* By D1 it is the intersection of the preimages of the open set of integral matrices from D6 under the value map and under the value-of-inverse map, both continuous.

## D9: `GlobalTheory.SplitFlip.isCompact_KO` (theorem)

The subgroup $K_{\mathcal O}$, viewed as a subset of $\mathrm{GL}_n(k)$, is compact.

*Proof idea.* If $M$ is the compact set of integral square matrices (D7), then by D1 the set $K_{\mathcal O}$ is the preimage of $M \times M^{\mathrm{op}}$ under the closed embedding $g \mapsto (g, (g^{-1})^{\mathrm{op}})$.

# Diagonal elements

For D10 through D14 the valuative relation, the topology and the local field property on $k$ are all omitted: $k$ is only a field, while $n$ remains finite with decidable equality.

## D10: `GlobalTheory.SplitFlip.diagGL` (def)

Given a family $c : n \to k^\times$ of units (explicit argument), this is the element of $\mathrm{GL}_n(k)$ whose matrix is the diagonal matrix with $i$-th entry $c_i$ (regarded in $k$), and whose inverse matrix is the diagonal matrix with $i$-th entry $c_i^{-1}$ (the inverse taken in $k^\times$, then regarded in $k$). The two inverse identities follow from the product rule for diagonal matrices.

## D11: `GlobalTheory.SplitFlip.diagGL_val` (theorem)

Tagged as a simp lemma. For every $c : n \to k^\times$, the underlying matrix of the element from D10 equals the diagonal matrix $\operatorname{diag}(i \mapsto c_i)$, with each $c_i$ coerced to $k$. This holds by definition.

## D12: `GlobalTheory.SplitFlip.det_diagGL` (theorem)

For every $c : n \to k^\times$, the determinant homomorphism of the general linear group (Mathlib's `Matrix.GeneralLinearGroup.det`, with values in $k^\times$) applied to the element of D10 equals $\prod_{i \in n} c_i$, an equality in $k^\times$.

## D13: `GlobalTheory.SplitFlip.diagHom` (def)

The monoid homomorphism from the group of functions $n \to k^\times$ (pointwise multiplication) to $\mathrm{GL}_n(k)$ whose underlying function is exactly the map of D10. It preserves the identity and products.

## D14: `GlobalTheory.SplitFlip.hom_eq_one_of_center` (theorem)

Let $\Delta$ be a monoid homomorphism from $\mathrm{GL}_n(k)$ to the multiplicative monoid of nonnegative real numbers $\mathbb R_{\ge 0}$ (explicit). Assume (explicit hypothesis) that for every $z \in \mathrm{GL}_n(k)$ which commutes with all elements, meaning $z h = h z$ for every $h$, one has $\Delta(z) = 1$. Then for every $g \in \mathrm{GL}_n(k)$ (explicit, coming after the hypothesis), $\Delta(g) = 1$.

*Proof idea.* All values of $\Delta$ are nonzero, so $\Delta$ takes equal values on conjugate elements. Conjugating by permutation matrices shows that $\Delta$ of a diagonal element is unchanged when its entries are permuted by any $\sigma$. The product of all these permuted families is a constant family, hence gives a central scalar element; therefore $\Delta(\operatorname{diag} c)^{n!} = 1$, and so $\Delta(\operatorname{diag} c) = 1$. Now use induction over invertible matrices generated by diagonal matrices and transvections. A transvection $1 + c E_{ij}$ with $i \ne j$ is conjugate to its inverse by the diagonal matrix having $-1$ in position $i$ and $1$ elsewhere, so the square of its image is $1$, whence its image is $1$. Products are handled by multiplicativity.

# Haar measure

From here on we additionally assume that $k$ carries a measurable space structure which is its Borel structure. All the original ambient hypotheses are in force again. Matrices carry the product measurable structure (the context instance), and the general linear group carries the measurable structure on units induced from it.

## D15: `GlobalTheory.SplitFlip.borel_GL` (instance)

A named instance: $\mathrm{GL}_n(k)$ is a Borel space. Use the context fact that the value map is a measurable embedding, together with D2.

## D16: `GlobalTheory.SplitFlip.isMulRightInvariant_of_haar` (instance)

A named instance. Let $\mu$ be a measure on $\mathrm{GL}_n(k)$ (explicit) which is a Haar measure (instance argument). Then $\mu$ is invariant under right multiplication. In other words, the group is unimodular.

*Proof idea.* The modular character is a homomorphism to $\mathbb R_{\ge 0}$. For central $z$, right translation by $z$ equals left translation, so evaluating on $K_{\mathcal O}$, which has finite nonzero measure by D8 and D9, shows the character is $1$ at $z$. Apply D14.

## D17: `GlobalTheory.SplitFlip.haarVol` (def)

For a subgroup $J \le \mathrm{GL}_n(k)$ (explicit argument), this is a measure on $\mathrm{GL}_n(k)$. Let $\lambda$ be Mathlib's canonical Haar measure `MeasureTheory.Measure.haar` on this locally compact group. The definition is the scalar multiple $\lambda(J)^{-1} \cdot \lambda$, where $\lambda(J)$ is the measure of the underlying set of $J$ and the inverse is taken in the extended nonnegative reals.

## D18: `GlobalTheory.SplitFlip.haar_ne_zero_ne_top` (theorem)

Arguments in order: a measure $\mu$ on $\mathrm{GL}_n(k)$ (explicit) that is a Haar measure (instance argument); a subgroup $J$ (implicit); a hypothesis that the underlying set of $J$ is open; and a hypothesis that $J \le K_{\mathcal O}$. Conclusion: the conjunction $\mu(J) \ne 0$ and $\mu(J) \ne \infty$.

*Proof idea.* A nonempty open set has positive Haar measure, and $J$ lies in a compact set by D9.

## D19: `GlobalTheory.SplitFlip.isHaarMeasure_haarVol` (theorem)

For a subgroup $J$ (implicit) whose underlying set is open (first explicit hypothesis) and with $J \le K_{\mathcal O}$ (second explicit hypothesis), the measure of D17 associated with $J$ is a Haar measure. It is a finite nonzero rescaling of $\lambda$, by D18.

## D20: `GlobalTheory.SplitFlip.haarVol_self` (theorem)

Under the same hypotheses as D19 ($J$ implicit, then openness of $J$, then $J \le K_{\mathcal O}$), the measure of D17 associated with $J$ assigns to the set $J$ the value $1$.

## D21: `GlobalTheory.SplitFlip.eq_haarVol` (theorem)

Arguments in order: a measure $\mu$ on $\mathrm{GL}_n(k)$ (explicit) that is a Haar measure (instance argument); a subgroup $J$ (implicit); openness of the underlying set of $J$; the inclusion $J \le K_{\mathcal O}$; and the normalisation $\mu(J) = 1$. Conclusion: $\mu$ equals the measure of D17 associated with $J$.

*Proof idea.* By D19 and uniqueness of left invariant measures, $\mu$ is a nonnegative real multiple of that measure (the Haar scalar factor). Evaluating on $J$ and using D20 shows that the multiple is $1$.

## D22: `GlobalTheory.SplitFlip.isHaarMeasure_haarVol_KO` (instance)

A named instance: the measure of D17 associated with the subgroup $K_{\mathcal O}$ is a Haar measure. Apply D19 with D8 and the reflexive inclusion.
