---
module: "Minimal/Tower.lean"
declarations: []
author: "dial481"
writer: "claude-fable-5-2"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "11a870f0ec793ed71b69ff3c69b2f3befe031d7c73a04d3c92b8ce3debcd4243", "reformalizer": "gpt-6.2-sol", "total": 38, "undecided": 20, "verified": 18, "wrong": 0}
---

# Setting

This module packages the output of the inductive construction as a structure, a *tower* of finite dimensional Hilbert spaces $K_0 \to K_1 \to K_2 \to \cdots$ with operators $T_n$ and comparison maps, and derives the two finite-stage consequences used later: the *splitting* estimate D37 (operators assembled over a binary tree of signs are approximated inside the unit part of the ideal of a later $T_{b+k}$) and the *fibers* estimate D38 (a uniform lower bound for such an assembled operator on vectors close to lifted vectors).

All of Mathlib is imported, with the project file quoted in the context, from which we use the sets `IspMinimal.Alg2` and `IspMinimal.I1` (written $I_1(T)$: polynomials in $T$ divisible by $T^2$, of operator norm at most $1$), the real number `IspMinimal.ell` of a polynomial (written $\mathrm{ell}(p)$), the constant `IspMinimal.Lconst` (written $L(T)$) with `one_le_Lconst`, and `zero_mem_I1`. Everything is in the namespace `IspMinimal`, in a noncomputable section, with `Polynomial` and `Module` open and the scoped notation of `InnerProductSpace` on: $\langle x,y\rangle$ is `inner ℂ x y`, conjugate linear in $x$. After D1 the namespace `IspMinimal.Tower` is opened and a tower $\mathfrak{T}$ is fixed as an *explicit* variable: every later declaration that mentions $\mathfrak{T}$ takes it as its first explicit argument (so dot notation applies); D20, D21 and D28 do not mention it and do not take it.

Notation. $\mathcal{L}(X,Y)$ is the type of continuous $\mathbb{C}$-linear maps, $\mathcal{L}(X) = \mathcal{L}(X,X)$, with operator norm. For a tower I write $K_n, T_n, V_n, V^-_n, V^+_n, \tau_n, \mu_n$ for its fields `K`, `T`, `V`, `Vm`, `Vp`, `τ`, `μ` at $n$. A *sign word* of length $k$ is a function $\mathrm{Fin}(k) \to \mathrm{Bool}$; `Fin.cons` prepends a sign, `Fin.tail` drops the first one. Fractions such as $\tfrac12$, $\tfrac18$, $\tfrac78$ are real quotients of numerals, and powers are natural number powers. The index expressions matter for typing: $b+0$, $b+(k+1)$ and $b+k+1$ are used exactly as written.

# The structure

**D1.** `IspMinimal.Tower` is a structure (no parameters) with the following fields, in this order and with these names.

