---
module: "Minimal/Lemma2.lean"
declarations: []
author: "dial481"
writer: "claude-fable-5-2"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2ff4f27e7a5ca5b5eae73574446e0a6ed33c616303aed440d1e6443d538eb344", "reformalizer": "gpt-6.2-sol", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

This module assembles the second lemma of the construction: a nilpotent Jordan block $t$ of norm less than one on a finite dimensional Hilbert space $K$ can be replaced by a Jordan block $S$ on a Hilbert sum $P_d(K)$ of $d+1$ copies of $K$, close to the amplification of $t$, such that the unit part of the ideal of $S$ both "reaches" from the first slot to the last slot with a uniform lower bound and approximates all two-corner operators built from the unit part of the ideal of $t$.

All of Mathlib is imported, with the earlier project files quoted in the context. Everything is in the namespace `IspMinimal`, in a noncomputable section, with `Polynomial` and `Module` open and the scoped `InnerProductSpace` notation enabled, so $\langle x, y\rangle$ is `inner ℂ x y`, conjugate linear in the first argument. Types are in the lowest universe `Type`.

Notation from the context. $\mathcal{L}(X, Y)$ is the space of continuous $\mathbb{C}$-linear maps and $\mathcal{L}(X) = \mathcal{L}(X,X)$, with operator norm and composition as product. $P_d(K)$ is `Pw` applied to $d$ and $K$; $\hat t = \mathrm{lift}_d\,t \in \mathcal{L}(P_d(K))$ acts by $t$ in each slot. $V_- $ and $V_+$ are `Vminus` and `Vplus` for $d$ and $K$, elements of $\mathcal{L}(P_d(K), K)$ equal to $\sqrt2$ times the first, respectively last, slot projection. `sq2` is the complex number $\sqrt2$. `IsBlock` is the Jordan block predicate, $I_1(T)$ is the set `I1` (elements of the ideal `Alg2` of $T$ with norm at most one), `sepOp` for $d$, $A_p$, $A_m$ is the operator acting by $A_p$ on the last slot, by $A_m$ on slot $0$ and by zero elsewhere, and `Lconst` of $t$ is the real constant $L(t)$ chosen in the context.

# The two statements

**D1.** `IspMinimal.sq2_ne_zero`. No arguments. The complex number `sq2` is not zero: $\sqrt2 \neq 0$ in $\mathbb{C}$. Proof: unfold it as the coercion of the positive real $\sqrt2$ and use `Complex.ofReal_ne_zero`.

**D2.** `IspMinimal.lemma2`. Implicit: a type $K$ with instances making it a normed additive commutative group, a complex inner product space, and finite dimensional over $\mathbb{C}$. Explicit arguments, in order:

- $t \in \mathcal{L}(K)$;
- a natural number $q$;
- $h_t$: the block predicate `IsBlock` holds for $t$ and $q$;
- $h_q : 1 \le q$;
- a real number $\tau$;
- $h_\tau : 0 < \tau$;
- $h_n : \lVert t\rVert + \tau \le 1$.

Conclusion. There exists a natural number $d$ such that $2 \le d$ and there exist an operator $S \in \mathcal{L}(P_d(K))$ and a real number $\mu$ (one existential with these two binders, after the conjunct $2 \le d$) such that the following six conditions hold, joined by right nested conjunctions in this order:

1. $0 < \mu$;
2. `IsBlock` holds for $S$ with size $q\cdot(d+1)$;
3. $\lVert S - \hat t\rVert \le \tau$;
4. $\lVert S\rVert \le 1$;
5. for all $v, w \in P_d(K)$: if $\lVert v\rVert \le 2$, and $\lVert w\rVert \le 2$, and $\tfrac12 \le \lVert V_-v\rVert$, and $\tfrac12 \le \lVert V_+w\rVert$ (four curried implications in this order, $\tfrac12$ being the real quotient of $1$ by $2$), then there is $A \in I_1(S)$ with $\mu \le \mathrm{Re}\,\langle w, A v\rangle$;
6. for all $A_p, A_m \in \mathcal{L}(K)$: if $A_p \in I_1(t)$ and $A_m \in I_1(t)$ (curried), then there is $G \in I_1(S)$ with
$$\lVert G - \mathrm{sepOp}_d\,A_p\,A_m\rVert \le 24\cdot L(t)\cdot\tau .$$

