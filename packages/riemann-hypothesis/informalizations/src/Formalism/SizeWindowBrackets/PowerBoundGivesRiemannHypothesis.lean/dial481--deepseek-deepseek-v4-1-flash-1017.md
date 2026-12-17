---
module: "src/Formalism/SizeWindowBrackets/PowerBoundGivesRiemannHypothesis.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module introduces two named conditional statements. Let $G$ be the real-valued function defined by
$$ G(x)=\texttt{Sz}(x)-x\log x+(1+\gamma)x, $$
where $\gamma$ is the Euler–Mascheroni constant and `Sz` is the von Mangoldt sum $\texttt{Sz}(x)=\sum_{1\le n\le \lfloor x\rfloor} \Lambda(n)(x/n-1)$ imported from `Formalism.StatementOC`. Let $\zeta$ denote the Riemann zeta function (the imported `riemannZeta`), and let $\mathrm{RH}$ denote the imported proposition `RiemannHypothesis`. The central idea is to encode two reductions: an eventual one-sided upper power bound on $G$ yields a zero-free half-plane for $\zeta$, and a family of such bounds whose exponents approach $1/2$ along an affine family yields the Riemann hypothesis. The module states these reductions as propositions; it does not prove them.

**Landau zero-free half-plane proposition.** The first proposition asserts:
$$ 
\forall \theta\in\mathbb R,\quad 0<\theta<1 \implies
\forall y_0\in\mathbb R,\quad
\left(\forall y\in\mathbb R,\ y\ge y_0 \implies G(y)\le y^\theta\right)
\implies
\left(\forall s\in\mathbb C,\ \operatorname{Re}(s)>\theta \implies \zeta(s)\ne0\right).
$$
Thus, if for some real exponent $\theta$ with $0<\theta<1$ the one-sided bound $G(y)\le y^\theta$ holds for all sufficiently large real $y$, then $\zeta$ has no zeros in the half-plane $\operatorname{Re}(s)>\theta$. The threshold $y_0$ is part of the antecedent; the proposition does not assert that such a threshold or bound exists.

**Power-bound criterion for the Riemann hypothesis.** The second proposition asserts:
$$ 
\forall C\in\mathbb R,\ \forall \varepsilon_1\in\mathbb R,\quad
0<\varepsilon_1 \implies
\left[
\left(
\forall \varepsilon\in\mathbb R,\ 0<\varepsilon<\varepsilon_1 \implies
\exists x_0\in\mathbb R,\ \forall x\in\mathbb R,\ x\ge x_0 \implies
G(x)\le x^{1/2+C\varepsilon}
\right)
\implies \mathrm{RH}
\right].
$$
In words, fix any real slope $C$ and any positive width $\varepsilon_1$. If for every $\varepsilon$ in the interval $(0,\varepsilon_1)$ the one-sided upper bound $G(x)\le x^{1/2+C\varepsilon}$ holds eventually in $x$, then the Riemann hypothesis follows. The threshold $x_0$ may depend on $\varepsilon$ as well as on the fixed $C$ and $\varepsilon_1$. There is no restriction on the sign or size of $C$; as $\varepsilon$ tends to $0$ from the right, the exponents $1/2+C\varepsilon$ approach $1/2$ along the affine family determined by $C$.
