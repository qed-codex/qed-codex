---
module: "src/Formalism/CMTypeGalois/StatementField.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up a family of formal statements about multiquadratic CM fields. The main objects are number fields $E$ generated over $\mathbb Q$ by square roots $\alpha_i$ of prescribed integers, especially the host case

$$
E=\mathbb Q(\sqrt{-q_0},\sqrt{-q_1},\sqrt{-q_2})
$$

with distinct primes $q_i\equiv 3 \pmod 4$. The central device is the sign vector $s_\alpha(\sigma)\in(\mathbb Z^\times)^k$, which records which chosen square roots an automorphism $\sigma$ fixes. The module states Galois and Kummer descriptions, Frobenius formulas, an existence assertion, and host specializations concerning complex conjugation, quadratic subfields, ramification, inertia, decomposition groups, roots of unity, and CM types of complex embeddings. It only defines these predicates and propositions; no proofs are given in this module.

Notation. Let $I_k=\{0,\ldots,k-1\}$, and let $\mathbb Z^\times=\{\pm1\}$, with coordinatewise multiplication in $(\mathbb Z^\times)^k$. For an odd positive integer $m$, write $(n/m)$ for the Jacobi symbol. For $i\in I_3$, let $e_i\in(\mathbb Z^\times)^3$ be the vector with $-1$ in coordinate $i$ and $+1$ elsewhere; let $\mathrm{cc}=(-1,-1,-1)$ and $\mathbf 1=(1,1,1)$. For $g\in(\mathbb Z^\times)^3$ and $T\subseteq I_3$, put $\eta_T(g)=\prod_{i\in T}g_i$. For a number field $E$, $\mathcal O_E$ denotes its ring of integers, $\operatorname{Gal}(E/\mathbb Q)$ its automorphism group over $\mathbb Q$, and $E^+$ its maximal real subfield when $E$ is CM. A prime ideal $P\subset\mathcal O_E$ lies over a prime $p$ if $P\cap\mathbb Z=(p)$. The decomposition group is $\operatorname{Dec}_P=\{\sigma:\sigma(P)=P\}$, and the inertia group is $\operatorname{Iner}_P=\{\sigma:\sigma(x)-x\in P\text{ for all }x\in\mathcal O_E\}$. An arithmetic Frobenius at $P$ over $\mathbb Z$ is an automorphism $\sigma\in\operatorname{Gal}(E/\mathbb Q)$ such that $\sigma(x)-x^{|\mathbb Z/(P\cap\mathbb Z)|}\in P$ for all $x\in\mathcal O_E$. The complex conjugate of an embedding $\psi:K\to\mathbb C$ is $\bar\psi(x)=\overline{\psi(x)}$.

<!-- lean: Formalism.Q3.IsMQ -->
**Definition 1 (Multiquadratic presentation).** Let $E$ be a field with a $\mathbb Q$-algebra structure, let $a=(a_i)_{i\in I_k}$ be an integer tuple, and let $\alpha_i\in E$. We say that $a,\alpha$ give a multiquadratic presentation of $E$ if

$$
\alpha_i^2=a_i\quad(i\in I_k),\qquad E=\mathbb Q(\alpha_i:i\in I_k).
$$

<!-- lean: Formalism.Q3.IsHost -->
**Definition 2 (Host presentation).** For $q:I_3\to\mathbb N$ and $\alpha_i\in E$, the host presentation condition is the multiquadratic presentation for the integer tuple $(-q_i)_{i\in I_3}$: thus

$$
\alpha_i^2=-q_i\quad(i\in I_3),\qquad E=\mathbb Q(\alpha_0,\alpha_1,\alpha_2).
$$

<!-- lean: Formalism.Q3.galSign -->
**Definition 3 (Sign vector).** Let $E$ be a field with a $\mathbb Q$-algebra structure, let $\alpha:I_k\to E$, and let $\sigma\in\operatorname{Gal}(E/\mathbb Q)$. The sign vector $s_\alpha(\sigma)\in(\mathbb Z^\times)^k$ is defined coordinatewise by

$$
s_\alpha(\sigma)_i=
\begin{cases}
1,&\sigma(\alpha_i)=\alpha_i,\\
-1,&\text{otherwise}.
\end{cases}
$$

It records exactly which of the chosen elements are fixed by $\sigma$.

<!-- lean: Formalism.Q3.IsCMTypeEmb -->
**Definition 4 (CM type of complex embeddings).** Let $K$ be a field and let $F$ be a finite set of field embeddings $K\to\mathbb C$. Then $F$ is a CM type if for every embedding $\psi:K\to\mathbb C$,

$$
\psi\in F \quad\Longleftrightarrow\quad \bar\psi\notin F,
$$

