---
module: "src/Lib/GLn/SchurModule/Polarisation.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b15b421e6ed40f283127bea5f8bc80b9f6fad1ed9ae08bc719caa05738317dff", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 6, "verified": 2, "wrong": 1}
---

# Setting

The whole module is a noncomputable section. It has two parts, "Polarisation" and "Averaging", and every declaration lies in the namespace `New`. Throughout, `Φ`, `n`, `p`, the types `ι τ` and the rings `S`, `S'` are in `Type` (universe 0).

Write $G=\Phi\to \mathrm{USign}(1)$ for the product, over places $\tau\in\Phi$, of the unitary groups $U(\mathrm{signMatrix}\ 1)$ with $1:n\to\mathbb Z^\times$ the constant sign vector. For $u\in G$, let $u_\tau\in M_n(\mathbb C)$ be the underlying complex matrix of the $\tau$-component. Integrals over $G$ are taken against `volume`, the product of the Haar probability measures on the factors.

**Polarisation part.** Open namespaces: `Matrix`, `MvPolynomial`, `Submodule`, `Fintype`, `ComplexOrder`, `New.GL`.
- Variables: types $\Phi$ and $n$, both finite with decidable equality, and an implicit $\kappa:\Phi\to\mathbb N\to\mathbb N$.
- For D3–D6 there are also an implicit finite type $p$ with decidable equality and an implicit family $\iota:\Phi\to\mathrm{Type}$ with every $\iota\tau$ finite.
- D3, D4 and D5 omit the decidable-equality assumptions on $\Phi$ and $n$. D6 keeps them.

**Averaging part.** Open namespaces: `Matrix`, `MvPolynomial`, `MeasureTheory`, `New.GL`, `New.Rows`.
- Variables: $\Phi$ finite, and $n$ finite with decidable equality. There is no $\kappa$ and no decidable equality on $\Phi$.

---

## D1. `New.span_conjWeylRep_eq_top`

**Statement.** Let $e:\Phi\to\mathbb Z$ be an explicit argument, and let $v:\text{WeylIndex}\ n\ \kappa\to\mathbb C$ be implicit with $v\neq 0$. Then the orbit $\{\text{conjWeylRep}\ \kappa\ e\ x\ (v):x\in G\}$ spans the whole space $\text{WeylIndex}\ n\ \kappa\to\mathbb C$.

**Proof.**
1. Suppose some $w$ is outside the span. Then there is a linear functional $f$ vanishing on the span with $f(w)\ne0$. In particular $f$ kills every vector $\text{conjWeylRep}\ \kappa\ e\ x\ (v)$.
2. By `New.weylGramOver_posDef` and $v\ne0$, the form value $\text{gramForm}\,v\,v$ is nonzero.
3. Apply `New.schur_orthogonality` with the functional $f$ and the vectors $v,w,v$. Its left side is an integral of $f(\text{conjWeylRep}\,x\,v)\cdot(\cdots)$, which is $0$ since $f$ kills the orbit. Its right side is $(\operatorname{card}\text{WeylIndex}\ n\ \kappa)^{-1}\,\text{gramForm}\,v\,v\,f(w)$. So this product is $0$.
4. All three factors are nonzero, a contradiction.

---

## D2. `New.mem_span_rowSubst_unitary`

**Statement.** Let $f,g$ be implicit polynomials in `MatrixPoly` over the row type $\Sigma_{\tau:\Phi}n$ with coefficients in $\mathbb C$. The hypotheses, in order, are:
- $f$ lies in the module `nablaFamily` over $\mathbb C$ for the constant row-type family $n$ and multiplicities $\kappa$;
- $f\ne0$;
- $g$ lies in the same module.

The conclusion is that $g$ lies in the $\mathbb C$-span of the polynomials $\text{rowSubst}\,(\tau\mapsto u_\tau^{T})\,f$ for $u\in G$.

