---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/CardFixedByPowPrimePowModEq.lean"
declarations: ["GlobalTheory.card_fixedBy_pow_prime_pow_modEq"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b1642c930812fdc8921cb08cff413770201c26f0fe8dbd86ddcac542e0c3fa65", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is in the namespace `GlobalTheory`. It declares no ambient variables or assumptions outside the single theorem. The proof is classical. Both `G` and `X` are required to be types in the universe `Type` (the default `Type`, not an arbitrary universe variable).

For a group `G` acting on a type `X`, and for an element `g : G`, the expression `MulAction.fixedBy X g` denotes the subtype of points fixed by `g`:

$$
\{ y : X \mid g \bullet y = y \}.
$$

The notation `Nat.card` denotes the cardinality of a finite type as a natural number. The notation `a ≡ b [MOD p]` means congruence of natural numbers modulo `p`.

## D1. `GlobalTheory.card_fixedBy_pow_prime_pow_modEq`

Let `G` be a type in `Type` equipped with a group structure. Let `X` be a type in `Type`, equipped with a finite-type assumption and a left action of `G`. Let `x : G`, let `p k : ℕ`, and let `hp : p.Prime`. Then

$$
\operatorname{Nat.card}\bigl(\operatorname{fixedBy} X (x^{p^k})\bigr)
\equiv
\operatorname{Nat.card}\bigl(\operatorname{fixedBy} X x\bigr)
\pmod p.
$$

Here the exponent is $p^k$, so the left-hand fixed set is the set of points fixed by $x^{p^k}$. More explicitly, if

$$
\operatorname{Fix}(g)=\{y\in X\mid g\bullet y=y\},
$$

then the conclusion is

$$
|\operatorname{Fix}(x^{p^k})|\equiv |\operatorname{Fix}(x)| \pmod p.
$$

The parameters, in order, are: the group type `G` (explicit), its group structure (implicit), the action type `X` (explicit), the finiteness assumption on `X` (implicit), the action of `G` on `X` (implicit), the element `x : G` (explicit), the natural numbers `p` and `k` (explicit), and the proof `hp : p.Prime` (explicit).

Proof description:

1. The proof begins classically. From `hp`, it obtains the typeclass fact that `p` is prime. From the finiteness of `X`, it obtains a `Fintype` instance for `X`.

2. Let
   

$$
A=\operatorname{fixedBy} X (x^{p^k}).
$$

   Define an endomorphism $f$ of $A$ by
   

$$
f(y)=x\bullet y
$$

   on the underlying element of $X$. This is well-defined: if $x^{p^k}\bullet y=y$, then
   

$$
x^{p^k}\bullet(x\bullet y)
   =(x^{p^k}x)\bullet y
   =(xx^{p^k})\bullet y
   =x\bullet(x^{p^k}\bullet y)
   =x\bullet y.
$$

3. By induction on $n:\mathbb N$, one proves that for every $y\in A$,
   

$$
(f^n(y) : X)=x^n\bullet y.
$$

   The base case $n=0$ is the identity action. The successor step uses the definition of $f$ and the power law for the action.

4. Taking $n=p^k$, the defining property of $A$ gives
   

$$
f^{p^k}(y)=x^{p^k}\bullet y=y
$$

   for every $y\in A$. Hence
   

$$
f^{p^k}=\operatorname{id}_A.
$$

5. The proof then applies the earlier fixed-point congruence `Equiv.Perm.card_fixedPoints_modEq` to the finite type $A$, the map $f$, the prime $p$, and the exponent $k$. The hypothesis $f^{p^k}=\operatorname{id}_A$ makes $f$ a finite-order permutation, so the theorem yields
   

$$
|A|\equiv |\operatorname{Fix}(f)| \pmod p,
$$

   where $\operatorname{Fix}(f)=\{y\in A\mid f(y)=y\}$.

6. Next, the proof constructs an equivalence between $\operatorname{Fix}(f)$ and $\operatorname{fixedBy} X x$. In the forward direction, a fixed point $y\in A$ of $f$ is sent to its underlying point of $X$; the condition $f(y)=y$ is exactly $x\bullet y=y$, so it lies in $\operatorname{fixedBy} X x$. In the reverse direction, given $z$ with $x\bullet z=z$, the lemma `MulAction.fixedBy_subset_fixedBy_zpow` applied to the integer power $p^k$ shows that $z$ is also fixed by $x^{p^k}$, so $z\in A$; and since $x\bullet z=z$, it is fixed by $f$. These maps are mutually inverse by identity on underlying elements. Therefore
   

$$
|\operatorname{Fix}(f)|=|\operatorname{fixedBy} X x|.
$$

7. Combining the congruence from step 5 with the cardinality equality from step 6 gives
   

$$
|\operatorname{fixedBy} X (x^{p^k})|
   \equiv
   |\operatorname{fixedBy} X x|
   \pmod p.
$$

   The source performs the final rewriting by replacing the right-hand cardinal with the cardinal of $\operatorname{Fix}(f)$, converting `Nat.card` to `Fintype.card`, and then applying the fixed-point congruence.
