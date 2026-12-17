---
module: "src/Formalism/PeriodIntegrals/OrbitalBoundsConclusion/MirabIndex.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module’s main result is the mirabolic index identity. It states that, for every finite field $\mathbb F$ and every natural number $n$, the number of invertible $(n+1)\times(n+1)$ mirabolic matrices over $\mathbb F$ equals the number of upper unitriangular $(n+1)\times(n+1)$ matrices over $\mathbb F$, multiplied by a product depending only on $|\mathbb F|$ and $n$. The theorem is obtained directly from the previously proved result `PI.MirabolicIndex₂.mirabIndex`.

Let $q=|\mathbb F|$. Indexing rows and columns by $\{0,\dots,n\}$, an $(n+1)\times(n+1)$ matrix $h$ over $\mathbb F$ satisfies the mirabolic condition `IsMirab` (written $M(h)$) if its last row is $(0,\dots,0,1)$, i.e., $h_{n,j}=1$ for $j=n$ and $h_{n,j}=0$ for $j\neq n$. An $(n+1)\times(n+1)$ matrix $u$ satisfies the upper unitriangular condition `IsUniU` (written $U(u)$) if $u_{i,i}=1$ for all $i$ and $u_{i,j}=0$ whenever $j<i$. The theorem asserts
\[
\#\{h\in GL_{n+1}(\mathbb F): M(h)\}
=
\#\{u\in GL_{n+1}(\mathbb F): U(u)\}
\prod_{i=1}^{n}\bigl(q^i-1\bigr).
\]
Here the product is over $i=1,\ldots,n$; for $n=0$ it is the empty product and equals $1$. The proof consists of appealing to the already established version of the same universally quantified identity.
