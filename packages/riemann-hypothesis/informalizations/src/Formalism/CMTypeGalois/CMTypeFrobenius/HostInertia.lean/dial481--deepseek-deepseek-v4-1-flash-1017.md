---
module: "src/Formalism/CMTypeGalois/CMTypeFrobenius/HostInertia.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result of this module is the implication from the host Galois and multiquadratic Galois hypotheses to the inertia description for primes above the parameters $q_i$. In concrete terms, for a host multiquadratic field, an automorphism lies in the inertia subgroup at a prime over $q_i$ exactly when its sign vector is either the constant vector $1$ or the vector with a single $-1$ in the $i$-th coordinate. The central device is the auxiliary algebraic integer $(1+\alpha_j)/2$, which converts congruence modulo the prime into divisibility of $q_j$, together with the standard identity that the inertia subgroup has cardinality equal to the ramification index.

Let $E$ be a number field with ring of integers $\mathcal O_E$. For a triple $\alpha=(\alpha_0,\alpha_1,\alpha_2)\in E^3$ and $\sigma\in \mathrm{Gal}(E/\mathbb Q)$, define the sign vector $\varepsilon(\sigma)\in\{\pm1\}^3$ by

$$
\varepsilon_j(\sigma)=
\begin{cases}
1, & \sigma(\alpha_j)=\alpha_j,\\
-1, & \sigma(\alpha_j)\ne \alpha_j.
\end{cases}
$$

Let $\mathbf 1=(1,1,1)$, and for $i\in\{0,1,2\}$ let $\eta_i$ be the vector with $(\eta_i)_i=-1$ and $(\eta_i)_j=1$ for $j\ne i$. We identify integers with their images in $\mathcal O_E$ when no confusion can arise.

A tuple $q=(q_0,q_1,q_2)\in\mathbb N^3$ satisfies the arithmetic hypothesis if each $q_i$ is prime, $q_i\equiv3\pmod4$, and the $q_i$ are pairwise distinct. Given $k\in\mathbb N$ and $a=(a_0,\dots,a_{k-1})\in\mathbb Z^k$, a tuple $\alpha=(\alpha_0,\dots,\alpha_{k-1})\in E^k$ satisfies the multiquadratic condition for $a$ if $\alpha_i^2=a_i$ for every $i$ and $E=\mathbb Q(\alpha_0,\dots,\alpha_{k-1})$. A triple $\alpha\in E^3$ is a host tuple for $q$ if it satisfies the multiquadratic condition for the parameters $(-q_0,-q_1,-q_2)$; in particular, $\alpha_i^2=-q_i$. The multiquadratic Galois hypothesis says that for every finite tuple of nonzero integer parameters and every tuple satisfying the multiquadratic condition for those parameters, the resulting number field is Galois over $\mathbb Q$, every automorphism acts on each entry by multiplication by its sign, the sign map is multiplicative, and it is injective. The host Galois hypothesis says that for every $q$ satisfying the arithmetic hypothesis, every number field $E$, and every host tuple $\alpha$, the extension $E/\mathbb Q$ is Galois of degree $8$, the sign map is bijective, and it is multiplicative.

For a prime ideal $\mathfrak p$ of $\mathcal O_E$, let $I_{\mathfrak p}$ be the inertia subgroup

$$
I_{\mathfrak p}=\{\sigma\in\mathrm{Gal}(E/\mathbb Q):\sigma(x)-x\in\mathfrak p\text{ for all }x\in\mathcal O_E\}.
$$

The target inertia hypothesis is: for every $q$ satisfying the arithmetic hypothesis, every number field $E$ with host tuple $\alpha$, every $i$, every prime ideal $\mathfrak p$ lying over $q_i\mathbb Z$, and every $\sigma\in\mathrm{Gal}(E/\mathbb Q)$,

$$
\sigma\in I_{\mathfrak p}
\quad\Longleftrightarrow\quad
\varepsilon(\sigma)=\mathbf 1\ \text{or}\ \varepsilon(\sigma)=\eta_i .
$$

<!-- lean: Formalism.Q3.hostIn_intCast_mem_iff -->
**Lemma 1 (Integers in an ideal lying over $m\mathbb Z$).** Let $E$ be a number field, let $m\in\mathbb N$, and let $\mathfrak a$ be an ideal of $\mathcal O_E$ lying over $m\mathbb Z$, meaning $\mathfrak a\cap\mathbb Z=m\mathbb Z$. For every integer $n$, the image of $n$ in $\mathcal O_E$ belongs to $\mathfrak a$ if and only if $m\mid n$.

