---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/HNSlopes.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

The module proves the Harder–Narasimhan slope package for admissible submodules in the project’s setting: a ring acting on an additive group, an additive map to a finite-dimensional real inner-product space, and the associated rank, degree, slope, saturation, and Harder–Narasimhan step constructions. The main conditional theorem says that four structural assertions—the existence and universal property of the Harder–Narasimhan step, the slope characterizations of the minimal and maximal slopes, degree supermodularity, and basic saturation properties—imply the full slope list package. The unconditional theorem then discharges those four assertions using the project’s established Harder–Narasimhan step theorem, slope characterization, degree supermodularity, and saturation basic properties.

The central idea is that the Harder–Narasimhan step
\[
H_\theta=\sup\{M\le L:M\ne 0,\ \theta\le \mu^-_\rho(M)\}
\]
is the supremum of the nonzero submodules of \(L\) whose minimal slope is at least \(\theta\). The \(j\)-th slope is the threshold at which the rank of \(H_\theta\) first exceeds \(j\). The proof identifies the slope list as the inverse of the rank function \(\theta\mapsto \operatorname{rk}_\rho(H_\theta)\), uses saturation to make this inverse well behaved, and uses finite indicator-sum comparisons to identify the associated Harder–Narasimhan polygon with degree.

## Ambient setting and notation

Fix a ring \(R\), an additive commutative group \(V\) with an \(R\)-module structure, and a finite-dimensional real inner-product space \(E\). Let
\[
\rho:V\to E
\]
be an additive homomorphism, and let \(L\le V\) be a submodule.

Write \(\rho_*N\) for the image of an \(R\)-submodule \(N\le V\) under \(\rho\), regarded as a \(\mathbb Z\)-submodule of \(E\). We call \(L\) admissible (a \(\rho\)-lattice, written `IsLat ρ L`) if \(\rho\) is injective on \(L\) and \(\rho_*L\) is discrete in \(E\). A submodule \(S\le L\) is saturated in \(L\) (written `IsSat ρ L S` or \(\operatorname{IsSat}_\rho(L,S)\)) if every element of \(\rho_*L\) lying in the real span \(\mathbb R(\rho_*S)\) already belongs to \(\rho_*S\). The rank \(\operatorname{rk}_\rho(N)\) (`rk ρ N`) is the \(\mathbb Z\)-rank of \(\rho_*N\), the degree \(\deg_\rho(N)\) (`deg ρ N`) is \(-\log\operatorname{covol}(\rho_*N)\), where \(\operatorname{covol}(I)=\sqrt{\det G}\) is the square root of the Gram determinant of a \(\mathbb Z\)-basis of a discrete \(\mathbb Z\)-submodule \(I\le E\), and the slope is \(\operatorname{slope}_\rho(N)=\deg_\rho(N)/\operatorname{rk}_\rho(N)\) (`slope ρ N`). The maximal-slope invariant `muMax ρ L` is written \(\mu^+_\rho(L)=\sup\{\operatorname{slope}_\rho(N):N\le L,\ N\ne 0\}\).

The minimal slope is defined by
\[
\mu^-_\rho(L)
=
\inf\left\{
\operatorname{slope}_\rho(L/M)
:
\operatorname{IsSat}_\rho(L,M),\ M\ne L
\right\},
\]
where \(L/M\) is the project’s quotient object. The Harder–Narasimhan step is
\[
H_\theta
=
\sup\{M\le L:M\ne 0,\ \theta\le \mu^-_\rho(M)\}.
\]
For \(j=0,\dots,\operatorname{rk}_\rho(L)-1\), the slope list is
\[
s_j
=
\sup\{\theta\in\mathbb R: j<\operatorname{rk}_\rho(H_\theta)\}.
\]
Equivalently, the slope list is indexed by the finite set of integers \(j\) with \(0\le j<\operatorname{rk}_\rho(L)\). The associated Harder–Narasimhan polygon is
\[
P_L(k)
=
\sum_{j=0}^{\operatorname{rk}_\rho(L)-1}
\mathbf 1_{j<k}\,s_j,
\]
so \(P_L(k)\) is the sum of the first \(k\) slopes, with an empty sum equal to \(0\).

