---
module: "src/Lib/GLn/SchurModule/SchurOrthogonality.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "46313d3f8ecc0534b67ecccca72792942f6a91dae25b2b6f18b1e48bfd475794", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 21, "undecided": 16, "verified": 4, "wrong": 1}
---

# Setting

- The whole module is inside a `noncomputable section`, and everything is in the namespace `New`.
- It has two parts.
  - The first part opens `Matrix`, `Finset` and `Fintype`.
  - The second part opens `MeasureTheory`, `Matrix`, `ComplexConjugate`, `Finset`, `Fintype`, `Fin`, `Norms.Operator` and `New.GL`.
- Ambient variables, throughout:
  - `Φ` and `n` are types in `Type` (not an arbitrary universe).
  - `Φ` and `n` carry `Fintype` and `DecidableEq` instances.
  - `R : Type` is a commutative ring.
  - `κ : Φ → ℕ → ℕ`, `e : Φ → ℤ`, `l : Φ → n → ℤ`, and `s : n → ℤˣ` (implicit).
- In the first part, `κ`, `e`, `l` are explicit variables, so declarations that mention them take them as explicit arguments. Immediately before D7, `κ` is made implicit. After that point, and throughout the second part, `κ`, `e`, `l`, `s` are implicit variables.
- Abbreviations from the reference material:
  - `WeylIndex n κ` is the type of families of chosen standard fillings with the same row type $n$ at every place of $\Phi$.
  - `USign s` is the unitary group $U(\mathrm{diag}\,s)\subseteq GL_n(\mathbb C)$.
  - `weylGramOver` is the integer Gram matrix `weylGram`, with entries cast into the ring in question. It is indexed by `WeylIndex n κ`.

---

## D1. `New.conjWeylMatrix` (abbrev)

Explicit parameters: `κ : Φ → ℕ → ℕ` and `e : Φ → ℤ`. The sign vector `s` is implicit. The value is a monoid homomorphism
$$(\Phi\to \mathrm{USign}\,s)\longrightarrow \mathrm{Mat}_{\mathrm{WeylIndex}\,n\,\kappa}(\mathbb C).$$

It is the composite of two homomorphisms.

1. $g=(g_\tau)_\tau\mapsto(\overline{g_\tau})_\tau\in\prod_\tau GL_n(\mathbb C)$. Each $g_\tau\in\mathrm{USign}\,s$ is regarded as an element of $GL_n(\mathbb C)$, and complex conjugation is applied entrywise (`GeneralLinearGroup.map` of `starRingEnd ℂ`).
2. The Weyl representation `weylRep κ e` over $\mathbb C$, with row type $n$ at each place.

So $g\mapsto \mathrm{weylRep}_{\kappa,e}(\bar g)$.

## D2. `New.conjWeylRep` (def)

Explicit parameters: `κ`, `e`; `s` is implicit. It is a complex representation of the group $\Phi\to\mathrm{USign}\,s$ on the space $\mathrm{WeylIndex}\,n\,\kappa\to\mathbb C$.

It is `conjWeylMatrix κ e` followed by the monoid homomorphism underlying the equivalence `toLinAlgEquiv'`. That equivalence sends a square matrix to the linear endomorphism of the function space it induces.

## D3. `New.decreasingPosition` (def)

Explicit parameters: `l : n → ℤ` and `i : n`. The value is a natural number:
$$\mathrm{decreasingPosition}(l,i)=\#\{\,j\in n:\ l(i)<l(j)\,\}.$$

## D4. `New.highestVector` (def)

Explicit parameters: `κ` and `l : Φ → n → ℤ`. The value is a vector in $\mathrm{WeylIndex}\,n\,\kappa\to\mathbb C$.

It is `weylEval` (complex ring, row type $n$ at each place, weights $\kappa$), evaluated at the array `permArray` whose exponent at place $\tau$, row $i$ is $\mathrm{decreasingPosition}(l_\tau,i)$. Thus the array has entry $1$ at row $(\tau,i)$, column $j$ exactly when $j=\mathrm{decreasingPosition}(l_\tau,i)$, and entry $0$ otherwise.

