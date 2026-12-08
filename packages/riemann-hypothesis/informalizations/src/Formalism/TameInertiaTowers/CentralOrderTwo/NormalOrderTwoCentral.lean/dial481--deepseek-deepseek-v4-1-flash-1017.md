---
module: "src/Formalism/TameInertiaTowers/CentralOrderTwo/NormalOrderTwoCentral.lean"
declarations: ["Formalism.TwoAdicCyclotomicDecomposition.normalOrderTwoCentral", "Formalism.TwoAdicCyclotomicDecomposition.v24", "Formalism.TwoAdicCyclotomicDecomposition.v4", "Formalism.TwoAdicCyclotomicDecomposition.twistVal", "Formalism.TwoAdicCyclotomicDecomposition.gcd_two_pow", "Formalism.TwoAdicCyclotomicDecomposition.coinvLength", "Formalism.TwoAdicCyclotomicDecomposition.genusAbelian", "Formalism.TwoAdicCyclotomicDecomposition.pGroupGen"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b496a0318cc75c0c4fa57299e5816cff0ba7b89ca3a10c9e6354f8d0f533942f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 0, "verified": 8, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.TwoAdicCyclotomicDecomposition`. It introduces no ambient variables, notation, definitions, structures, classes, or instances. Every listed declaration is a theorem. The propositions proved by the theorems are those named in the reference material. In particular, the quantifications over types in `NormalOrderTwoCentral`, `GenusAbelian`, and `PGroupGen` use `Type` (not a universe-polymorphic `Type u`). There are no noncomputable declarations among the listed ones.

---

## D1. `Formalism.TwoAdicCyclotomicDecomposition.normalOrderTwoCentral`

This theorem proves `NormalOrderTwoCentral`. Explicitly, for every type `H` with a group structure and every subgroup `N` of `H`, if `N` is normal and the cardinality of `N` is `2`, then `N` is contained in the center of `H`.

Proof: Let `z ∈ N` and `g ∈ H`; the goal is `g * z = z * g`. If `z = 1`, this is immediate. Otherwise, by normality, `g * z * g⁻¹ ∈ N`. Since `N` has exactly two elements and contains `1`, it has a unique nontrivial element. Both `z` and `g * z * g⁻¹` are nontrivial elements of `N`: if `g * z * g⁻¹ = 1`, then conjugating back gives `z = 1`, contrary to assumption. Hence `g * z * g⁻¹ = z`. Therefore

$$
g z = (g z g^{-1}) g = z g,
$$

so `z` lies in the center. The proof uses the center membership criterion and the classification of a two-element group with distinguished identity.

---

## D2. `Formalism.TwoAdicCyclotomicDecomposition.v24`

The theorem states

$$
\operatorname{padicValInt}_2(5^2-1)=3.
$$

There are no hypotheses.

Proof: Rewrite $5^2-1=24=2^3\cdot 3$ as a natural number. Convert the integer valuation to the natural-number valuation, use multiplicativity of `padicValNat`, compute the valuation of $2^3$ as $3$, and compute the valuation of $3$ as $0$ because $2\nmid 3$. The result is $3+0=3$.

---

## D3. `Formalism.TwoAdicCyclotomicDecomposition.v4`

The theorem states

$$
\operatorname{padicValInt}_2(5-1)=2.
$$

There are no hypotheses.

Proof: Rewrite $5-1=4=2^2$ as a natural number, convert the integer valuation to the natural-number valuation, and use the valuation of a prime power. This gives $2$.

---

## D4. `Formalism.TwoAdicCyclotomicDecomposition.twistVal`

This theorem proves `TwistVal`. Explicitly, for all natural numbers $s,e$, if $0<e$, then

$$
\operatorname{padicValInt}_2\bigl(5^{2^s e}-1\bigr)
= s+2+\operatorname{padicValNat}_2(e).
$$

Proof: Apply the reference theorem `twoAdicVal` to $a=5$, using that $5$ is odd and $5^2\ne 1$, with exponent $2^s e$, which is positive because $e>0$. This gives a piecewise formula according to whether $2^s e$ is even.

If $2^s e$ is even, the formula gives

$$
\operatorname{padicValInt}_2(5^{2^s e}-1)
= \operatorname{padicValInt}_2(5^2-1)
  + \operatorname{padicValNat}_2(2^s e)-1.
$$

Using D2, $\operatorname{padicValInt}_2(5^2-1)=3$, and using multiplicativity and the prime-power valuation,

$$
\operatorname{padicValNat}_2(2^s e)=s+\operatorname{padicValNat}_2(e).
$$

Thus the value is $3+s+\operatorname{padicValNat}_2(e)-1=s+2+\operatorname{padicValNat}_2(e)$.

If $2^s e$ is odd, then necessarily $s=0$ and $e$ is odd. The formula gives

$$
\operatorname{padicValInt}_2(5^{e}-1)
= \operatorname{padicValInt}_2(5-1).
$$

By D3 this is $2$. Since $e$ is odd, $\operatorname{padicValNat}_2(e)=0$, and the right side equals $0+2+0=2$.

---

## D5. `Formalism.TwoAdicCyclotomicDecomposition.gcd_two_pow`

For natural numbers $N,k$, if $k\ne 0$, then

$$
\gcd(2^N,k)=2^{\min(N,\operatorname{padicValNat}_2(k))}.
$$

Proof: Use that $2$ is prime and write $k=2^v m$, where $m$ is not divisible by $2$. Since $k\ne0$, also $m\ne0$. The valuation of $k$ at $2$ is $v$, computed using multiplicativity, the valuation of the prime power $2^v$, and the fact that $2\nmid m$. Also $m$ is coprime to $2^N$. After commuting the gcd, cancel the coprime factor $m$ to reduce to $\gcd(2^v,2^N)$. If $N\le v$, this gcd is $2^N$; if $v\le N$, it is $2^v$. In both cases this is $2^{\min(N,v)}$, and $v=\operatorname{padicValNat}_2(k)$.

---

## D6. `Formalism.TwoAdicCyclotomicDecomposition.coinvLength`

This theorem proves `CoinvLength`. Explicitly, for every natural number $N$ and every integer $u$, if $u$ is odd and $u\ne 1$, then

$$
\operatorname{Nat.card}\left(
\mathbb Z/2^N\mathbb Z
\Big/ \operatorname{zmultiples}\bigl((u-1)\bmod 2^N\bigr)
\right)
=
2^{\min\bigl(N,\operatorname{padicValInt}_2(u-1)\bigr)}.
$$

Here the quotient is the additive quotient of `ZMod (2^N)` by the additive subgroup generated by the class of $u-1$.

Proof: Put $k=|u-1|$. Since $u\ne1$, $k\ne0$. Replace the generator $u-1$ by $k$ in the additive subgroup; this is legitimate by the sign relation for integer absolute values. Use the formula relating the cardinality of an additive subgroup and its index in `ZMod (2^N)`. Rewrite the cardinality of the cyclic subgroup generated by $k$ using the additive order of the class of $k$ in `ZMod (2^N)`, and rewrite the cardinality of `ZMod (2^N)` as $2^N$. This gives

$$
\left(\frac{2^N}{\gcd(2^N,k)}\right)\cdot \operatorname{index}
=2^N.
$$

Since $2^N/\gcd(2^N,k)$ is positive and

$$
\left(\frac{2^N}{\gcd(2^N,k)}\right)\cdot \gcd(2^N,k)=2^N,
$$

cancellation gives

$$
\operatorname{index}=\gcd(2^N,k).
$$

Finally apply D5 to get

$$
\gcd(2^N,k)=2^{\min(N,\operatorname{padicValNat}_2(k))},
$$

and identify $\operatorname{padicValNat}_2(k)$ with $\operatorname{padicValInt}_2(u-1)$. The index equals the cardinality of the quotient, so the desired formula follows.

---

## D7. `Formalism.TwoAdicCyclotomicDecomposition.genusAbelian`

This theorem proves `GenusAbelian`. Explicitly, let $G$ be a type with a commutative group structure and a finite group structure. Let $A,B,C$ be subgroups of $G$. Suppose

$$
A\sqcup B\sqcup C=\top
$$

and

$$
\operatorname{Nat.card}(G)
=
\operatorname{Nat.card}(A)\,
\operatorname{Nat.card}(B)\,
\operatorname{Nat.card}(C).
$$

Then for all $a\in A$, $b\in B$, and $c\in C$, if

$$
a b c=1,
$$

then

$$
a=1,\qquad b=1,\qquad c=1.
$$

Proof: Define a group homomorphism

$$
f:A\times B\times C\longrightarrow G
$$

by $f(a,b,c)=a b c$, using the inclusions of the subgroups and the commutative group structure. The hypothesis $A\sqcup B\sqcup C=\top$ implies that $f$ is surjective: any element of $G$ lies in the supremum of the three subgroups and hence is a product of an element from each. The cardinality hypothesis and the product formula for cardinalities of product types show that the domain and codomain of $f$ have the same cardinality. A surjective map between finite sets of equal cardinality is bijective, so $f$ is injective.

Now if $a\in A$, $b\in B$, $c\in C$, and $a b c=1$, then

$$
f(a,b,c)=1=f(1,1,1).
$$

Injectivity gives $(a,b,c)=(1,1,1)$, hence $a=1$, $b=1$, and $c=1$.

---

## D8. `Formalism.TwoAdicCyclotomicDecomposition.pGroupGen`

This theorem proves `PGroupGen`. Explicitly, for every natural number $p$ with `Fact p.Prime`, for every type $H$ with a group structure and a finite group structure, if $H$ is a $p$-group, then for every subset $S$ of $H$, if the normal closure of $S$ is the whole group, then the ordinary closure of $S$ is the whole group.

Proof: Suppose, for contradiction, that the subgroup generated by $S$ is not top. Then there exists a maximal proper subgroup $M$ containing the closure of $S$. Since $H$ is a finite $p$-group, it is nilpotent and satisfies the normalizer condition. A maximal proper subgroup in a group satisfying the normalizer condition is normal, so $M$ is normal. Because $S$ is contained in $M$ and $M$ is normal, the normal closure of $S$ is contained in $M$. But the hypothesis says the normal closure of $S$ is the whole group, so top is contained in $M$, contradicting that $M$ is proper. Hence the closure of $S$ must be top.
