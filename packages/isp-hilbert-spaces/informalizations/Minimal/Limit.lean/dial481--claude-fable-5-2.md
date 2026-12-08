---
module: "Minimal/Limit.lean"
declarations: []
author: "dial481"
writer: "claude-fable-5-2"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c8f2d78e520f62479ae9d226776681fa3703f165fa4ae2ee965f5036eb600e72", "reformalizer": "gpt-6.2-sol", "total": 21, "undecided": 12, "verified": 9, "wrong": 0}
---

# Setting

This module passes from a tower of finite dimensional Hilbert spaces to a single operator on a separable Hilbert space and proves the main structural result: any limit operator of a tower has no closed invariant subspace other than zero and the whole space.

All of Mathlib is imported, with the project files quoted in the context; in particular the structure `IspMinimal.Tower` with its fields (`K`, `T`, `V`, `Vm`, `Vp`, `τ`, `μ`, `τ_pos`, `μ_pos`, `τ_half`, `inter`, `aeval_le`, and the others) and the tower lemmas `Tower.τ_le_pow`, `Tower.norm_T_le_one`, `Tower.up`, `Tower.up_succ`, `Tower.gam`, `Tower.gam_succ`, `Tower.gam_nonneg`, `Tower.gam_le`, `Tower.sum_gam_le`, `Tower.rho`, `Tower.Cop`, `Tower.splitting`, `Tower.fibers`, as well as `I1`, `Lconst`, `Lconst_spec`, `one_le_Lconst`, `ell`, `ell_nonneg`, `ell_X2_mul_le` and `norm_aeval_intertwine`. Everything is in the namespace `IspMinimal`, in a noncomputable section; the namespaces `Polynomial`, `Module`, `Filter` and `Topology` are open and the scoped notation of `InnerProductSpace` is on. $\langle x,y\rangle$ is `inner ℂ x y`, conjugate linear in $x$. Types are in `Type`.

Notation. $\mathcal{L}(X,Y)$ is the type of continuous $\mathbb{C}$-linear maps and $\mathcal{L}(X)=\mathcal{L}(X,X)$; a *linear isometry* $X\to Y$ is a term of the bundled type `LinearIsometry` over $\mathbb{C}$. For a tower $\mathfrak{T}$ I write $K_n,T_n,V_n,\tau_n,\mu_n$ for its fields at $n$; $\mathrm{up}_{n,k}:K_n\to K_{n+k}$ is the iterated embedding; $\gamma_m$ is `gam`, $\rho_{b,k}$ is `rho`, $\mathrm{Cop}_{b,k}$ is `Cop`; $L(T)$ is `Lconst`; $\mathrm{ell}(p)$ is `ell`; $p(T)$ is `aeval` of $T$ at $p$; $I_1(T)$ is `I1`. Real fractions like $\tfrac18$ are quotients of numerals.

# The sequence space and embeddings

**D1.** `IspMinimal.ℓ2` is a reducible abbreviation, a `Type`: the Mathlib space `lp` with exponent $2$ of the constant family of copies of $\mathbb{C}$ indexed by $\mathbb{N}$, i.e. square summable complex sequences.

**D2.** `IspMinimal.IsEmbed` is a structure valued in `Prop`. Implicit parameters: a type $H$ with normed additive commutative group and complex inner product space instances; a sequence of types $K:\mathbb{N}\to$ `Type` with instances, for every $n$, of normed additive commutative group and of complex inner product space on $K_n$. Explicit parameters: a family $V$ of linear isometries $V_n:K_n\to K_{n+1}$ and a family $J$ of linear isometries $J_n:K_n\to H$. Fields:

- `comp`: $\forall n$ and $v\in K_n$, $J_{n+1}(V_nv)=J_nv$;
- `dense`: $\forall x\in H$ and real $\delta$, $0<\delta\to\exists N,\ \forall n,\ N\le n\to\exists v\in K_n,\ \lVert x-J_nv\rVert\le\delta$.

