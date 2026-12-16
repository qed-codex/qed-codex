---
module: "src/Lib/LocalGL/Iwahori/SphericalExponents.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "302d5df41f567fddec6364f3a72757f627ac03c3f851c9d790e2c0800435b700", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 6, "verified": 2, "wrong": 3}
---

# Account of the module (namespace `New`)

## Setting

- The whole module is in a `noncomputable section`. A low-priority local instance `Fintype.ofFinite` is in force. The namespaces `Matrix`, `Valued`, `Finset`, `Equiv`, `IsLocalRing`, `WithZero`, `Function` are open.
- Notation: `v` is the valuation `Valued.v`, with values in $\mathbb Z_{m0}=\mathrm{WithZero}(\mathrm{Multiplicative}\,\mathbb Z)$. `𝒪[F]` is the valuation ring `Valued.integer F`. `𝓀[F]` is its residue field. `exp` is `WithZero.exp`, and `log` is the inverse logarithm on nonzero valuations.
- For a map `i ↦ min m i` on ℕ (written `min m`), `m : Fin N` is coerced to ℕ. `update f m N` is the level function equal to `f` except that it sends `m` to `N`.
- Section variables of the first part. All types live in arbitrary universes (`Type*`); nothing is forced into `Type`.
  - A field $F$ with a valuation `Valued F ℤᵐ⁰`.
  - $N\in\mathbb N$.
  - A representation $\rho$ in `Rep ℂ (GL (Fin N) F)`.
  - $m:\mathrm{Fin}\,N$, a vector $x\in\rho$, and a linear form $\varphi:\rho\to\mathbb C$.
  - Later in that part, `[CompactSpace 𝒪[F]]` is added as a variable. D2 is stated with it explicitly.
- Second part (D4–D7), in namespace `New.Patching`:
  - $E$ a number field, $w$ a finite place of $E$, $N$ with `[NeZero N]` (omitted in D5).
  - $g\in GL_N(E_w)$ (`LocField w`).
  - A representation $\rho$ of $GL_N(E_w)$ over ℂ, which is explicit, with `[IsSmoothRep ρ.ρ]` (omitted in D5).
  - $E_w$ carries its natural valuation, so `blockParahoric`, `proIwahori` etc. make sense.
- Third part (D8–D11): a fresh field $F$ with `Valued F ℤᵐ⁰`, `[CompactSpace 𝒪[F]]`, and statements about `blockParahoric`, `diagGL`, `permGL`, `IsExponent`, `torusChar`.

---

## D1. `New.exists_v_entry_eq_one_of_mem_intGL`

**Statement.** Let $k\in GL_N(F)$ with $k\in GL_N(\mathcal O_F)$ (`intGL (Fin N) 𝒪[F]`). Let $m\in\mathrm{Fin}\,N$ be an explicit argument. Then there is $r\in\mathrm{Fin}\,N$ with $v((k^{-1})_{mr})=1$ and $v(k_{rm})=1$.

**Proof.** Argue by contradiction.
1. For each $r$, both $(k^{-1})_{mr}$ and $k_{rm}$ are integral, since $k$ and $k^{-1}$ have entries in $\mathcal O$. By assumption one of them has valuation $<1$. Hence $v((k^{-1})_{mr}k_{rm})<1$.
2. By the ultrametric inequality for sums (`v.map_sum_lt'`), $v\big(\sum_r (k^{-1})_{mr}k_{rm}\big)<1$.
3. But this sum is $(k^{-1}k)_{mm}=1$, so its valuation is $1$. Contradiction.

---

## D2. `New.sum_by_last_nonzero_coord`

**Statement.** Assume `[CompactSpace 𝒪[F]]`, so the residue field is finite. Work with classical decidability. The implicit variable $m:\mathrm{Fin}\,N$ is in force. Let $a:\mathrm{Fin}\,N\to\mathbb C$ and $I\subseteq\mathrm{Fin}\,N$ a finset, both explicit. Put $q=|\mathbb k_F|$ as a complex number. Then

