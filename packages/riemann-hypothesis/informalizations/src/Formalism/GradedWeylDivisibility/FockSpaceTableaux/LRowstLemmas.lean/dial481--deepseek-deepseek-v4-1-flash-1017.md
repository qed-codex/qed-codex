---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LRowstLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.isWH_algHom_monomial", "Formalism.GradedWeylDivisibility.isWH_algHom", "Formalism.GradedWeylDivisibility.algHom_weightedHomogeneousComponent", "Formalism.GradedWeylDivisibility.rowst_mem_dualWeyl_iff", "Formalism.GradedWeylDivisibility.rowAct_X_isWH", "Formalism.GradedWeylDivisibility.rowWO"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0c4dea3d7efa7d6d1984b1da10bb47f999805c8a06e18c19ae5ad3b9f2cce1d1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 3, "verified": 6, "wrong": 0}
---

# Setting

The module is a `noncomputable section` in the namespace `Formalism.GradedWeylDivisibility`, and it opens the `MvPolynomial` namespace. It introduces no local notation.

In its `General` section the ambient data are:

- a commutative ring $R$;
- types $\sigma,\tau$;
- an additive commutative monoid $M$.

All of these are universe-polymorphic: $R,\sigma,\tau,M$ are `Type*`, not restricted to `Type`. The polynomial variables are written $X_v$, constant polynomials are written $C(r)$, and `monomial m c` denotes the monomial with exponent vector $m$ and coefficient $c$. Weighted homogeneity is the predicate `IsWeightedHomogeneous`.

After the `General` section, the ambient data are a commutative ring $R$ and natural numbers $r,n$. Polynomials have variables indexed by $\operatorname{Fin} r \times \operatorname{Fin} n$, or by $\operatorname{Option}(\operatorname{Fin} r \times \operatorname{Fin} n)$ when one extra variable is adjoined. No type in the module is required to lie in `Type` rather than in an arbitrary universe. All definitions below are in the noncomputable section.

## D1. `Formalism.GradedWeylDivisibility.isWH_algHom_monomial` (theorem)

Let $R$ be a commutative ring, $M$ an additive commutative monoid, and $\sigma,\tau$ types. Let

$$
\varphi : \operatorname{MvPolynomial}\sigma R \to_R \operatorname{MvPolynomial}\tau R
$$

be an $R$-algebra homomorphism. Let $w:\sigma\to M$ and $w':\tau\to M$. Assume

