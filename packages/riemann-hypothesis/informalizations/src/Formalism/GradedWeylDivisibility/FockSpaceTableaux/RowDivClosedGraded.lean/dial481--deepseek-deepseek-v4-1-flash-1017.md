---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/RowDivClosedGraded.lean"
declarations: ["Formalism.GradedWeylDivisibility.row_divided_closed_graded"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "307cd69c6f27e027e82526b6e9acf6a9f35792a81d023f9f284859c0a0278b65", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is placed in the namespace `Formalism.GradedWeylDivisibility`, with `MvPolynomial` opened, and it lies inside a `noncomputable section`. The only declaration in the module is a theorem; no ambient variables, hypotheses, or notation are introduced once for all. All parameters of the theorem occur inside the proposition it proves.

The fixed coefficient field is $\mathbb Q$. Polynomial rings are of the form

$$
\mathbb Q[\mathrm{Fin}\,r \times \mathrm{Fin}\,n],
$$

with variables indexed by row-column pairs. Submodules are $\mathbb Q$-submodules of these polynomial rings. The theorem itself is a proposition, not data in a universe. The natural numbers $r,n$, the finite types $\mathrm{Fin}\,r$, $\mathrm{Fin}\,n$, the polynomial rings, and the submodules are ordinary concrete types in `Type`; the declaration has no universe-polymorphic parameters of its own.

## D1. `Formalism.GradedWeylDivisibility.row_divided_closed_graded`

This theorem has no explicit arguments. Its type is the proposition

$$
\texttt{Formalism.GradedWeylDivisibility.RowDivClosedGraded}.
$$

Unfolded, it states the following. For every pair of natural numbers $r,n$, for every $\mathbb Q$-submodule

$$
M \subseteq \mathbb Q[\mathrm{Fin}\,r \times \mathrm{Fin}\,n],
$$

if $M$ is row-divided-closed, meaning

$$
\forall a,b:\mathrm{Fin}\,r,\ \forall k:\mathbb N,\ \forall f\in M,\quad
\operatorname{rowDiv}_{\mathbb Q}(a,b,k)(f)\in M,
$$

then for every $f\in M$ and every $\mu:\mathrm{Fin}\,r\to\mathbb N$, the weighted homogeneous component

$$
\operatorname{weightedHomogeneousComponent}(\operatorname{rowW}(r,n),\mu)(f)
$$

belongs to $M$.

Here $\operatorname{rowW}(r,n)$ assigns to each variable $(i,j)\in \mathrm{Fin}\,r\times \mathrm{Fin}\,n$ the function on $\mathrm{Fin}\,r$ that is $1$ at $i$ and $0$ elsewhere. Thus the weight of a monomial $m$ at row $a$ is the total exponent in the variables whose first coordinate is $a$, i.e. the row degree

$$
\sum_{j:\mathrm{Fin}\,n} m(a,j).
$$

So the theorem says: a submodule closed under all row divided-power operations is closed under taking the graded component with respect to the vector of row degrees.

The proof proceeds as follows. Fix $r,n,M,h_M,f,h_f,\mu$, where $h_M$ is the row-divided-closed hypothesis, $f\in M$, and $\mu:\mathrm{Fin}\,r\to\mathbb N$. Apply `lgraded_multi` to $M$, $h_M$, $\mu$, the finite set $A=\mathrm{Finset.univ}$, and $f\in M$. This produces an element $h\in M$ whose coefficients are characterized by

$$
\operatorname{coeff}_m(h)=
\begin{cases}
\operatorname{coeff}_m(f), & \text{if for every }a\in\mathrm{Fin}\,r,\ 
\operatorname{weight}(\mathrm{lgraded\_wa}(a),m)=\mu(a),\\
0, & \text{otherwise.}
\end{cases}
$$

The element `lgraded_wa(a)` assigns weight $1$ to variables whose first coordinate is $a$, so its weight is again the degree in row $a$.

It remains to identify $h$ with the weighted homogeneous component of $f$ for the weight `rowW(r,n)` and degree $\mu$. This is done by coefficient extensionality. The coefficient of the weighted homogeneous component is $\operatorname{coeff}_m(f)$ exactly when the full row-weight vector of $m$ equals $\mu$, and is $0$ otherwise. The theorem `lgraded_weight_rowW` gives, for every row $a$,

$$
\operatorname{weight}(\operatorname{rowW}(r,n),m)(a)
=
\operatorname{weight}(\mathrm{lgraded\_wa}(a),m).
$$

Therefore the condition that the entire row-weight vector equals $\mu$ is equivalent to the condition that every row $a$ has weight $\operatorname{weight}(\mathrm{lgraded\_wa}(a),m)=\mu(a)$. The proof uses `coeff_weightedHomogeneousComponent` for the coefficient formula of the component and this equivalence to show that the weighted homogeneous component has the same coefficients as $h$. Hence the component equals $h$, and since $h\in M$, the weighted homogeneous component of $f$ also lies in $M$.
