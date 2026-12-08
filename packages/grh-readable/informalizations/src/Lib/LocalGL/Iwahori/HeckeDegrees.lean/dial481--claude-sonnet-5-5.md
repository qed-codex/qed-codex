---
module: "src/Lib/LocalGL/Iwahori/HeckeDegrees.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c157e26eefcf29bade76d0d69f1208bf808e9b1bc22b122aa96212ded5313dce", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 23, "undecided": 19, "verified": 2, "wrong": 2}
---

# Setting

- The whole module is one noncomputable section, inside a section named `HeckeCounts` and the namespace `New`. Many namespaces are open, including those for matrices, modules, `WithZero`, `Valued`, finsets, double cosets, ideals, `Pi`, `Fin`, quotients and `Nat`. As a result, $v$ is the valuation of the local field, $\mathcal O[F]$ is its valuation integers, $\mathbb k[F]$ is its residue field, $\exp$ is `WithZero.exp`, and `mulSingle` is the function that equals a given value at one index and $1$ elsewhere.
- Simp set: the lemma `WithZero.inv_exp` is removed from the simp set, and `WithZero.exp_neg` is added locally.
- Ambient variables.
  - $E$ and $V$ lie in `Type*`, so they are not forced into `Type`.
  - $E$ is a number field.
  - $w$ is a finite place of $E$, an implicit variable.
  - $V$ is an additive commutative group and a $\mathbb C$-module.
  - $N, j, m\in\mathbb N$.
  - $\rho$ is a representation of $GL_N(E_w)$ on $V$ over $\mathbb C$ (implicit unless rebound).
  - $\varpi\in E_w^\times$.
  - $g,k\in GL_N(E_w)$.
  - $x\in V$.
  - $r\in\mathrm{Fin}\,N$ is an explicit variable. It is used by `echelonRows`, `mem_echelonRows` and `card_echelonRows`.
- Notation used below.
  - $E_w$ is `LocField w`, $\mathcal O_w$ its integers, and $k_w$ the finite residue field `ResField w`.
  - $q=$ `w.q` is the order of $k_w$.
  - $I_1$ is `proIwahori`, for the natural order on `Fin N`.
  - $K=GL_N(\mathcal O_w)$ is `localIntGL (Fin N) w`.
  - $B_j$ is `basicDoubleCoset (Fin N) w j`.
  - $P^{(m)}$ is `blockParahoric` for the level function $i\mapsto i+1-m$ (truncated subtraction on $\mathbb N$).
  - $\mathbf 1_S$ is the $\mathbb C$-valued indicator function of a set $S$.
  - $\mathrm{diag}(t)$ is `diagGL t`.
- The module also has private helper lemmas and definitions, described within the proofs.

---

## D1. `New.iwahoriDegree`

This is a definition tagged as a simp lemma. Its explicit argument is $t:\mathrm{Fin}\,N\to E_w^\times$, and its value lies in $\mathbb C$:
$$\mathrm{iwahoriDegree}(t)=\prod_{\substack{(a,b)\in\mathrm{Fin}N\times\mathrm{Fin}N\\ a<b}}\bigl\|t_b\,t_a^{-1}\bigr\|,$$
where each factor is the norm of $t_bt_a^{-1}\in E_w$, regarded as a complex number.

## D2. `New.mul_apply_sub_mul_apply_of_unitriangular`

Hypotheses, in order:
- $u\in GL_N(E_w)$ lies in the unitriangular subgroup `unitriangular id (LocField w)`.
- $A,B$ are $N\times N$ matrices over $E_w$.
- $i,l\in\mathrm{Fin}N$.
- $A_{al}=B_{al}$ for every $a>i$.

Conclusion: $(uA)_{il}-(uB)_{il}=A_{il}-B_{il}$.

Proof:
1. By `mem_agreeWithOneOn`, $u_{ia}=\delta_{ia}$ whenever $a\le i$.
2. Expand both products and subtract the sums termwise, so that the summand at $a$ is $u_{ia}(A_{al}-B_{al})$.
3. Only $a=i$ survives. For $a<i$ the factor $u_{ia}$ is $0$. For $a>i$ the factor $A_{al}-B_{al}$ is $0$. At $a=i$ the factor $u_{ii}$ is $1$.