In symbols:
$$\exists d,\ 2\le d\ \wedge\ \exists S\ \mu,\ 0<\mu\ \wedge\ \mathrm{IsBlock}\,S\,(q(d+1))\ \wedge\ \lVert S-\hat t\rVert\le\tau\ \wedge\ \lVert S\rVert\le1\ \wedge\ (5)\ \wedge\ (6).$$

Proof. From $h_n$ and nonnegativity of norms, $\lVert t\rVert \le 1$ and $\tau \le 1$.

Step 1, multipliers. The context lemma `exists_multipliers` applied to $q$, $\tau$, $h_\tau$ gives $d$ with $2q \le d$ and $1 \le d$, and scalars $u : \mathrm{Fin}(d+1) \to \mathbb{C}$ with $u_0 = -1$, $u_\ell = 1$ at the last index, $\lVert u_j\rVert \le \tau$ at all other indices, and $X^q$ dividing $\prod_j(1 - C(u_j)X) - 1$.

Step 2, the perturbation. Take $\eta = \tau$ viewed as a complex number; it is nonzero and has norm at most $\tau$. The context lemma `exists_S` (for $t$, $q$, $h_t$, $h_q$, $u$, the divisibility, $\eta$) gives $R \in \mathcal{L}(P_d(K))$ such that for every nonzero $\varepsilon$ the operator $\hat t + \varepsilon\cdot R$ is a block of size $q(d+1)$ whose $q$-th power is $\varepsilon\cdot Y_{t,u,\eta}$ (the `yOp` operator).

Step 3, choice of $\varepsilon$. A private auxiliary fact in the source: for any operator $R$ on a normed complex space and any real $\sigma > 0$ there is a nonzero complex $\varepsilon$ with $\lVert\varepsilon\cdot R\rVert \le \sigma$; take the real number $\sigma/(\lVert R\rVert+1)$, which is positive, and bound $\tfrac{\sigma}{\lVert R\rVert+1}\lVert R\rVert \le \sigma$. Apply it with $\sigma = \tau$ and set $S = \hat t + \varepsilon\cdot R$. Then $S - \hat t = \varepsilon\cdot R$, so condition 3 holds; condition 2 is from Step 2; and $\lVert S\rVert \le \lVert\hat t\rVert + \lVert S - \hat t\rVert \le \lVert t\rVert + \tau \le 1$ by `norm_lift_le`, which is condition 4.

Step 4, qualitative reach. For $\xi, \zeta \in P_d(K)$ with $V_-\xi \neq 0$ and $V_+\zeta \neq 0$ the first slot of $\xi$ and the last slot of $\zeta$ are nonzero (`Vminus_apply`, `Vplus_apply`), so the context lemma `qual_reach` (with $t^q = 0$ from `IsBlock.pow_eq_zero`, $h_q$, $2q \le d$, $u$, $\eta$, $\varepsilon$, $S$ and the two facts of Step 2) gives $A$ in the ideal `Alg2` of $S$ with $\langle\zeta, A\xi\rangle \neq 0$.

Step 5, quantitative reach. The context lemma `reach_of_qual` applied to $S$, $P_m = V_-$, $P_p = V_+$ and Step 4 gives $\mu > 0$ satisfying condition 5 verbatim.

Step 6, splitting. Condition 6 is the context lemma `split` applied with $1 \le d$, $t$, $\lVert t\rVert \le 1$, $u$ and its three properties, $\tau \le 1$, $\eta$, $S$, conditions 3 and 4, $h_q$, $\varepsilon \neq 0$, the power identity, the constant $L(t)$ with `Lconst_spec`, and $A_p$, $A_m$.

Finally $2 \le d$ follows from $2q \le d$ and $1 \le q$.
