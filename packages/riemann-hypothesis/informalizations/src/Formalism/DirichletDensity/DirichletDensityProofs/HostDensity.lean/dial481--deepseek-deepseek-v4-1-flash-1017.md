---
module: "src/Formalism/DirichletDensity/DirichletDensityProofs/HostDensity.lean"
declarations: ["Formalism.HF.P.dirDensity_congr", "Formalism.HF.P.span_maximal", "Formalism.HF.P.frob_iff_chi", "Formalism.HF.hostDensity_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ed25bf74cf7e11ddcb4400a55a3e6ae68af90860719356936fc92fb2d494b551", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

The module is taken in a `noncomputable` section. It opens the namespaces `NumberField`, `Ideal`, `Filter`, `Topology`, and `Formalism.Q3`, so unqualified names such as `Hyp3`, `IsHost`, `Gal3`, `chiQ`, `galSign`, and `cc` refer to the corresponding `Formalism.Q3` declarations. There are no ambient variables or hypotheses stated once for the whole module. The first three declarations are in namespace `Formalism.HF.P`; the last is in namespace `Formalism.HF`. All four declarations are theorems. In D3 the field type $E$ is explicitly a type in `Type`, not in an arbitrary universe.

## D1. `Formalism.HF.P.dirDensity_congr`

Let $S,T:\operatorname{Set}\mathbb N$ and $\delta:\mathbb R$. These three parameters are implicit. The theorem has two explicit hypotheses:

1. $h:\operatorname{DirDensity}(S,\delta)$.
2. $hST$: for every natural number $p$, if $p$ is prime, then $p\in S$ if and only if $p\in T$.

The conclusion is $\operatorname{DirDensity}(T,\delta)$.

In the proof, one first proves equality of the prime parts of the two sets:

$$
\{p:\mathbb N\mid p\text{ prime and }p\in S\}
=
\{p:\mathbb N\mid p\text{ prime and }p\in T\}.
$$

This is done by set extensionality, using the hypothesis $hST$ in both directions at each prime $p$. Then one unfolds the definition of `DirDensity` in the hypothesis and in the goal. Rewriting the goal by the reverse of the set equality changes the prime-part set from $T$ to $S$, after which the goal is exactly the given hypothesis $h$. Thus the proof simply transports the density statement across equality on primes.

## D2. `Formalism.HF.P.span_maximal`

Let $p:\mathbb N$ and $hp:p$ is prime. Both parameters are explicit. The conclusion is that the ideal

$$
\operatorname{span}\{(p:\mathbb Z)\}\subseteq \mathbb Z,
$$

i.e. the principal ideal $(p)\subseteq\mathbb Z$, is maximal.

The proof first shows that this ideal is prime. It applies `Ideal.span_singleton_prime`, using that $p\neq 0$ as an integer and that $p$ is prime as an integer; the latter is obtained from the natural primality hypothesis via `Nat.prime_iff_prime_int`. Next it shows that the ideal is not the zero ideal, using `Ideal.span_singleton_eq_bot` and again the fact that $p\neq 0$. Finally, a nonzero prime ideal in this setting is maximal, via the method `IsPrime.isMaximal`, giving the desired maximality.

## D3. `Formalism.HF.P.frob_iff_chi`

The explicit parameters, in order, are:

1. $q:\operatorname{Fin}3\to\mathbb N$.
2. $hq:\operatorname{Hyp3}(q)$.
3. $E$, a type in `Type`.
4. implicit instance assumptions `Field E` and `NumberField E`.
5. $\alpha:\operatorname{Fin}3\to E$.
6. $hE:\operatorname{IsHost}(q,\alpha)$.
7. $g:\operatorname{Gal3}$.
8. $p:\mathbb N$.
9. $hp:p$ is prime.
10. $hpq:\forall i:\operatorname{Fin}3,\ p\neq q_i$.

The conclusion is the equivalence between the following two propositions.

The left-hand proposition says: for every ideal $P\subseteq\mathcal O_E$, assuming $P$ is prime and $P$ lies over the principal ideal $\operatorname{span}\{(p:\mathbb Z)\}$, and for every $\sigma\in\operatorname{Gal}(E/\mathbb Q)$, if $\sigma$ is an arithmetic Frobenius at $P$ over $\mathbb Z$, then

$$
\operatorname{galSign}(\alpha,\sigma)=g.
$$

Here $P$'s primeness and lying-over condition are typeclass assumptions attached to the universally quantified $P$.

The right-hand proposition says: for every $i:\operatorname{Fin}3$,

$$
\chi_Q(q_i,p)=((g_i:\mathbb Z^\times):\mathbb Z),
$$

where the natural prime $p$ is viewed as an integer in $\chi_Q$, and the unit $g_i\in\mathbb Z^\times$ is coerced to an integer.

The proof begins by installing the local instance `Fact p.Prime` from $hp$, because the referenced theorem `Formalism.Q3.hostFrob` requires it.

For the forward implication, assume the left-hand statement $H$. Fix an index $i$. Use `span_maximal p hp` to have maximality of $(p)\subseteq\mathbb Z$. Then apply `Ideal.exists_maximal_ideal_liesOver_of_isIntegral` to the integral extension $\mathcal O_E$ over $\mathbb Z$ to obtain a maximal ideal $P\subseteq\mathcal O_E$ lying over $(p)$. This $P$ is prime. Apply the referenced theorem `Formalism.Q3.hostFrob` to $q,hq,E,\alpha,hE,p,hpq,P$. Its first part gives some $\sigma\in\operatorname{Gal}(E/\mathbb Q)$ which is an arithmetic Frobenius at $P$. The hypothesis $H$ applied to this $P$, this $\sigma$, and the Frobenius property gives

$$
\operatorname{galSign}(\alpha,\sigma)=g.
$$

The second part of `hostFrob`, applied to the same $\sigma$ and its Frobenius property, gives for every $i$

$$
((\operatorname{galSign}(\alpha,\sigma)_i:\mathbb Z^\times):\mathbb Z)
=
\chi_Q(q_i,p).
$$

Combining these two equalities yields

$$
\chi_Q(q_i,p)=((g_i:\mathbb Z^\times):\mathbb Z)
$$

for each $i$, which is the right-hand statement.

For the reverse implication, assume the right-hand statement $H$. Let $P$ be any prime ideal of $\mathcal O_E$ lying over $(p)$, let $\sigma\in\operatorname{Gal}(E/\mathbb Q)$, and assume $\sigma$ is an arithmetic Frobenius at $P$. The second part of `Formalism.Q3.hostFrob` gives, for every $i$,

$$
((\operatorname{galSign}(\alpha,\sigma)_i:\mathbb Z^\times):\mathbb Z)
=
\chi_Q(q_i,p).
$$

Using $H_i$, the right side equals the coercion of $g_i$ to $\mathbb Z$. Hence the coercions to $\mathbb Z$ of the units $\operatorname{galSign}(\alpha,\sigma)_i$ and $g_i$ are equal for every $i$. Applying function extensionality and equality of units through their integer coercions (`Units.ext`) gives

$$
\operatorname{galSign}(\alpha,\sigma)=g.
$$

Thus the left-hand statement holds.

## D4. `Formalism.HF.hostDensity_of`

The theorem has one explicit hypothesis:

$$
hA:\operatorname{HostDensityArith}.
$$

The conclusion is

$$
\operatorname{HostDensity}.
$$

Both `HostDensityArith` and `HostDensity` are the referenced propositions. In particular, `HostDensity` asserts that for every $q:\operatorname{Fin}3\to\mathbb N$ satisfying `Hyp3`, every number field $E$ in `Type` with a triple $\alpha:\operatorname{Fin}3\to E$ satisfying `IsHost q α`, and every $g:\operatorname{Gal3}$, the set of primes $p$ such that

- $p\neq q_i$ for all $i$, and
- for every prime ideal $P\subseteq\mathcal O_E$ lying over $(p)$ and every $\sigma\in\operatorname{Gal}(E/\mathbb Q)$, if $\sigma$ is an arithmetic Frobenius at $P$ over $\mathbb Z$, then $\operatorname{galSign}(\alpha,\sigma)=g$,

has Dirichlet density $1/8$.

The proof fixes arbitrary $q,hq,E$, its field and number-field structures, $\alpha,hE$, and $g$. From the hypothesis `HostDensityArith`, the proposition $hA(q,hq,g)$ is a conjunction of a logarithmic-density statement and a Dirichlet-density statement. The proof takes the second component, which gives Dirichlet density $1/8$ for the arithmetic set

$$
S=
\{p:\mathbb N\mid
(\forall i,\ p\neq q_i)\ \text{and}\
\forall i,\ \chi_Q(q_i,p)=((g_i:\mathbb Z^\times):\mathbb Z)
\}.
$$

It then applies D1, `Formalism.HF.P.dirDensity_congr`, to this density statement. The required comparison hypothesis is checked only for prime $p$. For such a prime, membership in the arithmetic set and membership in the host set differ exactly by replacing the conditions

$$
\forall i,\ \chi_Q(q_i,p)=((g_i:\mathbb Z^\times):\mathbb Z)
$$

with the host Frobenius condition appearing in `HostDensity`. This replacement is precisely the equivalence D3, `Formalism.HF.P.frob_iff_chi`, applied with $q,hq,E,\alpha,hE,g,p,hp$ and the hypothesis $hpq$. Thus the two sets agree on all primes. D1 then yields Dirichlet density $1/8$ for the host set, which is exactly `HostDensity`. The logarithmic-density part of `HostDensityArith` is not used.