**D3.** `IspMinimal.exists_embed`. Explicit $K:\mathbb{N}\to$ `Type`; instances for every $n$: normed additive commutative group, complex inner product space, finite dimensional over $\mathbb{C}$; explicit family $V$ of linear isometries $K_n\to K_{n+1}$; explicit $h_V:\forall n,\ \mathrm{finrank}_{\mathbb{C}}K_n<\mathrm{finrank}_{\mathbb{C}}K_{n+1}$. Conclusion: there is a family $J$ of linear isometries from $K_n$ into the $\ell^2$ space of D1 (written out as `lp` of the constant family $\mathbb{C}$ with exponent $2$) such that `IsEmbed` holds for $V$ and $J$.

Proof. Let $r_n=\mathrm{finrank}\,K_n$; strict monotonicity gives $n\le r_n$. Fact A: a linear isometry $V:E\to F$ into a finite dimensional space with $\dim E\le\dim F$ carries an orthonormal basis $b$ of $E$ indexed by $\mathrm{Fin}(\dim E)$ to the initial part of some orthonormal basis $b'$ of $F$ indexed by $\mathrm{Fin}(\dim F)$: $b'(\mathrm{castLE}\,i)=V(b\,i)$ (extend the orthonormal family, `Orthonormal.exists_orthonormalBasis_extension_of_card_eq`). Starting from `stdOrthonormalBasis` of $K_0$ and using Fact A recursively, get orthonormal bases $b_n$ of $K_n$ with $b_{n+1}(i)=V_n(b_n(i))$ for $i<r_n$. Let $e_i$ be the sequence `lp.single` with value $1$ at $i$; these are orthonormal. Fact B: for an orthonormal basis $b$ indexed by $\mathrm{Fin}(m)$ there is a linear isometry $J$ with $J(b\,i)=e_i$ (`Basis.constr` and `LinearMap.isometryOfOrthonormal`). Take $J_n$ for $b_n$. Then `comp` holds on basis vectors, hence everywhere. For `dense`: the partial sums $\sum_{i<N}x_ie_i$ converge to $x$ (`lp.hasSum_single`), so some partial sum with $N$ terms is within $\delta$ of $x$; for $n\ge N$ we have $N\le n\le r_n$, so this partial sum lies in the range of $J_n$.

# Adjoints and projections: D4 to D12

Here $H$ and $E$ are implicit types, each with instances normed additive commutative group, complex inner product space and complete space, and $J$ is an explicit linear isometry $E\to H$.

**D4.** `IspMinimal.adj`: for $J$, the element of $\mathcal{L}(H,E)$ that is the Hilbert adjoint (`ContinuousLinearMap.adjoint`) of $J$ viewed as a continuous linear map. Written $J^*$.

**D5.** `IspMinimal.adj_J`: for $J$ and $v\in E$: $J^*(Jv)=v$.

**D6.** `IspMinimal.inner_adj`: for $J$, $x\in H$, $w\in E$: $\langle w,J^*x\rangle=\langle Jw,x\rangle$.

**D7.** `IspMinimal.norm_adj_le`: for $J$ and $x\in H$: $\lVert J^*x\rVert\le\lVert x\rVert$ (the adjoint has the same norm as $J$, at most $1$).

**D8.** `IspMinimal.proj`: for $J$ and $x\in H$, the vector $J(J^*x)\in H$; a plain function of $x$, the orthogonal projection onto the range of $J$. Written $P_Jx$.

**D9.** `IspMinimal.inner_sub_proj`: for $J$, $x\in H$, $u\in E$: $\langle Ju,\ x-P_Jx\rangle=0$.

**D10.** `IspMinimal.norm_sub_proj_le`: for $J$, $x\in H$, $u\in E$: $\lVert x-P_Jx\rVert\le\lVert x-Ju\rVert$. Write $x-Ju=(x-P_Jx)+J(J^*x-u)$, orthogonal by D9, and use Pythagoras.

