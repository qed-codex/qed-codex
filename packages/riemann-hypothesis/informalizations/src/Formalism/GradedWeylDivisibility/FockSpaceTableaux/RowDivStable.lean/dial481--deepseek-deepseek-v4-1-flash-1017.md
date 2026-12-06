---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/RowDivStable.lean"
declarations: ["Formalism.GradedWeylDivisibility.rowdiv_mem_dualWeyl_iff", "Formalism.GradedWeylDivisibility.CoeffHom", "Formalism.GradedWeylDivisibility.CoeffHom.mul", "Formalism.GradedWeylDivisibility.CoeffHom.one", "Formalism.GradedWeylDivisibility.CoeffHom.pow", "Formalism.GradedWeylDivisibility.CoeffHom.algebraMap", "Formalism.GradedWeylDivisibility.rowDiv_homog", "Formalism.GradedWeylDivisibility.rowDiv_colAddGen", "Formalism.GradedWeylDivisibility.dualWeylModuleRowDividedPowerStable"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a7d69364d7c0a7512bf30680475d81888236feff8cea5a093641fa8276d79e0f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 15, "undecided": 3, "verified": 9, "wrong": 3}
---

# Setting

The module is contained in the namespace `Formalism.GradedWeylDivisibility`, opens the `MvPolynomial` namespace, and is inside a `noncomputable section`. Thus all data definitions below are understood as noncomputable Lean definitions where relevant.

Throughout, $R$ denotes a universe-polymorphic type with a commutative ring structure whenever a declaration assumes `[CommRing R]`; $r,n$ are natural numbers; polynomials are in variables indexed by $\operatorname{Fin} r \times \operatorname{Fin} n$. Column weights are vectors $\nu : \operatorname{Fin} n \to \mathbb N$, and row weights are vectors $\mu : \operatorname{Fin} r \to \mathbb N$. The embedding

$$
\operatorname{some} : \operatorname{Fin} r \times \operatorname{Fin} n \to \operatorname{Option}(\operatorname{Fin} r \times \operatorname{Fin} n)
$$

is used for variable renaming. The symbols `colW`, `rowW`, `dualWeyl`, `rowGen`, `rowDiv`, `colAddGen`, `rowAct`, and `RowDivStable` are the previously defined reference objects with their stated signatures; they are cited below but not redefined.

In the target declarations D1–D14, the ring type $R$ is universe-polymorphic (`Type*`). In D6 the index type $\iota$ is also universe-polymorphic (`Type*`). No target declaration separately requires a type to lie specifically in `Type`; the proposition `RowDivStable` appearing as the conclusion of D15 is a reference proposition whose quantifier uses $R : \operatorname{Type}$.

---

## D1. `Formalism.GradedWeylDivisibility.rowdiv_mem_dualWeyl_iff`

Let $R$ be an explicit type with an implicit commutative ring structure, let $r,n : \mathbb N$ be explicit, let $\nu : \operatorname{Fin} n \to \mathbb N$ be explicit, and let

$$
f \in \operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n, R)
$$

be explicit. The theorem states

$$
f \in \operatorname{dualWeyl} R\, r\, n\, \nu
\iff
\Bigl(\operatorname{IsWeightedHomogeneous}(\operatorname{colW} r n, f, \nu)
\ \wedge\
\forall l\,j : \operatorname{Fin} n,\ l < j \Rightarrow
\operatorname{colAddGen} R\, l\, j\, f = \operatorname{rename}_{\operatorname{some}} f
\Bigr).
$$

Here $\operatorname{rename}_{\operatorname{some}}$ is variable renaming along the embedding `some`.

The proof unfolds `dualWeyl`, rewrites membership in the intersection of the weighted homogeneous submodule with the infimum of the kernels of the maps

$$
\operatorname{colAddGen} R\, l\, j - \operatorname{rename}_{\operatorname{some}},
$$

uses the characterization of membership in an infimum of submodules, converts kernel membership into vanishing of the linear map, and finally uses $u-v=0 \iff u=v$. This yields exactly the displayed conjunction.

---

## D2. `Formalism.GradedWeylDivisibility.CoeffHom`

This is a definition, not a structure. The parameters $R,r,n$ and the commutative ring instance are implicit; the polynomial

$$
P \in \operatorname{Polynomial}\bigl(\operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n, R)\bigr)
$$