$$
\sum_{c:\mathrm{Fin}N\to\mathbb k_F,\ c_s\ne0\ \forall s\in I}\ \ \sum_{j\ge m,\ c_j\neq 0,\ c_r=0\ \forall r>j} a_j
=\sum_{j:\ m\le j,\ I\subseteq(-\infty,j]} q^N\,\frac{(1-q^{-1})^{|\mathrm{insert}\,j\,I|}}{q^{|(j,\infty)|}}\;a_j .
$$

**Proof.**
1. Swap the order of summation (`sum_comm'`). The pair $(c,j)$ ranges over those with $c\in\prod_r \mathrm{allowed}(j,r)$. Here $\mathrm{allowed}(j,r)$ is the set of $\alpha\in\mathbb k_F$ with ($r\in \mathrm{insert}\,j\,I\Rightarrow\alpha\neq0$) and ($r>j\Rightarrow\alpha=0$).
2. The condition $I\subseteq(-\infty,j]$ is automatic, since $c_s\ne0$ for $s\in I$ forces $s\le j$.
3. For each $j$ the inner sum is a constant, $a_j$, times the cardinality of a product set `Fintype.piFinset`.
4. Count each factor:
$$\#\mathrm{allowed}(j,r)=q\cdot\frac{\text{if } r\in \mathrm{insert}\,j\,I \text{ then } 1-q^{-1}\text{ else }1}{\text{if } r\in(j,\infty)\text{ then } q\text{ else }1}.$$
   When both conditions hold the set is empty, but this cannot occur for $j$ in the range of summation.
5. Take the product over $r$. The $N$ factors $q$ give $q^N$, the first conditional gives $(1-q^{-1})^{|\mathrm{insert}\,j\,I|}$, and the second gives $q^{-|(j,\infty)|}$.

---

## D3. `New.exists_compactMean_and_swap_eq_sum`

**Statement.** Assume `[CompactSpace 𝒪[F]]` and `[IsSmoothRep ρ.ρ]`. Variables $m$, $x$, $\varphi$ are as in the Setting. Hypotheses:
- (hx) for every $p\in\mathrm{blockParahoric}(\min m)$ with $v(p_{rm})<1$ for all $r\neq m$, we have $\rho(p)x=x$;
- (hφ) for every $k\in\mathrm{blockParahoric}(\min N)$ and every $z\in\rho$, $\varphi(\rho(k)z)=\varphi(z)$.

Put $q=|\mathbb k_F|\in\mathbb C$ and, for $j\in\mathrm{Fin}\,N$,
$$a_j=q^N\cdot\frac{1-q^{-1}}{q^{\,\mathrm{rev}(j)}}\cdot\varphi\big(\rho(\mathrm{permGL}(\mathrm{swap}\ m\ j))\,x\big),$$
where $\mathrm{rev}(j)=N-1-j$. The conclusion is: there exist $y\in\rho$ and $z\in\rho$ fixed by $\mathrm{blockParahoric}(\mathrm{update}(\min m)\,m\,N)$ (i.e. $z\in$ `levelSpace` of that group), such that

1. $\varphi\big(\mathrm{compactMean}\ \rho\ (\mathrm{blockParahoric}(\min m))\ y\big)=\sum_{j\ge m}a_j$, and
2. for all $i\ge m$: $\varphi(\rho(\mathrm{permGL}(\mathrm{swap}\ m\ i))z)=(1-q^{-1})\sum_{j>i}a_j+a_i$.

**Proof.** It is built from private lemmas.

*Column vectors.*
- `reduceParahoric` is the homomorphism $\mathrm{blockParahoric}(\min m)\to GL_N(\mathbb k_F)$ given by reduction of entries mod the maximal ideal (via `intGL.map (residue _)`).
- `residueCol m p` is the $m$-th column of the reduction of $p$.
- Reduction intertwines: $\mathrm{red}(k)\,\mathrm{col}(p)=\mathrm{col}(kp)$.
- If two elements $u,t$ have the same residue column, then $\rho(u)x=\rho(t)x$. Indeed $t^{-1}u$ has first-column entries $<1$ off the diagonal, so it fixes $x$ by (hx).
- Define `colVector m x c` to be $\rho(p)x$ if $c=\mathrm{col}(p)$ for some $p$, and $0$ otherwise. This is well defined by the previous point, via `Function.extend`.
- Then $\rho(k)\,\mathrm{colVector}(c)=\mathrm{colVector}(\mathrm{red}(k)c)$. The case where $c$ is not a column is handled by invertibility.