*Proof.* By the definition of lying over, the contraction of $\mathfrak a$ to $\mathbb Z$ is $m\mathbb Z$. Thus $n\in\mathfrak a$ exactly when $n\in m\mathbb Z$, which is equivalent to $m\mid n$. ∎

<!-- lean: Formalism.Q3.hostIn_card -->
**Lemma 2 (Inertia cardinality equals ramification index).** Let $E/\mathbb Q$ be a finite Galois number field, let $p$ be a prime number, and let $\mathfrak p$ be a prime ideal of $\mathcal O_E$ lying over $p\mathbb Z$. Then

$$
|I_{\mathfrak p}|=e(\mathfrak p),
$$

where $e(\mathfrak p)$ is the ramification index of $\mathfrak p$ over $\mathbb Z$.

*Proof.* Since $p$ is prime, $p\mathbb Z$ is a prime ideal. The standard Galois inertia formula for a finite Galois extension of number fields states that, for a prime $\mathfrak p$ above a rational prime $p$, the inertia subgroup at $\mathfrak p$ has cardinality equal to the ramification index of $\mathfrak p$ over $p$. This gives the claimed equality. ∎

<!-- lean: Formalism.Q3.hostIn_galSign_one -->
**Lemma 3 (The identity has sign vector $1$).** For any field $E$ with a $\mathbb Q$-algebra structure and any triple $\alpha\in E^3$, the identity automorphism has sign vector $\mathbf 1$.

*Proof.* The identity automorphism fixes every element of $E$, so $\sigma(\alpha_j)=\alpha_j$ for every $j$, and all signs are $1$. ∎

<!-- lean: Formalism.Q3.hostIn_A -->
**Lemma 4 (Host entries are algebraic integers with prescribed square).** Let $q\in\mathbb N^3$, let $E$ be a number field, and let $\alpha$ be a host tuple for $q$. For each $j$, there exists $A\in\mathcal O_E$ such that $A=\alpha_j$ in $E$ and

$$
A^2=-q_j
$$

as elements of $\mathcal O_E$.

*Proof.* The host condition gives $\alpha_j^2=-q_j$. Hence $\alpha_j$ is integral over $\mathbb Z$, being a root of the monic polynomial $X^2+q_j$. Let $A\in\mathcal O_E$ be the corresponding algebraic integer. The equality $A^2=-q_j$ holds in $E$; since $\mathcal O_E\hookrightarrow E$ is injective, it also holds in $\mathcal O_E$. ∎

<!-- lean: Formalism.Q3.hostIn_key -->
**Lemma 5 (A negative sign forces divisibility).** Assume the multiquadratic Galois hypothesis. Let $q$ satisfy the arithmetic hypothesis, let $E$ be a number field, let $\alpha$ be a host tuple for $q$, let $m\in\mathbb N$, let $\mathfrak p$ be a prime ideal of $\mathcal O_E$ lying over $m\mathbb Z$, and let $\sigma\in\mathrm{Gal}(E/\mathbb Q)$ lie in $I_{\mathfrak p}$. If $\varepsilon_j(\sigma)=-1$ for some $j$, then $m\mid q_j$.

*Proof.* Since each $q_\ell$ is prime, it is nonzero, so the integer parameters $-q_\ell$ are all nonzero. The multiquadratic Galois hypothesis therefore applies to the tuple $\alpha$ and gives

$$
\sigma(\alpha_j)=\varepsilon_j(\sigma)\alpha_j=-\alpha_j .
$$

Because $q_j\equiv3\pmod4$, choose $c\in\mathbb Z$ such that $-q_j=4c+1$. Set

$$
\omega=\frac{1+\alpha_j}{2}.
$$

Using $\alpha_j^2=-q_j=4c+1$, one computes $\omega^2=\omega+c$. Hence $\omega$ is integral over $\mathbb Z$, so there is $W\in\mathcal O_E$ with $W=\omega$.

By Lemma 4, choose $A\in\mathcal O_E$ with $A=\alpha_j$ and $A^2=-q_j$. Since $\sigma\in I_{\mathfrak p}$, applied to $W$, we have $\sigma(W)-W\in\mathfrak p$. Because $\sigma$ fixes rational numbers,

$$
\sigma(\omega)=\frac{1-\alpha_j}{2},
$$