and the weight vector $\mu : \operatorname{Fin} n \to \mathbb N$ are explicit. The definition is the proposition

$$
\operatorname{CoeffHom}(P,\mu)
:=
\forall k : \mathbb N,\ 
\operatorname{IsWeightedHomogeneous}
\bigl(\operatorname{colW} r n,\ P_k,\ \mu\bigr),
$$

where $P_k$ is the $k$-th coefficient of $P$. Thus it says that every coefficient of the univariate polynomial $P$ is weighted homogeneous for the column weight with the same column-weight vector $\mu$.

---

## D3. `Formalism.GradedWeylDivisibility.CoeffHom.mul`

The parameters $R,r,n,P,Q,\mu,\mu'$ are implicit; the hypotheses

$$
h_P : \operatorname{CoeffHom}(P,\mu),
\qquad
h_Q : \operatorname{CoeffHom}(Q,\mu')
$$

are explicit. The theorem states

$$
\operatorname{CoeffHom}(P Q,\ \mu+\mu').
$$

The proof uses the coefficient formula

$$
(PQ)_k = \sum_{i+j=k} P_i Q_j,
$$

applies $h_P$ and $h_Q$ to the two coefficient factors, uses closure of weighted homogeneous polynomials under multiplication to obtain weight $\mu+\mu'$ for each summand, and then uses closure under finite sums. The finite sum is handled by `IsWeightedHomogeneous.sum`.

---

## D4. `Formalism.GradedWeylDivisibility.CoeffHom.one`

All parameters $R,r,n$ are implicit. The theorem states

$$
\operatorname{CoeffHom}(1,\ 0),
$$

where $1$ is the unit of
$\operatorname{Polynomial}(\operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n,R))$
and $0$ is the zero vector $\operatorname{Fin} n \to \mathbb N$.

The proof examines the coefficients of the constant polynomial $1$. The zeroth coefficient is the polynomial $1$, which is weighted homogeneous of weight $0$; every other coefficient is $0$, and the zero polynomial is weighted homogeneous for every weight. This uses `isWeightedHomogeneous_one` and `isWeightedHomogeneous_zero`.

---

## D5. `Formalism.GradedWeylDivisibility.CoeffHom.pow`

The parameters $R,r,n,P,\mu$ are implicit; the hypothesis

$$
h_P : \operatorname{CoeffHom}(P,\mu)
$$

and the exponent $e : \mathbb N$ are explicit. The theorem states

$$
\operatorname{CoeffHom}(P^e,\ e \bullet \mu),
$$

where $e \bullet \mu$ is the pointwise natural scalar multiple of the weight vector $\mu$ by $e$.

The proof is by induction on $e$. For $e=0$, it rewrites $P^0=1$ and $0\bullet\mu=0$, then applies D4. For the successor step, it uses $P^{e+1}=P^e P$, rewrites $(e+1)\bullet\mu=e\bullet\mu+\mu$, applies the induction hypothesis and D3 to multiply the coefficient-weight assertions.

---

## D6. `Formalism.GradedWeylDivisibility.CoeffHom.prod`

The parameters $R,r,n$ and the index type $\iota$ are implicit. The explicit parameters are a finite set $s : \operatorname{Finset}\iota$, a family of polynomials

$$
P : \iota \to \operatorname{Polynomial}(\operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n,R)),
$$

a family of weight vectors

$$
\mu : \iota \to (\operatorname{Fin} n \to \mathbb N),
$$

and a hypothesis

$$
h : \forall i \in s,\ \operatorname{CoeffHom}(P_i,\mu_i).
$$

The theorem states

$$
\operatorname{CoeffHom}\left(\prod_{i\in s} P_i,\ \sum_{i\in s}\mu_i\right).
$$

The proof is by induction on the finite set $s$. The empty product is $1$ with weight $0$, using D4. For an insertion $s\mapsto i\cup s$, it uses the hypothesis at $i$, the induction hypothesis for the remaining product, and D3 to multiply the two coefficient-weight assertions.

---

## D7. `Formalism.GradedWeylDivisibility.CoeffHom.algebraMap`

The parameters $R,r,n$ are implicit; the element $c : R$ is explicit. The theorem states

$$
\operatorname{CoeffHom}
\left(
\operatorname{algebraMap}\left(R,\operatorname{Polynomial}(\operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n,R))\right)(c),
\ 0
\right).
$$

