---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/HolderExponentialMoments.lean"
declarations: ["Formalism.HermitianLattices.GenusMassVolumes.log_moment_convexity", "Formalism.HermitianLattices.GenusMassVolumes.tail_negligible", "Formalism.HermitianLattices.GenusMassVolumes.grassmannian_volume"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "fcb222cc9141f6b231cca25eebddefb9bfe0c0e0405dd7fafa1e5f10e526272e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module lies in the namespace `Formalism.HermitianLattices.GenusMassVolumes` and opens `Finset`. There are no global variables or global hypotheses. Finite sums are over `univ` of a finite type; finite products over `range n` mean products over the natural numbers $i<n$, i.e. $i=0,\dots,n-1$. The listed declarations are theorems, not new data definitions, and none is marked noncomputable. The only type variable occurring in the stated results is the finite type $\iota$ in D1, and it is required to lie in `Type` rather than in an arbitrary universe. The theorems prove the named propositions from the reference material; the account below states the corresponding mathematical content and the proof structure.

## D1. `Formalism.HermitianLattices.GenusMassVolumes.log_moment_convexity` (theorem)

The theorem has no explicit parameters. Its statement is exactly the proposition `Formalism.HermitianLattices.GenusMassVolumes.LogMomentConvexity`. Concretely, for every finite type $\iota$ in `Type`, every $P,y:\iota\to\mathbb R$, if

$$
P_j\ge 0\quad\text{for all }j,\qquad \sum_{j\in\iota}P_j=1,
$$

then:

1. the function

$$
t\mapsto \log\!\left(\sum_{j\in\iota}P_j\exp(t y_j)\right)
$$

is convex on all of $\mathbb R$;

2. for all real $t_0,t$ with $0<t_0\le t$,

$$
\frac{t}{t_0}\log\!\left(\sum_{j\in\iota}P_j\exp(t_0 y_j)\right)
\le
\log\!\left(\sum_{j\in\iota}P_j\exp(t y_j)\right).
$$

The proof first establishes a private positivity lemma: under the same hypotheses on $P$, for every real $t$,

$$
\sum_{j\in\iota}P_j\exp(t y_j)>0.
$$

Indeed, since $\sum_j P_j=1$ and all $P_j\ge0$, some $P_j$ is positive, and the corresponding nonnegative summand is already positive.

Next the proof establishes a private weighted Hölder/Young inequality for exponential moments: for real $s,t,a,b$ with $a>0$, $b>0$, and $a+b=1$,

$$
\sum_{j\in\iota}P_j\exp((as+bt)y_j)
\le
\left(\sum_{j\in\iota}P_j\exp(s y_j)\right)^a
\left(\sum_{j\in\iota}P_j\exp(t y_j)\right)^b.
$$

This is proved by setting

$$
S=\sum_j P_j\exp(s y_j),\qquad T=\sum_j P_j\exp(t y_j),
$$

handling the degenerate cases where one of these sums is zero, and then applying the weighted arithmetic–geometric mean inequality to

$$
\frac{\exp(s y_j)}{S},\qquad \frac{\exp(t y_j)}{T}.
$$

After multiplying by $P_j$ and summing, the right side sums to $a+b=1$.

Using this inequality and the positivity of the moment generating sums, the proof takes logarithms and obtains

$$
F(as+bt)\le aF(s)+bF(t),
$$

where $F(t)=\log(\sum_j P_j\exp(t y_j))$. The cases $a=0$ or $b=0$ are handled separately. Hence $F$ is convex on $\mathbb R$.

For the second assertion, apply convexity to the points $t$ and $0$, with weights $t_0/t$ and $1-t_0/t$. Since $0<t_0\le t$, these weights are nonnegative and sum to $1$. Using

$$
F(0)=\log\!\left(\sum_j P_j\right)=0,
$$

one gets

$$
F(t_0)\le \frac{t_0}{t}F(t).
$$

Multiplying by the positive factor $t/t_0$ gives the claimed inequality.

## D2. `Formalism.HermitianLattices.GenusMassVolumes.tail_negligible` (theorem)

The theorem has no explicit parameters. Its statement is exactly the proposition `Formalism.HermitianLattices.GenusMassVolumes.TailNegligible`. The proof exhibits the explicit constant $C=20$. Thus the theorem asserts that for every natural number $n$ and every real $Q$, if

$$
2\le n
\qquad\text{and}\qquad
20\,n\log n\le Q,
$$

then

$$
\exp(-Q/2)
\le
\exp(-n)\,
\frac{\Gamma(n/2)}{2\,Q^{n/2}},
$$

where $n$ is coerced to a real number, $\Gamma$ is the real gamma function, and $Q^{n/2}$ is the real power.

The proof first establishes a uniform lower bound for the gamma values appearing here. A private auxiliary lemma says that if $x\ge1$ and $\Gamma(x)\ge1/2$, then $\Gamma(x+1)\ge1/2$; this follows from the recurrence $\Gamma(x+1)=x\Gamma(x)$. A second private lemma proves by strong induction on $n$ that for every natural $n\ge2$,

$$
\Gamma(n/2)\ge \frac12.
$$

The base cases are $n=2$, where $\Gamma(1)=1$, and $n=3$, where

$$
\Gamma(3/2)=\frac{\sqrt{\pi}}2\ge\frac12
$$

using $\pi>3$. For $n\ge4$, one writes

$$
\frac n2=\frac{n-2}{2}+1
$$

and applies the recurrence step to the induction hypothesis for $n-2$.

Then fix $n\ge2$ and $Q$ with $20\,n\log n\le Q$. The proof derives $Q>0$. It uses standard estimates for logarithms, including

$$
\log 2\le \log n,
\qquad
0.6931471803\,n\le n\log2,
$$

and the inequality $\log x\le x-1$ applied to $x=Q/(2n)$, to bound

$$
\log Q\le \frac{Q}{2n}-1+\log2+\log n.
$$

Multiplying by $n/2$ and using $Q\ge20\,n\log n$, the proof obtains

$$
3\le -n+\frac Q2-\frac n2\log Q.
$$

From this and the exponential lower bound $\exp y\ge1+y$, it follows that

$$
4\le
\exp\!\left(-n+\frac Q2-\frac n2\log Q\right).
$$

Multiplying by $\exp(-Q/2)Q^{n/2}$ yields

$$
\exp(-Q/2)\,4Q^{n/2}\le \exp(-n).
$$

After dividing by $4Q^{n/2}$, and using $\Gamma(n/2)\ge1/2$, the desired inequality

$$
\exp(-Q/2)
\le
\exp(-n)\frac{\Gamma(n/2)}{2Q^{n/2}}
$$

follows.

## D3. `Formalism.HermitianLattices.GenusMassVolumes.grassmannian_volume` (theorem)

The theorem has no explicit parameters. Its statement is exactly the proposition `Formalism.HermitianLattices.GenusMassVolumes.GrassmannianVolume`. Unfolded, for every pair of natural numbers $p,q$, define

$$
A_n=\prod_{i=0}^{n-1}\frac{2\pi^{i+1}}{i!},
\qquad
F_n=\prod_{i=0}^{n-1} i!.
$$

Then

$$
\frac{A_{p+q}}{A_pA_q}
=
\pi^{pq}\frac{F_pF_q}{F_{p+q}},
$$

and moreover

$$
\pi^{pq}\frac{F_pF_q}{F_{p+q}}
\le
\pi^{pq}.
$$

All products are finite products over natural numbers from $0$ to $n-1$, and factorials are regarded as real numbers.

The proof begins with the private fact that every product $\prod_{i=0}^{n-1}i!$ is positive. It also uses positivity of products of powers of $\pi$.

Let

$$
P_n=\prod_{i=0}^{n-1}\pi^{i+1}.
$$

By distributing products over multiplication and division, the proof shows

$$
A_n=\frac{2^nP_n}{F_n}.
$$

Using the decomposition of `range (p+q)` as `range p` followed by shifted elements from `range q`, it proves

$$
P_{p+q}
=
P_pP_q\pi^{pq}.
$$

Indeed, for $j<q$,

$$
\pi^{p+j+1}=\pi^p\pi^{j+1},
$$

and the product of $\pi^p$ over $q$ terms contributes $(\pi^p)^q=\pi^{pq}$. Substituting these identities into the quotient $A_{p+q}/(A_pA_q)$ and cancelling the nonzero factor $2^{p+q}$ gives the equality

$$
\frac{A_{p+q}}{A_pA_q}
=
\pi^{pq}\frac{F_pF_q}{F_{p+q}}.
$$

For the inequality, the proof uses the factorial comparison

$$
F_pF_q\le F_{p+q}.
$$

This follows by writing

$$
F_{p+q}
=
F_p\prod_{j=0}^{q-1}(p+j)!
$$

and comparing, termwise,

$$
j!\le (p+j)!
$$

for each $j<q$. Since all factorials are positive, dividing by $F_{p+q}$ gives

$$
\frac{F_pF_q}{F_{p+q}}\le1.
$$

Multiplying by the nonnegative number $\pi^{pq}$ yields

$$
\pi^{pq}\frac{F_pF_q}{F_{p+q}}\le\pi^{pq}.
$$

Combined with the equality above, this proves both parts of `GrassmannianVolume`.