**Proof.**
1. By `New.range_toPoly`, write $f=\text{toPoly}\ v$ and $g=\text{toPoly}\ w$ for coordinate vectors $v,w$.
2. Let $\text{bar}$ be the group homomorphism $\text{USign}(1)\to\text{USign}(1)$ obtained by applying complex conjugation entrywise (`New.U.map`).
3. Claim: for every $x\in G$,
$$\text{toPoly}(\text{conjWeylRep}\ \kappa\ 0\ x\ v)=\text{rowSubst}\,(\tau\mapsto \text{bar}(x_\tau)^T)\ (\text{toPoly}\ v).$$
   - Unfolding `conjWeylRep`, `weylRep`, `bar` and `U.map` shows $\text{conjWeylRep}\,\kappa\,0\,x\,v$ is the Schur matrix at the conjugated matrices applied to $v$. This uses $e=0$, so no determinant power appears.
   - Apply `New.toPoly_schur` with `New.FitsRanks.refl`. The determinant exponent `schurDetExp` is $0$ here and `detPow` at $0$ is $1$, so the factor disappears.
4. Since $f\ne0$ we have $v\ne0$. By D1 with $e=0$, $w$ lies in the span of the vectors $\text{conjWeylRep}\ \kappa\ 0\ x\ v$.
5. The linear map $\text{toPoly}$ carries this span into the span of the image set.
6. By the claim, the image of the vector for $x$ is the generator $\text{rowSubst}(\cdots)f$ for the parameter $\text{bar}\circ x$. Monotonicity of spans (`span_mono`) then gives the result.

---

## D3. `New.map_pairedDetProd`

**Statement.** Let $S,S'$ be commutative $\mathbb C$-algebras. The arguments, in order, are:
- a $\mathbb C$-algebra homomorphism $\varphi:S\to S'$,
- an array $Y:\Phi\to n\to p\to S$,
- complex matrices $\eta_{\tau k}$ of size $p\times n$, for $\tau\in\Phi$ and $k\in\iota\tau$.

Then $\varphi(\text{pairedDetProd}\ Y\ \eta)=\text{pairedDetProd}\ Y'\ \eta$, where $Y'_{\tau}(i,k)=\varphi(Y_\tau(i,k))$.

**Proof.** Unfold `pairedDetProd`, expand the determinants as sums over permutations (`det_apply'`) and the products by `mul_apply`. Then simplification works because $\varphi$ is a $\mathbb C$-algebra homomorphism, so it commutes with sums, products and the structure map from $\mathbb C$.

---

## D4. `New.pairedDetProd_mem_nablaFamily`

**Statement.** Assume $\operatorname{card}p<\operatorname{card}n$ and let $\eta$ be as in D3. Let $Y_\tau(i,k)$ be the variable $X(\langle\tau,i\rangle,\ \text{equivFin}\,p\,(k))$ in `MatrixPoly` over $\Sigma_{\tau}n$ with complex coefficients. Then $\text{pairedDetProd}\ Y\ \eta$ lies in `nablaFamily` over $\mathbb C$ for the constant family $n$ with multiplicity function $\tau\mapsto$ (the function that equals $\operatorname{card}(\iota\tau)$ at the argument $\operatorname{card}p$ and $0$ elsewhere).

**Proof.**
1. **Single factor.** For each $\tau$ and each $c\in M_{p\times n}(\mathbb C)$, $\det(c\cdot Y_\tau)$ lies in `nabla` for the weight $\sum_{i<\operatorname{card}p}\text{single}(\tau,i)$ (value $1$ at each $(\tau,i)$).
   - Reindex rows via `equivFin p` (`det_submatrix_equiv_self`). The matrix becomes $\big(\sum_{i}c_{s,i}\,X(\langle\tau,i\rangle,t)\big)_{s,t<\operatorname{card}p}$.
   - Expand its determinant by `New.det_sum_smul_X`. This is a sum over increasing maps $I$ of scalar multiples of the polynomials `minor` taken on the rows of block $\tau$.
   - Each such minor is in `nabla` for that weight by `New.minor_mem_nabla`, since all its rows have colour $\tau$.
   - The module is closed under sums and scalars.