## Structural assertions

The theorem is proved from four global assertions.

**Harder–Narasimhan step.** For every admissible \(L\) and every real \(\theta\), the submodule \(H_\theta\) satisfies:

1. \(\operatorname{IsSat}_\rho(L,H_\theta)\);
2. if \(H_\theta\ne 0\), then \(\theta\le \mu^-_\rho(H_\theta)\);
3. if \(N\le L\), \(N\ne 0\), and \(\theta\le \mu^-_\rho(N)\), then \(N\le H_\theta\);
4. if \(H_\theta<N\le L\), then
\[
\deg_\rho(N)-\deg_\rho(H_\theta)
<
\theta\bigl(\operatorname{rk}_\rho(N)-\operatorname{rk}_\rho(H_\theta)\bigr).
\]

**Slope characterization.** For every admissible nonzero \(L\):

1. for every real \(\theta\),
\[
\mu^+_\rho(L)\le \theta
\iff
\forall N\le L,\quad \deg_\rho(N)\le \theta\,\operatorname{rk}_\rho(N);
\]
2. for every real \(\theta\),
\[
\theta\le \mu^-_\rho(L)
\iff
\forall N\le L,\quad
\theta\bigl(\operatorname{rk}_\rho(L)-\operatorname{rk}_\rho(N)\bigr)
\le
\deg_\rho(L)-\deg_\rho(N);
\]
3. there exists a nonzero saturated \(N\le L\) with
\[
\operatorname{slope}_\rho(N)=\mu^+_\rho(L);
\]
4. \(\mu^-_\rho(L)\le \operatorname{slope}_\rho(L)\le \mu^+_\rho(L)\).

**Degree supermodularity.** For admissible \(L\) and submodules \(A,B\le L\),
\[
\operatorname{rk}_\rho(A\vee B)+\operatorname{rk}_\rho(A\wedge B)
=
\operatorname{rk}_\rho(A)+\operatorname{rk}_\rho(B),
\]
and
\[
\deg_\rho(A)+\deg_\rho(B)
\le
\deg_\rho(A\vee B)+\deg_\rho(A\wedge B).
\]

**Basic saturation properties.** For every admissible \(L\):

1. every \(N\le L\) satisfies `IsLat ρ N`;
2. if \(A\le B\le L\), then \(\operatorname{rk}_\rho(A)\le \operatorname{rk}_\rho(B)\), and if the ranks are equal, then \(\deg_\rho(A)\le \deg_\rho(B)\);
3. if \(S\) is saturated in \(L\), \(S\le N\le L\), and \(\operatorname{rk}_\rho(N)=\operatorname{rk}_\rho(S)\), then \(N=S\);
4. for \(N\le L\), \(\operatorname{rk}_\rho(N)=0\) if and only if \(N=0\);
5. \(\deg_\rho(0)=0\), and both \(0\) and \(L\) are saturated in \(L\);
6. if \(S\) is saturated in \(L\), then the quotient \(L/S\) satisfies
\[
\operatorname{rk}_\rho(L/S)
=
\operatorname{rk}_\rho(L)-\operatorname{rk}_\rho(S),
\qquad
\operatorname{rk}_\rho(S)\le \operatorname{rk}_\rho(L),
\]
and
\[
\deg_\rho(L/S)
=
\deg_\rho(L)-\deg_\rho(S).
\]

The target slope package asserts, for every admissible \(L\), that:

1. the slope list is non-increasing;
2. for every real \(\theta\),
\[
\#\{j:\theta\le s_j\}
=
\operatorname{rk}_\rho(H_\theta);
\]
3. \(\displaystyle \sum_j s_j=\deg_\rho(L)\);
4. for every \(N\le L\),
\[
\deg_\rho(N)\le P_L(\operatorname{rk}_\rho(N));
\]
5. for every real \(\theta\),
\[
\deg_\rho(H_\theta)
=
P_L(\operatorname{rk}_\rho(H_\theta)).
\]