*Evaluating $\varphi$ on a column vector.* For $c\in\mathbb k_F^N$:
$$\varphi(\mathrm{colVector}\,c)=\sum_{j\ge m,\ c_j\ne0,\ c_r=0\,(r>j)}\varphi(\rho(\mathrm{permGL}(\mathrm{swap}\ m\ j))x).$$
- If $c$ vanishes on all indices $\ge m$, it is not a column of any $p$. Indeed, by D1 applied to $p$, some entry $v(p^{-1}_{mr})=v(p_{rm})=1$, using block-triangular shape. So both sides are $0$.
- Otherwise lift $c$ to $\mathcal O$ and let $j$ be the maximal index $\ge m$ with $c_j\neq0$ (a unit; entries above it, i.e. at $r>j$, are in the maximal ideal).
- The elementary matrix $u$ is the identity with column $j$ replaced by the lift of $c$ (`exists_mem_blockParahoric_updateCol`). It lies in $\mathrm{blockParahoric}(\min N)$.
- Then $c=\mathrm{col}(u\cdot\mathrm{swap}(m,j))$. Hence $\mathrm{colVector}\,c=\rho(u)\rho(\mathrm{swap}\,m\,j)x$, and (hφ) gives the formula.

*Summed column vectors.* For a finset $I\subseteq\mathrm{Fin}\,N$ and a row index $i\in\mathrm{Fin}\,N$, suppose that for every $a\in I$, row $i$ of $\mathrm{red}(k)$ vanishes off column $a$ (hypothesis `h_row`: $\forall a\in I,\ \forall r\ne a,\ \mathrm{red}(k)_{ir}=0$). Since $\mathrm{red}(k)$ is invertible, any such $a\in I$ has $\mathrm{red}(k)_{ia}\ne0$, so $(\mathrm{red}(k)\,c)_i=0\iff c_a=0$. Reindexing the sum by the linear automorphism $\mathrm{red}(k)$ of $\mathbb k_F^N$ (`apply_sum_colVector`) gives
$$\rho(k)\sum_{c:\,c_s\ne0\,\forall s\in I}\mathrm{colVector}\,c=\sum_{c:\,c_s\neq0\,\forall s\in I.\mathrm{image}(\_\mapsto i)}\mathrm{colVector}\,c,$$
where $I.\mathrm{image}(\_\mapsto i)$ is $\{i\}$ if $I$ is nonempty and $\emptyset$ if $I=\emptyset$.

*The vectors.*
1. Let $Y(I)=\sum_{c:\,c_s\ne0\ \forall s\in I}\mathrm{colVector}\,c$. Combining the previous formula with D2 (applied to $a_j=\varphi(\rho(\mathrm{swap}\,m\,j)x)$) gives
$$\varphi(Y(I))=\sum_{j\ge m,\ I\subseteq(-\infty,j]}q^N\frac{(1-q^{-1})^{|\mathrm{insert}\,j\,I|}}{q^{|(j,\infty)|}}\varphi(\rho(\mathrm{swap}\,m\,j)x).$$
2. Take $y=Y(\emptyset)$ and $z=Y(\{m\})$.
3. $z$ is fixed by $\mathrm{blockParahoric}(\mathrm{update}(\min m)\,m\,N)$. Such $k$ lies in $\mathrm{blockParahoric}(\min m)$ and has $v(k_{mr})<1$ for $r\ne m$, so row $m$ of $\mathrm{red}(k)$ vanishes off column $m$. Apply `apply_sum_colVector` with $I=\{m\}$ and $i=m$, giving $\rho(k)Y(\{m\})=Y(\{m\})$.
4. $y$ is fixed by $\mathrm{blockParahoric}(\min m)$: apply `apply_sum_colVector` with $I=\emptyset$ (and $i=m$), where `h_row` holds vacuously and $\emptyset.\mathrm{image}(\_\mapsto m)=\emptyset$, giving $\rho(k)Y(\emptyset)=Y(\emptyset)$. So the compact mean of $y$ is $y$ (`compactMean_eq_self`). With $I=\emptyset$, $|\mathrm{insert}\,j\,\emptyset|=1$ and $|(j,\infty)|=\mathrm{rev}(j)$, giving part 1.
5. For part 2, $s=\mathrm{permGL}(\mathrm{swap}\,m\,i)\in\mathrm{blockParahoric}(\min m)$ for $i\ge m$. The summed lemma gives $\rho(s)Y(\{m\})=Y(\{i\})$. Then $\{j: m\le j,\{i\}\subseteq(-\infty,j]\}=[i,\infty)$.
6. Split the sum into $j=i$ (exponent $|\mathrm{insert}\,i\,\{i\}|=1$) and $j>i$ (exponent $|\{j,i\}|=2$). This yields $a_i+(1-q^{-1})\sum_{j>i}a_j$.