## D3. `New.heckeFun_iwahoriDoubleCoset_eq_iwahoriDegree_smul`

This is tagged as a directional simp lemma. Hypotheses:
- $\rho$ is smooth (`IsSmoothRep ρ`).
- $t:\mathrm{Fin}N\to E_w^\times$ is implicit, with $t\in$ `dominantTorus`.
- $x\in$ `levelSpace ρ proIwahori`, that is, $x$ is $I_1$-fixed.

Conclusion: let $f$ be the indicator of the double coset $I_1\,\mathrm{diag}(t)\,I_1$ (`iwahoriDoubleCoset t`). Then
$$\texttt{heckeFun}_{\rho,I_1}(f)\,x=\mathrm{iwahoriDegree}(t)\cdot \texttt{compactMean}_{\rho,I_1}\bigl(\rho(\mathrm{diag}\,t)\,x\bigr).$$

Proof:
1. A private lemma gives the general principle. Suppose a finite family $r_c\in I_1$, indexed by $c\in C$, is such that for every $k\in I_1$ there is exactly one $c$ with $(k\,\mathrm{diag}\,t)^{-1}r_c\,\mathrm{diag}\,t\in I_1$. Then $\texttt{heckeFun}(f)x=|C|\cdot\texttt{compactMean}(\rho(\mathrm{diag}\,t)x)$.
   - The cosets $r_c\,\mathrm{diag}(t)I_1$ are pairwise distinct and cover the support of $f$ (using `isHeckeFunction_doubleCoset`).
   - `heckeFun_eq_sum` turns the Hecke operator into $\sum_c\rho(r_c)\rho(\mathrm{diag}\,t)x$.
   - `compactMean_eq_self` (applied with `IsHeckeFunction.heckeFun_mem`) lets us apply `compactMean` to this sum.
   - `compactMean_apply` then makes every summand equal $\texttt{compactMean}(\rho(\mathrm{diag}\,t)x)$.
2. The index type is
$$C=\prod_{(a,b),\,a<b}\ \mathcal O_w\big/\bigl(t_a/t_b\bigr)\mathcal O_w .$$
For dominant $t$, the quotient $t_a/t_b$ lies in $\mathcal O_w$ when $a\le b$, so this makes sense.
   - Using `Nat.card_pi`, `genIndex_eq_inv_norm` and `genIndex_eq_card`, the cardinality of $C$ equals $\mathrm{iwahoriDegree}(t)$.
   - This degree is nonzero, so $C$ is finite and nonempty.
3. For $c\in C$, form the matrix that is $1$ on the diagonal, $0$ below it, and has above-diagonal entry $(a,b)$ equal to the chosen representative of $c_{(a,b)}$. By `exists_proIwahori_coe_eq` it is the matrix of some $r_c\in I_1$. It is unitriangular.
4. Uniqueness.
   - `exists_unipotent_conj_mem_proIwahori` gives a unitriangular $u\in I_1$ with $(\mathrm{diag}\,t)^{-1}u^{-1}k\,\mathrm{diag}\,t\in I_1$.
   - Using `conj_mem_unitriangular` and `mem_proIwahori_iff_of_unitriangular`, the condition $(k\,\mathrm{diag}\,t)^{-1}r_c\,\mathrm{diag}\,t\in I_1$ is equivalent to the vanishing of the classes in $C$ of the above-diagonal entries of $u^{-1}r_c$.
   - The map sending $c$ to these classes is injective. Argue by downward induction on the row index, applying D2 to compare entries of $u^{-1}r_c$ and $u^{-1}r_d$.
   - An injective self-map of a finite set is bijective, so exactly one $c$ has all classes zero.

## D4. `New.coe_normAbsChar_locField`

For $x\in E_w^\times$, the complex number `normAbsChar x` equals the norm $\|x\|$.

Proof: unfold `normAbsChar`, which is $q_0^{\log v(x)}$ with $q_0$ the order of the residue field. Rewrite $\|x\|$ using `norm_locField_eq_q_zpow`, and identify the two residue field cardinalities using `card_ResField`. The two residue-field types agree by definition.

## D5. `New.heckeCoset_mulSingle_zero_eq`