## Finite indicator-sum lemmas

The following elementary lemmas control finite sums of the form
\[
T_m(x)=\sum_{j=0}^{n-1}\mathbf 1_{j<m}\,x_j
\]
for \(0\le m\le n\), where \(x=(x_0,\dots,x_{n-1})\) is a finite real sequence.

**Lemma 1 (counting initial indices).** If \(m\le n\), then
\[
\#\{j\in\{0,\dots,n-1\}:j<m\}=m.
\]
Indeed, \(j\mapsto j\) gives a bijection from the filtered index set to \(\{0,\dots,m-1\}\).

**Lemma 2 (sum of indicators).** If \(m\le n\), then
\[
\sum_{j=0}^{n-1}\mathbf 1_{j<m}\,1=m.
\]
This is the real-valued form of Lemma 1.

**Lemma 3 (subtracting a constant).** If \(m\le n\), \(x\) is a real sequence of length \(n\), and \(a\in\mathbb R\), then
\[
T_m(x)-a\,m
=
\sum_{j=0}^{n-1}\mathbf 1_{j<m}\,(x_j-a).
\]
The proof splits according to whether \(j<m\) and uses Lemma 2.

**Lemma 4 (monotonicity under an upward shift).** Suppose \(m_1\le m_2\le n\), \(x\) is a real sequence of length \(n\), and \(a\le x_j\) for every \(j\) with \(m_1\le j<m_2\). Then
\[
T_{m_1}(x)-a\,m_1
\le
T_{m_2}(x)-a\,m_2.
\]
After applying Lemma 3 to both sides, the only new terms are those with \(m_1\le j<m_2\), and each is nonnegative by the hypothesis \(a\le x_j\).

**Lemma 5 (reverse inequality under an upward shift).** Suppose \(m_1\le m_2\le n\), \(x\) is a real sequence of length \(n\), and \(x_j\le a\) for every \(j\) with \(m_1\le j<m_2\). Then
\[
T_{m_2}(x)-a\,m_2
\le
T_{m_1}(x)-a\,m_1.
\]
This is the same termwise comparison as Lemma 4 with the inequality reversed.

**Lemma 6 (vanishing by arbitrarily small bounds).** If \(\beta\in\mathbb R\), \(n\in\mathbb N\), and
\[
|\beta|\le t\,n
\]
for every real \(t>0\), then \(\beta=0\). If \(\beta\ne0\), choosing \(t=|\beta|/(2(n+1))\) gives a contradiction.

## Compatibility lemmas

The definitions are compatible with equality of their arguments.

