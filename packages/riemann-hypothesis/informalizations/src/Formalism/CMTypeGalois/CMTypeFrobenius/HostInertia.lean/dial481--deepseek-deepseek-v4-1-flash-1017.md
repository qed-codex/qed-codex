---
module: "src/Formalism/CMTypeGalois/CMTypeFrobenius/HostInertia.lean"
declarations: ["Formalism.Q3.hostIn_intCast_mem_iff", "Formalism.Q3.hostIn_card", "Formalism.Q3.hostIn_galSign_one", "Formalism.Q3.hostIn_key", "Formalism.Q3.hostIn_ram_ne_one", "Formalism.Q3.hostInertia_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5d9a818ca71748211a2e316e2c8438395fc826882d439076826c35386bf8baea", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 1, "verified": 6, "wrong": 0}
---

# Setting

This module lies in the namespace `Formalism.Q3`, inside a `noncomputable section`, with `NumberField` and `Ideal` opened. It introduces no definitions, structures, classes, or instances; it contains only the seven theorems listed below. No global variables are declared; each theorem introduces its own parameters.

In every theorem below, the field $E$ is a term of Lean’s `Type` (universe $0$), not an arbitrary universe. For a number field $E$, $\mathcal O_E$ denotes its ring of integers. An assumption that an ideal $P\subseteq \mathcal O_E$ lies over $\operatorname{span}\{(p:\mathbb Z)\}$ means that its contraction to $\mathbb Z$ is the principal ideal $(p)$. The notation $P.\mathrm{inertia}\,\mathrm{Gal}(E/\mathbb Q)$ denotes the inertia subgroup of $P$ in $\mathrm{Gal}(E/\mathbb Q)$, and $P.\mathrm{ramificationIdx}\,\mathbb Z$ denotes the ramification index of $P$ over $\mathbb Z$. The symbols `Hyp3`, `IsHost`, `MQGalois`, `HostGalois`, `HostInertia`, `galSign`, `e3`, etc. are used exactly as in the reference material. The index type `Fin 3` is a three-element set, and $q_i$ means $q(i)$.

## D1. `Formalism.Q3.hostIn_intCast_mem_iff`

**Statement.** Let $E$ be a field and a number field. Let $p:\mathbb N$, let $P$ be an ideal of $\mathcal O_E$, assume $P$ lies over $\operatorname{span}\{(p:\mathbb Z)\}$, and let $n:\mathbb Z$. Then

$$
(n:\mathcal O_E)\in P \quad\Longleftrightarrow\quad (p:\mathbb Z)\mid n.
$$

The parameter $E$ is implicit; $p$, $P$, and $n$ are explicit; the lying-over assumption is an implicit instance. There is no primality assumption on $p$ or on $P$.

**Proof.** The proof rewrites the right-hand divisibility condition as membership in the principal ideal $\operatorname{span}\{(p:\mathbb Z)\}$ using `Ideal.mem_span_singleton`. It then uses the lying-over hypothesis through `Ideal.over_def`, `Ideal.under_def`, and `Ideal.mem_comap` to identify membership of $n$ in $P$ with membership of $n$ in the contraction of $P$ to $\mathbb Z$, which is $\operatorname{span}\{(p:\mathbb Z)\}$. Finally `eq_intCast` reconciles the integer cast into $\mathcal O_E$.

## D2. `Formalism.Q3.hostIn_card`

**Statement.** Let $E$ be a field and a number field, assume $E$ is Galois over $\mathbb Q$. Let $p:\mathbb N$ with $p$ prime, and let $P$ be a prime ideal of $\mathcal O_E$ lying over $\operatorname{span}\{(p:\mathbb Z)\}$. Then

$$
\operatorname{Nat.card}\bigl(P.\mathrm{inertia}\,\mathrm{Gal}(E/\mathbb Q)\bigr)
=
P.\mathrm{ramificationIdx}\,\mathbb Z.
$$

The parameter $E$ is explicit; $p$ and $P$ are explicit; the assumptions that $p$ is prime, $P$ is prime, and $P$ lies over $(p)$ are implicit instances.