Hypotheses, in order:
- $v(\varpi)=\exp(-1)$.
- $x\in V$.
- $\rho$ is smooth.
- $N\neq0$.
- $x\in$ `levelSpace ρ proIwahori`.

Conclusion: let $t=\texttt{mulSingle}\ 0\ \varpi$, which equals $\varpi$ at index $0$ and $1$ elsewhere. Then both of the following hold:
- $t\in$ `dominantTorus`.
- $\texttt{heckeCoset}_{\rho,I_1}(\mathrm{diag}\,t)\,x=q^{N-1}\cdot\texttt{compactMean}_{\rho,I_1}(\rho(\mathrm{diag}\,t)x)$.

Proof:
1. Write $N=n+1$.
2. Dominance (monotonicity of $v\circ t$) is checked directly from the hypothesis on $\varpi$.
3. Only pairs $(0,b)$ contribute non-trivially to the product defining the degree. Each contributes $\|1/\varpi\|=q$, by `norm_locField_eq_q_zpow`. So $\mathrm{iwahoriDegree}(t)=q^{n}$.
4. Unfold `heckeCoset`, which is `heckeFun` applied to the indicator of the double coset. Apply D3 and substitute the value of the degree.

## D6. `New.partialCosets`

Explicit arguments $r,j\in\mathbb N$. It is the subset of $GL_N(E_w)$
$$\{g\in B_j\ :\ v\bigl((g^{-1})_{ab}\bigr)\le1\ \text{for all }a\in\mathrm{Fin}N,\ b\in\mathrm{Fin}N\text{ with }b<r\}.$$
So $g$ lies in the basic double coset $B_j$, and the first $r$ columns of $g^{-1}$ have integral entries.

## D7. `New.partialHecke`

The explicit arguments are a representation $\rho$ of $GL_N(E_w)$ on $V$, and $r,j\in\mathbb N$. The value is the $\mathbb C$-linear endomorphism of $V$ obtained by applying `heckeFun` to $\rho$, to the subgroup $K$, and to $\mathbf 1_{\texttt{partialCosets}\,r\,j}$.

## D8. `New.mul_mem_partialCosets_iff`

This is a simp lemma. It is stated for the ambient $k,g,m,j$ and is a conjunction of two statements.
1. If $k\in P^{(m)}$, then $kg\in\texttt{partialCosets}\,m\,j\iff g\in\texttt{partialCosets}\,m\,j$.
2. If $k\in K$, then $gk\in\texttt{partialCosets}\,m\,j\iff g\in\texttt{partialCosets}\,m\,j$.

Proof: first prove a key claim. If $g\in\texttt{partialCosets}\,m\,j$, $k\in P^{(m)}$ and $l\in K$, then $kgl\in\texttt{partialCosets}\,m\,j$.
- The $B_j$ part is `mul_mul_mem_basicDoubleCoset`, since $k$ is integral.
- For the column condition, fix $b<m$. The entry $(l^{-1}g^{-1}k^{-1})_{ab}$ is $\sum_i l^{-1}_{ai}\sum_c g^{-1}_{ic}k^{-1}_{cb}$.
- Each product $v(g^{-1}_{ic})\,v(k^{-1}_{cb})$ is at most $1$:
  - If $c<m$, both factors are integral (the first by the column hypothesis on $g$, the second since $k^{-1}$ is integral).
  - If $c\ge m$, the parahoric condition on $k^{-1}$ gives $v(k^{-1}_{cb})<1$. Membership of $g$ in $B_j$ gives $v(g^{-1}_{ic})\le\exp 1$. Together these give the bound.
- Integrality of $l^{-1}$ and the ultrametric inequality finish the claim.

The four implications follow by applying the claim to suitable products, with $k^{-1}$ or $1$ in the appropriate slots.

## D9. `New.hasFiniteCosets_partialCosets`

`HasFiniteCosets`, over $A=\mathbb C$ and for the subgroup $K$, holds for $\mathbf 1_{\texttt{partialCosets}\,m\,j}$.

Proof: `partialCosets m j` is contained in $B_j$. The indicator of $B_j$ has finite coset support, by `isHeckeFunction_basicDoubleCoset`. The support of the indicator of the smaller set is contained in that support, so it is finite as well.

## D10. `New.partialHecke_zero_eq_heckeGL`

