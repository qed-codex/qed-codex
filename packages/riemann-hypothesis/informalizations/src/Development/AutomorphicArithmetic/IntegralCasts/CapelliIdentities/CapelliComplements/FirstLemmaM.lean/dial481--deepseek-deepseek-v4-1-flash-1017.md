---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/CapelliIdentities/CapelliComplements/FirstLemmaM.lean"
declarations: ["Bl.FirstLemmaM.goal1"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9100741045b9cb1ecbf647315fba2b71a5b2b8cf3bd9b984cfcd683efd7720b8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module works in the namespace `Bl.FirstLemmaM`. The only declaration is noncomputable.

The ambient type is an arbitrary universe-polymorphic type $K$ (written `Type*` in the source); it is not restricted to lie in `Type`. The assumptions on $K$ are that it is a normed field, `NormedField K`, and that its distance is ultrametric, `IsUltrametricDist K`. In particular, the norm satisfies the nonarchimedean maximum inequality

$$
\|a+b\|\le \max(\|a\|,\|b\|).
$$

The norm is written $\|\cdot\|$.

## D1. `Bl.FirstLemmaM.goal1`

This is a noncomputable definition. Its explicit parameter is the type $K$, an arbitrary universe-polymorphic type. Its two assumptions are implicit typeclass parameters: `NormedField K` and `IsUltrametricDist K`. It returns an element of `Subring K`, the type of subrings of $K$.

The defined subring is the closed unit ball of $K$:

$$
\{x:K \mid \|x\|\le 1\}.
$$

Its fields, in order, are as follows.

1. `carrier`: the underlying set is $\{x:K\mid \|x\|\le 1\}$.

2. `mul_mem'`: if $a,b\in K$ satisfy $\|a\|\le 1$ and $\|b\|\le 1$, then $a b$ belongs to the set. The proof rewrites $\|a b\|$ as $\|a\|\,\|b\|$ using multiplicativity of the norm, and then applies the fact that a product of two nonnegative real factors bounded above by $1$ is at most $1$, using $\|a\|\le1$, the nonnegativity of $\|b\|$, and $\|b\|\le1$.

3. `one_mem'`: the element $1\in K$ belongs to the set. This follows by simplification from $\|1\|=1$ and $1\le1$.

4. `add_mem'`: if $a,b\in K$ satisfy $\|a\|\le1$ and $\|b\|\le1$, then $a+b$ belongs to the set. The proof uses the ultrametric inequality
   

$$
\|a+b\|\le \max(\|a\|,\|b\|)
$$

   and then the fact that $\max(\|a\|,\|b\|)\le1$ follows from the two assumptions.

5. `zero_mem'`: the element $0\in K$ belongs to the set. This follows by simplification from $\|0\|=0$ and $0\le1$.

6. `neg_mem'`: if $a\in K$ satisfies $\|a\|\le1$, then $-a$ belongs to the set. This follows because $\|-a\|=\|a\|$, so the same bound holds.