where $\bar\psi$ is the complex conjugate embedding. Equivalently, $F$ contains exactly one embedding from each conjugate pair.

<!-- lean: Formalism.Q3.MQGalois -->
**Definition 5 (Galois action on a multiquadratic presentation).** The proposition MQGalois asserts: for every $k$, every number field $E$, every integer tuple $a=(a_i)_{i\in I_k}$, and every $\alpha_i\in E$ giving a multiquadratic presentation with $a_i\neq0$ for all $i$, the following hold:
1. $E/\mathbb Q$ is Galois;
2. for every $\sigma\in\operatorname{Gal}(E/\mathbb Q)$ and every $i$,

$$
\sigma(\alpha_i)=s_\alpha(\sigma)_i\,\alpha_i,
$$

where $s_\alpha(\sigma)_i$ is viewed as an integer;
3. the sign map is multiplicative:

$$
s_\alpha(\sigma\tau)=s_\alpha(\sigma)s_\alpha(\tau)
$$

for all $\sigma,\tau\in\operatorname{Gal}(E/\mathbb Q)$;
4. the sign map $s_\alpha$ is injective.

<!-- lean: Formalism.Q3.MQKummer -->
**Definition 6 (Kummer description).** The proposition MQKummer asserts: for every $k$, every number field $E$, every integer tuple $a$, and every $\alpha$ giving a multiquadratic presentation, if for every nonempty $T\subseteq I_k$ the rational number

$$
\prod_{i\in T}a_i
$$

is not a square in $\mathbb Q$, then

$$
[E:\mathbb Q]=2^k,
$$

the sign map $s_\alpha:\operatorname{Gal}(E/\mathbb Q)\to(\mathbb Z^\times)^k$ is bijective, and for every $d\in\mathbb Q$, the image of $d$ in $E$ is a square if and only if there exists $T\subseteq I_k$ such that

$$
d\prod_{i\in T}a_i
$$

is a square in $\mathbb Q$. The empty subset is allowed in this last existential condition.

<!-- lean: Formalism.Q3.MQFrob -->
**Definition 7 (Frobenius signs).** The proposition MQFrob asserts: for every $k$, every number field $E$, every integer tuple $a$, and every $\alpha$ giving a multiquadratic presentation with $a_i\neq0$ for all $i$, for every prime $p$, every prime ideal $P\subset\mathcal O_E$ over $p$, and every arithmetic Frobenius $\sigma$ at $P$ over $\mathbb Z$, one has for each $i$:
1. if $p\nmid 2a_i$, then

$$
s_\alpha(\sigma)_i=\left(\frac{a_i}{p}\right);
$$

2. if $p=2$ and $a_i\equiv1\pmod4$, then

$$
s_\alpha(\sigma)_i=1 \quad\Longleftrightarrow\quad a_i\equiv1\pmod8.
$$

<!-- lean: Formalism.Q3.MQExists -->
**Definition 8 (Existence of multiquadratic fields).** The proposition MQExists asserts: for every $k$ and every integer tuple $a=(a_i)_{i\in I_k}$, there exist a number field $E$ and elements $\alpha_i\in E$ such that

$$
\alpha_i^2=a_i\quad(i\in I_k),\qquad E=\mathbb Q(\alpha_i:i\in I_k).
$$

<!-- lean: Formalism.Q3.HostGalois -->
**Definition 9 (Host Galois group).** We write $\operatorname{Hyp3}(q)$ for the condition that each $q_i$ is prime, each $q_i\equiv3\pmod4$, and the three primes $q_0,q_1,q_2$ are distinct. The proposition HostGalois asserts: for every $q$ satisfying $\operatorname{Hyp3}(q)$, every number field $E$, and every host presentation $\alpha$ of $E$ with $\alpha_i^2=-q_i$, the extension $E/\mathbb Q$ is Galois,

$$
[E:\mathbb Q]=8,
$$

and the sign map

$$
s_\alpha:\operatorname{Gal}(E/\mathbb Q)\to(\mathbb Z^\times)^3
$$

is bijective and multiplicative.

<!-- lean: Formalism.Q3.HostFrob -->
**Definition 10 (Host Frobenius).** The proposition HostFrob asserts: for every $q$ satisfying $\operatorname{Hyp3}(q)$, every number field $E$ with host presentation $\alpha$, every prime $p$ distinct from all $q_i$, and every prime ideal $P\subset\mathcal O_E$ over $p$, there exists an arithmetic Frobenius at $P$ over $\mathbb Z$, and for every $\sigma\in\operatorname{Gal}(E/\mathbb Q)$,

$$
\sigma\text{ is an arithmetic Frobenius at }P
\quad\Longleftrightarrow\quad
s_\alpha(\sigma)_i=\left(\frac{p}{q_i}\right)\text{ for all }i\in I_3.
$$