$\texttt{partialHecke}\,\rho\,0\,j=\texttt{heckeGL}\,\rho\,j$.

Proof: with $r=0$ the column condition is vacuous, so `partialCosets 0 j` equals $B_j$. Unfold the three definitions.

## D11. `New.partialHecke_top_eq_zero`

This is a simp lemma: $\texttt{partialHecke}\,\rho\,N\,(j+1)=0$.

Proof:
1. `partialCosets N (j+1)` is empty. An element $g$ of it would have integral entries, and its inverse would have all columns integral. So $g\in K$, and then $v(\det g)=1$ by `mem_intGL_iff_det`.
2. Membership in $B_{j+1}$ forces $v(\det g)=\exp(-(j+1))\neq1$, a contradiction.
3. So the indicator is the zero function, and `heckeFun` of the zero function is $0$.

## D12. `New.inv_mul_mem_partialCosets_iff`

Hypotheses, in order: $v(\varpi)=\exp(-1)$; $r\in\mathrm{Fin}N$ (explicit); $g\in GL_N(E_w)$ (explicit). Here $r$ is identified with its value in $\mathbb N$ where used as a bound. Conclusion, for the ambient $j$:
$$\mathrm{diag}(\texttt{mulSingle}\,r\,\varpi)^{-1}\,g\in\texttt{partialCosets}\,(r+1)\,j\iff g\in\texttt{partialCosets}\,r\,(j+1)\ \text{ and row } r \text{ of the matrix of } g \text{ reduced entrywise by }\texttt{residueOrZero}\text{ is }0.$$

Proof: unfold the definitions. This gives valuation conditions on entries of $\mathrm{diag}^{-1}g$ and of its inverse, which are simplified using the hypothesis on $\varpi$. The inequality $\exp 1\le\exp 2$ and a case analysis finish.

## D13. `New.mem_partialCosets_iff_residueKer`

Hypothesis: $g\in B_j$. Conclusion, for the ambient $m$:
$$g\in\texttt{partialCosets}\,m\,j\iff\text{every }u\in\texttt{residueKer}(g^{T})\text{ has }u_i=0\text{ for all }i<m.$$

Proof: let $z$ be the diagonal matrix with entry $1$ at indices $i<m$ and $0$ elsewhere.
- Integrality of the first $m$ columns of $g^{-1}$ is equivalent, after transposition, to integrality of $z\,(g^{T})^{-1}$. This uses $(g^{-1})^T=(g^T)^{-1}$.
- By `transposeGL_mem_basicDoubleCoset`, $g^T\in B_j$. So `v_mul_inv_le_one_iff` says that integrality of $z(g^T)^{-1}$ is equivalent to integrality of $z$ together with the inclusion $\texttt{residueKer}(g^T)\subseteq\texttt{residueKer}(z)$.
- The kernel of the reduction of $z$ is the set of vectors vanishing at all coordinates $<m$.

## D14. `New.echelonRows`

For $r\in\mathrm{Fin}N$ (explicit) this is a finite set of vectors $\mathrm{Fin}N\to k_w$. It is the product set (`Fintype.piFinset`) whose $i$-th factor is:
- all of $k_w$ if $r<i$,
- $\{1\}$ if $i=r$,
- $\{0\}$ if $i<r$.

Finiteness of $k_w$ is used to enumerate the full factor.

## D15. `New.mem_echelonRows`

$u\in\texttt{echelonRows}\,r\iff u_r=1$ and $u_i=0$ for all $i<r$.

Proof: unfold membership in the product set. For the converse, treat each index by trichotomy ($i<r$, $i=r$, $i>r$).

## D16. `New.card_echelonRows`

$\#\,\texttt{echelonRows}\,r=q^{\,r.\mathrm{rev}}$, where $r.\mathrm{rev}=N-1-r$.

Proof: the cardinality of a product set is the product of the factor cardinalities. Each index $i>r$ contributes $|k_w|=q$ (`card_ResField`), and all other indices contribute $1$. There are $N-1-r$ indices above $r$.

## D17. `New.card_echelonRows_mem_residueKer`