---

## D4. `New.Patching.exists_clear_first_row`

**Statement.** With $g\in GL_N(E_w)$, `[NeZero N]`, and $hg: g\in\mathrm{blockParahoric}(\min 1)$, there is $u\in\mathrm{proIwahori}$ such that $(u g)_{0j}=0$ for all $j\ne0$.

**Proof.**
1. $g$ is in $GL_N(\mathcal O)$, and `mem_blockParahoric` gives $v(g_{ij})<1$ whenever level of $j$ $<$ level of $i$. In particular $v(g_{r0})<1$ for $r\neq0$, since index $0$ has level $0$ and others level $1$.
2. $g^{-1}$ is integral. By D1 with $m=0$ there is $r$ with $v(g^{-1}_{0r})=1=v(g_{r0})$. Necessarily $r=0$, so $v(g^{-1}_{00})=1$ and $g^{-1}_{00}\neq0$.
3. Let $u$ be the identity matrix with row $0$ replaced by $(g^{-1}_{00})^{-1}\cdot(\text{row }0\text{ of }g^{-1})$. Its determinant is $1\cdot$ the $(0,0)$ entry, which is $1$, so it is a unit and defines an element of $GL_N$.
4. $u\in\mathrm{proIwahori}$ by `mem_proIwahori`: entries are integral, those below the diagonal are $0$ (only row $0$ changed), and diagonal entries are $1$.
5. $(ug)_{0j}=(g^{-1}_{00})^{-1}(g^{-1}g)_{0j}=0$ for $j\ne0$.

---

## D5. `New.Patching.parahoricEigenspace` (noncomputable def)

**Parameters.** In context: $E$ (a number field), $w$, $N$ (without `[NeZero N]`), and the explicit representation $\rho$ of $GL_N(E_w)$ over ℂ (without `[IsSmoothRep ρ.ρ]`). Explicit arguments: $f:\mathbb N\to\mathbb N$ and $c: GL_N(E_w)\to\mathbb C$.

**Definition.** It is a $\mathbb C$-submodule of $\rho$:
$$\mathrm{levelSpace}(\rho,\mathrm{proIwahori})\ \sqcap\ \{z\in\rho:\ \forall k\in\mathrm{blockParahoric}(f),\ \rho(k)z=c(k)\cdot z\}.$$
The second set is a submodule: it is closed under addition, contains $0$, and is closed under scalars, since scalars commute. The levelSpace has trivial character, so it is the space of $I_1$-fixed vectors. The definition is the intersection (infimum) of the two submodules.

---

## D6. `New.Patching.conj_diagGL_mulSingle_zero_mem_blockParahoric`

**Statement.** Let $\varpi\in E_w^\times$ with $v(\varpi)=\exp(-1)$. Let $m\in GL_N(E_w)$ with $m\in\mathrm{blockParahoric}(\min 1)$ and $m_{0j}=0$ for all $j\neq0$. Write $d=\mathrm{mulSingle}\ 0\ \varpi$, the diagonal family with $\varpi$ in position $0$ and $1$ elsewhere. Then
$$\mathrm{diagGL}(d)^{-1}\,m\,\mathrm{diagGL}(d)\in\mathrm{blockParahoric}(\min 1).$$