1. `K`: a sequence of types, $\mathbb{N} \to$ `Type`.
2. `nacg`: for every $n$, a normed additive commutative group structure on $K_n$.
3. `ips`: for every $n$, a complex inner product space structure on $K_n$.
4. `fd`: for every $n$, $K_n$ is finite dimensional over $\mathbb{C}$. The fields 2, 3, 4 are declared with instance brackets, and right after the structure all three are registered as instances.
5. `T`: for every $n$, an operator $T_n \in \mathcal{L}(K_n)$.
6. `V`: for every $n$, a $\mathbb{C}$-linear isometry $V_n$ from $K_n$ to $K_{n+1}$ (the bundled type `LinearIsometry`).
7. `Vm`: for every $n$, a map $V^-_n \in \mathcal{L}(K_{n+1},K_n)$.
8. `Vp`: for every $n$, a map $V^+_n \in \mathcal{L}(K_{n+1},K_n)$.
9. `τ`: a real sequence $\mathbb{N}\to\mathbb{R}$.
10. `μ`: a real sequence $\mathbb{N}\to\mathbb{R}$.
11. `τ_pos`: $\forall n,\ 0<\tau_n$.
12. `μ_pos`: $\forall n,\ 0<\mu_n$.
13. `τ_zero`: $\tau_0 = 1$.
14. `μ_zero`: $\mu_0 = 1$.
15. `τ_half`: $\forall n,\ \tau_{n+1}\le\tau_n/2$.
16. `γ_le`: $\forall n\ k,\ k\le n \to 24\cdot L(T_n)\cdot\tau_{n+1} \le (1/2)^{n+3}\cdot\mu_k$.
17. `norm_T`: $\forall n,\ \lVert T_n\rVert+\tau_{n+1}\le1$.
18. `inter`: $\forall n$ and $v\in K_n$, $\lVert T_{n+1}(V_nv)-V_n(T_nv)\rVert\le\tau_{n+1}\cdot\lVert v\rVert$.
19. `aeval_le`: $\forall n$ and $p\in\mathbb{C}[X]$, $\lVert p(T_{n+1})\rVert\le\lVert p(T_n)\rVert+\mathrm{ell}(p)\cdot\tau_{n+1}$, where $p(T)$ is `aeval`.
20. `Vm_V`: $\forall n$ and $b\in K_n$, $V^-_n(V_nb)=b$.
21. `Vp_V`: $\forall n$ and $b\in K_n$, $V^+_n(V_nb)=b$.
22. `pyth`: $\forall n$ and $v\in K_{n+1}$, $\big(\lVert V^-_nv\rVert^2+\lVert V^+_nv\rVert^2\big)/2\le\lVert v\rVert^2$.
23. `reach`: $\forall n$ and $v,w\in K_{n+1}$: $\lVert v\rVert\le2\to\lVert w\rVert\le2\to\tfrac12\le\lVert V^-_nv\rVert\to\tfrac12\le\lVert V^+_nw\rVert\to\exists A\in I_1(T_{n+1}),\ \mu_{n+1}\le\mathrm{Re}\,\langle w,Av\rangle$.
24. `split`: $\forall n$ and $A_p,A_m\in\mathcal{L}(K_n)$: $A_p\in I_1(T_n)\to A_m\in I_1(T_n)\to\exists G\in I_1(T_{n+1})$ such that for all $v,w\in K_{n+1}$
$$\Big\lVert\langle w,Gv\rangle-\frac{\langle V^+_nw,A_p(V^+_nv)\rangle+\langle V^-_nw,A_m(V^-_nv)\rangle}{2}\Big\rVert\le24\cdot L(T_n)\cdot\tau_{n+1}\cdot\lVert v\rVert\cdot\lVert w\rVert .$$
25. `rank_lt`: $\forall n,\ \mathrm{finrank}_{\mathbb{C}}K_n<\mathrm{finrank}_{\mathbb{C}}K_{n+1}$.

**D2.** `IspMinimal.Tower.instCompleteSpaceK` is an unnamed instance (this is its automatically generated name): for a tower $\mathfrak{T}$ and $n\in\mathbb{N}$, the space $K_n$ is complete (`CompleteSpace`), by `FiniteDimensional.complete` over $\mathbb{C}$.

# The error sequence: D3 to D9

**D3.** `IspMinimal.Tower.gam` is the real sequence $\gamma:\mathbb{N}\to\mathbb{R}$ of a tower, defined by cases: $\gamma_0=0$ and $\gamma_{n+1}=24\cdot L(T_n)\cdot\tau_{n+1}$.

**D4.** `IspMinimal.Tower.gam_succ`: for $n\in\mathbb{N}$, $\gamma_{n+1}=24\cdot L(T_n)\cdot\tau_{n+1}$. Reflexivity.

**D5.** `IspMinimal.Tower.gam_nonneg`: for $m\in\mathbb{N}$, $0\le\gamma_m$. Cases on $m$; $L\ge1$ and $\tau>0$.

**D6.** `IspMinimal.Tower.norm_T_le_one`: for $n$, $\lVert T_n\rVert\le1$. From fields 17 and 11.

**D7.** `IspMinimal.Tower.τ_le_pow`: for $n$, $\tau_n\le(1/2)^n$. Induction with fields 13 and 15.

