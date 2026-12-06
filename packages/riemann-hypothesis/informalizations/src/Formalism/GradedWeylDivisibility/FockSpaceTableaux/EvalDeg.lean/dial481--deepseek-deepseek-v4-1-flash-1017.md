---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/EvalDeg.lean"
declarations: ["Formalism.GradedWeylDivisibility.evalDegree"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2e7a81ec37f6e6dddb31fc2e7b7a042d471656d953f553fba8b59572b2d52664", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens `MvPolynomial`, lies in a `noncomputable section`, and works in the namespace `Formalism.GradedWeylDivisibility`. There are no ambient variables or notations declared once for all later declarations.

In the single theorem, the base ring $B$ is a type in `Type` (universe 0) equipped with `[CommRing B]`. The variable index type $\tau$ is also a type in `Type` (universe 0), equipped with `[DecidableEq τ]`. Polynomials are multivariate polynomials `MvPolynomial τ B`.

## D1. `Formalism.GradedWeylDivisibility.evalDegree`

The declaration is a theorem with no explicit parameters of its own; it proves the proposition `Formalism.GradedWeylDivisibility.EvalDeg`.

Unfolded, the statement is as follows. For every commutative ring $B$ in `Type`, every type $\tau$ in `Type` with decidable equality, and every $x,y,c:\tau$ satisfying

$$
x\ne y,\qquad x\ne c,\qquad y\ne c,
$$

for every polynomial $p$ in `MvPolynomial τ B`, one has

$$
\deg_c\!\left(\operatorname{aeval}(f)(p)\right)
\le \deg_c(p)+\deg_y(p),
$$

where $f:\tau\to \operatorname{MvPolynomial}\tau B$ is defined by

$$
f(v)=
\begin{cases}
1, & v=x,\\
-X_c, & v=y,\\
X_v, & \text{otherwise},
\end{cases}
$$

and $\deg_c$ and $\deg_y$ denote the `MvPolynomial.degreeOf` functions in the variables $c$ and $y$, respectively. Here $1$ is the constant polynomial one, $X_c$ is the variable indexed by $c$, and $\operatorname{aeval}$ is the polynomial evaluation/substitution map induced by $f$.

Proof description. The proof introduces $B$, its commutative ring structure, $\tau$, its decidable equality, the elements $x,y,c$, the three disequality hypotheses, and $p$. It then applies `Formalism.GradedWeylDivisibility.lcdeg_degreeOf_aeval_le` with the substitution map $f$, the polynomial $p$, the variable $c$, and the bound

$$
d=\deg_c(p)+\deg_y(p).
$$

This reduces the goal to proving, for every monomial $m$ in the support of $p$,

$$
\sum_{v\in m.\mathrm{support}} m(v)\,\deg_c(f(v))
\le \deg_c(p)+\deg_y(p).
$$

First the proof establishes the pointwise bound

$$
\deg_c(f(v))\le \mathbf 1_{v=y}+\mathbf 1_{v=c}
$$

for every $v:\tau$, where $\mathbf 1_{P}$ means $1$ if $P$ holds and $0$ otherwise.

- If $v=x$, then $f(v)=1$, whose $c$-degree is $0$, so the bound is immediate.
- If $v=y$, then $f(v)=-X_c$. Negation does not change `degreeOf`, and `Formalism.GradedWeylDivisibility.lcdeg_degreeOf_X_le` applied with both variables equal to $c$ gives $\deg_c(X_c)\le 1$. This gives the bound.
- If $v$ is neither $x$ nor $y$, then $f(v)=X_v$. Applying `Formalism.GradedWeylDivisibility.lcdeg_degreeOf_X_le` with variables $c$ and $v$ gives
  

$$
\deg_c(X_v)\le \mathbf 1_{v=c},
$$

  which is at most $\mathbf 1_{v=y}+\mathbf 1_{v=c}$ because in this case $v\ne y$.

Multiplying the pointwise bound by $m(v)$ and summing over $v\in m.\mathrm{support}$ gives

$$
\sum_{v\in m.\mathrm{support}} m(v)\deg_c(f(v))
\le
\sum_{v\in m.\mathrm{support}} m(v)\mathbf 1_{v=y}
+
\sum_{v\in m.\mathrm{support}} m(v)\mathbf 1_{v=c}.
$$

The first sum is either $m(y)$ or $0$, hence is at most $\deg_y(p)$ by the standard monomial coefficient bound for `degreeOf`; the second sum is either $m(c)$ or $0$, hence is at most $\deg_c(p)$. Therefore the sum is at most

$$
\deg_y(p)+\deg_c(p),
$$

which is the required $d$ up to commutativity of addition. Applying `Formalism.GradedWeylDivisibility.lcdeg_degreeOf_aeval_le` then yields the stated inequality. The three disequality hypotheses appear in the statement; the proof itself does not use them.