$$
h_\varphi : \forall v:\sigma,\quad \operatorname{IsWeightedHomogeneous}(w',\varphi(X_v),w(v)).
$$

For every finitely supported exponent function $m:\sigma\to_0\mathbb N$ and coefficient $c:R$, the theorem states

$$
\operatorname{IsWeightedHomogeneous}\bigl(w',\varphi(\operatorname{monomial} m c),\operatorname{Finsupp.weight} w m\bigr).
$$

The parameters $\varphi,w,w',h_\varphi,m,c$ are explicit; $R,\sigma,\tau,M$ and the typeclass assumptions are implicit.

Proof: rewrite the monomial as $C(c)\prod_{v\in\operatorname{supp}m}X_v^{m(v)}$. Since $\varphi$ is an algebra homomorphism, it fixes constants and commutes with multiplication, finite products, and powers. For each $v$, the hypothesis $h_\varphi(v)$ gives weighted homogeneity of $\varphi(X_v)$ at weight $w(v)$; its $m(v)$-th power has weight $m(v)\bullet w(v)$. The constant term has weight $0$. Multiplying these homogeneous factors and taking the product gives weighted homogeneity at $\sum_v m(v)\bullet w(v)$, which is rewritten as `Finsupp.weight w m`.

## D2. `Formalism.GradedWeylDivisibility.isWH_algHom` (theorem)

With the same data $R,M,\sigma,\tau$, let

$$
\varphi : \operatorname{MvPolynomial}\sigma R \to_R \operatorname{MvPolynomial}\tau R,
$$

$w:\sigma\to M$, $w':\tau\to M$, and assume

$$
h_\varphi : \forall v:\sigma,\quad \operatorname{IsWeightedHomogeneous}(w',\varphi(X_v),w(v)).
$$

For $f:\operatorname{MvPolynomial}\sigma R$ and $d:M$, assume

$$
h_f : \operatorname{IsWeightedHomogeneous}(w,f,d).
$$

Then

$$
\operatorname{IsWeightedHomogeneous}(w',\varphi(f),d).
$$

Here $\varphi,w,w',h_\varphi,h_f$ are explicit; $f$ and $d$ are implicit; $R,\sigma,\tau,M$ and the typeclass assumptions are implicit.

Proof: write $f$ as the finite sum of its monomial summands. Applying $\varphi$ to this sum gives the sum of the images of those monomials. For each exponent $s$ in the support of $f$, D1 gives weighted homogeneity of $\varphi(\operatorname{monomial} s (\operatorname{coeff} s f))$ at `Finsupp.weight w s`. The hypothesis $h_f$, evaluated at the support point $s$, says that this weight is $d$. Finally, a finite sum of weighted homogeneous polynomials of the same degree $d$ is weighted homogeneous of degree $d$.

## D3. `Formalism.GradedWeylDivisibility.algHom_weightedHomogeneousComponent` (theorem)

With the same $R,M,\sigma,\tau$, let

$$
\varphi : \operatorname{MvPolynomial}\sigma R \to_R \operatorname{MvPolynomial}\tau R,
$$

$w:\sigma\to M$, $w':\tau\to M$, and assume

$$
h_\varphi : \forall v:\sigma,\quad \operatorname{IsWeightedHomogeneous}(w',\varphi(X_v),w(v)).
$$

For every $\mu:M$ and $f:\operatorname{MvPolynomial}\sigma R$,

$$
\varphi\bigl(\operatorname{weightedHomogeneousComponent} w \mu f\bigr)
=
\operatorname{weightedHomogeneousComponent} w' \mu \bigl(\varphi(f)\bigr).
$$

The parameters $\varphi,w,w',h_\varphi,\mu,f$ are explicit; $R,\sigma,\tau,M$ and the typeclass assumptions are implicit.

Proof: write both $f$ and $\varphi(f)$ as sums over the monomials of $f$. For a monomial $s$ with coefficient $c_s$, D1 gives weighted homogeneity of $\varphi(\operatorname{monomial} s c_s)$ at degree `Finsupp.weight w s`. The monomial itself is weighted homogeneous at the same degree. The proof uses two private auxiliary facts:

1. if a polynomial is weighted homogeneous at degree $m$, then its $m$-th weighted homogeneous component is the polynomial itself;
2. if a polynomial is weighted homogeneous at degree $m$ and $m\neq \mu$, then its $\mu$-th weighted homogeneous component is zero.

Both auxiliary facts are proved coefficientwise from the defining formula for `weightedHomogeneousComponent`. Now split according to whether `Finsupp.weight w s` equals $\mu$. In the equal case, both components reduce to the original summands by the first fact. In the unequal case, both components vanish by the second fact. Summing over the support of $f$ gives the stated equality.

## D4. `Formalism.GradedWeylDivisibility.rowst_mem_dualWeyl_iff` (theorem)

Let $R$ be a commutative ring, $r,n:\mathbb N$, $\nu:\operatorname{Fin}n\to\mathbb N$, and

$$
f:\operatorname{MvPolynomial}(\operatorname{Fin}r\times\operatorname{Fin}n)R.
$$

Then

$$
f\in \operatorname{dualWeyl} R r n \nu
\iff
\operatorname{IsWeightedHomogeneous}(\operatorname{colW} r n, f, \nu)
\ \wedge\
\forall l,j:\operatorname{Fin}n,\ l<j \Rightarrow
\operatorname{colAddGen} R l j f = \operatorname{rename}_{\operatorname{some}} f .
$$

Here `some` denotes the inclusion

$$
\operatorname{Fin}r\times\operatorname{Fin}n \to
\operatorname{Option}(\operatorname{Fin}r\times\operatorname{Fin}n),
$$

so both sides of the final equality lie in the polynomial ring with the extra `none` variable. The top-level parameters $R,r,n,\nu,f$ are implicit; there are no explicit top-level arguments.

Proof: unfold the definition of `dualWeyl` as the intersection of the weighted-homogeneous submodule with the kernels of the differences between the maps `colAddGen R l j` and `rename some`, for all $l<j$. Membership in an intersection is the conjunction of memberships. Membership in the kernel of a difference is exactly equality of the two maps. Simplifying these membership conditions gives precisely the displayed conjunction.

## D5. `Formalism.GradedWeylDivisibility.rowActO` (def)

For an explicit commutative ring $R$, implicit natural numbers $r,n$, and an explicit matrix

$$
g:\operatorname{Matrix}(\operatorname{Fin}r)(\operatorname{Fin}r)R,
$$

`rowActO` is an $R$-algebra homomorphism

$$
\operatorname{MvPolynomial}(\operatorname{Option}(\operatorname{Fin}r\times\operatorname{Fin}n))R
\to_R
\operatorname{MvPolynomial}(\operatorname{Option}(\operatorname{Fin}r\times\operatorname{Fin}n))R.
$$

It is the unique $R$-algebra homomorphism determined on variables by

$$
X_{\mathrm{none}}\mapsto X_{\mathrm{none}},
$$

and, for $a:\operatorname{Fin}r$, $t:\operatorname{Fin}n$,

$$
X_{\mathrm{some}(a,t)}
\mapsto
\sum_{b:\operatorname{Fin}r} C(g_{a b})\,X_{\mathrm{some}(b,t)}.
$$

Thus it fixes the extra `none` variable and acts in the row direction on the `some` variables exactly as the row action does on the original variables. The definition is in the noncomputable section.

## D6. `Formalism.GradedWeylDivisibility.colAddGen_rowAct` (theorem)

Let $R$ be a commutative ring, $r,n:\mathbb N$, $g:\operatorname{Matrix}(\operatorname{Fin}r)(\operatorname{Fin}r)R$, $l,j:\operatorname{Fin}n$, and

$$
f:\operatorname{MvPolynomial}(\operatorname{Fin}r\times\operatorname{Fin}n)R.
$$

Then

$$
\operatorname{colAddGen} R l j\bigl(\operatorname{rowAct} R g\, f\bigr)
=
\operatorname{rowActO} R g\bigl(\operatorname{colAddGen} R l j\, f\bigr).
$$

Both sides lie in the polynomial ring with variables indexed by
$\operatorname{Option}(\operatorname{Fin}r\times\operatorname{Fin}n)$.
The parameters $g,l,j,f$ are explicit; $R,r,n$ are implicit.

Proof: first prove equality of the two composite $R$-algebra homomorphisms

$$
\operatorname{colAddGen} R l j \circ \operatorname{rowAct} R g
\quad\text{and}\quad
\operatorname{rowActO} R g \circ \operatorname{colAddGen} R l j
$$

by checking on polynomial variables $X_{(a,t)}$. If $t\neq j$, both sides reduce to

$$
\sum_{b:\operatorname{Fin}r} C(g_{a b})\,X_{\mathrm{some}(b,t)}.
$$

If $t=j$, the left side applies `colAddGen` to
$\sum_b C(g_{a b})X_{(b,j)}$, while the right side applies `rowActO` to
$X_{\mathrm{some}(a,j)}+X_{\mathrm{none}}X_{\mathrm{some}(a,l)}$. In both cases one obtains

$$
\sum_{b:\operatorname{Fin}r} C(g_{a b})\bigl(X_{\mathrm{some}(b,j)}
+X_{\mathrm{none}}X_{\mathrm{some}(b,l)}\bigr),
$$

using distributivity of finite sums and multiplication. The variable check proves the algebra-homomorphism equality, and applying it to $f$ gives the theorem.

## D7. `Formalism.GradedWeylDivisibility.rename_rowAct` (theorem)

Let $R$ be a commutative ring, $r,n:\mathbb N$, $g:\operatorname{Matrix}(\operatorname{Fin}r)(\operatorname{Fin}r)R$, and

$$
f:\operatorname{MvPolynomial}(\operatorname{Fin}r\times\operatorname{Fin}n)R.
$$

Then

$$
\operatorname{rename}_{\operatorname{some}}\bigl(\operatorname{rowAct} R g\, f\bigr)
=
\operatorname{rowActO} R g\bigl(\operatorname{rename}_{\operatorname{some}} f\bigr).
$$

Here $\operatorname{rename}_{\operatorname{some}}$ sends the variable $X_{(a,t)}$ to $X_{\mathrm{some}(a,t)}$. The parameters $g,f$ are explicit; $R,r,n$ are implicit.

Proof: prove equality of the composite $R$-algebra homomorphisms

$$
\operatorname{rename}_{\operatorname{some}}\circ \operatorname{rowAct} R g
\quad\text{and}\quad
\operatorname{rowActO} R g \circ \operatorname{rename}_{\operatorname{some}}
$$

by checking on variables $X_{(a,t)}$. On the left, `rowAct` sends $X_{(a,t)}$ to
$\sum_b C(g_{a b})X_{(b,t)}$, and then `rename` sends this to
$\sum_b C(g_{a b})X_{\mathrm{some}(b,t)}$. On the right, `rename` first sends $X_{(a,t)}$ to $X_{\mathrm{some}(a,t)}$, and `rowActO` sends this to the same sum. The algebra-homomorphism equality then gives the result for $f$.

## D8. `Formalism.GradedWeylDivisibility.rowAct_X_isWH` (theorem)

Let $R$ be a commutative ring, $r,n:\mathbb N$, $g:\operatorname{Matrix}(\operatorname{Fin}r)(\operatorname{Fin}r)R$, and $v:\operatorname{Fin}r\times\operatorname{Fin}n$. Then

$$
\operatorname{IsWeightedHomogeneous}\bigl(
\operatorname{colW} r n,\,
\operatorname{rowAct} R g\,(X_v),\,
\operatorname{colW} r n\,v
\bigr).
$$

The parameters $g,v$ are explicit; $R,r,n$ are implicit. The weight monoid here is $\operatorname{Fin}n\to\mathbb N$.

Proof: by definition,

$$
\operatorname{rowAct} R g\,(X_v)
=
\sum_{b:\operatorname{Fin}r} C(g_{v_1 b})\,X_{(b,v_2)}.
$$

Each summand is the product of a constant polynomial, which is weighted homogeneous of degree $0$, and the variable $X_{(b,v_2)}$, which is weighted homogeneous of degree `colW r n (b,v_2)`. Since `colW r n (b,v_2)` is the function supported at $v_2$ with value $1$, it equals `colW r n v`. Therefore every summand is weighted homogeneous of degree `colW r n v`, and a finite sum of weighted homogeneous polynomials of the same degree is again weighted homogeneous of that degree.

## D9. `Formalism.GradedWeylDivisibility.rowWO` (def)

For explicit natural numbers $r,n$, `rowWO` is the function

$$
\operatorname{rowWO}(r,n):
\operatorname{Option}(\operatorname{Fin}r\times\operatorname{Fin}n)
\to
(\operatorname{Fin}r\to\mathbb N).
$$

It is defined by

$$
\operatorname{rowWO}(r,n)(\mathrm{none})=0,
$$

the zero function $\operatorname{Fin}r\to\mathbb N$, and for $a:\operatorname{Fin}r$, $t:\operatorname{Fin}n$,

$$
\operatorname{rowWO}(r,n)(\mathrm{some}(a,t))
=
\operatorname{single}(a,1),
$$

the function $\operatorname{Fin}r\to\mathbb N$ that is $1$ at $a$ and $0$ elsewhere. The column index $t$ is ignored. Thus `rowWO` is the row-weight function on the option-indexed variables, extending the row weight on $\operatorname{Fin}r\times\operatorname{Fin}n$ by giving the extra `none` variable weight $0$. It is a definition in the noncomputable section.