## D5. `New.hcParameter` (def)

Explicit parameters: `κ`, `e`, then `N : ℕ`, `w : Φ`, `p : ℕ`. The value is the integer
$$2\bigl(e_w+\mathrm{diagramWeight}(\text{constant bound }N,\ \kappa)(w,p)\bigr)+N-1-2p .$$

## D6. `New.IsHCParam` (def)

Explicit parameters: `κ`, `e`, `l`. It is a proposition. For every $w\in\Phi$:

- $l_w:n\to\mathbb Z$ is injective, and
- for every $i\in n$ there is $p<|n|$ with $l_w(i)=\mathrm{hcParameter}\,\kappa\,e\,|n|\,w\,p$.

Here $|n|=\mathrm{card}\,n$.

## D7. `New.gramForm` (def)

`κ` is implicit. It is a map
$$(\mathrm{WeylIndex}\,n\,\kappa\to\mathbb C)\to_\star(\mathrm{WeylIndex}\,n\,\kappa\to\mathbb C)\to_{\mathbb C}\mathbb C,$$
conjugate-linear in the first slot and linear in the second.

It is built from the dot-product bilinear form on $\mathbb C$-valued functions. The second slot is precomposed with the linear map $\eta\mapsto G\eta$, where $G=\mathrm{weylGramOver}$. The first slot is precomposed with the complex-conjugation linear equivalence. Concretely $(\xi,\eta)\mapsto \bar\xi^{\,T}G\,\eta$.

## D8. `New.gramForm_apply` (theorem)

For all $\xi,\eta:\mathrm{WeylIndex}\,n\,\kappa\to\mathbb C$:
$$\mathrm{gramForm}(\xi,\eta)=\bar\xi\cdot(G\eta),$$
the dot product of the conjugate of $\xi$ with $G\eta$, where $G=\mathrm{weylGramOver}$ over $\mathbb C$.

Proof: it holds by definitional unfolding.

## D9. `New.Exchange.nablaBasis_eq_one` (theorem)

`DecidableEq Φ` is not assumed. Hypotheses, in order:

- (i) for all $\tau\in\Phi$ and all $k\ne|n|$, $\kappa_\tau(k)=0$;
- (ii) an index family $j$ in `WeylIndexFamily (fun _ ↦ n) κ`.

Conclusion: $\mathrm{nablaBasis}_R(\text{const }n,\kappa)(j)=1$.

Proof:
1. For $\tau$ and $h<|n|$ we have $h\neq|n|$, so $\kappa_\tau(h)=0$. Hence the column index type $\mathrm{Fin}\,\kappa_\tau(h)$ is empty.
2. Each tableau polynomial is a product over an empty set of columns, hence equals $1$.
3. `nablaBasis` is a product over $\tau$ of such polynomials, hence $1$.
4. Unfolding the definitions and simplifying finishes the proof.

## D10. `New.Exchange.schur_eq_one` (theorem)

Hypotheses, in order:

- (i) for all $\tau$ and all $k\ne|n|$, $\kappa_\tau(k)=0$;
- (ii) $z:\Phi\to \mathrm{Mat}_n(R)$.

Conclusion: $\mathrm{schur}\,\kappa\,z=1$, the identity matrix on `WeylIndexFamily (fun _ ↦ n) κ`.

Proof: apply `GL.schur_eq_of_expansion` with $M=1$. The required expansion, for each family $i$, is
$$\sum_j \delta_{ij}\cdot\bigl(b_j\cdot\mathrm{detPow}(\mathrm{schurDetExp})\bigr)=\mathrm{rowSubst}\,z\,(b_i),$$
where $b=\mathrm{nablaBasis}$. By D9 all $b_j=1$. Using `Matrix.one_apply` the left side collapses to $\mathrm{detPow}\cdot 1$ and the right side to $1$ (via `rowSubst` fixing constants). Simplification closes the goal; the exponent `schurDetExp` for equal row types is $0$ (`schurDetExp_self`) and `detPow` at $0$ is $1$ (`detPow_zero`).