**Proof.** The proof first obtains the Galois-group structure of $\mathcal O_E$ over $\mathbb Z$ from the Galois extension $E/\mathbb Q$, using `IsGaloisGroup.of_isFractionRing`. It then proves that $\operatorname{span}\{(p:\mathbb Z)\}$ is a prime ideal of $\mathbb Z$: $p\neq 0$ because $p$ is prime, and primality over $\mathbb Z$ follows from `Ideal.span_singleton_prime` and `Nat.prime_iff_prime_int`. Finally it rewrites the cardinality of the inertia subgroup using `card_inertia_eq_ramificationIdxIn` and then identifies the relative ramification index with $P.\mathrm{ramificationIdx}\,\mathbb Z$ using `ramificationIdxIn_eq_ramificationIdx`.

## D3. `Formalism.Q3.hostIn_galSign_one`

**Statement.** Let $E$ be a field with a $\mathbb Q$-algebra structure, and let $\alpha:\mathrm{Fin}\,3\to E$. Then

$$
\mathrm{galSign}\,\alpha\,(1:\mathrm{Gal}(E/\mathbb Q)) = 1,
$$

where the right-hand side is the constant function $\mathrm{Fin}\,3\to\mathbb Z^\times$ with value $1$. The parameter $E$ is implicit and $\alpha$ is explicit.

**Proof.** The proof extends the equality of functions coordinatewise. For the identity automorphism, every $\alpha_i$ is fixed, so by the definition of `galSign` each coordinate of the sign is $1$. This is exactly the defining computation of `galSign`.

## D4. `Formalism.Q3.hostIn_A`

**Statement.** Let $q:\mathrm{Fin}\,3\to\mathbb N$, let $E$ be a field and a number field, let $\alpha:\mathrm{Fin}\,3\to E$, assume $h_\alpha:\mathrm{IsHost}\,q\,\alpha$, and let $j:\mathrm{Fin}\,3$. Then there exists $A\in\mathcal O_E$ such that

$$
(A:E)=\alpha_j
\quad\text{and}\quad
A^2 = \bigl((-q_j:\mathbb Z):\mathcal O_E\bigr).
$$

Here $q_j=q(j)$. The parameters $q$, $\alpha$, $h_\alpha$, and $j$ are explicit; $E$ is implicit.

**Proof.** From the definition of `IsHost`, the first conjunct of the underlying `IsMQ` condition gives

$$
\alpha_j^2 = ((-q_j:\mathbb Z):E).
$$

Thus $\alpha_j^2$ is an integer, so $\alpha_j$ is integral over $\mathbb Z$: the proof uses `IsIntegral.of_pow` with exponent $2$, reducing to integrality of the integer $\alpha_j^2$, supplied by `isIntegral_algebraMap`. Let $A\in\mathcal O_E$ be the algebraic integer corresponding to $\alpha_j$. Its coercion to $E$ is $\alpha_j$ by construction. To prove the square identity in $\mathcal O_E$, the proof applies injectivity of the coercion $\mathcal O_E\to E$; after coercion, the desired identity is exactly the square relation for $\alpha_j$.

## D5. `Formalism.Q3.hostIn_key`

**Statement.** Assume `MQGalois`. Let $q:\mathrm{Fin}\,3\to\mathbb N$ satisfy `Hyp3 q`. Let $E$ be a field and a number field, let $\alpha:\mathrm{Fin}\,3\to E$, and assume `IsHost q α`. Let $p:\mathbb N$, let $P$ be a prime ideal of $\mathcal O_E$ lying over $\operatorname{span}\{(p:\mathbb Z)\}$, and let $\sigma\in\mathrm{Gal}(E/\mathbb Q)$. Assume that

$$
\forall x\in\mathcal O_E,\quad \sigma\bullet x-x\in P.
$$

Let $j:\mathrm{Fin}\,3$, and assume that the $j$-th coordinate of $\mathrm{galSign}\,\alpha\,\sigma$ is $-1$. Then

$$
(p:\mathbb Z)\mid (q_j:\mathbb Z).
$$

The hypotheses `MQGalois`, `Hyp3 q`, `IsHost q α`, the prime/lying-over assumptions on $P$, and the inertia condition on $\sigma$ are all explicit except for the typeclass assumptions `P.IsPrime` and `P.LiesOver`. The parameters $p$, $P$, $\sigma$, $j$, and the sign hypothesis are explicit.

