---
module: "Minimal/Blocks.lean"
declarations: []
author: "dial481"
writer: "claude-fable-5-2"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1ff6be229d39f3d1bf70b27b0eac318e65e8d19679471b9dce1e28eca2e7f08f", "reformalizer": "gpt-6.2-sol", "total": 35, "undecided": 0, "verified": 35, "wrong": 0}
---

# Setting

This is the foundational module of the development. It defines what it means for an operator to be a single nilpotent Jordan block, the ideal of polynomials in an operator divisible by its square, two coefficient weights on polynomials, and proves the basic estimates for polynomial functional calculus of contractions, the existence of a coefficient bound in finite dimension, and a "reaching" property of a Jordan block.

All of Mathlib is imported. Everything is in the namespace `IspMinimal`, in a noncomputable section, with the namespaces `Polynomial` and `Module` open and the scoped notation of `InnerProductSpace` on. So $\mathbb{C}[X]$, $X$, $C$, `aeval`, `monomial`, `finrank` are unqualified. All types are in the lowest universe `Type`.

Notation. For a normed complex space $E$, $\mathcal{L}(F,E)$ is the type of continuous $\mathbb{C}$-linear maps $F\to E$ and $\mathcal{L}(E)=\mathcal{L}(E,E)$, a $\mathbb{C}$-algebra under composition, with operator norm. For $t\in\mathcal{L}(E)$ and $p\in\mathbb{C}[X]$, $p(t)$ denotes `aeval` of $t$ at $p$. The coefficient of $p$ at $j$ is $p_j$ and the support of $p$ is the finite set `p.support`. Composition of continuous linear maps between different spaces is written $\circ$.

Variables. D1 to D9 are in a section with an implicit type $K$ carrying instances normed additive commutative group and normed space over $\mathbb{C}$ (D4, D5, D8, D9 do not involve $K$). D10 has no variables. D11 to D30 are in a section with implicit types $E$ and $F$, each with those two instances; a statement only receives the type(s) it mentions, and only D21, D22 mention $F$. D31 to D35 are again for an implicit $K$ with the two instances. Finite dimensionality is an extra instance argument exactly where stated (D27 to D30 and D34).

# Definitions D1 to D6

**D1.** `IspMinimal.IsBlock` takes explicit $t\in\mathcal{L}(K)$ and a natural number $d$ and is the proposition: there is $x_0\in K$ such that (first conjunct) for every $\xi\in K$ there is $f\in\mathbb{C}[X]$ with $f(t)x_0=\xi$, and (second conjunct) for every $f\in\mathbb{C}[X]$, $f(t)x_0=0$ if and only if $X^d$ divides $f$.

**D2.** `IspMinimal.Alg2` takes explicit $t\in\mathcal{L}(K)$ and is the subset of $\mathcal{L}(K)$ of all $A$ for which there is $f\in\mathbb{C}[X]$ with $A=(X^2\cdot f)(t)$ (the equation oriented with $A$ on the left).

**D3.** `IspMinimal.I1` takes explicit $t\in\mathcal{L}(K)$ and is the subset of all $A$ with $A\in\mathrm{Alg2}(t)$ and $\lVert A\rVert\le1$ (a conjunction in this order).

**D4.** `IspMinimal.l1` takes a polynomial $p\in\mathbb{C}[X]$ and returns the real number $\sum_{j\in\mathrm{supp}\,p}\lVert p_j\rVert$.

**D5.** `IspMinimal.ell` takes $p\in\mathbb{C}[X]$ and returns the real number $\sum_{j\in\mathrm{supp}\,p}j\cdot\lVert p_j\rVert$, with $j$ cast to $\mathbb{R}$ as the left factor.

**D6.** `IspMinimal.CoeffBound` takes explicit $t\in\mathcal{L}(K)$ and a real $L$ and is the proposition: $1\le L$, and for every $A\in I_1(t)$ there is $p\in\mathbb{C}[X]$ with $A=(X^2\cdot p)(t)$ and $l_1(p)+\mathrm{ell}(p)\le L$.

# Elementary facts D7 to D18

**D7.** `IspMinimal.mem_I1`: with $t,A\in\mathcal{L}(K)$ implicit, $A\in I_1(t)$ if and only if $A\in\mathrm{Alg2}(t)$ and $\lVert A\rVert\le1$. True by definition.

**D8.** `IspMinimal.l1_nonneg`: for $p\in\mathbb{C}[X]$, $0\le l_1(p)$.