2. **Weight identity.** Because $\operatorname{card}p<\operatorname{card}n$, `diagramWeight` of the rank function with the given multiplicities equals $\sum_\tau\sum_{k\in\iota\tau}\sum_{i<\operatorname{card}p}\text{single}(\tau,i)$. This is by unfolding `diagramWeight` and evaluating $\text{Pi.single}$.
3. Rewrite the target module via this weight. Since `nabla` is a graded monoid (`New.instGradedMonoidFinsuppProdNatMatrixPolySubmoduleNabla`), apply `SetLike.prod_mem_graded` twice, over $\tau$ and over $k$. Each factor is covered by step 1 with $c=\eta_{\tau k}$.

---

## D5. `New.rowSubst_pairedDetProd_X`

**Statement.** Let $z:\Phi\to M_n(\mathbb C)$ and $\eta$ be as above, and let $Y$ be the variable array of D4. Then
$$\text{rowSubst}\,z\,(\text{pairedDetProd}\ Y\ \eta)=\text{pairedDetProd}\ Y\ \eta',\qquad \eta'_{\tau k}=\eta_{\tau k}\,z_\tau .$$

**Proof.**
1. Move the algebra homomorphism $\text{rowSubst}\,z$ inside the product using D3.
2. Unfold `pairedDetProd` and use `Matrix.map_mul` and associativity of matrix multiplication.
3. Reduce by congruence to an equality of the matrices inside the determinants, and check entry by entry.
4. Entrywise, unfold `rowSubst` and `mul_apply`, and use that scalar multiplication by $c$ is multiplication by the constant polynomial $C(c)$.

---

## D6. `New.exists_pairedDetProd_eq_sum_unitary`

**Statement.** The hypotheses, in order, are:
- $\operatorname{card}p<\operatorname{card}n$;
- an implicit injective map $r:p\to n$;
- complex matrices $\eta_{\tau k}$ of size $p\times n$.

The conclusion: there is a finitely supported function $c:G\to_{0}\mathbb C$ such that for every commutative $\mathbb C$-algebra $S$ (in `Type`) and every array $Y:\Phi\to n\to p\to S$,
$$\text{pairedDetProd}\ Y\ \eta=\sum_{u\in\operatorname{supp}c}c(u)\cdot\text{pairedDetProd}\ Y\ \eta^{(u)},\qquad \eta^{(u)}_{\tau k}=E_r\,u_\tau^{T},$$
where $E_r$ is the $p\times n$ matrix obtained from the identity $1_n$ by selecting the rows $r(a)$, $a\in p$. The matrix $\eta^{(u)}_{\tau k}$ does not depend on $k$, and $c$ does not depend on $S$ or $Y$.

**Proof.**
1. Let $P(\xi)$ be $\text{pairedDetProd}$ at the variable array of D4 and the matrices $\xi$, in `MatrixPoly` over $\Sigma_\tau n$. Let $\eta_0$ be the constant family with every entry equal to $E_r$.
2. **Evaluation.** For any $S,Y$ there is a $\mathbb C$-algebra homomorphism $\phi:\text{MatrixPoly}\to S$ with $\phi(P(\xi))=\text{pairedDetProd}\ Y\ \xi$ for all $\xi$.
   - Take $\phi$ to be `aeval` at the assignment sending the variable $(\langle\tau,i\rangle,t)$ to $Y_\tau(i,\text{equivFin}^{-1}t)$ if $t<\operatorname{card}p$, and to $0$ otherwise.
   - The identity follows from D3.
