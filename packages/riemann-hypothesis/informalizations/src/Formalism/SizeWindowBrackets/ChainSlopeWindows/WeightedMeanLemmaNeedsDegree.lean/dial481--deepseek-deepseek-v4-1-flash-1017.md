---
module: "src/Formalism/SizeWindowBrackets/ChainSlopeWindows/WeightedMeanLemmaNeedsDegree.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops elementary properties of finite weighted means and applies them to two slope-window inequalities. The main results are that, for positive weights, the weighted mean is additive, subtractive, constant-preserving, and monotone, and that under a lower slope condition or an equality slope condition, a certain expression involving a maximum and weighted means is bounded above by a second such expression. The central idea is to reduce the slope inequalities to pointwise inequalities and then use monotonicity and algebraic identities for weighted means.

Throughout, all real-valued quotients are interpreted with the convention that division by zero is zero. In every result where positivity of weights is assumed, the denominator is in fact positive.

For a finite index set $I$, a weight function $w:I\to\mathbb R$, and a function $f:I\to\mathbb R$, define the weighted mean
$$ \operatorname{wmean}_I(w,f)=\frac{\sum_{u\in I} w(u)f(u)}{\sum_{u\in I} w(u)}. $$

<!-- lean: Formalism.LFunctionChainParameters.WeightedMeanLemmas.wmean_add' -->
**Theorem 1 (Additivity of the weighted mean).** Let $I$ be a finite index set, let $w:I\to\mathbb R$, and let $f,g:I\to\mathbb R$. Then
$$ \operatorname{wmean}_I(w,f+g)=\operatorname{wmean}_I(w,f)+\operatorname{wmean}_I(w,g), $$
where $f+g$ denotes the pointwise sum.

Indeed, the numerator of the left-hand side is $\sum_{u\in I}w(u)(f(u)+g(u))$, which splits as $\sum_{u\in I}w(u)f(u)+\sum_{u\in I}w(u)g(u)$; dividing by the common denominator gives the identity. If the denominator vanishes, both sides are zero by the totalized division convention.

<!-- lean: Formalism.LFunctionChainParameters.WeightedMeanLemmas.wmean_sub -->
**Theorem 2 (Subtractivity of the weighted mean).** Let $I$ be a finite index set, let $w:I\to\mathbb R$, and let $f,g:I\to\mathbb R$. Then
$$ \operatorname{wmean}_I(w,f-g)=\operatorname{wmean}_I(w,f)-\operatorname{wmean}_I(w,g), $$
where $f-g$ denotes the pointwise difference.

The proof is the same as for additivity: the numerator splits as $\sum_{u\in I}w(u)f(u)-\sum_{u\in I}w(u)g(u)$, and the common denominator is unchanged. Again, if the denominator vanishes, both sides are zero.

<!-- lean: Formalism.LFunctionChainParameters.WeightedMeanLemmas.wmean_const' -->
**Theorem 3 (Weighted mean of a constant).** Let $J$ be a finite nonempty index set, let $e:J\to\mathbb R$ satisfy $e(u)>0$ for every $u\in J$, and let $c\in\mathbb R$. Then
$$ \operatorname{wmean}_J(e,u\mapsto c)=c. $$

The denominator $\sum_{u\in J}e(u)$ is positive because $J$ is nonempty and each $e(u)>0$. The numerator is $c\sum_{u\in J}e(u)$, so the quotient is $c$; positivity of the denominator justifies cancellation.

<!-- lean: Formalism.LFunctionChainParameters.WeightedMeanLemmas.wmean_mono' -->
**Theorem 4 (Monotonicity of the weighted mean).** Let $J$ be a finite nonempty index set, let $e:J\to\mathbb R$ satisfy $e(u)>0$ for every $u\in J$, and let $p,q:J\to\mathbb R$ satisfy $p(u)\le q(u)$ for every $u\in J$. Then
$$ \operatorname{wmean}_J(e,p)\le \operatorname{wmean}_J(e,q). $$

The denominator $\sum_{u\in J}e(u)$ is positive by nonemptiness and positivity of the weights. For each $u$, multiplying $p(u)\le q(u)$ by $e(u)>0$ gives $e(u)p(u)\le e(u)q(u)$. Summing over $J$ preserves the inequality, and dividing by the positive denominator preserves it as well.

For the slope-window statements, fix a finite nonempty index set $K$. For a function $\phi:K\to\mathbb R$, write
$$ \operatorname{umax}_K(\phi)=\max_{u\in K}\phi(u). $$
For a weight function $d:K\to\mathbb R$ and functions $\nu,h:K\to\mathbb R$, set
$$ \operatorname{sF}_K(d,\nu,h)=\operatorname{wmean}_K(d,u\mapsto \nu(u)-h(u)). $$
For functions $d,\alpha,\nu,h:K\to\mathbb R$, define
$$ U_K(d,\alpha,\nu,h)=\operatorname{umax}_K(\alpha-h)-\operatorname{sF}_K(d,\nu,h). $$
For functions $d,\beta,\mu,h,\rho,b:K\to\mathbb R$, define
$$ R_K(d,\beta,\mu,h,\rho,b)=\operatorname{umax}_K(\beta-h)-\operatorname{wmean}_K(d,\mu-h)+\operatorname{wmean}_K(d,\rho+b). $$

