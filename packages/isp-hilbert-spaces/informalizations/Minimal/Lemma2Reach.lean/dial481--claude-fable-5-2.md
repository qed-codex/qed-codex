---
module: "Minimal/Lemma2Reach.lean"
declarations: []
author: "dial481"
writer: "claude-fable-5-2"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3c32930b28c5b11c25bc83dbccb36165edb802a3af33678881351b6f20144b78", "reformalizer": "gpt-6.2-sol", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

This short module contains the two "reaching" statements used for the second lemma of the construction: a qualitative one on the Hilbert sum $P_d(K)$, and an abstract compactness argument turning qualitative reachability into a uniform quantitative bound.

All of Mathlib is imported, together with the earlier project files quoted in the context. From them we use: the Hilbert sum `IspMinimal.Pw` of $d+1$ copies of $K$, with slots $\xi_t$ for $t \in I_d = \mathrm{Fin}(d+1)$, first slot $0$ and last slot $\ell$ (`Fin.last d`); the slot injection `IspMinimal.sing`, written $[v]_t$; the operator `IspMinimal.yOp`, written $Y_{T,u,\eta}$; the predicate `IspMinimal.IsBlock`; the set `IspMinimal.Alg2`, where $\mathrm{Alg2}(t)$ consists of all operators $(X^2 f)(t)$ with $f \in \mathbb{C}[X]$; and the set `IspMinimal.I1`, where $I_1(t)$ consists of the members of $\mathrm{Alg2}(t)$ of operator norm at most $1$. The context lemmas used are `IspMinimal.IsBlock.reach`, `IspMinimal.yOp_pow_apply_zero`, `IspMinimal.yOp_pow_sing_last`, `IspMinimal.inner_sing` and `IspMinimal.smul_mem_Alg2`.

Everything is in the namespace `IspMinimal`, in a noncomputable section, with `Polynomial` and `Module` open and the scoped notation of `InnerProductSpace` enabled: $\langle x, y\rangle$ is the complex inner product `inner ℂ x y`, conjugate linear in the first argument. $\mathcal{L}(X, Y)$ denotes continuous $\mathbb{C}$-linear maps and $\mathcal{L}(X) = \mathcal{L}(X, X)$, with composition as product. All types are in the lowest universe `Type`. Membership binders such as "there is $A \in \mathrm{Alg2}(S)$ with ..." are the usual bounded existential (an existential over $A$ of a conjunction).

# The qualitative statement

**D1.** `IspMinimal.qual_reach`. Implicit: a type $K$ with instances making it a normed additive commutative group, a complex inner product space, and finite dimensional over $\mathbb{C}$; and an implicit natural number $d$. Explicit arguments, in this order:

- $T \in \mathcal{L}(K)$ and a natural number $q$;
- $h_{T0} : T^q = 0$;
- $h_q : 1 \le q$;
- $h_d : 2\cdot q \le d$;
- a family of scalars $u : I_d \to \mathbb{C}$;
- two complex numbers $\eta$ and $\varepsilon$ (in this order);
- an operator $S \in \mathcal{L}(P_d(K))$;
- $h_B$: the block predicate holds for $S$ with size $q\cdot(d+1)$;
- $h_{pow} : S^q = \varepsilon\cdot Y_{T,u,\eta}$ (scalar multiple of the `yOp` operator);
- two vectors $\xi$ and $\zeta$ of $P_d(K)$ (in this order);
- $h_\xi : \xi_0 \neq 0$, the first slot of $\xi$ is nonzero;
- $h_\zeta : \zeta_\ell \neq 0$, the last slot of $\zeta$ is nonzero.

Conclusion: there is $A \in \mathrm{Alg2}(S)$ such that $\langle \zeta, A\xi\rangle \neq 0$.

Proof. Put $k = q\cdot q$. From $h_{pow}$, `pow_mul` and `smul_pow`: $S^{k} = \varepsilon^q\cdot Y^q$. From $h_d$ and $h_q$, by nonlinear arithmetic, $2k+1 \le q(d+1)$. Apply `IsBlock.reach` to $h_B$ with this $k$, the vector $\xi$ and the target $v = [\zeta_\ell]_\ell$. Its two hypotheses hold: (a) no $w$ has $S^kw = \xi$, because the slot $0$ of $S^kw = \varepsilon^q\cdot Y^qw$ vanishes by `yOp_pow_apply_zero` and $h_{T0}$, contradicting $h_\xi$; (b) $S^kv = \varepsilon^q\cdot Y^q[\zeta_\ell]_\ell = 0$ by `yOp_pow_sing_last`. We get $A \in \mathrm{Alg2}(S)$ with $A\xi = [\zeta_\ell]_\ell$. Then by `inner_sing`, $\langle\zeta, A\xi\rangle = \langle\zeta_\ell,\zeta_\ell\rangle$, which is nonzero since $\zeta_\ell\neq0$ (`inner_self_eq_zero`).

