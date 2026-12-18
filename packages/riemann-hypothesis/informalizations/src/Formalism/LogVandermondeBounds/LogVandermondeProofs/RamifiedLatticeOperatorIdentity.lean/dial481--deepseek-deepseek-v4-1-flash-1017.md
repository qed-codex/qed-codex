---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/RamifiedLatticeOperatorIdentity.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(k\) be a finite field, let \(X=k^r\), and let \(R\) be a commutative ring. Write \(q=|k|\), and write \(q_R\in R\) for the image of \(q\) under the canonical map \(\mathbb N\to R\). The main result is the ramified lattice operator identity: if a function \(\psi:X\to R\) has zero sum over every nonzero dilation orbit, then the up operator followed by the down operator acts on \(\psi\) by the scalar \(q_R^{r-1}\) away from zero, while its up-dilation sum and nonzero trace vanish; the dual statement holds with the roles of the up and down operators exchanged. The central computation is the pointwise dual composition formula
\[
D(U\psi)(x)=q_R^{\,r-1}\psi(x)-q_R^{\,r-2}N_V\psi(x)+q_R^{\,r-2}T\psi
\]
for \(r\ge 2\) and \(x\ne 0\), obtained by counting solutions \(f\) to the two dot-product equations \(\beta(f,x)=1\) and \(\beta(f,y)=1\), according to whether \(y\) is \(x\), another scalar multiple of \(x\), or not on the line \(kx\).

For \(f,x\in X\), define the dot product
\[
\beta(f,x)=\sum_{i=1}^r f_i x_i.
\]
For functions \(\psi,\phi:X\to R\), define
\[
U(\psi)(f)=\sum_{\substack{x\in X\\ \beta(f,x)=1}}\psi(x),
\qquad
D(\phi)(x)=\sum_{\substack{f\in X\\ \beta(f,x)=1}}\phi(f).
\]
For \(c\in k^\times\), define dilation operators
\[
V_c(\psi)(x)=\psi(c^{-1}x),
\qquad
P_c(\phi)(f)=\phi(cf),
\]
where scalar multiplication is coordinatewise. Define the dilation sums
\[
N_P(\phi)(f)=\sum_{c\in k^\times}\phi(cf),
\qquad
N_V(\psi)(x)=\sum_{c\in k^\times}\psi(c^{-1}x),
\]
and the nonzero trace
\[
T(\psi)=\sum_{\substack{x\in X\\ x\ne 0}}\psi(x).
\]
All sums are finite because \(k\) is finite. The field structure is used for division by nonzero coordinates and determinants and for the action of \(k^\times\); the commutativity of \(R\) is used to reorder finite sums and scalar factors.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.pair_comm -->
**Lemma (Symmetry of the dot product).** For all \(f,x\in X\),
\[
\beta(f,x)=\beta(x,f).
\]

