---
module: "src/Lib/General/Algebra/SharpMinors.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a187a0ec577a99e20d48bd5cbfb63d20ca0fd7f3fd866ad576ff46eba7be0639", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 15, "undecided": 13, "verified": 2, "wrong": 0}
---

# Setting

- The module is a `noncomputable section` inside the namespace `New.Selmer`. It opens the namespaces `Matrix`, `Module`, `Submodule` and `IsDiscreteValuationRing`.
- Ambient variables are `Λ O r k`, each in an arbitrary universe (`Type*`, none forced to `Type`).
  - `Λ` and `O` are commutative rings.
  - `k` is a finite type with decidable equality.
  - `r` is an arbitrary index type, with no finiteness assumption.
- Partway through, the variable `[DVR O]` is added: `O` is a discrete valuation ring and in particular a domain (`New.DVR`).
  - It is in force for D8, D9, D11, D12, D14 and D15.
  - It is explicitly omitted for D10 and D13.
  - It is not yet in force for D1–D7.
- D2 and D5 omit the `DecidableEq k` assumption, and D3 omits the `Fintype k` assumption.
- `length O` means `Module.length O`, valued in `ℕ∞`. `addVal O` is the additive valuation `O → ℕ∞` of the DVR.
- `QuotSpan a` is the $O$-module $O/aO$.
- For a matrix $M$, `M.row i` is its $i$-th row. `fromRows` stacks two matrices vertically, so for $A$ of type $r\times k$, `A.fromRows (a • 1)` is the $(r\oplus k)\times k$ matrix with $A$ on top and $a\cdot I_k$ below. `submatrix f id` has rows indexed by the source of $f$, with $i$-th row equal to row $f(i)$.

## D1. `New.Selmer.maximalMinors`

Definition, with explicit arguments $A : \mathrm{Matrix}\ r\ k\ \Lambda$ and $a:\Lambda$. The result is a subset of $\Lambda$:
$$\{\det\big((A;\,aI_k)_{f}\big) : f : k\to r\oplus k\}.$$
Here $(A;aI_k)_f$ is the $k\times k$ matrix whose $i$-th row is row $f(i)$ of the stacked matrix. So it is the set of all $k\times k$ minors of the stacked matrix, with rows chosen with repetition allowed.

## D2. `New.Selmer.matrixKernel`

Definition, with explicit arguments $A:\mathrm{Matrix}\ r\ k\ O$ and a type $B$ (any universe). It assumes `[AddCommGroup B]` and `[Module O B]`. The result is the $O$-submodule of $(k\to B)$ given by
$$\bigcap_{i:r}\ker\Big(w\mapsto \sum_{j}A_{ij}\,w_j\Big),$$
where each map $(k\to B)\to B$ is $O$-linear.

## D3. `New.Selmer.rowLattice`

Definition, with explicit arguments $A:\mathrm{Matrix}\ r\ k\ O$ and $a:O$. It is the $O$-submodule of $k\to O$ spanned by all rows of the stacked matrix $(A;\,aI_k)$. These are the rows of $A$ together with the vectors $a e_j$ for $j\in k$.

## D4. `New.Selmer.image_maximalMinors`

For $A:\mathrm{Matrix}\ r\ k\ \Lambda$, $a:\Lambda$ and a ring homomorphism $ev:\Lambda\to O$ (where $O$ is just a commutative ring):
$$ev''\,\mathrm{maximalMinors}(A,a)=\mathrm{maximalMinors}(A.\mathrm{map}\ ev,\ ev(a)).$$

Proof.
1. Entrywise application of $ev$ to the stacked matrix $(A;aI)$ equals the stacked matrix $(ev A;\,ev(a)I)$. This is checked entrywise on the two blocks, using that $ev$ sends $0,1$ to $0,1$.
2. Unfold the definition. The image of a range is the range of the composite.
3. $ev$ commutes with determinants (`ev.map_det`) and with taking submatrices.

## D5. `New.Selmer.mem_matrixKernel`

For $A:\mathrm{Matrix}\ r\ k\ O$, an $O$-module $B$ and $w:k\to B$ (implicit arguments):
$$w\in\mathrm{matrixKernel}(A,B)\iff\forall i:r,\ \sum_{j}A_{ij}\,w_j=0.$$
The proof is by unfolding the definition and simplifying.

