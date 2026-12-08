---
module: "Minimal/Construction.lean"
declarations: []
author: "dial481"
writer: "claude-fable-5-2"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0e1a5fcc96982893da467f7c291c79fddce2f70525d23bfedbc457477fd06486", "reformalizer": "gpt-6.2-sol", "total": 9, "undecided": 0, "verified": 9, "wrong": 0}
---

# Setting

This module runs the induction of the construction. A *level* is one stage (a finite dimensional Hilbert space with a nilpotent Jordan block and some constants); a *link* records how the next level sits over the previous one; the second lemma shows every level has a next level with a link; choosing successively gives a sequence of levels and links, which is repackaged as a term of the context structure `IspMinimal.Tower`.

All of Mathlib is imported, with the earlier project files quoted in the context. Everything is in the namespace `IspMinimal`, in a noncomputable section, with `Polynomial` and `Module` open and the scoped notation of `InnerProductSpace` on, so $\langle x,y\rangle$ is `inner ℂ x y` (conjugate linear in $x$). Types are in `Type`.

Notation from the context. $\mathcal{L}(X,Y)$: continuous $\mathbb{C}$-linear maps; $\mathcal{L}(X)=\mathcal{L}(X,X)$ with operator norm. `IsBlock` is the Jordan block predicate; $I_1(T)$ is the set `I1`; $L(T)$ is the real constant `Lconst`; $\mathrm{ell}(p)$ is the real number `ell` of a polynomial; $p(T)$ is `aeval`. For a natural number $d$ and a space $K$: $P_d(K)$ is `Pw`, $\hat t=\mathrm{lift}_d\,t$, and `Vmap`, `Vminus`, `Vplus` (for $d$ and $K$) are the embedding $K\to P_d(K)$ and the two corner maps $P_d(K)\to K$; `sepOp` is the two-corner operator. Real fractions such as $\tfrac12$ are quotients of numerals.

# Levels and links

**D1.** `IspMinimal.Level` is a structure without parameters whose fields are, in this order and with these names:

1. `K`: a type (in `Type`);
2. `nacg`: a normed additive commutative group structure on $K$;
3. `ips`: a complex inner product space structure on $K$;
4. `fd`: $K$ is finite dimensional over $\mathbb{C}$ (fields 2 to 4 are written with instance brackets, and all three are registered as instances right after the structure);
5. `T`: an operator $T\in\mathcal{L}(K)$;
6. `q`: a natural number;
7. `one_le_q`: $1\le q$;
8. `block`: `IsBlock` holds for $T$ and $q$;
9. `τ`: a real number;
10. `μ`: a real number;
11. `μmin`: a real number;
12. `τ_pos`: $0<\tau$;
13. `μ_pos`: $0<\mu$;
14. `μmin_pos`: $0<\mu_{\min}$;
15. `μmin_le`: $\mu_{\min}\le\mu$;
16. `norm_T`: $\lVert T\rVert+\tau\le1$.

For a level $a$ I write $K_a,T_a,q_a,\tau_a,\mu_a,\mu^{\min}_a$.

**D2.** `IspMinimal.baseLevel` is the level with $K=\mathbb{C}$ (with its standard instances), $T=0$, $q=1$, $\tau=1$, $\mu=1$, $\mu_{\min}=1$. The proof fields: $1\le1$ by reflexivity; the three positivity fields by `one_pos`; $\mu_{\min}\le\mu$ by reflexivity; $\lVert0\rVert+1\le1$ by simplification; and the block field by the context lemma `isBlock_of_cyclic` with cyclic vector $1\in\mathbb{C}$: the dimension of $\mathbb{C}$ over itself is $1$ (`Module.finrank_self`), $0^1=0$, and every $\xi\in\mathbb{C}$ is the constant polynomial $C(\xi)$ evaluated at $0$ and applied to $1$ (`aeval_C`).

**D3.** `IspMinimal.Link` is a structure with three explicit parameters: a natural number $n$ and two levels $a$ and $b$ (in this order). Its fields, in order and with these names:

1. `V`: a $\mathbb{C}$-linear isometry from $K_a$ to $K_b$ (bundled `LinearIsometry`);
2. `Vm`: a map $V^-\in\mathcal{L}(K_b,K_a)$;
3. `Vp`: a map $V^+\in\mathcal{L}(K_b,K_a)$;
4. `τ_half`: $\tau_b\le\tau_a/2$;
5. `γ_le`: $24\cdot L(T_a)\cdot\tau_b\le(1/2)^{n+3}\cdot\mu^{\min}_a$;
6. `μmin_eq`: $\mu^{\min}_b=\min(\mu^{\min}_a,\mu_b)$;
7. `inter`: $\forall v\in K_a,\ \lVert T_b(Vv)-V(T_av)\rVert\le\tau_b\cdot\lVert v\rVert$;
8. `aeval_le`: $\forall p\in\mathbb{C}[X],\ \lVert p(T_b)\rVert\le\lVert p(T_a)\rVert+\mathrm{ell}(p)\cdot\tau_b$;
9. `Vm_V`: $\forall v\in K_a,\ V^-(Vv)=v$;
10. `Vp_V`: $\forall v\in K_a,\ V^+(Vv)=v$;
11. `pyth`: $\forall v\in K_b,\ \big(\lVert V^-v\rVert^2+\lVert V^+v\rVert^2\big)/2\le\lVert v\rVert^2$;
12. `reach`: $\forall v\,w\in K_b,\ \lVert v\rVert\le2\to\lVert w\rVert\le2\to\tfrac12\le\lVert V^-v\rVert\to\tfrac12\le\lVert V^+w\rVert\to\exists A\in I_1(T_b),\ \mu_b\le\mathrm{Re}\,\langle w,Av\rangle$;
13. `split`: $\forall A_p\,A_m\in\mathcal{L}(K_a),\ A_p\in I_1(T_a)\to A_m\in I_1(T_a)\to\exists G\in I_1(T_b)$ such that for all $v,w\in K_b$
$$\Big\lVert\langle w,Gv\rangle-\frac{\langle V^+w,A_p(V^+v)\rangle+\langle V^-w,A_m(V^-v)\rangle}{2}\Big\rVert\le24\cdot L(T_a)\cdot\tau_b\cdot\lVert v\rVert\cdot\lVert w\rVert;$$
14. `rank_lt`: $\mathrm{finrank}_{\mathbb{C}}K_a<\mathrm{finrank}_{\mathbb{C}}K_b$.

# The inductive step

**D4.** `IspMinimal.Level.exists_next`. For an explicit level $a$ and an explicit natural number $n$: the sigma type of pairs $(b,\lambda)$, with $b$ a level and $\lambda$ a link with parameters $n,a,b$, is nonempty (`Nonempty` of the dependent pair type $\Sigma\,b,\ \mathrm{Link}\ n\ a\ b$).

Proof. Put
$$\tau'=\min\Big(\frac{\tau_a}{2},\ \frac{(1/2)^{n+3}\mu^{\min}_a}{24\,L(T_a)}\Big).$$
Since $L(T_a)\ge1$ (`one_le_Lconst`), $\tau_a>0$, $\mu^{\min}_a>0$: $\tau'>0$, $\tau'\le\tau_a/2$, $24L(T_a)\tau'\le(1/2)^{n+3}\mu^{\min}_a$, and $\lVert T_a\rVert+\tau'\le1$. Apply the context theorem `lemma2` to $T_a,q_a$, the block field, $1\le q_a$, $\tau'$: it gives $d\ge2$, an operator $S$ on $P_d(K_a)$ and $\mu'>0$ with: $S$ a block of size $q_a(d+1)$; $\lVert S-\hat T_a\rVert\le\tau'$; $\lVert S\rVert\le1$; the reach property for `Vminus`, `Vplus` and $\mu'$; and the approximation of every `sepOp` of $A_p,A_m\in I_1(T_a)$ by some $G\in I_1(S)$ within $24L(T_a)\tau'$.

The new level $b$: $K=P_d(K_a)$, $T=S$, $q=q_a(d+1)$, $\tau=\tau'$, $\mu=\mu'$, $\mu_{\min}=\min(\mu^{\min}_a,\mu')$; its proof fields are immediate ($\lVert S\rVert\le\lVert\hat T_a\rVert+\tau'\le\lVert T_a\rVert+\tau'$ by `norm_lift_le`, and $\lVert T_a\rVert + \tau' \le 1 - \tau_a + \tau_a/2$; for `norm_T` one needs $\lVert S\rVert+\tau'\le\lVert T_a\rVert+2\tau'\le\lVert T_a\rVert+\tau_a\le1$).

