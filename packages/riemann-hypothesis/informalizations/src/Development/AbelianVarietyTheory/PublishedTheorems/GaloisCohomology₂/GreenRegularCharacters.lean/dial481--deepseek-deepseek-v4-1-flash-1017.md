---
module: "src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisCohomology₂/GreenRegularCharacters.lean"
declarations: ["GlobalTheory.Published.IsRegularChar"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "890ea70e555229ff7bac3b996f1ab8c12f0c36ed18478400af6f1f13c9efae5e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 1, "wrong": 1}
---

# Setting

The module is in a `noncomputable section`, in the namespace `GlobalTheory.Published`, with `Polynomial` and `GlobalTheory.GLq` opened. Both listed declarations are definitions of propositions.

In D1 the field type $K$ is introduced as `K : Type`, i.e. a type in universe `Type` (Type 0). In D2 the quantified field type $K$ is also explicitly `K : Type`. The types `GlobalTheory.GLq.Gn g d` and `GlobalTheory.GLq.Mt g d` are also types in `Type` as given in the reference material. We use $K^\times$ and $\mathbb C^\times$ for the unit groups. A map $K^\times \to^* \mathbb C^\times$ is a multiplicative monoid homomorphism. Powers of such a homomorphism are pointwise, and exponentiation is right-associated in the source: $\theta^{g^i}$ means $\theta^{(g^i)}$, not $(\theta^g)^i$. Similarly, for $z \in K^\times$, $z^{g^i}$ means $z^{(g^i)}$. The reference declarations `GlobalTheory.GLq.Gn`, `GlobalTheory.GLq.Mt`, and `GlobalTheory.GLq.IsCusp` are used below as in the reference material.

## D1. `GlobalTheory.Published.IsRegularChar`

For natural numbers $g,d$, an implicit field $K$ in universe `Type`, and an explicit multiplicative character

$$
\theta : K^\times \to^* \mathbb C^\times,
$$

the proposition `GlobalTheory.Published.IsRegularChar g d θ` is defined as follows: for all natural numbers $i,j$, if $i<d$, $j<d$, and

$$
\theta^{g^i} = \theta^{g^j}
$$

as pointwise powers of the homomorphism $\theta$, then $i=j$. Equivalently, the $d$ homomorphisms

$$
\theta^{g^0},\theta^{g^1},\ldots,\theta^{g^{d-1}}
$$

are pairwise distinct. There is no assumption that $g$ is prime or that $d>0$. The parameters are $g$ and $d$ explicitly, $K$ implicitly with its field structure, and $\theta$ explicitly. The result is a proposition.

## D2. `GlobalTheory.Published.GreenRegularCharacters`

`GlobalTheory.Published.GreenRegularCharacters` is a closed proposition. It asserts the following.

For every natural number $g$ with an instance assumption that $g$ is prime, for every natural number $d$ with $0<d$, for every field $K$ in universe `Type` equipped with a field structure, an algebra structure over $\mathbb Z/g\mathbb Z$, and satisfying

$$
\operatorname{finrank}_{\mathbb Z/g\mathbb Z}(K)=d,
$$

there exists a function

$$
\tau : (K^\times \to^* \mathbb C^\times) \to \bigl(\texttt{GlobalTheory.GLq.Gn } g\,d \to \mathbb C\bigr),
$$

i.e. $\tau$ sends each multiplicative character $\theta : K^\times \to^* \mathbb C^\times$ to a complex-valued function on `GlobalTheory.GLq.Gn g d`, such that the following three conditions hold.

1. For every $\theta$, if `GlobalTheory.Published.IsRegularChar g d θ` holds, then:
   - the function $\tau(\theta)$ is a cusp form in the sense of `GlobalTheory.GLq.IsCusp`, i.e. `GlobalTheory.GLq.IsCusp (τ θ)`;
   - evaluating $\tau(\theta)$ at the identity element $1$ of `GlobalTheory.GLq.Gn g d` gives
     

$$
\tau(\theta)(1)
     =
     \prod_{i=1}^{d-1}\bigl(g^i-1\bigr),
$$

     where the product is over the finset $\operatorname{Ico}(1,d)=\{i\in\mathbb N\mid 1\le i<d\}$, the integer $g$ is coerced to $\mathbb C$, and the product is in $\mathbb C$;
   - for every $y\in \texttt{GlobalTheory.GLq.Gn } g\,d$, if the characteristic polynomial of $y$, viewed as an element of `GlobalTheory.GLq.Mt g d`, is irreducible over $\mathbb Z/g\mathbb Z$, then for every $z\in K^\times$ such that $z$, viewed as an element of $K$, is a root of that characteristic polynomial, i.e.
     

$$
\operatorname{aeval}(z)(\operatorname{charpoly}(y))=0,
$$

     one has
     

$$
\tau(\theta)(y)
     =
     (-1)^{d-1}
     \sum_{i=0}^{d-1}
     \bigl(\theta(z^{g^i})\bigr),
$$

     where the sum is over $i\in\{0,\ldots,d-1\}$, $\theta(z^{g^i})\in\mathbb C^\times$ is coerced to $\mathbb C$, and the sum is in $\mathbb C$. Here the quantifier over $z$ is inside the quantifier over $y$: for each such $y$, every unit $z\in K^\times$ that is a root of the characteristic polynomial satisfies the displayed formula.

2. For all multiplicative characters $\theta,\theta' : K^\times \to^* \mathbb C^\times$, if both are regular in the sense of `GlobalTheory.Published.IsRegularChar g d`, then
   

$$
\tau(\theta)=\tau(\theta')
   \quad\Longleftrightarrow\quad
   \exists\, i<d,\ \theta'=\theta^{g^i},
$$

   where equality of the $\tau$-values is equality of functions on `GlobalTheory.GLq.Gn g d`, and $\theta^{g^i}$ is the pointwise $g^i$-th power of the homomorphism $\theta$.

3. For every complex-valued function
   

$$
\chi : \texttt{GlobalTheory.GLq.Gn } g\,d \to \mathbb C,
$$

   if $\chi$ is a cusp form in the sense of `GlobalTheory.GLq.IsCusp`, then there exists a multiplicative character $\theta : K^\times \to^* \mathbb C^\times$ such that `GlobalTheory.Published.IsRegularChar g d θ` holds and $\chi=\tau(\theta)$.

The definition has no explicit parameters of its own; the quantifiers and assumptions above are part of its body. In those quantifiers, $g$, $d$, and $K$ are explicit binders; the prime assumption on $g$, the field structure on $K$, and the algebra structure of $K$ over $\mathbb Z/g\mathbb Z$ are instance assumptions; the condition on the finrank is a hypothesis. No proof is attached, since this is a definition of a proposition.
