---
module: "Mathlib/Analysis/Normed/Module/RieszLemma.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "0df444a360eaa60ab8c11dca51a86af692955474"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves Riesz’s lemma in real or complex normed spaces, together with two variants that control the norm of the separating vector, and a metric lemma in real seminormed spaces showing that the closed ball whose radius is the distance to the complement of a set lies in the closure of that set. The central idea of Riesz’s lemma is to take a point outside a closed proper subspace, subtract a nearly closest point of the subspace, and then rescale the resulting vector when a prescribed norm bound or exact unit norm is desired. The source is credited to Jean Lo and Yury Kudryashov.

In any seminormed vector space $V$ with seminorm $\lVert\cdot\rVert$, we write $B(p,\eta)=\{q\in V:\lVert q-p\rVert<\eta\}$ for the open ball and $B[p,\eta]=\{q\in V:\lVert q-p\rVert\le\eta\}$ for the closed ball of radius $\eta\ge0$ about $p\in V$. For a point $p\in V$ and a subset $A\subseteq V$, we define the distance from $p$ to $A$ by
$$ \operatorname{dist}(p,A)=\inf_{a\in A}\lVert p-a\rVert, $$
with the explicit convention that $\operatorname{dist}(p,\varnothing)=0$, matching Lean’s `Metric.infDist` (which is used in Lemma 4 when the complement of a set is empty).

Throughout Theorems 1–3, $\mathbb{K}$ is either $\mathbb{R}$ or $\mathbb{C}$, and $X$ is a normed vector space over $\mathbb{K}$ with norm $\lVert\cdot\rVert$. A linear subspace $M\subseteq X$ is *proper* if $M\neq X$.

<!-- lean: riesz_lemma -->
**Theorem 1 (Riesz’s lemma).** Let $M$ be a closed proper linear subspace of $X$, and let $r<1$ be a real number. Then there exists $w\in X\setminus M$ such that
$$ r\lVert w\rVert \le \lVert w-m\rVert \qquad\text{for all }m\in M. $$

*Proof.* Since $M$ is proper, choose $x\in X\setminus M$, and put $\delta=\operatorname{dist}(x,M)$. Because $0\in M$, the subspace $M$ is nonempty and $\delta\ge0$. If $\delta=0$, then for every $\varepsilon>0$ there would exist $m\in M$ with $\lVert x-m\rVert<\varepsilon$, putting $x$ in the closure of $M$; since $M$ is closed, this would give $x\in M$, contradicting $x\notin M$. Hence $\delta>0$.

Set $r'=\max\{r,1/2\}$. Then $0<r'<1$, so $\delta<\delta/r'$. By the definition of the infimum (and nonemptiness of $M$), choose $m_0\in M$ such that $\lVert x-m_0\rVert<\delta/r'$. Set $w=x-m_0$. If $w\in M$, then $x=w+m_0\in M$, which is impossible; hence $w\notin M$. For any $m\in M$, the sum $m_0+m$ belongs to $M$, so
$$ \delta \le \lVert x-(m_0+m)\rVert = \lVert w-m\rVert. $$
Therefore
$$ r\lVert w\rVert \le r'\lVert w\rVert = r'\lVert x-m_0\rVert < \delta \le \lVert w-m\rVert. \qquad \square $$

**Remark (Generality in Lean).** In Lean, `riesz_lemma` assumes `[NormedField 𝕜]` (an arbitrary normed field, not even nontrivially normed), `[NormedAddCommGroup E]`, `[NormedSpace 𝕜 E]`, a closed proper subspace `F : Subspace 𝕜 E`, and `r : ℝ` with `r < 1`. No completeness of `E` is assumed. The proof is completely unchanged, because it uses only addition and subtraction in `F` and real arithmetic on norms, with no scalar rescaling.

<!-- lean: riesz_lemma_of_norm_lt -->
**Theorem 2 (Riesz’s lemma with a prescribed norm bound).** Let $M$ be a closed proper linear subspace of $X$, and let $R>1$ be a real number. Then there exists $w\in X$ such that $\lVert w\rVert\le R$ and
$$ 1 \le \lVert w-m\rVert \qquad\text{for all }m\in M. $$

*Proof.* Since $R>1$, we have $1/R<1$. Apply Theorem 1 with $r=1/R$ to obtain $v\in X\setminus M$ such that $(1/R)\lVert v\rVert\le\lVert v-m\rVert$ for all $m\in M$. Because $0\in M$ and $v\notin M$, we have $v\neq0$, so $\lVert v\rVert>0$. Define
$$ w = \frac{R}{\lVert v\rVert}v, $$
using the positive real scalar $R/\lVert v\rVert\in\mathbb{K}$. Then $\lVert w\rVert=R\le R$. For any $m\in M$, the vector $(\lVert v\rVert/R)m$ belongs to $M$, so
$$ \lVert w-m\rVert = \frac{R}{\lVert v\rVert}\left\lVert v-\frac{\lVert v\rVert}{R}m\right\rVert \ge \frac{R}{\lVert v\rVert}\cdot\frac{1}{R}\lVert v\rVert = 1. \qquad \square $$