3. **$P(\eta_0)\neq0$.** Use step 2 with $S=\mathbb C$ and $Y_\tau(i,k)=(1_n)_{i,r(k)}$. Injectivity of $r$ gives $E_r\cdot(1_n)_{\cdot,r(\cdot)}=1$. So $\phi(P(\eta_0))=1$, hence $P(\eta_0)\ne0$.
4. **Substitution.** By D5, $\text{rowSubst}(\tau\mapsto u_\tau^{T})\,P(\eta_0)=P(\eta^{(u)})$ for each $u\in G$.
5. **Span.** By D4, $P(\eta_0)$ and $P(\eta)$ lie in the module `nablaFamily` for the multiplicity function $\tau\mapsto$ ($\operatorname{card}(\iota\tau)$ at $\operatorname{card}p$, zero elsewhere). Apply D2 with $f=P(\eta_0)$ (nonzero by step 3) and $g=P(\eta)$. This puts $P(\eta)$ in the span of the polynomials $\text{rowSubst}(\tau\mapsto u_\tau^T)P(\eta_0)$ for $u\in G$.
6. By `Finsupp.mem_span_range_iff_exists_finsupp`, obtain $c$ with $P(\eta)=\sum_u c(u)\cdot\text{rowSubst}(\cdots)P(\eta_0)$.
7. Given $S,Y$, take $\phi$ from step 2 and apply it to both sides. Use `map_finsuppSum`, `map_smul` and step 4 to turn $P$ into $\text{pairedDetProd}\ Y$.

---

## D7. `New.exists_forall_map_eq_integral_translate`

**Statement.** Let $q\in\mathbb C[X_{\tau,i,j}:(\tau,i,j)\in\Phi\times n\times n]$, and let $w:G\to\mathbb C$ be implicit and continuous. Then there exists a polynomial $\text{mean}$ in the same ring such that for every $\mathbb C$-linear functional $M$ on the polynomial ring,
$$M(\text{mean})=\int_G w(u)\,M\big(q^{u}\big)\,du,$$
where $q^u$ is the image of $q$ under the $\mathbb C$-algebra map sending $X_{\tau,j,k}\mapsto\sum_{i\in n}(u_\tau)_{ij}X_{\tau,i,k}$.

**Proof.**
1. Let $Q$ be the polynomial over the coefficient ring $\mathbb C[X]$ obtained from $q$ by substituting, for each variable $(\tau,j,k)$, the element $\sum_iX_{\tau,i,j}\cdot X_{\tau,i,k}$. Here the first factor is a coefficient and the second an outer variable.
2. For $u\in G$, let $\varphi_u:\mathbb C[X]\to\mathbb C$ be evaluation at $X_{\tau,i,j}=(u_\tau)_{ij}$.
3. Claim: $q^u=\sum_{d\in\operatorname{supp}Q}\varphi_u(Q_d)\,X^d$. Indeed $q^u$ is obtained from $Q$ by applying $\varphi_u$ to its coefficients (`mapAlgHom`). Then expand $Q$ as a sum of monomials.
4. Set $\text{mean}=\sum_{d\in\operatorname{supp}Q}\Big(\int_G w(u)\varphi_u(Q_d)\,du\Big)X^d$.
5. For each $d$, the map $u\mapsto w(u)\varphi_u(Q_d)M(X^d)$ is continuous. It is polynomial in the entries of $u$ times $w$, so this follows by unfolding evaluation and `fun_prop`.
6. Expand the right-hand side using the claim and linearity of $M$, pull constants out of the integral, and interchange the finite sum and the integral (`integral_finsetSum`). Integrability holds because the integrands are continuous on the compact space $G$, so they have compact support. The two sides then agree.

---

## D8. `New.eq_smul_det_pow_of_unitary`

**Statement.** Let $c:\Phi\to\mathbb N$ be explicit, and let $f\in\mathbb C[X_{\tau,i,j}]$ and $a\in\mathbb C$ be implicit. Assume that for every $x\in G$, evaluating $f$ at $X_{\tau,i,j}=(x_\tau)_{ji}$ gives $a\prod_\tau\det(x_\tau)^{c_\tau}$. Then
$$f=a\cdot\prod_{\tau}\Delta_\tau^{\,c_\tau},$$
where $\Delta_\tau=\text{variableMinor}\ \tau\ \mathrm{id}\ \mathrm{id}$ is the determinant of the matrix of variables $(X_{\tau,i,j})_{i,j}$.

