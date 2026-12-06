---
module: "src/Lib/General/LinearAlgebra/TensorChains.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b4c109763bab17cbb6243d9b2752ab79dbc8b6d5c121a1d66040739d2355a732", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 20, "verified": 1, "wrong": 5}
---

# Setting

The whole module lies in a noncomputable section. No special notation is introduced. All declarations except `New.tensor_eq_zero_of_separating` and the two `GL` results are stated inside the namespace `New`.

**Universes.** Wherever the source writes a bare universe-polymorphic `Type`, the type lives in an arbitrary universe, chosen separately for each declaration. The exception is the family $S:\mathbb N\to\mathrm{Type}$ in the tensor-chain part. Each $S_j$ lies in `Type` (universe 0). The modules $\mathrm{TensorChain}\,S\,j$ are objects of the category of $\mathbb C$-modules.

**Part 1, composition chains.** Ambient variables are types $R$, $n$ (arbitrary universes), with $R$ a commutative ring and $n$ a finite type with decidable equality.

**Part 2, tensor chains.** The namespaces `TensorProduct`, `LinearMap` and `Finset` are open. Ambient variables:
- $S:\mathbb N\to\mathrm{Type}$, explicit, each $S_j$ an additive commutative group and a $\mathbb C$-module.
- $M:\mathbb N\to\mathrm{Type}_*$, implicit, each $M_j$ an additive commutative group and a $\mathbb C$-module.
- A family $b$ of $\mathbb C$-bilinear maps $b_j:S_j\times M_j\to M_{j+1}$, written as linear maps $S_j\to(M_j\to M_{j+1})$.
- A family $t_j:S_j\to S_j$ of $\mathbb C$-linear maps.
- A family $f$ of elements $f_j\in S_j$.

Inside the namespace `New.TensorChain`, the argument $S$ becomes implicit. In each declaration the explicit arguments are those among $b,t,f$ that occur in it, in that order, followed by the declaration's own arguments.

**Part 3, tensor separation.** The namespaces `LinearMap`, `TensorProduct` and `Module` are open. Variables $k,U,V,W$ are types, with $U$ and $V$ additive commutative groups. $k$ and $W$ are unused.

---

## D1. `New.compUpTo`

Data: a family of modules $M_j$ over $R$ (implicit, indexed by $\mathbb N$, with additive-group and $R$-module structures) and, explicitly, a family of $R$-linear maps $L_j:M_j\to M_{j+1}$.

It defines, for every $j$, an $R$-linear map $\mathrm{compUpTo}\,L\,j:M_0\to M_j$ by recursion on $j$:
- for $j=0$ it is the identity;
- for $j+1$ it is $L_j\circ\mathrm{compUpTo}\,L\,j$.

So $\mathrm{compUpTo}\,L\,j=L_{j-1}\circ\cdots\circ L_0$.

## D2. `New.compUpTo_zero_apply`

Setting: $M$ and $L$ as in D1, with $M$ in an arbitrary universe. For $x\in M_0$, $\mathrm{compUpTo}\,L\,0\,x=x$. Proof: it holds by definitional unfolding.

## D3. `New.compUpTo_succ_apply`

Setting as in D2. For $j\in\mathbb N$ and $x\in M_0$, $\mathrm{compUpTo}\,L\,(j+1)\,x=L_j(\mathrm{compUpTo}\,L\,j\,x)$. Proof: definitional unfolding.

## D4. `New.exists_GL_smul_single`

Let $v:n\to R$ (implicit) satisfy: some coordinate $v_j$ is a unit of $R$. Let $i\in n$. Then there is $g\in \mathrm{GL}_n(R)$ with $g\cdot e_i=v$, where $e_i$ is the standard basis vector (the function equal to $1$ at $i$ and $0$ elsewhere) and the action is the usual action on column vectors.

