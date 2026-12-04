---
module: "src/Formalism/LatticeTheta/LatticeThetaProofs/Periodization.lean"
declarations: ["Formalism.H.PoissonPeriodization.exists_global_bound", "Formalism.H.PoissonPeriodization.shift_bound", "Formalism.H.PoissonPeriodization.summable_one_add_norm", "Formalism.H.poisson_periodization"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6ed80babb3f30dd49e7d953cf155e21a4ce9ad27978571954d32e946c5d39f0a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

The module is written in a noncomputable section. It opens `MeasureTheory`, `Filter`, `Asymptotics`, `Complex`, and `Metric`, and opens the scoped notation `RealInnerProductSpace`.

The declarations live in the namespace `Formalism.H`; the first three live in the nested namespace `Formalism.H.PoissonPeriodization`.

For D1–D3, there is an implicit universe-polymorphic type $V$ equipped with the typeclass assumptions, in this order:

1. `NormedAddCommGroup V`
2. `InnerProductSpace ℝ V`
3. `FiniteDimensional ℝ V`

Thus $V$ is a finite-dimensional real inner product space and a normed additive commutative group. The norm is written $\|v\|$, and real powers use real exponentiation. The filter `cocompact V` is the cocompact filter on $V$.

For D4, $V$ is an explicit universe-polymorphic type parameter, with the same three assumptions and, in addition, `MeasurableSpace V` and `BorelSpace V`. The order of assumptions in D4 is:

1. `NormedAddCommGroup V`
2. `InnerProductSpace ℝ V`
3. `FiniteDimensional ℝ V`
4. `MeasurableSpace V`
5. `BorelSpace V`

All type parameters are universe-polymorphic (`Type*`); none is required to lie specifically in `Type`.

## D1. `Formalism.H.PoissonPeriodization.exists_global_bound`

The theorem has the following parameters:

- $V$ is implicit, with the three assumptions above.
- $f : V \to \mathbb{C}$ is implicit.
- `hf` is an explicit assumption that $f$ is continuous.
- $b : \mathbb{R}$ is implicit.
- `hb` is an explicit assumption $0 \le b$.
- `hO` is an explicit assumption that
  

$$
f = O_{\operatorname{cocompact}(V)}\bigl(v \mapsto \|v\|^{-b}\bigr).
$$

The conclusion is: there exists $C : \mathbb{R}$ such that $0 \le C$ and for every $v : V$,

$$
\|f(v)\| \le C (1+\|v\|)^{-b}.
$$

In the proof, one extracts from the big-O hypothesis a real constant $c$ and an eventual bound. Rewriting the cocompact filter via the norm-at-topology description gives a threshold $r$ such that the bound

$$
\|f(v)\| \le c\|v\|^{-b}
$$

holds whenever $r \le \|v\|$. Put $r' = \max(r,1)$. Since $f$ is continuous and the closed ball of radius $r'$ is compact, there is $M$ bounding $\|f(v)\|$ on that ball. The witness is

$$
C = \max\bigl(M(1+r')^b,\ |c|2^b\bigr),
$$

which is nonnegative. For $\|v\| \le r'$, one uses the compact-ball bound and the inequality

$$
1 \le (1+r')^b(1+\|v\|)^{-b}.
$$

For $\|v\| > r'$, one uses the eventual bound, the estimate $\|v\|^{-b} \le 2^b(1+\|v\|)^{-b}$ coming from $\|v\| \ge 1$, and then bounds by the chosen maximum.

## D2. `Formalism.H.PoissonPeriodization.shift_bound`

The theorem has the following parameters:

- $V$ is implicit, with the three assumptions above.
- $b : \mathbb{R}$ is implicit.
- `hb` is an explicit assumption $0 \le b$.
- $R : \mathbb{R}$ is implicit.
- `hR` is an explicit assumption $0 \le R$.
- $y : V$ and $x : V$ are explicit.
- `hx` is an explicit assumption $\|x\| \le R$.

The conclusion is the real inequality

$$
(1+\|y+x\|)^{-b}
\le
(1+R)^b (1+\|y\|)^{-b}.
$$

The proof first notes that $1+\|y+x\|$, $1+\|y\|$, and $1+R$ are positive. By the reverse triangle inequality,

$$
\|y\| = \|(y+x)-x\| \le \|y+x\|+\|x\| \le \|y+x\|+R,
$$

hence

$$
1+\|y\| \le (1+\|y+x\|)(1+R).
$$

Raising both sides to the nonnegative power $b$ and using monotonicity of real powers gives

$$
(1+\|y\|)^b \le (1+\|y+x\|)^b(1+R)^b.
$$

Rewriting negative powers as reciprocals and rearranging yields the stated inequality.

## D3. `Formalism.H.PoissonPeriodization.summable_one_add_norm`

The theorem has the following parameters:

- $V$ is implicit, with the three assumptions above.
- $\Lambda$ is an explicit `Submodule ℤ V`.
- There are implicit instance assumptions `DiscreteTopology Λ` and `IsZLattice ℝ Λ`.
- $b : \mathbb{R}$ is implicit.
- `hb` is an explicit assumption
  

$$
(\operatorname{finrank}_{\mathbb{R}} V : \mathbb{R}) < b.
$$

The conclusion is that the real-valued function

$$
l \mapsto (1+\|(l:V)\|)^{-b}
$$

is summable over $l : \Lambda$, i.e.

$$
\operatorname{Summable}_{l:\Lambda}\ (1+\|(l:V)\|)^{-b}.
$$

The proof first derives $b>0$ from $0 \le \operatorname{finrank}_{\mathbb{R}} V < b$. Using the equality between the $\mathbb{Z}$-rank of $\Lambda$ and the real dimension of $V$, one obtains

$$
-b < -\operatorname{finrank}_{\mathbb{Z}} \Lambda.
$$

Then the lattice summability theorem `ZLattice.summable_norm_rpow` applied to exponent $-b$ gives summability of

$$
l \mapsto \|(l:V)\|^{-b}.
$$

The desired sequence is compared termwise with

$$
\|(l:V)\|^{-b} + \mathbf{1}_{l=0}.
$$

For $l=0$, the left term is $1$, while the right side is $0^{-b}+1$, hence at least $1$. For $l\ne 0$, one has $\|(l:V)\|>0$, and since $b>0$,

$$
(1+\|(l:V)\|)^{-b} \le \|(l:V)\|^{-b}.
$$

Thus the desired series is summable by comparison.

## D4. `Formalism.H.poisson_periodization`

The theorem has one explicit type parameter $V$, with the five typeclass assumptions listed in the Setting for D4. Its conclusion is exactly the proposition

$$
\texttt{Formalism.H.Periodization}(V).
$$

No additional ordinary hypotheses are introduced at the outer level; the content of `Periodization V` quantifies over a lattice, a function, and a decay exponent.

Unfolding the referenced definition, the theorem says the following. For every $\mathbb{Z}$-submodule $\Lambda$ of $V$ with `DiscreteTopology Λ` and `IsZLattice ℝ Λ`, every continuous function $f : V \to \mathbb{C}$, and every real $b$ with

$$
(\operatorname{finrank}_{\mathbb{R}} V : \mathbb{R}) < b
$$

and

$$
f = O_{\operatorname{cocompact}(V)}\bigl(v \mapsto \|v\|^{-b}\bigr),
$$

one has:

1. $f$ is integrable.
2. For every $x : V$, the series
   

$$
\sum_{l:\Lambda} f((l:V)+x)
$$

   is summable.
3. The periodization
   

$$
x \mapsto \sum_{l:\Lambda} f((l:V)+x)
$$

   is continuous.
4. For every $l_0 : \Lambda$ and $x : V$,
   

$$
\sum_{l:\Lambda} f\bigl((l:V)+((l_0:V)+x)\bigr)
   =
   \sum_{l:\Lambda} f((l:V)+x).
$$

The proof proceeds as follows. First one unfolds `Formalism.H.Periodization V` and introduces $\Lambda$, $f$, $b$, the continuity hypothesis, the strict inequality on $b$, and the big-O hypothesis. From the strict inequality one obtains $0 \le b$. Then D1, `Formalism.H.PoissonPeriodization.exists_global_bound`, applied to the continuity and big-O hypotheses, gives a constant $C \ge 0$ such that

$$
\|f(v)\| \le C(1+\|v\|)^{-b}
$$

for all $v : V$. D3, `Formalism.H.PoissonPeriodization.summable_one_add_norm`, applied to $\Lambda$ and the strict inequality on $b$, gives summability of

$$
l \mapsto (1+\|(l:V)\|)^{-b}.
$$

Next, for every $R \ge 0$, every $l : \Lambda$, and every $x : V$ with $\|x\| \le R$, D1 and D2 together give

$$
\|f((l:V)+x)\|
\le
C(1+R)^b (1+\|(l:V)\|)^{-b}.
$$

Indeed, D1 bounds $\|f((l:V)+x)\|$ by $C(1+\|(l:V)+x\|)^{-b}$, and D2, `Formalism.H.PoissonPeriodization.shift_bound`, with $y=(l:V)$, $x=x$, and radius $R$, bounds $(1+\|(l:V)+x\|)^{-b}$ by $(1+R)^b(1+\|(l:V)\|)^{-b}$.

The four conclusions are then established in order.

For integrability, one uses the standard fact that $v \mapsto (1+\|v\|)^{-b}$ is integrable under the hypothesis $(\operatorname{finrank}_{\mathbb{R}} V : \mathbb{R}) < b$, multiplies by the constant $C$, and compares pointwise with the global bound for $\|f(v)\|$. Since $f$ is continuous, it is strongly measurable, so the comparison gives integrability of $f$.

For pointwise summability, fix $x : V$. Taking $R=\|x\|$ in the combined bound above shows that the norms of the summands $f((l:V)+x)$ are dominated by a constant multiple of $(1+\|(l:V)\|)^{-b}$. Since the latter series is summable by D3, the series over $\Lambda$ is summable.

For continuity, fix $x_0 : V$ and work on the ball of radius $\|x_0\|+1$ around $0$. On this ball, taking $R=\|x_0\|+1$ gives a uniform summable domination by a constant multiple of $(1+\|(l:V)\|)^{-b}$. Each summand $x \mapsto f((l:V)+x)$ is continuous because $f$ is continuous and translation is continuous. The uniform domination permits the theorem `continuousOn_tsum`, so the periodization is continuous on that ball. Since the ball is a neighborhood of $x_0$, the periodization is continuous at $x_0$. As $x_0$ was arbitrary, it is continuous on all of $V$.

For the translation identity, fix $l_0 : \Lambda$ and $x : V$. The map $l \mapsto l+l_0$ is a bijection of $\Lambda$. Reindexing the sum over $\Lambda$ by this translation gives

$$
\sum_{l:\Lambda} f\bigl((l:V)+((l_0:V)+x)\bigr)
=
\sum_{l:\Lambda} f((l:V)+x),
$$

using associativity of vector addition. This proves the final conjunct and completes the proof of `Formalism.H.Periodization V`.