**Proof.** Apply `conj_monomial_mem_blockParahoric` with $\sigma=1$, $c=d'=\min 1$, $S=$ everything, and the first component of its conclusion. The needed condition is, for all $a,b$,
$$m_{ab}=0\ \text{ or }\ \log v(d_b)+[\min1\,b<\min1\,a]\le \log v(d_a)+[\min1\,b<\min1\,a].$$
Here $\log v(d_0)=-1$ and $\log v(d_i)=0$ for $i\ne0$. The cases:
- $a=0$, $b\neq0$: $m_{0b}=0$ by the row hypothesis.
- $a=b=0$ or $a,b\neq0$: the two sides are equal.
- $a\ne0$, $b=0$: $-1+1=0\le 0+1$.

Finally $\mathrm{permGL}(1)=1$ is simplified away.

---

## D7. `New.Patching.parahoricEigenspace_mem_invtSubmodule`

**Statement.** Let $\varpi$ with $v(\varpi)=\exp(-1)$ and let $\chi:E_w\to\mathbb C$ be arbitrary. Put $t=\mathrm{diagGL}(\mathrm{mulSingle}\ 0\ \varpi)$. Then
$$\mathrm{parahoricEigenspace}\ \rho\ (\min 1)\ (\chi\circ(k\mapsto k_{00}))$$
is an invariant submodule of the endomorphism $\mathrm{heckeCoset}\ \rho.\rho\ \mathrm{proIwahori}\ t$. That is, the Hecke operator maps the eigenspace into itself.

**Proof.** Let $y$ be in the eigenspace: it is $I_1$-fixed and $\rho(k)y=\chi(k_{00})y$ for all $k\in P:=\mathrm{blockParahoric}(\min1)$. Since $I_1\le P$ (`proIwahori_le_blockParahoric`), $P$ is compact (`isCompact_residuePreimage`).

1. *The group $S$.* Let $\mathrm{Stab}$ be the stabiliser of $y$ in $GL_N$, which is open by smoothness and hence closed. Set $S=P\sqcap\mathrm{Stab}$, which is compact. For $k\in P$ and $g\in I_1$, $k^{-1}gk\in S$: $\rho(k)y$ is a multiple of $y$, which $g$ fixes.
2. *Commutation.* If $m\in P$ has $m_{0j}=0$ for $j\ne0$, then $\rho(m)\rho(t)y=\rho(t)\rho(m)y$. By D6, $t^{-1}mt\in P$, and its $(0,0)$ entry equals $m_{00}$. Both $m$ and $t^{-1}mt$ act on $y$ by $\chi(m_{00})$.
3. *Key identity.* For $k\in P$: $\rho(k)\,\mathrm{compactMean}_S(\rho(t)y)=\mathrm{compactMean}_{I_1}(\rho(t)\rho(k)y)$.
   - The left side is $I_1$-fixed (use `apply_compactMean` and step 1), so it equals its own $I_1$-mean.
   - Then apply `map_compactMean_of_const` to $\phi=\mathrm{compactMean}_{I_1}\circ\rho(k)$ over $S$. For $g\in S$, use D4 on $kg\in P$ to get $u\in I_1$ with $ukg\in P$ having cleared first row. Commutation (step 2) moves $\rho(t)$ across, and invariance of $\mathrm{compactMean}_{I_1}$ under $I_1$ finishes.
4. *Consequence.* Taking $k=1$ gives $\mathrm{compactMean}_S(\rho(t)y)=\mathrm{compactMean}_{I_1}(\rho(t)y)$. Hence $\rho(k)\,\mathrm{compactMean}_{I_1}(\rho(t)y)=\chi(k_{00})\,\mathrm{compactMean}_{I_1}(\rho(t)y)$ for $k\in P$.
5. *Conclusion.* By `heckeCoset_mulSingle_zero_eq`, $\mathrm{heckeCoset}\ t\ y=q_w^{N-1}\cdot\mathrm{compactMean}_{I_1}(\rho(t)y)$. This vector is $I_1$-fixed (`compactMean_mem_levelSpace`) and satisfies the eigen-condition by step 4, so it lies in the eigenspace, and a scalar multiple of it also does.

---

## D8. `New.conj_diagGL_mulSingle_mem_blockParahoric`