**Proof.** Since `Hyp3 q` says each $q_i$ is prime and congruent to $3\bmod 4$, each $q_i$ is positive and nonzero, so $a_i=-q_i\neq 0$. Applying the `MQGalois` hypothesis with $k=3$, coefficients $a_i=-q_i$, and the given $\alpha$, the proof obtains

$$
\sigma(\alpha_i)=\mathrm{galSign}(\alpha,\sigma)_i\cdot \alpha_i.
$$

For the chosen $j$, the assumption that the $j$-th sign is $-1$ therefore gives

$$
\sigma(\alpha_j)=-\alpha_j.
$$

Because $q_j\equiv 3\pmod 4$, choose $c\in\mathbb Z$ with $-q_j=4c+1$. Define

$$
\omega=\frac{1+\alpha_j}{2}\in E.
$$

Using $\alpha_j^2=-q_j$, one checks $\omega^2=\omega+c$. Hence $\omega$ is integral over $\mathbb Z$, being a root of the monic polynomial $X^2-X-c$. Let $W\in\mathcal O_E$ have coercion $\omega$.

By D4, choose $A\in\mathcal O_E$ with $A\mapsto\alpha_j$ and $A^2=(-q_j:\mathcal O_E)$. A direct computation using $\sigma(\alpha_j)=-\alpha_j$ gives

$$
\sigma(W)-W=-A.
$$

Since by hypothesis $\sigma(W)-W\in P$, it follows that $A\in P$. Then

$$
((-q_j:\mathbb Z):\mathcal O_E)=A^2\in P.
$$

Applying D1 with $p$ and $P$ gives $(p:\mathbb Z)\mid -q_j$. Hence $(p:\mathbb Z)\mid q_j$.

## D6. `Formalism.Q3.hostIn_ram_ne_one`

**Statement.** Let $q:\mathrm{Fin}\,3\to\mathbb N$ satisfy `Hyp3 q`. Let $E$ be a field and a number field, let $\alpha:\mathrm{Fin}\,3\to E$, and assume `IsHost q α`. Let $i:\mathrm{Fin}\,3$, and let $P$ be a prime ideal of $\mathcal O_E$ lying over $\operatorname{span}\{(q_i:\mathbb Z)\}$. Then

$$
P.\mathrm{ramificationIdx}\,\mathbb Z \neq 1.
$$

The parameters $q$, the hypothesis `Hyp3 q`, $E$, $\alpha$, `IsHost q α`, $i$, and $P$ are explicit, except for the implicit instances `P.IsPrime` and `P.LiesOver`.

**Proof.** Since $q_i$ is prime by `Hyp3`, it is nonzero. The proof first converts $P.\mathrm{ramificationIdx}\,\mathbb Z$ to the relative ramification index of the principal ideal $\operatorname{span}\{(q_i:\mathbb Z)\}$ using `Ideal.ramificationIdx'_eq_ramificationIdx`. D1, applied to $n=q_i$, shows that $(q_i:\mathcal O_E)\in P$, so the image of $\operatorname{span}\{(q_i:\mathbb Z)\}$ in $\mathcal O_E$ is contained in $P$.

The proof then invokes the criterion `Ideal.ramificationIdx'_ne_one_iff`: under this containment, the ramification index is not $1$ exactly when the image of $\operatorname{span}\{(q_i:\mathbb Z)\}$ is contained in $P^2$. It remains to show $(q_i:\mathcal O_E)\in P^2$. By D4, choose $A\in\mathcal O_E$ with

$$
A^2=(-q_i:\mathcal O_E).
$$

Since $q_i\in P$, also $-q_i=A^2\in P$. As $P$ is prime, $A\in P$. Then

$$
(q_i:\mathcal O_E)=-(A\cdot A)\in P^2.
$$

Thus the ramification-index criterion gives $P.\mathrm{ramificationIdx}\,\mathbb Z\neq 1$.

## D7. `Formalism.Q3.hostInertia_of`

**Statement.** Assume `HostGalois` and `MQGalois`. Then `HostInertia` holds. Both hypotheses are explicit.

