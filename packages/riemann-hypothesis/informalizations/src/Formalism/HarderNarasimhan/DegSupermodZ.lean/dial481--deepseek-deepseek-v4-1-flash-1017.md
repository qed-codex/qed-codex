---
module: "src/Formalism/HarderNarasimhan/DegSupermodZ.lean"
declarations: ["Formalism.HN.DegSupermodZ", "Formalism.HN.SatR", "Formalism.HN.FinSup", "Formalism.HN.RatioMax"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e14d30563f5cd8241204fa1b057519d9d90365d0559cd480429fce7e586ee8b7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 1, "verified": 4, "wrong": 0}
---

# Setting

The module is a `noncomputable section`, opens the namespaces `Module` and `Submodule`, and all declarations live in the namespace `Formalism.HN`. Each declaration below is a definition of a closed proposition; it has no explicit parameters, and every variable mentioned is bound by a universal quantifier inside the proposition. Thus there are no structures/classes with fields and no theorem/instance proofs to describe.

The notation is the usual submodule notation: $\le$ is inclusion, $\sqcup$ is join/supremum, $\sqcap$ is meet/infimum, $\bot$ is the zero submodule, $sSup$ is arbitrary supremum in the complete lattice of submodules, and $<$ is strict inclusion. For D1, $E$ is a finite-dimensional real inner product space with a normed additive commutative group structure, and submodules are over $\mathbb Z$. For D2–D5, $R$ is a ring, $V$ is an additive commutative group with an $R$-module structure, $E$ is as above, and $\rho:V\to E$ is an additive monoid homomorphism, not assumed $R$-linear; submodules are over $R$. All quantified types are universe-polymorphic; none is required to lie in the special universe `Type`.

In the account, $\operatorname{rk}_F$ and $\deg_F$ abbreviate `Formalism.F.rk` and `Formalism.F.deg`; $\operatorname{rk}_\rho$, $\deg_\rho$, $\operatorname{zl}_\rho$ abbreviate `Formalism.HN.rk`, `Formalism.HN.deg`, `Formalism.HN.zl`; and $\operatorname{IsLat}_\rho$, $\operatorname{IsSat}_\rho$ abbreviate `Formalism.HN.IsLat`, `Formalism.HN.IsSat`.

## D1. `Formalism.HN.DegSupermodZ`

This defines the proposition that, for every finite-dimensional real inner product space $E$, and for all $\mathbb Z$-submodules $L,A,B$ of $E$, if $L$ is discrete as a topological subspace, $A\le L$, and $B\le L$, then both of the following hold:

$$
\operatorname{rk}_F(A\sqcup B)+\operatorname{rk}_F(A\sqcap B)
=
\operatorname{rk}_F(A)+\operatorname{rk}_F(B),
$$

and

$$
\deg_F(A)+\deg_F(B)
\le
\deg_F(A\sqcup B)+\deg_F(A\sqcap B).
$$

The first equality is in $\mathbb N$, and the second inequality is in $\mathbb R$. The two conclusions are conjoined.

## D2. `Formalism.HN.SatR`

This defines the proposition that, for every ring $R$, every $R$-module $V$, every finite-dimensional real inner product space $E$, every additive homomorphism $\rho:V\to E$, and all $R$-submodules $L,N$ of $V$, if $\operatorname{IsLat}_\rho(L)$ holds and $N\le L$, then there exists an $R$-submodule $N'$ of $V$ such that

$$
N\le N'\le L
$$

and