Proof:
1. Choose $j$ with $v_j$ a unit.
2. Let $A$ be the identity matrix with its $j$-th column replaced by $v$. By Cramer's rule (`cramer_apply`), $\det A=v_j$, a unit. So $A$ is invertible and gives an element of $\mathrm{GL}_n(R)$.
3. Let $g=A\cdot\sigma$, where $\sigma$ is the permutation matrix swapping $j$ and $i$, taken as an element of $\mathrm{GL}_n(R)$.
4. Then $\sigma e_i=e_j$ and $Ae_j$ is the $j$-th column of $A$, namely $v$. This is checked coordinatewise by simplification.

## D5. `New.index_stabilizer_GL_vector`

Let $F$ be a finite field (any universe) and $u:n\to F$ with $u\ne0$. Then the stabilizer of $u$ in $\mathrm{GL}_n(F)$ has index $|F|^{|n|}-1$. Here $|F|$ is `Nat.card F` and $|n|$ is `Fintype.card n`.

Proof:
1. Pick $j$ with $u_j\neq0$.
2. Every nonzero $v$ lies in the orbit of $e_j$. This is D4, since a nonzero element of a field is a unit.
3. Hence the orbit of $u$ is the complement of $\{0\}$. The orbit of $u$ equals the orbit of $e_j$ (`orbit_eq_iff`, using step 2 for $u$). The orbit lies in the complement of $\{0\}$ because $g w=0$ iff $w=0$. The reverse inclusion is step 2.
4. The index of the stabilizer equals the size of the orbit (`index_stabilizer`). With step 3, `Set.ncard_compl` gives the size as the number of functions $n\to F$ minus one.
5. `Nat.card_fun` gives that number of functions as $|F|^{|n|}$.

---

## D6. `New.TensorChain`

Input: $S:\mathbb N\to\mathrm{Type}$, explicit, with the instances above. Output: a sequence of $\mathbb C$-modules defined by recursion:
- $T_0=\mathbb C$;
- $T_{j+1}=S_j\otimes_{\mathbb C}T_j$.

Here $T_j=\mathrm{TensorChain}\,S\,j$.

## D7. `New.TensorChain.pure`

Arguments: $f$ (a section $j\mapsto f_j\in S_j$, explicit) and $j\in\mathbb N$. It is an element of $T_j$.

It is obtained by applying `compUpTo` to the chain of modules $T_i$ and the maps $L_i:z\mapsto f_i\otimes z$ from $T_i$ to $T_{i+1}$, with $j$ steps, to $1\in\mathbb C=T_0$. Thus $\mathrm{pure}\,f\,j=f_{j-1}\otimes(f_{j-2}\otimes(\cdots(f_0\otimes1)))$.

## D8. `New.TensorChain.pure_zero`

$\mathrm{pure}\,f\,0=1\in\mathbb C$. Proof: definitional unfolding.

## D9. `New.TensorChain.pure_succ`

$\mathrm{pure}\,f\,(j+1)=f_j\otimes\mathrm{pure}\,f\,j$. Proof: definitional unfolding.

## D10. `New.TensorChain.liftInPairs`

Arguments: $b$ (explicit) and $i\in\mathbb N$. It is a $\mathbb C$-linear map
$$S_{2i}\otimes_{\mathbb C}S_{2i+1}\;\longrightarrow\;\mathrm{Hom}_{\mathbb C}(M_{2i},M_{2(i+1)}),$$
namely the linear extension of the bilinear assignment $(s,s')\mapsto b_{2i+1}(s')\circ b_{2i}(s)$. It is built by applying `TensorProduct.lift` to the flip of the composition bilinear map for linear maps $M_{2i}\to M_{2i+1}\to M_{2i+1+1}$, precomposed in its two slots with $b_{2i+1}$ and $b_{2i}$. The target index $2i+1+1$ is identified with $2(i+1)$.

## D11. `New.TensorChain.lift`

Arguments: $b$, a point $x\in M_0$, and $j\in\mathbb N$. It is a $\mathbb C$-linear map $\mathrm{lift}\,b\,x\,j:T_j\to M_j$, defined by recursion on $j$:
- for $j=0$, it is $c\mapsto c\,x$ from $\mathbb C$ to $M_0$;
- for $j+1$, it is the linear extension, via the universal property of the tensor product, of the bilinear map $(s,z)\mapsto b_j(s)(\mathrm{lift}\,b\,x\,j\,z)$.

