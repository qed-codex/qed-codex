---
module: "src/Formalism/DirichletDensity/DirichletDensityProofs/LogToDir.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $\mathbb P$ denote the set of prime natural numbers. For a set $S\subseteq\mathbb N$ and real $x>1$, put

$$
F_S(x)=\sum_{p\in S\cap\mathbb P}p^{-x},\qquad
G_S(x)=\sum_{p\in S\cap\mathbb P}(\log p)p^{-x},\qquad
L(x)=\log\frac1{x-1}=-\log(x-1).
$$

The series converge for $x>1$, as shown below. The logarithmic density of $S$ at a real number $\delta$ means that
$$(x-1)G_S(x)\longrightarrow\delta\qquad(x\to1^+),$$
while the Dirichlet density of $S$ at $\delta$ means that
$$\frac{F_S(x)}{L(x)}\longrightarrow\delta\qquad(x\to1^+).$$
The main theorem is that logarithmic density implies Dirichlet density. The central idea is the identity $F_S'=-G_S$: logarithmic density controls the derivative of $F_S$, and integrating that control in logarithmic scale gives the asymptotic of $F_S$ divided by $L$.

<!-- lean: Formalism.HF.P.log_div_rpow_nonneg -->
**Lemma 1 (Nonnegativity of logarithmic terms).** For every natural number $n$ and real $x$, one has
$$\frac{\log n}{n^x}\ge0.$$
For $n=0$ the term is interpreted as zero.

Indeed, for $n\ge1$, both $\log n$ and $n^x$ are nonnegative, and $n^x>0$. The case $n=0$ is the zero term.

<!-- lean: Formalism.HF.P.summable_log_div_rpow -->
**Lemma 2 (Summability of logarithmic $p$-series).** If $y>1$, then
$$\sum_{n=0}^{\infty}\frac{\log n}{n^y}$$
converges.

Put $\alpha=(y-1)/2$, so $0<\alpha<y-1$ and $y-\alpha>1$. By the $p$-series test, $\sum_{n\ge1}n^{-(y-\alpha)}$ converges. For $n\ge1$, the elementary inequality $\log n\le n^\alpha/\alpha$ gives
$$0\le \frac{\log n}{n^y}\le \frac1\alpha\,n^{-(y-\alpha)}.$$
The $n=0$ term is zero. Comparison with the convergent $p$-series proves convergence.

<!-- lean: Formalism.HF.P.hasDerivAt_term -->
**Lemma 3 (Termwise derivative).** Let $S\subseteq\mathbb N$, $n\in\mathbb N$, and $x\in\mathbb R$. The function
$$x\longmapsto \mathbf 1_{S\cap\mathbb P}(n)\,n^{-x}$$
is differentiable at $x$, with derivative
$$-\mathbf 1_{S\cap\mathbb P}(n)\,(\log n)\,n^{-x}.$$

If $n\notin S\cap\mathbb P$, the function is identically zero. If $n\in S\cap\mathbb P$, then $n\ge2$, and differentiating $n^{-x}=e^{-x\log n}$ gives $-(\log n)n^{-x}$.

<!-- lean: Formalism.HF.P.summable_F -->
**Lemma 4 (Summability of the prime reciprocal series).** Let $S\subseteq\mathbb N$ and $x>1$. The series
$$\sum_{n=0}^{\infty}\mathbf 1_{S\cap\mathbb P}(n)\,n^{-x}$$
converges.

All terms are nonnegative, and each term is at most $n^{-x}$, with the $n=0$ term being zero. Since $x>1$, the $p$-series $\sum n^{-x}$ converges, so comparison gives convergence.

<!-- lean: Formalism.HF.P.hasDerivAt_F -->
**Lemma 5 (Derivative of the prime reciprocal series).** Let $S\subseteq\mathbb N$ and $x>1$. The function $F_S$ is differentiable at $x$, and
$$F_S'(x)=-G_S(x).$$

