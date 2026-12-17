---
module: "src/Formalism/CMTypeGalois/CMTypeFrobenius/HostFrob.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves two conditional results about arithmetic Frobenius elements in multiquadratic number fields. The main outcome is that, assuming a general multiquadratic Frobenius reciprocity statement, a Galois-theoretic sign model for the field, and Kronecker’s description of the quadratic characters attached to primes $3 \bmod 4$, the Frobenius signs on the multiquadratic generators are exactly the values of those quadratic characters. The central idea is to instantiate the general Frobenius hypothesis with the integers $-q_i$, compare it with Kronecker’s reciprocity formulas, and then use injectivity of the sign map to characterize Frobenius elements.

We use the following notation. Let $E$ be a number field with ring of integers $\mathcal O_E$. For a rational prime $p$, a prime ideal $P$ of $\mathcal O_E$ lies over $p$ if its contraction to $\mathbb Z$ is $p\mathbb Z$. An arithmetic Frobenius at $P$ over $\mathbb Q$ is an automorphism of $E$ over $\mathbb Q$ whose induced action on $\mathcal O_E/P$ is the $p$-th power map. For a tuple $\alpha=(\alpha_1,\alpha_2,\alpha_3)$ in $E$ and $\sigma\in \operatorname{Gal}(E/\mathbb Q)$, define

$$
\varepsilon_i(\sigma)=
\begin{cases}
1, & \sigma(\alpha_i)=\alpha_i,\\
-1, & \sigma(\alpha_i)\neq \alpha_i.
\end{cases}
$$

For a prime $\ell$, let $\chi_\ell(n)=\left(\frac{n}{\ell}\right)$ be the Jacobi symbol, which for prime $\ell$ is the Legendre symbol.

The multiquadratic Frobenius hypothesis says: for every finite tuple of nonzero integers $(b_1,\dots,b_k)$, every number field $E$, every multiquadratic tuple $\alpha=(\alpha_1,\dots,\alpha_k)$ for $(b_1,\dots,b_k)$ (meaning $\alpha_i^2=b_i$ for each $i$ and $E=\mathbb Q(\alpha_1,\dots,\alpha_k)$), every rational prime $p$, every prime ideal $P$ of $\mathcal O_E$ lying over $p$, and every arithmetic Frobenius $\sigma$ at $P$, one has for each $i$:
- if $p\nmid 2b_i$, then $\varepsilon_i(\sigma)=\left(\frac{b_i}{p}\right)$;
- if $p=2$ and $b_i\equiv 1\pmod 4$, then $\varepsilon_i(\sigma)=1$ if and only if $b_i\equiv 1\pmod 8$.

Kronecker’s character description says: for every prime $\ell\equiv 3\pmod 4$,
- for every odd prime $p\neq \ell$, $\chi_\ell(p)=\left(\frac{-\ell}{p}\right)$;
- $\chi_\ell(2)=1$ if and only if $\ell\equiv 7\pmod 8$;
- $\chi_\ell(-1)=-1$.

A host triple is a triple $\mathbf q=(q_1,q_2,q_3)$ of distinct primes, each congruent to $3\pmod 4$. A tuple $\alpha$ is a host tuple for $\mathbf q$ if it satisfies the multiquadratic condition for the integers $-q_i$. The host Galois hypothesis says that for every host triple $\mathbf q$, every number field $E$, and every host tuple $\alpha$, the extension $E/\mathbb Q$ is Galois of degree $8$, the sign map

$$
\sigma\longmapsto(\varepsilon_1(\sigma),\varepsilon_2(\sigma),\varepsilon_3(\sigma))
$$

is a bijection from $\operatorname{Gal}(E/\mathbb Q)$ onto $\{\pm1\}^3$, and this map is multiplicative. The host Frobenius conclusion says that for every host triple $\mathbf q$, every number field $E$, every host tuple $\alpha$, every rational prime $p$ with $p\neq q_i$ for all $i$, and every prime ideal $P$ of $\mathcal O_E$ lying over $p$, there exists an arithmetic Frobenius at $P$, and an automorphism $\sigma\in\operatorname{Gal}(E/\mathbb Q)$ is an arithmetic Frobenius at $P$ if and only if

$$
\varepsilon_i(\sigma)=\chi_{q_i}(p)
$$

for every $i$.

<!-- lean: Formalism.Q3.hostFrob_val -->
**Theorem 1 (Frobenius signs equal quadratic characters).** Assume the multiquadratic Frobenius hypothesis and Kronecker’s character description. Let $\mathbf q=(q_1,q_2,q_3)$ be a host triple. Let $E$ be a number field and let $\alpha$ be a host tuple for $\mathbf q$. Let $p$ be a rational prime with $p\neq q_i$ for all $i$, let $P$ be a prime ideal of $\mathcal O_E$ lying over $p$, and let $\sigma$ be an arithmetic Frobenius at $P$ over $\mathbb Q$. Then for every $i$,