## D6. `New.Selmer.smul_mem_rowLattice`

For $A:\mathrm{Matrix}\ r\ k\ O$, $a:O$ and $v:k\to O$ (all explicit): $a\cdot v\in\mathrm{rowLattice}(A,a)$.

Proof.
1. Write $v=\sum_j v_j e_j$ and distribute $a$, so $a v=\sum_j v_j\,(a e_j)$.
2. Each $a e_j$ is a row of the stacked matrix (the row indexed by the $k$-summand $j$), hence lies in the span.
3. The span is closed under scalar multiples and sums.

## D7. `New.Selmer.length_matrixKernel_eq_length_linearMap`

For $A:\mathrm{Matrix}\ r\ k\ O$ and $a:O$ (no DVR assumption):
$$\mathrm{length}_O\,\mathrm{matrixKernel}(A,O/aO)=\mathrm{length}_O\,\mathrm{Hom}_O\big((O^k/\mathrm{rowLattice}(A,a)),\,O/aO\big).$$

Proof. Define the $O$-linear map $\mathrm{val}:\mathrm{Hom}_O(O^k/L,O/aO)\to(k\to O/aO)$ by $g\mapsto (j\mapsto g(\overline{e_j}))$, where $L$ is the row lattice.
- **Injective.** Two linear maps out of the quotient that agree on the images of the standard basis agree, by quotient extensionality and basis extensionality.
- **Range inside the kernel.** For $g$ and a row index $i$, $\sum_jA_{ij}\,g(\bar e_j)=g(\overline{A_i})=0$, because row $A_i$ lies in $L$.
- **Kernel inside the range.** For $w$ in the matrix kernel, the linear map $v\mapsto\sum_j v_jw_j$ on $O^k$ kills $L$.
  - It kills the rows of $A$ by hypothesis.
  - It kills the rows $a e_j$ because $a$ annihilates $O/aO$ (`New.smul_quot_eq_zero_of_dvd`).
  - Hence it descends (`liftQ`) to a $g$ with $\mathrm{val}(g)=w$.
- So the range of val is exactly the matrix kernel. The length of the range equals the length of the domain, via the linear equivalence `LinearEquiv.ofInjective`.

## D8. `New.Selmer.length_linearMap_quotSpan_of_dvd`

With $O$ a DVR, $a,d:O$, $a\ne0$ and $d\mid a$:
$$\mathrm{length}_O\,\mathrm{Hom}_O(O/dO,O/aO)=\mathrm{length}_O(O/dO).$$

Proof. Write $a=dc$, so $c\neq0$ and $d\neq 0$.
1. Multiplication by $c$ induces $\mathrm{mulC}:O/d\to O/dc$, well defined since $d\mapsto dc$.
2. Let $\varphi:O\to\mathrm{Hom}(O/d,O/dc)$ be $t\mapsto t\cdot\mathrm{mulC}$. Then $\varphi(t)(1)=\overline{tc}$.
3. A homomorphism out of $O/d$ is determined by its value at $1$.
4. $\ker\varphi=(d)$: $\varphi(t)=0\iff dc\mid tc\iff d\mid t$, cancelling $c\neq0$.
5. $\varphi$ is surjective. Given $g$, pick $y$ with $g(1)=\bar y$. Then $d\,g(1)=g(d\cdot 1)=0$, so $dc\mid dy$, so $c\mid y$, say $y=ct$. Then $g=\varphi(t)$.
6. So $\mathrm{Hom}\cong O/\ker\varphi=O/(d)$, and the lengths agree.

## D9. `New.Selmer.length_linearMap_quotSpan`

With $O$ a DVR, $Q$ an $O$-module (any universe) that is finitely generated, $a\neq0$ in $O$ and $\forall x\in Q,\ a x=0$:
$$\mathrm{length}_O\,\mathrm{Hom}_O(Q,O/aO)=\mathrm{length}_O\,Q.$$

