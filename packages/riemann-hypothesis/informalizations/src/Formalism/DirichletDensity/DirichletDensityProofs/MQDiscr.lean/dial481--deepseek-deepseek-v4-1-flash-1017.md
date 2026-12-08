---
module: "src/Formalism/DirichletDensity/DirichletDensityProofs/MQDiscr.lean"
declarations: ["Formalism.HF.P.adjoin_top_of_lift", "Formalism.HF.P.nrRealPlaces_zero", "Formalism.HF.P.sqf_neg", "Formalism.HF.mqDiscr_of", "Formalism.HF.hostDiscr_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "fdd36efb46c9b54b7d4818bf2a187b1d66ff3d50f7dea4cb2063062950ceebc1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 1, "verified": 5, "wrong": 1}
---

# Setting

The module is a `noncomputable` section and contains only theorems; there are no new definitions, structures, or classes. The declarations D1–D5 are in the namespace `Formalism.HF.P`, and D6–D7 are in the namespace `Formalism.HF`. The module opens `NumberField`, `IntermediateField`, `NumberField.InfinitePlace`, and `Formalism.Q3`.

Notation and conventions used below:

- `adjoin ℚ` means the intermediate field generated over $\mathbb Q$.
- `discr E` is the integer discriminant of the number field $E$.
- `nrRealPlaces E` is the number of real infinite places of $E$.
- `IsSquare` means “is a square” in the relevant ambient ring or field.
- `Squarefree` is squarefreeness in $\mathbb Z$.
- Whenever a declaration below has a type written as `E : Type`, it is a type in `Type 0`, not in an arbitrary universe. This applies in particular to $E$ in D2, D3, D5, and to the $E$ quantified inside `MQDiscr` and `HostDiscr` in D6–D7. The intermediate field $K$ in D2 is an intermediate field of $E$; its carrier is also in `Type 0`.
- The reference propositions `QuadDiscr`, `MQDiscr`, `HostDiscr`, `IsMQ`, and `IsHost` are used by name; their defining statements are as given in the reference material.

## D1. `Formalism.HF.P.not_isSquare_prod`

Let $k\in\mathbb N$, let $q:\operatorname{Fin}k\to\mathbb N$, and assume:

1. $q_i$ is prime for every $i$;
2. $q$ is injective.

Let $S\subseteq \operatorname{Fin}k$ be a nonempty finite set. Then

$$
\neg\,\operatorname{IsSquare}_{\mathbb Q}\!\left(\prod_{i\in S} (-(q_i):\mathbb Q)\right).
$$

Here the product is the rational product of the rational casts of the integers $-(q_i)$.

Proof. Suppose the rational product is a square. First rewrite the product of rational casts as the rational cast of the integer product

$$
\prod_{i\in S} (-(q_i):\mathbb Z).
$$

Using the criterion for when a cast integer is a square in $\mathbb Q$ (`Rat.isSquare_intCast_iff`), obtain an integer $m$ such that

$$
\prod_{i\in S} (-(q_i):\mathbb Z)=m^2.
$$

Choose $j\in S$, and set $p=(q_j:\mathbb Z)$. Since $q_j$ is prime, $p$ is a prime integer. From the equality above, $p\mid m^2$. Because $p$ is prime, $p\mid m$, hence $p^2\mid m^2$, so $p^2$ divides the integer product. Splitting off the factor corresponding to $j$ and cancelling the nonzero factor $p$, deduce that $p$ divides

$$
\prod_{i\in S\setminus\{j\}} (-(q_i):\mathbb Z).
$$

By primality, $p$ divides one factor $-(q_i)$ with $i\in S\setminus\{j\}$, so $q_j\mid q_i$. Since both are prime natural numbers, $q_j=q_i$. Injectivity gives $i=j$, contradicting $i\in S\setminus\{j\}$. This contradiction proves the claim. The proof uses `Nat.prime_iff_prime_int`, prime divisibility, `Prime.dvd_or_dvd`, `Prime.dvd_finset_prod_iff`, and `Nat.prime_dvd_prime_iff_eq`.