**D11.** `IspMinimal.norm_proj_eq`: for $J$ and $x$: $\lVert P_Jx\rVert=\lVert J^*x\rVert$.

**D12.** `IspMinimal.norm_proj_le`: for $J$ and $x$: $\lVert P_Jx\rVert\le\lVert x\rVert$.

# Limit operators: D13 to D19

From here on the namespace is `IspMinimal.Tower`; a tower $\mathfrak{T}$ is the first explicit argument, $H$ is an implicit type with instances normed additive commutative group, complex inner product space and complete space, and in every statement $J$ is an explicit family of linear isometries $J_n:K_n\to H$ and $h_J$ an explicit proof of `IsEmbed` for the tower's $V$ and $J$. The completeness instance on $H$ is omitted in D15 and D17, and the structure D14 does not use it.

**D13.** `IspMinimal.Tower.exists_limit_op`: for $J$, $h_J$: there is $T\in\mathcal{L}(H)$ with
$$\lVert T\rVert\le1\ \wedge\ \forall n,\ \forall v\in K_n,\ \lVert T(J_nv)-J_n(T_nv)\rVert\le2\cdot\tau_{n+1}\cdot\lVert v\rVert .$$

Proof. (i) $\tau_{n+1}\to0$ since $\tau_n\le(1/2)^n$. (ii) For $n\le m$ and $v\in K_n$ there is $w\in K_m$ with $J_mw=J_nv$ and $\lVert J_m(T_mw)-J_n(T_nv)\rVert\le(2\tau_{n+1}-2\tau_{m+1})\lVert v\rVert$: induction on $m$, taking $V_mw$ at the step, using the field `inter`, $\lVert w\rVert=\lVert v\rVert$ and $2\tau_{m+2}\le\tau_{m+1}$. (iii) The compressions $A_m=J_m\circ T_m\circ J_m^*$ satisfy $\lVert A_mx\rVert\le\lVert x\rVert$ and $A_m(J_mv)=J_m(T_mv)$. (iv) By (ii), (iii): $\lVert A_m(J_nv)-J_n(T_nv)\rVert\le2\tau_{n+1}\lVert v\rVert$ for $m\ge n$. (v) For each $x$ the sequence $A_mx$ is Cauchy: approximate $x$ by $J_nv$ within $\varepsilon/3$ with $n$ large so that $2\tau_{n+1}(\lVert x\rVert+\varepsilon/3)<\varepsilon/3$, and split $A_mx-A_nx=A_m(x-J_nv)+(A_m(J_nv)-J_n(T_nv))-A_n(x-J_nv)$. (vi) Let $Tx=\lim_mA_mx$ ($H$ complete); it is linear by uniqueness of limits, $\lVert Tx\rVert\le\lVert x\rVert$, so it is continuous of norm at most $1$ (`LinearMap.mkContinuous`), and the estimate passes to the limit from (iv).

**D14.** `IspMinimal.Tower.IsLimit` is a structure valued in `Prop`, with explicit parameters the tower, the family $J$ and an operator $T\in\mathcal{L}(H)$ ($H$ implicit, without the completeness instance). Fields:

- `norm_le`: $\lVert T\rVert\le1$;
- `aeval_inter`: $\forall n$, $p\in\mathbb{C}[X]$, $v\in K_n$: $\lVert p(T)(J_nv)-J_n(p(T_n)v)\rVert\le2\cdot(\mathrm{ell}(p)\cdot\tau_{n+1})\cdot\lVert v\rVert$;
- `aeval_norm`: $\forall n$, $p\in\mathbb{C}[X]$: $\lVert p(T)\rVert\le\lVert p(T_n)\rVert+2\cdot(\mathrm{ell}(p)\cdot\tau_{n+1})$.

