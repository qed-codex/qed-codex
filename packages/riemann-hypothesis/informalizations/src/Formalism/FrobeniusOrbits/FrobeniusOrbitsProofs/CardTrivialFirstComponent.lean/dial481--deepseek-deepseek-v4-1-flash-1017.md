---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/CardTrivialFirstComponent.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a conditional theorem: the inertia and decomposition hypotheses imply the EFG-two conclusion for the prime $2$ in every admissible layer. The central idea is to compute the inertia and decomposition groups at a prime over $2$ using the explicit coordinates of the Galois group, then apply the fundamental identity and the tower formulas to obtain the local invariants of the two number fields in the layer. Four elementary lemmas supply the primality of $2$, two coordinate-cardinality computations, and the coprimality of odd primes with powers of $2$.

We write

$$
C=\mathbb Z^\times\times\mathbb Z^\times,\qquad
H_e=\left(\mathbb Z/2^{e+2}\mathbb Z\right)^\times\big/\langle -1\rangle,\qquad
\Gamma_e=C\times H_e.
$$

Thus $C$ has four elements, and an element of $\Gamma_e$ has the form $((u,v),h)$ with $u,v\in\mathbb Z^\times$ and $h\in H_e$. Let

$$
\Psi_e=\{((u,v),h)\in\Gamma_e: v=1\}
$$

and let

$$
S_e=\{g\in\Gamma_e: \text{the }C\text{-component of }g\text{ is the identity}\}.
$$

<!-- lean: Formalism.FrobeniusOrbits.EFG.two_isPrime -->
**Lemma 1 (Primality of $2$).** The principal ideal $(2)$ in $\mathbb Z$ is prime.

Indeed, $2$ is a prime element of $\mathbb Z$, so the ideal it generates is prime.

<!-- lean: Formalism.FrobeniusOrbits.EFG.card_trivial_first_component -->
**Lemma 2.** For every $e\ge 0$, the set $S_e$ has cardinality $2^e$.

The projection $S_e\to H_e$, $((1,1),h)\mapsto h$, is a bijection. The unit group $(\mathbb Z/2^{e+2}\mathbb Z)^\times$ has $2^{e+1}$ elements. Since $e\ge0$, we have $2^{e+2}\ge4$, so $-1\neq1$ in this unit group and the subgroup it generates has order $2$. Hence $|H_e|=2^e$, and therefore $|S_e|=2^e$.

<!-- lean: Formalism.FrobeniusOrbits.EFG.card_Psi -->
**Lemma 3.** For every $e\ge0$, the subgroup $\Psi_e$ has cardinality $2^{e+1}$.

The projection $\Psi_e\to \mathbb Z^\times\times H_e$, $((u,1),h)\mapsto (u,h)$, is a bijection. Since $\mathbb Z^\times=\{\pm1\}$ has two elements and $|H_e|=2^e$, we obtain $|\Psi_e|=2\cdot 2^e=2^{e+1}$.

<!-- lean: Formalism.FrobeniusOrbits.EFG.coprime_two_pow -->
**Lemma 4.** If $p$ is prime and $p\neq2$, then $p$ is coprime to $2^{e+2}$ for every $e\ge0$.

Such a prime $p$ is odd, so it is coprime to $2$. Raising $2$ to a power preserves coprimality.

We now state the main conditional theorem. An admissible layer with exponent $e$ and primes $q,d$ satisfying the host hypothesis ($q\equiv 3\pmod 8$, $d\equiv 7\pmod{16}$, and $\left(\frac{-d}{q}\right)=1$) consists of a number field $L=\mathbb Q(\zeta,a,b)$ with $\zeta$ a primitive $2^{e+2}$-th root of unity, $a^2=-q$, and $b^2=-d$; it provides the host field $E=\mathbb Q(a,b,\zeta+\zeta^{-1})$ and its maximal real subfield $F=E^+$, together with a group isomorphism $\gamma:G_E=\operatorname{Gal}(E/\mathbb Q)\xrightarrow{\sim}\Gamma_e$. The inertia hypothesis gives, for every prime $\mathfrak p$ of $\mathcal O_E$ over $(2)$,

$$
I_{\mathfrak p}=\gamma^{-1}(S_e),
$$

where $I_{\mathfrak p}$ is the inertia subgroup of $\mathfrak p$. The decomposition hypothesis gives, after choosing unit lifts of $q$ and $d$ modulo $2^{e+2}$, for every such $\mathfrak p$,

$$
D_{\mathfrak p}=\gamma^{-1}(\Psi_e),
$$