Equivalently, unpacking `HostInertia`, for every $q:\mathrm{Fin}\,3\to\mathbb N$ satisfying `Hyp3 q`, every field and number field $E$, every $\alpha:\mathrm{Fin}\,3\to E$ with `IsHost q α`, every $i:\mathrm{Fin}\,3$, every prime ideal $P\subseteq\mathcal O_E$ lying over $\operatorname{span}\{(q_i:\mathbb Z)\}$, and every $\sigma\in\mathrm{Gal}(E/\mathbb Q)$, one has

$$
\bigl(\forall x\in\mathcal O_E,\ \sigma\bullet x-x\in P\bigr)
\Longleftrightarrow
\bigl(\mathrm{galSign}\,\alpha\,\sigma=1
\ \text{or}\
\mathrm{galSign}\,\alpha\,\sigma=e3(i)\bigr),
$$

where $e3(i)$ is the element of $\mathrm{Fin}\,3\to\mathbb Z^\times$ equal to $-1$ at $i$ and $1$ elsewhere, as in the reference material.

**Proof.** The proof unpacks `HostInertia` and introduces $q$, `Hyp3 q`, $E$, $\alpha$, `IsHost q α`, $i$, $P$, and $\sigma$. Applying the `HostGalois` hypothesis gives in particular that $E$ is Galois over $\mathbb Q$ and that `galSign α` is injective. By D3,

$$
\mathrm{galSign}\,\alpha\,(1)=1.
$$

For the forward implication, take any $\tau\in\mathrm{Gal}(E/\mathbb Q)$ satisfying

$$
\forall x\in\mathcal O_E,\quad \tau\bullet x-x\in P.
$$

For each $j\neq i$, the unit $\mathrm{galSign}\,\alpha\,\tau_j$ is either $1$ or $-1$. If it were $-1$, D5 applied with $p=q_i$, the ideal $P$, the automorphism $\tau$, and the index $j$ would give $q_i\mid q_j$. Since both $q_i$ and $q_j$ are prime by `Hyp3`, this implies $q_i=q_j$, contradicting injectivity of $q$ because $j\neq i$. Hence every coordinate $j\neq i$ has sign $1$. For the coordinate $i$, the sign is again $1$ or $-1$. If it is $1$, then all coordinates are $1$, so $\mathrm{galSign}\,\alpha\,\tau=1$. If it is $-1$, then the sign is $1$ away from $i$ and $-1$ at $i$, so $\mathrm{galSign}\,\alpha\,\tau=e3(i)$. This proves the forward implication.

For the reverse implication, suppose first that $\mathrm{galSign}\,\alpha\,\sigma=1$. Since `galSign α` is injective and $\mathrm{galSign}\,\alpha\,(1)=1$, we get $\sigma=1$. Then $\sigma\bullet x-x=0\in P$ for every $x$, so the inertia condition holds.

Now suppose $\mathrm{galSign}\,\alpha\,\sigma=e3(i)$. Assume for contradiction that $\sigma$ is not in the inertia subgroup of $P$. For any $\tau$ in the inertia subgroup, the forward implication already proved gives

$$
\mathrm{galSign}\,\alpha\,\tau=1
\quad\text{or}\quad
\mathrm{galSign}\,\alpha\,\tau=e3(i).
$$

In the first case, injectivity of `galSign α` and the identity-sign computation give $\tau=1$. In the second case, injectivity of `galSign α` together with $\mathrm{galSign}\,\alpha\,\sigma=e3(i)$ gives $\tau=\sigma$, contradicting that $\tau$ lies in the inertia subgroup while $\sigma$ does not. Hence the inertia subgroup is trivial.

Now D2 applies with $p=q_i$: `Hyp3 q` supplies that $q_i$ is prime, and `HostGalois` supplies that $E$ is Galois over $\mathbb Q$. D2 gives

$$
\operatorname{Nat.card}\bigl(P.\mathrm{inertia}\,\mathrm{Gal}(E/\mathbb Q)\bigr)
=
P.\mathrm{ramificationIdx}\,\mathbb Z.
$$

Since the inertia subgroup is trivial, its cardinality is $1$, so $P.\mathrm{ramificationIdx}\,\mathbb Z=1$. But D6, applied to the same $q$, $E$, $\alpha$, $i$, and $P$, gives $P.\mathrm{ramificationIdx}\,\mathbb Z\neq 1$. This contradiction shows that $\sigma$ must lie in the inertia subgroup. Therefore the reverse implication also holds, completing the proof of `HostInertia`.