$$
\operatorname{zl}_\rho(N')
=
\operatorname{satur}_F\bigl(\operatorname{zl}_\rho(L),\operatorname{zl}_\rho(N)\bigr),
$$

where the right-hand side is `Formalism.F.satur` applied to the two integer submodules $\operatorname{zl}_\rho(L)$ and $\operatorname{zl}_\rho(N)$.

## D3. `Formalism.HN.FinSup`

This defines the proposition that, for every ring $R$, every $R$-module $V$, every finite-dimensional real inner product space $E$, every additive homomorphism $\rho:V\to E$, every $R$-submodule $L$ of $V$, and every set $S$ of $R$-submodules of $V$, if $\operatorname{IsLat}_\rho(L)$ holds and every member $N$ of $S$ satisfies $N\le L$, then there exists a finite set $T$ of $R$-submodules of $V$ such that

$$
T\subseteq S
$$

and

$$
sSup(S)=\sup_{M\in T}M.
$$

Here the right-hand side is the finite supremum of the elements of $T$, i.e. `t.sup id` in the submodule lattice.

## D4. `Formalism.HN.SatBasic`

This defines the proposition that, for every ring $R$, every $R$-module $V$, every finite-dimensional real inner product space $E$, every additive homomorphism $\rho:V\to E$, and every $R$-submodule $L$ of $V$, if $\operatorname{IsLat}_\rho(L)$ holds, then all of the following statements hold, in this order:

1. For every $R$-submodule $N$ of $V$, if $N\le L$, then $\operatorname{IsLat}_\rho(N)$.

2. For all $R$-submodules $A,B$ of $V$, if $A\le B$ and $B\le L$, then

$$
\operatorname{rk}_\rho(A)\le \operatorname{rk}_\rho(B),
$$

and if additionally $\operatorname{rk}_\rho(A)=\operatorname{rk}_\rho(B)$, then

$$
\deg_\rho(A)\le \deg_\rho(B).
$$

3. For all $R$-submodules $S,N$ of $V$, if $\operatorname{IsSat}_\rho(L,S)$, $S\le N$, $N\le L$, and $\operatorname{rk}_\rho(N)=\operatorname{rk}_\rho(S)$, then $N=S$.

4. For every $R$-submodule $N$ of $V$, if $N\le L$, then

$$
\operatorname{rk}_\rho(N)=0
\iff
N=\bot.
$$

5. One has

$$
\deg_\rho(\bot)=0.
$$

6. Both $\bot$ and $L$ are saturated in $L$:

$$
\operatorname{IsSat}_\rho(L,\bot)
\quad\text{and}\quad
\operatorname{IsSat}_\rho(L,L).
$$

7. For every $R$-submodule $S$ of $V$, if $\operatorname{IsSat}_\rho(L,S)$, then with

$$
Q=\operatorname{quot}_F\bigl(\operatorname{zl}_\rho(L),\operatorname{zl}_\rho(S)\bigr),
$$

one has

$$
\operatorname{rk}_F(Q)=\operatorname{rk}_\rho(L)-\operatorname{rk}_\rho(S),
$$

where the subtraction is natural-number subtraction,

$$
\operatorname{rk}_\rho(S)\le \operatorname{rk}_\rho(L),
$$

and

$$
\deg_F(Q)=\deg_\rho(L)-\deg_\rho(S).
$$

## D5. `Formalism.HN.RatioMax`

This defines the proposition that, for every ring $R$, every $R$-module $V$, every finite-dimensional real inner product space $E$, every additive homomorphism $\rho:V\to E$, and all $R$-submodules $L,S$ of $V$, if $\operatorname{IsLat}_\rho(L)$, $\operatorname{IsSat}_\rho(L,S)$, and $S\ne L$, then there exists an $R$-submodule $N$ of $V$ such that

$$
S<N,
$$

$$
\operatorname{IsSat}_\rho(L,N),
$$

and for every $R$-submodule $N'$ of $V$, if $S<N'$ and $N'\le L$, then

$$
\bigl(\deg_\rho(N')-\deg_\rho(S)\bigr)
\bigl(\operatorname{rk}_\rho(N)-\operatorname{rk}_\rho(S)\bigr)
\le
\bigl(\deg_\rho(N)-\deg_\rho(S)\bigr)
\bigl(\operatorname{rk}_\rho(N')-\operatorname{rk}_\rho(S)\bigr).
$$

In this inequality the rank differences are interpreted as real numbers, since the ranks are cast to $\mathbb R$.