## D12. `New.TensorChain.lift_zero_apply`

For $x\in M_0$ and $c\in\mathbb C$, $\mathrm{lift}\,b\,x\,0\,c=c\cdot x$. Proof: definitional unfolding.

## D13. `New.TensorChain.lift_succ_tmul`

For $x\in M_0$, $j$, $s\in S_j$ and $z\in T_j$: $\mathrm{lift}\,b\,x\,(j+1)(s\otimes z)=b_j(s)(\mathrm{lift}\,b\,x\,j\,z)$. Proof: definitional unfolding.

## D14. `New.TensorChain.lift_pure` (simp lemma)

Arguments: $b,f,x\in M_0,j$. Statement: $\mathrm{lift}\,b\,x\,j(\mathrm{pure}\,f\,j)=\mathrm{compUpTo}\,L\,j\,x$, where $L_i=b_i(f_i)\in\mathrm{Hom}(M_i,M_{i+1})$.

Proof by induction on $j$:
- Base: D8, D12, $1\cdot x=x$, then D2.
- Step: D9, D13, the induction hypothesis, then D3 read backwards.

## D15. `New.TensorChain.lift_sub`

For $x,y\in M_0$, $m\in\mathbb N$ and $s\in T_m$: $\mathrm{lift}\,b\,(x-y)\,m\,s=\mathrm{lift}\,b\,x\,m\,s-\mathrm{lift}\,b\,y\,m\,s$.

Proof by induction on $m$:
- Base: this is distributivity of scalar multiplication over subtraction, $c(x-y)=cx-cy$.
- Step: both sides are linear in $s$, so by `TensorProduct.ext'` it suffices to treat $s=u\otimes r$. After unfolding with D13, the claim is $b_m(u)(\mathrm{lift}\,b\,(x-y)\,m\,r)=b_m(u)(\mathrm{lift}\,b\,x\,m\,r)-b_m(u)(\mathrm{lift}\,b\,y\,m\,r)$. It follows from the induction hypothesis and additivity of $b_m(u)$.

## D16. `New.TensorChain.map`

Arguments: $t$ and $j$. It is a $\mathbb C$-linear endomorphism of $T_j$.

It is `lift` (D11) in the case $M_i=T_i$, $x=1\in\mathbb C$, and bilinear maps $b_i(s)(z)=t_i(s)\otimes z$. Thus on pure tensors it applies $t_i$ to each factor.

## D17. `New.TensorChain.map_pure` (simp lemma)

Arguments: $t,f,j$. Statement: $\mathrm{map}\,t\,j(\mathrm{pure}\,f\,j)=\mathrm{pure}\,(i\mapsto t_i(f_i))\,j$.

Proof: D14 specialised to $M_i=T_i$, the maps of D16 and $x=1$. Both sides then agree by unfolding definitions.

## D18. `New.TensorChain.pure_smul`

Explicit arguments in order: $f$, scalars $c:\mathbb N\to\mathbb C$, $m\in\mathbb N$, and a hypothesis. Implicit: another section $g$.

Hypothesis: $g_j=c_j\cdot f_j$ for every $j<m$. Conclusion: $\mathrm{pure}\,g\,m=\bigl(\prod_{j<m}c_j\bigr)\cdot\mathrm{pure}\,f\,m$.

Proof by induction on $m$:
- Base: the empty product is $1$, so use D8 on both sides.
- Step: unfold with D9. Rewrite $g_m$ using the hypothesis at $m$, and the inner pure tensor using the induction hypothesis (applicable because $j<m$ implies $j<m+1$). Split the product by `prod_range_succ_comm`. Conclude with $(c\,a)\otimes(c'\,w)=(c\,c')(a\otimes w)$ (`smul_tmul_smul`).

## D19. `New.TensorChain.pure_congr` (congruence lemma)

Implicit: sections $g,h$ and $m$. Hypothesis: $g_j=h_j$ for all $j<m$. Conclusion: $\mathrm{pure}\,g\,m=\mathrm{pure}\,h\,m$.