Thus the constant polynomial corresponding to $c$ has all coefficients weighted homogeneous of weight $0$.

The proof inspects the coefficients of this constant polynomial. The zeroth coefficient is the constant multivariate polynomial $C(c)$, which is weighted homogeneous of weight $0$; all other coefficients are zero, which are weighted homogeneous for every weight. This uses `isWeightedHomogeneous_C` and `isWeightedHomogeneous_zero`.

---

## D8. `Formalism.GradedWeylDivisibility.CoeffHom.gen`

The parameters $R,r,n$ are implicit; $a,b : \operatorname{Fin} r$ and $v : \operatorname{Fin} r \times \operatorname{Fin} n$ are explicit. Let $C_{\mathrm{pol}}$ denote the constant-polynomial map into
$\operatorname{Polynomial}(\operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n,R))$, and let $T$ denote the outer univariate polynomial variable. The theorem states that the univariate polynomial

$$
C_{\mathrm{pol}}(X_v)
+
\begin{cases}
T \cdot C_{\mathrm{pol}}(X_{(a,v_2)}), & v_1=b,\\
0, & v_1\ne b,
\end{cases}
$$

satisfies

$$
\operatorname{CoeffHom}\bigl(\,\cdot\,,\ \operatorname{colW} r n(v)\bigr).
$$

Here $X_v$ and $X_{(a,v_2)}$ are multivariate variables.

The proof examines each coefficient $k$. The coefficient of the constant term $C_{\mathrm{pol}}(X_v)$ is either $X_v$ at $k=0$ or zero. If $v_1=b$, the second summand contributes $X_{(a,v_2)}$ at $k=1$ or zero; otherwise it contributes zero. The variables $X_v$ and $X_{(a,v_2)}$ are both weighted homogeneous with weight $\operatorname{colW} r n(v)$, because `colW` depends only on the second coordinate. The zero coefficients are weighted homogeneous for every weight. The proof uses `isWeightedHomogeneous_X`, `IsWeightedHomogeneous.add`, and coefficient lemmas for constant polynomials and multiplication by the polynomial variable.

---

## D9. `Formalism.GradedWeylDivisibility.CoeffHom.rowGen_monomial`

The ring $R$ is explicit, the commutative ring instance is implicit, $r,n$ are implicit, and

$$
a,b : \operatorname{Fin} r,\qquad
d : \operatorname{Fin} r \times \operatorname{Fin} n \to_0 \mathbb N,\qquad
c : R
$$

are explicit. The theorem states

$$
\operatorname{CoeffHom}
\left(
\operatorname{rowGen} R\, a\, b\,(\operatorname{monomial} d\, c),
\ \operatorname{Finsupp.weight}(\operatorname{colW} r n,\ d)
\right).
$$

Thus applying `rowGen` to the monomial with exponent vector $d$ and coefficient $c$ yields a univariate polynomial all of whose coefficients are weighted homogeneous with weight equal to the total column weight of $d$.

The proof unfolds `rowGen`, uses the `aeval` formula for a monomial

$$
\operatorname{monomial} d\, c
\mapsto
C(c)\prod_v (\operatorname{rowGen}(X_v))^{d(v)},
$$

uses D7 for the constant factor $C(c)$ with weight $0$, uses D8 and D5 for each factor $(\operatorname{rowGen}(X_v))^{d(v)}$, and combines them with D6. The resulting weight is $0+\sum_v d(v)\operatorname{colW} r n(v)$, which is identified with `Finsupp.weight` of $d$.

---

## D10. `Formalism.GradedWeylDivisibility.rowDiv_homog`

The ring $R$ is explicit, the commutative ring instance is implicit, $r,n$ are implicit, and

$$
\nu : \operatorname{Fin} n \to \mathbb N,\quad
a,b : \operatorname{Fin} r,\quad
k : \mathbb N,\quad
f : \operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n,R)
$$

are explicit. The hypothesis

$$
h_f : \operatorname{IsWeightedHomogeneous}(\operatorname{colW} r n,\ f,\ \nu)
$$

is explicit. The theorem concludes

$$
\operatorname{IsWeightedHomogeneous}
(\operatorname{colW} r n,\ \operatorname{rowDiv} R\, a\, b\, k\, f,\ \nu).
$$