where $D_{\mathfrak p}$ is the stabilizer of $\mathfrak p$. The layer also gives $|G_E|=2^{e+2}$, $|G_F|=2^{e+1}$ for $G_F=\operatorname{Gal}(F/\mathbb Q)$, and an automorphism $\sigma_c\in G_E$ that fixes $F$ elementwise and satisfies $\gamma(\sigma_c)\notin\Psi_e$.

<!-- lean: Formalism.FrobeniusOrbits.hostEFGTwo_of -->
**Theorem 5.** Assume the inertia hypothesis and the decomposition hypothesis. Then for every admissible layer with exponent $e$, the following hold. In $E$, the common ramification index of primes over $(2)$ is $2^e$, the common inertia degree is $2$, and there are exactly two primes over $(2)$. In $F$, there is exactly one prime over $(2)$, its common ramification index is $2^e$, and its common inertia degree is $2$.

Fix an admissible layer. By Lemma 1 and lying-over, choose a prime $\mathfrak p$ of $\mathcal O_E$ over $(2)$. Let $r_E$, $f_E$, and $n_E$ denote the ramification index, inertia degree, and number of primes over $(2)$ in $E$. Let $G_E=\operatorname{Gal}(E/\mathbb Q)$.

By the inertia hypothesis, $I_{\mathfrak p}$ corresponds under $\gamma$ to $S_e$. Lemma 2 gives $|I_{\mathfrak p}|=2^e$. Since $E/\mathbb Q$ is Galois, the order of the inertia group equals the ramification index, so $r_E=2^e$.

The layer hypothesis makes $q$ and $d$ primes different from $2$. Lemma 4 shows that they are coprime to $2^{e+2}$, so they admit unit lifts modulo $2^{e+2}$. Using these lifts, the decomposition hypothesis gives that $D_{\mathfrak p}$ corresponds under $\gamma$ to $\Psi_e$. Lemma 3 gives $|D_{\mathfrak p}|=2^{e+1}$. In a Galois extension, the decomposition group has order $r_E f_E$. Hence

$$
2^{e+1}=|D_{\mathfrak p}|=r_E f_E=2^e f_E,
$$

so $f_E=2$.

The fundamental identity for $E/\mathbb Q$ gives

$$
|G_E|=n_E r_E f_E.
$$

Since $|G_E|=2^{e+2}$, we obtain

$$
2^{e+2}=n_E\cdot 2^e\cdot 2,
$$

and therefore $n_E=2$.

Now let $\sigma_c\in G_E$ be the automorphism fixing $F$ with $\gamma(\sigma_c)\notin\Psi_e$. By the decomposition hypothesis, $\sigma_c\notin D_{\mathfrak p}$, so $\sigma_c\mathfrak p\neq\mathfrak p$. Set $\mathfrak p_F=\mathfrak p\cap\mathcal O_F$. Because $\sigma_c$ fixes $F$, the conjugate prime $\sigma_c\mathfrak p$ also lies over $\mathfrak p_F$. Thus there are at least two primes of $E$ over $\mathfrak p_F$. Let $m$ be their number, so $m\ge2$. Let $n_F$ be the number of primes of $F$ over $(2)$. The tower formula for primes gives

$$
n_E=n_F m.
$$

Since $n_E=2$, $m\ge2$, and $n_F>0$ because $\mathfrak p_F$ is a prime over $(2)$ in $F$, we must have $n_F=1$.

Let $r_F$ and $f_F$ be the ramification index and inertia degree of $\mathfrak p_F$ over $(2)$, and let $r_{E/F}$ and $f_{E/F}$ be the corresponding relative invariants for $\mathfrak p$ over $\mathfrak p_F$. The tower formulas give

$$
r_E=r_F r_{E/F},\qquad f_E=f_F f_{E/F}.
$$

Since $\gamma:G_E\to\Gamma_e$ is an isomorphism onto an abelian group, $E/\mathbb Q$ is an abelian Galois extension, so its subextension $F/\mathbb Q$ is also Galois. The fundamental identity for $F/\mathbb Q$ gives

$$
|G_F|=n_F r_F f_F.
$$

Since $n_F=1$ and $|G_F|=2^{e+1}$, we have

$$
r_F f_F=2^{e+1}=2^e\cdot 2.
$$

Substituting $r_E=2^e$ and $f_E=2$,

$$
r_F f_F=(r_F r_{E/F})(f_F f_{E/F})=(r_F f_F)(r_{E/F}f_{E/F}).
$$

The product $r_F f_F$ is positive, so cancellation yields

$$
r_{E/F}f_{E/F}=1.
$$

Both factors are positive integers, hence $r_{E/F}=1$ and $f_{E/F}=1$. Therefore

$$
r_F=r_E=2^e,\qquad f_F=f_E=2.
$$

This proves all six assertions.