**D8.** `IspMinimal.Tower.gam_le`: for $n$, $\gamma_{n+1}\le\tfrac18$. Field 16 with $k=0$ and $\mu_0=1$ gives $\gamma_{n+1}\le(1/2)^{n+3}\le(1/2)^3$.

**D9.** `IspMinimal.Tower.sum_gam_le`: for $n,k\in\mathbb{N}$,
$$\sum_{j\in\mathrm{range}(k)}\gamma_{n+1+j}\le\mu_n\cdot\Big(\tfrac14-(1/2)^{k+2}\Big).$$
Induction on $k$: the new term $\gamma_{n+1+k}$ is at most $(1/2)^{n+k+3}\mu_n\le(1/2)^{k+3}\mu_n$ by field 16 (with indices $n+k$ and $n$), and $(1/2)^{k+2}=2\cdot(1/2)^{k+3}$.

# Lifting and the sign maps: D10 to D24

**D10.** `IspMinimal.Tower.up`: for a tower and $b\in\mathbb{N}$, a family indexed by $k\in\mathbb{N}$ of plain functions $K_b\to K_{b+k}$, by recursion on $k$: for $k=0$ the identity function; for $k+1$ the function $a\mapsto V_{b+k}(\mathrm{up}_{b,k}\,a)$. So $\mathrm{up}_{b,k}=V_{b+k-1}\circ\cdots\circ V_b$.

**D11.** `IspMinimal.Tower.up_succ`: for $b,k$ and $a\in K_b$: $\mathrm{up}_{b,k+1}\,a=V_{b+k}(\mathrm{up}_{b,k}\,a)$. Reflexivity.

**D12.** `IspMinimal.Tower.norm_up`: for $b,k$ and $a\in K_b$: $\lVert\mathrm{up}_{b,k}\,a\rVert=\lVert a\rVert$. Induction; `LinearIsometry.norm_map`.

**D13.** `IspMinimal.Tower.up_sub`: for $b,k$ and $a,a'\in K_b$: $\mathrm{up}_{b,k}(a-a')=\mathrm{up}_{b,k}\,a-\mathrm{up}_{b,k}\,a'$.

**D14.** `IspMinimal.Tower.W`: for a tower and $n$, a function from `Bool` to $\mathcal{L}(K_{n+1},K_n)$ defined by cases: `true` goes to $V^+_n$ and `false` goes to $V^-_n$. Written $W_n^c$.

**D15.** `IspMinimal.Tower.W_V`: for $n$, $c\in\mathrm{Bool}$ and $b\in K_n$: $W_n^c(V_nb)=b$. Cases on $c$, fields 20 and 21.

**D16.** `IspMinimal.Tower.Vs`: for a tower and $b$, a family indexed by $k\in\mathbb{N}$ and a sign word $s$ of length $k$, with values in $\mathcal{L}(K_{b+k},K_b)$, by recursion on $k$: for $k=0$ (any $s$) the identity continuous linear map of $K_b$; for $k+1$ and $s$, the composition of continuous linear maps
$$\mathrm{Vs}_{b,k+1}(s)=\mathrm{Vs}_{b,k}(\mathrm{tail}\,s)\circ W_{b+k}^{\,s(0)},$$
i.e. first apply the sign map for the first sign $s(0)$ at level $b+k$, then recurse on the tail.

**D17.** `IspMinimal.Tower.Vs_succ_apply`: for $b,k$, a sign word $s$ of length $k+1$ and $v\in K_{b+k+1}$: $\mathrm{Vs}_{b,k+1}(s)\,v=\mathrm{Vs}_{b,k}(\mathrm{tail}\,s)\big(W_{b+k}^{\,s(0)}v\big)$. Reflexivity.

**D18.** `IspMinimal.Tower.Vs_cons_apply`: for $b,k$, a sign $c$, a sign word $s$ of length $k$ and $v\in K_{b+k+1}$: $\mathrm{Vs}_{b,k+1}(\mathrm{cons}\,c\,s)\,v=\mathrm{Vs}_{b,k}(s)\big(W_{b+k}^{\,c}v\big)$. From D17 with `Fin.tail_cons`, `Fin.cons_zero`.