Hypothesis: $g\in\texttt{partialCosets}\,r\,(j+1)$, with $r\in\mathrm{Fin}N$. Decidability is taken classically. Conclusion:
$$\#\{u\in\texttt{echelonRows}\,r\ :\ u\in\texttt{residueKer}(g^T)\}=\begin{cases}0&\text{if }g\in\texttt{partialCosets}\,(r+1)\,(j+1),\\ q^{\,j}&\text{otherwise.}\end{cases}$$

Proof: let $L=\texttt{residueKer}(g^T)$. By D13 every $u\in L$ vanishes at all coordinates $<r$.
- Case $g\in\texttt{partialCosets}\,(r+1)\,(j+1)$. By D13, every $u\in L$ vanishes at coordinate $r$ too. So no element of $L$ has $u_r=1$, and the set is empty.
- Otherwise. The coordinate functional $p$ (evaluation at $r$) on $L$ is nonzero, since otherwise $g$ would lie in the larger set by D13.
  - `finrank_residueKer`, applied to $g^T\in B_{j+1}$, gives $\dim L=j+1$. Hence $\dim\ker p=j$.
  - By D15 and the vanishing below $r$, the elements of $L$ in $\texttt{echelonRows}\,r$ are exactly those with $p(u)=1$.
  - That set is a fibre of the surjective map $p$, so it has the same cardinality as $\ker p$, which is $q^j$ by `card_ResField`.

## D18. `New.partialHecke_mem_levelSpace`

If $x\in\texttt{levelSpace}\,\rho\,K$, then $\texttt{partialHecke}\,\rho\,m\,j\,x\in\texttt{levelSpace}\,\rho\,P^{(m)}$.

Proof: apply `heckeFun_mem_levelSpace`. Finiteness comes from D9. The right $K$-invariance and the left $P^{(m)}$-invariance of the indicator both come from D8.

## D19. `New.partialHecke_zero_right`

If $x\in\texttt{levelSpace}\,\rho\,K$, then $\texttt{partialHecke}\,\rho\,m\,0\,x=x$.

Proof: first show $\texttt{partialCosets}\,m\,0=B_0$. An element of $B_0$ has integral entries and $v(\det)=1$, so by `mem_intGL_iff_det` it lies in $K$, hence its inverse is integral and the column condition holds automatically. Then apply `heckeGL_zero`.

## D20. `New.partialHecke_hyperplane_count_of_invariant`

Hypotheses, in order:
- $v(\varpi)=\exp(-1)$.
- $x\in V$ with $x\in\texttt{levelSpace}\,\rho\,K$.
- $r\in\mathrm{Fin}N$.
- A $\mathbb C$-module $W$ in `Type*`, and a $\mathbb C$-linear map $\psi:V\to W$.
- Invariance of $\psi$: for every $k\in I_1$ whose entries $k_{il}$ vanish whenever $i\ne r$ and $l\neq i$ (so $k$ is diagonal outside row $r$), and every $z\in V$, we have $\psi(\rho(k)z)=\psi(z)$.
- $j\in\mathbb N$.

Conclusion (with $r+1$ meaning the value of $r$ plus one):
$$q^{\,r.\mathrm{rev}}\cdot\psi\bigl(\rho(\mathrm{diag}(\texttt{mulSingle}\,r\,\varpi))\,\texttt{partialHecke}\,\rho\,(r+1)\,j\,x\bigr)=\psi\Bigl(q^{\,j}\bigl(\texttt{partialHecke}\,\rho\,r\,(j+1)\,x-\texttt{partialHecke}\,\rho\,(r+1)\,(j+1)\,x\bigr)\Bigr).$$