## D2. `Formalism.HF.P.adjoin_top_of_lift`

Let $E$ be a field in `Type 0` with a $\mathbb Q$-algebra structure. Let $K$ be an intermediate field of $E$. Let $S\subseteq K$. Suppose

$$
\operatorname{adjoin}_{\mathbb Q}\bigl(\iota(S)\bigr)=K
$$

as intermediate fields of $E$, where $\iota:K\to E$ is the inclusion. Then

$$
\operatorname{adjoin}_{\mathbb Q}(S)=\top
$$

as an intermediate field of $K$, with the canonical $\mathbb Q$-algebra structure on $K$.

Proof. Consider the canonical algebra structure on $K$ and let $A=\operatorname{adjoin}_{\mathbb Q}(S)$ inside $K$. Applying the intermediate-field lift from $K$ to $E$, one has

$$
\operatorname{lift}(A)=\operatorname{adjoin}_{\mathbb Q}(\iota(S)).
$$

By hypothesis this equals $K$, while $\operatorname{lift}(\top)=K$. Since the lift map is injective (`IntermediateField.lift_injective`), it follows that $A=\top$. The proof first proves this for the canonical algebra structure and then transports it to the algebra structure used in the statement, using that the relevant algebra-structure instances agree.

## D3. `Formalism.HF.P.nrRealPlaces_zero`

Let $E$ be a number field in `Type 0`. Let $x\in E$, let $c\in\mathbb Z$, and assume

$$
c<0,\qquad x^2=(c:E).
$$

Then

$$
\operatorname{nrRealPlaces}(E)=0.
$$

Proof. Suppose $w$ is a real infinite place of $E$. Evaluating the equality $x^2=c$ under the associated real embedding gives

$$
(\operatorname{embedding\_of\_isReal}(w)(x))^2=(c:\mathbb R).
$$

The left side is a square of a real number, hence is nonnegative, while the right side is negative because $c<0$. This is impossible. Therefore there are no real infinite places, i.e. the subtype of real infinite places is empty, and `nrRealPlaces E = 0`.

## D4. `Formalism.HF.P.sqf_neg`

Let $p\in\mathbb N$, and assume $p$ is prime. Then the integer $-(p:\mathbb Z)$ is squarefree:

$$
\operatorname{Squarefree}(-(p:\mathbb Z)).
$$

Proof. Convert primality of $p$ in $\mathbb N$ to primality of $p$ in $\mathbb Z$ using `Nat.prime_iff_prime_int`. The negative of a prime integer is squarefree, using the general fact that the negative of a prime is squarefree.

## D5. `Formalism.HF.P.natAbs_discr`

Assume `QuadDiscr`. Let $m\in\mathbb N$, and let $q:\operatorname{Fin}(m+1)\to\mathbb N$. Assume:

1. for every $i$, $q_i$ is prime and $q_i\equiv 3\pmod 4$;
2. $q$ is injective.

Let $E$ be a number field in `Type 0`, and let $\alpha:\operatorname{Fin}(m+1)\to E$. Suppose

$$
\operatorname{IsMQ}\bigl((-(q_i))_{i},\alpha\bigr),
$$

meaning that $\alpha_i^2=-(q_i)$ in $E$ for every $i$ and that $\mathbb Q(\alpha_i:i\in\operatorname{Fin}(m+1))=E$. Then

$$
\operatorname{natAbs}(\operatorname{discr}E)
=
\prod_{i\in \operatorname{Fin}(m+1)} q_i^{\,2^m}.
$$

Proof. The proof is by induction on $m$.

Base case $m=0$. Then there is only one index. From the generation condition in `IsMQ`, the single element $\alpha_0$ generates $E$ over $\mathbb Q$, i.e. $\operatorname{adjoin}_{\mathbb Q}\{\alpha_0\}=\top$. Also $\alpha_0^2=-(q_0)$. The integer $-(q_0)$ is squarefree by D4, and because $q_0\equiv 3\pmod 4$, one has $-(q_0)\equiv 1\pmod 4$. Applying `QuadDiscr` to $E$, $a=-(q_0)$, and $x=\alpha_0$ gives