**D19.** `IspMinimal.Tower.Vs_up`: for $b,k$, a sign word $s$ of length $k$ and $a\in K_b$: $\mathrm{Vs}_{b,k}(s)(\mathrm{up}_{b,k}\,a)=a$. Induction with D17, D11, D15.

**D20.** `IspMinimal.Tower.sum_cons` (no tower argument): for an implicit type $M$ with an additive commutative monoid instance, explicit $k$ and a function $f$ from sign words of length $k+1$ to $M$:
$$\sum_{s}f(s)=\sum_{s'}f(\mathrm{cons}\,\mathrm{true}\,s')+\sum_{s'}f(\mathrm{cons}\,\mathrm{false}\,s'),$$
the left sum over all sign words of length $k+1$, the right sums over all of length $k$. Use `Fin.consEquiv`, `Fintype.sum_prod_type`, `Fintype.sum_bool`.

**D21.** `IspMinimal.Tower.card_signs` (no tower argument): for $k$, the cardinality (`Fintype.card`) of the type of sign words of length $k$, cast to $\mathbb{R}$, equals $2^k$.

**D22.** `IspMinimal.Tower.sum_norm_sq_Vs_le`: for $b,k$ and $u\in K_{b+k}$: $\sum_{s}\lVert\mathrm{Vs}_{b,k}(s)\,u\rVert^2\le2^k\cdot\lVert u\rVert^2$, the sum over all sign words of length $k$. Induction on $k$ with D20, D18, the induction hypothesis for $V^+_{b+k}u$ and $V^-_{b+k}u$, and field 22.

**D23.** `IspMinimal.Tower.norm_Vm_le`: for $n$ and $u\in K_{n+1}$: $\lVert V^-_nu\rVert\le\sqrt2\cdot\lVert u\rVert$ (`Real.sqrt 2`). Square and use field 22.

**D24.** `IspMinimal.Tower.norm_Vp_le`: for $n$ and $u\in K_{n+1}$: $\lVert V^+_nu\rVert\le\sqrt2\cdot\lVert u\rVert$.

# The averaged two-corner operator: D25 to D31

**D25.** `IspMinimal.Tower.sep`: for a tower, $n$ and $B_p,B_m\in\mathcal{L}(K_n)$, the element of $\mathcal{L}(K_{n+1})$
$$\mathrm{sep}_n(B_p,B_m)=\tfrac12\cdot\Big((V^+_n)^*\circ B_p\circ V^+_n+(V^-_n)^*\circ B_m\circ V^-_n\Big),$$
with the complex scalar $\tfrac12$, the Hilbert adjoint `ContinuousLinearMap.adjoint`, and compositions of continuous linear maps.

**D26.** `IspMinimal.Tower.inner_sep`: for $n$, $B_p,B_m$ and $v,w\in K_{n+1}$ (binder order $v$, $w$):
$$\langle w,\mathrm{sep}_n(B_p,B_m)\,v\rangle=\frac{\langle V^+_nw,B_p(V^+_nv)\rangle+\langle V^-_nw,B_m(V^-_nv)\rangle}{2}.$$
Unfold and use `ContinuousLinearMap.adjoint_inner_right`.

**D27.** `IspMinimal.Tower.sep_sub`: for $n$ and $B_p,B_m,C_p,C_m\in\mathcal{L}(K_n)$: $\mathrm{sep}_n(B_p,B_m)-\mathrm{sep}_n(C_p,C_m)=\mathrm{sep}_n(B_p-C_p,\,B_m-C_m)$.

**D28.** `IspMinimal.Tower.opNorm_le_of_inner_le` (no tower argument): implicit type $E$ with normed additive commutative group and complex inner product space instances; explicit $B\in\mathcal{L}(E)$; implicit real $c$; explicit $h_c:0\le c$ and $h:\forall v\,w\in E,\ \lVert\langle w,Bv\rangle\rVert\le c\cdot\lVert v\rVert\cdot\lVert w\rVert$. Conclusion $\lVert B\rVert\le c$. Take $w=Bv$: $\lVert Bv\rVert^2\le c\lVert v\rVert\lVert Bv\rVert$.

