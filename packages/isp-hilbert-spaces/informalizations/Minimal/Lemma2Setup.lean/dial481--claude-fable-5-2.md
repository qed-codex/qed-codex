---
module: "Minimal/Lemma2Setup.lean"
declarations: []
author: "dial481"
writer: "claude-fable-5-2"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c4714780330c4036a6a61e821ddd3cb3b5bd0efaba60ac2fe2dd60e5ba185391", "reformalizer": "gpt-6.2-sol", "total": 13, "undecided": 1, "verified": 12, "wrong": 0}
---

# Setting

This module prepares the perturbation step of the construction: on the Hilbert sum $P_d(K)$ of $d+1$ copies of a finite dimensional space $K$ it introduces a "diagonal plus weighted shift" operator $Y$, proves that $Y$ commutes with the amplification of a nilpotent $T$ and is itself nilpotent, and then shows that the amplification of a single nilpotent Jordan block can be perturbed by $\varepsilon R$ into a single Jordan block on the whole sum whose $q$-th power is $\varepsilon Y$.

All of Mathlib is imported. The module also relies on the earlier project declarations reproduced in the context: the slot calculus `IspMinimal.Pw`, `IspMinimal.prj`, `IspMinimal.sing`, `IspMinimal.coord`, `IspMinimal.lift`, `IspMinimal.shift` with their evaluation lemmas, `IspMinimal.finrank_Pw`, and the block predicate `IspMinimal.IsBlock` with `IspMinimal.IsBlock.pow_eq_zero`, `IspMinimal.IsBlock.finrank_eq`, `IspMinimal.span_pow_of_cyclic` and `IspMinimal.isBlock_of_cyclic`. Everything is stated in the namespace `IspMinimal`, in a noncomputable section, with the namespaces `Polynomial` and `Module` open (so $X$, $C$, `aeval`, `finrank` are unqualified and $\mathbb{C}[X]$ is the polynomial ring) and the scoped notation of `InnerProductSpace` enabled.

Notation. $I_d = \mathrm{Fin}(d+1)$ is the slot index type, $0$ its first and $\ell$ its last element (`Fin.last d`). $\mathcal{L}(X)$ is the algebra of continuous $\mathbb{C}$-linear endomorphisms of $X$, with composition as product. $P_d(K)$ is the $L^2$ sum given by the context's `Pw` applied to $d$ and $K$, and an element $\xi$ has slots $\xi_t$. $\hat T = \mathrm{lift}_d\,T$ is the operator acting by $T$ in every slot, $\mathrm{sh}$ is the slot shift ($(\mathrm{sh}\,\xi)_0 = 0$, $(\mathrm{sh}\,\xi)_{s+1} = \xi_s$), and $[v]_t = \mathrm{sing}_t\,v$ is $v$ placed in slot $t$. All types called $A$, $E$, $K$ live in the lowest universe `Type`.

Variables. D1, D6 and D12 are stated outside every variable block and carry their own binders. D2 to D5 and D7 to D11 are stated with implicit $K$, instances making $K$ a normed additive commutative group and a complex inner product space, and an implicit natural number $d$. D13 has these same variables plus the instance that $K$ is finite dimensional over $\mathbb{C}$. The source proves several private auxiliary lemmas; they are not targets and I describe them as numbered Facts inside the proofs.

# The flag product and the operator Y: D1 to D5

**D1.** `IspMinimal.flagProd` is a definition by recursion. Implicit: a type $A$ with instance arguments making it a ring and a $\mathbb{C}$-algebra (`Ring A`, then `Algebra ℂ A`). Explicit: two elements $\Phi$ and $T$ of $A$ (in this order) and a sequence $w : \mathbb{N} \to \mathbb{C}$. The result is a function $\mathbb{N} \to A$, defined by structural recursion on its natural number argument:
$$\mathrm{flagProd}(\Phi,T,w)(0) = 1, \qquad \mathrm{flagProd}(\Phi,T,w)(k+1) = (\Phi - w_k \cdot T)\cdot \mathrm{flagProd}(\Phi,T,w)(k),$$
where $w_k \cdot T$ is scalar multiplication and the new factor multiplies on the left. So the value at $n$ is $(\Phi - w_{n-1}T)\cdots(\Phi - w_0T)$.

