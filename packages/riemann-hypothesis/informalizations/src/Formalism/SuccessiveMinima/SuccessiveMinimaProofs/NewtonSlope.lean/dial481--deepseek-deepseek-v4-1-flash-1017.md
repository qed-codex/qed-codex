---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/NewtonSlope.lean"
declarations: ["Formalism.FN.gNorm_bdd_of_conv", "Formalism.FN.wdeg_spec"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "779de0bc718872efcd41c7a176b119d14d8221f2ad544a6f8a4adf585000b633", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.FN` and opens the `Filter` and `Topology` namespaces. Throughout, $K$ is an implicit universe-polymorphic type with a `NormedField` structure. There are no additional ambient hypotheses on $K$. The theorems take a sequence $a:\mathbb N\to K$ and a real number $r$, both explicit.

For a sequence $a:\mathbb N\to K$ and $r:\mathbb R$, write

$$
f_{a,r}(k)=\|a_k\|\,r^k.
$$

The reference definition `Formalism.FN.ConvOn a r` means that $f_{a,r}(k)\to 0$ as $k\to\infty$. The reference definition `Formalism.FN.gNorm a r` is the supremum

$$
\operatorname{gNorm}(a,r)=\sup_{k\in\mathbb N} f_{a,r}(k),
$$

and `Formalism.FN.wdeg a r` is the natural-number supremum of the set of indices at which this supremum is attained:

$$
\operatorname{wdeg}(a,r)=\sup\{k\in\mathbb N: f_{a,r}(k)=\operatorname{gNorm}(a,r)\}.
$$

There are no new definitions, structures, classes, or instances in the module, and no noncomputable declarations. The only declarations are the two theorems below.

## D1. `Formalism.FN.gNorm_bdd_of_conv`

Let $K$ be a type with a `NormedField` structure. For every sequence $a:\mathbb N\to K$, every real number $r$, and every proof $h$ of `ConvOn a r`, the set

$$
\{\|a_k\|\,r^k : k\in\mathbb N\}
$$

is bounded above in $\mathbb R$.

Equivalently, if the real sequence $k\mapsto \|a_k\|\,r^k$ tends to $0$, then there exists a real number $B$ such that

$$
\|a_k\|\,r^k\le B
$$

for all $k\in\mathbb N$. There is no hypothesis that $r>0$, and no hypothesis that $a\neq 0$.

Proof: By definition, `ConvOn a r` is exactly the statement that the real sequence $k\mapsto \|a_k\|\,r^k$ tends to $0$. A real sequence that converges has bounded range; the theorem applies the general boundedness property of the range of a convergent sequence directly to this sequence. Thus the conclusion is immediate from the definition of `ConvOn`.

## D2. `Formalism.FN.wdeg_spec`

Let $K$ be a type with a `NormedField` structure. Let $a:\mathbb N\to K$ and $r:\mathbb R$. Suppose

$$
0<r,
$$

suppose `ConvOn a r` holds, and suppose $a\neq 0$ as a function $\mathbb N\to K$. Then

$$
\|a_{\operatorname{wdeg}(a,r)}\|\,r^{\operatorname{wdeg}(a,r)}
=
\operatorname{gNorm}(a,r),
$$

and

$$
0<\operatorname{gNorm}(a,r).
$$

Thus the first conclusion says that the index $\operatorname{wdeg}(a,r)$ really is one of the indices at which the supremum defining `gNorm` is attained, and the second says that this supremum is strictly positive.

Proof: Put $f(k)=\|a_k\|\,r^k$. Since $a\neq 0$, there is some $k_0$ with $a_{k_0}\neq 0$. Because $r>0$, this gives $f(k_0)>0$.

By `ConvOn a r`, the sequence $f(k)$ tends to $0$. Since $f(k_0)>0$, eventually $f(k)<f(k_0)$. More precisely, choose $M_0$ such that $f(k)<f(k_0)$ for all $k\ge M_0$, and set

$$
M=\max(M_0,k_0+1).
$$

Then $k_0<M$, and for every $k\ge M$, one has $f(k)<f(k_0)$.

The finite set $\{0,1,\dots,M-1\}$ is nonempty, because it contains $k_0$. Since $f$ is real-valued, it attains a maximum on this finite set at some index $k_1<M$. We claim that $f(k)\le f(k_1)$ for every natural number $k$. If $k<M$, this follows from maximality of $k_1$ on the finite set. If $k\ge M$, then $f(k)<f(k_0)$, while $k_0<M$ and maximality of $k_1$ give $f(k_0)\le f(k_1)$; hence $f(k)<f(k_1)$. Therefore $f(k)\le f(k_1)$ for all $k$.

It follows that

$$
\operatorname{gNorm}(a,r)=f(k_1).
$$

Indeed, the supremum is at most $f(k_1)$ because every $f(k)\le f(k_1)$, and it is at least $f(k_1)$ by definition of the supremum. This step uses D1, `Formalism.FN.gNorm_bdd_of_conv`, to know that the range of $f$ is bounded above, so that the supremum argument is valid.

Now consider the set

$$
S=\{k\in\mathbb N: f(k)=\operatorname{gNorm}(a,r)\}.
$$

This set is nonempty because $k_1\in S$. It is bounded above by $M$: if $k\in S$ and $k\ge M$, then $f(k)<f(k_0)\le f(k_1)=\operatorname{gNorm}(a,r)$, contradicting $f(k)=\operatorname{gNorm}(a,r)$. Hence $S$ is a nonempty bounded-above subset of $\mathbb N$. Therefore its natural-number supremum belongs to $S$. Since `wdeg a r` is exactly this supremum, we obtain

$$
\|a_{\operatorname{wdeg}(a,r)}\|\,r^{\operatorname{wdeg}(a,r)}
=
f(\operatorname{wdeg}(a,r))
=
\operatorname{gNorm}(a,r),
$$

which is the first conjunct.

For positivity, $f(k_0)>0$ and $f(k_0)\le f(k_1)=\operatorname{gNorm}(a,r)$. Hence

$$
0<\operatorname{gNorm}(a,r),
$$

which is the second conjunct.
