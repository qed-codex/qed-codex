---
module: "src/Formalism/CMTypeGalois/CMTypeFrobenius/MQFrob.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves two elementary facts about an ideal $P$ in the ring of integers of a number field lying over $p\mathbb Z$, and then uses them to show that the MQ-Galois sign hypothesis implies the MQ-Frobenius congruences. The central idea is to reduce the Frobenius action on the square roots $\alpha_i$ to congruence statements modulo $P$, compare with Euler’s criterion for odd residue characteristic, and treat the dyadic case through the auxiliary integral element $(1+\alpha_i)/2$.

Throughout, $E$ is a number field with ring of integers $\mathcal O_E$. An ideal $P\subset \mathcal O_E$ lies over $p\mathbb Z$ when its contraction to $\mathbb Z$ is $p\mathbb Z$, i.e. $P\cap \mathbb Z=p\mathbb Z$, where $\mathbb Z$ is embedded in $\mathcal O_E$.

Given $k\in\mathbb N$, an MQ family consists of integers $a=(a_0,\dots,a_{k-1})\in\mathbb Z^k$ and elements $\alpha=(\alpha_0,\dots,\alpha_{k-1})\in E^k$ satisfying $\alpha_i^2=a_i$ for every $i$ and $E=\mathbb Q(\alpha_0,\dots,\alpha_{k-1})$. For $\sigma\in\mathrm{Gal}(E/\mathbb Q)$, define the sign $\varepsilon_i(\sigma)\in\{\pm1\}$ to be $1$ if $\sigma(\alpha_i)=\alpha_i$ and $-1$ otherwise. An automorphism $\sigma\in\mathrm{Gal}(E/\mathbb Q)$ is an arithmetic Frobenius at $P$ (over $\mathbb Z$) if $\sigma\cdot x - x^{|\mathbb Z/(P\cap\mathbb Z)|}\in P$ for every $x\in\mathcal O_E$. The MQ-Galois hypothesis says that for every such family with all $a_i\ne0$, the field $E$ is Galois over $\mathbb Q$, the Galois action on the $\alpha_i$ satisfies

$$
\sigma(\alpha_i)=\varepsilon_i(\sigma)\alpha_i,
$$

the sign map $\sigma\mapsto (\varepsilon_i(\sigma))_i$ is multiplicative in $\sigma$, and it is injective. The MQ-Frobenius hypothesis says that for every MQ family with nonzero $a_i$, every prime $p$, every prime ideal $P$ over $p\mathbb Z$, and every arithmetic Frobenius $\sigma$ at $P$, the following two conditions hold for each $i$:

1. if $p\nmid 2a_i$, then $\varepsilon_i(\sigma)=\left(\frac{a_i}{p}\right)$, the Jacobi symbol;
2. if $p=2$ and $a_i\equiv1\pmod4$, then $\varepsilon_i(\sigma)=1$ if and only if $a_i\equiv1\pmod8$.

<!-- lean: Formalism.Q3.mqFrob_intCast_mem_iff -->
**Theorem 1 (Membership of integers in an ideal over $p$).** Let $E$ be a number field, let $p\in\mathbb N$, and let $P\subset\mathcal O_E$ be an ideal lying over $p\mathbb Z$. Then for every integer $n$, the image of $n$ in $\mathcal O_E$ belongs to $P$ if and only if $p\mid n$.

**Proof.** The lying-over assumption gives $P\cap\mathbb Z=p\mathbb Z$. Identifying $n$ with its image in $\mathcal O_E$, we have

$$
n\in P \iff n\in P\cap\mathbb Z \iff n\in p\mathbb Z \iff p\mid n.
$$

Thus the claim follows. $\square$

<!-- lean: Formalism.Q3.mqFrob_card -->
**Theorem 2 (Cardinality of the contraction quotient).** Let $E$ be a number field, let $p\in\mathbb N$, and let $P\subset\mathcal O_E$ be an ideal lying over $p\mathbb Z$. Then the quotient $\mathbb Z/(P\cap\mathbb Z)$ has natural-number cardinality $p$. In particular, when $p>0$, it has exactly $p$ elements; for $p=0$, the natural-number cardinality of the infinite quotient is $0=p$.

**Proof.** By the lying-over hypothesis, $P\cap\mathbb Z=p\mathbb Z$, so $\mathbb Z/(P\cap\mathbb Z)\cong \mathbb Z/p\mathbb Z$. For $p>0$, this quotient has $p$ elements. For $p=0$, the quotient is $\mathbb Z$, whose natural-number cardinality is $0$, again equal to $p$. $\square$

<!-- lean: Formalism.Q3.mqFrob_of -->
**Theorem 3 (From MQ-Galois to MQ-Frobenius).** If the MQ-Galois hypothesis holds, then the MQ-Frobenius hypothesis holds.

