---
module: "src/New/Main.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a862e18ff37c1f4a4648f32df072ca23a747afe2355ac26b85549a908bf74461", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module opens the namespaces `Complex` and `DirichletCharacter`. It declares one section variable, a hypothesis `h : DirichletLNonvanishingRightOfHalf`, and includes it with `include h`. As a result, both declarations take `h` as an explicit first hypothesis, and neither proof is stated without it.

Recall the relevant propositions from the reference material.

- `DirichletLNonvanishingRightOfHalf` says: for every natural number $N$ with `NeZero N`, every Dirichlet character $\chi$ mod $N$ over $\mathbb C$, and every $s\in\mathbb C$ with $\operatorname{Re}s>1/2$ and ($\chi\neq 1$ or $s\neq 1$), we have $L(\chi,s)\neq 0$.
- `DirichletLZerosOnLine` says: for all such $N$ and $\chi$, and every $s$ with $0<\operatorname{Re}s<1$ and $L(\chi,s)=0$, we have $\operatorname{Re}s=1/2$.
- `RiemannZetaZerosOnLine` says: for every $s$ with $\zeta(s)=0$, $s$ not of the form $-2(n+1)$ for a natural number $n$, and $s\ne1$, we have $\operatorname{Re}s=1/2$.

The module has no other definitions and nothing is marked noncomputable. No type is required to lie in `Type` specifically beyond the natural-number levels $N$.

## D1. `New.zeros_on_line`

**Statement.** Assume `h : DirichletLNonvanishingRightOfHalf`. Then `DirichletLZerosOnLine` holds.

**Proof.** Introduce $N$ (with its `NeZero` instance), $\chi$, $s$, and the hypotheses $0<\operatorname{Re}s$, $\operatorname{Re}s<1$, and $L(\chi,s)=0$.

1. Both $s\neq 1$ and $1-s\neq 1$ hold. The first follows from $\operatorname{Re}s<1$. The second holds because $1-s=1$ would force $s=0$, which contradicts $\operatorname{Re}s>0$.
2. The gamma factor satisfies $\chi.\text{gammaFactor}(s)\neq0$. Unfolding `gammaFactor`, it is a value of $\Gamma_{\mathbb R}$ at $s$ or at $s+1$. The real part of that argument is positive, so `Gammaℝ_ne_zero_of_re_pos` gives non-vanishing. This step is closed by `grind` using the facts about real parts of sums and of $1$.
3. Apply `New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero` to $\chi$ and $s$. Its hypotheses are $\operatorname{Re}s\neq0$ (from positivity), $s\neq1$, and $L(\chi,s)=0$. It yields that the gamma factor is $0$ or $L(\chi^{-1},1-s)=0$. The first alternative is excluded by step 2, so $L(\chi^{-1},1-s)=0$.
4. Show $\operatorname{Re}s\le 1/2$. Otherwise $\operatorname{Re}s>1/2$, and `h` applied to $N$, $\chi$, $s$ with the "$s\ne1$" alternative gives $L(\chi,s)\neq0$, a contradiction.
5. Show $\operatorname{Re}(1-s)\le 1/2$. Otherwise `h` applied to $N$, $\chi^{-1}$, $1-s$, with the alternative $1-s\neq1$, gives $L(\chi^{-1},1-s)\neq0$. This contradicts step 3.
6. Rewrite $\operatorname{Re}(1-s)=1-\operatorname{Re}s$, so step 5 reads $1-\operatorname{Re}s\le1/2$, that is, $\operatorname{Re}s\ge1/2$. Together with step 4 this gives $\operatorname{Re}s=1/2$ by `linarith`.

## D2. `New.zeta_zeros_on_line`

**Statement.** Assume `h : DirichletLNonvanishingRightOfHalf`. Then `RiemannZetaZerosOnLine` holds.

**Proof.** Introduce $s$ with $\zeta(s)=0$, the non-triviality hypothesis (there is no $n$ with $s=-2(n+1)$), and $s\neq1$.

1. $s\ne0$, because $\zeta(0)=-1/2\neq0$ (`riemannZeta_zero`).
2. $\Gamma_{\mathbb R}(s)\neq0$. Suppose it were $0$. Then by `Gammaℝ_eq_zero_iff`, $s=-2n$ for some natural number $n$.
   - If $n=0$, then $s=0$, contradicting step 1.
   - If $n=m+1$, then $s=-2(m+1)$, contradicting non-triviality.
3. The completed zeta function satisfies $\Lambda(s)=0$. For $s\ne0$, `riemannZeta_def_of_ne_zero` gives $\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)$. Since $\Gamma_{\mathbb R}(s)\neq0$, $\zeta(s)=0$ forces $\Lambda(s)=0$.
4. $\zeta(1-s)=0$. Since $s\neq1$, we have $1-s\ne0$, so $\zeta(1-s)=\Lambda(1-s)/\Gamma_{\mathbb R}(1-s)$. By `completedRiemannZeta_one_sub`, $\Lambda(1-s)=\Lambda(s)=0$, so the quotient is $0$.
5. For any $z\neq1$ with $\zeta(z)=0$, we have $\operatorname{Re}z\le1/2$. Otherwise $\operatorname{Re}z>1/2$, and `h` applied to level $N=1$, the trivial character $1$, and $z$, with the alternative $z\ne1$, gives $L(1,z)\neq0$. The $L$-function of the trivial character mod $1$ is $\zeta$ (by simplification), so $\zeta(z)\neq0$, a contradiction.
6. Applying step 5 to $z=s$ gives $\operatorname{Re}s\le1/2$. Applying it to $z=1-s$ (valid since $1-s\neq1$ follows from $s\ne0$, and $\zeta(1-s)=0$ by step 4) gives $1-\operatorname{Re}s\le1/2$. By `linarith`, $\operatorname{Re}s=1/2$.