**D9.** `IspMinimal.ell_nonneg`: for $p\in\mathbb{C}[X]$, $0\le\mathrm{ell}(p)$.

**D10.** `IspMinimal.ell_X2_mul_le`: for $p\in\mathbb{C}[X]$, $\mathrm{ell}(X^2\cdot p)\le2\cdot(l_1(p)+\mathrm{ell}(p))$. Proof: the support of $X^2p$ lies in the support of $p$ shifted by $2$, and its coefficient at $2+j$ is $p_j$ (`coeff_X_pow_mul'`), so $\mathrm{ell}(X^2p)=\sum_j(2+j)\lVert p_j\rVert\le\sum_j(2+2j)\lVert p_j\rVert$. (The source routes this through a private weighted sum $\sum_{j\in\mathrm{supp}}w_j\lVert p_j\rVert$, which may be computed over any finite set containing the support, is subadditive for $w\ge0$ and satisfies the triangle inequality for finite linear combinations; these facts are also used in D27.)

**D11.** `IspMinimal.zero_mem_Alg2`: for explicit $T\in\mathcal{L}(E)$, $0\in\mathrm{Alg2}(T)$ (the zero operator, type ascribed). Take $f=0$.

**D12.** `IspMinimal.zero_mem_I1`: for explicit $T\in\mathcal{L}(E)$, $0\in I_1(T)$.

**D13.** `IspMinimal.add_mem_Alg2`: with $T,S,S'\in\mathcal{L}(E)$ implicit, from $h:S\in\mathrm{Alg2}(T)$ and $h':S'\in\mathrm{Alg2}(T)$ conclude $S+S'\in\mathrm{Alg2}(T)$.

**D14.** `IspMinimal.smul_mem_Alg2`: with $T,S$ implicit, for explicit $a\in\mathbb{C}$ and $h:S\in\mathrm{Alg2}(T)$: $a\cdot S\in\mathrm{Alg2}(T)$.

**D15.** `IspMinimal.aeval_mul_mem_Alg2`: with $T,S$ implicit, for explicit $p\in\mathbb{C}[X]$ and $h:S\in\mathrm{Alg2}(T)$: $p(T)\cdot S\in\mathrm{Alg2}(T)$. If $S=(X^2f)(T)$ use the polynomial $p\cdot f$.

**D16.** `IspMinimal.mul_mem_Alg2`: with $T,S,S'$ implicit, from $h:S\in\mathrm{Alg2}(T)$ and $h':S'\in\mathrm{Alg2}(T)$: $S\cdot S'\in\mathrm{Alg2}(T)$. From D15.

**D17.** `IspMinimal.sum_mem_Alg2`: with $T$ implicit and an implicit index type $\iota$, for an explicit finite set $s$ of indices (`Finset`), a family $S:\iota\to\mathcal{L}(E)$ and $h:\forall i\in s,\ S_i\in\mathrm{Alg2}(T)$: $\sum_{i\in s}S_i\in\mathrm{Alg2}(T)$. Finset induction with D11, D13.

**D18.** `IspMinimal.pow_mem_Alg2`: for explicit $T\in\mathcal{L}(E)$ and $k\in\mathbb{N}$: $T^{k+2}\in\mathrm{Alg2}(T)$. Take $f=X^k$.

# Functional calculus estimates D19 to D26

**D19.** `IspMinimal.norm_pow_le_one`: for $A\in\mathcal{L}(E)$, $h_A:\lVert A\rVert\le1$ and $j\in\mathbb{N}$: $\lVert A^j\rVert\le1$. Induction; the identity has norm at most one.

**D20.** `IspMinimal.norm_aeval_le`: for $A\in\mathcal{L}(E)$, $h_A:\lVert A\rVert\le1$ and $p\in\mathbb{C}[X]$: $\lVert p(A)\rVert\le l_1(p)$. Use $p(A)=\sum_{j\in\mathrm{supp}\,p}p_j\cdot A^j$ and D19.

**D21.** `IspMinimal.norm_pow_intertwine`: for explicit $A\in\mathcal{L}(E)$, $B\in\mathcal{L}(F)$, $W\in\mathcal{L}(F,E)$, $h_A:\lVert A\rVert\le1$, $h_B:\lVert B\rVert\le1$ and $j\in\mathbb{N}$:
$$\lVert A^j\circ W-W\circ B^j\rVert\le j\cdot\lVert A\circ W-W\circ B\rVert,$$
with $j$ cast to $\mathbb{R}$. Induction, using $A^{j+1}W-WB^{j+1}=A(A^jW-WB^j)+(AW-WB)B^j$.

