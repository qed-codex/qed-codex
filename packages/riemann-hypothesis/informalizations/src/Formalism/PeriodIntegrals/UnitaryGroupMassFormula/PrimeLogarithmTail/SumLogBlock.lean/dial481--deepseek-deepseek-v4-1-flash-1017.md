---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/PrimeLogarithmTail/SumLogBlock.lean"
declarations: ["PI.TailWork.g", "PI.TailWork.h", "PI.TailWork.w_nonneg", "PI.TailWork.w_mul", "PI.TailWork.log_four_lt"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b19805b5d9f0fc983d0fc254fc30adeef44820fc5f0133b01af925d1bdb5c929", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 1, "verified": 5, "wrong": 4}
---

# Setting

All declarations are in the namespace `PI.TailWork`. Finite sums are over finite subsets of $\mathbb N$. For natural numbers, $Ioc(a,b)$ denotes the interval $\{x\in\mathbb N:a<x\le b\}$, and $Ico(a,b)$ denotes $\{x\in\mathbb N:a\le x<b\}$. There are no ambient variables or global hypotheses. The two definitions are noncomputable; all other declarations are theorems. Some proofs use classical logic, but no statement depends on a choice of classical logic.

All types appearing are concrete types in `Type`, not arbitrary universes: natural numbers, real numbers, finite subsets of natural numbers, and functions $\mathbb N\to\mathbb R$. In every statement, natural numbers appearing in real expressions are coerced to real numbers. All parameters shown are explicit.

---

### D1. `PI.TailWork.sum_log_block`

For every natural number $n$,

$$
\sum_{\substack{p\in\mathbb N\\ n<p\le 2n\\ p\text{ prime}}}\log p
\le n\log 4.
$$

Proof: Let $P$ be the finite set of primes $p$ with $n<p\le 2n$. The product of the elements of $P$ divides the central binomial coefficient $\binom{2n}{n}$. This is proved prime by prime using `Finset.prod_primes_dvd`: each $p\in P$ is prime, and since $n<p\le 2n$, it divides $\binom{2n}{n}$ via the divisibility lemma for binomial coefficients. The central binomial coefficient is positive and is bounded by $4^n$ using `Nat.centralBinom_le_four_pow`. Hence the product of the primes in $P$ is at most $4^n$. Taking real logarithms gives that the sum of $\log p$ over $P$ is at most $\log(4^n)=n\log4$. The monotonicity of the real logarithm and the positivity of all factors justify the passage to logarithms.

---

### D2. `PI.TailWork.g`

The noncomputable definition $g:\mathbb N\to\mathbb R$ is

$$
g(n)=\frac{1}{n(n-1)}.
$$

The parameter $n$ is explicit. There are no assumptions.

---

### D3. `PI.TailWork.h`

The noncomputable definition $h:\mathbb N\to\mathbb R$ is

$$
h(n)=\frac{1}{n-1}+\frac{1}{n}.
$$

The parameter $n$ is explicit. There are no assumptions.

---

### D4. `PI.TailWork.sum_Ico_tele`

For every function $f:\mathbb N\to\mathbb R$, every $a,b:\mathbb N$, and every hypothesis $a\le b$,

$$
\sum_{n=a}^{b-1}\bigl(f(n)-f(n+1)\bigr)=f(a)-f(b),
$$

where the sum is over $n\in Ico(a,b)$.

Proof: The proof is by induction on $b$ along the inequality $a\le b$, using `Nat.le_induction`. In the base case $b=a$, the sum is empty and both sides are $f(a)-f(a)=0$. In the successor step, the sum over $Ico(a,b+1)$ is split using `Finset.sum_Ico_succ_top` into the sum over $Ico(a,b)$ plus the last term $f(b)-f(b+1)$. The induction hypothesis replaces the sum over $Ico(a,b)$ by $f(a)-f(b)$. A ring simplification then gives $f(a)-f(b+1)$.

---

### D5. `PI.TailWork.w_nonneg`

For every natural number $n$ with $2\le n$,

$$
0\le g(n)-g(n+1).
$$

Proof: Unfold $g$. Since $n\ge2$, both $n(n-1)$ and $n(n+1)$ are positive, and $n(n-1)\le n(n+1)$. Therefore

$$
\frac{1}{n(n-1)}\ge \frac{1}{n(n+1)},
$$

which is exactly $g(n)\ge g(n+1)$. This uses the reciprocal monotonicity lemma `one_div_le_one_div_of_le` and then rewrites the nonnegative difference.

---

### D6. `PI.TailWork.w_mul`

For every natural number $n$ with $2\le n$,

$$
\bigl(g(n)-g(n+1)\bigr)n=h(n)-h(n+1),
$$

with $n$ coerced to a real number in the product.

Proof: Unfold $g$ and $h$. The hypothesis $n\ge2$ implies that $n-1$, $n$, and $n+1$ are all nonzero real numbers. After clearing denominators, the identity reduces to a polynomial identity in $n$, which is verified by ring simplification.

---

### D7. `PI.TailWork.weighted`

Let $k:\mathbb N$ satisfy $1\le k$. Let $Q$ be a finite subset of $\mathbb N$, and assume

$$
\forall p\in Q,\qquad p\text{ is prime and }2k+1\le p.
$$

Let $d(p)$ denote the natural-number quotient of $p+1$ by $2$, i.e. $d(p)=\left\lfloor\frac{p+1}{2}\right\rfloor$. Under the hypotheses, every $p\in Q$ is an odd prime, so $d(p)=\frac{p+1}{2}$. Then

$$
\sum_{p\in Q}\log p\,\bigl(g(d(p))-g(p)\bigr)
\le
\log4\left(\frac1k+\frac1{k+1}\right).
$$

Proof: Set

$$
N=k+1+\sup Q+1,
$$

where $\sup Q$ is the finite supremum of $Q$ with value $0$ when $Q$ is empty. For each $p\in Q$, the telescoping identity `sum_Ico_tele` gives

$$
g(d(p))-g(p)
=
\sum_{m=d(p)}^{p-1}\bigl(g(m)-g(m+1)\bigr).
$$

Substituting this into the sum and interchanging the two finite sums rewrites the left-hand side as

$$
\sum_{m=k+1}^{N-1}\bigl(g(m)-g(m+1)\bigr)
\sum_{\substack{p\in Q\\ d(p)\le m<p}}\log p.
$$

The index range $k+1\le m<N$ is justified because $p\ge2k+1$ implies $d(p)\ge k+1$, while $m<p\le\sup Q$ gives $m<N$.

For a fixed $m$, the inner sum runs over primes $p$ satisfying $m<p\le 2m$. Therefore, by `sum_log_block`,

$$
\sum_{\substack{p\in Q\\ d(p)\le m<p}}\log p
\le m\log4.
$$

Since $m\ge k+1\ge2$, the theorem `w_nonneg` gives $g(m)-g(m+1)\ge0$. Multiplying the previous inequality by this nonnegative factor yields

$$
\bigl(g(m)-g(m+1)\bigr)
\sum_{\substack{p\in Q\\ d(p)\le m<p}}\log p
\le
\bigl(g(m)-g(m+1)\bigr)m\log4.
$$

By `w_mul`, the right-hand side equals

$$
\log4\,\bigl(h(m)-h(m+1)\bigr).
$$

Summing over $m=k+1,\dots,N-1$ and applying `sum_Ico_tele` to $h$ gives

$$
\log4\,\bigl(h(k+1)-h(N)\bigr).
$$

Now

$$
h(k+1)=\frac1k+\frac1{k+1},
$$

and $h(N)\ge0$ because $N\ge2$. Since $\log4\ge0$, the whole expression is at most

$$
\log4\left(\frac1k+\frac1{k+1}\right).
$$

---

### D8. `PI.TailWork.log_four_lt`

$$
\log4<1.3863.
$$

Proof: The theorem `Real.log_two_lt_d9` gives an upper bound for $\log2$. Using $4=2^2$, one has $\log4=2\log2$. Arithmetic simplification and linear arithmetic then give the strict inequality $\log4<1.3863$.

---

### D9. `PI.TailWork.weight_ge`

For natural numbers $k$ and $p$, assume

$$
1\le k,\qquad 2k+1\le p,\qquad p\bmod 2=1.
$$

Let $d(p)$ denote the natural-number quotient of $p+1$ by $2$. Then

$$
\frac{3-\frac{1}{2k+1}}{p^2}
\le
g(d(p))-g(p).
$$

All natural numbers in the real expression are coerced to $\mathbb R$.

Proof: Since $p$ is odd, write $p=2j+1$. Then $d(p)=j+1$, and the hypothesis $2k+1\le p$ gives $k\le j$. In particular $j\ge1$. Unfolding $g$, the right-hand side becomes

$$
\frac{1}{(j+1)j}-\frac{1}{(2j+1)(2j)}.
$$

Because $k\le j$,

$$
3-\frac{1}{2k+1}
\le
3-\frac{1}{2j+1}.
$$

Dividing by the positive number $(2j+1)^2$ reduces the desired inequality to the case with $j$ in place of $k$. The difference between the right-hand side and

$$
\frac{3-\frac{1}{2j+1}}{(2j+1)^2}
$$

equals

$$
\frac{6j+2}{(2j+1)^3\cdot 4j(j+1)},
$$

which is nonnegative for $j\ge1$. This proves the inequality.

---

### D10. `PI.TailWork.tail_odd`

Let $k:\mathbb N$ satisfy $3\le k$. Let $Q$ be a finite subset of $\mathbb N$, and assume

$$
\forall p\in Q,\qquad p\text{ is prime and }2k+1\le p.
$$

Then

$$
\sum_{p\in Q}\frac{\log p}{p^2}
\le
\frac{2.04}{2k+1},
$$

with natural numbers coerced to real numbers.

Proof: From $3\le k$ we get $1\le k$. Put

$$
c=3-\frac{1}{2k+1}.
$$

Since $k\ge3$, we have $c>0$. Apply `weighted` with $k$, the hypothesis $1\le k$, and the given $Q$. This gives

$$
\sum_{p\in Q}\log p\,\bigl(g(d(p))-g(p)\bigr)
\le
\log4\left(\frac1k+\frac1{k+1}\right).
$$

For $p\in Q$, the prime $p$ is at least $2k+1\ge7$, so $p$ is odd. Thus `weight_ge` applies and gives

$$
\frac{c}{p^2}
\le
g(d(p))-g(p).
$$

Multiplying by $\log p\ge0$ and dividing by $c>0$ yields

$$
\frac{\log p}{p^2}
\le
\frac{\log p\,\bigl(g(d(p))-g(p)\bigr)}{c}.
$$

Summing over $Q$,

$$
\sum_{p\in Q}\frac{\log p}{p^2}
\le
\frac{1}{c}\sum_{p\in Q}\log p\,\bigl(g(d(p))-g(p)\bigr)
\le
\frac{\log4\left(\frac1k+\frac1{k+1}\right)}{c}.
$$

The algebraic identity

$$
\frac{\log4\left(\frac1k+\frac1{k+1}\right)}
{3-\frac{1}{2k+1}}
=
\frac{\log4\,(2k+1)^2}
{k(k+1)(6k+2)}
$$

is then used. By `log_four_lt`, $\log4<1.3863$. For $k\ge3$, one has

$$
\log4\,(2k+1)^3
\le
1.3863(2k+1)^3
\le
2.04\,k(k+1)(6k+2).
$$

Dividing by the positive quantity $k(k+1)(6k+2)(2k+1)$ gives

$$
\frac{\log4\,(2k+1)^2}{k(k+1)(6k+2)}
\le
\frac{2.04}{2k+1}.
$$

Combining the inequalities proves the desired bound.
