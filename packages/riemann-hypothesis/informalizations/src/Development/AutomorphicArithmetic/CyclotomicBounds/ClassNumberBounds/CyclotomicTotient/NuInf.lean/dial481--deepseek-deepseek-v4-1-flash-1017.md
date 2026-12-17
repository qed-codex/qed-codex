---
module: "src/Development/AutomorphicArithmetic/CyclotomicBounds/ClassNumberBounds/CyclotomicTotient/NuInf.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module introduces three definitions in the arithmetic of $\ell$-adic units. The first two attach to a homomorphism from an arbitrary group into the units of the $\ell$-adic integers two closely related valuation profiles: one taking values in the natural numbers, and one taking values in the extended natural numbers. The third defines, for a field extension $E\subseteq \Omega$, a homomorphism from the group of $E$-algebra automorphisms of $\Omega$ to the units of the $\ell$-adic integers, obtained by composing an imported monoid homomorphism on ring automorphisms of $\Omega$ with the forgetful map from $E$-algebra automorphisms to ring automorphisms. There are no theorems in the module; its content is these three constructions.

Throughout, let $\ell$ be a prime, let $\mathbb Z_\ell$ be the ring of $\ell$-adic integers, and let $\mathbb Z_\ell^\times$ be its group of multiplicative units. Let $\mathbb N_\infty=\mathbb N\cup\{\infty\}$ be the extended natural numbers, ordered so that every natural number is below $\infty$. For $x\in\mathbb Z_\ell$, write $\operatorname{ord}_\ell(x)$ for the largest $e\in\mathbb N$ such that $\ell^e\mid x$, with $\operatorname{ord}_\ell(0)=\infty$.

<!-- lean: KStar.Tree.nuOf -->
**Definition 1 (Finite $\ell$-adic valuation profile).** Let $\Gamma$ be a group, let $\varepsilon:\Gamma\to\mathbb Z_\ell^\times$ be a group homomorphism, and let $n\in\mathbb N$. For $g\in\Gamma$, let $\tilde\varepsilon(g)\in\mathbb Z_\ell$ denote the image of the unit $\varepsilon(g)$ under the inclusion $\mathbb Z_\ell^\times\subseteq\mathbb Z_\ell$. Define

$$
\nu_{\mathrm{f}}(\varepsilon,n)
=
\inf\left\{
k\in\mathbb N:\ \exists g\in\Gamma,\ 
\ell^{\,k+1}\nmid \bigl(\tilde\varepsilon(g)\bigr)^n-1
\right\},
$$

where the infimum in $\mathbb N$ is taken with the convention that the empty set has infimum $0$. Thus $\nu_{\mathrm{f}}(\varepsilon,n)$ is the least natural number $k$ for which some value $\tilde\varepsilon(g)^n-1$ fails to be divisible by $\ell^{k+1}$; if every such difference is divisible by all powers of $\ell$, the defining set is empty and the value is $0$.

<!-- lean: KStar.Tree.nuInf -->
**Definition 2 (Extended $\ell$-adic valuation profile).** With $\Gamma$, $\ell$, $\varepsilon$, and $n$ as above, define

$$
\nu_{\mathrm{e}}(\varepsilon,n)
=
\inf_{g\in\Gamma}\operatorname{ord}_\ell\!\left(\bigl(\tilde\varepsilon(g)\bigr)^n-1\right)
\in \mathbb N_\infty.
$$

Here the infimum is taken in the extended natural numbers. Consequently $\nu_{\mathrm{e}}(\varepsilon,n)$ records the smallest extended $\ell$-adic order among the differences $\tilde\varepsilon(g)^n-1$; it is $\infty$ precisely when every such difference is zero.

<!-- lean: KStar.Tree.cyc -->
**Definition 3 (Cyclotomic-character homomorphism).** Let $\ell$ be a prime, let $E$ and $\Omega$ be fields, and suppose that $\Omega$ is an $E$-algebra. Let $\operatorname{Aut}_E(\Omega)$ be the group of $E$-algebra automorphisms of $\Omega$, and let $\operatorname{Aut}_{\mathrm{ring}}(\Omega)$ be the group of ring automorphisms of $\Omega$. Let $\chi_{\Omega,\ell}:\operatorname{Aut}_{\mathrm{ring}}(\Omega)\to\mathbb Z_\ell^\times$ denote the $\ell$-adic cyclotomic character of $\Omega$, which records the action of a ring automorphism of $\Omega$ on the $\ell$-power roots of unity in $\Omega$. Let

$$
\rho_{E,\Omega}:\operatorname{Aut}_E(\Omega)\to\operatorname{Aut}_{\mathrm{ring}}(\Omega)
$$

be the monoid homomorphism sending an $E$-algebra automorphism to its underlying ring automorphism. The cyclotomic-character homomorphism for the $E$-algebra $\Omega$ is the composition

$$
\operatorname{cyc}_{\ell,E,\Omega}
=
\chi_{\Omega,\ell}\circ \rho_{E,\Omega}
:\operatorname{Aut}_E(\Omega)\to\mathbb Z_\ell^\times.
$$

Explicitly, for $\sigma\in\operatorname{Aut}_E(\Omega)$,

$$
\operatorname{cyc}_{\ell,E,\Omega}(\sigma)
=
\chi_{\Omega,\ell}\bigl(\rho_{E,\Omega}(\sigma)\bigr).
$$

That is, an $E$-algebra automorphism $\sigma$ is first regarded as a ring automorphism of $\Omega$ by $\rho_{E,\Omega}$, and then the imported homomorphism $\chi_{\Omega,\ell}$ is applied to that ring automorphism. The resulting map is a group homomorphism from $\operatorname{Aut}_E(\Omega)$ to the units of $\mathbb Z_\ell$.
