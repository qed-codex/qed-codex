---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/CapelliIdentities/CapelliComplements/FirstLemmaM.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module constructs a canonical subring of a non-Archimedean normed field: the set of elements whose norm is at most $1$. The central idea is that the ultrametric triangle inequality makes the closed unit ball closed under addition, while multiplicativity of the norm makes it closed under multiplication. This unit ball is the basic “ring of integral elements” attached to the normed field.

<!-- lean: Bl.FirstLemmaM.goal1 -->
**Definition 1 (The unit-ball subring).** Let $K$ be a normed field whose norm satisfies the ultrametric inequality

$$
\lVert x+y\rVert \le \max\{\lVert x\rVert,\lVert y\rVert\}
$$

for all $x,y\in K$. Define

$$
B=\{x\in K:\lVert x\rVert\le 1\}.
$$

Then $B$ is a subring of $K$, with the addition and multiplication inherited from $K$.

Indeed, $0\in B$ because $\lVert 0\rVert=0\le 1$, and $1\in B$ because $\lVert 1\rVert=1$. If $x,y\in B$, then multiplicativity of the norm gives

$$
\lVert xy\rVert=\lVert x\rVert\,\lVert y\rVert\le 1,
$$

so $xy\in B$. The ultrametric inequality gives

$$
\lVert x+y\rVert\le \max\{\lVert x\rVert,\lVert y\rVert\}\le 1,
$$

so $x+y\in B$. Finally, $\lVert -x\rVert=\lVert x\rVert\le 1$, so $B$ is closed under negation. Thus $B$ is a subring of $K$.
