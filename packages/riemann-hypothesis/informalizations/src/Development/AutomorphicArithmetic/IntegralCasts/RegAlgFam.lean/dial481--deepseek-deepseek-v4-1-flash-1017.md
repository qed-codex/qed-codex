---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/RegAlgFam.lean"
declarations: ["UpperTheory.RegAlgFam.exists_pairs", "UpperTheory.RegAlgFam.exists_iff"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e8fa4d82f88906071e8420125fbfc64516b5682e6e154f937e62a94de9827833", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module works in the namespace `UpperTheory.RegAlgFam` and opens `NumberField`. It introduces no new global variables, notation, structures, or definitions; both listed declarations are theorems. The complex numbers are the fixed field $\mathbb C$.

The first theorem is universe-polymorphic in an arbitrary type $\alpha$; no restriction places $\alpha$ specifically in `Type` rather than a higher universe. The second theorem is universe-polymorphic in a field $F$; again no restriction places $F$ specifically in `Type` rather than a higher universe. In that theorem, $\tau$ ranges over all ring homomorphisms $F\to \mathbb C$, not only embeddings. The theorem assumes that $F$ is totally complex. Its proof uses classical logic and choice. No noncomputable definitions occur in the module.

## D1. `UpperTheory.RegAlgFam.exists_pairs`

Let $\alpha$ be any type in any universe. Let $s$ and $t$ be multisets over $\alpha$, and assume their cardinalities are equal:

$$
\operatorname{card}(s)=\operatorname{card}(t).
$$

Then there exists a multiset $P$ of ordered pairs in $\alpha\times\alpha$ such that the multiset of first coordinates of $P$ is exactly $s$, and the multiset of second coordinates of $P$ is exactly $t$:

$$
\exists P,\quad \operatorname{fst}(P)=s \ \text{and}\ \operatorname{snd}(P)=t.
$$

Here $\alpha$ is an implicit parameter; $s$, $t$, and the equality hypothesis are explicit.

Proof: The multisets are represented by underlying lists $l$ and $k$. The hypothesis that the multiset cardinalities are equal becomes the equality of list lengths. One takes $P$ to be the multiset represented by the list zip of $l$ and $k$. The first projection of this zip is $l$ because the length of $l$ is at most the length of $k$, using the standard zip first-projection lemma. The second projection is $k$ because the length of $k$ is at most the length of $l$, using the standard zip second-projection lemma. Passing back through the multiset quotient gives the desired multiset $P$. The proof proceeds by induction on the first multiset and then on the second.

## D2. `UpperTheory.RegAlgFam.exists_iff`

Let $F$ be a totally complex field in any universe, let $n$ be a natural number, and let

$$
\mu : (F\to \mathbb C) \to \text{multisets of }\mathbb C
$$

assign a multiset of complex numbers to every ring homomorphism $F\to\mathbb C$. Assume

$$
\forall \tau,\quad \operatorname{card}(\mu(\tau))=n.
$$

Put

$$
c_n=\frac{n-1}{2}\in\mathbb C,
$$

where $n$ is viewed as a complex number.

The theorem states that the following two assertions are equivalent.

1. There exists an object $t$ of
   `Reformulated.AlgebraicInfinityType.InfinityType F n`
   such that $t$ satisfies `Reformulated.AlgebraicInfinityType.InfinityType.IsRegularAlgebraic`, and for every ring homomorphism $\tau:F\to\mathbb C$,
   

$$
t.\mathrm{exponents}(\tau)=\mu(\tau).
$$

2. For every ring homomorphism $\tau:F\to\mathbb C$, the multiset $\mu(\tau)$ has no repeated entries, and every complex number $z\in\mu(\tau)$ has the form
   

$$
z=m+c_n
$$

   for some integer $m$, viewed as a complex number.

In the statement, $F$ and $n$ are implicit parameters; $\mu$ and the cardinality hypothesis are explicit.

Proof of the forward implication: Assume such an infinity type $t$ exists, with regular-algebraic property and exponent equality. Fix $\tau$. The regular part of `IsRegularAlgebraic` says that the multiset of exponents of $t$ at $\tau$ has no repeated entries; replacing those exponents by $\mu(\tau)$ using the equality gives that $\mu(\tau)$ has no repeated entries. For $z\in\mu(\tau)$, view $z$ as an exponent of $t$ at $\tau$. The algebraic part of `IsRegularAlgebraic` gives an integer $m$ with

$$
z=c_n+m.
$$

By commutativity of addition this is rewritten as

$$
z=m+c_n,
$$

which is the required second condition.

Proof of the reverse implication: Assume the second assertion. For each $\tau$, apply D1 to the two multisets $\mu(\tau)$ and $\mu(\overline{\tau})$, where $\overline{\tau}$ denotes the conjugate of $\tau$. Both have cardinality $n$ by the hypothesis on $\mu$, so D1 gives a multiset $P_\tau$ of pairs of complex numbers whose first projection is $\mu(\tau)$ and whose second projection is $\mu(\overline{\tau})$. Also, double conjugation is the identity.

To make the construction compatible with conjugation, one chooses one representative from each conjugate pair of homomorphisms. Define a predicate $g(\tau)$ to mean that the embedding attached to the infinite place `InfinitePlace.mk τ` is exactly $\tau$. One proves

$$
g(\overline{\tau}) \iff \neg g(\tau).
$$

Indeed, total complexity implies $\overline{\tau}\neq\tau$. Using the relation between an infinite place and its conjugate place, together with the fact that the embedding of `InfinitePlace.mk τ` is either $\tau$ or $\overline{\tau}$, the two cases swap the truth value of $g$.

Now define, for each $\tau$,

$$
Q_\tau=
\begin{cases}
P_\tau, & g(\tau)\text{ is true},\\
\operatorname{swap}\bigl(P_{\overline{\tau}}\bigr), & g(\tau)\text{ is false}.
\end{cases}
$$

Then the first projection of $Q_\tau$ is $\mu(\tau)$ for every $\tau$, and the conjugate condition

$$
Q_{\overline{\tau}}=\operatorname{swap}(Q_\tau)
$$

holds for every $\tau$. The first assertion is checked by cases using the projections of $P_\tau$ and double conjugation. The second follows by cases using $g(\overline{\tau})\iff\neg g(\tau)$ and the fact that swapping twice is the identity.

Construct an infinity type $t$ whose multiset of pairs at $\tau$ is $Q_\tau$. Its cardinality condition is $n$, because the first projection of $Q_\tau$ is $\mu(\tau)$, whose cardinality is $n$. Its integral-difference condition is checked as follows. If a pair $p$ lies in $Q_\tau$, then its first coordinate lies in $\mu(\tau)$, and its second coordinate lies in $\mu(\overline{\tau})$, the latter using the first-projection property for $\overline{\tau}$ and the conjugate symmetry of $Q$. The assumed property of $\mu$ at $\tau$ and at $\overline{\tau}$ gives integers $a,b$ such that

$$
p_1=a+c_n,\qquad p_2=b+c_n.
$$

Therefore

$$
p_1-p_2=a-b\in\mathbb Z.
$$

The conjugate condition for the infinity type is exactly $Q_{\overline{\tau}}=\operatorname{swap}(Q_\tau)$.

Finally, this $t$ is regular algebraic. It is regular because $Q_\tau$ has first projection $\mu(\tau)$, which has no repeated entries. It is algebraic because every $z\in\mu(\tau)$ is $m+c_n$, hence $c_n+m$, for some integer $m$. The exponent equality $t.\mathrm{exponents}(\tau)=\mu(\tau)$ follows from the first projection of $Q_\tau$. Thus the required infinity type exists.