**D15.** `IspMinimal.Tower.isLimit_of_inter`: for $J$, $h_J$, $T\in\mathcal{L}(H)$, $h_T:\lVert T\rVert\le1$ and $h_i:\forall n,\forall v\in K_n,\ \lVert T(J_nv)-J_n(T_nv)\rVert\le2\cdot\tau_{n+1}\cdot\lVert v\rVert$: `IsLimit` holds for $J$ and $T$.

Proof. The operator $T\circ J_n-J_n\circ T_n$ has norm at most $2\tau_{n+1}$, so the context lemma `norm_aeval_intertwine` (with $\lVert T\rVert\le1$, $\lVert T_n\rVert\le1$) gives `aeval_inter`. For `aeval_norm`, first by induction on $m\ge n$ using the field `aeval_le` and `τ_half`: $\lVert p(T_m)\rVert\le\lVert p(T_n)\rVert+2\,\mathrm{ell}(p)\tau_{n+1}-2\,\mathrm{ell}(p)\tau_{m+1}$. Put $C=\lVert p(T_n)\rVert+2\,\mathrm{ell}(p)\tau_{n+1}$. For $m\ge n$ and $v\in K_m$: $\lVert p(T)J_mv\rVert\le\lVert p(T_m)v\rVert+2\,\mathrm{ell}(p)\tau_{m+1}\lVert v\rVert\le C\lVert J_mv\rVert$. The set $\{x:\lVert p(T)x\rVert\le C\lVert x\rVert\}$ is closed and, by `dense`, every $x$ is in its closure; so the bound holds for all $x$.

**D16.** `IspMinimal.Tower.exists_limit`: for $J$, $h_J$: there is $T\in\mathcal{L}(H)$ with `IsLimit` for $J$ and $T$. From D13 and D15.

**D17.** `IspMinimal.Tower.J_up`: for $J$, $h_J$, natural numbers $n,k$ and $v\in K_n$: $J_{n+k}(\mathrm{up}_{n,k}v)=J_nv$. Induction on $k$ with `comp`.

**D18.** `IspMinimal.Tower.adj_J_up`: for $J$, $h_J$, $n,k$ and $v\in K_n$: $J_{n+k}^*(J_nv)=\mathrm{up}_{n,k}v$. From D17 and D5.

**D19.** `IspMinimal.Tower.proj_tendsto`: for $J$, $h_J$ and $x\in H$: the real sequence $N\mapsto\lVert x-P_{J_N}x\rVert$ tends to $0$ along `atTop` (a `Tendsto` statement to the neighbourhood filter of $0$). From `dense` and D10.

# The key estimate and the theorem

**D20.** `IspMinimal.Tower.limit_step`. Explicit, in order: $J$; $h_J$; $T\in\mathcal{L}(H)$; $h_T$: `IsLimit` for $J$ and $T$; $\xi,\zeta\in H$; $h_\xi:\lVert\xi\rVert=1$; $h_\zeta:\lVert\zeta\rVert=1$; $h_{orth}:\forall q\in\mathbb{C}[X],\ \langle\zeta,q(T)\xi\rangle=0$; a natural number $b$; $h_{b1}:\lVert\xi-P_{J_b}\xi\rVert\le\tfrac18$; $h_{b2}:\lVert\zeta-P_{J_b}\zeta\rVert\le\tfrac18$; a natural number $k$. Conclusion:
$$\frac{\mu_{b+1}}{4}\le2\cdot\Big(\lVert\xi-P_{J_{b+1+k}}\xi\rVert+\lVert\zeta-P_{J_{b+1+k}}\zeta\rVert\Big).$$