# From qualitative to quantitative

**D2.** `IspMinimal.reach_of_qual`. Implicit: two types $E$ and $F$. Instance arguments, in order: $E$ is a normed additive commutative group, a complex inner product space, and finite dimensional over $\mathbb{C}$; $F$ is a normed additive commutative group and a normed space over $\mathbb{C}$ (no inner product on $F$). Explicit arguments: $T \in \mathcal{L}(E)$; two maps $P_m, P_p \in \mathcal{L}(E, F)$ (in this order); and the hypothesis

$$h:\quad \forall\, \xi\ \eta \in E,\quad P_m\xi \neq 0 \;\to\; P_p\eta \neq 0 \;\to\; \exists\, S \in \mathrm{Alg2}(T),\ \langle \eta, S\xi\rangle \neq 0 .$$

Conclusion:

$$\exists\, \mu \in \mathbb{R},\quad 0 < \mu \ \wedge\ \forall\, \xi\ \eta \in E,\ \lVert\xi\rVert \le 2 \to \lVert\eta\rVert \le 2 \to \tfrac12 \le \lVert P_m\xi\rVert \to \tfrac12 \le \lVert P_p\eta\rVert \to \exists\, S \in I_1(T),\ \mu \le \mathrm{Re}\,\langle\eta, S\xi\rangle .$$

Here $\tfrac12$ is the real quotient of $1$ by $2$, the four hypotheses are curried implications in the displayed order, and the real part is taken of the complex inner product.

Proof. First a rescaling fact (a private lemma in the source): if $S \in \mathrm{Alg2}(T)$ and $w = \langle\eta, S\xi\rangle \neq 0$, then there is $S' \in I_1(T)$ with $0 < \mathrm{Re}\,\langle\eta, S'\xi\rangle$. Indeed $\lVert w\rVert > 0$ and $\lVert S\rVert > 0$ (if $S = 0$ then $w = 0$). Take $S' = c\cdot S$ with $c = (\lVert w\rVert\lVert S\rVert)^{-1}\,\overline{w}$, the real factor coerced to $\mathbb{C}$. Then $S' \in \mathrm{Alg2}(T)$ by `smul_mem_Alg2`, $\lVert S'\rVert = (\lVert w\rVert\lVert S\rVert)^{-1}\lVert w\rVert\lVert S\rVert = 1$, and $\langle\eta, S'\xi\rangle = c\,w = (\lVert w\rVert\lVert S\rVert)^{-1}\lVert w\rVert^2$ (`Complex.conj_mul'`), a positive real number.

Now the compactness argument. $E$ is a proper space (`FiniteDimensional.proper`). In $E\times E$ let
$$A = \big(\bar B(0,2)\times\bar B(0,2)\big)\cap\{z : \tfrac12\le\lVert P_mz_1\rVert\}\cap\{z : \tfrac12\le\lVert P_pz_2\rVert\}.$$
It is compact: a product of closed balls is compact and the other two sets are closed by continuity. For $n\in\mathbb{N}$ let
$$U_n = \{z\in E\times E : \exists S\in I_1(T),\ \tfrac{1}{n+1} < \mathrm{Re}\,\langle z_2, Sz_1\rangle\}.$$
Each $U_n$ is open, being a union over $S$ of sets defined by a strict inequality between continuous functions. The sequence is monotone since $\tfrac{1}{n+1}\le\tfrac{1}{m+1}$ for $m\le n$ (`Nat.one_div_le_one_div`). The $U_n$ cover $A$: for $z\in A$ we have $P_mz_1\neq0$ and $P_pz_2\neq0$ (their norms are at least $\tfrac12$), so $h$ gives $S\in\mathrm{Alg2}(T)$ with nonzero inner product, the rescaling fact gives $S'\in I_1(T)$ with positive real part, and `exists_nat_one_div_lt` gives $n$ with $\tfrac1{n+1}$ below it. By compactness and directedness (`IsCompact.elim_directed_cover` with `Monotone.directed_le`) a single $U_n$ contains $A$. Take $\mu = \tfrac{1}{n+1} > 0$ (`Nat.one_div_pos_of_nat`). Given $\xi,\eta$ satisfying the four bounds, the pair $(\xi,\eta)$ lies in $A$, hence in $U_n$, which yields $S\in I_1(T)$ with $\mu < \mathrm{Re}\,\langle\eta,S\xi\rangle$, in particular $\mu\le$ it.