Proof.
1. $Q$ is torsion, since $a$ is a nonzerodivisor killing everything.
2. The structure theorem (`equiv_directSum_of_isTorsion`) gives $Q\cong\bigoplus_{i\in\iota}O/(p_i^{n_i})$ with $\iota$ finite. Convert this to a product $e'$ and put $d_i=p_i^{n_i}$.
3. Each $d_i\mid a$, since $a$ kills the $i$-th generator and so $a\cdot1=0$ in $O/d_i$.
4. $\mathrm{Hom}(Q,O/a)\cong\prod_i\mathrm{Hom}(O/d_i,O/a)$ (`lsum` composed with `congrLeft` of $e'^{-1}$).
5. Lengths of finite products are sums. Apply D8 termwise, and compare with $\mathrm{length}\,Q=\sum_i\mathrm{length}(O/d_i)$.

## D10. `New.Selmer.mem_span_row_mul_diagonal_mul_iff`

No DVR assumption. For $U,V\in GL_k(O)$ and $d,v:k\to O$ (implicit):
$$v\in\mathrm{span}_O\{\text{rows of }U\,\mathrm{diag}(d)\,V\}\iff\forall i,\ d_i\mid (v\,V^{-1})_i.$$
Here $v V^{-1}$ is the row vector times matrix.

Proof. Rewrite the row span as the range of $u\mapsto u\,M$.
- ($\Rightarrow$) If $v=u\,UDV$, then $vV^{-1}=(uU)D$, whose $i$-th entry is $(uU)_id_i$, divisible by $d_i$.
- ($\Leftarrow$) Choose $u_i$ with $(vV^{-1})_i=u_id_i$, so $vV^{-1}=uD$. Take the coefficient vector $uU^{-1}$. Then $(uU^{-1})\,UDV=uDV=vV^{-1}V=v$.

## D11. `New.Selmer.length_quotient_span_row`

With $O$ a DVR and $N:\mathrm{Matrix}\ k\ k\ O$:
$$\mathrm{length}_O\,\big(O^k/\mathrm{span}\{\text{rows of }N\}\big)=\mathrm{addVal}(\det N).$$

Proof.
1. Identify the given `DecidableEq k` instance with the classical one (subsingleton).
2. Smith normal form for the valuation pair $(\top)$ (`New.isValuationPair_top.smith_normal_form`) gives $N=Q\,\mathrm{diag}(d)\,P$ with $Q,P\in GL_k(O)$.
3. Define $\pi:O^k\to\prod_iO/(d_i)$ by $v\mapsto(\overline{(vP^{-1})_i})_i$, that is, $v\mapsto vP^{-1}$ followed by the componentwise quotient map.
4. $\pi$ is surjective: componentwise quotient maps are surjective, and $v\mapsto vP^{-1}$ is surjective since $vP\mapsto v$.
5. $\ker\pi$ equals the row span of $N$, by D10 and `Ideal.Quotient.eq_zero_iff_dvd`.
6. Hence the quotient is isomorphic to $\prod O/(d_i)$.
7. The length of that product is $\sum_i\mathrm{addVal}(d_i)$, by `New.length_quot_span_eq_addVal`. This equals $\mathrm{addVal}(\prod d_i)$, by `New.addVal_prod`.
8. Units have $\mathrm{addVal}\,\det=0$, so $\mathrm{addVal}(\prod d_i)=\mathrm{addVal}\det(Q\,\mathrm{diag}(d)P)$.

## D12. `New.Selmer.exists_span_row_eq_rowLattice`

With $O$ a DVR, $A:\mathrm{Matrix}\ r\ k\ O$ and $a\neq0$ (implicit): there exists $N:\mathrm{Matrix}\ k\ k\ O$ whose rows span $\mathrm{rowLattice}(A,a)$.

Proof.
1. Multiplication by $a$ is an injective linear map $g:O^k\to\mathrm{rowLattice}(A,a)$, landing in the lattice by D6.
2. So $\mathrm{finrank}\,O^k\le\mathrm{finrank}\,\mathrm{rowLattice}$. The reverse inequality holds because the lattice is a submodule of $O^k$. The ranks are therefore equal.
3. Since $O$ is a DVR (hence a PID), the submodule $\mathrm{rowLattice}(A,a)\subseteq O^k$ is finitely generated and free; transporting the standard basis along the linear equivalence given by equal finite ranks (`LinearEquiv.ofFinrankEq`) yields a basis $b$ of the lattice indexed by $k$.
4. Let $N$ be the matrix with $i$-th row $b_i$. The span of its rows is the image of the span of $b$, which is the whole lattice.

## D13. `New.Selmer.dvd_det_of_forall_row_mem_span`

No DVR assumption. For an index type $m$, $M:\mathrm{Matrix}\ m\ k\ O$, $N:\mathrm{Matrix}\ k\ k\ O$ and $x:O$ (implicit), assume:
- (h_minor) for every $f:k\to m$, $x\mid\det(M_f)$, where $M_f$ has rows $M_{f(i)}$;
- (h_row) every row of $N$ lies in the $O$-span of the rows of $M$.

Then $x\mid\det N$.

Proof.
1. For each $i$, write row $i$ of $N$ as $\sum_{t\in\mathrm{supp}(c_i)}c_i(t)\,M_t$ with $c_i$ finitely supported.
2. Expand $\det$ as a multilinear alternating function of the rows, using multilinearity in each row (sum over finsets and scalar pull-out).
3. The result is a sum over choice functions $f$ of (product of coefficients)$\cdot\det(M_f)$.
4. Each term is divisible by $x$ because of h_minor, so the sum is.

## D14. `New.Selmer.isLeast_length_quotient_rowLattice`

With $O$ a DVR, $A:\mathrm{Matrix}\ r\ k\ O$ and $a\neq0$ (implicit): the number $\mathrm{length}_O(O^k/\mathrm{rowLattice}(A,a))$ is the least element of the set $\{\mathrm{addVal}(m):m\in\mathrm{maximalMinors}(A,a)\}\subseteq\mathbb N_\infty$.

Proof. Let $M=(A;aI)$ and $v(f)=\mathrm{addVal}\det(M_f)$.
- **Lower bound** (length $\le v(f)$ for each $f$).
  - The row span of $M_f$ is contained in the lattice, since rows of $M_f$ are rows of $M$.
  - So the quotient by the smaller span surjects onto the quotient by the lattice (`factor_surjective`, `length_le_of_surjective`).
  - Apply D11 to $M_f$.
- **Attainment.**
  - Take $N$ from D12 with row span equal to the lattice.
  - The index type $k\to r\oplus k$ is nonempty (use $\mathrm{inr}$). Let $f_0$ minimize $v$.
  - For every $f$, $\det M_{f_0}\mid\det M_f$, since smaller valuation means divisibility (`addVal_le_iff_dvd`).
  - Each row of $N$ lies in the lattice, which is the span of the rows of $M$. By D13, $\det M_{f_0}\mid\det N$.
  - Hence $v(f_0)\le\mathrm{addVal}\det N$, and the latter equals the length of the quotient by the row span of $N$, which is the lattice, by D11.
  - Combined with the lower bound at $f_0$, equality holds.
- So the length is attained at $\det M_{f_0}\in\mathrm{maximalMinors}$ and bounds the whole set from below.

## D15. `New.Selmer.isLeast_length_matrixKernel`

With $O$ a DVR, $A:\mathrm{Matrix}\ r\ k\ \Lambda$, $a:\Lambda$ and a ring homomorphism $ev:\Lambda\to O$ with $ev(a)\neq0$ (all explicit):

The number $\mathrm{length}_O\,\mathrm{matrixKernel}(A.\mathrm{map}\ ev,\ O/ev(a)O)$ is the least element of $\{\mathrm{addVal}(ev(P)) : P\in\mathrm{maximalMinors}(A,a)\}$.

Proof.
1. By D6, $ev(a)$ kills every element of $O^k/\mathrm{rowLattice}(A.\mathrm{map}\ ev,\ ev(a))$.
2. Rewrite the length of the matrix kernel with D7, then with D9, applied to that quotient, which is finitely generated, with $ev(a)\ne0$ and the killing from step 1.
3. Rewrite the set as the image under $\mathrm{addVal}$ of $ev''\,\mathrm{maximalMinors}(A,a)$, using composition of images and D4. This turns it into $\mathrm{addVal}''\,\mathrm{maximalMinors}(A.\mathrm{map}\ ev,ev(a))$.
4. Conclude with D14 applied to $A.\mathrm{map}\ ev$ and $ev(a)$.