## D11. `New.instNonemptyWeylIndex` (instance)

`κ` implicit. The type `WeylIndex n κ` is nonempty.

Proof: by contradiction, assume it is empty.
1. By `weylNormSq_weylEval_permArray` applied to the fixed enumerations `rowEquivFin (fun _ ↦ n)`, the squared norm of the vector `weylEval n κ (permArray …)` equals $1$.
2. Since the index type is empty, `weylNormSq` is the real part of an empty sum, hence $0$.
3. These two statements contradict each other.

## D12. `New.star_highestVector` (theorem)

`DecidableEq Φ` is not assumed. Statement: $\overline{\mathrm{highestVector}\,\kappa\,l}=\mathrm{highestVector}\,\kappa\,l$, where the bar is the pointwise star of a function.

Proof:
1. By `star_weylEval`, the star of `weylEval` at an array is `weylEval` at the starred array.
2. It remains to see that the starred `permArray` equals the original. Its entries are $0$ or $1$, which are fixed by star. This is verified by unfolding `permArray`.

## D13. `New.conj_gramForm` (theorem)

For $\xi,\eta:\mathrm{WeylIndex}\,n\,\kappa\to\mathbb C$:
$$\overline{\mathrm{gramForm}(\xi,\eta)}=\mathrm{gramForm}(\eta,\xi).$$

Proof: this is `star_dotProduct_mulVec_comm` applied to the Hermitian property of `weylGramOver`. That property is the first component of `weylGramOver_posDef`.

## D14. `New.ext_gramForm_left` (theorem)

The complex order is open for this statement. Hypothesis: for all $\zeta$, $\mathrm{gramForm}(\zeta,\xi)=\mathrm{gramForm}(\zeta,\eta)$. Conclusion: $\xi=\eta$.

Proof:
1. Take $\zeta=\xi-\eta$. By linearity in the second slot and the hypothesis, $\mathrm{gramForm}(\xi-\eta,\xi-\eta)=0$. Via D8 this reads $\overline{(\xi-\eta)}\cdot G(\xi-\eta)=0$.
2. If $\xi\ne\eta$, then $\xi-\eta\neq0$. Positive definiteness of `weylGramOver` (`weylGramOver_posDef`) makes this quantity strictly positive, a contradiction.

## D15. `New.exists_equiv_decreasingPosition` (theorem)

`DecidableEq n` is not assumed. Let $l:n\to\mathbb Z$ be injective. Then there is a bijection $\varepsilon:n\simeq\mathrm{Fin}\,|n|$ such that for every $a\in n$:
$$\mathrm{decreasingPosition}(l,a)=\varepsilon(a),\qquad \mathrm{decreasingPosition}(-l,a)=\mathrm{rev}\,\varepsilon(a),$$
where $\mathrm{rev}$ is the order-reversal of $\mathrm{Fin}\,|n|$.