so $\sigma(W)-W=-A$. Hence $A\in\mathfrak p$. Therefore $A^2=-q_j\in\mathfrak p$. By Lemma 1 applied to $m$ and $\mathfrak p$, we get $m\mid -q_j$, and hence $m\mid q_j$. ∎

<!-- lean: Formalism.Q3.hostIn_ram_ne_one -->
**Lemma 6 (Primes over $q_i$ are ramified).** Let $q$ satisfy the arithmetic hypothesis, let $E$ be a number field, let $\alpha$ be a host tuple for $q$, let $i\in\{0,1,2\}$, and let $\mathfrak p$ be a prime ideal of $\mathcal O_E$ lying over $q_i\mathbb Z$. Then $e(\mathfrak p)\ne1$.

*Proof.* By Lemma 4, choose $A\in\mathcal O_E$ with $A=\alpha_i$ and $A^2=-q_i$. Since $\mathfrak p$ lies over $q_i\mathbb Z$, we have $q_i\in\mathfrak p$, hence $A^2=-q_i\in\mathfrak p$. Because $\mathfrak p$ is prime, $A\in\mathfrak p$. Therefore

$$
q_i=-A^2\in\mathfrak p^2.
$$

Since $q_i$ is prime, the exponent of $\mathfrak p$ in the principal ideal $q_i\mathcal O_E$ is exactly $e(\mathfrak p)$. The containment $q_i\mathcal O_E\subseteq\mathfrak p^2$ forces this exponent to be at least $2$. Hence $e(\mathfrak p)\ne1$. ∎

<!-- lean: Formalism.Q3.hostInertia_of -->
**Theorem 7 (Host inertia from host Galois and multiquadratic Galois).** Assume the host Galois hypothesis and the multiquadratic Galois hypothesis. Then the target inertia hypothesis holds: for every $q$ satisfying the arithmetic hypothesis, every number field $E$ with host tuple $\alpha$, every $i$, every prime ideal $\mathfrak p$ lying over $q_i\mathbb Z$, and every $\sigma\in\mathrm{Gal}(E/\mathbb Q)$,

$$
\sigma\in I_{\mathfrak p}
\quad\Longleftrightarrow\quad
\varepsilon(\sigma)=\mathbf 1\ \text{or}\ \varepsilon(\sigma)=\eta_i .
$$

*Proof.* Let $q$, $E$, $\alpha$, $i$, $\mathfrak p$, and $\sigma$ be as in the statement. The host Galois hypothesis gives that $E/\mathbb Q$ is Galois and that the sign map is injective.

First suppose $\sigma\in I_{\mathfrak p}$. For $j\ne i$, if $\varepsilon_j(\sigma)=-1$, then Lemma 5 applied with $m=q_i$ gives $q_i\mid q_j$. Since $q_i$ and $q_j$ are prime, this forces $q_i=q_j$. The arithmetic hypothesis says the $q_i$ are pairwise distinct, so $j=i$, contradiction. Hence $\varepsilon_j(\sigma)=1$ for every $j\ne i$. At the remaining index $i$, the sign $\varepsilon_i(\sigma)$ is either $1$ or $-1$. Therefore either all signs are $1$, so $\varepsilon(\sigma)=\mathbf 1$, or the only $-1$ is at $i$, so $\varepsilon(\sigma)=\eta_i$.

Conversely, if $\varepsilon(\sigma)=\mathbf 1$, then Lemma 3 and injectivity of the sign map give $\sigma=1$, so $\sigma\in I_{\mathfrak p}$.

It remains to consider $\varepsilon(\sigma)=\eta_i$. Suppose for contradiction that $\sigma\notin I_{\mathfrak p}$. For any $\tau\in I_{\mathfrak p}$, the forward direction already proved gives $\varepsilon(\tau)=\mathbf 1$ or $\varepsilon(\tau)=\eta_i$. If $\varepsilon(\tau)=\mathbf 1$, injectivity gives $\tau=1$. If $\varepsilon(\tau)=\eta_i$, injectivity and $\varepsilon(\sigma)=\eta_i$ give $\tau=\sigma$, contradicting $\sigma\notin I_{\mathfrak p}$. Hence $I_{\mathfrak p}=\{1\}$. By Lemma 2, $|I_{\mathfrak p}|=e(\mathfrak p)$, so $e(\mathfrak p)=1$. This contradicts Lemma 6. Therefore $\sigma\in I_{\mathfrak p}$. This proves the equivalence. ∎
