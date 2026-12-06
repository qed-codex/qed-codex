---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/SumIcoTsubTelescope.lean"
declarations: ["Formalism.GradedWeylDivisibility.extNu", "Formalism.GradedWeylDivisibility.hw_weight_eq", "Formalism.GradedWeylDivisibility.lpMinor_mem", "Formalism.GradedWeylDivisibility.highestWeightVectorMem"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4dc189dfee618ab001ff87fff77a4d89ea2489f87526df4e3b482ee560b4f0bc", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 4, "wrong": 1}
---

# Setting

The module is a noncomputable section inside the namespace `Formalism.GradedWeylDivisibility`. It opens `MvPolynomial`; no additional notation is introduced. All listed declarations have the full names shown below in that namespace. Natural-number subtraction is the usual truncated subtraction.

There are no ambient variables declared once for all declarations. Each declaration introduces its own parameters. The type `R` in D4 is allowed to lie in an arbitrary universe (`Type*`). In D5 the proposition `HWMem` quantifies over `R : Type`, i.e. over types in universe `0`; this is the only place in these declarations where that universe restriction is explicitly present.

## D1. `Formalism.GradedWeylDivisibility.sum_Ico_tsub_telescope`

Let $g:\mathbb N\to\mathbb N$ and $n:\mathbb N$. Assume:

- $g(i+1)\le g(i)$ for every $i:\mathbb N$;
- $g(i)=0$ for every $i\ge n$.

Then for all $d,k:\mathbb N$, if $n-k=d$ (truncated natural subtraction), then

$$
\sum_{i\in \mathrm{Ico}(k,n)} \bigl(g(i)-g(i+1)\bigr)=g(k),
$$

where $\mathrm{Ico}(k,n)=\{i:\mathbb N\mid k\le i<n\}$.

Proof: Induct on $d$. In the base case $d=0$, the assumption $n-k=0$ gives $n\le k$, so the interval is empty and the sum is $0$; the eventual-zero hypothesis gives $g(k)=0$. In the successor case, $n-k=d+1$ gives $k<n$. Split off the $k$-term from the sum over $\mathrm{Ico}(k,n)$:

$$
\sum_{i\in \mathrm{Ico}(k,n)}(g(i)-g(i+1))
=(g(k)-g(k+1))+\sum_{i\in \mathrm{Ico}(k+1,n)}(g(i)-g(i+1)).
$$

The induction hypothesis applied with $k+1$ gives that the remaining sum equals $g(k+1)$. Since $g(k+1)\le g(k)$, truncated subtraction satisfies

$$
(g(k)-g(k+1))+g(k+1)=g(k).
$$

Thus the claimed equality follows.

## D2. `Formalism.GradedWeylDivisibility.extNu`

For $n:\mathbb N$, a function $\nu:\mathrm{Fin}(n)\to\mathbb N$, and a natural number $k$, the definition gives

$$
\operatorname{extNu}(\nu,k)=
\begin{cases}
\nu(\langle k,h\rangle), & \text{if }h:k<n,\\
0, & \text{if }k\ge n.
\end{cases}
$$

Thus it is the extension of $\nu$ by zero to all natural numbers. The parameter $n$ is implicit; $\nu$ and $k$ are explicit.

## D3. `Formalism.GradedWeylDivisibility.hw_weight_eq`

Let $n:\mathbb N$, let $\nu:\mathrm{Fin}(n)\to\mathbb N$, and assume that $\nu$ is antitone: if $i\le j$ in $\mathrm{Fin}(n)$, then $\nu(j)\le\nu(i)$. Then, as an equality of functions $\mathrm{Fin}(n)\to\mathbb N$,

$$
\sum_{s:\mathrm{Fin}(n)}
(\nu(s)-\operatorname{nuNext}(\nu,s))\bullet \operatorname{initW}(n,s.\mathrm{val}+1)
=\nu.
$$

Here the scalar multiplication is pointwise multiplication by a natural number, and the sum is pointwise. The expression $\operatorname{nuNext}(\nu,s)$ is the next-value function from the reference material, and $\operatorname{initW}(n,s.\mathrm{val}+1)$ is the initial weight function from the reference material.

Proof: Introduce the extension $\operatorname{extNu}(\nu)$ from D2. First show that

$$
\operatorname{extNu}(\nu)(i+1)\le \operatorname{extNu}(\nu)(i)
$$

for all $i$. If $i+1<n$, this follows from antitonicity of $\nu$; if not, the left side is $0$. Also show that $\operatorname{extNu}(\nu)(i)=0$ for all $i\ge n$.

Now fix $t:\mathrm{Fin}(n)$ and prove the equality pointwise at $t$. For each $s:\mathrm{Fin}(n)$, one rewrites

$$
(\nu(s)-\operatorname{nuNext}(\nu,s))\cdot \operatorname{initW}(n,s.\mathrm{val}+1)(t)
$$

as

$$
\begin{cases}
\operatorname{extNu}(\nu)(s.\mathrm{val})
-\operatorname{extNu}(\nu)(s.\mathrm{val}+1),
& \text{if }t.\mathrm{val}\le s.\mathrm{val},\\
0, & \text{otherwise}.
\end{cases}
$$

Convert the sum over $\mathrm{Fin}(n)$ into a sum over $i\in\{0,\dots,n-1\}$. Split this range at $t.\mathrm{val}$. The terms below $t.\mathrm{val}$ vanish by the displayed case condition. The remaining terms over $\mathrm{Ico}(t.\mathrm{val},n)$ are

$$
\sum_{i\in\mathrm{Ico}(t.\mathrm{val},n)}
\bigl(\operatorname{extNu}(\nu)(i)-\operatorname{extNu}(\nu)(i+1)\bigr).
$$

Apply D1 to $g=\operatorname{extNu}(\nu)$, with $k=t.\mathrm{val}$ and $d=n-t.\mathrm{val}$. The required monotonicity and eventual-zero hypotheses were established above. This gives the value $\operatorname{extNu}(\nu)(t.\mathrm{val})$, which equals $\nu(t)$ because $t.\mathrm{val}<n$. Hence the two functions are equal.

## D4. `Formalism.GradedWeylDivisibility.lpMinor_mem`

Let $R$ be a commutative ring in an arbitrary universe, let $r,n:\mathbb N$, let $s:\mathbb N$, and assume $s\le r$ and $s\le n$. Then

$$
\operatorname{lpMinor}(R,s,h_r,h_n)
\in
\operatorname{dualWeyl}(R,r,n,\operatorname{initW}(n,s)).
$$

Here $h_r$ is the proof of $s\le r$ and $h_n$ is the proof of $s\le n$. The polynomial $\operatorname{lpMinor}$ and the submodule $\operatorname{dualWeyl}$ are the reference definitions.

Proof: By definition, $\operatorname{lpMinor}(R,s,h_r,h_n)$ is the same determinant as the initial minor obtained from the map

$$
\operatorname{Fin}(s)\to \operatorname{Fin}(r),\qquad p\mapsto \operatorname{castLE}(h_r,p),
$$

with column inclusion $\operatorname{castLE}(h_n)$. Thus it is definitionally equal to

$$
\operatorname{initMinor}(R,\operatorname{castLE}(h_r),h_n).
$$

Applying the reference theorem `initMinor_mem` to this map and the proof $h_n$ gives the desired membership in
$\operatorname{dualWeyl}(R,r,n,\operatorname{initW}(n,s))$.

## D5. `Formalism.GradedWeylDivisibility.highestWeightVectorMem`

This theorem has no explicit parameters; it proves the proposition `HWMem`. Spelling out `HWMem`, the statement is:

For every type $R$ in universe $0$ with a commutative ring structure, for all natural numbers $r,n$ with $n\le r$, for every function $\nu:\mathrm{Fin}(n)\to\mathbb N$, if $\nu$ is antitone, then

$$
\operatorname{hw}(R,h_n,\nu)
\in
\operatorname{dualWeyl}(R,r,n,\nu),
$$

where $h_n$ is the proof of $n\le r$.

Proof: Unfold `HWMem` and introduce the commutative ring $R$, the natural numbers $r,n$, the inequality $n\le r$, the weight $\nu$, and the antitonicity hypothesis. Unfold the definition of $\operatorname{hw}$, so it becomes the product over $s:\mathrm{Fin}(n)$ of

$$
\operatorname{lpMinor}(R,s.\mathrm{val}+1,\dots,\dots)^{\nu(s)-\operatorname{nuNext}(\nu,s)}.
$$

For each $s:\mathrm{Fin}(n)$, the inequality $s.\mathrm{val}+1\le n$ follows from $s.\mathrm{val}<n$, and $n\le r$, so $s.\mathrm{val}+1\le r$. Thus D4 applies to the size $s.\mathrm{val}+1$, giving

$$
\operatorname{lpMinor}(R,s.\mathrm{val}+1,\dots,\dots)
\in
\operatorname{dualWeyl}(R,r,n,\operatorname{initW}(n,s.\mathrm{val}+1)).
$$

The reference theorem `dualWeyl_pow` then shows that the $s$-th factor belongs to

$$
\operatorname{dualWeyl}\bigl(R,r,n,
(\nu(s)-\operatorname{nuNext}(\nu,s))\bullet \operatorname{initW}(n,s.\mathrm{val}+1)\bigr).
$$

Next, the reference theorem `dualWeyl_prod` applied over the finite set of all $s:\mathrm{Fin}(n)$ shows that the whole product belongs to

$$
\operatorname{dualWeyl}\left(
R,r,n,
\sum_{s:\mathrm{Fin}(n)}
(\nu(s)-\operatorname{nuNext}(\nu,s))\bullet \operatorname{initW}(n,s.\mathrm{val}+1)
\right).
$$

By D3, the weight appearing here is exactly $\nu$. Finally, the reference theorem `dualWeyl_of_eq` transports the membership from this equal weight to the weight $\nu$. This proves

$$
\operatorname{hw}(R,h_n,\nu)\in \operatorname{dualWeyl}(R,r,n,\nu),
$$

as required.