**Remark (Generality in Lean).** In Lean, `riesz_lemma_of_norm_lt` assumes `[NormedField 𝕜]`, `[NormedAddCommGroup E]`, `[NormedSpace 𝕜 E]` (with no completeness assumption), a closed proper subspace `F : Subspace 𝕜 E`, a scalar `c : 𝕜` satisfying `1 < ‖c‖`, and a real number `R` satisfying `‖c‖ < R`. Over a general normed field, the norms of scalars can have gaps, so one cannot rescale `v` to have norm exactly `R` or allow `R` arbitrarily close to `1`. Instead, Lean applies Theorem 1 with `r = ‖c‖ / R < 1` and uses shell rescaling (`rescale_to_shell`) to find a nonzero scalar `d : 𝕜` with `R / ‖c‖ ≤ ‖d • v‖ < R`, yielding `‖d • v‖ ≤ R` and `‖d • v - m‖ ≥ (‖c‖ / R)‖d • v‖ ≥ 1` for all `m ∈ F`.

<!-- lean: riesz_lemma_of_lt_one -->
**Theorem 3 (Riesz’s lemma with unit norm).** Let $M$ be a closed proper linear subspace of $X$, and let $r<1$ be a real number. Then there exists $w\in X\setminus M$ with $\lVert w\rVert=1$ and
$$ r \le \lVert w-m\rVert \qquad\text{for all }m\in M. $$

*Proof.* Apply Theorem 1 with parameter $r$ to obtain $v\in X\setminus M$ such that $r\lVert v\rVert\le\lVert v-m\rVert$ for all $m\in M$. Since $0\in M$ and $v\notin M$, we have $v\neq0$, so $\lVert v\rVert>0$. Set $w=\lVert v\rVert^{-1}v$, using the positive real scalar $\lVert v\rVert^{-1}\in\mathbb{K}$. Then $\lVert w\rVert=1$. Moreover, $w\notin M$, since otherwise $v=\lVert v\rVert w\in M$. For any $m\in M$, the vector $\lVert v\rVert m$ lies in $M$, so
$$ r\lVert v\rVert \le \lVert v-\lVert v\rVert m\rVert = \lVert v\rVert\,\lVert w-m\rVert. $$
Dividing both sides by $\lVert v\rVert>0$ yields $r\le\lVert w-m\rVert$. $\square$

**Remark (Generality in Lean).** In Lean, `riesz_lemma_of_lt_one` assumes `[RCLike 𝕜]` (covering $\mathbb{R}$ and $\mathbb{C}$), `[NormedAddCommGroup E]`, `[NormedSpace 𝕜 E]` (with no completeness assumption), a closed proper subspace `F : Subspace 𝕜 E`, and `r : ℝ` with `r < 1`. The proof is unchanged: the `RCLike` structure provides the isometric embedding $\mathbb{R}\hookrightarrow\mathbb{K}$ needed to form the scalar $\lVert v\rVert^{-1}$.

<!-- lean: Metric.closedBall_infDist_compl_subset_closure -->
**Lemma 4 (Closed ball of distance to the complement lies in the closure).** Let $V$ be a real seminormed vector space, let $S\subseteq V$, and let $p\in S$. Put $\eta=\operatorname{dist}(p,V\setminus S)$. Then $B[p,\eta]\subseteq\overline{S}$.

*Proof.* First suppose $\eta=0$ (which in particular occurs when $S=V$, so $V\setminus S=\varnothing$ and $\operatorname{dist}(p,\varnothing)=0$ by convention). In a seminormed space, $B[p,0]=\{q\in V:\lVert q-p\rVert=0\}$ is the closure of $\{p\}$. Since $p\in S$, monotonicity of closure gives $B[p,0]=\overline{\{p\}}\subseteq\overline{S}$.

Now suppose $\eta\neq0$. Since $\operatorname{dist}(p,V\setminus S)\ge0$, we have $\eta>0$, and in particular $V\setminus S\neq\varnothing$. If $q\in B(p,\eta)$, then $\lVert q-p\rVert<\eta$; if $q$ lay in $V\setminus S$, the definition of the infimum would give $\eta\le\lVert p-q\rVert=\lVert q-p\rVert<\eta$, a contradiction. Hence $B(p,\eta)\subseteq S$, and therefore $\overline{B(p,\eta)}\subseteq\overline{S}$. Finally, because $V$ is a real seminormed vector space and $\eta>0$, we have $B[p,\eta]\subseteq\overline{B(p,\eta)}$: for any $q\in B[p,\eta]$ and $t\in(0,1)$, the point $q_t=p+t(q-p)$ satisfies
$$ \lVert q_t-p\rVert = t\lVert q-p\rVert \le t\eta < \eta $$
(so $q_t\in B(p,\eta)$) and $\lVert q-q_t\rVert=(1-t)\lVert q-p\rVert\to0$ as $t\to1^-$. Thus $B[p,\eta]\subseteq\overline{B(p,\eta)}\subseteq\overline{S}$. $\square$

**Remark (Generality in Lean).** In Lean, `Metric.closedBall_infDist_compl_subset_closure` assumes `[SeminormedAddCommGroup F]`, `[NormedSpace ℝ F]`, `x : F`, `s : Set F`, and `hx : x ∈ s`, with no completeness or separation (normed) assumption. This is already the exact setting of the statement and proof above.
