---
module: "Minimal/Lemma2Split.lean"
declarations: []
author: "dial481"
writer: "claude-fable-5-2"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "cb26a1975e7824060d011dd7551ff61614ace514d1cdd359d048ca6ce0df8976", "reformalizer": "gpt-6.2-sol", "total": 26, "undecided": 0, "verified": 26, "wrong": 0}
---

# Setting

This module proves the "splitting" estimate of the second lemma: if $S$ is a small perturbation of the amplification $\hat t$ of a contraction $t$ and $S^q$ is a nonzero multiple of the operator $y = Y_{t,u,\eta}$, then every operator that acts by $A_p$ on the last slot and by $A_m$ on the first slot (with $A_p, A_m$ in the unit part of the ideal of $t$) is approximated, up to $24L\tau$, by an element of the unit part of the ideal of $S$.

All of Mathlib is imported, with the earlier project files quoted in the context. Everything is in the namespace `IspMinimal`, in a noncomputable section, with `Polynomial` and `Module` open and the scoped `InnerProductSpace` notation enabled. Types are in the lowest universe `Type`.

Notation. $\mathcal{L}(X)$ is the algebra of continuous $\mathbb{C}$-linear endomorphisms of $X$ with composition as product and operator norm. $I_d = \mathrm{Fin}(d+1)$ with first element $0$ and last element $\ell$ (`Fin.last d`). $P_d(K)$ is the context's `Pw` applied to $d$ and $K$. From the context: $\mathrm{coord}$ of a family $j \mapsto A_j$ is the block diagonal operator, $\hat t = \mathrm{lift}_d\,t$, $E_+$ and $E_-$ are `Eplus` and `Eminus` for $d$ and $K$, $\mathrm{sh}$ is `shift`, `yDiag` and `yOp` are the diagonal part and the full operator $Y_{t,u,\eta}$, `sepOp` is the two-corner operator, $\mathrm{Alg2}(T)$ and $I_1(T)$ are `Alg2` and `I1`, `CoeffBound` is the coefficient bound predicate, and for a polynomial $p$ the real numbers `l1` and `ell` are written $l_1(p)$ and $\mathrm{ell}(p)$. $p(T)$ means `aeval` of $T$ at $p$. The scalar $\tfrac12$ acting on operators is always the complex number $1/2$ (type ascribed to $\mathbb{C}$).

Variables. D1 to D4 are stated for an implicit type $E$ with instances normed additive commutative group and normed space over $\mathbb{C}$. From D5 on, the variables are an implicit type $K$ with instances normed additive commutative group, complex inner product space and finite dimensional over $\mathbb{C}$, and an implicit natural number $d$. The definitions D5 to D8 only take the instances they use, so they do not take the finite dimensionality instance (and D5 does not involve $K$ at all). The statements D9, D10, D11, D13, D14, D15 mention only $d$. The source explicitly omits the finite dimensionality instance for D12, D16, D17, D18, D19 and D23; it is present for D20, D21, D22, D24, D25, D26.

# Norm algebra D1 to D4

**D1.** `IspMinimal.norm_mul_le_of_le`. Implicit $A, B \in \mathcal{L}(E)$ and implicit reals $a, b$; explicit $h_a : \lVert A\rVert \le a$ and $h_b : \lVert B\rVert \le b$. Conclusion $\lVert A\cdot B\rVert \le a\cdot b$. From submultiplicativity and monotonicity of the product (note $a \ge \lVert A\rVert \ge 0$).

**D2.** `IspMinimal.norm_smul_half`. Explicit $A \in \mathcal{L}(E)$: $\lVert \tfrac12\cdot A\rVert = \lVert A\rVert/2$, the right side a real division by $2$.

