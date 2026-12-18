---
module: "src/Formalism/SharpRestriction/LevelLetterCocycles/LocsCoverTw.lean"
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
The module isolates the level-covering condition for an ambient arithmetic datum $D$. For each level $j'$ between $1$ and the rank parameter $m$, and each place $w'$ with $\mu_{\mathrm{at}}(w') \ne \mu_0$, the sum of the local module ranks over the indices assigned to $(j',w')$ is required to equal the global rank of the twisted module at level $j'$. The main theorem says that this condition for $D$ follows from the corresponding level-covering condition for the level data $N$ carried by $D$; the two conditions are the same displayed formula, so the implication is immediate.

Fix an ambient arithmetic datum $D$. It carries, among other data, a rank object with a natural-number parameter $m$, a row datum $W$, and level data $N$. The row datum $W$ has a number field $L$, a base tuple $\mu_0$, a set of places, and maps $\mu_{\mathrm{at}}$ and $\mu_{\mathrm{tw}}$ from the places of $W$ to the set of tuples of $W$. For a level $j'$ and a place $w'$, let $I(j',w')$ be the finite set of local indices assigned to $(j',w')$ by the level data $N$. For each local index $i \in I(j',w')$, the level data $N$ specifies a commutative ring $O_i$ and an $O_i$-module $M_i$. For each tuple $\mu$ and level $j'$, the row datum $W$ specifies an $L$-module $T^{\mu}_{j'}$.

<!-- lean: Formalism.MainNotions.N.LocsCoverTw -->
**Definition 1 (Level-covering condition for an ambient arithmetic datum).** The datum $D$ satisfies the level-covering condition if for every natural number $j'$ with $1 \le j' \le m$, and every place $w'$ of $W$ with $\mu_{\mathrm{at}}(w') \ne \mu_0$, one has
\[
\sum_{i \in I(j',w')} \operatorname{rk}_{O_i}(M_i)
=
\operatorname{rk}_{L}\bigl(T^{\mu_{\mathrm{tw}}(w')}_{j'}\bigr).
\]

<!-- lean: Formalism.MainNotions.N.locsCoverTw_of -->
**Theorem 2 (Implication from the level-data covering condition).** Let $D$ be an ambient arithmetic datum with rank parameter $m$, row datum $W$, and level data $N$. If the level data $N$ satisfies the level-covering condition, namely the formula of Definition 1 read with the local data of $N$, then $D$ satisfies the level-covering condition of Definition 1.

**Proof.** The hypothesis for $N$ is exactly the displayed universal formula defining the level-covering condition for $D$, since the local indices and local modules appearing in that formula are those of the level data $N$ carried by $D$. Hence the universal statement for $N$ directly yields the universal statement for $D$. No additional hypotheses are used.