The link: $V$ is `Vmap` for $d$ and $K_a$, as a linear map together with the norm identity `norm_Vmap` (valid since $d\ge1$); $V^-$ is `Vminus`, $V^+$ is `Vplus`. Fields 4 and 5 were shown above, field 6 holds by reflexivity. Field 7: $S(Vv)-V(T_av)=(S-\hat T_a)(Vv)$ by `lift_Vmap`, and $\lVert Vv\rVert=\lVert v\rVert$. Field 8: $\lVert p(S)\rVert\le\lVert p(\hat T_a)\rVert+\lVert p(S)-p(\hat T_a)\rVert$, with $\lVert p(S)-p(\hat T_a)\rVert\le\mathrm{ell}(p)\lVert S-\hat T_a\rVert$ (`norm_aeval_sub_le`) and $p(\hat T_a)=\mathrm{lift}_d(p(T_a))$ (`aeval_lift`, `norm_lift_le`). Fields 9, 10, 11 are `Vminus_Vmap`, `Vplus_Vmap`, `pyth_V`. Field 12 is the reach property. Field 13: with $G$ from the approximation property, `inner_sepOp_V` identifies the averaged expression with $\langle w,\mathrm{sepOp}\,v\rangle$, so the left side is $\lvert\langle w,(G-\mathrm{sepOp})v\rangle\rvert\le\lVert G-\mathrm{sepOp}\rVert\lVert v\rVert\lVert w\rVert$. Field 14: `finrank_Pw` and `IsBlock.finrank_eq` give $q_a<q_a(d+1)$.

# The sequences and the tower

**D5.** `IspMinimal.levelSeq` is a sequence of levels, $\mathbb{N}\to\mathrm{Level}$, defined by recursion: at $0$ it is the base level D2; at $n+1$ it is the first component of the pair obtained by `Classical.choice` from D4 applied to the level at $n$ and the number $n$.

**D6.** `IspMinimal.linkSeq` takes an explicit natural number $n$ and returns a link with parameters $n$, the level at $n$ and the level at $n+1$ of D5: the second component of the same chosen pair (`Classical.choice` of D4 for the level at $n$ and the number $n$).

**D7.** `IspMinimal.μmin_le_μ`. For explicit natural numbers $k,n$ and $h:k\le n$: the $\mu_{\min}$ field of the level at $n$ is at most the $\mu$ field of the level at $k$. Induction on $n$. For $n=0$, $k=0$ and it is field 15. For $n+1$: if $k=n+1$ it is field 15; if $k\le n$, link field 6 gives $\mu^{\min}_{n+1}=\min(\mu^{\min}_n,\mu_{n+1})\le\mu^{\min}_n\le\mu_k$.

**D8.** `IspMinimal.tower` is a term of the context structure `Tower` (no arguments). Writing $a_n$ for the level at $n$ (D5) and $\lambda_n$ for the link at $n$ (D6), its data fields are: `K` at $n$ is $K_{a_n}$; `T` at $n$ is $T_{a_n}$; `V`, `Vm`, `Vp` at $n$ are the corresponding fields of $\lambda_n$; `τ` at $n$ is $\tau_{a_n}$; `μ` at $n$ is $\mu_{a_n}$ (the three instance fields are those of the levels). Its proof fields: `τ_pos`, `μ_pos` from the levels; `τ_zero`, `μ_zero` by reflexivity (the base level has both equal to $1$); `τ_half` from $\lambda_n$; `γ_le` for $k\le n$ from link field 5 followed by D7, multiplying by the nonnegative $(1/2)^{n+3}$; `norm_T` at $n$, i.e. $\lVert T_{a_n}\rVert+\tau_{a_{n+1}}\le1$, from the level field 16, $\tau_{a_{n+1}}\le\tau_{a_n}/2$ and $\tau_{a_{n+1}}>0$; and `inter`, `aeval_le`, `Vm_V`, `Vp_V`, `pyth`, `reach`, `split`, `rank_lt` at $n$ are the fields of the same names of $\lambda_n$.

**D9.** `IspMinimal.exists_tower`: the type `Tower` is nonempty (`Nonempty Tower`), witnessed by D8.