**D29.** `IspMinimal.Tower.inner_sep_le`: for $n$, $B_p,B_m\in\mathcal{L}(K_n)$, implicit real $M$, explicit $h_p:\lVert B_p\rVert\le M$, $h_m:\lVert B_m\rVert\le M$, and $v,w\in K_{n+1}$: $\lVert\langle w,\mathrm{sep}_n(B_p,B_m)v\rangle\rVert\le M\cdot\lVert v\rVert\cdot\lVert w\rVert$. Proof: by D26 and Cauchy–Schwarz the left side is at most $\tfrac M2\big(\lVert V^+w\rVert\lVert V^+v\rVert+\lVert V^-w\rVert\lVert V^-v\rVert\big)$; by the two-term Cauchy–Schwarz inequality (if $a_1^2+a_2^2\le A^2$ and $b_1^2+b_2^2\le B^2$ with $A,B\ge0$ then $a_1b_1+a_2b_2\le AB$, a private lemma) and field 22 for $v$ and $w$, the bracket is at most $\sqrt2\lVert w\rVert\cdot\sqrt2\lVert v\rVert=2\lVert w\rVert\lVert v\rVert$.

**D30.** `IspMinimal.Tower.norm_sep_le`: for $n$, $B_p,B_m$, implicit $M$, explicit $h_p,h_m$ as in D29: $\lVert\mathrm{sep}_n(B_p,B_m)\rVert\le M$. D28 with D29.

**D31.** `IspMinimal.Tower.split_op`: for $n$, $A_p,A_m\in\mathcal{L}(K_n)$, $h_{Ap}:A_p\in I_1(T_n)$, $h_{Am}:A_m\in I_1(T_n)$: there is $G\in I_1(T_{n+1})$ with $\lVert G-\mathrm{sep}_n(A_p,A_m)\rVert\le\gamma_{n+1}$. Take $G$ from field 24 and apply D28 with $c=\gamma_{n+1}$, rewriting with D26 and D4.

# The tree operator and the splitting: D32 to D37

**D32.** `IspMinimal.Tower.Cop`: for a tower and $b$, a family indexed by $k\in\mathbb{N}$ and a function $A$ from sign words of length $k$ to $\mathcal{L}(K_b)$, with values in $\mathcal{L}(K_{b+k})$, by recursion on $k$: for $k=0$ it is $A$ evaluated at the empty word `Fin.elim0`; for $k+1$,
$$\mathrm{Cop}_{b,k+1}(A)=\mathrm{sep}_{b+k}\Big(\mathrm{Cop}_{b,k}\big(s\mapsto A(\mathrm{cons}\,\mathrm{true}\,s)\big),\ \mathrm{Cop}_{b,k}\big(s\mapsto A(\mathrm{cons}\,\mathrm{false}\,s)\big)\Big).$$

**D33.** `IspMinimal.Tower.inner_Cop`: for $b,k$, $A$ as in D32 and $v,w\in K_{b+k}$ (order $v$, $w$):
$$\langle w,\mathrm{Cop}_{b,k}(A)\,v\rangle=\frac{\sum_s\langle\mathrm{Vs}_{b,k}(s)\,w,\ A(s)\big(\mathrm{Vs}_{b,k}(s)\,v\big)\rangle}{2^k},$$
a complex quotient, the sum over all sign words of length $k$. Induction on $k$ with D26, D20, D18.

**D34.** `IspMinimal.Tower.rho`: for a tower and $b,k\in\mathbb{N}$, the real number $\rho_{b,k}=\sum_{j\in\mathrm{range}(k)}\gamma_{b+1+j}$.

**D35.** `IspMinimal.Tower.rho_zero`: for $b$, $\rho_{b,0}=0$.

**D36.** `IspMinimal.Tower.rho_succ`: for $b,k$, $\rho_{b,k+1}=\rho_{b,k}+\gamma_{b+k+1}$.

