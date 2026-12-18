---
module: "src/Formalism/SharpRestriction/DFam.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module defines the type of admissible $\varepsilon$-parametrized families: for every real $\varepsilon$ with $0<\varepsilon<1/52$, one chooses a family of type $\mathrm{Fam}\,\varepsilon$. There are no theorems or proofs; the mathematical content is this dependent function type together with the imported structure $\mathrm{Fam}$ that it uses.

For a real number $\varepsilon$, an admissible $\varepsilon$-parametrized family of type $\mathrm{Fam}(\varepsilon)$ consists of the following data:
- for each real number $x$, an arithmetic--analytic global context $D(x)$;
- for each real number $x$, a size datum $L(x)$ attached to $D(x)$, which in particular carries a scale triple $(x_{L(x)}, \varepsilon_{L(x)}, J_{L(x)}) \in \mathbb{R}^3$ satisfying $x_{L(x)} > 1$, $0 < \varepsilon_{L(x)} < 1/52$, and $J_{L(x)} \ge 1$;
- a real threshold $x_1 > 1$;
- the condition that for every real $x > x_1$, the scale coordinate $x_{L(x)}$ of $L(x)$ equals $x$;
- the condition that for every real $x$, the scale coordinate $\varepsilon_{L(x)}$ of $L(x)$ equals $\varepsilon$.

<!-- lean: Formalism.MainNotions.DFam -->
**Definition 1 (Epsilon-parametrized family type).** The type $\mathrm{DFam}$ consists of all dependent functions assigning to each real number $\varepsilon$ satisfying $0<\varepsilon<1/52$ an admissible family of type $\mathrm{Fam}(\varepsilon)$. Equivalently, an element of $\mathrm{DFam}$ is a choice of a family in $\mathrm{Fam}(\varepsilon)$ for every admissible parameter $\varepsilon \in (0,1/52)$.