<!-- lean: Formalism.Q3.HostConj -->
**Definition 11 (Complex conjugation and the real subfield).** The proposition HostConj asserts: for every $q$ satisfying $\operatorname{Hyp3}(q)$ and every number field $E$ with host presentation $\alpha$, the following hold.
1. For every embedding $\phi:E\to\mathbb C$ and every $\sigma\in\operatorname{Gal}(E/\mathbb Q)$,

$$
\phi(\sigma x)=\overline{\phi(x)}\text{ for all }x\in E
\quad\Longleftrightarrow\quad
s_\alpha(\sigma)=\mathrm{cc}.
$$

2. $E$ is a CM field.
3. With its CM-field structure, the complex conjugation automorphism of $E$ has sign vector $\mathrm{cc}$.
4. The maximal real subfield $E^+$ satisfies

$$
[E^+:\mathbb Q]=4.
$$

5. For $x\in E$,

$$
x\in E^+\quad\Longleftrightarrow\quad \sigma x=x\text{ for every }\sigma\in\operatorname{Gal}(E/\mathbb Q)\text{ with }s_\alpha(\sigma)=\mathrm{cc}.
$$

6. The maximal real subfield is generated by two products:

$$
E^+=\mathbb Q(\alpha_0\alpha_1,\alpha_1\alpha_2).
$$

<!-- lean: Formalism.Q3.HostQuad -->
**Definition 12 (Quadratic subfields).** The proposition HostQuad asserts: for every $q$ satisfying $\operatorname{Hyp3}(q)$ and every number field $E$ with host presentation $\alpha$, the following hold.
1. For every intermediate field $H$ between $\mathbb Q$ and $E$,

$$
[H:\mathbb Q]=2
\quad\Longleftrightarrow\quad
H=\mathbb Q\!\left(\prod_{i\in T}\alpha_i\right)
$$

for some nonempty $T\subseteq I_3$.
2. For every nonempty $T\subseteq I_3$, put

$$
H_T=\mathbb Q\!\left(\prod_{i\in T}\alpha_i\right).
$$

Then

$$
\left(\prod_{i\in T}\alpha_i\right)^2=\prod_{i\in T}(-q_i)
\quad\text{in }E,
$$

and $[H_T:\mathbb Q]=2$. Moreover, for every $\sigma\in\operatorname{Gal}(E/\mathbb Q)$,

$$
\sigma\text{ fixes }H_T\text{ pointwise}
\quad\Longleftrightarrow\quad
\eta_T(s_\alpha(\sigma))=1.
$$

Finally, every embedding $H_T\to\mathbb C$ has image in $\mathbb R$ if and only if $|T|$ is even.

<!-- lean: Formalism.Q3.HostUnram -->
**Definition 13 (Unramifiedness over the real subfield).** The proposition HostUnram asserts: let $k\ge2$, let $q=(q_i)_{i\in I_k}$ be an injective tuple of primes with $q_i\equiv3\pmod4$, let $E$ be a number field, and let $\alpha_i\in E$ satisfy

$$
\alpha_i^2=-q_i\quad(i\in I_k),\qquad E=\mathbb Q(\alpha_i:i\in I_k).
$$

Then for every nonzero prime ideal $P\subset\mathcal O_E$:
1. every $\sigma\in\operatorname{Gal}(E/\mathbb Q)$ with $s_\alpha(\sigma)=(-1,\ldots,-1)$ has some $x\in\mathcal O_E$ such that $\sigma x-x\notin P$; equivalently, $\sigma\notin\operatorname{Iner}_P$;
2. the ramification index of $P$ over $P\cap\mathcal O_{E^+}$ is $1$.

<!-- lean: Formalism.Q3.HostInertia -->
**Definition 14 (Inertia at the ramified primes).** The proposition HostInertia asserts: for every $q$ satisfying $\operatorname{Hyp3}(q)$, every number field $E$ with host presentation $\alpha$, every $i\in I_3$, every prime ideal $P\subset\mathcal O_E$ over $q_i$, and every $\sigma\in\operatorname{Gal}(E/\mathbb Q)$,

$$
\sigma\in\operatorname{Iner}_P
\quad\Longleftrightarrow\quad
s_\alpha(\sigma)=\mathbf 1\ \text{or}\ s_\alpha(\sigma)=e_i.
$$

Thus the inertia group at a prime over $q_i$ has exactly the sign vectors $\mathbf 1$ and $e_i$.

<!-- lean: Formalism.Q3.HostDecompSub -->
**Definition 15 (Decomposition group lies in the model).** We write $\operatorname{HostPrimes}(q)$ for $\operatorname{Hyp3}(q)$ together with