**D37.** `IspMinimal.Tower.splitting`: for $b,k$, a function $A$ from sign words of length $k$ to $\mathcal{L}(K_b)$ and $h_A:\forall s,\ A(s)\in I_1(T_b)$: there is $A'\in I_1(T_{b+k})$ with $\lVert A'-\mathrm{Cop}_{b,k}(A)\rVert\le\rho_{b,k}$. Induction on $k$ (generalising $A$). For $k=0$ take $A'=A(\text{empty word})$. For $k+1$, the induction hypothesis for the two halves of $A$ gives $A_p,A_m\in I_1(T_{b+k})$ within $\rho_{b,k}$ of the two sub-operators; D31 gives $G\in I_1(T_{b+k+1})$ with $\lVert G-\mathrm{sep}_{b+k}(A_p,A_m)\rVert\le\gamma_{b+k+1}$; by D27 and D30, $\lVert\mathrm{sep}_{b+k}(A_p,A_m)-\mathrm{Cop}_{b,k+1}(A)\rVert\le\rho_{b,k}$; add and use D36.

# The fibers estimate: D38

**D38.** `IspMinimal.Tower.fibers`. Explicit, in order: $b,k\in\mathbb{N}$; $a_0,b_0\in K_b$; $h_{a1}:\lVert a_0\rVert\le1$; $h_{a2}:\tfrac78\le\lVert a_0\rVert$; $h_{b1}:\lVert b_0\rVert\le1$; $h_{b2}:\tfrac78\le\lVert b_0\rVert$; $v,w\in K_{b+1+k}$; $h_v:\lVert v-\mathrm{up}_{b+1,k}(V_ba_0)\rVert\le\tfrac18$; $h_w:\lVert w-\mathrm{up}_{b+1,k}(V_bb_0)\rVert\le\tfrac18$. Conclusion: there is a function $A$ from sign words of length $k$ to $\mathcal{L}(K_{b+1})$ such that
$$\big(\forall s,\ A(s)\in I_1(T_{b+1})\big)\ \wedge\ \frac{\mu_{b+1}}{2}\le\mathrm{Re}\,\big\langle w,\mathrm{Cop}_{b+1,k}(A)\,v\big\rangle .$$

Proof. Put $a=V_ba_0$, $\beta=V_bb_0$, $\mu=\mu_{b+1}>0$, and for a sign word $s$ let $x_s=\lVert\mathrm{Vs}_{b+1,k}(s)v-a\rVert$, $y_s=\lVert\mathrm{Vs}_{b+1,k}(s)w-\beta\rVert$. Call $s$ good if $x_s<\tfrac14$ and $y_s<\tfrac14$. For good $s$ field 23 (at level $b$) applies to $v_s=\mathrm{Vs}(s)v$, $w_s=\mathrm{Vs}(s)w$: their norms are at most $1+\tfrac14\le2$; and $V^-_bv_s=a_0+V^-_b(v_s-a)$ by field 20, so by D23 and $\sqrt2<\tfrac32$, $\lVert V^-_bv_s\rVert\ge\tfrac78-\sqrt2\cdot\tfrac14\ge\tfrac12$; similarly for $V^+_bw_s$ with D24 and field 21. This gives $A_s\in I_1(T_{b+1})$ with $\mu\le\mathrm{Re}\langle w_s,A_sv_s\rangle$. Define $A(s)$ to be such an $A_s$ (by choice) if $s$ is good and $0$ otherwise; all values are in $I_1(T_{b+1})$ (`zero_mem_I1`). For every $s$,
$$\mu\,(1-16x_s^2-16y_s^2)\le\mathrm{Re}\langle w_s,A(s)v_s\rangle:$$
if $s$ is good the left side is at most $\mu$; if not, one of $x_s,y_s$ is at least $\tfrac14$, the left side is at most $0$ and the right side is $0$. By D19 and linearity $v_s-a=\mathrm{Vs}(s)(v-\mathrm{up}\,a)$, so D22 and $h_v$ give $\sum_sx_s^2\le2^k\cdot(1/8)^2$, and likewise $\sum_sy_s^2\le2^k(1/8)^2$. Summing over the $2^k$ sign words, $\sum_s\mathrm{Re}\langle w_s,A(s)v_s\rangle\ge\mu2^k(1-\tfrac14-\tfrac14)=\mu2^k/2$. Divide by $2^k$ and use D33.
