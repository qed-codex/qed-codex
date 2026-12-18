---
module: "src/Lemmata/NearbyExistence/ExistsNear.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The module proves an approximation theorem for the ring of integers inside the completed ring of integers at a height-one prime of a number field. It shows that if $F$ is a number field, $O_F$ its ring of integers, $v$ a height-one prime of $O_F$, and $x$ an element of the $v$-adic completion of $F$ satisfying $|x|_v\le1$, then some algebraic integer $r\in O_F$ satisfies $|x-r|_v<1$. The central idea is to approximate $x$ first by an element $y\in F$ within the open unit ball using density of $F$ in its completion, then observe that the integrality condition $|x|_v\le1$ forces $y$ to be integral at $v$, and finally replace $y$ by an element of $O_F$ within the open unit ball; the two approximations are combined by the ultrametric inequality.

Let $F$ be a number field with ring of integers $O_F$. Let $v$ be a height-one prime of $O_F$ (equivalently, a nonzero prime ideal, since $O_F$ is Dedekind). Write $\widehat F_v$ for the $v$-adic completion of $F$, and write $|\cdot|_v$ for the associated nonarchimedean absolute value on $\widehat F_v$. When $y\in F$, we also write $y$ for its image in $\widehat F_v$ under the canonical embedding. Let
$$ \widehat O_v = \{z\in\widehat F_v : |z|_v\le1\} $$
be the completed ring of integers; for $x\in\widehat O_v$ we write $x$ also for its underlying element of $\widehat F_v$. For $r\in O_F$, we write $r$ also for its image in $\widehat F_v$, obtained by composing the inclusion $O_F\subset F$ with the canonical embedding $F\to\widehat F_v$.

<!-- lean: Bl.NearbyExistence.goal1 -->
**Theorem 1 (Approximation of completed integers by algebraic integers).** Let $F$ be a number field, let $O_F$ be its ring of integers, let $v$ be a height-one prime of $O_F$, and let $x\in\widehat O_v$. Then there exists $r\in O_F$ such that
$$ |x-r|_v < 1. $$

**Proof.** Since $F$ is dense in its $v$-adic completion $\widehat F_v$, the open unit ball centered at $x$ contains a point of the image of $F$. Hence there exists $y\in F$ such that
$$ |x-y|_v<1. $$
Here we use the density of the canonical embedding $F\to\widehat F_v$.

Because $x\in\widehat O_v$, we have $|x|_v\le1$. The nonarchimedean ultrametric inequality gives
$$ |y|_v = |x-(x-y)|_v \le \max(|x|_v, |x-y|_v) \le 1. $$
Thus $y$ is integral at $v$. Since $F$ is a number field, $O_F$ is a Dedekind domain, and we may apply the integral approximation property at the height-one prime $v$: every element of $F$ with $v$-adic absolute value at most $1$ admits an element of $O_F$ whose $v$-adic distance from it is less than $1$. Applying this to $y$, we obtain $r\in O_F$ with
$$ |y-r|_v<1. $$

In $\widehat F_v$ we have the identity
$$ x-r = (x-y)+(y-r). $$
Both summands on the right have $v$-adic absolute value strictly less than $1$. By the nonarchimedean ultrametric inequality, the sum also has $v$-adic absolute value strictly less than $1$. Therefore
$$ |x-r|_v<1, $$
as required.