$$
\operatorname{discr}E=-(q_0:\mathbb Z).
$$

Taking `natAbs` yields $q_0$, which is the desired product over $\operatorname{Fin}1$.

Inductive step. Assume the result for $m$, and prove it for $m+1$. Thus $q$ is indexed by $\operatorname{Fin}(m+2)$. Split the index set into the first $m+1$ indices and the last index. Define

$$
K_1=\operatorname{adjoin}_{\mathbb Q}\{\alpha_i : i\text{ not last}\},
\qquad
K_2=\operatorname{adjoin}_{\mathbb Q}\{\alpha_{\text{last}}\}.
$$

Let $\beta_i=\alpha_i$ viewed inside $K_1$ for the first $m+1$ indices, and let $\gamma=\alpha_{\text{last}}$ viewed inside $K_2$.

The family $\beta$ satisfies `IsMQ` for the integers $-(q_i)$ over the first $m+1$ indices. The square identities are inherited, and the generation statement is obtained by applying D2 (`adjoin_top_of_lift`) with $K_1$. Similarly, $\gamma^2=-(q_{\text{last}})$ and $\gamma$ generates $K_2$ over $\mathbb Q$, again using D2.

By the induction hypothesis applied to $K_1$ and $\beta$,

$$
\operatorname{natAbs}(\operatorname{discr}K_1)
=
\prod_{i\in \operatorname{Fin}(m+1)} q_i^{\,2^m}.
$$

By `QuadDiscr` applied to $K_2$ and $\gamma$, and using D4 and the congruence $q_{\text{last}}\equiv 3\pmod4$,

$$
\operatorname{discr}K_2=-(q_{\text{last}}:\mathbb Z).
$$

Next apply `Formalism.Q3.mqKummer` to $\beta$. Its non-square hypothesis is supplied by D1: no nonempty product of a subfamily of the $q_i$'s becomes a square after inserting the minus signs. This gives

$$
\operatorname{finrank}_{\mathbb Q}K_1=2^{m+1}.
$$

Applying `Formalism.Q3.mqKummer` to the one-element family $\gamma$ gives

$$
\operatorname{finrank}_{\mathbb Q}K_2=2.
$$

Also apply `Formalism.Q3.mqGalois` to $\beta$; since all $q_i$ are nonzero, it shows that $K_1/\mathbb Q$ is Galois.

The discriminants of $K_1$ and $K_2$ are coprime. Indeed, $\operatorname{discr}K_2=-(q_{\text{last}})$, so it suffices to show that the prime $q_{\text{last}}$ does not divide $\operatorname{discr}K_1$. If it did, then using the formula for $\operatorname{natAbs}(\operatorname{discr}K_1)$ and primality, $q_{\text{last}}$ would divide some earlier prime $q_i$, hence would equal it, contradicting injectivity because the indices are different.

By `linearDisjoint_of_isGalois_isCoprime_discr`, the fields $K_1$ and $K_2$ are linearly disjoint over $\mathbb Q$. Also $K_1\sqcup K_2=\top$: the union of their generating sets is exactly the full set of $\alpha_i$'s, which generates $E$ by the `IsMQ` hypothesis.

Using the coprime-different-ideal consequence of the coprime discriminants, apply the compositum discriminant formula

$$
\operatorname{natAbs}(\operatorname{discr}E)
=
\operatorname{natAbs}(\operatorname{discr}K_1)^{\operatorname{finrank}_{\mathbb Q}K_2}
\cdot
\operatorname{natAbs}(\operatorname{discr}K_2)^{\operatorname{finrank}_{\mathbb Q}K_1}.
$$

Substituting the two discriminant formulas and the two degrees gives

$$
\operatorname{natAbs}(\operatorname{discr}E)
=
\left(\prod_{i\in \operatorname{Fin}(m+1)} q_i^{\,2^m}\right)^2
\cdot
(q_{\text{last}})^{\,2^{m+1}}.
$$