**Proof.**
1. Let $P$ be the polynomial in variables $\langle\tau,i,j\rangle$ obtained by renaming $X_{\tau,i,j}\mapsto\langle\tau,j,i\rangle$ in $f-a\prod_\tau\Delta_\tau^{c_\tau}$.
2. Claim: for every family $g$ of complex matrices with $g_\tau^{*}g_\tau=1$ for all $\tau$, $P$ evaluates to $0$ at $g$.
   - Evaluating $\Delta_\tau$ at $X_{\sigma,i,j}=(g_\sigma)_{ji}$ gives $\det g_\tau$. This uses `RingHom.map_det` and `det_transpose`.
   - Evaluating $f$ at the same point gives $a\prod\det(g_\tau)^{c_\tau}$. This is the hypothesis applied to the elements of $\text{USign}(1)$ built by `New.U.of` from $g_\tau$ and the unitarity condition.
   - So the renamed difference evaluates to $0$ (`eval_rename`).
3. For an arbitrary point $z$, apply `New.GL.zariski_dense_unitary` to the matrices $(\tau\mapsto(z_{\tau,j,i})_{i,j})$ and $P$. This gives that $P$ vanishes there. By `eval_rename` this says $f(z)$ equals the value of the right-hand side at $z$.
4. By `MvPolynomial.funext`, $f$ equals the right-hand side.

---

## D9. `New.exists_forall_eq_mul_map_det_pow`

**Statement.** Let $c:\Phi\to\mathbb N$ and $q\in\mathbb C[X_{\tau,i,j}]$. Then there exists $a\in\mathbb C$ such that for every $\mathbb C$-linear functional $M$ on the polynomial ring and every $t\in\mathbb C$ the following holds. If for all $u\in G$
$$M(q^u)=t\prod_\tau\det(u_\tau)^{c_\tau},$$
with $q^u$ as in D7, then
$$t=a\cdot M\Big(\prod_\tau\Delta_\tau^{c_\tau}\Big),$$
with $\Delta_\tau$ as in D8.

**Proof.**
1. Let $\chi(u)=\prod_\tau\det(u_\tau)^{c_\tau}$. It is multiplicative, so $\chi(u^{-1})\chi(u)=1$.
2. Apply D7 to $q$ with the continuous weight $w(u)=\chi(u^{-1})$. This gives a polynomial $\text{mean}$ with its integral identity.
3. For $x\in G$ let $\text{value}_x$ be evaluation at $X_{\tau,i,j}=(x_\tau)_{ji}$. Set $a=\int_G\chi(u^{-1})\,\text{value}_u(q)\,du$.
4. **Translation.** $\text{value}_x(q^u)=\text{value}_{xu}(q)$. This is by `aeval_bind₁`, `mul_apply` and commutativity of multiplication.
5. **Key identity.** $\text{value}_x(\text{mean})=a\,\chi(x)$.
   - Apply the integral identity of D7 to $M=\text{value}_x$. With step 4 this gives $\int\chi(u^{-1})\,\text{value}_{xu}(q)\,du$.
   - Rewrite the integrand as $\chi((xu)^{-1})\,\text{value}_{xu}(q)\,\chi(x)$, using multiplicativity of $\chi$ and $\chi(x^{-1})\chi(x)=1$.
   - Pull out the constant $\chi(x)$ and use left-invariance of the integral (`integral_mul_left_eq_self`) to obtain $a\chi(x)$.
6. Now let $M,t$ satisfy the hypothesis.
   - Since $\chi(u^{-1})\chi(u)=1$ and the measure is a probability measure, $t=\int\chi(u^{-1})\,t\,\chi(u)\,du$.
   - By the hypothesis and the integral identity of D7, this equals $M(\text{mean})$.
   - By D8 applied to $\text{mean}$ with the key identity of step 5, $\text{mean}=a\prod_\tau\Delta_\tau^{c_\tau}$. Hence $M(\text{mean})=a\,M(\prod_\tau\Delta_\tau^{c_\tau})$.