**D3.** `IspMinimal.norm_W_sub_aux`. Explicit, in order: four operators $y, Z, S, x \in \mathcal{L}(E)$; $e \in \mathbb{C}$; $h_e : \lVert e\rVert = 1$; a real $\tau$; $h_y : \lVert y\rVert \le 2$; $h_Z : \lVert Z\rVert \le 1$; $h_{S1} : \lVert S\rVert \le 1$; $h_{yZ} : \lVert y - Z\rVert \le 2\cdot\tau$; $h_S : \lVert S - x\rVert \le \tau$. Conclusion:
$$\Big\lVert \tfrac12\cdot\big(y\cdot y + e\cdot(S\cdot y)\big) - \tfrac12\cdot\big(Z\cdot Z + e\cdot(x\cdot Z)\big)\Big\rVert \le \frac{6\cdot\tau + 3\cdot\tau}{2}.$$
Proof: $yy - ZZ = y(y-Z) + (y-Z)Z$ has norm at most $2\cdot2\tau + 2\tau\cdot1 = 6\tau$; $Sy - xZ = S(y-Z) + (S-x)Z$ has norm at most $2\tau + \tau = 3\tau$ (both by D1); the difference in the statement is $\tfrac12\cdot\big((yy-ZZ) + e\cdot(Sy-xZ)\big)$; conclude with D2 and $\lVert e\rVert = 1$.