The first factor becomes $\prod_{i\in \operatorname{Fin}(m+1)} q_i^{\,2^{m+1}}$. Splitting the product over $\operatorname{Fin}(m+2)$ at the last index yields

$$
\operatorname{natAbs}(\operatorname{discr}E)
=
\prod_{i\in \operatorname{Fin}(m+2)} q_i^{\,2^{m+1}},
$$

as required.

## D6. `Formalism.HF.mqDiscr_of`

Assume `QuadDiscr`. Then `MQDiscr` holds.

Proof. To prove `MQDiscr`, take arbitrary $k\ge 1$, a map $q:\operatorname{Fin}k\to\mathbb N$, the hypotheses that every $q_i$ is prime with $q_i\equiv3\pmod4$ and that $q$ is injective, a number field $E$ in `Type 0`, and $\alpha:\operatorname{Fin}k\to E$ satisfying `IsMQ` for the integers $-(q_i)$. Since $k\ge1$, write $k=m+1$.

D5 (`Formalism.HF.P.natAbs_discr`) gives

$$
\operatorname{natAbs}(\operatorname{discr}E)
=
\prod_{i\in\operatorname{Fin}(m+1)} q_i^{\,2^m}.
$$

Using `Formalism.Q3.mqKummer`, with the non-square hypothesis supplied by D1, obtain

$$
\operatorname{finrank}_{\mathbb Q}E=2^{m+1}.
$$

Apply D3 to $x=\alpha_0$ and $c=-(q_0)$. Since $q_0$ is prime and positive, $c<0$, and $\alpha_0^2=-(q_0)$. Hence

$$
\operatorname{nrRealPlaces}E=0.
$$

The standard relation between the degree, real places, and complex places gives

$$
\operatorname{finrank}_{\mathbb Q}E
=
\operatorname{nrRealPlaces}E+2\operatorname{nrComplexPlaces}E.
$$

Thus $\operatorname{nrComplexPlaces}E=2^m$. The standard formula for the sign of the discriminant (`sign_discr`) gives

$$
\operatorname{sign}(\operatorname{discr}E)=(-1)^{2^m}.
$$

Finally reconstruct the integer discriminant from its sign and `natAbs`:

$$
\operatorname{discr}E
=
\operatorname{sign}(\operatorname{discr}E)\cdot
\operatorname{natAbs}(\operatorname{discr}E).
$$

Substituting the two formulas gives exactly the equality required by `MQDiscr`, with $k-1=m$:

$$
\operatorname{discr}E
=
(-1)^{2^{k-1}}
\prod_{i\in\operatorname{Fin}k} (q_i:\mathbb Z)^{\,2^{k-1}}.
$$

## D7. `Formalism.HF.hostDiscr_of`

Assume `MQDiscr`. Then `HostDiscr` holds.

Proof. Take $q:\operatorname{Fin}3\to\mathbb N$ satisfying `Hyp3 q`, a number field $E$ in `Type 0`, and $\alpha:\operatorname{Fin}3\to E$ satisfying `IsHost q α`. Unfolding `Hyp3` gives:

1. every $q_i$ is prime and $q_i\equiv3\pmod4$;
2. $q$ is injective.

The condition `IsHost q α` is precisely `IsMQ` for the integers $-(q_i)$. Apply `MQDiscr` with $k=3$. This gives

$$
\operatorname{discr}E
=
(-1)^{2^{3-1}}
\prod_{i\in\operatorname{Fin}3} (q_i:\mathbb Z)^{\,2^{3-1}}.
$$

Since $2^{3-1}=2^2=4$ and $(-1)^4=1$, this becomes

$$
\operatorname{discr}E
=
\prod_{i\in\operatorname{Fin}3} (q_i:\mathbb Z)^4.
$$

Expanding the product over the three indices and combining the fourth powers yields

$$
\operatorname{discr}E
=
((q_0q_1q_2:\mathbb N):\mathbb Z)^4,
$$

which is exactly the conclusion required by `HostDiscr`. The final simplification is purely arithmetic: expanding the finite product over `Fin 3`, pushing casts through multiplication, and using ring identities.
