---
module: "src/Formalism/DirichletDensity/DirichletDensityProofs/HostDensityArith.lean"
declarations: ["Formalism.HF.P.hda_jac_zero_iff", "Formalism.HF.P.hda_jac_qc", "Formalism.HF.P.hda_card_qc", "Formalism.HF.P.hda_log", "Formalism.HF.hostDensityArith_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "556f76c02fc29ac36c09082f5723abd2aeac68929b6746f13abf05c35f4fa465", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 5, "wrong": 0}
---

# Setting

This module is a noncomputable section. It opens `Filter`, `Topology`, `Finset`, and `Formalism.Q3`. The first four declarations are in namespace `Formalism.HF.P`; the fifth is in namespace `Formalism.HF`. There are no global variables: every theorem below introduces its own parameters. All types occurring are small types in `Type`; there is no universe polymorphism. The notation `Gal3` is the reference abbreviation $\operatorname{Fin}(3)\to \mathbb Z^\times$. The reference notions `LogDensity`, `DirDensity`, `APLogDensity`, `LogToDir`, `HostDensityArith`, `Hyp3`, and `chiQ` are used as in the reference material and are not redefined here. Also, `quadraticChar (ZMod p)` denotes the quadratic character on the finite field $\mathbb Z/p\mathbb Z$, and `jacobiSym` denotes the Jacobi symbol.

---

## D1. `Formalism.HF.P.hda_jac_zero_iff`

Let $p$ be a natural number, with the implicit typeclass assumption that $p$ is prime, and let $m$ be a natural number. Both $p$ and $m$ are explicit parameters. The theorem states

$$
\operatorname{jacobiSym}(m,p)=0 \quad\Longleftrightarrow\quad p\mid m,
$$

where the numerator $m$ is cast to an integer. Thus, for prime denominator $p$, the Jacobi symbol of $m$ modulo $p$ is zero exactly when $p$ divides $m$.

The proof rewrites the Jacobi symbol as a Legendre symbol using `jacobiSym.legendreSym.to_jacobiSym`. It then applies `legendreSym.eq_zero_iff`, which characterizes vanishing of the Legendre symbol by the corresponding residue class being zero modulo $p$. Rewriting the natural cast with `Int.cast_natCast` and using `ZMod.natCast_eq_zero_iff` converts this residue-class condition into the divisibility condition $p\mid m$.

---

## D2. `Formalism.HF.P.hda_jac_qc`

Let $p$ be a natural number with the implicit typeclass assumption that $p$ is prime, and let $m$ be a natural number. The theorem states

$$
\operatorname{jacobiSym}(m,p)
=
\operatorname{quadraticChar}(\mathbb Z/p\mathbb Z)(m \bmod p).
$$

Thus the Jacobi symbol agrees with the quadratic character of $\mathbb Z/p\mathbb Z$ evaluated at the class of $m$.

The proof again rewrites the Jacobi symbol as a Legendre symbol using `jacobiSym.legendreSym.to_jacobiSym`. It then unfolds `legendreSym` and rewrites the cast of the natural number $m$ into $\mathbb Z/p\mathbb Z$ using `Int.cast_natCast`. After these rewrites the desired equality is the defining equality between the Legendre symbol and the quadratic character on $\mathbb Z/p\mathbb Z$.

---

## D3. `Formalism.HF.P.hda_card_qc`

Let $p$ be a natural number with the implicit typeclass assumption that $p$ is prime. Let $hp$ be the explicit hypothesis $p\ne 2$, let $e$ be an integer, and let $he$ be the explicit hypothesis $e=1$ or $e=-1$. The theorem states

$$
2\cdot
\#\{y\in \mathbb Z/p\mathbb Z : \operatorname{quadraticChar}(\mathbb Z/p\mathbb Z)(y)=e\}
=
p-1,
$$

where the cardinality and the equality are natural numbers. Equivalently, for an odd prime $p$, each of the two nonzero values $1$ and $-1$ of the quadratic character is attained $(p-1)/2$ times.

The proof works as follows. Since $p\ne 2$, the ring characteristic of $\mathbb Z/p\mathbb Z$ is not $2$. First, for every $y\in\mathbb Z/p\mathbb Z$, the quadratic character value is in $\{0,1,-1\}$: if $y=0$, it is $0$ by `MulChar.map_zero`; if $y\ne0$, the two possibilities $\pm1$ follow from `quadraticChar_dichotomy`. Let

$$
n_1=\#\{y:\chi(y)=1\},\qquad
n_{-1}=\#\{y:\chi(y)=-1\},
$$

where $\chi$ is the quadratic character. Using `quadraticChar_sum_zero`, the sum $\sum_y \chi(y)$ is zero. The trichotomy above lets one rewrite each $\chi(y)$ as the indicator of $\chi(y)=1$ minus the indicator of $\chi(y)=-1$. Summing and applying `Finset.sum_sub_distrib` and `Finset.card_filter` gives $n_1-n_{-1}=0$ as integers. Next, for each $y$, the sum of the two indicators for $\chi(y)=1$ and $\chi(y)=-1$ equals the indicator of $y\ne0$, again by dichotomy for nonzero $y$ and by the zero case. Summing over $y$, using `Finset.sum_add_distrib`, and identifying sums of indicators with cardinalities gives

$$
n_1+n_{-1}=p-1,
$$

where the count of nonzero elements is computed using `Finset.card_univ`, `Finset.card_erase_of_mem`, and `ZMod.card`. Finally, splitting into the cases $e=1$ and $e=-1$, the two equations $n_1=n_{-1}$ and $n_1+n_{-1}=p-1$ imply $2n_e=p-1$ by elementary arithmetic.

---

## D4. `Formalism.HF.P.hda_log`

Let `hAP` be the reference proposition `Formalism.HF.APLogDensity`. Let $q:\operatorname{Fin}(3)\to\mathbb N$ be an explicit parameter satisfying the reference hypothesis `Hyp3 q`, and let $g:\mathrm{Gal3}$ be an explicit parameter. Define

$$
S=
\left\{
p\in\mathbb N:
\bigl(\forall i,\ p\ne q_i\bigr)
\ \text{and}\ 
\forall i,\ \operatorname{chiQ}(q_i,p)=((g_i:\mathbb Z^\times):\mathbb Z)
\right\}.
$$

The theorem concludes

$$
\operatorname{LogDensity}(S,1/8).
$$

Here $p$ in the set is a natural number; `LogDensity` itself only counts primes.

The proof proceeds by reduction to arithmetic progressions modulo $N=q_0q_1q_2$. From `Hyp3 q` one obtains that each $q_i$ is prime and congruent to $3$ modulo $4$, and that the $q_i$ are distinct. Hence each $q_i\ne2$, and the $q_i$ are pairwise coprime. Let $e_i=((g_i:\mathbb Z^\times):\mathbb Z)$. Since $g_i$ is a unit of $\mathbb Z$, each $e_i$ is either $1$ or $-1$, using `Int.units_eq_one_or`.

Let

$$
A=\left\{a\in\mathbb Z/N\mathbb Z:
\forall i,\ \operatorname{jacobiSym}(a_{\mathrm{val}},q_i)=e_i
\right\},
$$

where $a_{\mathrm{val}}$ denotes the natural representative of $a$. Using reduction of the Jacobi symbol modulo $q_i$ and the fact that each $q_i\mid N$, the proof shows that for a natural number $n$,

$$
\bigl(\forall i,\ n\ne q_i\bigr)\land
\bigl(\forall i,\ \operatorname{chiQ}(q_i,n)=e_i\bigr)
$$

holds if and only if the residue class of $n$ modulo $N$ belongs to $A$. The implication from the Jacobi condition to $n\ne q_i$ uses `hda_jac_zero_iff`: if $n=q_i$, then the Jacobi symbol is $0$, contradicting $e_i=\pm1$. Every element of $A$ is a unit modulo $N$: if some $q_i$ divided its representative, then the corresponding Jacobi symbol would be $0$, again by `hda_jac_zero_iff`, contradicting $e_i=\pm1$; pairwise coprimality then gives coprimality with $N$.

Next the proof uses the Chinese remainder theorem. The map

$$
\mathbb Z/N\mathbb Z\longrightarrow
\mathbb Z/q_0\mathbb Z\times
\mathbb Z/q_1\mathbb Z\times
\mathbb Z/q_2\mathbb Z,
\qquad
a\mapsto(a\bmod q_0,a\bmod q_1,a\bmod q_2),
$$

is injective, using the pairwise coprimality of the $q_i$ and `Nat.modEq_and_modEq_iff_modEq_mul`; it is bijective because the domain and codomain have the same cardinality. For each $i$, set

$$
B_i=\left\{y\in\mathbb Z/q_i\mathbb Z:
\operatorname{quadraticChar}(\mathbb Z/q_i\mathbb Z)(y)=e_i
\right\}.
$$

Using `hda_jac_qc`, the image of $A$ under the Chinese remainder map is exactly $B_0\times B_1\times B_2$. Therefore

$$
|A|=|B_0|\cdot |B_1|\cdot |B_2|.
$$

Applying `hda_card_qc` to each odd prime $q_i$ gives

$$
2|B_i|=q_i-1.
$$

Since the $q_i$ are pairwise coprime, the totient of $N$ factors as

$$
\varphi(N)=(q_0-1)(q_1-1)(q_2-1),
$$

using `Nat.totient_mul` and `Nat.totient_prime`. Combining these equalities yields

$$
8|A|=\varphi(N),
$$

and hence

$$
\sum_{a\in A}\frac{1}{\varphi(N)}=\frac{|A|}{\varphi(N)}=\frac18.
$$

For each $a\in A$, the reference hypothesis `hAP` applied to the modulus $N$ and the unit $a$ gives

$$
\operatorname{LogDensity}\bigl(\{p:(p\bmod N)=a\},\,1/\varphi(N)\bigr).
$$

The proof then establishes an indicator identity: for every function on natural numbers and every $n$, the indicator of the target set $S$ (restricted to primes) equals the finite sum over $a\in A$ of the indicators of the arithmetic progressions $p\equiv a\pmod N$. This follows from the earlier residue-class correspondence; if $n$ satisfies the target conditions, exactly the residue class of $n$ contributes, and otherwise all terms vanish. The `LogDensity` statements for the progressions give eventual summability of each relevant series near $1$ from above. This allows interchanging the finite sum over $a\in A$ with the infinite series, using `Summable.tsum_finsetSum`, and rewriting the resulting expression via the indicator identity. The finite sum of the individual progression limits tends to $\sum_{a\in A}1/\varphi(N)=1/8$ by `tendsto_finsetSum`. The eventual equality of the summed expression with the target expression then transfers this limit, proving `LogDensity(S,1/8)`.

---

## D5. `Formalism.HF.hostDensityArith_of`

Let `hAP` be the reference proposition `Formalism.HF.APLogDensity`, and let `hLD` be the reference proposition `Formalism.HF.LogToDir`. The theorem concludes the reference proposition `Formalism.HF.HostDensityArith`.

Using the defining property of `HostDensityArith` from the reference material, the proof fixes arbitrary $q:\operatorname{Fin}(3)\to\mathbb N$, a proof of `Hyp3 q`, and $g:\mathrm{Gal3}$. It first applies the preceding theorem `Formalism.HF.P.hda_log` to `hAP`, $q$, `hq`, and $g$, obtaining

$$
\operatorname{LogDensity}(S,1/8)
$$

for the set

$$
S=\left\{
p\in\mathbb N:
(\forall i,\ p\ne q_i)\land
\forall i,\ \operatorname{chiQ}(q_i,p)=((g_i:\mathbb Z^\times):\mathbb Z)
\right\}.
$$

Then it applies `hLD` to this set and to the density $1/8$, converting that `LogDensity` statement into the corresponding `DirDensity` statement. The two conclusions are combined into the pair required by `HostDensityArith`.