That is, taking the $k$-th coefficient after applying `rowGen` preserves weighted homogeneity with the same column weight.

The proof expands $f$ as the finite sum of its monomials $\operatorname{monomial} d (f_d)$ over its support. Applying `rowDiv` distributes over this finite sum. For each exponent $d$ in the support, D9 shows that every coefficient of
$\operatorname{rowGen}(\operatorname{monomial} d (f_d))$ is weighted homogeneous with weight $\operatorname{Finsupp.weight}(\operatorname{colW} r n,d)$. Since $f$ is weighted homogeneous of weight $\nu$, each support exponent $d$ satisfies $\operatorname{Finsupp.weight}(\operatorname{colW} r n,d)=\nu$. Hence the $k$-th coefficient for each summand is weighted homogeneous of weight $\nu$, and the sum of such polynomials is again weighted homogeneous of weight $\nu$.

---

## D11. `Formalism.GradedWeylDivisibility.rowGenO`

This is a definition of an $R$-algebra homomorphism. The ring $R$ is explicit with an implicit commutative ring structure, $r,n$ are implicit, and $a,b : \operatorname{Fin} r$ are explicit. The definition is an algebra homomorphism

$$
\operatorname{rowGenO} R\, a\, b :
\operatorname{MvPolynomial}(\operatorname{Option}(\operatorname{Fin} r \times \operatorname{Fin} n),R)
\longrightarrow
\operatorname{Polynomial}\bigl(\operatorname{MvPolynomial}(\operatorname{Option}(\operatorname{Fin} r \times \operatorname{Fin} n),R)\bigr).
$$

It is defined by `aeval` on the variables of the source. Let $C_{\mathrm{pol}}$ be the constant-polynomial map and let $T$ be the outer polynomial variable. The variable indexed by `none` is sent to

$$
C_{\mathrm{pol}}(X_{\mathrm{none}}).
$$

For a variable indexed by `some v`, with $v : \operatorname{Fin} r \times \operatorname{Fin} n$, it is sent to

$$
C_{\mathrm{pol}}(X_{\mathrm{some}(v)})
+
\begin{cases}
T\cdot C_{\mathrm{pol}}(X_{\mathrm{some}(a,v_2)}), & v_1=b,\\
0, & v_1\ne b.
\end{cases}
$$

The map is then extended uniquely as an $R$-algebra homomorphism.

---

## D12. `Formalism.GradedWeylDivisibility.rowGenO_comp_colAddGen`

The ring $R$ is explicit, the commutative ring instance is implicit, $r,n$ are implicit, and

$$
a,b : \operatorname{Fin} r,\qquad l,j : \operatorname{Fin} n
$$

are explicit. The theorem states the equality of $R$-algebra homomorphisms

$$
(\operatorname{rowGenO} R\, a\, b)\circ(\operatorname{colAddGen} R\, l\, j)
=
\bigl(\operatorname{Polynomial.mapAlgHom}(\operatorname{colAddGen} R\, l\, j)\bigr)
\circ(\operatorname{rowGen} R\, a\, b).
$$

Both sides are algebra homomorphisms from
$\operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n,R)$
to
$\operatorname{Polynomial}(\operatorname{MvPolynomial}(\operatorname{Option}(\operatorname{Fin} r \times \operatorname{Fin} n),R))$.
On the right, `Polynomial.mapAlgHom` applies the coefficient map `colAddGen` to each coefficient of the univariate polynomial.

The proof uses `MvPolynomial.algHom_ext`: it suffices to check equality on each polynomial variable $v : \operatorname{Fin} r \times \operatorname{Fin} n$. After unfolding the definitions, it splits into cases according to whether $v_2=j$ and whether $v_1=b$. In each case it simplifies using the fact that `Polynomial.mapAlgHom` respects addition, multiplication, the outer variable, and constant polynomials, then finishes with `ring`.

---

## D13. `Formalism.GradedWeylDivisibility.rowGenO_comp_rename`

The ring $R$ is explicit, the commutative ring instance is implicit, $r,n$ are implicit, and $a,b : \operatorname{Fin} r$ are explicit. The theorem states

$$
(\operatorname{rowGenO} R\, a\, b)\circ
\operatorname{rename}_{\operatorname{some}}
=
\bigl(\operatorname{Polynomial.mapAlgHom}(\operatorname{rename}_{\operatorname{some}})\bigr)
\circ(\operatorname{rowGen} R\, a\, b).
$$