**D4.** `IspMinimal.norm_mul_sub_mul_le`. Explicit operators $A, B, W, W' \in \mathcal{L}(E)$; implicit reals $a, c, w, \delta$ (in this order); explicit $h_A : \lVert A\rVert \le a$, $h_{AB} : \lVert A - B\rVert \le c$, $h_W : \lVert W - W'\rVert \le \delta$, $h_{W'} : \lVert W'\rVert \le w$. Conclusion $\lVert A\cdot W - B\cdot W'\rVert \le a\cdot\delta + c\cdot w$. Proof: $AW - BW' = A(W-W') + (A-B)W'$ and D1 twice.

# The definitions D5 to D8

**D5.** `IspMinimal.sigma` takes explicit $d : \mathbb{N}$ and $j \in I_d$ and returns the complex number that is $1$ if $j = \ell$, otherwise $-1$ if $j = 0$, otherwise $0$ (nested if-then-else, the test against the last index first).

**D6.** `IspMinimal.Zop` takes explicit $d : \mathbb{N}$ and $t \in \mathcal{L}(K)$ and returns the element of $\mathcal{L}(P_d(K))$ given by $\mathrm{coord}$ of the family $j \mapsto \sigma_d(j)\cdot t$. I write $Z = Z_t$.

**D7.** `IspMinimal.x2E` takes explicit $d : \mathbb{N}$, $t \in \mathcal{L}(K)$ and a slot $s \in I_d$ and returns $\mathrm{coord}$ of the family that is $t\cdot t$ at an index $j$ with $j = s$ and $0$ at all other indices: the operator $t^2$ in slot $s$.

**D8.** `IspMinimal.Wop` takes explicit $y, S \in \mathcal{L}(P_d(K))$ (in this order) and $e \in \mathbb{C}$, with $K$ and $d$ implicit, and returns
$$W(y,S,e) = \tfrac12\cdot\big(y\cdot y + e\cdot(S\cdot y)\big).$$

# Properties of sigma and Z: D9 to D19

**D9.** `IspMinimal.sigma_last`: with $d$ implicit and no hypotheses, $\sigma_d(\ell) = 1$.

**D10.** `IspMinimal.sigma_zero`: for explicit $h_d : 1 \le d$, $\sigma_d(0) = -1$ (uses `zero_ne_last`).

**D11.** `IspMinimal.sigma_other`: with $j \in I_d$ implicit, explicit $h_l : j \neq \ell$ and then $h_0 : j \neq 0$, conclude $\sigma_d(j) = 0$.

**D12.** `IspMinimal.Zop_eq`: for explicit $h_d : 1 \le d$ and $t \in \mathcal{L}(K)$: $Z_t = \hat t\cdot(E_+ - E_-)$. Proof: unfold to $\mathrm{coord}$, use `coord_sub`, `coord_mul`, `coord_congr`, and check the three cases $j = \ell$, $j = 0$, other, with D9, D10, D11.

**D13.** `IspMinimal.norm_sigma_le_one`: for explicit $j \in I_d$, $\lVert\sigma_d(j)\rVert \le 1$.

**D14.** `IspMinimal.sigma_rel_plus`: for explicit $h_d : 1 \le d$ and $j \in I_d$:
$$\sigma_d(j)^2 + 1\cdot\sigma_d(j) = \begin{cases}2 & j = \ell\\ 0 & \text{otherwise.}\end{cases}$$
The factor $1$ is written explicitly and the right side is an if-then-else on $j = \ell$.

**D15.** `IspMinimal.sigma_rel_minus`: for explicit $h_d : 1 \le d$ and $j \in I_d$: $\sigma_d(j)^2 + (-1)\cdot\sigma_d(j)$ equals $2$ if $j = 0$ and $0$ otherwise (if-then-else on $j = 0$). D14 and D15 follow by the three cases.

**D16.** `IspMinimal.Z_sq_add_smul_xZ`: explicit $t \in \mathcal{L}(K)$, $e \in \mathbb{C}$, $s \in I_d$, and the hypothesis
$$h_{rel}:\ \forall j \in I_d,\quad \sigma_d(j)^2 + e\cdot\sigma_d(j) = \big(\text{if } j = s \text{ then } 2 \text{ else } 0\big).$$
Conclusion: $Z_t\cdot Z_t + e\cdot(\hat t\cdot Z_t) = 2\cdot\mathrm{x2E}_d(t,s)$, with the scalar $2$ complex. Proof: all terms are $\mathrm{coord}$ of families (`coord_mul`, `coord_smul`, `coord_add`); slotwise the left side is $(\sigma^2 + e\sigma)\cdot(t\cdot t)$, then use $h_{rel}$.

**D17.** `IspMinimal.norm_Zop_le`: for explicit $t$ and $h_t : \lVert t\rVert \le 1$: $\lVert Z_t\rVert \le 1$. By `norm_coord_le` and D13.

**D18.** `IspMinimal.norm_x2E_le`: for explicit $t$, $h_t : \lVert t\rVert \le 1$ and $s \in I_d$: $\lVert\mathrm{x2E}_d(t,s)\rVert \le 1$. By `norm_coord_le` and D1.

**D19.** `IspMinimal.norm_yDiag_le`: for explicit $t$, $h_t : \lVert t\rVert \le 1$, $u : I_d \to \mathbb{C}$ and $h_u : \forall j, \lVert u_j\rVert \le 1$: the operator norm of `yDiag` of $t$ and $u$ is at most $1$.

# Comparing y with Z: D20 to D24

**D20.** `IspMinimal.norm_yOp_le_two`: explicit $t$, $h_t : \lVert t\rVert \le 1$, $u$, $h_u : \forall j, \lVert u_j\rVert \le 1$, $\eta \in \mathbb{C}$, $h_\eta : \lVert\eta\rVert \le 1$. Conclusion $\lVert Y_{t,u,\eta}\rVert \le 2$. By D19, `norm_shift_le` and the triangle inequality.

**D21.** `IspMinimal.norm_y_sub_Z_le`: explicit, in order: $h_d : 1 \le d$; $t$; $h_t : \lVert t\rVert \le 1$; $u : I_d \to \mathbb{C}$; $h_{u0} : u_0 = -1$; $h_{ul} : u_\ell = 1$; a real $\tau$; $h_u : \forall j,\ j \neq 0 \to j \neq \ell \to \lVert u_j\rVert \le \tau$; $\eta \in \mathbb{C}$; $h_\eta : \lVert\eta\rVert \le \tau$. Conclusion $\lVert Y_{t,u,\eta} - Z_t\rVert \le 2\cdot\tau$. Proof: $\tau \ge 0$; $Y - Z = \mathrm{coord}(j \mapsto (u_j - \sigma_d(j))\cdot t) + \eta\cdot\mathrm{sh}$; the first term has norm at most $\tau$ by `norm_coord_le` (the coefficient vanishes at $\ell$ and at $0$, and is $u_j$ elsewhere), the second at most $\tau$.

**D22.** `IspMinimal.Wop_mem`: implicit $S, y \in \mathcal{L}(P_d(K))$ (in this order) and implicit $q : \mathbb{N}$; explicit $h_q : 1 \le q$; implicit $\varepsilon \in \mathbb{C}$; explicit $h_\varepsilon : \varepsilon \neq 0$; explicit $h_{pow} : S^q = \varepsilon\cdot y$; explicit $e \in \mathbb{C}$. Conclusion $W(y,S,e) \in \mathrm{Alg2}(S)$. Proof: $y = \varepsilon^{-1}\cdot S^q$ with $q = r+1$; then $y\cdot y$ is a multiple of $S^{2r+2}$ and $S\cdot y$ a multiple of $S^{r+2}$; use `pow_mem_Alg2`, `smul_mem_Alg2`, `add_mem_Alg2`.

**D23.** `IspMinimal.x2E_eq`: explicit $t$, $e$, $s$ and $h_{rel}$ exactly as in D16. Conclusion $\mathrm{x2E}_d(t,s) = \tfrac12\cdot\big(Z_t\cdot Z_t + e\cdot(\hat t\cdot Z_t)\big)$. From D16.

**D24.** `IspMinimal.norm_W_sub_le`: explicit, in order: $h_d : 1 \le d$; $t$; $h_t : \lVert t\rVert \le 1$; $u$; $h_{u0} : u_0 = -1$; $h_{ul} : u_\ell = 1$; a real $\tau$; $h_{\tau1} : \tau \le 1$; $h_u$ as in D21; $\eta$; $h_\eta : \lVert\eta\rVert \le \tau$; $S \in \mathcal{L}(P_d(K))$; $h_S : \lVert S - \hat t\rVert \le \tau$; $h_{S1} : \lVert S\rVert \le 1$; $e \in \mathbb{C}$; $h_e : \lVert e\rVert = 1$; $s \in I_d$; $h_{rel}$ as in D16. Conclusion
$$\big\lVert W(Y_{t,u,\eta},S,e) - \mathrm{x2E}_d(t,s)\big\rVert \le \frac{6\cdot\tau + 3\cdot\tau}{2}.$$
Proof: all $\lVert u_j\rVert \le 1$ (at $0$ and $\ell$ the values have norm one, elsewhere use $\tau \le 1$); rewrite the second operator with D23 and apply D3 with $y = Y$, $Z = Z_t$, $x = \hat t$, using D20, D17, D21.

# The splitting: D25 and D26

**D25.** `IspMinimal.split_one_sign`. Explicit unless said otherwise, in order: $h_d : 1 \le d$; $t \in \mathcal{L}(K)$; $h_t : \lVert t\rVert \le 1$; $u : I_d \to \mathbb{C}$; $h_{u0} : u_0 = -1$; $h_{ul} : u_\ell = 1$; a real $\tau$; $h_{\tau1} : \tau \le 1$; $h_u : \forall j,\ j\neq0 \to j\neq\ell \to \lVert u_j\rVert \le \tau$; $\eta \in \mathbb{C}$; $h_\eta : \lVert\eta\rVert \le \tau$; $S \in \mathcal{L}(P_d(K))$; $h_S : \lVert S - \hat t\rVert \le \tau$; $h_{S1} : \lVert S\rVert \le 1$; implicit $q : \mathbb{N}$; $h_q : 1 \le q$; implicit $\varepsilon \in \mathbb{C}$; $h_\varepsilon : \varepsilon \neq 0$; $h_{pow} : S^q = \varepsilon\cdot Y_{t,u,\eta}$; $e \in \mathbb{C}$; $h_e : \lVert e\rVert = 1$; $s \in I_d$; $h_{rel}$ as in D16; a real $L$; a polynomial $p \in \mathbb{C}[X]$; $h_p : l_1(p) + \mathrm{ell}(p) \le L$; $A \in \mathcal{L}(K)$; $h_A : A = (X^2\cdot p)(t)$. Writing $G = p(S)\cdot W(Y_{t,u,\eta},S,e)$, the conclusion is the conjunction
$$G \in \mathrm{Alg2}(S)\quad\wedge\quad \big\lVert G - \mathrm{coord}\big(j \mapsto \text{if } j = s \text{ then } A \text{ else } 0\big)\big\rVert \le \big(\tfrac92 + 1\big)\cdot L\cdot\tau,$$
where $\tfrac92$ is the real quotient of $9$ by $2$.

Proof. Membership: `aeval_mul_mem_Alg2` and D22. For the bound, the corner operator equals $p(\hat t)\cdot\mathrm{x2E}_d(t,s)$ (`aeval_lift`, `coord_mul`, and $A = p(t)\cdot t\cdot t$). Apply D4 with the pairs $p(S), p(\hat t)$ and $W, \mathrm{x2E}$: $\lVert p(S)\rVert \le L$ (`norm_aeval_le_of_coeff`), $\lVert p(S) - p(\hat t)\rVert \le L\lVert S - \hat t\rVert \le L\tau$ (`norm_aeval_sub_le_of_coeff`, with $\lVert\hat t\rVert \le 1$ by `norm_lift_le`), D24 and D18. The total is $L\cdot\tfrac{9\tau}{2} + L\tau$; here $L \ge 0$ and $\tau \ge 0$.

**D26.** `IspMinimal.split`. The first eighteen binders are those of D25 up to and including $h_{pow}$: $h_d$, $t$, $h_t$, $u$, $h_{u0}$, $h_{ul}$, $\tau$, $h_{\tau1}$, $h_u$, $\eta$, $h_\eta$, $S$, $h_S$, $h_{S1}$, implicit $q$, $h_q$, implicit $\varepsilon$, $h_\varepsilon$, $h_{pow}$. Then explicit: a real $L$; $h_L$, the predicate `CoeffBound` for $t$ and $L$; two operators $A_p, A_m \in \mathcal{L}(K)$; $h_{Ap} : A_p \in I_1(t)$; $h_{Am} : A_m \in I_1(t)$. Conclusion:
$$\exists G \in I_1(S),\quad \big\lVert G - \mathrm{sepOp}_d\,A_p\,A_m\big\rVert \le 24\cdot L\cdot\tau .$$

Proof. From $h_L$: $L \ge 1$ and polynomials $p_p, p_m$ with $A_p = (X^2p_p)(t)$, $A_m = (X^2p_m)(t)$ and weights at most $L$. Let $G_p = p_p(S)\cdot W(Y,S,1)$ and $G_m = p_m(S)\cdot W(Y,S,-1)$. Apply D25 with $e = 1$, $s = \ell$ and D14, and with $e = -1$, $s = 0$ and D15: both are in $\mathrm{Alg2}(S)$ and are within $\tfrac{11}{2}L\tau$ of the corner operators $C_p$ ($A_p$ in the last slot) and $C_m$ ($A_m$ in slot $0$). With $C = \mathrm{sepOp}_d A_pA_m$ we have $C = C_p + C_m$ (slotwise, using $0 \neq \ell$), so $\lVert G_p + G_m - C\rVert \le \beta$ where $\beta = 12L\tau \ge 0$. Also $\lVert C\rVert \le 1$ by `norm_sepOp_le`. Put $c = (1+\beta)^{-1}$ and $G = c\cdot(G_p + G_m)$, the real $c$ coerced to $\mathbb{C}$. Then $G \in \mathrm{Alg2}(S)$, and $\lVert G\rVert \le c(\lVert C\rVert + \beta) \le 1$, so $G \in I_1(S)$. Finally $c + c\beta = 1$ gives $G - C = c\cdot\big((G_p + G_m - C) - \beta\cdot C\big)$, whose norm is at most $c(\beta + \beta) \le 2\beta = 24L\tau$.
