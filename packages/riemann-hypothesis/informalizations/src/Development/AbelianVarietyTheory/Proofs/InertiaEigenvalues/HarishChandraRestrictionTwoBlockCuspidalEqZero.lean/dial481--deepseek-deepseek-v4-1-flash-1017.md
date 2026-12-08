---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraRestrictionTwoBlockCuspidalEqZero.lean"
declarations: ["GlobalTheory.GLq.list_sum_posNat", "GlobalTheory.GLq.res_cusp_eq_zero"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9740fd07688249fe61b88607ba27dff070e4a05890f1e9583e7fcc1728800d33", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is contained in the namespace `GlobalTheory.GLq`. It opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and it opens the scoped `Classical` scope. No ambient variables, notation, or assumptions are introduced once for all declarations. The module declares no definitions, structures, classes, or instances; it proves two theorems.

The only universe-sensitive parameter is the type $\iota$ in D1, which is required to lie in `Type` (Lean's `Type 0`), not in an arbitrary universe. All other types in the statements are concrete: natural numbers, the complex numbers $\mathbb C$, and types coming from the reference material.

For readability, write $\mathrm{Gn}_g(n)$ for the type `GlobalTheory.GLq.Gn g n`, and write $\mathrm{res}_{a,b}(\chi)(x,y)$ for `GlobalTheory.GLq.res a b χ x y`. Natural numbers compared with complex numbers are understood through the canonical coercion $\mathbb N \to \mathbb C$.

## D1. `GlobalTheory.GLq.list_sum_posNat`

Let $\iota$ be a type in `Type`. Let $L$ be a list of elements of $\iota$, let $f:\iota\to\mathbb C$, and suppose that for every $p\in L$ there exists a natural number $n$ such that $0<n$ and $f(p)=n$ in $\mathbb C$. Then there exists a natural number $m$ such that

$$
\sum_{p\in L} f(p) = m
$$

in $\mathbb C$, and moreover, if $L$ is nonempty, then $0<m$.

The parameter $\iota$ is implicit; the parameters $L$, $f$, and the hypothesis on $f$ are explicit.

Proof. The proof is by induction on the list $L$. For the empty list, take $m=0$; the sum over the empty list is $0$, and the implication saying that a nonempty list has positive $m$ is vacuous. For a list of the form $p::L'$, apply the hypothesis on $f$ to the head $p$ to obtain a positive natural number $n$ with $f(p)=n$. Apply the induction hypothesis to the tail $L'$, using the restriction of the hypothesis on $f$ to $L'$, and obtain a natural number $m$ with the tail sum equal to $m$ in $\mathbb C$. Choose $n+m$. The sum over the cons list is then $n+m$, and since $n>0$, the natural number $n+m$ is positive whenever the cons list is nonempty. This proves the claim.

## D2. `GlobalTheory.GLq.res_cusp_eq_zero`

Let $g$ be a natural number with an instance proof that $g$ is prime. Let $d,a\in\mathbb N$, and let $\chi:\mathrm{Gn}_g(d)\to\mathbb C$. Suppose that $\chi$ satisfies `GlobalTheory.GLq.IsCusp χ`, that $0<a$, and that $a<d$. Then for every $x\in \mathrm{Gn}_g(a)$ and every $y\in \mathrm{Gn}_g(d-a)$,

$$
\mathrm{res}_{a,d-a}(\chi)(x,y)=0.
$$

The parameters $g,d,a,\chi$ are explicit, the prime hypothesis is an implicit instance, and the assumptions `GlobalTheory.GLq.IsCusp χ`, $0<a$, and $a<d$ are explicit. The final quantifiers over $x$ and $y$ are explicit.

Proof. First unpack the hypothesis `GlobalTheory.GLq.IsCusp χ`. In particular, it gives that $\chi$ is irreducible in the sense of `GlobalTheory.GLq.IsIrr χ`, and it gives the cusp vanishing condition for every positive intermediate parameter. From irreducibility, choose a finite-dimensional complex representation whose character is $\chi$; hence $\chi$ satisfies `GlobalTheory.GLq.IsChar χ`.

Apply `GlobalTheory.T.harishChandra_induction_character_restriction_decomp` with parameters $g$, $a$, $d-a$, and $d$. The required equality $d=a+(d-a)$ follows from $a<d$. The second conclusion of that theorem gives a finite list $L$ of pairs of functions

$$
(\alpha,\beta):\mathrm{Gn}_g(a)\to\mathbb C \times \mathrm{Gn}_g(d-a)\to\mathbb C
$$

such that each $\alpha$ and each $\beta$ is irreducible, and such that for all $x\in\mathrm{Gn}_g(a)$ and $y\in\mathrm{Gn}_g(d-a)$,

$$
\mathrm{res}_{a,d-a}(\chi)(x,y)
=
\sum_{(\alpha,\beta)\in L} \alpha(x)\beta(y).
$$

For each pair $(\alpha,\beta)\in L$, apply `GlobalTheory.T.groupAlgebraTrace_idempotent_and_irreducible_degree` to the group $\mathrm{Gn}_g(a)$ with the zero element of its group algebra and to the irreducible character $\alpha$. Its second conclusion gives a positive natural number $d_1$ such that $\alpha(1)=d_1$ in $\mathbb C$. Similarly, applying the same theorem to $\mathrm{Gn}_g(d-a)$ and $\beta$ gives a positive natural number $d_2$ such that $\beta(1)=d_2$ in $\mathbb C$. Hence

$$
\alpha(1)\beta(1)=d_1d_2,
$$

a positive natural number regarded as a complex number. Therefore the list $L$, together with the function $(\alpha,\beta)\mapsto \alpha(1)\beta(1)$, satisfies the hypothesis of D1. Applying `GlobalTheory.GLq.list_sum_posNat` gives a natural number $m$ such that

$$
\sum_{(\alpha,\beta)\in L} \alpha(1)\beta(1)=m
$$

in $\mathbb C$, and such that $0<m$ whenever $L$ is nonempty.

Now suppose, for contradiction, that $L$ is nonempty. Evaluate the Harish-Chandra decomposition at $x=1$ and $y=1$. The left-hand side is $\mathrm{res}_{a,d-a}(\chi)(1,1)$. By the cusp vanishing condition contained in `GlobalTheory.GLq.IsCusp χ`, applied to the given $a$ with $0<a$ and $a<d$, this value is $0$. The right-hand side is

$$
\sum_{(\alpha,\beta)\in L} \alpha(1)\beta(1)=m.
$$

Thus $m=0$ as a complex number, hence $m=0$ as a natural number. This contradicts the positivity $0<m$ supplied by D1 for nonempty $L$. Therefore $L$ must be empty.

Finally, the Harish-Chandra decomposition with $L$ empty gives, for arbitrary $x\in\mathrm{Gn}_g(a)$ and $y\in\mathrm{Gn}_g(d-a)$,

$$
\mathrm{res}_{a,d-a}(\chi)(x,y)
=
\sum_{(\alpha,\beta)\in \varnothing} \alpha(x)\beta(y)
=0.
$$

This is the desired conclusion.
