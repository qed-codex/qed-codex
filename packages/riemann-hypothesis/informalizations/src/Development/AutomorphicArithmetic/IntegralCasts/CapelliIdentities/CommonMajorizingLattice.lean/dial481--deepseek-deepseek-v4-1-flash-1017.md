---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/CapelliIdentities/CommonMajorizingLattice.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The module establishes a common-denominator statement for finite subsets of a number field: given finitely many elements of a number field, there is a single nonzero integer whose image in the field makes all those elements integral over the integers. The proof applies the standard clearing-denominators result for a domain and its fraction field, taking the domain to be the integers and the fraction field to be the rationals; the number-field hypothesis supplies algebraicity over the rationals.

<!-- lean: UpperTheory.Reformulated.B.CommonMajorizingLattice.majLattice_common -->
**Theorem 1 (Common integral multiple).** Let $K$ be a number field and let $t$ be a finite subset of $K$. Then there exists a nonzero integer $d$ such that for every $a \in t$, the product $\iota(d)a$ is integral over $\mathbb Z$, where $\iota:\mathbb Z\to K$ is the canonical ring homomorphism.

*Proof.* Since $K$ is a number field, it is a finite extension of $\mathbb Q$, so every element of $K$ is algebraic over $\mathbb Q$. The standard clearing-denominators lemma says: if $A$ is a domain with fraction field $F$, and $L$ is an algebraic extension of $F$, then every finite subset of $L$ admits a nonzero $c \in A$ such that $c x$ is integral over $A$ for each element $x$ of that subset. One proves this by choosing, for each element, a monic polynomial over $F$ satisfied by it, clearing denominators in its coefficients, and combining the finitely many resulting nonzero denominators. Apply this lemma with $A=\mathbb Z$, $F=\mathbb Q$, and $L=K$. The finiteness of $t$ is exactly the finiteness hypothesis of the lemma, and the number-field hypothesis provides the required algebraicity over $\mathbb Q$. We obtain a nonzero integer $d$ such that the integer scalar multiple $d\cdot a$ is integral over $\mathbb Z$ for every $a \in t$. In a field, integer scalar multiplication agrees with multiplication by the image of the integer under the canonical map $\mathbb Z\to K$, so $d\cdot a=\iota(d)a$. Hence $\iota(d)a$ is integral over $\mathbb Z$ for every $a\in t$, as required. $\square$