This follows by expanding the finite sum and using commutativity of multiplication in \(k\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.pair_smul_left -->
**Lemma (Scaling in the first variable).** For \(c\in k\) and \(f,x\in X\),
\[
\beta(cf,x)=c\,\beta(f,x).
\]

This is immediate from distributivity and associativity in the definition of \(\beta\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.pair_smul_right -->
**Lemma (Scaling in the second variable).** For \(c\in k\) and \(f,x\in X\),
\[
\beta(f,cx)=c\,\beta(f,x).
\]

This follows from the first-variable scaling and symmetry of \(\beta\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.pair_zero_right -->
**Lemma (The dot product with zero).** For every \(f\in X\),
\[
\beta(f,0)=0.
\]

Every coordinate of \(0\) is zero, so every summand in \(\beta(f,0)\) is zero.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.pair_add_left -->
**Lemma (Additivity in the first variable).** For \(f,g,x\in X\),
\[
\beta(f+g,x)=\beta(f,x)+\beta(g,x).
\]

This is the distributivity of multiplication over addition, summed over the coordinates.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.pair_single_left -->
**Lemma (Standard basis pairing).** Let \(i\) be a coordinate and let \(t\in k\). Let \(e_i(t)\in X\) be the vector whose \(i\)-th coordinate is \(t\) and whose other coordinates are \(0\). Then for every \(x\in X\),
\[
\beta(e_i(t),x)=t\,x_i.
\]

Only the \(i\)-th summand is nonzero.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.ne_zero_of_pair_eq_one -->
**Lemma (A unit pairing forces a nonzero second vector).** If \(f,x\in X\) satisfy \(\beta(f,x)=1\), then \(x\ne 0\).

If \(x=0\), then \(\beta(f,x)=\beta(f,0)=0\) by the zero-pairing lemma, contradicting \(1\ne 0\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.opU_eq_opD -->
**Lemma (The up and down operators coincide).** For every \(\psi:X\to R\),
\[
U(\psi)=D(\psi).
\]

Indeed, for each \(f\in X\),
\[
U(\psi)(f)=\sum_{\beta(f,x)=1}\psi(x)
=\sum_{\beta(x,f)=1}\psi(x)=D(\psi)(f),
\]
using symmetry of \(\beta\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.nmP_eq_nmV -->
**Lemma (The two dilation sums coincide).** For every \(\phi:X\to R\),
\[
N_P(\phi)=N_V(\phi).
\]

For each \(f\in X\),
\[
N_P(\phi)(f)=\sum_{c\in k^\times}\phi(cf).
\]
The substitution \(c\mapsto c^{-1}\) is a permutation of the finite group \(k^\times\), so this equals
\[
\sum_{c\in k^\times}\phi(c^{-1}f)=N_V(\phi)(f).
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.comm_U -->
**Lemma (Commutation with dilations).** For every \(c\in k^\times\) and \(\psi:X\to R\),
\[
U(V_c\psi)=P_c(U\psi).
\]
In words: applying \(V_c\) first and then \(U\) gives the same result as applying \(U\) first and then \(P_c\).

For fixed \(f\in X\), the left-hand side is
\[
\sum_{\beta(f,x)=1}\psi(c^{-1}x).
\]
The map \(x\mapsto c^{-1}x\) is a bijection from the set \(\{\beta(f,x)=1\}\) onto the set \(\{\beta(cf,y)=1\}\), because
\[
\beta(cf,c^{-1}x)=c\,\beta(f,c^{-1}x)=c\,c^{-1}\beta(f,x)=\beta(f,x).
\]
Hence the sum equals
\[
\sum_{\beta(cf,y)=1}\psi(y)=U(\psi)(cf)=P_c(U\psi)(f).
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.comm_U_apply -->
**Lemma (Pointwise commutation with dilations).** For every \(c\in k^\times\), \(\psi:X\to R\), and \(f\in X\),
\[
U(V_c\psi)(f)=P_c(U\psi)(f).
\]

This is the preceding equality evaluated at \(f\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.nmP_opU -->
**Lemma (Dilation sum after applying the up operator).** For every \(\psi:X\to R\) and \(f\in X\),
\[
N_P(U\psi)(f)=\sum_{\substack{x\in X\\ \beta(f,x)=1}}N_V\psi(x).
\]

Using the pointwise commutation with dilations,
\[
N_P(U\psi)(f)
=\sum_{c\in k^\times}P_c(U\psi)(f)
=\sum_{c\in k^\times}U(V_c\psi)(f).
\]
Expanding \(U(V_c\psi)(f)\) and exchanging the two finite sums gives
\[
\sum_{\substack{x\in X\\ \beta(f,x)=1}}\sum_{c\in k^\times}\psi(c^{-1}x)
=\sum_{\substack{x\in X\\ \beta(f,x)=1}}N_V\psi(x).
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.exists_coord_ne_zero -->
**Lemma (A nonzero vector has a nonzero coordinate).** If \(x\in X\) and \(x\ne 0\), then there is a coordinate \(i\) with \(x_i\ne 0\).

If all coordinates of \(x\) were zero, then \(x=0\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.nmV_eq_image -->
**Lemma (The dilation sum is the sum over a dilation orbit).** Let \(\psi:X\to R\) and let \(x\in X\) with \(x\ne 0\). Put
\[
O_x=\{c^{-1}x:c\in k^\times\}.
\]
Then
\[
N_V\psi(x)=\sum_{y\in O_x}\psi(y).
\]

Choose a coordinate \(i\) with \(x_i\ne 0\). If \(c^{-1}x=d^{-1}x\), then comparing \(i\)-th coordinates and cancelling \(x_i\ne 0\) gives \(c^{-1}=d^{-1}\), hence \(c=d\). Thus the map \(c\mapsto c^{-1}x\) is injective on \(k^\times\), so summing over \(c\in k^\times\) is the same as summing over the image \(O_x\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.mem_image_orbit -->
**Lemma (Membership in a dilation orbit).** For \(x,y\in X\),
\[
y\in O_x \quad\Longleftrightarrow\quad \exists u\in k^\times,\; u x=y.
\]

Indeed, \(y=c^{-1}x\) for some \(c\in k^\times\) iff \(y=ux\) for \(u=c^{-1}\in k^\times\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.mem_image_line -->
**Lemma (Orbits are punctured lines).** If \(x\ne 0\), then for every \(y\in X\),
\[
y\in O_x \quad\Longleftrightarrow\quad y\ne 0\ \text{and}\ \exists c\in k,\; y=cx.
\]

If \(y=ux\) with \(u\in k^\times\), then \(y\ne 0\) because \(u\ne 0\) and \(x\ne 0\). Conversely, if \(y=cx\ne 0\), then \(c\ne 0\), so \(c\in k^\times\), and \(y\in O_x\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.trV_eq_zero -->
**Lemma (Zero dilation sums imply zero nonzero trace).** Let \(\psi:X\to R\). If \(N_V\psi(y)=0\) for every \(y\ne 0\), then
\[
T\psi=0.
\]

The nonzero vectors of \(X\) are partitioned into the orbits \(O_x\) under the action of \(k^\times\). For each nonzero representative \(x\), the sum of \(\psi\) over \(O_x\) is \(N_V\psi(x)\) by the orbit-sum lemma, and this is \(0\) by hypothesis. Summing over all orbits gives \(T\psi=0\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.card_fiber_mul -->
**Lemma (Fiber cardinality for a surjective additive map).** Let \(W\) be a finite abelian group and let \(\ell:X\to W\) be a surjective additive map. For every \(w\in W\),
\[
\#\{f\in X:\ell(f)=w\}\cdot |W|=q^r.
\]

Choose \(f_0\) with \(\ell(f_0)=w\), using surjectivity. Translation \(f\mapsto f-f_0\) is a bijection from the fiber over \(w\) to the fiber over \(0\), with inverse \(f\mapsto f+f_0\). Thus all fibers have the same cardinality. Since \(X\) is the disjoint union of the fibers over \(W\), its cardinality \(q^r\) equals \(|W|\) times the common fiber cardinality.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.pairL -->
**Definition (Pairing with a fixed vector as an additive map).** For \(x\in X\), let
\[
L_x:X\to k,\qquad L_x(f)=\beta(f,x).
\]
This is an additive homomorphism, since \(L_x(0)=0\) and \(L_x(f+g)=L_x(f)+L_x(g)\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.pairL_apply -->
**Lemma (Evaluation of the fixed-vector pairing map).** For all \(x,f\in X\),
\[
L_x(f)=\beta(f,x).
\]

This is the defining formula.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.pairTwoLinear -->
**Definition (Pair of pairings as an additive map).** For \(x,y\in X\), let
\[
M_{x,y}:X\to k^2,\qquad M_{x,y}(f)=(\beta(f,x),\beta(f,y)).
\]
This is an additive homomorphism, because both components are additive in \(f\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.pairTwoLinear_apply -->
**Lemma (Evaluation of the paired pairing map).** For all \(x,y,f\in X\),
\[
M_{x,y}(f)=(\beta(f,x),\beta(f,y)).
\]

This is the defining formula.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.count1 -->
**Lemma (One linear equation has \(q^{r-1}\) solutions).** Let \(x\in X\) with \(x\ne 0\). For every \(a\in k\),
\[
\#\{f\in X:\beta(f,x)=a\}=q^{r-1}.
\]

Choose a coordinate \(i\) with \(x_i\ne 0\). The map \(L_x\) is surjective: for any \(a\in k\), the standard basis vector \(e_i(a/x_i)\) satisfies
\[
\beta(e_i(a/x_i),x)=\frac{a}{x_i}\,x_i=a.
\]
Applying the fiber-cardinality lemma with \(W=k\), \(\ell=L_x\), and \(w=a\), we get
\[
\#\{f:\beta(f,x)=a\}\cdot q=q^r.
\]
Since \(q>0\), division gives \(q^{r-1}\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.count2 -->
**Lemma (Two independent linear equations have \(q^{r-2}\) solutions).** Let \(r\ge 2\), let \(x\in X\) with \(x\ne 0\), and suppose \(y\in X\) is not a scalar multiple of \(x\), i.e. \(y\ne cx\) for every \(c\in k\). Then for all \(a,b\in k\),
\[
\#\{f\in X:\beta(f,x)=a,\ \beta(f,y)=b\}=q^{r-2}.
\]

The hypothesis \(x\ne 0\) and the failure of \(y\) to be a scalar multiple of \(x\) imply that \(x\) and \(y\) are linearly independent. Hence some \(2\times 2\) minor is nonzero:
\[
x_i y_j-x_j y_i\ne 0
\]
for suitable coordinates \(i,j\). This nonzero determinant allows one to solve the two equations
\[
\beta(f,x)=a,\qquad \beta(f,y)=b
\]
by choosing only the \(i\)-th and \(j\)-th coordinates of \(f\). Thus \(M_{x,y}:X\to k^2\) is surjective. Applying the fiber-cardinality lemma with \(W=k^2\), \(\ell=M_{x,y}\), and \(w=(a,b)\), we get
\[
\#\{f:M_{x,y}(f)=(a,b)\}\cdot q^2=q^r.
\]
Since \(q>0\), the fiber has cardinality \(q^{r-2}\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.DU_formula -->
**Lemma (Pointwise dual composition formula).** Let \(r\ge 2\), let \(\psi:X\to R\), and let \(x\in X\) with \(x\ne 0\). Then
\[
D(U\psi)(x)=q_R^{\,r-1}\psi(x)-q_R^{\,r-2}N_V\psi(x)+q_R^{\,r-2}T\psi.
\]

Expand
\[
D(U\psi)(x)
=\sum_{\substack{f\in X\\ \beta(f,x)=1}}U\psi(f)
=\sum_{\substack{f\in X\\ \beta(f,x)=1}}\sum_{\substack{y\in X\\ \beta(f,y)=1}}\psi(y).
\]
Exchanging the finite sums, this is
\[
\sum_{y\in X}C_{x,y}\psi(y),
\qquad
C_{x,y}=\#\{f\in X:\beta(f,x)=1,\ \beta(f,y)=1\}.
\]
Classify \(y\) relative to the line \(kx\). If \(y=x\), the two equations are identical, so \(C_{x,x}=q^{r-1}\) by the one-equation count. If \(y=cx\) with \(c\ne 1\), including \(c=0\), then \(\beta(f,y)=c\beta(f,x)=c\), which cannot equal \(1\) when \(\beta(f,x)=1\); hence \(C_{x,y}=0\). If \(y\) is not a scalar multiple of \(x\), then the two-equation count gives \(C_{x,y}=q^{r-2}\). Therefore
\[
D(U\psi)(x)=q_R^{\,r-1}\psi(x)
+q_R^{\,r-2}\sum_{\substack{y\in X\\ y\notin kx}}\psi(y),
\]
where the sum is over vectors not on the line \(kx\). Since the nonzero vectors split into the dilation orbit \(O_x\) and its complement, and since \(N_V\psi(x)=\sum_{y\in O_x}\psi(y)\), we have
\[
T\psi=N_V\psi(x)+\sum_{y\notin kx}\psi(y).
\]
Substitution gives the claimed formula.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.up_down_operators_adjoint -->
**Theorem (Adjointness of the up and down operators).** For every finite field \(k\), every \(r\), every commutative ring \(R\), and all \(\psi,\phi:X\to R\),
\[
\sum_{f\in X}U\psi(f)\,\phi(f)=\sum_{x\in X}\psi(x)\,D\phi(x).
\]

Expanding both sides gives the same double sum over pairs \((f,x)\) with \(\beta(f,x)=1\):
\[
\sum_{\beta(f,x)=1}\psi(x)\phi(f).
\]
The commutativity of \(R\) allows the factors to be reordered.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.down_up_composition_formula -->
**Theorem (Dual composition formula).** For every finite field \(k\), every \(r\ge 2\), every commutative ring \(R\), every \(\psi:X\to R\), and every \(x\in X\) with \(x\ne 0\),
\[
D(U\psi)(x)=q_R^{\,r-1}\psi(x)-q_R^{\,r-2}N_V\psi(x)+q_R^{\,r-2}T\psi.
\]

This is the universal form of the pointwise dual composition formula proved above.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.up_down_composition_formula -->
**Theorem (Composition with the dual).** For every finite field \(k\), every \(r\ge 2\), every commutative ring \(R\), every \(\phi:X\to R\), and every \(f\in X\) with \(f\ne 0\),
\[
U(D\phi)(f)=q_R^{\,r-1}\phi(f)-q_R^{\,r-2}N_P\phi(f)+q_R^{\,r-2}T\phi.
\]

Since \(U=D\) and \(N_P=N_V\), this is the dual composition formula applied to \(\phi\), with the variable \(f\) in place of \(x\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.ram_V -->
**Lemma (Vanishing on nonzero dilation orbits).** Let \(\psi:X\to R\) and suppose
\[
N_V\psi(y)=0\qquad\text{for every }y\ne 0.
\]
Then:
1. \(N_P(U\psi)(f)=0\) for every \(f\in X\);
2. \(T\psi=0\);
3. if \(r\ge 2\), then for every \(x\in X\) with \(x\ne 0\),
\[
D(U\psi)(x)=q_R^{\,r-1}\psi(x).
\]

The second assertion is the lemma that zero dilation sums imply zero nonzero trace. For the first, use the formula for the dilation sum after applying \(U\):
\[
N_P(U\psi)(f)=\sum_{\substack{x\in X\\ \beta(f,x)=1}}N_V\psi(x).
\]
If \(\beta(f,x)=1\), then \(x\ne 0\) by the unit-pairing lemma, so each summand vanishes by hypothesis. For the third, apply the pointwise dual composition formula and substitute \(N_V\psi(x)=0\) and \(T\psi=0\), using \(x\ne 0\) and \(r\ge 2\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.ramified_lattice_operator_identity -->
**Theorem (Ramified lattice operator identity).** Let \(k\) be a finite field, let \(r\ge 0\), and let \(R\) be a commutative ring.

1. If \(\psi:X\to R\) satisfies
\[
N_V\psi(y)=0\qquad\text{for every }y\ne 0,
\]
then
\[
N_P(U\psi)(f)=0\quad\text{for every }f\in X,
\qquad
T\psi=0,
\]
and, when \(r\ge 2\),
\[
D(U\psi)(x)=q_R^{\,r-1}\psi(x)\qquad\text{for every }x\ne 0.
\]

2. If \(\phi:X\to R\) satisfies
\[
N_P\phi(f)=0\qquad\text{for every }f\ne 0,
\]
then
\[
N_V(D\phi)(x)=0\quad\text{for every }x\in X,
\qquad
T\phi=0,
\]
and, when \(r\ge 2\),
\[
U(D\phi)(f)=q_R^{\,r-1}\phi(f)\qquad\text{for every }f\ne 0.
\]

The first part is the preceding vanishing-orbit lemma. For the second part, the equality \(N_P=N_V\) converts the hypothesis \(N_P\phi=0\) off zero into \(N_V\phi=0\) off zero. Applying the vanishing-orbit lemma to \(\phi\) gives \(N_P(U\phi)=0\), \(T\phi=0\), and \(D(U\phi)(f)=q_R^{r-1}\phi(f)\) for \(f\ne 0\) when \(r\ge 2\). Since \(U=D\), we have \(U\phi=D\phi\), so \(N_P(D\phi)=0\), and then \(N_P=N_V\) gives \(N_V(D\phi)=0\). Also \(U(D\phi)=D(U\phi)\) because \(U=D\), so the scalar identity for \(U(D\phi)\) follows from the scalar identity for \(D(U\phi)\).