Proof: apply D18 with base section $h$, constant coefficients $1$, and section $g$. The product of ones is $1$, and $1\cdot z=z$.

## D20. `New.TensorChain.pure_sum`

Data:
- $Y:\mathbb N\to\mathrm{Type}_*$ (implicit), each $Y_j$ a finite type with a chosen `Fintype` structure;
- $g_j:Y_j\to S_j$ for each $j$;
- $n\in\mathbb N$ (implicit);
- a map $F$ sending each tuple $y\in\prod_{i<n}Y_i$ to a section $F(y)$ of $S$.

Hypothesis: for each $y$ and each $i<n$, $F(y)_i=g_i(y_i)$.

Conclusion:
$$\mathrm{pure}\Bigl(j\mapsto\sum_{a\in Y_j}g_j(a)\Bigr)\,n=\sum_{y\in\prod_{i<n}Y_i}\mathrm{pure}\,(F(y))\,n.$$

Proof by induction on $n$:
- Base: the index type of tuples is a singleton, so the sum has one term. Use `Fintype.sum_unique` and D8.
- Step: let $e:Y_n\times\prod_{i<n}Y_i\simeq\prod_{i<n+1}Y_i$ be the equivalence appending a last coordinate (`Fin.snocEquiv`).
  - From the hypothesis, $F(e(a,z))_n=g_n(a)$.
  - Also, $F(e(a,z))_i=g_i(z_i)$ for $i<n$. So the induction hypothesis applies, for each fixed $a$, to the family $z\mapsto F(e(a,z))$.
  - Reindex the right-hand sum along $e$ and split it as a double sum (`Fintype.sum_prod_type`).
  - Unfold the left side with D9. Expand with `sum_tmul` on the left and `tmul_sum` inside.
  - Match terms: for fixed $a$ and $z$, rewrite using D9, the last-coordinate identity and the induction hypothesis.

## D21. `New.TensorChain.liftInPairs_tmul`