Proof: put $b=\mathrm{diag}(\texttt{mulSingle}\,r\,\varpi)$.
1. For each $u:\mathrm{Fin}N\to k_w$, let $M(u)$ be the matrix equal to the identity except in row $r$. In row $r$, at columns $c>r$, it has the chosen lift to $\mathcal O_w$ of $u_c$. It has the shape required by `exists_proIwahori_coe_eq`, which yields $n(u)\in I_1$ with matrix $M(u)$.
2. For $u\in\texttt{echelonRows}\,r$, row $r$ of $n(u)$ reduces under `residueOrZero` to $u$. This uses D15 and `residueOrZero_coe`.
3. Each $n(u)$ is diagonal outside row $r$, so the invariance hypothesis gives $\psi\circ\rho(n(u)^{-1})=\psi$.
4. Private lemma `sum_echelonRows_indicator_partialCosets_eq`: for every $g$,
$$\sum_{u\in\texttt{echelonRows}\,r}\mathbf 1_{\texttt{partialCosets}(r+1)\,j}\bigl((n(u)^{-1}b)^{-1}g\bigr)=q^{j}\Bigl(\mathbf 1_{\texttt{partialCosets}\,r\,(j+1)}(g)-\mathbf 1_{\texttt{partialCosets}\,(r+1)\,(j+1)}(g)\Bigr).$$
   - The proof rewrites membership via D12.
   - It uses D8 together with `proIwahori_le_blockParahoric` to see that left multiplication by $n(u)\in I_1$ preserves membership in `partialCosets r (j+1)`.
   - When $g$ lies in `partialCosets r (j+1)`, `map_residueOrZero_mul` translates "row $r$ of $n(u)g$ reduces to $0$" into "$u\in\texttt{residueKer}(g^T)$".
   - D17 then counts the contributing $u$.
   - When $g$ is not in that set, all terms and both sides vanish.
5. By `heckeFun_comp_inv_mul` (using finiteness from D9 and `HasFiniteCosets.comp_inv_mul`), the Hecke operator of the function $g\mapsto\mathbf 1_{\texttt{partialCosets}(r+1)\,j}(y^{-1}g)$ acts on $x$ as $\rho(y)\,\texttt{partialHecke}\,\rho\,(r+1)\,j\,x$. Summing over $u$ with $y=n(u)^{-1}b$ and exchanging the finite sum with the sum over cosets, step 4 gives
$$\sum_{u}\rho(n(u)^{-1}b)\,\texttt{partialHecke}\,\rho\,(r+1)\,j\,x=q^{j}\bigl(\texttt{partialHecke}\,\rho\,r\,(j+1)\,x-\texttt{partialHecke}\,\rho\,(r+1)\,(j+1)\,x\bigr).$$
6. Apply $\psi$. By step 3 each summand contributes $\psi(\rho(b)\,\texttt{partialHecke}\,\rho\,(r+1)\,j\,x)$. By D16 there are $q^{r.\mathrm{rev}}$ summands.

## D21. `New.partialHecke_hyperplane_count`

The hypotheses are those of D20 (the condition on $\varpi$, $x\in\texttt{levelSpace}\,\rho\,K$, $r$, $W$, $\psi$, $j$). The only change is the invariance hypothesis on $\psi$. It now reads: for every $k\in GL_N(E_w)$ that is diagonal outside row $r$ (that is, $k_{il}=0$ for $i\neq r$, $l\neq i$) and satisfies $k^{-1}\in I_1$, and every $z\in V$, $\psi(\rho(k^{-1})z)=\psi(z)$. The conclusion is identical to that of D20.

Proof: apply D20. Given $k\in I_1$ diagonal outside row $r$, apply the new invariance hypothesis to $k$ itself, using that $k^{-1}\in I_1$ (subgroup closure), at the vector $\rho(k)z$. This gives $\psi(z)=\psi(\rho(k)z)$ after simplification.

## D22. `New.IsExponent.apply_partialHecke`

Hypotheses, in order:
- $v(\varpi)=\exp(-1)$.
- $x\in V$ implicit, with $x\in\texttt{levelSpace}\,\rho\,K$.
- $\rho$ is smooth.
- $\theta:\mathrm{Fin}N\to(E_w^\times\to^*\mathbb C^\times)$ is a family of characters, implicit.
- $l:\texttt{Rep.of}\,\rho\to_{\mathbb C}\mathbb C$ is a linear form, implicit.
- `hl`: $l$ is an exponent (`IsExponent`) for the representation $\texttt{Rep.of}\,\rho$ with character $\texttt{torusChar}\,\theta$.
- $r\in\mathbb N$ with $r\le N$.

Conclusion: for every $j\in\mathbb N$,
$$l\bigl(\texttt{partialHecke}\,\rho\,r\,j\,x\bigr)=\frac{e_j\bigl(\theta_r(\varpi),\dots,\theta_{N-1}(\varpi)\bigr)}{q^{\binom j2}}\;l(x).$$
Here $e_j$ is the $j$-th elementary symmetric function (`esymm`) of the multiset of the list $(\theta_i(\varpi))_{i<N}$ with its first $r$ entries removed, the values being taken in $\mathbb C$.