Let $\alpha,\nu,\beta,\mu,\rho,b:K\to\mathbb R$ and $s\in\mathbb R$. The lower slope condition $\operatorname{Slopes2ge}_K(\alpha,\nu,\beta,\mu,\rho,b,s)$ consists of the inequalities
$$ \alpha(u)\le \beta(u)+s-\rho(u),\qquad \mu(u)+s-\rho(u)-b(u)\le \nu(u) $$
for every $u\in K$. The equality slope condition $\operatorname{Slopes2}_K(\alpha,\nu,\beta,\mu,\rho,b,s)$ consists of the first inequality together with the equality
$$ \nu(u)=\mu(u)+s-\rho(u)-b(u) $$
for every $u\in K$. Thus the equality condition implies the lower slope condition, since equality gives the corresponding inequality.

Let $\operatorname{LemmaUge}(K)$ be the assertion that for all $d,\alpha,\nu,\beta,\mu,h,\rho,b:K\to\mathbb R$ and all $s\in\mathbb R$, if $d(u)>0$ for every $u$, if $\rho(u)\ge0$ for every $u$, and if $\operatorname{Slopes2ge}_K(\alpha,\nu,\beta,\mu,\rho,b,s)$ holds, then
$$ U_K(d,\alpha,\nu,h)\le R_K(d,\beta,\mu,h,\rho,b). $$
Let $\operatorname{LemmaU}(K)$ be the same assertion with $\operatorname{Slopes2}_K$ in place of $\operatorname{Slopes2ge}_K$.

<!-- lean: Formalism.LFunctionChainParameters.WeightedMeanLemmas.weighted_mean_lemma_ge -->
**Theorem 5 (Lower slope-window inequality).** For every finite nonempty index set $K$, the assertion $\operatorname{LemmaUge}(K)$ holds. Equivalently, let $d,\alpha,\nu,\beta,\mu,h,\rho,b:K\to\mathbb R$ and $s\in\mathbb R$. Assume that $d(u)>0$ for every $u\in K$, that $\rho(u)\ge0$ for every $u\in K$, and that $\operatorname{Slopes2ge}_K(\alpha,\nu,\beta,\mu,\rho,b,s)$ holds. Then
$$ U_K(d,\alpha,\nu,h)\le R_K(d,\beta,\mu,h,\rho,b). $$

From the second inequality of $\operatorname{Slopes2ge}_K$, for each $u\in K$,
$$ \mu(u)+s-\rho(u)-b(u)\le \nu(u). $$
Subtracting $h(u)$ gives
$$ (\mu(u)-h(u))+s-(\rho(u)+b(u))\le \nu(u)-h(u). $$
By monotonicity of the weighted mean, using $d(u)>0$ and the nonemptiness of $K$, together with additivity, subtractivity, and the constant-value identity, we obtain
$$ \operatorname{wmean}_K(d,\mu-h)+s-\operatorname{wmean}_K(d,\rho+b)
\le \operatorname{sF}_K(d,\nu,h). \tag{1} $$

From the first inequality of $\operatorname{Slopes2ge}_K$, for each $u\in K$,
$$ \alpha(u)\le \beta(u)+s-\rho(u). $$
Subtracting $h(u)$ gives
$$ \alpha(u)-h(u)\le \beta(u)-h(u)+s-\rho(u)\le \beta(u)-h(u)+s, $$
where the last step uses $\rho(u)\ge0$. Taking the maximum over the finite nonempty set $K$ yields
$$ \operatorname{umax}_K(\alpha-h)\le \operatorname{umax}_K(\beta-h)+s. \tag{2} $$

Combining (2) with the rearrangement of (1),
$$ s-\operatorname{sF}_K(d,\nu,h)
\le -\operatorname{wmean}_K(d,\mu-h)+\operatorname{wmean}_K(d,\rho+b), $$
we obtain
$$ U_K(d,\alpha,\nu,h)
\le \operatorname{umax}_K(\beta-h)-\operatorname{wmean}_K(d,\mu-h)+\operatorname{wmean}_K(d,\rho+b)
= R_K(d,\beta,\mu,h,\rho,b). $$
This proves the assertion. The positivity of $d$ and nonemptiness of $K$ were used to make the weighted-mean denominator positive and to apply monotonicity and the constant-value identity; the nonnegativity of $\rho$ was used in the maximum inequality; and both inequalities of the lower slope condition were used.

<!-- lean: Formalism.LFunctionChainParameters.WeightedMeanLemmas.weighted_mean_claimU -->
**Theorem 6 (Equality slope-window inequality).** For every finite nonempty index set $K$, the assertion $\operatorname{LemmaU}(K)$ holds. Equivalently, let $d,\alpha,\nu,\beta,\mu,h,\rho,b:K\to\mathbb R$ and $s\in\mathbb R$. Assume that $d(u)>0$ for every $u\in K$, that $\rho(u)\ge0$ for every $u\in K$, and that $\operatorname{Slopes2}_K(\alpha,\nu,\beta,\mu,\rho,b,s)$ holds. Then
$$ U_K(d,\alpha,\nu,h)\le R_K(d,\beta,\mu,h,\rho,b). $$

Under $\operatorname{Slopes2}_K$, the second condition is the equality
$$ \nu(u)=\mu(u)+s-\rho(u)-b(u) $$
for every $u\in K$. Hence
$$ \mu(u)+s-\rho(u)-b(u)\le \nu(u) $$
for every $u\in K$, so $\operatorname{Slopes2ge}_K(\alpha,\nu,\beta,\mu,\rho,b,s)$ holds with the same first inequality. All other hypotheses are unchanged, so Theorem 5 applies and gives the desired bound.