**D22.** `IspMinimal.norm_aeval_intertwine`: same $A,B,W,h_A,h_B$ and $p\in\mathbb{C}[X]$: $\lVert p(A)\circ W-W\circ p(B)\rVert\le\mathrm{ell}(p)\cdot\lVert A\circ W-W\circ B\rVert$. Expand over the support and apply D21 termwise.

**D23.** `IspMinimal.norm_aeval_sub_le`: for $A,B\in\mathcal{L}(E)$, $h_A:\lVert A\rVert\le1$, $h_B:\lVert B\rVert\le1$, $p\in\mathbb{C}[X]$: $\lVert p(A)-p(B)\rVert\le\mathrm{ell}(p)\cdot\lVert A-B\rVert$. D22 with $W$ the identity.

**D24.** `IspMinimal.norm_aeval_le_of_coeff`: with $p\in\mathbb{C}[X]$ and a real $L$ implicit, for explicit $h_p:l_1(p)+\mathrm{ell}(p)\le L$, $A\in\mathcal{L}(E)$ and $h_A:\lVert A\rVert\le1$: $\lVert p(A)\rVert\le L$.

**D25.** `IspMinimal.norm_aeval_sub_le_of_coeff`: with $p,L$ implicit, for $h_p$ as in D24, $A,B\in\mathcal{L}(E)$, $h_A:\lVert A\rVert\le1$, $h_B:\lVert B\rVert\le1$: $\lVert p(A)-p(B)\rVert\le L\cdot\lVert A-B\rVert$.

**D26.** `IspMinimal.norm_aeval_X2_sub_le_of_coeff`: same binders as D25; conclusion $\lVert(X^2\cdot p)(A)-(X^2\cdot p)(B)\rVert\le2\cdot L\cdot\lVert A-B\rVert$. From D23 and D10.

# The coefficient constant D27 to D30

**D27.** `IspMinimal.exists_coeffBound`: with the extra instance that $E$ is finite dimensional over $\mathbb{C}$, for explicit $t\in\mathcal{L}(E)$: there is a real $L$ with `CoeffBound` for $t$ and $L$.

Proof. First a private fact: there is $L'>0$ such that every $S\in\mathrm{Alg2}(t)$ equals $(X^2y)(t)$ for some $y$ with $l_1(y)\le L'\lVert S\rVert$ and $\mathrm{ell}(y)\le L'\lVert S\rVert$. Indeed $\varphi:y\mapsto(X^2y)(t)$ is linear from $\mathbb{C}[X]$ to $\mathcal{L}(E)$; its range $W$ is finite dimensional; take a basis $b_i$ of $W$ (`Module.finBasis`), preimages $y_i$ with $\varphi(y_i)=b_i$, and constants $C_i\ge0$ with $\lvert a_i(S)\rvert\le C_i\lVert S\rVert$ for the coordinate functionals $a_i$ (every linear functional on a finite dimensional normed space is bounded). With $N_i=l_1(y_i)+\mathrm{ell}(y_i)$ put $L'=1+\sum_iC_iN_i$. For $S\in W$ take $y=\sum_ia_i(S)\cdot y_i$; then $\varphi(y)=S$ and both weights of $y$ are at most $\sum_i\lvert a_i(S)\rvert N_i\le L'\lVert S\rVert$. Now take $L=1+2L'$: for $A\in I_1(t)$, $\lVert A\rVert\le1$ so $l_1(y)+\mathrm{ell}(y)\le2L'\le L$.

**D28.** `IspMinimal.Lconst`: with $E$ finite dimensional (instance), for explicit $t\in\mathcal{L}(E)$, the real number obtained by `Classical.choose` from D27 applied to $t$.

**D29.** `IspMinimal.Lconst_spec`: with $E$ finite dimensional, for $t\in\mathcal{L}(E)$: `CoeffBound` holds for $t$ and the constant D28 of $t$. It is `Classical.choose_spec`.

**D30.** `IspMinimal.one_le_Lconst`: with $E$ finite dimensional, for $t\in\mathcal{L}(E)$: $1\le$ the constant D28 of $t$.

# One Jordan block D31 to D35