**Statement.** Let $F$ be a valued field, `[CompactSpace 𝒪[F]]`, $N\in\mathbb N$, $m\in\mathrm{Fin}\,N$, $\varpi\in F^\times$ with $v(\varpi)=\exp(-1)$. Let $p\in GL_N(F)$ with $p\in\mathrm{blockParahoric}(\min m)$ and $v(p_{rm})<1$ for all $r\neq m$. Then
$$\mathrm{diagGL}(\mathrm{mulSingle}\ m\ \varpi^{-1})^{-1}\;p\;\mathrm{diagGL}(\mathrm{mulSingle}\ m\ \varpi^{-1})\in\mathrm{blockParahoric}(\mathrm{update}(\min m)\,m\,N).$$

**Proof.**
1. Let $c=\mathrm{update}(\min m)\,m\,N$, $c'=\mathrm{update}(i\mapsto\min(i,m)+1)\,m\,0$, and $d=\mathrm{mulSingle}\ m\ \varpi^{-1}$.
2. First $p\in\mathrm{blockParahoric}(c')$. If $c'(b)<c'(a)$, then either $b=m$ (use the column hypothesis), or $\min(b,m)<\min(a,m)$ (use membership in $\mathrm{blockParahoric}(\min m)$). The case $a=m$ cannot occur.
3. For all $a,b$: $p_{ab}=0$ or $\log v(d_b)+[c\,b<c\,a]\le\log v(d_a)+[c'\,b<c'\,a]$. Here $\log v(d_m)=1$ and $\log v(d_i)=0$ otherwise. This is checked by cases (simp followed by integer arithmetic).
4. Apply `conj_monomial_mem_blockParahoric` with $\sigma=1$, $S=\top$, source level function $c'$, target $c$. Take the first component and simplify $\mathrm{permGL}(1)=1$.

---

## D9. `New.IsExponent.apply_swap_diagGL_mulSingle`

**Statement.** In context: $F$, `[CompactSpace 𝒪[F]]`, $N$, $\rho$ in `Rep ℂ (GL (Fin N) F)` with `[IsSmoothRep ρ.ρ]`, $\varpi\in F^\times$, $\theta:\mathrm{Fin}\,N\to(F^\times\to^*\mathbb C^\times)$, $l:\rho\to\mathbb C$ linear. Hypotheses:
- `hl`: $l$ is an exponent for $\xi=\mathrm{torusChar}\ \theta$;
- `hϖ`: $v(\varpi)=\exp(-1)$;
- $m\in\mathrm{Fin}\,N$ and $z\in\rho$ with $z\in\mathrm{levelSpace}(\rho,\mathrm{blockParahoric}(\mathrm{update}(\min m)\,m\,N))$;
- $i\in\mathrm{Fin}\,N$.

Conclusion:
$$l\big(\rho(\mathrm{permGL}(\mathrm{swap}\ m\ i))\,\rho(\mathrm{diagGL}(\mathrm{mulSingle}\ m\ \varpi^{-1}))\,z\big)=\theta_i(\varpi)^{-1}\,|\mathbb k_F|^{\mathrm{rev}(i)}\;l\big(\rho(\mathrm{permGL}(\mathrm{swap}\ m\ i))\,z\big).$$

**Proof.** Let $\sigma=\mathrm{swap}\ m\ i$ and $t=\mathrm{mulSingle}\ i\ \varpi^{-1}$.
1. Valuation condition: for all $a,b$ with $\sigma b<\sigma a$, either $v(t(\sigma b))\le v(t(\sigma a))$, or ($c\,a\le c\,b$ and $v(t(\sigma b))\le v(t(\sigma a))\cdot\exp 1$), where $c=\mathrm{update}(\min m)\,m\,N$. This is a case analysis using $v(\varpi^{-1})=\exp 1$.
2. Product identity: $\mathrm{permGL}(\sigma)\cdot\mathrm{diagGL}(\mathrm{mulSingle}\ m\ \varpi^{-1})=\mathrm{diagGL}(t)\cdot\mathrm{permGL}(\sigma)$. This follows from `diagGL_mul_permGL`, since $t\circ\sigma=\mathrm{mulSingle}\ m\ \varpi^{-1}$.
3. Character value: $\mathrm{torusChar}\ \theta\ (t)=\theta_i(\varpi)^{-1}|\mathbb k_F|^{\mathrm{rev}(i)}$. This uses `torusChar_mulSingle` and the definition of `normAbsChar`, which gives $|\varpi^{-1}|=|\mathbb k_F|$.
4. Rewrite the left side as $l(\rho(\mathrm{diagGL}\,t\cdot\mathrm{permGL}\,\sigma)z)$ and apply `IsExponent.apply_monomial_translate` with $K=\mathrm{blockParahoric}(c)$ (so `hK` is `And.left`). It gives $\xi(t)\,l(\rho(\mathrm{permGL}\,\sigma)z)$.

---

## D10. `New.IsExponent.eq_zero_of_apply_permGL_swap_eq_zero`

**Statement.** Context as in D9, with $\xi=\mathrm{torusChar}\ \theta$. Hypotheses, in order:
- `hl`: $l$ is an exponent for $\mathrm{torusChar}\,\theta$;
- `hϖ`: $v(\varpi)=\exp(-1)$;
- `hθ_anti`: $i\mapsto\|\theta_i(\varpi)\|$ (complex norm) is antitone on $\mathrm{Fin}\,N$;
- `h_invariant`: $l(\rho(k)z)=l(z)$ for all $k\in\mathrm{blockParahoric}(\min N)$, $z\in\rho$;
- $m\in\mathrm{Fin}\,N$ (implicit);
- `h_mean_eq_zero`: for every $y\in\rho$, $l(\mathrm{compactMean}\ \rho.\rho\ (\mathrm{blockParahoric}(\min m))\ y)=0$;
- $j\in\mathrm{Fin}(N+1)$ and $x\in\rho$;
- `hx`: every $p\in\mathrm{blockParahoric}(\min m)$ with $v(p_{rm})<1$ for all $r\ne m$ fixes $x$;
- `h_swap`: for all $i\in\mathrm{Fin}\,N$ with $j\le i.\mathrm{castSucc}$, $l(\rho(\mathrm{permGL}(\mathrm{swap}\ m\ i))x)=0$.

Conclusion: $l(x)=0$.

**Proof.** Induction on $j$ (`Fin.induction`), generalising $x$.

*Base case $j=0$.* Apply `h_swap` at $i=m$; $\mathrm{swap}\ m\ m=1$.

*Step $j\to j+1$.* Here $j\in\mathrm{Fin}\,N$ and the hypothesis is for $j+1$. Assume $l(x)\neq0$.
1. $m\le j$. Otherwise `h_swap` at $i=m$ gives $l(x)=0$.
2. Put $q=|\mathbb k_F|$ and $a_i=q^N\frac{1-q^{-1}}{q^{\mathrm{rev}(i)}}l(\rho(\mathrm{swap}\ m\ i)x)$. Apply D3 with $\varphi=l$ (hφ is `h_invariant`) to get $y$ and $z$ with:
   - $l(\mathrm{compactMean}\,y)=\sum_{i\ge m}a_i$;
   - $l(\rho(\mathrm{swap}\ m\ i)z)=(1-q^{-1})\sum_{i'>i}a_{i'}+a_i$ for $i\ge m$.
3. Let $b=\mathrm{diagGL}(\mathrm{mulSingle}\ m\ \varpi^{-1})$. D9 gives $l(\rho(\mathrm{swap}\,m\,i)\rho(b)z)=\theta_i(\varpi)^{-1}q^{\mathrm{rev}(i)}l(\rho(\mathrm{swap}\,m\,i)z)$ (`h_shift`).
4. Define $x'=\theta_j(\varpi)\cdot\rho(b)z-q^N(1-q^{-1})\cdot x$.
   - $x'$ satisfies the hypothesis `hx` for the same $m$. For $p$ as in `hx`, D8 gives $b^{-1}pb\in\mathrm{blockParahoric}(\mathrm{update}(\min m)\,m\,N)$, which fixes $z$. So $\rho(p)\rho(b)z=\rho(b)z$, and $\rho(p)x=x$.
   - For $i$ with $j\le i$, $l(\rho(\mathrm{swap}\ m\ i)x')=0$. For $i'>i\ge j$ the terms $a_{i'}$ vanish by `h_swap`, so $l(\rho(\mathrm{swap}\,m\,i)z)=a_i$. If $i=j$ the two terms of $x'$ cancel by field arithmetic. If $i>j$ both vanish by `h_swap`.
5. The induction hypothesis (for $j.\mathrm{castSucc}$) applied to $x'$ gives $\theta_j(\varpi)\,l(\rho(b)z)=q^N(1-q^{-1})\,l(x)$. This is the $i=m$ case with $\mathrm{swap}\ m\ m=1$.
6. By `h_mean_eq_zero`, $0=\sum_{i\ge m}a_i=a_m+\sum_{i>m}a_i$. Substituting in step 2 at $i=m$ gives $l(z)=a_m/q$.
7. Substituting steps 3 and 6 (for $i=m$) in step 5 and clearing denominators, using $l(x)\neq0$ and $q>1$ (the residue field has more than one element), gives $\theta_j(\varpi)=q\,\theta_m(\varpi)$.
8. Then $\|\theta_j(\varpi)\|=q\|\theta_m(\varpi)\|>\|\theta_m(\varpi)\|$. This contradicts `hθ_anti`, since $m\le j$.

---

## D11. `New.IsExponent.eq_zero_of_eq_zero_on_spherical`

**Statement.** In the context of D9, with $x\in\rho$ and $\xi=\mathrm{torusChar}\ \theta$. Hypotheses:
- `hϖ`: $v(\varpi)=\exp(-1)$;
- `hl`: $l$ is an exponent for $\mathrm{torusChar}\,\theta$;
- `hθ_unit`: for all $y\in F^\times$ with $v(y)=1$ and all $i$, $\theta_i(y)=1$ (as a complex number);
- `hθ_anti`: $i\mapsto\|\theta_i(\varpi)\|$ is antitone;
- `h_sph`: $l(y)=0$ for all $y\in\mathrm{levelSpace}(\rho,GL_N(\mathcal O_F))$.

Conclusion: $l(x)=0$.

**Proof.**
1. *Invariance* (`h_invariant`): $l(\rho(k)z)=l(z)$ for $k\in\mathrm{blockParahoric}(\min N)$.
   - $k$ is integral. By D1, applied to $k$ and its inverse, every diagonal entry has $v(k_{ii})=1$.
   - Let $d_i=(k_{ii})^{-1}\in F^\times$. Then $\mathrm{diagGL}(d)\,k\in\mathrm{proIwahori}$.
   - $\mathrm{torusChar}\ \theta\ (d)=1$ by `hθ_unit`.
   - Hence $l(\rho(k)z)=l(\rho(\mathrm{diagGL}\,d)\rho(k)z)$ by `apply_diagGL_unit` with character value $1$. This equals $l(\rho(\mathrm{diagGL}\,d\cdot k)z)$, which equals $l(z)$ by `apply_proIwahori`.
2. *Vanishing of means.* For every $m\in\mathrm{Fin}(N+1)$ and $y\in\rho$, $l(\mathrm{compactMean}\,\rho.\rho\,(\mathrm{blockParahoric}(\min m))\,y)=0$. Induction on $m$:
   - $m=0$: $\mathrm{blockParahoric}(\min 0)=GL_N(\mathcal O)$. The mean lies in the corresponding level space (`compactMean_mem_levelSpace`), so `h_sph` applies.
   - $m\to m+1$: apply D10 with $j=\mathrm{Fin.last}\,N$ to the vector $\mathrm{compactMean}_{\mathrm{blockParahoric}(\min(m+1))}\,y$. Its hypotheses are:
     - `h_mean_eq_zero` is the induction hypothesis;
     - `hx` follows from `apply_compactMean`;
     - `h_swap` is vacuous, since $\mathrm{Fin.last}\,N\le i.\mathrm{castSucc}$ is never true.
3. *Conclusion.* By `map_compactMean_of_const` applied to $l$ and $H=\mathrm{blockParahoric}(\min N)$, with the constant $c=l(x)$ from step 1, $l(\mathrm{compactMean}_H\,x)=l(x)$. By step 2 with $m=\mathrm{Fin.last}\,N$ (so $\min m=\min N$), the left side is $0$.
