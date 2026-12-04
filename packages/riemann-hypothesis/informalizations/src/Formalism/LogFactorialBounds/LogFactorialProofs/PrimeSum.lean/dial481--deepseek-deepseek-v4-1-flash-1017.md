---
module: "src/Formalism/LogFactorialBounds/LogFactorialProofs/PrimeSum.lean"
declarations: ["Formalism.LogFactorialBounds.div_le_factorization_factorial", "Formalism.LogFactorialBounds.log_factorial_le"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ddb990e4df54ce609bbac12c0b19afe3fc3dc1681618d423ee52c2687aaeaf5b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 2, "wrong": 2}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.LogFactorialBounds`. It opens the finite-set and real-number namespaces. There are no ambient variables, structures, classes, or instances: the four listed declarations are all theorems. Every numerical variable is a natural number, and every logarithm is the real natural logarithm. The only concrete types used are $\mathbb N$ and $\mathbb R$, both in `Type`; there is no universe polymorphism.

For a natural number $n$, $\operatorname{primesLE}(n)$ denotes the finite set of primes $p$ with $p\le n$. For a prime $p$, $\nu_p(n!)$ denotes the exponent of $p$ in the prime factorization of $n!$, i.e. the value of the factorization of $n!$ at $p$. In D1 and inside the summand of D2, the expression $n/p$ is natural-number division, hence $\lfloor n/p\rfloor$. In D4, the denominator $p$ is regarded as a real number.

In D3, Lean’s convention $\log 0=0$ is used for the case $n=0$.

## D1. `Formalism.LogFactorialBounds.div_le_factorization_factorial`

This theorem has an implicit natural-number parameter $p$, an explicit hypothesis $h_p:p$ is prime, and an explicit natural-number parameter $n$. It states

$$
\frac np \le \nu_p(n!),
$$

where $n/p$ is natural division. Equivalently, for every prime $p$, the floor of $n/p$ is at most the $p$-adic valuation of $n!$.

Proof: split into the cases $n<p$ and $p\le n$. If $n<p$, then $n/p=0$, so the inequality is immediate. If $p\le n$, use the factorial-factorization formula to write $\nu_p(n!)$ as the sum

$$
\sum_{i=1}^{\lfloor \log_p n\rfloor} \left\lfloor \frac n{p^i}\right\rfloor .
$$

Since $p\le n$ and $p>1$, the logarithm $\log_p n$ is positive, so the index $1$ occurs in this sum. All summands are nonnegative, hence the single term for $i=1$, namely $n/p$, is at most the whole sum. This whole sum is $\nu_p(n!)$, giving the result.

## D2. `Formalism.LogFactorialBounds.sum_div_mul_log_le_log_factorial`

For every explicit natural-number parameter $n$, the theorem states

$$
\sum_{p\in \operatorname{primesLE}(n)}
\left(\left\lfloor \frac np\right\rfloor:\mathbb R\right)\log p
\le
\log(n!).
$$

Here $n/p$ is natural division, then cast to a real number, and $\log p$ is the real logarithm of the natural number $p$.

Proof: first prove the auxiliary claim that for every finite set $s$ of natural numbers all of whose elements are prime,

$$
\prod_{p\in s} p^{\lfloor n/p\rfloor}
\ \mid\ n! .
$$

This is proved by induction on $s$. For the empty set, the product is $1$, which divides $n!$. For the insertion step, write $s'=s\cup\{a\}$ with $a\notin s$. The product is

$$
a^{\lfloor n/a\rfloor}\prod_{p\in s}p^{\lfloor n/p\rfloor}.
$$

By the induction hypothesis, the second factor divides $n!$. Since $a$ and every $p\in s$ are primes and $a\notin s$, $a$ is coprime to every $p\in s$, hence $a^{\lfloor n/a\rfloor}$ is coprime to the product over $s$. Separately, $a^{\lfloor n/a\rfloor}$ divides $n!$: for a prime $a$, the power $a^k$ divides $n!$ exactly when $k\le \nu_a(n!)$, and D1 gives $\lfloor n/a\rfloor\le \nu_a(n!)$. Therefore the product of the two coprime divisors divides $n!$, completing the induction.

Now apply this claim to $s=\operatorname{primesLE}(n)$. Thus

$$
Q:=\prod_{p\in \operatorname{primesLE}(n)} p^{\lfloor n/p\rfloor}
$$

divides $n!$, so $Q\le n!$ as natural numbers and hence as real numbers. Also $Q>0$, since every prime in the product is positive. Taking real logarithms and using monotonicity of $\log$,

$$
\log Q \le \log(n!).
$$

The logarithm of the product is the sum of the logarithms of the prime powers:

$$
\log Q
=
\sum_{p\in \operatorname{primesLE}(n)}
\log\bigl(p^{\lfloor n/p\rfloor}\bigr)
=
\sum_{p\in \operatorname{primesLE}(n)}
\left\lfloor \frac np\right\rfloor \log p .
$$

This is exactly the desired left-hand side, so the theorem follows.

## D3. `Formalism.LogFactorialBounds.log_factorial_le`

For every explicit natural-number parameter $n$, the theorem states

$$
\log(n!) \le n\log n .
$$

Proof: if $n=0$, then $0!=1$, and Lean’s convention $\log 0=0$ makes both sides equal to $0$. If $n>0$, then $n!$ is positive and $n! \le n^n$. Taking logarithms gives

$$
\log(n!) \le \log(n^n).
$$

Using the power rule for the real logarithm,

$$
\log(n^n)=n\log n.
$$

Thus $\log(n!)\le n\log n$.

## D4. `Formalism.LogFactorialBounds.sum_primesLE_log_div_le`

For every explicit natural-number parameter $n$ and explicit hypothesis $h_n:1\le n$, the theorem states

$$
\sum_{p\in \operatorname{primesLE}(n)} \frac{\log p}{p}
\le
\log n+\log 4,
$$

where $p$ in the denominator is viewed as a real number.

Proof: since $1\le n$, we have $n>0$ as a real number. First establish the auxiliary bound

$$
\sum_{p\in \operatorname{primesLE}(n)} \log p \le n\log 4.
$$

This uses the primorial $\operatorname{primorial}(n)$, the product of the primes at most $n$. By the reference bound, $\operatorname{primorial}(n)\le 4^n$, and the primorial is positive. Taking logarithms gives

$$
\log(\operatorname{primorial}(n)) \le \log(4^n)=n\log 4.
$$

The logarithm of the primorial is

$$
\sum_{p\in \operatorname{primesLE}(n)} \log p,
$$

so the auxiliary bound follows.

Next, for each prime $p\in \operatorname{primesLE}(n)$, let $q=\lfloor n/p\rfloor$. Since $p>0$, the division algorithm gives

$$
n < qp+p,
$$

so as real numbers,

$$
\frac np \le q+1.
$$

Also $\log p\ge 0$ because $p>1$. Multiplying by $\log p$ and rearranging yields

$$
n\cdot \frac{\log p}{p}
=
\frac np \log p
\le
(q+1)\log p
=
q\log p+\log p.
$$

Summing this over all $p\in \operatorname{primesLE}(n)$ gives

$$
n\sum_{p\in \operatorname{primesLE}(n)}\frac{\log p}{p}
\le
\sum_{p\in \operatorname{primesLE}(n)}
\left(\left\lfloor\frac np\right\rfloor\log p+\log p\right).
$$

The right-hand side splits as

$$
\sum_{p\in \operatorname{primesLE}(n)}
\left\lfloor\frac np\right\rfloor\log p
+
\sum_{p\in \operatorname{primesLE}(n)}\log p.
$$

By D2, the first sum is at most $\log(n!)$. By the auxiliary bound above, the second sum is at most $n\log 4$. Hence

$$
n\sum_{p\in \operatorname{primesLE}(n)}\frac{\log p}{p}
\le
\log(n!)+n\log 4.
$$

Using D3, $\log(n!)\le n\log n$, so

$$
n\sum_{p\in \operatorname{primesLE}(n)}\frac{\log p}{p}
\le
n(\log n+\log 4).
$$

Finally, divide by the positive real number $n$ to obtain

$$
\sum_{p\in \operatorname{primesLE}(n)} \frac{\log p}{p}
\le
\log n+\log 4.
$$
