---
module: "src/Formalism/FockGram/FockGramProofs/FockHerm.lean"
declarations: ["Formalism.E.fischerInnerConjSymm_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6b531d644f6f9e3534bfaec729c788c93aa08019dadb382f2b5c039f9cf48d99", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the `MvPolynomial` namespace and places its declaration in the namespace `Formalism.E`. There are no ambient variables, parameters, or hypotheses stated outside the declaration. No definition or theorem in the module is marked noncomputable; the proof uses classical logic. In the proposition `Formalism.E.FockHerm`, the types $R$ and $\tau$ are required to lie in `Type` (the lowest universe), not in arbitrary universes. The typeclass assumptions occur in the order `CommRing R`, then `StarRing R`.

## D1. `Formalism.E.fischerInnerConjSymm_holds`

This theorem has statement `Formalism.E.FockHerm`. Unfolding that proposition, it says: for every type $R$ in `Type`, every type $\tau$ in `Type`, every commutative ring structure on $R$, every star-ring structure on $R$, and all $f,g : \mathrm{MvPolynomial}\ \tau\ R$,

$$
\operatorname{star}(\operatorname{fock} f g)=\operatorname{fock} g f.
$$

Equivalently, since

$$
\operatorname{fock} f g
=
\sum_{m\in \operatorname{supp} f}
f.\operatorname{coeff} m \cdot \operatorname{star}(g.\operatorname{coeff} m)\cdot
(\operatorname{mfact} m : R),
$$

the theorem asserts the Hermitian symmetry of the fock pairing: the star of the pairing of $f$ and $g$ equals the pairing of $g$ and $f$. There are no additional hypotheses beyond those contained in `Formalism.E.FockHerm`.

Proof description: the proof introduces $R$, $\tau$, the ring and star structures, and $f,g$, and uses classical logic. It unfolds `Formalism.E.fock` on both sides, so the left side becomes the star of a finite sum over $\operatorname{supp} f$, while the right side is a finite sum over $\operatorname{supp} g$. It applies `star_sum` to move the star inside the left finite sum. It also records that coefficients vanish outside their support: if $m\notin \operatorname{supp} f$, then $f.\operatorname{coeff} m=0$, and if $m\notin \operatorname{supp} g$, then $g.\operatorname{coeff} m=0$.

Using `Finset.sum_subset` with `Finset.subset_union_left` and `Finset.subset_union_right`, the proof extends the left sum from $\operatorname{supp} f$ to the common finite set $\operatorname{supp} f\cup \operatorname{supp} g$, and similarly extends the right sum from $\operatorname{supp} g$ to the same union; the added terms vanish by the coefficient-zero facts. After rewriting both sides as sums over this common finite set, it applies `Finset.sum_congr` to reduce the goal to equality of the summands for each $m$ in the union. For a fixed $m$, the summand equality follows by simplifying the star of a product. If $f_m=f.\operatorname{coeff} m$, $g_m=g.\operatorname{coeff} m$, and $c=(\operatorname{mfact} m : R)$, then

$$
\operatorname{star}(f_m\cdot \operatorname{star}(g_m)\cdot c)
=
c\cdot g_m\cdot \operatorname{star}(f_m),
$$

using `star_mul`, `star_star`, the fact that the natural-number scalar $c$ is fixed by star, and commutativity and associativity of multiplication in $R$. This equals the right-hand summand

$$
g_m\cdot \operatorname{star}(f_m)\cdot c.
$$

Thus the two sums are equal, proving $\operatorname{star}(\operatorname{fock} f g)=\operatorname{fock} g f$, and hence proving `Formalism.E.FockHerm`.