$$
\varepsilon_i(\sigma)=\chi_{q_i}(p).
$$

*Proof.* Set $b_i=-q_i$. Since each $q_i$ is prime, $b_i\neq 0$. The host condition says that $\alpha$ is a multiquadratic tuple for the integers $b_i$, so the multiquadratic Frobenius hypothesis applies with these $b_i$.

If $p=2$, then $q_i\equiv 3\pmod 4$ gives $b_i=-q_i\equiv 1\pmod 4$. The $p=2$ clause of the multiquadratic Frobenius hypothesis therefore applies and gives

$$
\varepsilon_i(\sigma)=1
\quad\Longleftrightarrow\quad
b_i\equiv 1\pmod 8.
$$

Because $q_i\equiv 3\pmod 4$, we have $q_i\equiv 3$ or $7\pmod 8$, and $b_i\equiv 1\pmod 8$ is equivalent to $q_i\equiv 7\pmod 8$. Kronecker’s description gives $\chi_{q_i}(2)=1$ if and only if $q_i\equiv 7\pmod 8$. Since $q_i$ is odd, $\chi_{q_i}(2)=\pm1$. Hence $\varepsilon_i(\sigma)=\chi_{q_i}(2)$.

If $p\neq 2$, suppose $p\mid 2b_i$. Since $p$ is odd, $p\mid b_i$, hence $p\mid q_i$. Because both $p$ and $q_i$ are prime, this forces $p=q_i$, contradicting the hypothesis $p\neq q_i$. Thus $p\nmid 2b_i$. The first clause of the multiquadratic Frobenius hypothesis gives

$$
\varepsilon_i(\sigma)=\left(\frac{b_i}{p}\right)=\left(\frac{-q_i}{p}\right).
$$

Kronecker’s description for the odd prime $p\neq q_i$ gives

$$
\chi_{q_i}(p)=\left(\frac{-q_i}{p}\right).
$$

Therefore $\varepsilon_i(\sigma)=\chi_{q_i}(p)$. This proves the claim for every $i$. $\square$

<!-- lean: Formalism.Q3.hostFrob_of -->
**Theorem 2 (Existence and characterization of Frobenius from the sign model).** Assume the multiquadratic Frobenius hypothesis, the host Galois hypothesis, and Kronecker’s character description. Then the host Frobenius conclusion holds: for every host triple $\mathbf q$, every number field $E$, every host tuple $\alpha$, every rational prime $p$ with $p\neq q_i$ for all $i$, and every prime ideal $P$ of $\mathcal O_E$ lying over $p$, there exists an arithmetic Frobenius at $P$, and an automorphism $\sigma\in\operatorname{Gal}(E/\mathbb Q)$ is an arithmetic Frobenius at $P$ if and only if $\varepsilon_i(\sigma)=\chi_{q_i}(p)$ for all $i$.

*Proof.* Fix a host triple $\mathbf q$, a number field $E$, a host tuple $\alpha$, a rational prime $p$ with $p\neq q_i$ for all $i$, and a prime ideal $P$ of $\mathcal O_E$ lying over $p$. The host Galois hypothesis gives that $E/\mathbb Q$ is Galois and that the sign map is bijective; in particular it is injective.

Since $p$ is prime and $P$ lies over $p$, the residue field $\mathcal O_E/P$ is finite, being a finite extension of $\mathbb F_p$. By the standard existence theorem for arithmetic Frobenius at a prime of a number field with finite residue field, choose an arithmetic Frobenius $\tau$ at $P$. This gives the existence clause.

Now let $\sigma\in\operatorname{Gal}(E/\mathbb Q)$. If $\sigma$ is an arithmetic Frobenius at $P$, Theorem 1 applied to $\sigma$ gives $\varepsilon_i(\sigma)=\chi_{q_i}(p)$ for every $i$. Conversely, assume $\varepsilon_i(\sigma)=\chi_{q_i}(p)$ for every $i$. Since $\tau$ is an arithmetic Frobenius at $P$, Theorem 1 applied to $\tau$ gives $\varepsilon_i(\tau)=\chi_{q_i}(p)$ for every $i$. Thus $\varepsilon_i(\sigma)=\varepsilon_i(\tau)$ for every $i$. Injectivity of the sign map gives $\sigma=\tau$. Hence $\sigma$ is an arithmetic Frobenius at $P$. This proves the required equivalence and completes the host Frobenius conclusion. $\square$