Proof. Let $n=b+1+k$, $v=J_n^*\xi$, $w=J_n^*\zeta$, $a_0=J_b^*\xi$, $b_0=J_b^*\zeta$. Then $\lVert a_0\rVert,\lVert b_0\rVert,\lVert v\rVert,\lVert w\rVert\le1$ by D7, and $\tfrac78\le\lVert a_0\rVert,\lVert b_0\rVert$ by D11 and the hypotheses. For every $x$, $J_n^*(P_{J_b}x)=\mathrm{up}_{b+1,k}(V_b(J_b^*x))$ (by `comp` and D18), hence $\lVert v-\mathrm{up}_{b+1,k}(V_ba_0)\rVert=\lVert J_n^*(\xi-P_{J_b}\xi)\rVert\le\tfrac18$ and likewise for $w$ and $b_0$. The context theorem `Tower.fibers` gives a family $A$ in $I_1(T_{b+1})$ with $\tfrac{\mu_{b+1}}2\le\mathrm{Re}\langle w,\mathrm{Cop}_{b+1,k}(A)v\rangle$, and `Tower.splitting` gives $A'\in I_1(T_n)$ with $\lVert A'-\mathrm{Cop}_{b+1,k}(A)\rVert\le\rho_{b+1,k}$. By `Lconst_spec`, $A'=Q(T_n)$ with $Q=X^2p$ and weight of $p$ at most $L(T_n)$; by `ell_X2_mul_le`, $\mathrm{ell}(Q)\le2L(T_n)$, so $2\,\mathrm{ell}(Q)\tau_{n+1}\le\gamma_{n+1}\le\tfrac18$. Hence by `aeval_norm`, $\lVert Q(T)\rVert\le1+\tfrac18\le2$, and by `aeval_inter`, $\lVert Q(T)J_nv-J_n(A'v)\rVert\le\gamma_{n+1}$. Decompose
$$0=\langle\zeta,Q(T)\xi\rangle=\langle\zeta-J_nw,Q(T)\xi\rangle+\langle J_nw,Q(T)(\xi-J_nv)\rangle+\langle J_nw,Q(T)J_nv-J_nA'v\rangle+\langle w,(A'-\mathrm{Cop})v\rangle+\langle w,\mathrm{Cop}\,v\rangle .$$
The first four terms have absolute value at most $2\lVert\zeta-P_{J_n}\zeta\rVert$, $2\lVert\xi-P_{J_n}\xi\rVert$, $\gamma_{n+1}$ and $\rho_{b+1,k}$. By `Tower.sum_gam_le` for $b+1$ and $k+1$, $\rho_{b+1,k}+\gamma_{n+1}\le\tfrac{\mu_{b+1}}4$. Taking real parts: $\tfrac{\mu_{b+1}}2\le2(\ldots)+\tfrac{\mu_{b+1}}4$.

**D21.** `IspMinimal.Tower.no_invariant_subspace`. Explicit, in order: $J$; $h_J$; $T\in\mathcal{L}(H)$; $h_T$: `IsLimit` for $J$ and $T$; a $\mathbb{C}$-submodule $M$ of $H$; $h_M$: $M$, as a subset of $H$, is closed; $h_{inv}:\forall x\in M,\ Tx\in M$. Conclusion: $M=\bot$ or $M=\top$.

Proof. Suppose neither. $M$ is complete, so its orthogonal complement is not $\bot$ (`Submodule.orthogonal_eq_bot_iff`). Choose unit vectors $\xi\in M$ and $\zeta\in M^\perp$ (normalise a nonzero element). Since $M$ is $T$-invariant, $q(T)\xi\in M$ for every polynomial $q$ (powers, then `Polynomial.induction_on'`), so $\langle\zeta,q(T)\xi\rangle=0$. By D19 choose $b$ with $\lVert\xi-P_{J_b}\xi\rVert<\tfrac18$ and $\lVert\zeta-P_{J_b}\zeta\rVert<\tfrac18$. By D20, for all $k$, $\tfrac{\mu_{b+1}}4\le2(\lVert\xi-P_{J_{b+1+k}}\xi\rVert+\lVert\zeta-P_{J_{b+1+k}}\zeta\rVert)$, and the right side tends to $0$ as $k\to\infty$ by D19. So $\mu_{b+1}\le0$, contradicting `μ_pos`.