Here $\operatorname{rename}_{\operatorname{some}}$ is variable renaming along
$\operatorname{some} : \operatorname{Fin} r \times \operatorname{Fin} n \to \operatorname{Option}(\operatorname{Fin} r \times \operatorname{Fin} n)$.

The proof again uses `MvPolynomial.algHom_ext`, checking equality on variables $v : \operatorname{Fin} r \times \operatorname{Fin} n$. It splits on whether $v_1=b$, simplifies using the action of `rename` on variables and the compatibility of `Polynomial.mapAlgHom` with addition, multiplication, the outer variable, and constant polynomials.

---

## D14. `Formalism.GradedWeylDivisibility.rowDiv_colAddGen`

The ring $R$ is explicit, the commutative ring instance is implicit, $r,n$ are implicit, and

$$
a,b : \operatorname{Fin} r,\quad
k : \mathbb N,\quad
l,j : \operatorname{Fin} n,\quad
f : \operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n,R)
$$

are explicit. The hypothesis

$$
h_f : \operatorname{colAddGen} R\, l\, j\, f = \operatorname{rename}_{\operatorname{some}} f
$$

is explicit. The theorem concludes

$$
\operatorname{colAddGen} R\, l\, j\,(\operatorname{rowDiv} R\, a\, b\, k\, f)
=
\operatorname{rename}_{\operatorname{some}}(\operatorname{rowDiv} R\, a\, b\, k\, f).
$$

Thus the column-additivity condition is preserved by taking the $k$-th row-divided coefficient.

The proof applies D12 and D13 to the polynomial $f$. D12 gives

$$
\operatorname{rowGenO}(\operatorname{colAddGen} f)
=
\operatorname{Polynomial.mapAlgHom}(\operatorname{colAddGen})(\operatorname{rowGen} f),
$$

and D13 gives

$$
\operatorname{rowGenO}(\operatorname{rename}_{\operatorname{some}} f)
=
\operatorname{Polynomial.mapAlgHom}(\operatorname{rename}_{\operatorname{some}})(\operatorname{rowGen} f).
$$

Using the hypothesis $h_f$ on the left side of D12 and then substituting the D13 identity, one obtains an equality between the two coefficient-mapped polynomials. Taking the $k$-th coefficient and using the coefficient formula for `Polynomial.mapAlgHom` gives

$$
\operatorname{rename}_{\operatorname{some}}\bigl((\operatorname{rowGen} f)_k\bigr)
=
\operatorname{colAddGen}\bigl((\operatorname{rowGen} f)_k\bigr).
$$

Since $\operatorname{rowDiv} R\,a\,b\,k\,f$ is by definition $(\operatorname{rowGen} f)_k$, this is exactly the desired equality after symmetry.

---

## D15. `Formalism.GradedWeylDivisibility.dualWeylModuleRowDividedPowerStable`

The theorem has no parameters. Its conclusion is the reference proposition `RowDivStable`. Concretely, this proposition asserts that for every commutative ring $R$ (as quantified in that reference proposition), every $r,n$, every $\nu : \operatorname{Fin} n \to \mathbb N$, every $a,b : \operatorname{Fin} r$, every $k : \mathbb N$, and every

$$
f \in \operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n,R),
$$

if

$$
f \in \operatorname{dualWeyl} R\, r\, n\, \nu,
$$

then

$$
\operatorname{rowDiv} R\, a\, b\, k\, f \in \operatorname{dualWeyl} R\, r\, n\, \nu.
$$

The proof introduces the quantified data and assumes $f\in\operatorname{dualWeyl} R\,r\,n\,\nu$. It rewrites both the assumption and the goal using D1. The assumption becomes the conjunction of weighted homogeneity of $f$ with weight $\nu$ and the column-additivity conditions

$$
\operatorname{colAddGen} R\,l\,j\,f=\operatorname{rename}_{\operatorname{some}} f
$$

for all $l<j$. The goal is the analogous conjunction for $\operatorname{rowDiv} R\,a\,b\,k\,f$. The homogeneity part of the goal follows from D10 applied to the homogeneity part of the assumption. For each pair $l<j$, the column-additivity part of the goal follows from D14 applied to the corresponding column-additivity equality for $f$. This proves `RowDivStable`.
