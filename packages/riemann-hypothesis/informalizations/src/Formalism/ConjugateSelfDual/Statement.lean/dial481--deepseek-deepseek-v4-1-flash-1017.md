---
module: "src/Formalism/ConjugateSelfDual/Statement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the basic objects used to discuss, for a field extension $\Omega/F$, the group of $F$-automorphisms of $\Omega$, its cyclotomic character into the units of the $\ell$-adic algebraic closure, and the local conditions defining places lying over a prime, inertia, and Frobenius behavior at a valuation. The emphasis is on the definitions themselves: an automorphism group, a coefficient field for $\ell$-adic characters, a cyclotomic homomorphism, a place-over relation for valuation subrings, the residue cardinality of a height-one prime, the inertia set, and a Frobenius predicate.

<!-- lean: Formalism.ConjugateSelfDual.G -->
**Definition 1 (Automorphism group of an algebra extension).** Let $F$ and $\Omega$ be fields, and suppose that $\Omega$ is an $F$-algebra. The automorphism group $\operatorname{Aut}_F(\Omega)$ is the group, under composition, of field automorphisms of $\Omega$ that fix $F$ pointwise. Equivalently, it is the group of $F$-algebra automorphisms of $\Omega$.

<!-- lean: Formalism.ConjugateSelfDual.Qbar -->
**Definition 2 ($\ell$-adic algebraic closure).** For a prime $\ell$, let $\mathbb Q_\ell$ be the $\ell$-adic field. The type `Qbar l` is defined as `PadicAlgCl l`, the $\ell$-adic algebraic closure. This field $\mathcal Q_\ell$ is the coefficient field used for the $\ell$-adic cyclotomic character below.

<!-- lean: Formalism.ConjugateSelfDual.cyc -->
**Definition 3 (Cyclotomic character on $F$-automorphisms).** Let $F$ and $\Omega$ be fields with $\Omega$ an $F$-algebra, and let $\ell$ be a prime. The map `cyc F Ω l` is the monoid homomorphism

$$
\chi_\ell \colon \operatorname{Aut}_F(\Omega) \longrightarrow (\mathcal Q_\ell)^\times
$$

defined as follows. For $\sigma \in \operatorname{Aut}_F(\Omega)$, first form the ring automorphism of $\Omega$ underlying $\sigma$ via `MulSemiringAction.toRingAut`. Second, apply the $\ell$-adic cyclotomic character of $\Omega$ (which records the action of a ring automorphism of $\Omega$ on $\ell$-power roots of unity as a unit in $\mathbb Z_\ell$, formalized by `cyclotomicCharacter (Ω) l`). Third, map this unit through the monoid homomorphism on units induced by the composite ring homomorphism

$$
\mathbb Z_\ell \xrightarrow{\mathrm{PadicInt.Coe}} \mathbb Q_\ell \xrightarrow{\mathrm{algebraMap}} \mathcal Q_\ell .
$$

The result is an element of $(\mathcal Q_\ell)^\times$. This is exactly the composition in the Lean definition `cyc F Ω l`.

<!-- lean: Formalism.ConjugateSelfDual.IsPlaceOver -->
**Definition 4 (Place lying over a height-one prime).** Let $F$ be a field, let $\mathcal O_F$ be the ring `NumberField.RingOfIntegers F` (the integral closure of $\mathbb Z$ in $F$), let $\Omega$ be a field with an $F$-algebra structure, let $A$ be a valuation subring of $\Omega$ with associated valuation $\nu_A$, and let $\mathfrak p$ be a height-one prime of $\mathcal O_F$. The valuation subring $A$ lies over $\mathfrak p$ if, for every $x \in \mathcal O_F$, one has

$$
\nu_A(x) < 1 \quad \Longleftrightarrow \quad x \in \mathfrak p,
$$

where $x$ on the left is viewed inside $\Omega$ via the composite $\mathcal O_F \hookrightarrow F \to \Omega$. Since the maximal ideal of $A$ is $\{y \in \Omega : \nu_A(y) < 1\}$, this says exactly that the contraction of the maximal ideal of $A$ to $\mathcal O_F$ is $\mathfrak p$.

<!-- lean: Formalism.ConjugateSelfDual.normV -->
**Definition 5 (Prime norm as residue cardinality).** Let $F$ be an arbitrary field (not assumed to be a number field), and let $\mathcal O_F$ be the ring `NumberField.RingOfIntegers F` (the integral closure of $\mathbb Z$ in $F$). Let $\mathfrak p$ be a height-one prime of $\mathcal O_F$. The prime norm $N(\mathfrak p) \in \mathbb N$ is the natural-number cardinality of the quotient ring $\mathcal O_F/\mathfrak p$,

$$
N(\mathfrak p) = \#\left(\mathcal O_F/\mathfrak p\right),
$$

with the convention that $N(\mathfrak p) = 0$ if $\mathcal O_F/\mathfrak p$ is infinite. When $F$ is a number field, $\mathcal O_F/\mathfrak p$ is finite and $N(\mathfrak p)$ is the cardinality of the residue field at the finite place $\mathfrak p$.

For the next two definitions, let $F$ and $\Omega$ be fields with $\Omega$ an $F$-algebra, and let $A$ be a valuation subring of $\Omega$ with valuation $\nu_A$. Let $\mathfrak m_A = \{x \in \Omega : \nu_A(x) < 1\}$ be the maximal ideal of $A$. Let $D_A$ denote the decomposition subgroup of $A$ inside $\operatorname{Aut}_F(\Omega)$: the subgroup of $F$-automorphisms of $\Omega$ that preserve the valuation subring $A$.

<!-- lean: Formalism.ConjugateSelfDual.Inertia -->
**Definition 6 (Inertia set at a valuation).** The inertia set $I(A)$ is the set of all $\sigma \in \operatorname{Aut}_F(\Omega)$ such that:

1. $\sigma \in D_A$, so $\sigma$ preserves the valuation subring $A$;
2. for every $x \in \Omega$ with $\nu_A(x) \le 1$, equivalently for every $x \in A$, one has

$$
\nu_A(\sigma(x)-x) < 1.
$$

Thus $\sigma$ preserves the valuation ring and acts trivially on its residue field $A/\mathfrak m_A$.

<!-- lean: Formalism.ConjugateSelfDual.IsFrob -->
**Definition 7 (Frobenius condition at a valuation).** For a natural number $q$, an $F$-automorphism $\sigma \in \operatorname{Aut}_F(\Omega)$ satisfies the $q$-Frobenius condition at $A$ if:

1. $\sigma \in D_A$, so $\sigma$ preserves the valuation subring $A$;
2. for every $x \in \Omega$ with $\nu_A(x) \le 1$, equivalently for every $x \in A$, one has

$$
\nu_A(\sigma(x)-x^q) < 1.
$$

Equivalently, on the residue field $A/\mathfrak m_A$, the automorphism $\sigma$ induces the $q$-power map $y \mapsto y^q$. The natural number $q$ is arbitrary in this predicate.