1. For fixed \(\rho\) and \(L\), if two indices \(j,j'\in\{0,\dots,\operatorname{rk}_\rho(L)-1\}\) are equal, then \(s_j=s_{j'}\). Thus the slope list is well-defined as a function of the index.
2. If \(\rho=\rho'\), \(L=L'\), and \(\theta=\theta'\), then \(H_\theta=H'_{\theta'}\). Thus the Harder–Narasimhan step is compatible with equality of the additive map, the submodule, and the real parameter.
3. If \(\rho=\rho'\) and \(L=L'\), then \(\mu^-_\rho(L)=\mu^-_{\rho'}(L')\). Thus the minimal slope construction is compatible with equality of its arguments.

These are formal congruence properties and carry no additional analytic content.

## Main conditional theorem

**Theorem (Harder–Narasimhan slopes from the four assertions).** Assume the Harder–Narasimhan step assertion, the slope characterization, degree supermodularity, and the basic saturation properties. Then for every admissible \(L\), the slope list satisfies the full Harder–Narasimhan slope package listed above.

### Proof outline

Let \(r_L=\operatorname{rk}_\rho(L)\), and write \(H_\theta\) for the Harder–Narasimhan step.

First, \(H_\theta\le L\) for every \(\theta\), directly from its definition as a supremum of submodules contained in \(L\). The Harder–Narasimhan step assertion gives that each \(H_\theta\) is saturated in \(L\), that \(\theta\le\mu^-_\rho(H_\theta)\) whenever \(H_\theta\ne0\), and that any nonzero \(N\le L\) with \(\theta\le\mu^-_\rho(N)\) is contained in \(H_\theta\). Equivalently, \(H_\theta\) is the supremum of the nonzero \(N\le L\) with \(\theta\le\mu^-_\rho(N)\).

If \(\theta\le\theta'\), then the defining condition for \(H_{\theta'}\) is stronger than that for \(H_\theta\), so \(H_{\theta'}\le H_\theta\). By rank monotonicity from the basic saturation properties, the rank function \(\theta\mapsto\operatorname{rk}_\rho(H_\theta)\) is non-increasing.

For each \(j<r_L\), the set
\[
S_j=\{\theta\in\mathbb R:j<\operatorname{rk}_\rho(H_\theta)\}
\]
is nonempty and bounded above. Nonemptiness follows by taking \(\theta=\mu^-_\rho(L)\): the Harder–Narasimhan step minimality gives \(L\le H_{\mu^-_\rho(L)}\), hence equality and rank \(r_L>j\). Boundedness follows from the slope characterization and the Harder–Narasimhan step inequalities: if \(j<\operatorname{rk}_\rho(H_\theta)\), then \(H_\theta\ne0\), so
\[
\theta\le \mu^-_\rho(H_\theta)
\le \operatorname{slope}_\rho(H_\theta)
\le \mu^+_\rho(H_\theta)
\le \mu^+_\rho(L),
\]
where the last inequality uses the characterization of \(\mu^+\) and the inclusion \(H_\theta\le L\).

Let \(s_j=\sup S_j\). The key equivalence is
\[
j<\operatorname{rk}_\rho(H_\theta)
\iff
\theta\le s_j.
\]
The forward implication is the definition of supremum. For the reverse implication, one must know that \(j<\operatorname{rk}_\rho(H_{s_j})\). The proof chooses \(\theta_0<s_j\) where the natural number \(\operatorname{rk}_\rho(H_\theta)\) is minimal among values attained on the left of \(s_j\). On the interval \([\theta_0,s_j)\), the submodule \(H_\theta\) is constant: equality of ranks together with saturation forces equality of saturated submodules by the basic saturation properties. If \(s_j>\mu^-_\rho(H_{\theta_0})\), setting \(\theta=\max\bigl(\theta_0,(\mu^-_\rho(H_{\theta_0})+s_j)/2\bigr)\in[\theta_0,s_j)\) gives \(H_\theta=H_{\theta_0}\ne0\), and property 2 of the Harder–Narasimhan step yields \(\theta\le\mu^-_\rho(H_\theta)=\mu^-_\rho(H_{\theta_0})<\theta\), a contradiction. Hence \(s_j\le\mu^-_\rho(H_{\theta_0})\). The Harder–Narasimhan step minimality then gives \(H_{\theta_0}\le H_{s_j}\), so
\[
j<\operatorname{rk}_\rho(H_{\theta_0})
\le
\operatorname{rk}_\rho(H_{s_j}).
\]
Now if \(\theta\le s_j\), then \(H_{s_j}\le H_\theta\), and rank monotonicity gives \(j<\operatorname{rk}_\rho(H_\theta)\). This proves the equivalence.

The equivalence immediately gives that the slope list is non-increasing: if \(i\le j\) and \(\theta\le s_j\), then \(i<\operatorname{rk}_\rho(H_\theta)\), hence \(\theta\le s_i\), so \(s_j\le s_i\).

The equality \(\deg_\rho(H_\theta)=P_L(\operatorname{rk}_\rho(H_\theta))\) is proved by strong induction on \(c=\operatorname{rk}_\rho(H_\theta)\). If \(c=0\), then \(H_\theta=0\) by the rank-zero characterization, and both sides are \(0\). If \(c>0\), put \(t=s_{c-1}\). The key equivalence gives \(H_\theta=H_t\). For every \(\varepsilon>0\), one has \(H_{t+\varepsilon}<H_\theta\). The strict degree inequality in the Harder–Narasimhan step assertion, applied to \(H_{t+\varepsilon}<H_\theta\), together with the minimal-slope inequality from the slope characterization for \(H_\theta\), bounds the difference between \(\deg_\rho(H_\theta)\) and \(P_L(c)\) by \(\varepsilon\, r_L\). The induction hypothesis evaluates the polygon at \(\operatorname{rk}_\rho(H_{t+\varepsilon})\). The finite indicator-sum lemmas (Lemmas 4 and 5) compare the truncated sums at the two ranks. Since the bound holds for every \(\varepsilon>0\), Lemma 6 gives
\[
\deg_\rho(H_\theta)=P_L(c).
\]

Next, the equality \(\sum_j s_j=\deg_\rho(L)\) follows by choosing \(\theta\) with \(H_\theta=L\). If \(L=0\), take \(\theta=0\). If \(L\ne0\), the Harder–Narasimhan step minimality with \(N=L\) gives \(L\le H_{\mu^-_\rho(L)}\), hence \(H_{\mu^-_\rho(L)}=L\). The polygon identity then gives
\[
\deg_\rho(L)
=
P_L(\operatorname{rk}_\rho(L))
=
\sum_{j=0}^{r_L-1}s_j.
\]

For the majorization inequality, fix \(N\le L\). If \(\operatorname{rk}_\rho(N)=0\), then \(N=0\) by the basic saturation properties, and the claim is \(\deg_\rho(0)=0\le P_L(0)=0\). Otherwise, for arbitrary \(\theta\), degree supermodularity applied to \(N\) and \(H_\theta\) gives rank additivity for their supremum and intersection, while the minimal-slope inequality for \(H_\theta\) controls the intersection. If \(N\vee H_\theta=H_\theta\), then \(N\le H_\theta\) and the slope characterization for \(H_\theta\) applies directly. If \(N\vee H_\theta>H_\theta\), the strict degree inequality from the Harder–Narasimhan step assertion applies to \(N\vee H_\theta\). Combining these with degree supermodularity yields
\[
\deg_\rho(N)-\theta\operatorname{rk}_\rho(N)
\le
\deg_\rho(H_\theta)-\theta\operatorname{rk}_\rho(H_\theta).
\]
Now take \(\theta=s_{\operatorname{rk}_\rho(N)-1}\). The key equivalence gives \(\operatorname{rk}_\rho(H_\theta)\ge \operatorname{rk}_\rho(N)\). Lemma 5 compares the polygon sums at \(\operatorname{rk}_\rho(H_\theta)\) and \(\operatorname{rk}_\rho(N)\), and the displayed inequality gives
\[
\deg_\rho(N)\le P_L(\operatorname{rk}_\rho(N)).
\]

Finally, for the threshold count, the key equivalence says that
\[
\{j:\theta\le s_j\}
=
\{j:j<\operatorname{rk}_\rho(H_\theta)\}.
\]
Since \(H_\theta\le L\), the right-hand set is an initial segment of \(\{0,\dots,r_L-1\}\), and Lemma 1 gives its cardinality as \(\operatorname{rk}_\rho(H_\theta)\). This proves
\[
\#\{j:\theta\le s_j\}
=
\operatorname{rk}_\rho(H_\theta).
\]

Thus all five clauses of the Harder–Narasimhan slope package hold.

## Unconditional Harder–Narasimhan slope package

The module also proves the unconditional statement: the full Harder–Narasimhan slope package holds for every admissible submodule in the ambient setting. It is obtained by applying the conditional theorem to the project’s established Harder–Narasimhan step theorem, slope characterization, degree supermodularity, and basic saturation properties. In other words, the conditional implication above, together with those external project inputs, yields the slope list, its antitonicity, the rank-threshold identity, the sum-of-slopes identity, the majorization inequality, and the equality of degree with the Harder–Narasimhan polygon on each step.