Choose $c=(1+x)/2$, so $1<c<x$. For every natural number $n$ and every $z>c$, the absolute value of the derivative of the $n$-th term is
$$\mathbf 1_{S\cap\mathbb P}(n)\,(\log n)\,n^{-z}\le \frac{\log n}{n^c},$$
with the term interpreted as zero when $n\notin S\cap\mathbb P$. Since $c>1$, Lemma 2 shows that the dominating series $\sum_n \log n/n^c$ converges, and Lemma 4 gives convergence of the original series at $x\in(c,\infty)$. Lemma 3 gives the termwise derivatives, so the standard differentiation-under-a-series criterion on the open interval $(c,\infty)$ yields
$$F_S'(x)=-\sum_{n=0}^{\infty}\mathbf 1_{S\cap\mathbb P}(n)\,(\log n)\,n^{-x}=-G_S(x).$$
The hypothesis $x>1$ was used to choose $c>1$.

<!-- lean: Formalism.HF.P.tendsto_log_inv_sub_one -->
**Lemma 6 (Divergence of the logarithmic scale).** As $x\to1^+$,
$$L(x)=\log\frac1{x-1}\longrightarrow+\infty.$$

Indeed, $x-1\to0^+$, so $\log(x-1)\to-\infty$. Since $L(x)=-\log(x-1)$, the conclusion follows.

<!-- lean: Formalism.HF.P.dirichlet_density_of_log_density -->
**Theorem 7 (Logarithmic density implies Dirichlet density).** Let $S\subseteq\mathbb N$ and $\delta\in\mathbb R$. If $S$ has logarithmic density $\delta$, then $S$ has Dirichlet density $\delta$.

Assume that
$$(x-1)G_S(x)\longrightarrow\delta\qquad(x\to1^+).$$
Fix $\varepsilon>0$ and put $\eta=\varepsilon/4$. By the assumed limit, there is $u>1$ such that for every $t\in(1,u)$,
$$\bigl|(t-1)G_S(t)-\delta\bigr|<\eta.$$
Thus, for $1<t<u$,
$$\frac{\delta-\eta}{t-1}\le G_S(t)\le\frac{\delta+\eta}{t-1}.$$
Set $x_0=(1+u)/2$, so $1<x_0<u$. Define

$$
A_+(t)=F_S(t)+(\delta+\eta)\log(t-1),\qquad
A_-(t)=F_S(t)+(\delta-\eta)\log(t-1).
$$

By Lemma 5, $F_S'(t)=-G_S(t)$, and $\frac{d}{dt}\log(t-1)=1/(t-1)$. Hence on $(1,x_0)$,
$$A_+'(t)=-G_S(t)+\frac{\delta+\eta}{t-1}\ge0,$$
while
$$A_-'(t)=-G_S(t)+\frac{\delta-\eta}{t-1}\le0.$$
Therefore $A_+$ is nondecreasing and $A_-$ is nonincreasing on $(1,x_0]$.

Let $C_+=A_+(x_0)$ and $C_-=A_-(x_0)$. For $1<x<x_0$, monotonicity gives $A_+(x)\le C_+$ and $A_-(x)\ge C_-$. Since $L(x)=-\log(x-1)$, this yields

$$
F_S(x)\le C_+ +(\delta+\eta)L(x),\qquad
F_S(x)\ge C_- +(\delta-\eta)L(x).
$$

By Lemma 6, $L(x)\to+\infty$. Hence, for all $x$ sufficiently close to $1$ from above, we have $L(x)>0$, $|C_+|/L(x)<\eta$, $|C_-|/L(x)<\eta$, and $x<x_0$. Dividing the two inequalities by the positive number $L(x)$ gives
$$\delta-2\eta<\frac{F_S(x)}{L(x)}<\delta+2\eta.$$
Thus
$$\left|\frac{F_S(x)}{L(x)}-\delta\right|<2\eta=\frac{\varepsilon}{2}<\varepsilon.$$
Since $\varepsilon>0$ was arbitrary, $F_S(x)/L(x)\to\delta$ as $x\to1^+$. This is precisely the assertion that $S$ has Dirichlet density $\delta$.

<!-- lean: Formalism.HF.logToDir -->
**Theorem 8 (Universal implication).** For every $S\subseteq\mathbb N$ and every $\delta\in\mathbb R$, if $S$ has logarithmic density $\delta$, then $S$ has Dirichlet density $\delta$.

This is exactly Theorem 7 applied to an arbitrary set $S$ and an arbitrary real number $\delta$.
