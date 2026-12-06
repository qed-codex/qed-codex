---
module: "src/Formalism/GradedWeylDivisibility/StatementE.lean"
declarations: ["Formalism.GradedWeylDivisibility.idFrame", "Formalism.GradedWeylDivisibility.LowerTri", "Formalism.GradedWeylDivisibility.transposeWord", "Formalism.GradedWeylDivisibility.bDual", "Formalism.GradedWeylDivisibility.FockQHW", "Formalism.GradedWeylDivisibility.FockQWordAdj", "Formalism.GradedWeylDivisibility.FockQRowAct"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c9dba8052273043be50478cd11a97fe595b07598880b194bc135600cada5efb4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 17, "undecided": 10, "verified": 7, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.GradedWeylDivisibility`, inside a noncomputable section, and it opens the multivariate-polynomial namespace. All declarations are definitions; several of them define propositions rather than data.

Throughout, $\mathrm{Fin}\,r$ is the finite type $\{0,\dots,r-1\}$, and polynomials have variables indexed by $\mathrm{Fin}\,r \times \mathrm{Fin}\,n$. For $v=(a,s)$ in this product, $a.val$ and $s.val$ denote the underlying natural numbers.

The module refers to several earlier objects by name, including `Formalism.GradedWeylDivisibility.dualWeyl`, `weyl`, `hw`, `applyWord`, `rowAct`, `nablaL`, `fockQ`, `fockQBilin`, `colW`, and `IsWeightedHomogeneous`. They are used as in the reference material and are not redefined here.

Universe note: `idFrame` has its ring parameter in `Type*`, so it is universe-polymorphic. The proposition `CoeffWord` quantifies its ring parameter over `Type`, i.e. the lowest universe, not an arbitrary universe. The other declarations use either fixed rings $\mathbb Z,\mathbb Q$ or no ambient ring parameter.

---

## D1. `Formalism.GradedWeylDivisibility.idFrame`

For a commutative ring $R$, and natural numbers $r,n$, this defines a function

$$
\mathrm{idFrame}_{R,r,n}:\mathrm{Fin}\,r\times \mathrm{Fin}\,n\to R
$$

by

$$
(a,s)\mapsto
\begin{cases}
1,& a.val=s.val,\\
0,& a.val\ne s.val.
\end{cases}
$$

The parameters $R,r,n$ are explicit; the `CommRing R` assumption is a typeclass parameter.

---

## D2. `Formalism.GradedWeylDivisibility.wordOf`

For natural numbers $r,n$ and a finitely supported function

$$
e:\mathrm{Fin}\,r\times\mathrm{Fin}\,n\to \mathbb N,
$$

this defines a list of triples in $\mathrm{Fin}\,r\times\mathrm{Fin}\,r\times\mathbb N$. The parameters $r,n$ are implicit and $e$ is explicit.

The list is constructed as follows. First take the elements $s$ of $\mathrm{Fin}\,n$ in descending order. For each such $s$, take the elements $a$ of $\mathrm{Fin}\,r$ in ascending order. Whenever

$$
s.val<a.val \quad\text{and}\quad s.val<r,
$$

append the triple

$$
(s^\#,a,e(a,s)),
$$

where $s^\#\in\mathrm{Fin}\,r$ is the element whose underlying natural number is $s.val$. Otherwise append nothing. Thus entries are included even when the exponent $e(a,s)$ is zero; the condition $s.val<r$ is exactly what allows $s^\#$ to be viewed as an element of $\mathrm{Fin}\,r$.

---

## D3. `Formalism.GradedWeylDivisibility.LowerTri`

For natural numbers $r,n$, this defines a predicate on finitely supported functions

$$
e:\mathrm{Fin}\,r\times\mathrm{Fin}\,n\to \mathbb N.
$$

The proposition $\mathrm{LowerTri}(e)$ says:

$$
\forall a:\mathrm{Fin}\,r,\ \forall s:\mathrm{Fin}\,n,\quad
a.val<s.val \Longrightarrow e(a,s)=0.
$$

The parameters $r,n$ are implicit and $e$ is explicit.

---

## D4. `Formalism.GradedWeylDivisibility.transposeWord`

For a natural number $r$, this acts on a list of triples in $\mathrm{Fin}\,r\times\mathrm{Fin}\,r\times\mathbb N$. Given a word $w$, it replaces each triple $(a,b,k)$ by $(b,a,k)$, swapping the two row indices, and then reverses the order of the entire resulting list. The parameter $r$ is implicit and the word $w$ is explicit.

---

## D5. `Formalism.GradedWeylDivisibility.bDual`

Let $r,n$ be natural numbers, $hn:n\le r$, $\nu:\mathrm{Fin}\,n\to\mathbb N$, and let

$$
M\le \mathrm{MvPolynomial}(\mathrm{Fin}\,r\times\mathrm{Fin}\,n,\mathbb Q)
$$

be a $\mathbb Z$-submodule of rational polynomials. All parameters $r,n,hn,\nu,M$ are explicit.

Set

$$
D=\mathrm{fockQ}(\mathrm{hw}_{\mathbb Q,hn,\nu},\mathrm{hw}_{\mathbb Q,hn,\nu}).
$$

Then `bDual r n hn ν M` is the $\mathbb Z$-submodule of rational polynomials whose carrier is the set of all rational polynomials $P$ such that

1. $P\in \mathrm{dualWeyl}(\mathbb Q,r,n,\nu)$;
2. for every $Q\in M$, there exists an integer $z$ such that
   

$$
\mathrm{fockQ}(P,Q)=zD.
$$

The three closure fields of the submodule are as follows.

- Addition: if $P,P'$ are in the carrier, then $P+P'$ is in the carrier. The proof uses the additive closure of `dualWeyl` and the bilinearity of `fockQ` to add the two integer multipliers.
- Zero: the zero polynomial is in the carrier, because it lies in `dualWeyl` and its `fockQ`-pairing with every $Q$ is zero, so the integer multiplier may be taken to be $0$.
- Integer scalar multiplication: for $c\in\mathbb Z$, if $P$ is in the carrier then $c\bullet P$ is in the carrier. The proof uses that `dualWeyl` is closed under integer scalar multiplication, converts the integer scalar action to rational scalar multiplication, and uses bilinearity/scaling of `fockQ` to replace the integer multiplier $z$ by $cz$.

---

## D6. `Formalism.GradedWeylDivisibility.intQ`

For natural numbers $r,n$, this defines a $\mathbb Z$-linear map

$$
\mathrm{intQ}_{r,n}:
\mathrm{MvPolynomial}(\mathrm{Fin}\,r\times\mathrm{Fin}\,n,\mathbb Z)
\to
\mathrm{MvPolynomial}(\mathrm{Fin}\,r\times\mathrm{Fin}\,n,\mathbb Q).
$$

It is induced by the coefficient-casting ring homomorphism $\mathbb Z\to\mathbb Q$: every integer coefficient is cast to the corresponding rational coefficient. The parameters $r,n$ are explicit.

---

## D7. `Formalism.GradedWeylDivisibility.CoeffWord`

This declaration defines a proposition. It asserts that for every commutative ring $R$ in the lowest universe `Type`, every $r,n$, every $\nu:\mathrm{Fin}\,n\to\mathbb N$, every polynomial

$$
F\in \mathrm{MvPolynomial}(\mathrm{Fin}\,r\times\mathrm{Fin}\,n,R),
$$

and every finitely supported exponent function

$$
e:\mathrm{Fin}\,r\times\mathrm{Fin}\,n\to\mathbb N,
$$

if

1. $F$ is weighted homogeneous for the column weight `colW r n` with weight $\nu$;
2. $\mathrm{LowerTri}(e)$;
3. for every $s:\mathrm{Fin}\,n$,
   

$$
\sum_{a:\mathrm{Fin}\,r} e(a,s)=\nu(s),
$$

then

$$
\operatorname{coeff}_e(F)
=
\operatorname{eval}_{\mathrm{idFrame}_{R,r,n}}
\bigl(\mathrm{applyWord}_R(\mathrm{wordOf}(e),F)\bigr).
$$

Here the evaluation assigns each variable $(a,s)$ the value $\mathrm{idFrame}_{R,r,n}(a,s)$. The parameters inside the quantified statement are ordered as $R,r,n,\nu,F,e$, with assumptions in the order just listed.

---

## D8. `Formalism.GradedWeylDivisibility.FockQHW`

This declaration defines a proposition. It says that for every $r,n$, every $hn:n\le r$, every $\nu:\mathrm{Fin}\,n\to\mathbb N$, if $\nu$ is antitone, then for every rational polynomial

$$
F\in \mathrm{dualWeyl}(\mathbb Q,r,n,\nu),
$$

one has

$$
\mathrm{fockQ}(\mathrm{hw}_{\mathbb Q,hn,\nu},F)
=
\operatorname{eval}_{\mathrm{idFrame}_{\mathbb Q,r,n}}(F)
\cdot
\mathrm{fockQ}(\mathrm{hw}_{\mathbb Q,hn,\nu},\mathrm{hw}_{\mathbb Q,hn,\nu}).
$$

The equality is in $\mathbb Q$.

---

## D9. `Formalism.GradedWeylDivisibility.FockQWordAdj`

This declaration defines a proposition. It says that for every $r,n$, every word

$$
w:\mathrm{List}(\mathrm{Fin}\,r\times\mathrm{Fin}\,r\times\mathbb N),
$$

and every rational polynomials $F,G$, one has

$$
\mathrm{fockQ}(\mathrm{applyWord}_{\mathbb Q}(w,F),G)
=
\mathrm{fockQ}(F,\mathrm{applyWord}_{\mathbb Q}(\mathrm{transposeWord}(w),G)).
$$

Thus the action by a word and the action by its transposed word are adjoint with respect to `fockQ`.

---

## D10. `Formalism.GradedWeylDivisibility.LowerTriIntegral`

This declaration defines a proposition. It says that for every $r,n,\nu$ and every rational polynomial $Q$, if

1. $Q\in \mathrm{dualWeyl}(\mathbb Q,r,n,\nu)$, and
2. for every finitely supported exponent function $e$ with $\mathrm{LowerTri}(e)$, there exists an integer $z$ such that
   

$$
\operatorname{coeff}_e(Q)=z,
$$

then there exists an integer-coefficient polynomial

$$
Q'\in \mathrm{MvPolynomial}(\mathrm{Fin}\,r\times\mathrm{Fin}\,n,\mathbb Z)
$$

such that

$$
Q=\mathrm{intQ}_{r,n}(Q').
$$

In other words, under the stated lower-triangular integrality of coefficients, $Q$ lies in the image of `intQ`.

---

## D11. `Formalism.GradedWeylDivisibility.NablaEqDualWeyl`

This declaration defines a proposition. It says that for every $r,n$, every $hn:n\le r$, and every $\nu:\mathrm{Fin}\,n\to\mathbb N$, if $\nu$ is antitone, then

$$
\operatorname{map}_{\mathrm{intQ}_{r,n}}
\bigl(\mathrm{dualWeyl}(\mathbb Z,r,n,\nu)\bigr)
=
\mathrm{bDual}\!\left(
r,n,hn,\nu,
\operatorname{map}_{\mathrm{intQ}_{r,n}}
\bigl(\mathrm{weyl}(\mathbb Z,r,n,hn,\nu)\bigr)
\right).
$$

Both sides are $\mathbb Z$-submodules of rational polynomials. The left side is the image under `intQ` of the integer dual Weyl module. The right side is `bDual` applied to the image under `intQ` of the integer Weyl module.

---

## D12. `Formalism.GradedWeylDivisibility.WeylEqDualNabla`

This declaration defines a proposition. It says that for every $r,n$, every $hn:n\le r$, and every $\nu:\mathrm{Fin}\,n\to\mathbb N$, if $\nu$ is antitone, then

$$
\operatorname{map}_{\mathrm{intQ}_{r,n}}
\bigl(\mathrm{weyl}(\mathbb Z,r,n,hn,\nu)\bigr)
=
\mathrm{bDual}\!\left(
r,n,hn,\nu,
\operatorname{map}_{\mathrm{intQ}_{r,n}}
\bigl(\mathrm{dualWeyl}(\mathbb Z,r,n,\nu)\bigr)
\right).
$$

Thus it is the analogue of `NablaEqDualWeyl` with the roles of the integer Weyl module and the integer dual Weyl module interchanged.

---

## D13. `Formalism.GradedWeylDivisibility.FockQRowAct`

This declaration defines a proposition. It says that for every $r,n$, every rational $r\times r$ matrix $g$, and every rational polynomials $P,Q$,

$$
\mathrm{fockQ}(\mathrm{rowAct}_{\mathbb Q}(g,P),Q)
=
\mathrm{fockQ}(P,\mathrm{rowAct}_{\mathbb Q}(g^{T},Q)),
$$

where $g^{T}$ is the transpose matrix. Thus row action is adjoint to row action by the transpose with respect to `fockQ`.

---

## D14. `Formalism.GradedWeylDivisibility.NablaLDualWeylL`

This declaration defines a proposition. It says that for every $r,n$, every $hn:n\le r$, and every $\nu:\mathrm{Fin}\,n\to\mathbb N$, if $\nu$ is antitone, then for every rational $r\times r$ matrix $g$ whose determinant is a unit in $\mathbb Q$ (equivalently, is nonzero), and for every rational polynomial $Q$,

$$
Q\in
\mathrm{nablaL}\!\left(
\mathbb Z,\mathbb Q,r,n,\nu,(g^{-1})^{T}
\right)
$$

if and only if

1. $Q\in \mathrm{dualWeyl}(\mathbb Q,r,n,\nu)$, and
2. for every integer polynomial $P\in \mathrm{weyl}(\mathbb Z,r,n,hn,\nu)$, there exists an integer $z$ such that
   

$$
\mathrm{fockQ}\!\left(
   \mathrm{rowAct}_{\mathbb Q}\bigl(g^{-1},\mathrm{intQ}_{r,n}(P)\bigr),
   Q
   \right)
   =
   z\cdot
   \mathrm{fockQ}\!\left(
   \mathrm{hw}_{\mathbb Q,hn,\nu},
   \mathrm{hw}_{\mathbb Q,hn,\nu}
   \right).
$$

Here $g^{-1}$ is the matrix inverse, and the `nablaL` parameter is the inverse transpose $(g^{-1})^{T}$, while the right-hand side uses row action by $g^{-1}$.

---

## D15. `Formalism.GradedWeylDivisibility.NablaEqDualWeylOf`

This declaration defines the proposition

$$
\mathrm{CoeffWord}\to
\mathrm{FockQHW}\to
\mathrm{FockQWordAdj}\to
\mathrm{LowerTriIntegral}\to
\mathrm{NablaEqDualWeyl}.
$$

In words: if `CoeffWord`, `FockQHW`, `FockQWordAdj`, and `LowerTriIntegral` all hold, then `NablaEqDualWeyl` holds. The declaration itself is the implication statement, not a proof of it.

---

## D16. `Formalism.GradedWeylDivisibility.WeylEqDualNablaOf`

This declaration defines the proposition

$$
\mathrm{NablaEqDualWeyl}\to
\mathrm{WeylEqDualNabla}.
$$

Thus it asserts that `WeylEqDualNabla` follows from `NablaEqDualWeyl`.

---

## D17. `Formalism.GradedWeylDivisibility.NablaLDualWeylLOf`

This declaration defines the proposition

$$
\mathrm{NablaEqDualWeyl}\to
\mathrm{FockQRowAct}\to
\mathrm{NablaLDualWeylL}.
$$

Thus it asserts that if `NablaEqDualWeyl` and `FockQRowAct` hold, then `NablaLDualWeylL` holds.