**Proof.** Assume the MQ-Galois hypothesis. Let $E$ be a number field, let $a_i\in\mathbb Z$ and $\alpha_i\in E$ form an MQ family with all $a_i\ne0$, let $p$ be a prime, let $P\subset\mathcal O_E$ be a prime ideal lying over $p\mathbb Z$, let $\sigma$ be an arithmetic Frobenius at $P$, and fix $i$. Write $\varepsilon=\varepsilon_i(\sigma)\in\{\pm1\}$. The MQ condition gives

$$
\alpha_i^2=a_i.
$$

Since $\alpha_i$ is integral over $\mathbb Z$, choose $A\in\mathcal O_E$ with $A=\alpha_i$ in $E$. Then

$$
A^2=a_i
$$

in $\mathcal O_E$, and the sign relation gives

$$
\sigma\cdot A=\varepsilon A.
$$

By Theorem 2, the arithmetic Frobenius condition at $P$ over $\mathbb Q$ reads

$$
\sigma\cdot x-x^p\in P
$$

for every $x\in\mathcal O_E$. We shall use this congruence repeatedly.

First suppose $p\nmid a_i$. If $A\in P$, then $A^2\in P$, hence $a_i\in P$, and Theorem 1 would give $p\mid a_i$, a contradiction. Thus

$$
A\notin P.
$$

Now assume $p\nmid 2a_i$. Then $p\ne2$, so $p$ is odd, and also $p\nmid a_i$. Let

$$
\chi=\left(\frac{a_i}{p}\right)
$$

be the Legendre symbol, which equals the Jacobi symbol because $p$ is odd. Euler’s criterion gives

$$
a_i^{(p-1)/2}\equiv \chi \pmod p,
$$

or equivalently $p\mid a_i^{(p-1)/2}-\chi$. Since $p$ is odd,

$$
A^p=A(A^2)^{(p-1)/2}=A\,a_i^{(p-1)/2}.
$$

The congruence $a_i^{(p-1)/2}-\chi\in P$ follows from Theorem 1. Hence

$$
(\varepsilon-\chi)A
=
(\sigma\cdot A-A^p)+A\bigl(a_i^{(p-1)/2}-\chi\bigr)\in P.
$$

The first summand lies in $P$ by the Frobenius congruence, and the second lies in $P$ because $P$ is an ideal and $a_i^{(p-1)/2}-\chi\in P$. Since $P$ is prime, either $\varepsilon-\chi\in P$ or $A\in P$. But $A\notin P$, so $\varepsilon-\chi\in P$. By Theorem 1, $p\mid \varepsilon-\chi$. Since $p\nmid a_i$, we have $\chi\in\{\pm1\}$, and also $\varepsilon\in\{\pm1\}$, so $\varepsilon-\chi\in\{-2,0,2\}$. Since $p$ is odd, $p$ cannot divide $\pm2$; therefore $\varepsilon-\chi=0$. Thus $\varepsilon=\chi$, proving the first Frobenius condition.

It remains to treat $p=2$. Assume $a_i\equiv1\pmod4$ and write

$$
a_i=4c+1
$$

with $c\in\mathbb Z$. Define

$$
\omega=\frac{1+\alpha_i}{2}\in E.
$$

Since $E$ has characteristic $0$, $2$ is invertible. Using $\alpha_i^2=a_i$, one checks

$$
\omega^2=\omega+c.
$$

Thus $\omega$ is a root of the monic polynomial $X^2-X-c\in\mathbb Z[X]$, so $\omega$ is integral over $\mathbb Z$. Choose $W\in\mathcal O_E$ with $W=\omega$. Then

$$
W^2=W+c
$$

in $\mathcal O_E$. Since $P$ lies over $2\mathbb Z$, Theorem 1 gives $2\in P$.

If $\varepsilon=1$, then $\sigma(\alpha_i)=\alpha_i$, hence $\sigma(\omega)=\omega$, so $\sigma\cdot W=W$. The Frobenius congruence gives

$$
W-W^2\in P.
$$

Using $W^2=W+c$, this says $-c\in P$. By Theorem 1 with $p=2$, we get $2\mid c$, so $c$ is even and therefore

$$
a_i=4c+1\equiv1\pmod8.
$$

If $\varepsilon=-1$, then $\sigma(\alpha_i)=-\alpha_i$, hence

$$
\sigma(\omega)=\frac{1-\alpha_i}{2}=1-\omega,
$$

so $\sigma\cdot W=1-W$. The Frobenius congruence gives

$$
(1-W)-W^2\in P.
$$

Using $W^2=W+c$, this becomes

$$
(1-c)-2W\in P.
$$

Since $2\in P$, also $2W\in P$, and therefore $1-c\in P$. By Theorem 1 with $p=2$, we get $2\mid 1-c$, so $c$ is odd and therefore

$$
a_i=4c+1\equiv5\pmod8.
$$

In particular $a_i\not\equiv1\pmod8$.

Since $\varepsilon\in\{\pm1\}$, the two cases show that $\varepsilon=1$ if and only if $a_i\equiv1\pmod8$. This proves the second Frobenius condition. Therefore the MQ-Galois hypothesis implies the MQ-Frobenius hypothesis. $\square$