Proof:
1. $-l$ is injective, since negation is injective. Apply `exists_equiv_fin_lt_iff` to $-l$. This gives $\varepsilon':\mathrm{Fin}\,|n|\simeq n$ with $l(\varepsilon'b)<l(\varepsilon'a)\iff a<b$.
2. Take $\varepsilon=\varepsilon'^{-1}$ and check both identities after transporting along $\varepsilon'$.
3. Rewrite the cardinalities of the defining sets by reindexing the sum over $\varepsilon'$, identifying the filters with the intervals `Iio` and `Ioi`. Finish with arithmetic on natural numbers.

## D16. `New.continuous_conjWeylRep` (theorem, tagged `fun_prop`)

For every vector $\xi:\mathrm{WeylIndex}\,n\,\kappa\to\mathbb C$, the map $g\mapsto\mathrm{conjWeylRep}\,\kappa\,e\,g\,\xi$, from $\Phi\to\mathrm{USign}\,s$ to the function space, is continuous.

Proof: unfold `conjWeylRep` and `weylRep`, and rewrite the scalar action on a matrix–vector product by `smul_mulVec`. Then continuity follows by `fun_prop`, using in particular `continuous_schur` and continuity of the determinant and group operations.

## D17. `New.exists_intertwining_mean` (theorem)

Hypotheses, in order:

- A type $G$ (in any universe) that is a group, a topological space, a topological group, a compact space, a measurable space and a Borel space.
- A measure $\nu$ on $G$ that is a Haar measure.
- Monoid homomorphisms $S:G\to\mathrm{Mat}_\Phi(\mathbb C)$ and $R:G\to\mathrm{Mat}_n(\mathbb C)$. Here $\Phi$ and $n$ are the ambient finite types, and the matrices are over $\mathbb C$.
- A matrix $M\in\mathrm{Mat}_{\Phi\times n}(\mathbb C)$.
- `h_cont`: the map $g\mapsto S(g)\,M\,R(g^{-1})$ is continuous.

Conclusion: there is $B\in\mathrm{Mat}_{\Phi\times n}(\mathbb C)$ such that
- $B\,R(y)=S(y)\,B$ for all $y\in G$, and
- for every $\mathbb C$-linear $L:\mathrm{Mat}_{\Phi\times n}(\mathbb C)\to\mathbb C$, $\int_G L\bigl(S(g)MR(g^{-1})\bigr)\,d\nu(g)=L(B)$.

Proof: put $B=\int_G S(g)MR(g^{-1})\,d\nu$.
1. The integrand is continuous on a compact space, so it is integrable (`DiscreteSeries.integrable_of_compactSpace`).
2. Every linear map between the finite-dimensional matrix spaces is continuous, hence commutes with the Bochner integral. This gives the second claim. It also gives the same statement for matrix-valued linear maps, in particular left and right multiplication by a fixed matrix.
3. For the first claim, right multiplication by $R(y)$ gives $BR(y)=\int S(g)MR(g^{-1})R(y)\,d\nu$.
4. By left invariance of Haar measure (`integral_mul_left_eq_self`), replace $g$ by $yg$. The integrand becomes $S(yg)MR((yg)^{-1})R(y)$.
5. Since $S$ and $R$ are homomorphisms, $S(yg)=S(y)S(g)$ and $R((yg)^{-1})R(y)=R(g^{-1})$. So this equals $\int S(y)\bigl(S(g)MR(g^{-1})\bigr)d\nu$.
6. Pulling out the left multiplication by $S(y)$ gives $S(y)B$.

## D18. `New.weightMinors_add_sum_ite` (theorem)

Hypotheses, in order:

- `N : ℕ`;
- `p : n → Fin N`;
- `x : Mat_n(ℂ)` with $\det x\neq 0$;
- `c : ℤ`;
- `k : Fin N → ℕ`;
- `t : Finset (Fin N)`.

Conclusion:
$$\mathrm{weightMinors}\Bigl(i\mapsto c+\sum_{h\in t}[p(i)<h]\,k(h)\Bigr)(x)=(\det x)^{c}\prod_{h\in t}\mathrm{principalMinor}\bigl(x,\ i\mapsto p(i)<h\bigr)^{k(h)} .$$
The bracket $[p(i)<h]$ equals $1$ if the inequality holds and $0$ otherwise, and the sum is of the integers $k(h)$ times that indicator.

Proof: induction on $t$ built up by adjoining elements (`cons_induction`).
- Empty $t$: the weight is the constant $c$, and `weightMinors_const` gives $(\det x)^c$. The empty product is $1$.
- Inductive step $t\to\mathrm{cons}\,h\,t$:
  1. Split the weight as the weight for $t$ plus $[p(i)<h]\,k(h)$.
  2. Apply `weightMinors_add_ite` with $c=k(h)\ge 0$, predicate $p(\cdot)<h$ and base weight the $t$-weight. Its monotonicity hypothesis is: if $p(i)<h$ and not $p(j)<h$, the $t$-weight at $j$ is at most the $t$-weight at $i$. This holds because each indicator $[p(j)<h']$ is at most $[p(i)<h']$ whenever $p(i)<h\le p(j)$ fails to separate them in the wrong direction. It is established by `gcongr` and integer arithmetic.
  3. This gives $\mathrm{weightMinors}_t\cdot \mathrm{principalMinor}(x,p(\cdot)<h)^{k(h)}$.
  4. Use the induction hypothesis and `prod_cons`, then rearrange by `ring`.

## D19. `New.weylRep_coeff_eq_prod_weightMinors` (theorem)

Here `n : Φ → Type` is a family of finite types with decidable equality. This `n` shadows the ambient $n$. `κ` and `e` are implicit.

Hypotheses, in order:

- `p`: for each $\tau$, a bijection $p_\tau:n_\tau\simeq\mathrm{Fin}(\mathrm{rankAt}\,n\,\tau)$;
- `g`: for each $\tau$, an element $g_\tau\in GL(n_\tau,\mathbb C)$.

Let $v=\mathrm{weylEval}\,n\,\kappa$ evaluated at the array `permArray` with entry $1$ at row $(\tau,i)$, column $j$ when $j=p_\tau(i)$ (as a natural number), and $0$ otherwise. Then
$$v\cdot\Bigl(\mathrm{weylGramOver}\ \bigl(\mathrm{weylRep}\,\kappa\,e\,g\ v\bigr)\Bigr)=\prod_{\tau\in\Phi}\mathrm{weightMinors}\Bigl(i\mapsto e_\tau+\mathrm{diagramWeight}(\mathrm{rankAt}\,n)\,\kappa\,(\tau,p_\tau i)\Bigr)(g_\tau).$$
Here the dot is the plain dot product of functions, with no conjugation, and `weylRep κ e g` acts as a matrix on $v$.

Proof:
1. Use `simp` with the definitions of `weylKernel`, `weylRep`, `highestPoly`, `tableauPoly`, `minor` and `diagramWeight`, together with `eval_rowSubst`, `RingHom.map_det` and `smul_mulVec`.
2. Use `GeneralLinearGroup.det_ne_zero` for the invertibility side conditions.
3. The left side becomes a product over $\tau$ and $h$ of determinants of the $h\times h$ matrices of entries of $g_\tau$ selected by $p_\tau$. These are multiplied by the scalar $\prod_\tau(\det g_\tau)^{e_\tau}$.
4. On the right side, `weightMinors_add_sum_ite` (D18) writes the weight as $e_\tau$ plus a sum of $\kappa$-multiples of indicators $[p_\tau i<h]$. It turns the right side into $(\det g_\tau)^{e_\tau}$ times a product of principal minors of $g_\tau$ on the sets $\{i:p_\tau i<h\}$.
5. After `congr!`, one determinant identity remains for each $\tau$ and $h$.
6. Reindex the determinant along the bijection $\mathrm{Fin}\,h\simeq\{i\mid p_\tau i<h\}$. It is built from the inclusion `castLEquiv` of $\mathrm{Fin}\,h$ into $\mathrm{Fin}$ of the rank and from $p_\tau$. Use `det_reindex_self` and `det_transpose`.
7. The entries are then compared using the definition of `permArray`.

## D20. `New.schur_orthogonality` (theorem)

Hypotheses, in order:

- `e : Φ → ℤ` (explicit; this shadows the ambient `e`);
- a $\mathbb C$-linear functional $f:(\mathrm{WeylIndex}\,n\,\kappa\to\mathbb C)\to\mathbb C$;
- vectors $a,b,c:\mathrm{WeylIndex}\,n\,\kappa\to\mathbb C$.

The integral is over the compact group $\Phi\to\mathrm{USign}(1)$, where $1:n\to\mathbb Z^\times$ is the all-ones sign vector. It is taken with respect to its `volume`, the probability measure which is the product of the Haar measures. Conclusion:
$$\int f\bigl(\rho(x)\,c\bigr)\cdot\mathrm{gramForm}\bigl(a,\ \rho(x^{-1})\,b\bigr)\,dx=\frac{1}{N}\ \mathrm{gramForm}(a,c)\ f(b),$$
where $\rho=\mathrm{conjWeylRep}\,\kappa\,e$ and $N=|\mathrm{WeylIndex}\,n\,\kappa|$ is the cardinality cast to $\mathbb C$.

Proof:
1. Let $M$ be the matrix of the linear map $v\mapsto \mathrm{gramForm}(a,v)\,c$. Write $\pi=\mathrm{conjWeylMatrix}\,\kappa\,e$. The map $x\mapsto\pi(x)M\pi(x^{-1})$ is continuous, by simplification with the definition of `weylRep` and `fun_prop`.
2. Apply `exists_intertwining_mean` (D17), with $G=\Phi\to\mathrm{USign}(1)$, $\nu$ the volume (a Haar measure), $S=R=\pi$, and this $M$. It yields a matrix $B$ with $B\pi(y)=\pi(y)B$ for all $y$, and the integral formula for linear functionals.
3. $B$ commutes with $\mathrm{schur}\,\kappa\,g$ for every family $g$ of matrices with $g_\tau^{H}g_\tau=1$.
   - Taking entrywise conjugates, $\overline{g_\tau}$ satisfies the unitarity relation with respect to the sign matrix of the all-ones vector. So the conjugates define an element $u$ of the group via `U.of`.
   - Then $\pi(u)$ is $\bigl(\prod_\tau\det(g_\tau)^{e_\tau}\bigr)\cdot\mathrm{schur}\,\kappa\,g$. The conjugation in the definition of $\pi$ cancels the conjugation used to build $u$.
   - The scalar factor is a unit, so it can be cancelled from the commutation relation $B\pi(u)=\pi(u)B$.
4. By `mem_range_scalar_of_commute_schur`, $B$ is a scalar matrix $z\cdot 1$.
5. Apply the integral formula to the trace functional.
   - The trace of $\pi(x)M\pi(x^{-1})$ is the trace of $M$ for every $x$. This uses cyclicity of the trace, that $\pi$ is a homomorphism, and the identification of the trace of $M$ with $\mathrm{gramForm}(a,c)$.
   - Since the measure is a probability measure, the integral equals $\mathrm{gramForm}(a,c)$.
   - The trace of $z\cdot1$ is $zN$. Hence $\mathrm{gramForm}(a,c)=zN$.
6. Apply the integral formula to $L=f\circ(\text{evaluation of the matrix at }b)$.
   - The left side of the formula becomes the integral in the statement.
   - The right side becomes $z\,f(b)$.
   - Substituting $z=N^{-1}\mathrm{gramForm}(a,c)$ gives the claim.

## D21. `New.gramForm_highestVector_self` (theorem)

Hypothesis: for all $w\in\Phi$, $l_w:n\to\mathbb Z$ is injective. Conclusion:
$$\mathrm{gramForm}\bigl(\mathrm{highestVector}\,\kappa\,l,\ \mathrm{highestVector}\,\kappa\,l\bigr)=1 .$$

Proof:
1. For each $w$, choose by D15 a bijection $p_w:n\simeq\mathrm{Fin}\,|n|$ with $\mathrm{decreasingPosition}(l_w,a)=p_w(a)$ for all $a$.
2. By `coe_weylNormSq`, the value $\mathrm{gramForm}(\xi,\xi)$ is the cast to $\mathbb C$ of `weylNormSq ξ`, via D8.
3. Unfolding `highestVector`, the vector is `weylEval` at the permutation array of the $p_w$.
4. By `weylNormSq_weylEval_permArray` its `weylNormSq` is $1$, so the value is $1$.