$$
\left(\frac{q_0}{q_1}\right)=1,\qquad
\left(\frac{q_1}{q_2}\right)=1,\qquad
\left(\frac{q_2}{q_0}\right)=1.
$$

For $q$ and $i\in I_3$, let $v_i(q)\in(\mathbb Z^\times)^3$ be the Frobenius sign vector defined by $v_i(q)_i=1$ and, for $j\neq i$, $v_i(q)_j=1$ if $\left(\frac{q_i}{q_j}\right)=1$ and $-1$ otherwise, and let $D_i(q)=\langle e_i, v_i(q)\rangle\subseteq(\mathbb Z^\times)^3$ be the model decomposition subgroup generated by $e_i$ and $v_i(q)$. The proposition HostDecompSub asserts: for every $q$ satisfying $\operatorname{HostPrimes}(q)$, every number field $E$ with host presentation $\alpha$, every $i\in I_3$, and every prime ideal $P\subset\mathcal O_E$ over $q_i$,
1. every $\sigma\in\operatorname{Dec}_P$ has $s_\alpha(\sigma)\in D_i(q)$;
2. no $\sigma\in\operatorname{Gal}(E/\mathbb Q)$ with $s_\alpha(\sigma)=\mathrm{cc}$ lies in $\operatorname{Dec}_P$.

<!-- lean: Formalism.Q3.HostDecompEq -->
**Definition 16 (Decomposition group equals the model).** The proposition HostDecompEq asserts: for every $q$ satisfying $\operatorname{HostPrimes}(q)$, every number field $E$ with host presentation $\alpha$, every $i\in I_3$, and every prime ideal $P\subset\mathcal O_E$ over $q_i$, for every $g\in D_i(q)$ there exists $\sigma\in\operatorname{Dec}_P$ such that

$$
s_\alpha(\sigma)=g.
$$

This is the reverse inclusion to the preceding definition; together they say that the image of $\operatorname{Dec}_P$ under the sign map is exactly $D_i(q)$.

<!-- lean: Formalism.Q3.HostUnramOutside -->
**Definition 17 (Unramified outside the $q_i$).** The proposition HostUnramOutside asserts: for every $q$ satisfying $\operatorname{Hyp3}(q)$, every number field $E$ with host presentation $\alpha$, every prime $p$ distinct from all $q_i$, and every prime ideal $P\subset\mathcal O_E$ over $p$, the ramification index $e(P/p)$ of $P$ over $p\mathbb Z$ satisfies

$$
e(P/p)=1.
$$

<!-- lean: Formalism.Q3.HostMu -->
**Definition 18 (Roots of unity).** The proposition HostMu asserts: for every $q$ satisfying $\operatorname{Hyp3}(q)$ with $q_i\neq3$ for all $i$, every number field $E$ with host presentation $\alpha$, and every $\zeta\in E$ satisfying $\zeta^n=1$ for some positive integer $n$, one has

$$
\zeta=1\quad\text{or}\quad\zeta=-1.
$$

Thus the roots of unity in $E$ are precisely $\{\pm1\}$.

<!-- lean: Formalism.Q3.HostEmb -->
**Definition 19 (Embeddings and CM types).** The proposition HostEmb asserts: for every $q$ satisfying $\operatorname{Hyp3}(q)$, every number field $E$ with host presentation $\alpha$, and every embedding $\phi_0:E\to\mathbb C$, the following hold.
1. The map

$$
\sigma\longmapsto \phi_0\circ\sigma
$$

from $\operatorname{Gal}(E/\mathbb Q)$ to the set of complex embeddings of $E$ is bijective.
2. For all $\sigma,\tau\in\operatorname{Gal}(E/\mathbb Q)$ with $s_\alpha(\tau)=\mathrm{cc}$, the embedding $\phi_0\circ\tau\circ\sigma$ (first applying $\sigma$ and then $\tau$) is the complex conjugate of $\phi_0\circ\sigma$:

$$
\phi_0\circ\tau\circ\sigma=\overline{\phi_0\circ\sigma}.
$$

3. For every finite set $\Phi\subseteq(\mathbb Z^\times)^3$, $\Phi$ is a CM type for the sign group relative to $\mathrm{cc}$, meaning

$$
g\in\Phi\quad\Longleftrightarrow\quad \mathrm{cc}\,g\notin\Phi
$$

for every $g\in(\mathbb Z^\times)^3$, if and only if the finite set of embeddings

$$
\left\{\phi_0\circ\sigma:\sigma\in\operatorname{Gal}(E/\mathbb Q),\ s_\alpha(\sigma)\in\Phi\right\}
$$

is a CM type of $E$, i.e. contains exactly one embedding from each conjugate pair.
