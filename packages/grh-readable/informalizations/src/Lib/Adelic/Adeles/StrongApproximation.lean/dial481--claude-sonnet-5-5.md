---
module: "src/Lib/Adelic/Adeles/StrongApproximation.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "11c1dec37f3b2d38371436ee06a4cb99d93badd8e11bf90d74914d63eb6d80f7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 45, "undecided": 8, "verified": 18, "wrong": 19}
---

# Setting

Everything lives in namespace `New`, except D43 and D44, which are in the root namespace. The opened namespaces only affect name resolution. Every type variable is allowed to live in an arbitrary universe; none is forced into `Type`.

**Part 1 (D1–D9).**
- `E` is a field with a `CMType E` structure, i.e. a CM number field with a chosen complex embedding $\Phi_w$ at each infinite place $w$.
- `n` is a finite type with decidable equality.
- $s : n\to\mathbb Z^\times$ is a sign vector.
- $V$ is an explicit variable of type `Space E n s`.
- D1 is an exception: there `E` is only a field with `NumberField E`.

**Part 2 (D10–D25).**
- `E` is a number field.
- From D19 on, `E` is also totally complex and carries a `PlaceEmbedding E`.
- D18 additionally assumes `IsCMField E` explicitly.

**Part 3 (D26–D29).**
- `E`, `m`, `n` are types, and `E` is a number field.
- D26 assumes `IsCMField E`.
- D27 assumes `CMType E`.
- D28 and D29 assume `E` totally complex with `PlaceEmbedding E`, and `m`, `n` finite.

**Part 4 (D30–D35).** `E` is a totally complex number field with `PlaceEmbedding E`. D35 is stated outside the namespace block, under the full name `New.Exchange.denseRange_rat_matrix_add`. It assumes `CMType E` for its `E`.

**Part 5 (D36–D39).**
- `E` is a totally complex number field with `PlaceEmbedding E`.
- $\mathbb A_E$ carries `volume`.
- The compact quotient $\mathbb A_E/\mathrm{ratAdeles}$ carries the Borel σ-algebra, and the Haar probability measure on it is written $\mathrm{addHaar}(\top)$.

**Part 6 (D40–D45).** `E` is an explicit variable: a number field with `IsCMField E`.

**Noncomputability.** D3 is noncomputable. D31 is a noncomputable abbreviation. D43 is a noncomputable instance.

**Notation.**
- $\mathbb A_f$ is `𝔸f E`, the finite adeles.
- $\mathbb A=\mathbb A_E=(\text{InfinitePlace }E\to\mathbb C)\times\mathbb A_f$.
- $\hat O$ is the subring of integral finite adeles.
- $\psi_f$ is the standard additive character $\mathbb A_f\to$ Circle.
- `stdAddChar E` is the standard additive character of $\mathbb A$.
- $\mathbf e(t)=e^{2\pi i t}$ is `Real.fourierChar`.
- `toAdele` is the diagonal embedding $E\to\mathbb A$, and `ratAdeles E` is its range.
- $\mathrm{star}$ is the involution.

---

## D1. `New.instNontrivial𝔸f` (instance)

For a field $E$ that is a number field, the ring $\mathbb A_f$ is nontrivial.

Proof. The ring of integers is not a field, so it has a maximal ideal. Via the equivalence between the maximal spectrum and `HeightOneSpectrum`, this gives a finite place $w$. The evaluation homomorphism $\mathbb A_f\to E_w$ goes into a nontrivial ring. A ring homomorphism into a nontrivial ring forces its domain to be nontrivial.

## D2. `New.Space.adeleMatrix_ratEmbed` (theorem)

For $\gamma\in U(V.J)$, the adelic matrix of $V.\mathrm{ratEmbed}(\gamma)\in G$ equals
$$V.x^{-1}\cdot \gamma^{\mathrm{toAdele}}\cdot V.x,$$
where $\gamma$ is viewed as an $n\times n$ matrix over $E$, $\gamma^{\mathrm{toAdele}}$ is its entrywise image in $\mathbb A$, and $V.x^{\pm1}$ are the underlying matrices of the units.

Proof: it holds by definitional unfolding of `ratEmbed` and `toRatCoords`.

## D3. `New.Space.xFin` (def, noncomputable)

$V.\mathrm{xFin}\in GL_n(\mathbb A_f)$ is the finite part of the point $V.x$. It is the image of $V.x$ under the map $GL_n(\mathbb A)\to GL_n(\mathbb A_f)$ induced by the second-projection ring homomorphism $\mathbb A\to\mathbb A_f$. It is registered as a local simp lemma.

## D4. `New.Space.coe_embFin` (theorem)

For $\gamma\in U(V.J)$, the element $V.\mathrm{embFin}(\gamma)\in G_f$, viewed in $GL_n(\mathbb A_f)$, equals
$$V.\mathrm{xFin}^{-1}\cdot \iota(\gamma)\cdot V.\mathrm{xFin},$$
where $\iota$ is the map $GL_n(E)\to GL_n(\mathbb A_f)$ induced by `algebraMap`, applied to $\gamma\in GL_n(E)$.

Proof. `embFin` is the second component of `ratEmbed`. Unfolding, the left side is the image under the second-projection-induced map of $x^{-1}\cdot\gamma^{\mathrm{toAdele}}\cdot x$. Push that map through the product and inverse (multiplicativity twice, then compatibility with inverse). The two sides then agree by definitional unfolding, because the finite component of `toAdele` is `algebraMap`.