For $i$, $s\in S_{2i}$, $s'\in S_{2i+1}$ and $y\in M_{2i}$: $\mathrm{liftInPairs}\,b\,i\,(s\otimes s')\,y=b_{2i+1}(s')\bigl(b_{2i}(s)(y)\bigr)$. Proof: definitional unfolding.

## D22. `New.TensorChain.compUpTo_liftInPairs_tmul`

Explicit arguments: $b$, $f$, $p\in\mathbb N$, $x\in M_0$.

Statement: apply `compUpTo` to the chain $M'_i=M_{2i}$ with maps $L'_i=\mathrm{liftInPairs}\,b\,i\,(f_{2i}\otimes f_{2i+1})$, for $p$ steps, to $x$. The result equals `compUpTo` of the chain $M_j$ with maps $b_j(f_j)$, taken for $2p$ steps, applied to $x$.

Proof by induction on $p$:
- Base: both sides are $x$ by unfolding.
- Step: rewrite with D3, the induction hypothesis and D21. The remainder is two applications of the successor rule for the right-hand `compUpTo`, which hold by definitional unfolding.

## D23. `New.TensorChain.ofPairs`

Arguments: a family $\tau$ with $\tau_i\in S_{2i}\otimes_{\mathbb C}S_{2i+1}$, and $p\in\mathbb N$. It is an element of $T_{2p}$.

It is `compUpTo` for the chain of modules $T_{2i}$ and the maps $\mathrm{liftInPairs}'\,i\,(\tau_i)$. Here $\mathrm{liftInPairs}'$ is D10 with $M_j=T_j$ and $b_j(s)(z)=s\otimes z$. It is taken for $p$ steps and applied to $1\in\mathbb C$.

## D24. `New.TensorChain.lift_ofPairs`

Explicit arguments: $b$, $\tau$, $p$, $x\in M_0$.

Statement: $\mathrm{lift}\,b\,x\,(2p)\,(\mathrm{ofPairs}\,\tau\,p)$ equals `compUpTo` for the chain $M_{2i}$ with maps $\mathrm{liftInPairs}\,b\,i\,(\tau_i)$, taken for $p$ steps and applied to $x$.

Proof by induction on $p$:
- Base: both sides are $1\cdot x=x$.
- Step: first prove an auxiliary identity, for $s\in S_{2p}\otimes S_{2p+1}$ and $r\in T_{2p}$:
$$\mathrm{lift}\,b\,x\,(2(p+1))\bigl(\mathrm{liftInPairs}'\,p\,s\,r\bigr)=\mathrm{liftInPairs}\,b\,p\,s\,\bigl(\mathrm{lift}\,b\,x\,(2p)\,r\bigr).$$
  - It is proved by induction on the tensor $s$. For pure tensors it holds by unfolding, using D13 twice. For sums both sides are additive in $s$.
  - Then rewrite with D3 and the induction hypothesis read backwards, and apply the auxiliary identity with $s=\tau_p$ and $r=\mathrm{ofPairs}\,\tau\,p$.

## D25. `New.TensorChain.map_ofPairs`

Explicit arguments: $t$, $\tau$, $p$.

Statement: $\mathrm{map}\,t\,(2p)(\mathrm{ofPairs}\,\tau\,p)=\mathrm{ofPairs}\,\tau'\,p$, where $\tau'_i=(t_{2i}\otimes t_{2i+1})(\tau_i)$, using `TensorProduct.map`.

Proof:
1. Write $m_j$ for the bilinear map $s\mapsto(z\mapsto s\otimes z)$ from $S_j$ to $\mathrm{Hom}(T_j,T_{j+1})$.
2. Show, for each $i$, that $\mathrm{liftInPairs}$ built from the family $m_j\circ t_j$ equals $\mathrm{liftInPairs}$ built from $m$, composed with $t_{2i}\otimes t_{2i+1}$. By `TensorProduct.ext'` it suffices to check pure tensors, where both sides agree by unfolding.
3. Apply D24 with $b_j=m_j\circ t_j$, the given $\tau$ and $x=1$. By the definition of `map`, this expresses the left-hand side as a `compUpTo` of the maps $\mathrm{liftInPairs}(m\circ t)\,i\,(\tau_i)$ applied to $1$.
4. Simplify using step 2, the formula for the value of a composite, and the definitions of `ofPairs` and $m$. This yields the right-hand side.

---

## D26. `New.tensor_eq_zero_of_separating`

Setting:
- $U,V$ are additive commutative groups.
- $R$ (any universe) is a commutative ring that is a domain and a principal ideal ring.
- $U$ and $V$ are $R$-modules, and $V$ is torsion-free over $R$.
- $\iota$ is an index type (any sort, possibly `Prop`-valued).
- $f:\iota\to\mathrm{Dual}_R(U)$ is a family of linear functionals (implicit).

Hypotheses, in order:
1. (Separation) For every $a\in U$: if $f_i(a)=0$ for all $i\in\iota$, then $a=0$.
2. $Z\in U\otimes_RV$.
3. For every $i$, the linear map $U\otimes V\to V$ with $u\otimes v\mapsto f_i(u)\,v$ sends $Z$ to $0$. This map is `lift` applied to the composite of $f_i$ with scalar multiplication.

Conclusion: $Z=0$.

Proof:
1. The singleton $\{Z\}$ is finite, so `exists_finite_submodule_right_of_setFinite` gives a finitely generated submodule $S\le V$ and $Z'\in U\otimes S$ whose image under $\mathrm{id}_U\otimes\mathrm{incl}$ is $Z$.
2. $S$ is finitely generated and torsion-free over a PID, so it is free. `Module.finBasis` gives a basis $e$ indexed by $\mathrm{Fin}(\mathrm{finrank}_R S)$.
3. By `eq_repr_basis_right`, $Z'=\sum_j c_j\otimes e_j$ for some coefficient family $c$ in $U$.
4. For each $i$, applying hypothesis 3 gives, after unfolding the sum and comparing in $V$, the relation $\sum_jf_i(c_j)\,e_j=0$.
5. By linear independence of $e$ (`Fintype.linearIndependent_iff`), $f_i(c_j)=0$ for all $i$ and $j$.
6. By hypothesis 1, each $c_j=0$. So $c=0$, hence $Z'=0$ and $Z=0$.