Proof: decreasing induction on $r$ from $N$, generalizing over $j$.
- Base $r=N$.
  - For $j=0$, both sides equal $l(x)$, by D19 and $e_0=1$.
  - For $j\ge1$, the left side is $0$ by D11. The right side is $0$ since $e_j$ of the empty list vanishes.
- Step $r<N$, assuming the claim for $r+1$.
  - For $j=0$, use D19.
  - For $j+1$, set $t=\texttt{mulSingle}\,\langle r\rangle\,\varpi$. Note $q\neq0$.
  - Level condition: the valuations of $t$ satisfy the hypothesis of `IsExponent.apply_monomial_translate`, for the block parahoric level function with $m=r+1$.
  - Eigenvalue: let $y=\texttt{partialHecke}\,\rho\,(r+1)\,j\,x$, which lies in the level space of $P^{(r+1)}$ by D18. Then `apply_monomial_translate` gives $l(\rho(\mathrm{diag}\,t)\,y)=\texttt{torusChar}\,\theta\,(t)\;l(y)$. By `torusChar_mulSingle`, D4 and `norm_locField_eq_q_zpow`, the character value is $\theta_r(\varpi)\,q^{-(N-1-r)}$.
  - Recursion: apply D20 with $\psi=l$. Its invariance hypothesis follows from `IsExponent.apply_proIwahori`. After cancelling nonzero powers of $q$ this gives, with $P_{r,j}=\texttt{partialHecke}\,\rho\,r\,j\,x$,
$$l(P_{r,j+1})=l(P_{r+1,j+1})+\frac{\theta_r(\varpi)}{q^{j}}\,l(P_{r+1,j}).$$
  - Combine: apply the induction hypothesis to both terms on the right. The list with $r$ entries dropped is $\theta_r(\varpi)$ prepended to the list with $r+1$ entries dropped. Then use $e_{j+1}(a,s)=e_{j+1}(s)+a\,e_j(s)$ and $\binom{j+1}2=\binom j2+j$ to match the two sides.

## D23. `New.partialHecke_dual`

Hypotheses, in order:
- $v(\varpi)=\exp(-1)$.
- $m\in\mathbb N$ and $x\in V$ implicit, with $x\in\texttt{levelSpace}\,\rho\,K$.
- $i\in\mathbb N$ (explicit).
- $m+(i+j)=N$.

Conclusion: let $c=\mathrm{diag}(a\mapsto1\text{ if }a<m,\ \varpi^{-1}\text{ otherwise})$. Then
$$\texttt{partialHecke}\,(\rho\circ\texttt{invTransposeGL})\,m\,j\,x=\rho(c)\bigl(\texttt{partialHecke}\,\rho\,m\,i\,x\bigr).$$
The representation on the left is $\rho$ composed with the monoid homomorphism $g\mapsto(g^T)^{-1}$ underlying `invTransposeGL`.

Proof:
1. Claim `dual`: $g\in\texttt{partialCosets}\,m\,j\iff c^{-1}\,\texttt{invTransposeGL}(g)\in\texttt{partialCosets}\,m\,i$. Substitute $N=m+(i+j)$ and use $v(\det g)\neq0$. The proof is an entrywise and determinant computation, with the product over $\mathrm{Fin}(m+(i+j))$ split into its blocks. It uses the hypothesis on $\varpi$ and finishes with an order argument via `lt_mul_exp_iff_le`.
2. First equality: apply `heckeFun_comp` to the surjective homomorphism `invTransposeGL`. It preserves membership in $K$ by `invTransposeGL_mem_intGL`, and finiteness comes from D9. Using `dual`, the left side equals the Hecke operator for $\rho$ and $K$ applied to the function $g\mapsto\mathbf 1_{\texttt{partialCosets}\,m\,i}(c^{-1}g)$, evaluated at $x$.
2. Second equality: by `heckeFun_comp_inv_mul`, this equals $\rho(c)$ applied to the Hecke operator of $\mathbf 1_{\texttt{partialCosets}\,m\,i}$ at $x$. That is $\rho(c)\,\texttt{partialHecke}\,\rho\,m\,i\,x$.