## D5. `New.stdSpace_embFin` (theorem, simp)

For $\gamma\in U((\mathrm{stdSpace}\ E\ n).J)$, the underlying element of $GL_n(\mathbb A_f)$ of $(\mathrm{stdSpace}\ E\ n).\mathrm{embFin}(\gamma)$ is $\iota(\gamma)$, the image of $\gamma$ under the map induced by `algebraMap`.

Proof. Simplify using D4. For the standard space $x=1$, so $\mathrm{xFin}=1$ and the conjugation disappears.

## D6. `New.Space.fact_embFin_injective` (instance)

The statement `Fact (embFin is injective)` holds, i.e. $V.\mathrm{embFin}$ is injective.

Proof. Two elements of $G_f$ are equal iff their underlying matrices are (`Gf.val_ext_iff`). By D4, equal images give equal conjugates of $\iota(\gamma)$ and $\iota(\gamma')$. Cancelling the invertible $\mathrm{xFin}$ shows the $GL_n(\mathbb A_f)$-images agree, hence the entries agree. Since `algebraMap` is injective, $\gamma=\gamma'$.

## D7. `New.Space.ratEmbed_injective` (theorem)

$V.\mathrm{ratEmbed}: U(V.J)\to G$ is injective.

Proof. `embFin` is the composite of `ratEmbed` with the second projection. It is injective by D6. If a composite $f\circ g$ is injective then $g$ is injective.

## D8. `New.Space.discreteTopology_Gamma` (instance)

The subgroup $V.\Gamma\subseteq G$ (the range of `ratEmbed`) is discrete in the subspace topology.

Proof.
1. Each $g\in V.\Gamma$ equals $\mathrm{ratEmbed}(\gamma)$ for some $\gamma$. The matrix of $V.\mathrm{toRatCoords}(g)$ is then $\gamma^{\mathrm{toAdele}}$, so it lies in `ratMatrices E n n`.
2. Define $f:V.\Gamma\to \mathrm{ratMatrices}\,E\,n\,n$ by $g\mapsto$ the matrix of $V.\mathrm{toRatCoords}(g)$.
3. $f$ is continuous. It is $g\mapsto$ the adelic matrix of $g$ (continuous by `G.continuous_adeleMatrix`, composed with the subtype inclusion), multiplied by constant matrices on both sides.
4. $f$ is injective, because the underlying-matrix map on units is injective and `toRatCoords` is injective.
5. `ratMatrices E n n` is discrete, by the instance `isCovolOneLattice_ratMatrices`. A space admitting a continuous injection into a discrete space is discrete.

## D9. `New.Space.instDiscreteTopologySubtypeGMemSubgroupMapGeneralLinearGroupUJRatEmbed` (instance)

For any implicit subgroup $S\le U(V.J)$, the subgroup $\mathrm{ratEmbed}(S)\le G$ is discrete.

Proof. It is contained in $V.\Gamma$ (the image of any subgroup lies in the range). Discreteness is inherited by subsets, so D8 applies.

---

## D10. `New.isOfFinOrder_ψf` (theorem)

For $x\in\mathbb A_f$, the complex number $\psi_f(x)$ has finite multiplicative order.

Proof. Apply `exists_forall_mul_mem_Ô` to the one-element family consisting of $x$. This gives $N\ne0$ with $Nx\in\hat O$. Then $\psi_f(x)^N=\psi_f(N x)=1$ by `ψf_eq_one_of_mem`. So $N>0$ witnesses finite order.

## D11. `New.continuous_ψf` (theorem, fun_prop)

$\psi_f:\mathbb A_f\to$ Circle is continuous.

Proof. $\psi_f$ is constantly $1$ on $\hat O$, so it is continuous on $\hat O$. Since $\hat O$ is open and contains $0$, $\psi_f$ is continuous at $0$. A group homomorphism continuous at the identity is continuous.

## D12. `New.stdAddChar_eq_mul_ψf` (theorem)

For $x\in\mathbb A$, as elements of Circle,
$$\mathrm{stdAddChar}(x)=\mathbf e\Big(-\sum_{w}2\,\mathrm{Re}\,(x.1\,w)\Big)\cdot\psi_f(x.2).$$
Proof: by definition (definitional unfolding).

## D13. `New.continuous_stdAddChar` (theorem, fun_prop)

`stdAddChar E` is continuous.

Proof. Rewrite the function using D12. It is the product of $\mathbf e$ composed with a continuous real-valued function and of $\psi_f$ composed with the second projection. Continuity follows by the continuity tactic, using D11.

## D14. `New.exists_ψf_eq_fourierChar` (theorem)

For $x\in\mathbb A_f$ there is $q\in\mathbb Q$ with $\psi_f(x)=\mathbf e(q)$.

Proof. By `exists_sub_mem_Ô` pick $a\in E$ with $x-a\in\hat O$. Take $q=\mathrm{Tr}_{E/\mathbb Q}(a)$. By `ψf_coe`, $\psi_f(a)=\mathbf e(q)$. The ratio $\psi_f(x)/\psi_f(a)=\psi_f(x-a)$ equals $1$ by `ψf_eq_one_of_mem`.

## D15. `New.forall_ψf_mul_eq_one_iff` (theorem)

For $x\in\mathbb A_f$:
$$\big(\forall u\in\hat O,\ \psi_f(ux)=1\big)\iff\big(\forall d\in\mathfrak D_{E/\mathbb Z},\ d\,x\in\hat O\big),$$
where $\mathfrak D$ is `differentIdeal ℤ (𝓞 E)`, and $d$ is mapped into $\mathbb A_f$.

Proof. Choose $a\in E$ with $x-a\in\hat O$. Then run through equivalences.
- For $u\in\mathcal O_E$: $\psi_f(ux)=\mathbf e(\mathrm{Tr}(ua))$. This uses $x=(x-a)+a$, triviality of $\psi_f$ on $\hat O$, and `ψf_coe`.
- For $d\in\mathcal O_E$: $dx\in\hat O$ iff $da$ is integral over $\mathbb Z$.
- The condition for all $u\in\hat O$ is equivalent to the condition for all $u\in\mathcal O_E$. One direction is trivial. The other uses density of the image of $\mathcal O_E$ in $\hat O$ (`denseRange_algebraMap_Ô`), continuity, and `DenseRange.eq`.
- By `fourierChar_eq_one_iff`, this becomes $\mathrm{Tr}(ua)\in\mathbb Z$ for all $u\in\mathcal O_E$.
- That says $a$ lies in the $\mathbb Z$-trace dual of the fractional ideal $1$. By `coeIdeal_differentIdeal` and inversion, this is the inverse of the different ideal.
- That in turn means $da$ is integral for every $d$ in the different ideal. By the $d$-equivalence above, this is the right-hand side.

## D16. `New.eq_zero_of_forall_mul_integral` (theorem)

If $a\in\mathbb A_f$ and $xa\in\hat O$ for every $x\in\mathbb A_f$, then $a=0$.

Proof. It suffices to show $a$ lies in every neighbourhood $U$ of $0$ (T0 argument). By `mem_nhds_zero_finAdele_iff` there is $N\ne0$ with $N\hat O\subseteq U$. The natural number $N$ is a unit $u$ of $\mathbb A_f$ (`isUnit_natCast_finAdele`). The hypothesis gives $u^{-1}a\in\hat O$, so $a=N(u^{-1}a)\in U$.

## D17. `New.eq_of_forall_ψf_mul_eq` (theorem)

If $a,b\in\mathbb A_f$ satisfy $\psi_f(ta)=\psi_f(tb)$ for all $t\in\mathbb A_f$, then $a=b$.

Proof. By D16 applied to $a-b$, it suffices to show $x(a-b)\in\hat O$ for each $x$. Write $x=\mathrm{disc}(E)\cdot c$, which is possible since multiplication by the nonzero integer $\mathrm{disc}(E)$ is surjective on $\mathbb A_f$. For $u\in\hat O$, $\psi_f(uc(a-b))=\psi_f(uca)/\psi_f(ucb)=1$ by hypothesis. The disc lies in the different ideal (`discr_mem_differentIdeal`), so D15 gives $\mathrm{disc}(E)\,c\,(a-b)\in\hat O$, i.e. $x(a-b)\in\hat O$.

## D18. `New.ψf_star` (theorem)

For $E$ with `IsCMField E` and $x\in\mathbb A_f$: $\psi_f(\mathrm{star}\,x)=\psi_f(x)$.

Proof. The trace is invariant under the conjugation automorphism of $E$, so $\mathrm{Tr}(\mathrm{star}\,a)=\mathrm{Tr}(a)$. For $x$ in the image of $E$, star commutes with `algebraMap`, so the identity follows from `ψf_coe`. Both sides are continuous in $x$ (`ContinuousStar`, D11) and $E$ is dense in $\mathbb A_f$ (`denseRange_algebraMap_finAdele`), so `DenseRange.eq` gives equality everywhere.

---

## D19. `New.abs_norm_eq_prod_norm_sq` (theorem)

For $x\in E$:
$$|N_{E/\mathbb Q}(x)|=\prod_{v\in\text{InfinitePlace }E}\|\Phi_v(x)\|^2.$$
Proof. By `prod_eq_abs_norm`, the absolute norm is the product over infinite places of $v(x)$ (with the multiplicities for complex places). Since $E$ is totally complex, each $v$ is the place induced by $\Phi_v$ (`mk_Φ`), so $v(x)=\|\Phi_v x\|$ and every factor is a square.

## D20. `New.one_le_prod_norm_Φ` (theorem)

If $y\in E$ is integral over $\mathbb Z$ and $y\ne0$, then $1\le\prod_v\|\Phi_v(y)\|$.

Proof. View $y$ as an element $z$ of $\mathcal O_E$. Its norm is a nonzero integer, so its absolute value is at least $1$. By D19 this gives $\prod_v\|\Phi_vy\|^2\ge1$. Using `prod_pow` and `one_le_sq_iff₀`, the product is $\ge1$.

## D21. `New.trace_eq_sum_Φ` (theorem)

For $x\in E$:
$$\mathrm{Tr}_{E/\mathbb Q}(x)=\sum_w2\,\mathrm{Re}(\Phi_w x)\quad(\text{in }\mathbb R).$$
Proof. The trace is the sum of all complex embeddings of $x$ (`trace_eq_sum_embeddings`, reindexed via the equivalence of ring homomorphisms and $\mathbb Q$-algebra homomorphisms). Take real parts. By `sum_embeddings_eq_sum_pairs`, the embeddings pair up as $\Phi_w$ and its conjugate, whose real parts coincide, giving $2\mathrm{Re}(\Phi_w x)$.

## D22. `New.stdAddChar_toAdele` (theorem, simp)

For $x\in E$: $\mathrm{stdAddChar}(\mathrm{toAdele}\,x)=1$.

Proof. Use D12. The infinite part equals $\mathbf e(-\mathrm{Tr}\,x)$ by D21. The finite part is $\psi_f(x)=\mathbf e(\mathrm{Tr}\,x)$ by `ψf_coe`. The product is $1$.

## D23. `New.exists_eq_Φ_of_forall_sum_re_rat` (theorem)

Let $z:\text{InfinitePlace }E\to\mathbb C$. Assume that for every $b\in E$ there is $q\in\mathbb Q$ with
$$\sum_w2\,\mathrm{Re}(\Phi_w(b)\,z_w)=q.$$
Then there is $a\in E$ with $z_w=\Phi_w(a)$ for all $w$.

Proof.
1. Let $v$ be the integral basis of $E$ over $\mathbb Q$, indexed by $\iota$.
2. By `exists_mixedEquiv`, there is a real-linear equivalence $e$ from the mixed space to $\text{InfinitePlace }E\to\mathbb C$ sending the mixed embedding of $x$ to $(\Phi_w x)_w$. Pushing the lattice basis of the mixed space through $e$ gives a real basis $\beta$ of $\text{InfinitePlace }E\to\mathbb C$ with $\beta_i=(\Phi_w(v_i))_w$.
3. Therefore $z_w=\sum_ic_i\Phi_w(v_i)$ for some real $c_i$.
4. By D21, for every $b\in E$, $\sum_w2\mathrm{Re}(\Phi_w(b)z_w)=\sum_ic_i\,\mathrm{Tr}(b\,v_i)$.
5. Take $b$ to be the trace-dual basis vector $v^\vee_j$. The sum collapses to $c_j$, so the hypothesis makes $c_j$ a rational $q_j$.
6. Then $a=\sum_iq_iv_i$ works.

## D24. `New.mem_ratAdeles_of_stdAddChar_eq_one` (theorem)

Let $x\in\mathbb A$. If $\mathrm{stdAddChar}(\mathrm{toAdele}(a)\cdot x)=1$ for all $a\in E$, then $x\in\mathrm{ratAdeles}\,E$.

Proof.
1. Put $T(b)=\sum_w2\mathrm{Re}(\Phi_w(b)\,x.1\,w)$. By D12 the hypothesis says $\mathbf e(-T(b))\,\psi_f(b\,x.2)=1$.
2. By D14, $\psi_f(b\,x.2)=\mathbf e(q)$ for some $q\in\mathbb Q$. Then $\mathbf e(-T(b)+q)=1$, so by `fourierChar_eq_one_iff` the number $-T(b)+q$ is an integer $k$. Hence $T(b)=q-k$ is rational.
3. D23 yields $a\in E$ with $x.1=(\Phi_w a)_w$.
4. By D21, $T(b)=\mathrm{Tr}(ba)$. So $\psi_f(ba)=\mathbf e(T(b))=\psi_f(b\,x.2)$, where $ba$ is mapped into $\mathbb A_f$.
5. This holds for all $b\in E$. Both sides are continuous in $b\in\mathbb A_f$ and $E$ is dense, so it holds for all $t\in\mathbb A_f$ in place of $b$.
6. By D17, $a=x.2$ in $\mathbb A_f$. Hence $x=\mathrm{toAdele}(a)$.

## D25. `New.eq_zero_of_forall_stdAddChar_eq_one` (theorem)

If $x\in\mathbb A$ and $\mathrm{stdAddChar}(u\,x)=1$ for all $u\in\mathbb A$, then $x=0$.

Proof. Specialising to $u=\mathrm{toAdele}(b)$ and using D24, $x=\mathrm{toAdele}(a)$ for some $a\in E$. Specialising to $u=(0,t)$ and using D12 gives $\psi_f(ta)=1=\psi_f(t\cdot0)$ for all $t$. By D17, $a=0$ in $\mathbb A_f$. So $a=0$ in $E$ and $x=0$.

---

## D26. `New.ψf_inv_two_mul_add_star` (theorem)

For $E$ with `IsCMField E` and $x\in\mathbb A_f$:
$$\psi_f\big(2^{-1}(x+\mathrm{star}\,x)\big)=\psi_f(x),$$
with $2^{-1}\in E$ mapped into $\mathbb A_f$.

Proof. By D18 applied to $2^{-1}x$, $\psi_f(2^{-1}\mathrm{star}\,x)=\psi_f(2^{-1}x)$. Also $2^{-1}x+2^{-1}x=x$. Therefore
$\psi_f(2^{-1}(x+\mathrm{star}\,x))=\psi_f(2^{-1}x)\psi_f(2^{-1}\mathrm{star}\,x)=\psi_f(2^{-1}x)^2=\psi_f(x)$.

## D27. `New.stdAddChar_inv_two_mul_add_star` (theorem)

For $E$ with `CMType E` and $x\in\mathbb A$:
$$\mathrm{stdAddChar}\big(\mathrm{toAdele}(2^{-1})\cdot(x+\mathrm{star}\,x)\big)=\mathrm{stdAddChar}(x).$$
Proof. Expand with D12. The finite factor is D26. For the infinite factor, the real part of $2^{-1}(x_w+\bar x_w)$ is $\mathrm{Re}\,x_w$, because $\mathrm{Re}\,x_w+\mathrm{Re}\,x_w=2\,\mathrm{Re}\,x_w$.

## D28. `New.isDualFamily_ratAdeles` (instance)

The family indexed by the additive group $E$, $\chi_a(x)=\mathrm{stdAddChar}(\mathrm{toAdele}(a)\cdot x)$ for $a\in E$ and $x\in\mathbb A$, is a dual family for the subgroup $\mathrm{ratAdeles}\,E$. The six fields hold as follows.
- **periodic.** Each $\chi_a$ is continuous, by D13 and continuity of multiplication. It is periodic under $\mathrm{ratAdeles}\,E$, because the character is additive and $\mathrm{toAdele}(a)\,\mathrm{toAdele}(b)=\mathrm{toAdele}(ab)$ is killed by the character (D22).
- **add_left, add_right.** Additivity of the character together with distributivity.
- **norm_eq_one.** Values lie in the circle.
- **mem_of_forall_eq_one.** If $\chi_a(x)=1$ for all $a$, then $x\in\mathrm{ratAdeles}\,E$ by D24.
- **eq_zero_of_forall_eq_one.** If $\chi_a(x)=1$ for all $x$, then $\mathrm{stdAddChar}(u\,\mathrm{toAdele}(a))=1$ for all $u$. D25 gives $\mathrm{toAdele}(a)=0$, so $a=0$ by injectivity of the field homomorphism.

## D29. `New.isDualFamily_ratMatrices` (instance)

With classical decidability, the family indexed by $\mathrm{Matrix}_{n\times m}(E)$,
$$\chi_a(x)=\mathrm{stdAddChar}\big(\mathrm{tr}(a^{\mathrm{toAdele}}\cdot x)\big),\quad x\in\mathrm{Matrix}_{m\times n}(\mathbb A),$$
is a dual family for $\mathrm{ratMatrices}\,E\,m\,n$.
- **periodic.** Continuity follows from D13 and continuity of the trace and matrix product. Periodicity follows by expanding the trace into sums of entry products and using additivity of the character and D22.
- **add_left, add_right, norm_eq_one.** By expanding trace and product.
- **mem_of_forall_eq_one.** For each $(i,j)$, evaluate at the single-entry matrix with value $a$ at position $(j,i)$. This gives $\mathrm{stdAddChar}(\mathrm{toAdele}(a)\,x_{ij})=1$ for all $a$, so $x_{ij}\in\mathrm{ratAdeles}\,E$ by D24. Then use `mem_ratMatrices`.
- **eq_zero_of_forall_eq_one.** Evaluate at the single-entry matrix with value $x$ at $(j,i)$. This gives, for each entry, the hypothesis of the scalar case. D28 then gives $a_{ij}=0$.

---

## D30. `New.instInfiniteFinPlace` (instance)

`FinPlace E` is infinite.

Proof. The map $\mathrm{FinPlace.comap}$ along $\mathbb Q\to E$ is surjective (`FinPlace.comap_surjective`). Composing it with the surjection from `HeightOneSpectrum.primesEquiv` gives a surjection from `FinPlace E` onto an infinite type (the primes). A type that surjects onto an infinite type is infinite.

## D31. `New.Exchange.idemAdele` (abbrev, noncomputable)

For $S\subseteq\text{FinPlace }E$, $\mathrm{idemAdele}(S)=(0,\mathrm{idem}(S))$, regarded as an element of $\mathbb A$ (typed as $(\text{InfinitePlace }E\to\mathbb C)\times\mathbb A_f$). Here $0$ is the zero function and $\mathrm{idem}(S)$ is the finite adele that is $1$ at places in $S$ and $0$ elsewhere.

## D32. `New.eq_zero_of_forall_stdAddChar_mul_idemAdele` (theorem)

Let $S$ be nonempty and $r\in E$. If
$$\mathrm{stdAddChar}\big(\mathrm{toAdele}(r)\cdot(\mathrm{idemAdele}(S)\cdot u)\big)=1\quad\text{for all }u\in\mathbb A,$$
then $r=0$.

Proof. Reassociating, $\mathrm{stdAddChar}(u\cdot(\mathrm{toAdele}(r)\,\mathrm{idemAdele}(S)))=1$ for all $u$, so D25 gives $\mathrm{toAdele}(r)\,\mathrm{idemAdele}(S)=0$. Take $w\in S$. The $w$-component of the finite part is the image of $r$ in $E_w$. Applying the valuation at $w$ to the finite part of the zero adele shows this image has valuation $0$, so $r=0$.

## D33. `New.strong_approximation` (theorem)

For $S\subseteq\text{FinPlace }E$ nonempty, the map
$$E\times\mathbb A\to\mathbb A,\quad(r,u)\mapsto\mathrm{toAdele}(r)+\mathrm{idemAdele}(S)\cdot u$$
has dense range.

Proof.
1. Let $\sigma:E\times\mathbb A\to\mathbb A$ be this additive map and $B$ the topological closure of its range, a closed subgroup. Suppose $x\notin B$.
2. The quotient $\mathbb A/B$ is completely regular and the class of $x$ is nonzero. So there is a continuous $f:\mathbb A/B\to\mathbb R$ with $f(x)\ne f(0)$.
3. $f$ is invariant under translation by the range of $\sigma$.
4. Let $\mathrm{mean}$ be the average of $f$ over $\mathbb A/\mathrm{ratAdeles}$ with respect to the Haar probability measure. The function $y\mapsto f(y)-\mathrm{mean}$ is continuous and periodic under $\mathrm{ratAdeles}\,E$.
5. By `IsDualFamily.eq_zero_of_quotMean_mul_eq_zero` for the dual family of D28, it suffices to check the following. If $\chi_r$ respects the quasi-periods of $f-\mathrm{mean}$, then the mean of $\chi_r\cdot(f-\mathrm{mean})$ is $0$. For each $u$, the pair $(\mathrm{idemAdele}(S)u,\,1)$ is a quasi-period, by invariance of $f$. Respecting it gives $\mathrm{stdAddChar}(\mathrm{toAdele}(r)\,\mathrm{idemAdele}(S)\,u)=1$ for all $u$. By D32, $r=0$.
6. For $r=0$ the coefficient is the mean of $f-\mathrm{mean}$, which vanishes.
7. So $f$ is constant, contradicting $f(x)\ne f(0)$.

## D34. `New.denseRange_Φ` (theorem)

The ring homomorphism $E\to(\text{InfinitePlace }E\to\mathbb C)$, $a\mapsto(\Phi_wa)_w$, has dense range.

Proof. Given $x$, D33 with $S$ the set of all finite places puts $(x,0)$ in the closure of the range of $(r,u)\mapsto\mathrm{toAdele}(r)+\mathrm{idemAdele}(\text{all})\,u$. The first component of that expression is $(\Phi_wr)_w$, since $\mathrm{idemAdele}$ has zero infinite part. The first projection is continuous, so it maps the closure into the closure of the range of the homomorphism. Hence $x$ lies in that closure.

## D35. `New.Exchange.denseRange_rat_matrix_add` (theorem)

Let `E` have `CMType E`, let $m$ be any type, $n$ finite with decidable equality, $S\subseteq\text{FinPlace }E$ nonempty, and $x\in GL_n(\mathbb A)$. The map
$$\mathrm{Mat}_{n\times m}(E)\times\mathrm{Mat}_{n\times m}(\mathbb A)\to\mathrm{Mat}_{n\times m}(\mathbb A),\quad(A,B)\mapsto x^{-1}A^{\mathrm{toAdele}}+\mathrm{idemAdele}(S)\cdot B$$
has dense range (scalar action of $\mathrm{idemAdele}(S)$ on matrices).

Proof. Let $Y$ be a target matrix. By `DenseRange.piMap` applied twice to D33, the set of matrices of the form $A^{\mathrm{toAdele}}+\mathrm{idemAdele}(S)B$ is dense, with $A$ and $B$ built entrywise from pairs $(A_{ij},B_{ij})\in E\times\mathbb A$. So $xY$ is in its closure. Left multiplication by $x^{-1}$ is continuous, so $Y=x^{-1}(xY)$ lies in the closure of the image of that set under $Z\mapsto x^{-1}Z$. A family of pairs gives matrices $(A,B)$, and its image is $x^{-1}A^{\mathrm{toAdele}}+\mathrm{idemAdele}(S)\,x^{-1}B$. This equals the target form with second argument $x^{-1}B$. The equality uses distributivity and compatibility of the scalar with matrix multiplication, and then a definitional step.

---

## D36. `New.IsDualFamily.quotMean_stdAddChar_mul_integral` (theorem)

Hypotheses, in order:
- $F:\mathbb A\to\mathbb R$ is integrable.
- $\eta:\mathbb A/\mathrm{ratAdeles}\to\mathbb R$ is continuous.
- $|\eta(q)|\le1$ for all $q$.
- $\xi\in E$.

Write $\psi(z)=\mathrm{stdAddChar}(\mathrm{toAdele}(\xi)\,z)$ and let $\bar z$ be the class of $z$. Then
$$\mathrm{quotMean}\Big(z\mapsto\psi(z)\int\eta(\overline{z+x})F(x)\,dx\Big)=\mathrm{quotMean}\big(z\mapsto\psi(z)\eta(\bar z)\big)\cdot\int\psi(-x)F(x)\,dx.$$
Here the quotMean is over the quotient by $\mathrm{ratAdeles}\,E$, and the integrals are over $\mathbb A$ against `volume`, with real values cast to $\mathbb C$.

Proof.
1. Shift identity. For each $x$, $\mathrm{quotMean}(z\mapsto\psi(z)\eta(\overline{z+x}))=\mathrm{quotMean}(z\mapsto\psi(z)\eta(\bar z))\cdot\psi(-x)$. This is `mul_quotMean_translate` applied to the periodic function $y\mapsto\eta(\overline{y+x})$, with translation $-x$.
2. Integrability. The function $(q,x)\mapsto\psi(\mathrm{out}\,q)\,\eta(q+\bar x)\,F(x)$ is integrable for the product of the Haar probability measure with `volume`. It is a function bounded by $1$ (the first factor is continuous and periodic, hence integrable) times the pulled-back integrable $F$.
3. Unfold quotMean, move constants inside the integrals, swap the integrals (`integral_integral_swap`, using step 2), and pull out $F$. The inner integral is then handled by the shift identity.

## D37. `New.IsDualFamily.integral_mul_le_of_sum_norm_le` (theorem)

Hypotheses, in order:
- $S\in\mathbb R$.
- $F:\mathbb A\to\mathbb R$ integrable.
- `hS`: for every finite $Y\subseteq E$, $\sum_{\xi\in Y}\big\|\int\mathrm{stdAddChar}(\mathrm{toAdele}(\xi)\cdot(-x))F(x)\,dx\big\|\le S$.
- $\eta$ continuous on $\mathbb A/\mathrm{ratAdeles}$, with $\eta\ge0$ and $|\eta|\le1$.

Conclusion: $\int_{\mathbb A}\eta(x)F(x)\,dx\le\Big(\int_{\mathbb A/\mathrm{ratAdeles}}\eta\,d\mathrm{addHaar}(\top)\Big)\cdot S$.

Proof. Let $J=\int\eta\ge0$ and $G(z)=\int\eta(\overline{z+x})F(x)\,dx$ (complex-valued).
1. $G$ is continuous (dominated convergence with the bound $|F|$) and periodic under $\mathrm{ratAdeles}\,E$, because $\eta$ factors through the quotient.
2. Let $\mathrm{coeff}(\xi,f)=\mathrm{quotMean}(z\mapsto\psi_\xi(z)f(z))$. By D36, $\mathrm{coeff}(\xi,G)=\mathrm{coeff}(\xi,\eta)\cdot\int\psi_\xi(-x)F(x)\,dx$.
3. $\|\mathrm{coeff}(\xi,\eta)\|\le J$, bounding the norm of the integral by the integral of the norm.
4. For every finite $Y$, $\sum_{\xi\in Y}\|\mathrm{coeff}(\xi,G)\|\le J\,S$, by step 3 and `hS`.
5. So $\xi\mapsto\mathrm{coeff}(\xi,G)$ is summable. By `fourier_inversion` for the dual family of D28, evaluated at $0$, its sum is $G(0)$.
6. Taking real parts, $\mathrm{Re}\,G(0)\le JS$, since $\mathrm{Re}\,w\le\|w\|$ and the partial sums are bounded (`le_of_tendsto'`).
7. Finally $\mathrm{Re}\,G(0)=\int\eta F$.

## D38. `New.IsDualFamily.mul_le_integral_mul_of_le_sum` (theorem)

Hypotheses, in order:
- $c\in\mathbb R$.
- $F:\mathbb A\to\mathbb R$ integrable.
- $0\le F$.
- $T$ a finite set of elements of $\mathrm{ratAdeles}\,E$.
- $\eta$ continuous on $\mathbb A/\mathrm{ratAdeles}$, with $\eta\ge0$, $|\eta|\le1$ and $\int\eta\,d\mathrm{addHaar}(\top)>0$.
- `hη_supp`: for every $x$ with $\eta(x)\ne0$ there is $u\in\mathbb A$ with $x-u\in\mathrm{ratAdeles}\,E$ and $c\le\sum_{t\in T}F(t+u)$.

Conclusion: $\big(\int\eta\,d\mathrm{addHaar}(\top)\big)\cdot c\le\int_{\mathbb A}\eta(x)F(x)\,dx$.

Proof.
1. Let $\mu$ be the quotient measure of `volume` by $\mathrm{ratAdeles}\,E$. By `average_quotMeasure_eq_quotMean`, $\int\eta\,d\mathrm{addHaar}(\top)=\int\eta\,d\mu$. Hence $\eta$ is $\mu$-integrable, since its integral is nonzero.
2. Apply `measurePreserving_addOrbitMeasure` for the action of $\mathrm{ratAdeles}\,E$ with counting measure, and its `fubini`. Using the invariance $\eta(g+x)=\eta(x)$, this gives integrability of $(x,g)\mapsto\eta(x)F(g+x)$ on $\mu\times$ counting, and $\int\int_g\eta(x)F(g+x)\,d\mathrm{count}\,d\mu=\int\eta F$.
3. Pointwise bound. If $\eta(x)\ne0$, take $u$ from `hη_supp`. Translate $T$ by $-(x-u)$, which lies in $\mathrm{ratAdeles}\,E$. The sum over this translate of $\eta(x)F(g+x)$ equals $\eta(x)\sum_{t\in T}F(t+u)\ge\eta(x)c$. The integrand in $g$ is nonnegative, so a finite partial sum is at most the integral against counting measure (`sum_le_hasSum`). Hence $\eta(x)c\le\int_g\eta(x)F(g+x)\,d\mathrm{count}$. For $\eta(x)=0$ the bound is trivial.
4. Integrate in $x$ against $\mu$ using `integral_mono_ae`, and combine with step 2.

## D39. `New.IsDualFamily.sum_le_of_fourier` (theorem)

Hypotheses, in order:
- $S\in\mathbb R$.
- $F:\mathbb A\to\mathbb R$ integrable.
- $0\le F$.
- $T$ a finite set of elements of $\mathrm{ratAdeles}\,E$.
- `hT`: $F$ is lower semicontinuous at each $t\in T$ (as a point of $\mathbb A$).
- `hS`: the Fourier-coefficient bound of D37, for every finite $Y\subseteq E$.

Conclusion: $\sum_{t\in T}F(t)\le S$.

Proof. It suffices that every $m<\sum_{t\in T}F(t)$ satisfies $m\le S$ (`le_of_forall_lt_imp_le_of_dense`).
1. Let $W$ be the set of $x$ such that $m<\sum_{t\in T}F(t+y)$ for all $y$ near $x$. It is open. The function $y\mapsto\sum_tF(t+y)$ is lower semicontinuous at $0$, as a finite sum of lower semicontinuous functions composed with translations. Hence $0\in W$.
2. The image of $W$ in the quotient is open (`isOpenMap_coe`). By `exists_continuousMap_one_of_isCompact_subset_isOpen`, there is a continuous $\eta$ on $\mathbb A/\mathrm{ratAdeles}$ with $\eta=1$ at $0$, compact topological support contained in the image of $W$, and values in $[0,1]$.
3. $J=\int\eta\,d\mathrm{addHaar}(\top)>0$, since $\eta$ is continuous, nonnegative, compactly supported and positive at $0$.
4. If $\eta(x)\ne0$, then $x$ is in the image of some $u\in W$. So $x-u\in\mathrm{ratAdeles}\,E$ and $m\le\sum_tF(t+u)$.
5. D38 gives $Jm\le\int\eta F$. D37 gives $\int\eta F\le JS$. Cancelling $J>0$ gives $m\le S$.

---

## D40. `New.selfAdjointCodifferent` (def)

Parameters: $E$ explicit, a field with `NumberField E` and `IsCMField E`, and $M\in\mathbb A_f$ explicit. The result is an additive subgroup of $\mathrm{selfAdjoint}(\mathbb A_f)$, the star-fixed elements. Its carrier is
$$\{z\in\mathrm{selfAdjoint}(\mathbb A_f):\ \psi_f(M z x)=1\ \text{for all }x\in\hat O\}.$$
Closure under addition uses distributivity and additivity of $\psi_f$. Zero belongs trivially. Negatives use $\psi_f(-t)=\psi_f(t)^{-1}$.

## D41. `New.isOpen_selfAdjointCodifferent` (theorem)

For $M\in\mathbb A_f$, the subgroup $\mathrm{selfAdjointCodifferent}(E,M)$ is open.

Proof. Let $U=\{z:Mz\in\hat O\}$ (a subset of the self-adjoint elements). It is open, as the preimage of the open set $\hat O$ under the continuous map $z\mapsto Mz$. It contains $0$. It is contained in the codifferent: if $Mz\in\hat O$ and $x\in\hat O$ then $Mzx\in\hat O$, so $\psi_f=1$ there. A subgroup with $0$ in its interior is open (`isOpen_of_zero_mem_interior`).

## D42. `New.isCompact_selfAdjointCodifferent` (theorem)

For $M\in\mathbb A_f$ with `IsUnit M`, the set $\mathrm{selfAdjointCodifferent}(E,M)\subseteq\mathrm{selfAdjoint}(\mathbb A_f)$ is compact.

Proof.
1. Let $d$ be the absolute norm of the different ideal, a nonzero natural number. Then $dM$ is a unit (`isUnit_natCast_finAdele`).
2. The set $\{z\in\mathrm{selfAdjoint}:(dM)z\in\hat O\}$ is compact. It is the preimage of the compact $\hat O$ under multiplication by the unit $dM$ (`IsCompact.preimage_smul`), then pulled back to the closed subtype of self-adjoints (`IsCompact.preimage_val`).
3. The codifferent is open (D41) and a subgroup, hence closed. So it is a closed subset of that compact set, once containment is shown.
4. Containment. If $z$ is in the codifferent, then $\psi_f(u\cdot Mz)=1$ for all $u\in\hat O$. D15 gives $d'\,Mz\in\hat O$ for every $d'$ in the different ideal. Taking $d'=d$, which lies in the different ideal (`absNorm_mem`), gives $dMz\in\hat O$.

## D43. `instMeasureSpaceSubtype𝔸fMemAddSubgroupSelfAdjoint` (instance, noncomputable)

A `MeasureSpace` structure on $\mathrm{selfAdjoint}(\mathbb A_f)$, for $E$ an explicit CM number field. The measure `volume` is the additive Haar measure normalised to give mass $1$ to the positive compact set $\mathrm{selfAdjointCodifferent}(E,1)$. Compactness comes from D42 with $M=1$, which is a unit. The nonempty interior comes from the set being open (D41 with $M=1$).

## D44. `instIsAddHaarMeasureSubtype𝔸fMemAddSubgroupSelfAdjointVolume` (instance)

The measure `volume` on $\mathrm{selfAdjoint}(\mathbb A_f)$ from D43 is an additive Haar measure. This is the general fact that the normalised Haar measure attached to a positive compact set is an additive Haar measure (`isAddHaarMeasure_addHaarMeasure`).

## D45. `New.volume_selfAdjointCodifferent_one` (theorem, simp)

$\mathrm{volume}\big(\mathrm{selfAdjointCodifferent}(E,1)\big)=1$ for the measure of D43.

Proof. This is `addHaarMeasure_self`: the Haar measure normalised at a positive compact set gives that set mass $1$.
