---
module: "src/Formalism/DirichletDensity/DirichletDensityProofs/LogToDir.lean"
declarations: ["Formalism.HF.P.log_div_rpow_nonneg", "Formalism.HF.P.summable_log_div_rpow", "Formalism.HF.P.hasDerivAt_term", "Formalism.HF.P.summable_F", "Formalism.HF.P.hasDerivAt_F", "Formalism.HF.P.tendsto_log_inv_sub_one", "Formalism.HF.P.dirichlet_density_of_log_density", "Formalism.HF.logToDir"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "176392ec10abcfbc96a708bf88289200729fca2705a6a828985dd31b70ff015c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 0, "verified": 8, "wrong": 0}
---

# Setting

The module is a noncomputable section. It opens the namespaces `Filter`, `Topology`, and `Set`. Declarations D1–D7 are in the namespace `Formalism.HF.P`; D8 is in the namespace `Formalism.HF`. There are no ambient variables or assumptions: every declaration lists its own parameters. All types involved are concrete—natural numbers $\mathbb N$, real numbers $\mathbb R$, and sets of natural numbers—so there is no universe polymorphism.

Throughout, sums are over $n\in\mathbb N$ and have real values. The notation $1_A$ denotes the indicator function of a set $A\subseteq\mathbb N$. The expression $n^x$ means real exponentiation after coercing $n$ to $\mathbb R$, and $\log$ is the real logarithm. The filter $\mathcal N_{>}(1)$ is the right-neighborhood filter at $1$, and $\mathrm{atTop}$ is the filter at $+\infty$.

## D1. `Formalism.HF.P.log_div_rpow_nonneg`

For every $n:\mathbb N$ and $x:\mathbb R$,

$$
0\le \frac{\log n}{n^x}.
$$

All arguments are explicit.

Proof: `Real.log_natCast_nonneg` gives $\log n\ge 0$, and `Real.rpow_nonneg` gives $n^x\ge 0$ because the coercion of $n$ to $\mathbb R$ is nonnegative. The quotient of two nonnegative reals is nonnegative by `div_nonneg`.

## D2. `Formalism.HF.P.summable_log_div_rpow`

For every real $y$ with $1<y$, the series

$$
\sum_{n\in\mathbb N}\frac{\log n}{n^y}
$$

is summable. Here $y$ is implicit and the hypothesis $1<y$ is explicit.

Proof: Put $\varepsilon=(y-1)/2$, so $\varepsilon>0$ and $1<y-\varepsilon$. The theorem `Real.summable_nat_rpow_inv` implies that

$$
\sum_{n\in\mathbb N}\frac1\varepsilon\,(n^{y-\varepsilon})^{-1}
$$

is summable. For $n>0$, `Real.log_le_rpow_div` gives $\log n\le n^\varepsilon/\varepsilon$, hence

$$
\frac{\log n}{n^y}
\le \frac{n^\varepsilon/\varepsilon}{n^y}
= \frac1\varepsilon (n^{y-\varepsilon})^{-1}.
$$

For $n=0$ the term is $0$. Nonnegativity of each term follows from D1. Therefore the series is summable by the nonnegative comparison test `Summable.of_nonneg_of_le`.

## D3. `Formalism.HF.P.hasDerivAt_term`

Let

$$
A(S)=\{p\in\mathbb N \mid p\text{ is prime and }p\in S\}.
$$

For every set $S\subseteq\mathbb N$, every $n:\mathbb N$, and every $x:\mathbb R$, the function

$$
t\mapsto 1_{A(S)}(n)\frac1{n^t}
$$

has derivative at $x$ equal to

$$
-\,1_{A(S)}(n)\frac{\log n}{n^x}.
$$

All arguments $S,n,x$ are explicit.

Proof: Split on whether $n\in A(S)$. If $n\notin A(S)$, the function is constant $0$, so its derivative is $0$, which equals the negative indicator expression.

If $n\in A(S)$, then $n$ is prime, hence $n>0$. The derivative of $t\mapsto n^t$ is $n^t\log n$ by `Real.hasStrictDerivAt_const_rpow`. Inverting this positive function gives derivative

$$
-\frac{n^t\log n}{(n^t)^2}.
$$

Since $n^t>0$, this simplifies to $-\log n/n^t$. The function $1/n^t$ is rewritten as $(n^t)^{-1}$ before applying the inverse derivative rule.

## D4. `Formalism.HF.P.summable_F`

For every set $S\subseteq\mathbb N$ and every real $x$ with $1<x$, the series

$$
\sum_{n\in\mathbb N}1_{A(S)}(n)\frac1{n^x}
$$

is summable, where $A(S)=\{p\in\mathbb N\mid p\text{ is prime and }p\in S\}$. Here $S$ is explicit, $x$ is implicit, and the hypothesis $1<x$ is explicit.

Proof: Each summand is nonnegative. The indicator is at most the full function, so

$$
1_{A(S)}(n)\frac1{n^x}\le \frac1{n^x}=(n^x)^{-1}.
$$

The theorem `Real.summable_nat_rpow_inv` gives summability of $n\mapsto (n^x)^{-1}$ because $1<x$. The nonnegative comparison test `Summable.of_nonneg_of_le` then gives summability of the indicator series.

## D5. `Formalism.HF.P.hasDerivAt_F`

For every set $S\subseteq\mathbb N$ and every real $x$ with $1<x$, define

$$
F_S(t)=\sum_{n\in\mathbb N}1_{A(S)}(n)\frac1{n^t}.
$$

Then $F_S$ has derivative at $x$ equal to

$$
-\sum_{n\in\mathbb N}1_{A(S)}(n)\frac{\log n}{n^x}.
$$

Here $S$ is explicit, $x$ is implicit, and the hypothesis $1<x$ is explicit.

Proof: Choose $y=(1+x)/2$, so $1<y<x$. The proof applies differentiation under an infinite sum, using `hasDerivAt_tsum_of_isPreconnected` on the interval $(1,\infty)$. For each $n$, the term derivative is given by D3. The required majorant is

$$
u_n=\frac{\log n}{n^y},
$$

which is summable by D2. For $z>y$, the norm of the $n$-th derivative term is

$$
\left|-\,1_{A(S)}(n)\frac{\log n}{n^z}\right|
=1_{A(S)}(n)\frac{\log n}{n^z}
\le \frac{\log n}{n^y}=u_n,
$$

using nonnegativity and $n^y\le n^z$ for $n\ge1$. Summability of the original series at a suitable point is supplied by D4. After applying the differentiation-under-the-sum theorem, the negative sign is moved inside the sum using `tsum_neg`.

## D6. `Formalism.HF.P.tendsto_log_inv_sub_one`

The function

$$
x\mapsto \log\!\left(\frac1{x-1}\right)
$$

tends to $+\infty$ as $x\to1^+$, i.e.

$$
\lim_{x\to1^+}\log\!\left(\frac1{x-1}\right)=+\infty.
$$

There are no explicit arguments.

Proof: First, $x-1\to0^+$ as $x\to1^+$. The real logarithm tends to $-\infty$ at $0^+$, so $\log(x-1)\to-\infty$. Negating gives $-\log(x-1)\to+\infty$. Finally $\log(1/(x-1))=-\log(x-1)$ by `Real.log_inv`, giving the stated limit.

## D7. `Formalism.HF.P.dirichlet_density_of_log_density`

For every set $S\subseteq\mathbb N$ and every real $\delta$, if $S$ has logarithmic density $\delta$, in the sense of `Formalism.HF.LogDensity S δ`, then $S$ has Dirichlet density $\delta$, in the sense of `Formalism.HF.DirDensity S δ`. Thus

$$
\operatorname{LogDensity}(S,\delta)\implies \operatorname{DirDensity}(S,\delta).
$$

The parameters $S,\delta$ and the hypothesis $h$ are all explicit.

Proof: Let

$$
A=\{p\in\mathbb N\mid p\text{ is prime and }p\in S\},
$$

$$
f(x)=\sum_{n\in\mathbb N}1_A(n)\frac1{n^x},
\qquad
g(x)=\sum_{n\in\mathbb N}1_A(n)\frac{\log n}{n^x},
$$

and

$$
L(x)=\log\!\left(\frac1{x-1}\right).
$$

The hypothesis `LogDensity S δ` says exactly that

$$
(x-1)g(x)\to\delta
\qquad (x\to1^+).
$$

The goal `DirDensity S δ` is

$$
\frac{f(x)}{L(x)}\to\delta
\qquad (x\to1^+).
$$

By D5, for every $x>1$,

$$
f'(x)=-g(x).
$$

Also

$$
\frac{d}{dx}\log(x-1)=\frac1{x-1}
\qquad (x>1),
$$

and D6 gives $L(x)\to+\infty$ as $x\to1^+$.

Fix $\varepsilon>0$ and put $e=\varepsilon/4$. From the assumed convergence of $(x-1)g(x)$ to $\delta$, choose $u>1$ such that for $1<t<u$,

$$
|(t-1)g(t)-\delta|<e.
$$

Equivalently,

$$
\frac{\delta-e}{t-1}\le g(t)\le \frac{\delta+e}{t-1}.
$$

Set $x_0=(1+u)/2$, so $1<x_0<u$. On $(1,x_0]$, the function

$$
F_+(t)=f(t)+(\delta+e)\log(t-1)
$$

has derivative

$$
-g(t)+\frac{\delta+e}{t-1}\ge0,
$$

so $F_+$ is monotone nondecreasing. Similarly, the function

$$
F_-(t)=f(t)+(\delta-e)\log(t-1)
$$

has derivative

$$
-g(t)+\frac{\delta-e}{t-1}\le0,
$$

so $F_-$ is monotone nonincreasing. These monotonicity claims use the derivative-sign criteria for monotone functions on intervals.

Let

$$
C_+=f(x_0)+(\delta+e)\log(x_0-1),
\qquad
C_-=f(x_0)+(\delta-e)\log(x_0-1).
$$

For $1<x<x_0$, monotonicity gives

$$
C_-+(\delta-e)L(x)\le f(x)\le C_++(\delta+e)L(x).
$$

Since $L(x)\to+\infty$, eventually $L(x)>0$, $|C_+|/L(x)<e$, and $|C_-|/L(x)<e$. For such $x$,

$$
(\delta-2e)L(x)<f(x)<(\delta+2e)L(x).
$$

Dividing by $L(x)>0$,

$$
\delta-2e<\frac{f(x)}{L(x)}<\delta+2e.
$$

Because $2e=\varepsilon/2$, this implies

$$
\left|\frac{f(x)}{L(x)}-\delta\right|<\varepsilon
$$

eventually as $x\to1^+$. Hence $f(x)/L(x)\to\delta$, which is precisely `DirDensity S δ`.

## D8. `Formalism.HF.logToDir`

The declaration `Formalism.HF.logToDir` proves the proposition `Formalism.HF.LogToDir`. This proposition states that for every set $S\subseteq\mathbb N$ and every real $\delta$,

$$
\operatorname{LogDensity}(S,\delta)\implies \operatorname{DirDensity}(S,\delta).
$$

There are no explicit arguments.

Proof: Introduce arbitrary $S$, $\delta$, and a proof $h$ of `LogDensity S δ`, and apply D7, `Formalism.HF.P.dirichlet_density_of_log_density`, to obtain `DirDensity S δ`.