Three private facts are used: (a) $(f\cdot g)(T)x=f(T)(g(T)x)$; (b) $(X^k\cdot g)(T)x=T^k(g(T)x)$; (c) if $T^q=0$ then $f(T)x=\sum_{a\in\mathrm{Fin}(q)}f_a\cdot T^ax$ (expand `aeval` as a sum over a range, `aeval_eq_sum_range'`, and drop the vanishing powers).

**D31.** `IspMinimal.IsBlock.pow_eq_zero`: with $T\in\mathcal{L}(K)$ and $q\in\mathbb{N}$ implicit, for explicit $h$: `IsBlock` of $T$ and $q$, conclude $T^q=0$. Every $\xi$ is $f(T)x_0$, and $T^qf(T)x_0=(X^qf)(T)x_0=0$ since $X^q$ divides $X^qf$.

**D32.** `IspMinimal.span_pow_of_cyclic`: with $T$, $q$ and $x_0\in K$ implicit, for explicit $h_T:T^q=0$ and $h_{cyc}:\forall\xi\in K,\ \exists f\in\mathbb{C}[X],\ f(T)x_0=\xi$: the $\mathbb{C}$-span (`Submodule.span`) of the range of the family $a\mapsto T^ax_0$, indexed by $a\in\mathrm{Fin}(q)$ with exponent the underlying natural number, equals $\top$. By fact (c).

**D33.** `IspMinimal.IsBlock.finrank_eq`: with $T,q$ implicit, for $h$: `IsBlock` of $T$ and $q$: $\mathrm{finrank}_{\mathbb{C}}K=q$. The family $T^ax_0$, $a\in\mathrm{Fin}(q)$, spans by D31, D32 and is linearly independent: if $\sum_ag_aT^ax_0=0$ then the polynomial $\sum_a$ `monomial` $a$ $g_a$ annihilates $x_0$, so $X^q$ divides it, so all its coefficients below $q$, which are the $g_a$, vanish (`X_pow_dvd_iff`). A basis with $q$ elements gives the dimension (`Basis.mk`, `finrank_eq_card_basis`).

**D34.** `IspMinimal.isBlock_of_cyclic`: with $K$ finite dimensional (instance) and $T,q,x_0$ implicit, for explicit $h_{fin}:\mathrm{finrank}_{\mathbb{C}}K=q$, $h_T:T^q=0$ and $h_{cyc}$ as in D32: `IsBlock` holds for $T$ and $q$. The spanning family of D32 has $q=\dim K$ members, hence is linearly independent (`linearIndependent_of_top_le_span_of_card_eq_finrank`). Take $x_0$ as cyclic vector. If $f(T)x_0=0$, fact (c) and independence give $f_a=0$ for $a<q$, i.e. $X^q\mid f$; conversely if $f=X^qg$ then $f(T)x_0=T^qg(T)x_0=0$.

**D35.** `IspMinimal.IsBlock.reach`: with $T\in\mathcal{L}(K)$ and $Q\in\mathbb{N}$ implicit; explicit, in order: $h$: `IsBlock` of $T$ and $Q$; $k\in\mathbb{N}$; $h_k:2\cdot k+1\le Q$; vectors $\xi,v\in K$; $h_\xi:\forall w\in K,\ T^kw\neq\xi$; $h_v:T^kv=0$. Conclusion: there is $S\in\mathrm{Alg2}(T)$ with $S\xi=v$.

Proof. Write $\xi=f(T)x_0$ and $v=p(T)x_0$. Then $f\neq0$ (otherwise $\xi=0=T^k0$). Factor $f=X^l\cdot g$ with $X\nmid g$ (`WfDvdMonoid.max_power_factor`, $X$ irreducible). We have $l<k$: if $l=k+m$ then $\xi=T^k\big((X^mg)(T)x_0\big)$, contradicting $h_\xi$. From $h_v$ and the block property, $X^Q\mid X^kp$. Since $l+2\le k+1\le Q-k$, write $Q=k+(l+2+m)$; cancelling $X^k$ gives $p=X^{l+2+m}\cdot p'$. As $X\nmid g$, $X^Q$ and $g$ are coprime: $a\cdot X^Q+b\cdot g=1$. Put $S=\big(X^2\cdot(X^m\cdot p'\cdot b)\big)(T)\in\mathrm{Alg2}(T)$. Then $S\xi-v=h(T)x_0$ with $h=X^{2+m}p'b\cdot X^lg-X^{l+2+m}p'=X^{l+2+m}p'(bg-1)=-X^Q\cdot a\cdot X^{l+2+m}p'$, which is divisible by $X^Q$, so $S\xi-v=0$.