**D2.** `IspMinimal.yDiag` takes explicit $T \in \mathcal{L}(K)$ and a family of scalars $u : I_d \to \mathbb{C}$ and returns the element of $\mathcal{L}(P_d(K))$ obtained by applying the context's `coord` to the family $t \mapsto u_t \cdot T$. It acts in slot $t$ by $u_t T$.

**D3.** `IspMinimal.yOp` takes explicit $T \in \mathcal{L}(K)$, $u : I_d \to \mathbb{C}$ and $\eta \in \mathbb{C}$ and returns, in $\mathcal{L}(P_d(K))$, the sum of the D2 operator for $T, u$ and the scalar multiple $\eta \cdot \mathrm{sh}$ of the shift on $P_d(K)$ (the context's `shift` with arguments $d$ and $K$), diagonal part as the left summand. I write $Y = Y_{T,u,\eta}$.

**D4.** `IspMinimal.yDiag_apply`, a simp lemma, true by reflexivity. For explicit $T$, $u$, $\xi \in P_d(K)$ and $t \in I_d$: the slot $t$ of the D2 operator applied to $\xi$ is $u_t \cdot T(\xi_t)$.

**D5.** `IspMinimal.yOp_apply`, not a simp lemma, true by reflexivity. For explicit $T$, $u$, $\eta$, $\xi \in P_d(K)$ and $t \in I_d$:
$$(Y\xi)_t = u_t \cdot T(\xi_t) + \eta \cdot (\mathrm{sh}\,\xi)_t .$$

# Homogenisation: D6

**D6.** `IspMinimal.homogenise`. Implicit: a type $A$ with ring and $\mathbb{C}$-algebra instances as in D1. Explicit, in order: $\Phi, T \in A$; $h_c$, a proof of `Commute` for the pair $\Phi, T$ (i.e. $\Phi T = T\Phi$); a natural number $q$; $h_T : T^q = 0$; a sequence $w : \mathbb{N} \to \mathbb{C}$; a natural number $n$; and $h_w$, the divisibility in $\mathbb{C}[X]$
$$X^q \;\Big|\; \Big(\prod_{k \in \mathrm{range}(n)} \big(1 - C(w_k)\cdot X\big)\Big) - 1 ,$$
the product being over `Finset.range n`. Conclusion: $\mathrm{flagProd}(\Phi,T,w)(n) = \Phi^n$.

Proof. For a polynomial $p$ and a natural number $k$ put
$$H(p,k) = \sum_{j=0}^{k} p_j \cdot \big(T^j\,\Phi^{k-j}\big) \in A,$$
with $p_j$ the $j$-th coefficient, the sum over `Finset.range (k+1)` and $k-j$ truncated subtraction.

Fact 1 (step). If $\Phi$ and $T$ commute and the coefficient $p_{k+1}$ vanishes, then for every $c \in \mathbb{C}$: $(\Phi - c\cdot T)\,H(p,k) = H\big(p\,(1 - C(c)X),\,k+1\big)$. Indeed (i) $\Phi\,H(p,k) = H(p,k+1)$: split off the top term of the right side, which is zero because $p_{k+1}=0$, and for $j \le k$ use $\Phi T^j = T^j\Phi$ (`Commute.pow_right`) and $\Phi\,\Phi^{k-j} = \Phi^{k+1-j}$ (`Nat.succ_sub`); (ii) $T\,H(p,k) = H(pX,k+1)$: split off the bottom term of the right side, which is zero because $pX$ has constant coefficient $0$, and use that the coefficient of $pX$ at $j+1$ is $p_j$ and $(k+1)-(j+1) = k-j$; (iii) $p(1 - C(c)X) = p - C(c)(pX)$ and $H(\cdot,k+1)$ is compatible with this subtraction and scalar coefficientwise.

Fact 2 (degree). For all $w$ and $k$, the polynomial $\prod_{i \in \mathrm{range}(k)}(1 - C(w_i)X)$ has `natDegree` at most $k$; induction on $k$ with `natDegree_mul_le`, each factor having degree at most one.

Fact 3. If $\Phi, T$ commute then $\mathrm{flagProd}(\Phi,T,w)(k) = H\big(\prod_{i\in\mathrm{range}(k)}(1 - C(w_i)X),\,k\big)$ for all $k$. Induction on $k$: for $k=0$ both sides are $1$; the step is `Finset.prod_range_succ` and Fact 1, whose coefficient hypothesis follows from Fact 2 by `coeff_eq_zero_of_natDegree_lt`.

Now let $P$ be the product in $h_w$. By `X_pow_dvd_iff`, $h_w$ says that $P - 1$ has zero coefficients below $q$, so $P_j = 1_j$ for $j < q$; for $j \ge q$ we have $T^j = 0$ by $h_T$ (`pow_eq_zero_of_le`). Hence termwise $H(P,n) = H(1,n)$, and $H(1,n) = \Phi^n$ since only the $j=0$ term survives. With Fact 3 this gives the claim.

# Properties of Y: D7 to D11

**D7.** `IspMinimal.yOp_commute`. For explicit $T \in \mathcal{L}(K)$, $u : I_d \to \mathbb{C}$, $\eta \in \mathbb{C}$: the operators $Y_{T,u,\eta}$ and $\hat T = \mathrm{lift}_d T$ commute, stated as `Commute` with $Y$ as first and $\hat T$ as second argument.

Proof. Extensionality in the vector and in the slot (`ContinuousLinearMap.ext`, `PiLp.ext`). By D5 and `lift_apply`, slot $t$ of $Y\hat T\xi$ is $u_t T(T\xi_t) + \eta(\mathrm{sh}\,\hat T\xi)_t$ and slot $t$ of $\hat T Y\xi$ is $T\big(u_tT\xi_t + \eta(\mathrm{sh}\,\xi)_t\big)$. Do a case split on $t$ with `Fin.cases`: for $t = 0$ both shift terms are $0$; for a successor, $(\mathrm{sh}\,\hat T\xi)_{s+1} = T\xi_s = T(\mathrm{sh}\,\xi)_{s+1}$. Simplification closes both.

**D8.** `IspMinimal.yOp_pow_eq_zero`. Explicit, in order: $T \in \mathcal{L}(K)$; a natural number $q$; $h_T : T^q = 0$; $u : I_d \to \mathbb{C}$; $\eta \in \mathbb{C}$; and $h_u$, the divisibility in $\mathbb{C}[X]$
$$X^q \;\Big|\; \Big(\prod_{t \in I_d}\big(1 - C(u_t)\cdot X\big)\Big) - 1,$$
the product over all of the finite type $I_d$. Conclusion: $Y_{T,u,\eta}^{\,d+1} = 0$.

Proof. Extend $u$ to $w : \mathbb{N} \to \mathbb{C}$ by $w_k = u_k$ for $k < d+1$ and $w_k = 0$ otherwise, so $w_{s} = u_s$ for $s \in I_d$. By `Finset.prod_range` the product over $\mathrm{range}(d+1)$ of the factors for $w$ equals the product in $h_u$. Apply D6 in the algebra $\mathcal{L}(P_d(K))$ with $\Phi = Y$, the nilpotent $\hat T$ (commuting by D7; $\hat T^q = \mathrm{lift}_d(T^q) = 0$ by `lift_pow` and `lift_zero`), the sequence $w$ and $n = d+1$: this gives $\mathrm{flagProd}(Y,\hat T,w)(d+1) = Y^{d+1}$. It remains to see that this flag product is zero, which is the case $k = d+1$ of:

Fact 4. If $w_s = u_s$ for all $s \in I_d$, then for every $k$, every $\xi$ and every slot $s$ whose value is less than $k$, the slot $s$ of $\mathrm{flagProd}(Y,\hat T,w)(k)\,\xi$ is $0$. Induction on $k$; $k=0$ is vacuous. Write $\zeta = \mathrm{flagProd}(Y,\hat T,w)(k)\,\xi$. By definition slot $s$ of the next stage is $u_sT\zeta_s + \eta(\mathrm{sh}\,\zeta)_s - w_kT\zeta_s$. If $s < k+1$ then $(\mathrm{sh}\,\zeta)_s = 0$ (Fact 5 below). If moreover $s < k$ then $\zeta_s = 0$ and everything vanishes; if $s = k$ then $w_k = u_s$ and the two remaining terms cancel.

Fact 5. If $\zeta \in P_d(K)$ has $\zeta_s = 0$ for all slots of value less than $k$, then $(\mathrm{sh}\,\zeta)_s = 0$ for all slots of value less than $k+1$: slot $0$ of a shifted vector is $0$, and slot $s+1$ is $\zeta_s$ with $s < k$.

**D9.** `IspMinimal.yOp_pow_apply_zero`. Explicit, in order: $T$, a natural number $q$, $h_T : T^q = 0$, $u : I_d \to \mathbb{C}$, $\eta \in \mathbb{C}$, $\xi \in P_d(K)$. Conclusion: the slot $0$ of $Y^q\xi$ is $0$.

Proof. Fact 6: for all $n$, $(Y^n\xi)_0 = u_0^{\,n}\cdot T^n(\xi_0)$. Induction on $n$ using `pow_succ'`, D5, and that slot $0$ of a shifted vector vanishes. Take $n = q$ and use $h_T$.

**D10.** `IspMinimal.yOp_pow_sing_last`. Explicit, in order: $T$, $q$, $h_T : T^q = 0$, $u$, $\eta$, $v \in K$. Conclusion: $Y^q\,[v]_\ell = 0$, where $[v]_\ell$ is `sing` at the last index applied to $v$.

Proof. Fact 7: $Y[v]_\ell = [u_\ell\cdot Tv]_\ell$. Slotwise: $\mathrm{sh}[v]_\ell = 0$ since slot $0$ is zero and slot $s+1$ is $([v]_\ell)_s$ with $s$ (cast into $I_d$) different from $\ell$ (`Fin.castSucc_lt_last`); then compare slot $t=\ell$ and $t\neq\ell$ with `sing_apply_self`, `sing_apply_ne`. Fact 8: by induction $Y^n[v]_\ell = [u_\ell^{\,n}\cdot T^nv]_\ell$. Take $n = q$.

**D11.** `IspMinimal.span_lift_yOp`. Explicit, in order: $T \in \mathcal{L}(K)$; a natural number $q$; $x_0 \in K$; $h_{x_0}$, the statement that the $\mathbb{C}$-span of the range of the family $a \mapsto T^{a}x_0$ indexed by $a \in \mathrm{Fin}(q)$ is the top submodule of $K$; $u : I_d \to \mathbb{C}$; $\eta \in \mathbb{C}$; $h_\eta : \eta \neq 0$. Conclusion: the $\mathbb{C}$-span of the range of the family
$$p \longmapsto \hat T^{\,p_1}\Big(Y^{\,p_2}\,[x_0]_0\Big), \qquad p = (p_1,p_2) \in \mathrm{Fin}(q)\times I_d ,$$
is the top submodule of $P_d(K)$. Here the exponents are the underlying natural numbers of the two components, $\hat T = \mathrm{lift}_d T$, and $[x_0]_0$ is `sing` at index $0$ applied to $x_0$. Both spans are `Submodule.span ℂ` of a `Set.range`, equated to $\top$.

Proof. Fact 9: for every $i \in \mathbb{N}$, the vector $Y^i[x_0]_0$ vanishes in every slot $s$ whose value is greater than $i$, and its entry in the slot whose value is exactly $i$ is $\eta^i\cdot x_0$. Induction on $i$, proving both parts together; the step uses D5, the vanishing of the higher slots, and $(\mathrm{sh}\,\zeta)_{s+1} = \zeta_s$. Fact 10: every $\xi \in P_d(K)$ equals $\sum_{s}[\xi_s]_s$.

Let $W$ be the span in the conclusion. Claim: for every slot $i$ and every $v \in K$, $[v]_i \in W$; prove it by strong induction on the value of $i$. Fix $a \in \mathrm{Fin}(q)$ and put $\zeta = \hat T^{a}(Y^{i}[x_0]_0) \in W$ (a generator, the pair $(a,i)$). By `lift_pow`, $\zeta_s = T^a\big((Y^i[x_0]_0)_s\big)$. Decompose $\zeta = [\zeta_i]_i + \sum_{s\neq i}[\zeta_s]_s$ by Fact 10: for $s < i$ the term is in $W$ by the induction hypothesis, for $s > i$ it is zero by Fact 9. Hence $[\zeta_i]_i \in W$, and $\zeta_i = \eta^i\cdot T^ax_0$, so $\eta^i\cdot[T^ax_0]_i \in W$ and, as $\eta^i\neq0$, $[T^ax_0]_i \in W$. Since the $T^ax_0$ span $K$ by $h_{x_0}$ and $v\mapsto[v]_i$ is linear, span induction gives $[v]_i\in W$ for all $v$. Finally any $\xi$ is in $W$ by Fact 10, so $W = \top$.

# The chain perturbation: D12 and D13

**D12.** `IspMinimal.exists_chain`. Implicit: a type $E$ with instances making it a normed additive commutative group, a normed space over $\mathbb{C}$ (`NormedSpace ℂ E`), and finite dimensional over $\mathbb{C}$. Explicit, in order: $L, \Phi \in \mathcal{L}(E)$; natural numbers $q$ and $D$; $h_q : 1 \le q$; an unused hypothesis $1 \le D$ (its name starts with an underscore); $h_c$, `Commute` for the pair $\Phi, L$ (with $\Phi$ first); $h_L : L^q = 0$; $h_\Phi : \Phi^D = 0$; $h_{fin} : \mathrm{finrank}_{\mathbb{C}}E = q\cdot D$; a vector $e \in E$; and $h_{span}$: the $\mathbb{C}$-span of the range of the family $p \mapsto L^{p_1}\big(\Phi^{p_2}e\big)$, indexed by $p \in \mathrm{Fin}(q)\times\mathrm{Fin}(D)$ with exponents the underlying naturals, is $\top$. Conclusion:
$$\exists R \in \mathcal{L}(E),\ \forall \varepsilon\in\mathbb{C},\ \varepsilon\neq0 \;\Longrightarrow\; \mathrm{IsBlock}\,(L+\varepsilon\cdot R)\,(q\cdot D)\ \wedge\ (L+\varepsilon\cdot R)^q = \varepsilon\cdot\Phi .$$

Proof. Write $q = r+1$. The spanning family $b_p = L^{p_1}\Phi^{p_2}e$ has $qD = \dim E$ members, so it is a basis (`basisOfTopLeSpanOfCardEqFinrank`, whose underlying function is the family by `coe_basisOfTopLeSpanOfCardEqFinrank`). Let $R$ be the linear map with $R(b_p) = \Phi^{p_2+1}e$ if $p_1 = r$ and $R(b_p)=0$ otherwise (`Basis.constr`, made continuous by `LinearMap.toContinuousLinearMap`).

(h1) For all naturals $a < r+1$ and all $i$: $R(L^a\Phi^ie)$ equals $\Phi^{i+1}e$ if $a=r$ and $0$ otherwise. For $i<D$ this is the definition; for $i\ge D$ both $\Phi^i$ and $\Phi^{i+1}$ vanish.

Fix $\varepsilon\neq0$ and put $S = L+\varepsilon\cdot R$, so $Sv = Lv+\varepsilon\cdot Rv$.

(h2) For $a<r+1$ and all $i$: $S^a\Phi^ie = L^a\Phi^ie$. Induction on $a$: $S^{a+1}\Phi^ie = S(L^a\Phi^ie) = L^{a+1}\Phi^ie + \varepsilon R(L^a\Phi^ie)$ and the last term is zero by (h1) because $a<r$.

(h3) $S^{r+1}\Phi^ie = S(L^r\Phi^ie) = L^{r+1}\Phi^ie+\varepsilon\Phi^{i+1}e = \varepsilon\cdot\Phi^{i+1}e$, using (h2), (h1) and $h_L$.

(h4) $S^{r+1} = \varepsilon\cdot\Phi$. Check on the basis: $S^{r+1}(L^a\Phi^ie) = S^{r+1}S^a\Phi^ie = S^aS^{r+1}\Phi^ie = \varepsilon\cdot S^a\Phi^{i+1}e = \varepsilon\cdot L^a\Phi^{i+1}e = \varepsilon\cdot\Phi(L^a\Phi^ie)$, the last step by $h_c$.

(h5) $S^{(r+1)D} = (\varepsilon\Phi)^D = 0$.

(h4) is the second half of the conclusion. For the first apply the context lemma `isBlock_of_cyclic` with cyclic vector $e$, $h_{fin}$ and (h5); it remains to show every $\xi\in E$ is $f(S)e$ for a polynomial $f$. The map $f\mapsto f(S)e$ is linear from $\mathbb{C}[X]$ to $E$, and its range contains each generator, because for $a<r+1$, $i<D$ the polynomial $(\varepsilon^{-1})^i\cdot X^{a+(r+1)i}$ is sent to $\varepsilon^{-i}S^a(\varepsilon\Phi)^ie = S^a\Phi^ie = L^a\Phi^ie$. By $h_{span}$ the range is everything.

**D13.** `IspMinimal.exists_S`. Variables: implicit $K$ (normed additive commutative group, complex inner product space, finite dimensional over $\mathbb{C}$) and implicit $d$. Explicit, in order: $T\in\mathcal{L}(K)$; a natural number $q$; $h_T$, a proof of `IsBlock` for $T$ and $q$; $h_q : 1\le q$; $u : I_d\to\mathbb{C}$; $h_u$, the same divisibility as in D8, namely $X^q$ divides $\prod_{t\in I_d}(1-C(u_t)\cdot X) - 1$ in $\mathbb{C}[X]$; $\eta\in\mathbb{C}$; $h_\eta:\eta\neq0$. Conclusion:
$$\exists R\in\mathcal{L}(P_d(K)),\ \forall\varepsilon\in\mathbb{C},\ \varepsilon\neq0\;\Longrightarrow\;\mathrm{IsBlock}\,(\hat T+\varepsilon\cdot R)\,\big(q\cdot(d+1)\big)\ \wedge\ (\hat T+\varepsilon\cdot R)^q = \varepsilon\cdot Y_{T,u,\eta},$$
with $\hat T=\mathrm{lift}_d T$.

Proof. From $h_T$ get $T^q=0$ (`IsBlock.pow_eq_zero`), $\mathrm{finrank}\,K=q$ (`IsBlock.finrank_eq`) and, destructuring, a cyclic vector $x_0$ such that every vector is $f(T)x_0$. Apply D12 with $E=P_d(K)$, $L=\hat T$, $\Phi=Y$, the numbers $q$ and $D=d+1$, the vector $e=[x_0]_0$, and: commutation from D7; $\hat T^q=0$ from `lift_pow` and `lift_zero`; $Y^{d+1}=0$ from D8; the dimension count from `finrank_Pw`; and the spanning hypothesis from D11, whose input is `span_pow_of_cyclic`.
