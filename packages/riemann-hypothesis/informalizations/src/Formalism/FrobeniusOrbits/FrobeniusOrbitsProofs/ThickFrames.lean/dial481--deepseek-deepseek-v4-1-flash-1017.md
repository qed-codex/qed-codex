---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/ThickFrames.lean"
declarations: ["Formalism.FrobeniusOrbits.BernoulliSumsFrobeniusOrbits.sum_bern", "Formalism.FrobeniusOrbits.BernoulliSumsFrobeniusOrbits.sum_bern_var", "Formalism.FrobeniusOrbits.hostTops"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "61b80967caf881b253fc45ecd11de47f169ab40b48961c65cfe5fdd037d5132b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 1, "verified": 3, "wrong": 1}
---

# Setting

The module works in a noncomputable section and opens `Finset`. The first four declarations are in the namespace `Formalism.FrobeniusOrbits.BernoulliSumsFrobeniusOrbits`. In that namespace there is an implicit ambient variable `α : Type*` with a `Fintype α` instance; thus `α` is a finite type in an arbitrary universe. Sums over `T : Finset α` mean sums over all finite subsets of `α`, equivalently over the powerset of `α`. The fifth declaration is in the namespace `Formalism.FrobeniusOrbits`, opens the preceding Bernoulli namespace, and is proved using classical logic.

Write $B_\delta(T)$ for the reference value `bern δ T`, namely

$$
B_\delta(T)=\delta^{|T|}(1-\delta)^{|\alpha|-|T|}.
$$

The reference definition of `HostTops` quantifies its types in `Type` (universe $0$), not in an arbitrary universe.

## D1. `Formalism.FrobeniusOrbits.BernoulliSumsFrobeniusOrbits.sum_card`

This is a theorem. Let $\alpha$ be a finite type, let $\delta\in\mathbb R$ and let $f:\mathbb N\to\mathbb R$. Here $\alpha$ is implicit, while $\delta$ and $f$ are explicit. Then

$$
\sum_{T\subseteq \alpha} B_\delta(T)\, f(|T|)
=
\sum_{k=0}^{|\alpha|}
\operatorname{bernsteinPolynomial}_{\mathbb R,|\alpha|,k}(\delta)\, f(k),
$$

where $\operatorname{bernsteinPolynomial}_{\mathbb R,n,k}(\delta)$ is the evaluation at $\delta$ of the Bernstein polynomial

$$
\binom{n}{k}x^k(1-x)^{n-k}.
$$

Proof: apply `Finset.sum_powerset_apply_card` to the function

$$
k\mapsto \delta^k(1-\delta)^{|\alpha|-k}f(k)
$$

on the universal finset of $\alpha$. This converts the sum over all subsets into a sum over $k=0,\dots,|\alpha|$, with the binomial coefficient coming from the number of subsets of size $k$. After rewriting the powerset of the universal finset as all finsets and unfolding `bern`, the left side becomes the desired sum. Each summand is then identified with the corresponding evaluated Bernstein polynomial using the definition of `bernsteinPolynomial`, and a final ring simplification proves the equality.

## D2. `Formalism.FrobeniusOrbits.BernoulliSumsFrobeniusOrbits.bern_nonneg`

This is a theorem. Let $\alpha$ be a finite type, let $\delta\in\mathbb R$ be implicit, and let $T\subseteq\alpha$. The explicit hypotheses are $0\le \delta$ and $\delta\le 1$. Under these hypotheses,

$$
0\le B_\delta(T).
$$

Proof: unfold `bern`. From $0\le\delta\le1$ obtain $0\le1-\delta$. Both factors $\delta^{|T|}$ and $(1-\delta)^{|\alpha|-|T|}$ are therefore nonnegative, and positivity proves the product is nonnegative.

## D3. `Formalism.FrobeniusOrbits.BernoulliSumsFrobeniusOrbits.sum_bern`

This is a theorem. Let $\alpha$ be a finite type and let $\delta\in\mathbb R$ be explicit. Then

$$
\sum_{T\subseteq\alpha} B_\delta(T)=1.
$$

No assumption on $\delta$ is needed.

Proof: apply D1 with the constant function $f\equiv1$. The left side becomes $\sum_T B_\delta(T)$. The right side becomes

$$
\sum_{k=0}^{|\alpha|}
\operatorname{bernsteinPolynomial}_{\mathbb R,|\alpha|,k}(\delta).
$$

Using `Polynomial.eval_finsetSum`, the identity `bernsteinPolynomial.sum` that the Bernstein polynomials for fixed degree sum to $1$, and evaluation at $1$, this sum equals $1$.

## D4. `Formalism.FrobeniusOrbits.BernoulliSumsFrobeniusOrbits.sum_bern_var`

This is a theorem. Let $\alpha$ be a finite type and let $\delta\in\mathbb R$ be explicit. Then

$$
\sum_{T\subseteq\alpha}
B_\delta(T)\left(|T|-\delta|\alpha|\right)^2
=
|\alpha|\,\delta\,(1-\delta).
$$

Again no assumption on $\delta$ is needed.

Proof: apply D1 with

$$
f(k)=\left(k-\delta|\alpha|\right)^2.
$$

The left side of D1 becomes the desired variance sum. On the right side, use the Bernstein polynomial variance identity `bernsteinPolynomial.variance ℝ (Fintype.card α)`, evaluated at $\delta$. After moving evaluation through finite sums, multiplication, powers, subtraction, the variable $X$, natural casts and $1$, this identity gives

$$
\sum_{k=0}^{|\alpha|}
\binom{|\alpha|}{k}\delta^k(1-\delta)^{|\alpha|-k}
\left(k-\delta|\alpha|\right)^2
=
|\alpha|\delta(1-\delta).
$$

Rewriting the summands by the definition of `bern` and the Bernstein polynomials, and simplifying by ring, proves the stated equality.

## D5. `Formalism.FrobeniusOrbits.hostTops`

This is a theorem with no explicit parameters. Its conclusion is the proposition `Formalism.FrobeniusOrbits.HostTops`.

Proof: the proof establishes the universal statement defining `HostTops`. Introduce the finite types $\alpha$ and $\iota$, the real parameters $\delta,\beta$, the weight function $\omega:\iota\to\mathbb R$, the badness predicate `BAD`, and all hypotheses of `HostTops`. Put

$$
n=|\alpha|,\qquad
M=\beta\,\delta\, n\sum_{p\in\iota}\omega(p),
$$

and for each $T\subseteq\alpha$ put

$$
X(T)=\sum_{p\in\iota}\omega(p)\,
\#\{\,t\in T:\operatorname{BAD}(p,t,T)\,\}.
$$

First use D2 to get $B_\delta(T)\ge0$ for every $T$. The nonnegativity of $\beta$ and of all $\omega(p)$ gives $M\ge0$ and $X(T)\ge0$.

The badness hypothesis in `HostTops` says that for every $p,t$,

$$
\sum_{T\subseteq\alpha}
\mathbf 1_{\,t\in T\ \text{and}\ \operatorname{BAD}(p,t,T)}\,
B_\delta(T)
\le \beta\delta.
$$

Expanding $X(T)$ as a triple sum over $T,p,t$, and interchanging the finite sums, gives

$$
\sum_{T\subseteq\alpha} B_\delta(T)X(T)\le M.
$$

From this, the proof derives two tail estimates:

$$
\sum_{T\subseteq\alpha}
\mathbf 1_{\,4M<X(T)}\,B_\delta(T)
\le \frac14,
$$

and

$$
\sum_{T\subseteq\alpha}
\mathbf 1_{\,(\delta n/2)^2<(|T|-\delta n)^2}\,B_\delta(T)
\le \frac14.
$$

For the first estimate, multiply the tail sum by $4M$ and compare termwise with $B_\delta(T)X(T)$, using the preceding inequality; the case $M=0$ is handled separately. For the second estimate, compare termwise with

$$
B_\delta(T)(|T|-\delta n)^2,
$$

then use D4 to bound the resulting sum by

$$
n\delta(1-\delta)\le n\delta.
$$

If the tail sum were larger than $1/4$, this would imply $\delta n<16$, contradicting the hypothesis $16\le\delta n$.

Finally suppose that no $T\subseteq\alpha$ satisfies the required conclusion of `HostTops`. For any $T$, if

$$
(\delta n/2)^2<(|T|-\delta n)^2,
$$

then $B_\delta(T)$ is bounded by the sum of the two tail indicators. If this square inequality is false, then

$$
\bigl||T|-\delta n\bigr|\le \delta n/2,
$$

so $T$ has the required lower and upper cardinal bounds. The failure of the conclusion for this $T$ then forces $X(T)>4M$, so again $B_\delta(T)$ is bounded by the first tail indicator. Summing this termwise bound over all $T$ and using D3, the left side is $1$, while the right side is at most $1/4+1/4=1/2$, a contradiction. Hence some $T$ satisfies all three required conditions, proving `HostTops`.
