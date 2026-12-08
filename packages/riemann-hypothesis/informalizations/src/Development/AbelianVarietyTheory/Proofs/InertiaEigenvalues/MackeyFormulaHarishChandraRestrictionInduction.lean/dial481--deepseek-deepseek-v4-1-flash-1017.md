---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/MackeyFormulaHarishChandraRestrictionInduction.lean"
declarations: ["GlobalTheory.GLq.Mackey.mean_prod_right", "GlobalTheory.GLq.Mackey.mean_prod_left", "GlobalTheory.GLq.Mackey.mean_swap", "GlobalTheory.GLq.Mackey.mean_equiv", "GlobalTheory.GLq.Mackey.mean_sum", "GlobalTheory.GLq.Mackey.res_comm", "GlobalTheory.GLq.Mackey.left_side", "GlobalTheory.GLq.Mackey.right_term", "GlobalTheory.GLq.Mackey.mackey_formula"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d977b5019344ae688f3adee45d0846d95fc68e5f115105594e32b2ee3ac7ac23", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 0, "verified": 9, "wrong": 1}
---

# Setting

The module is a noncomputable section in the namespace `GlobalTheory.GLq.Mackey`. It opens `Polynomial`, `Formalism.MainNotions.ArithmeticCylinders`, `GlobalTheory.GLq`, `GlobalTheory.GLm`, and uses scoped `Classical`. There is an ambient variable $g:\mathbb N$ with an implicit instance asserting that $g$ is prime; this ambient $g$ is implicit in D1–D9. D10 rebinds $g$ explicitly inside its statement.

Throughout, for a natural number $n$, $\operatorname{Gn}_g(n)$ denotes the group $\operatorname{GL}(n,\mathbb Z/g\mathbb Z)$, and $\operatorname{Mt}_g(n)$ denotes the matrix type $M_n(\mathbb Z/g\mathbb Z)$. These types lie in `Type`. The notation $\operatorname{mean}$ is the average of a complex-valued function on a finite type. The symbols $\operatorname{res}$, $\operatorname{hcT}$, $\operatorname{tl}$, $\operatorname{br}$, $\operatorname{toG}$, and $\operatorname{InPar}$ are the corresponding declarations from the reference material. A complex-valued function $\chi$ on a group is a class function when $\chi(yxy^{-1})=\chi(x)$ for all $x,y$; this is `GlobalTheory.GLq.IsClass`.

All listed declarations are theorems. No new definitions, structures, classes, or instances occur in this module.

---

### D1. `GlobalTheory.GLq.Mackey.blocks_conj`

Let $g$ be prime. Let $a,b,n\in\mathbb N$ and assume $n=a+b$. Let $P$ be a subgroup of $\operatorname{Gn}_g(n)$ such that for every $x$,

$$
x\in P \iff \operatorname{InPar}_a(x)
$$

where $x$ is regarded as an element of $\operatorname{Mt}_g(n)$. Let

$$
\Lambda:\operatorname{Gn}_g(a)\to \operatorname{Gn}_g(b)\to\mathbb C.
$$

Assume:

1. for every $y:\operatorname{Gn}_g(b)$, the function $x\mapsto \Lambda(x,y)$ is a class function on $\operatorname{Gn}_g(a)$;
2. for every $x:\operatorname{Gn}_g(a)$, the function $y\mapsto \Lambda(x,y)$ is a class function on $\operatorname{Gn}_g(b)$.

Then for all $h\in P$ and $x\in P$,

$$
\Lambda\!\left(\operatorname{toG}\big(\operatorname{tl}_a((h x h^{-1}))\big),\,
\operatorname{toG}\big(\operatorname{br}_{a,b}((h x h^{-1}))\big)\right)
=
\Lambda\!\left(\operatorname{toG}\big(\operatorname{tl}_a(x)\big),\,
\operatorname{toG}\big(\operatorname{br}_{a,b}(x)\big)\right),
$$

where $h x h^{-1}$ is formed in $P\subseteq \operatorname{Gn}_g(n)$ and then viewed as a matrix.

Proof: Use `GlobalTheory.GLm.ParBasic.par_basic` with $a,b,n$. From its conclusion one obtains that $\operatorname{tl}_a$ and $\operatorname{br}_{a,b}$ are units on matrices in $\operatorname{InPar}_a$, and that they are multiplicative on $\operatorname{InPar}_a$. This gives monoid homomorphisms $P\to \operatorname{Gn}_g(a)$ and $P\to \operatorname{Gn}_g(b)$ defined by $p\mapsto \operatorname{toG}(\operatorname{tl}_a(p))$ and $p\mapsto \operatorname{toG}(\operatorname{br}_{a,b}(p))$, using `GlobalTheory.GLm.Recip.coe_toG`. For $h,x\in P$, the top-left and bottom-right blocks of $h x h^{-1}$ are the corresponding conjugates of the top-left and bottom-right blocks of $x$. Then the class-function hypotheses, first in the second variable and then in the first variable, remove the conjugations.

---

### D2. `GlobalTheory.GLq.Mackey.mean_prod_right`

Let $A$ and $B$ be finite types in `Type`. Let

$$
F:A\to B\to\mathbb C.
$$

Then

$$
\operatorname{mean}_{(a,b)\in A\times B} F(a,b)
=
\operatorname{mean}_{b\in B}\left(\operatorname{mean}_{a\in A} F(a,b)\right).
$$

Here the outer mean is over $B$, and for each $b$ the inner mean is over $A$.

Proof: Unfold `GlobalTheory.GLm.mean`. Rewrite the sum over the product type using `Fintype.sum_prod_type_right`, rewrite the cardinality of the product using `Fintype.card_prod`, distribute the scalar multiplication, and normalize using commutativity and ring identities in $\mathbb C$.

---

### D3. `GlobalTheory.GLq.Mackey.mean_prod_left`

Let $A$ and $B$ be finite types in `Type`. Let

$$
F:A\to B\to\mathbb C.
$$

Then

$$
\operatorname{mean}_{(a,b)\in A\times B} F(a,b)
=
\operatorname{mean}_{a\in A}\left(\operatorname{mean}_{b\in B} F(a,b)\right).
$$

Here the outer mean is over $A$, and for each $a$ the inner mean is over $B$.

Proof: Unfold `GlobalTheory.GLm.mean`. Rewrite the sum over the product type using `Fintype.sum_prod_type`, rewrite the cardinality of the product using `Fintype.card_prod`, distribute the scalar multiplication, and normalize in $\mathbb C$.

---

### D4. `GlobalTheory.GLq.Mackey.mean_swap`

Let $A$ and $B$ be finite types in `Type`. Let

$$
F:A\to B\to\mathbb C.
$$

Then

$$
\operatorname{mean}_{b\in B}\left(\operatorname{mean}_{a\in A} F(a,b)\right)
=
\operatorname{mean}_{a\in A}\left(\operatorname{mean}_{b\in B} F(a,b)\right).
$$

Proof: The left-hand side is equal to the mean over the product $A\times B$ by D2, while the right-hand side is equal to the same product mean by D3. Thus both are equal to the product mean.

---

### D5. `GlobalTheory.GLq.Mackey.mean_equiv`

Let $A$ and $B$ be finite types in `Type`. Let $e:A\simeq B$ be an equivalence and let

$$
F:B\to\mathbb C.
$$

Then

$$
\operatorname{mean}_{a\in A} F(e(a))
=
\operatorname{mean}_{b\in B} F(b).
$$

Proof: Unfold `GlobalTheory.GLm.mean`. Use `Fintype.card_congr e` to identify the cardinalities of $A$ and $B$, and use `Equiv.sum_comp e F` to reindex the sum along the equivalence $e$.

---

### D6. `GlobalTheory.GLq.Mackey.mean_sum`

Let $A$ be a finite type in `Type`, let $\iota$ be a type in `Type`, let $R$ be a finite set of indices in $\iota$, let

$$
\Lambda:A\to\mathbb C,
$$

and let

$$
T:\iota\to A\to\mathbb C.
$$

Then

$$
\operatorname{mean}_{p\in A}\left(\Lambda(p)\sum_{i\in R} T(i,p)\right)
=
\sum_{i\in R}\operatorname{mean}_{p\in A}\left(\Lambda(p)T(i,p)\right).
$$

Proof: Unfold `GlobalTheory.GLm.mean`, use distributivity of multiplication over finite sums (`Finset.mul_sum`), and commute the sum over $p\in A$ with the finite sum over $i\in R$ using `Finset.sum_comm`.

---

### D7. `GlobalTheory.GLq.Mackey.res_comm`

Let $g$ be prime. Let $p,q,r,s,m,k\in\mathbb N$ be implicit parameters. Let

$$
\Lambda:\operatorname{Gn}_g(m)\to \operatorname{Gn}_g(k)\to\mathbb C,
$$

and let

$$
y_1:\operatorname{Gn}_g(p),\quad
y_3:\operatorname{Gn}_g(q),\quad
y_2:\operatorname{Gn}_g(r),\quad
y_4:\operatorname{Gn}_g(s).
$$

Then

$$
\operatorname{res}_{r,s}\!\left(h_2\mapsto
\operatorname{res}_{p,q}\!\left(x\mapsto \Lambda(x,h_2)\right)(y_1,y_3)\right)(y_2,y_4)
=
\operatorname{res}_{p,q}\!\left(z\mapsto
\operatorname{res}_{r,s}\!\left(\Lambda(z)\right)(y_2,y_4)\right)(y_1,y_3).
$$

Proof: Unfold `GlobalTheory.GLq.res` on both sides. The equality reduces to swapping a finite double sum over the two group variables and checking the same indicator conditions; the remaining scalar factors multiply commutatively. The proof uses `Finset.sum_comm` and ring normalization in $\mathbb C$.

---

### D8. `GlobalTheory.GLq.Mackey.left_side`

Let $g$ be prime. Let $a,b,c,d,n\in\mathbb N$ and assume

$$
n=a+b,\qquad n=c+d.
$$

Let

$$
\Phi:\operatorname{Gn}_g(a)\to\operatorname{Gn}_g(b)\to\mathbb C.
$$

Assume:

1. for every $y:\operatorname{Gn}_g(b)$, the function $x\mapsto \Phi(x,y)$ is a class function;
2. for every $x:\operatorname{Gn}_g(a)$, the function $y\mapsto \Phi(x,y)$ is a class function.

Let

$$
\Lambda:\operatorname{Gn}_g(c)\to\operatorname{Gn}_g(d)\to\mathbb C.
$$

Assume:

3. for every $y:\operatorname{Gn}_g(d)$, the function $x\mapsto \Lambda(x,y)$ is a class function;
4. for every $x:\operatorname{Gn}_g(c)$, the function $y\mapsto \Lambda(x,y)$ is a class function.

Let

$$
R(a,c,b)=\{i\in\{0,\dots,a\}\mid i\le c\ \text{and}\ c-i\le b\}.
$$

Then

$$
\begin{aligned}
&\operatorname{mean}_{(p_1,p_2)\in \operatorname{Gn}_g(c)\times \operatorname{Gn}_g(d)}
\left[
\Lambda(p_1,p_2)\,
\operatorname{res}_{c,d}\!\left(\operatorname{hcT}_{a,b}(\Phi,n)\right)(p_1,p_2)
\right]\\
&=
\sum_{i\in R(a,c,b)}
\operatorname{mean}_{y\in
(\operatorname{Gn}_g(i)\times \operatorname{Gn}_g(a-i))
\times
(\operatorname{Gn}_g(c-i)\times \operatorname{Gn}_g(b-(c-i)))}
\Big[
E_i(y)
\Big],
\end{aligned}
$$

where, writing

$$
y=((y_{11},y_{12}),(y_{21},y_{22})),
$$

with

$$
y_{11}\in\operatorname{Gn}_g(i),\quad
y_{12}\in\operatorname{Gn}_g(a-i),\quad
y_{21}\in\operatorname{Gn}_g(c-i),\quad
y_{22}\in\operatorname{Gn}_g(b-(c-i)),
$$

the summand is

$$
\begin{aligned}
E_i(y)
&=
\operatorname{res}_{i,c-i}\!\left(
z\mapsto
\operatorname{res}_{a-i,b-(c-i)}\!\left(\Lambda(z)\right)(y_{12},y_{22})
\right)(y_{11},y_{21})\\
&\quad\cdot
\operatorname{res}_{i,a-i}\!\left(
x\mapsto
\operatorname{res}_{c-i,b-(c-i)}\!\left(\Phi(x)\right)(y_{21},y_{22})
\right)(y_{11},y_{12}).
\end{aligned}
$$

Proof: Use the second component of `GlobalTheory.GLm.Recip.reciprocity` for $c,d,n$, namely `GlobalTheory.GLm.Recip.mean_res`, to rewrite the left-hand mean as an inverse-cardinality sum over matrices in $\operatorname{InPar}_c$, with the integrand involving $\Lambda(\operatorname{tl}_c(x),\operatorname{br}_{c,d}(x))$ and $\operatorname{hcT}_{a,b}(\Phi,n)(x)$. Use `GlobalTheory.GLm.ParBasic.par_basic` for the subgroups defined by $\operatorname{InPar}_c$ and $\operatorname{InPar}_a$, obtaining subgroups $P_c$ and $P_a$ and their block properties. Use `GlobalTheory.GLm.ParCoset.doubleCoset` to obtain the unique double-coset decomposition with representatives $\operatorname{wI}_{a,c,i,n}$ for $i\in R(a,c,b)$. Apply `GlobalTheory.GLm.mackey_doubleCoset_pairing` to the two subgroups $P_c,P_a$ and the functions

$$
x\mapsto \Lambda(\operatorname{tl}_c(x),\operatorname{br}_{c,d}(x)),
\qquad
z\mapsto \Phi(\operatorname{tl}_a(z),\operatorname{br}_{a,b}(z)).
$$

The conjugation-invariance hypotheses needed by the pairing theorem are exactly D1 applied to $\Lambda$ and to $\Phi$. After converting cardinalities of the subgroups to filtered finite-set cardinalities and unfolding `GlobalTheory.GLq.hcT`, each $i$-summand is identified with the displayed mean by `GlobalTheory.GLm.mackey_cell_term`, using $n=a+b$, $n=c+d$, $i\le a$, $i\le c$, and $c-i\le b$.

---

### D9. `GlobalTheory.GLq.Mackey.right_term`

Let $g$ be prime. Let $a,b,c,d,n,i\in\mathbb N$ and assume

$$
n=a+b,\qquad n=c+d,\qquad i\le a,\qquad i\le c,\qquad c-i\le b.
$$

Let

$$
\Phi:\operatorname{Gn}_g(a)\to\operatorname{Gn}_g(b)\to\mathbb C,
$$

and

$$
\Lambda:\operatorname{Gn}_g(c)\to\operatorname{Gn}_g(d)\to\mathbb C.
$$

Assume:

1. for every $y:\operatorname{Gn}_g(d)$, the function $x\mapsto \Lambda(x,y)$ is a class function;
2. for every $x:\operatorname{Gn}_g(c)$, the function $y\mapsto \Lambda(x,y)$ is a class function.

Then

$$
\begin{aligned}
&\operatorname{mean}_{(p_1,p_2)\in \operatorname{Gn}_g(c)\times \operatorname{Gn}_g(d)}
\Big[
\Lambda(p_1,p_2)\,
\operatorname{hcT}_{i,c-i}\!\left(
y_1,y_3\mapsto
\operatorname{hcT}_{a-i,b-(c-i)}\!\left(
y_2,y_4\mapsto
\operatorname{res}_{i,a-i}\!\left(
x\mapsto
\operatorname{res}_{c-i,b-(c-i)}\!\left(\Phi(x)\right)(y_3,y_4)
\right)(y_1,y_2)
\right)(d)(p_2)
\right)(c)(p_1)
\Big]\\
&=
\operatorname{mean}_{y\in
(\operatorname{Gn}_g(i)\times \operatorname{Gn}_g(a-i))
\times
(\operatorname{Gn}_g(c-i)\times \operatorname{Gn}_g(b-(c-i)))}
\Big[
E_i(y)
\Big],
\end{aligned}
$$

where $E_i(y)$ is exactly the expression from D8, namely, for

$$
y=((y_{11},y_{12}),(y_{21},y_{22})),
$$

$$
\begin{aligned}
E_i(y)
&=
\operatorname{res}_{i,c-i}\!\left(
z\mapsto
\operatorname{res}_{a-i,b-(c-i)}\!\left(\Lambda(z)\right)(y_{12},y_{22})
\right)(y_{11},y_{21})\\
&\quad\cdot
\operatorname{res}_{i,a-i}\!\left(
x\mapsto
\operatorname{res}_{c-i,b-(c-i)}\!\left(\Phi(x)\right)(y_{21},y_{22})
\right)(y_{11},y_{12}).
\end{aligned}
$$

Proof: First use `GlobalTheory.GLq.Mackey.mean_prod_right` to iterate the mean over $\operatorname{Gn}_g(c)\times \operatorname{Gn}_g(d)$ as a mean over the second variable and then the first. From `GlobalTheory.GLm.Recip.reciprocity`, take its first component, the reciprocity formula for induction paired with $\operatorname{hcT}$. Apply this formula with parameters $i,c-i,c$ and the function $x\mapsto \Lambda(x,p_2)$; the required class-function hypothesis is the first class hypothesis on $\Lambda$. Next use D4 (`mean_swap`) to exchange the outer mean over $p_2$ with the mean over the pair in $\operatorname{Gn}_g(i)\times \operatorname{Gn}_g(c-i)$. Apply the same reciprocity formula again with parameters $a-i,b-(c-i),d$; the required class-function condition follows from the second class hypothesis on $\Lambda$. Then use D3 (`mean_prod_left`) to combine the two iterated means into one mean over the product of the two pairs. Finally reorder the four factors by the product-commutativity equivalence and use D7 (`res_comm`) to commute the two residue operations, obtaining the displayed mean.

---

### D10. `GlobalTheory.GLq.Mackey.mackey_formula`

For every prime $g$, all $a,b,c,d,n\in\mathbb N$, and all assumptions

$$
n=a+b,\qquad n=c+d,
$$

the following holds. For every

$$
\Phi:\operatorname{Gn}_g(a)\to\operatorname{Gn}_g(b)\to\mathbb C
$$

satisfying:

1. for every $y:\operatorname{Gn}_g(b)$, the function $x\mapsto \Phi(x,y)$ is a class function;
2. for every $x:\operatorname{Gn}_g(a)$, the function $y\mapsto \Phi(x,y)$ is a class function;

and for all

$$
h_1\in\operatorname{Gn}_g(c),\qquad h_2\in\operatorname{Gn}_g(d),
$$

one has

$$
\begin{aligned}
&\operatorname{res}_{c,d}\!\left(\operatorname{hcT}_{a,b}(\Phi,n)\right)(h_1,h_2)\\
&=
\sum_{i\in R(a,c,b)}
\operatorname{hcT}_{i,c-i}\!\left(
y_1,y_3\mapsto
\operatorname{hcT}_{a-i,b-(c-i)}\!\left(
y_2,y_4\mapsto
\operatorname{res}_{i,a-i}\!\left(
x\mapsto
\operatorname{res}_{c-i,b-(c-i)}\!\left(\Phi(x)\right)(y_3,y_4)
\right)(y_1,y_2)
\right)(d)(h_2)
\right)(c)(h_1),
\end{aligned}
$$

where again

$$
R(a,c,b)=\{i\in\{0,\dots,a\}\mid i\le c\ \text{and}\ c-i\le b\}.
$$

Proof: Use the third component of `GlobalTheory.GLm.Recip.reciprocity`, namely `GlobalTheory.GLm.Recip.eq_of_mean`. It suffices to prove equality of the two functions

$$
A(h_1,h_2)=\operatorname{res}_{c,d}\!\left(\operatorname{hcT}_{a,b}(\Phi,n)\right)(h_1,h_2)
$$

and

$$
B(h_1,h_2)=
\sum_{i\in R(a,c,b)}
\operatorname{hcT}_{i,c-i}\!\left(
y_1,y_3\mapsto
\operatorname{hcT}_{a-i,b-(c-i)}\!\left(
y_2,y_4\mapsto
\operatorname{res}_{i,a-i}\!\left(
x\mapsto
\operatorname{res}_{c-i,b-(c-i)}\!\left(\Phi(x)\right)(y_3,y_4)
\right)(y_1,y_2)
\right)(d)(h_2)
\right)(c)(h_1)
$$

by testing their mean pairing against every $\Lambda$ that is a class function in each variable.

First, $A$ is a class function in each variable: $\operatorname{hcT}_{a,b}(\Phi,n)$ is a class function by the first part of `GlobalTheory.T.harishChandra_induction_restriction_isClassFunction`, and `res` preserves the class-function property in each variable by the second part of the same theorem.

Second, $B$ is a class function in each variable. For the first variable, each summand is a `hcT` in $h_1$, hence is a class function by the first part of `GlobalTheory.T.harishChandra_induction_restriction_isClassFunction` with parameters $i,c-i,c$. For the second variable, each inner `hcT` in $h_2$ is a class function by the first part of the same theorem with parameters $a-i,b-(c-i),d$, and the finite sum preserves class functions.

Now let $\Lambda$ be a class function in each variable. By D8 (`left_side`), the mean of $\Lambda A$ equals the sum over $i\in R(a,c,b)$ of the means of the $E_i$-type terms. By D6 (`mean_sum`), the mean of $\Lambda B$ also equals the sum over $i\in R(a,c,b)$ of the same means. For each $i$, D9 (`right_term`) identifies the $i$-th summand of the mean of $\Lambda B$ with the $i$-th mean appearing after applying D8. Hence the mean pairings of $A$ and $B$ with every such $\Lambda$ agree. By `GlobalTheory.GLm.Recip.eq_of_mean`, $A=B$, and evaluating at $h_1,h_2$ gives the stated formula.
