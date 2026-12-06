---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/ClosedEqNabla.lean"
declarations: ["Formalism.GradedWeylDivisibility.lclosedeq_fd", "Formalism.GradedWeylDivisibility.lclosedeq_B", "Formalism.GradedWeylDivisibility.closedEqNabla_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a0b47bf506fff875d95187207aaa0388a4d05c440cbb8d7138093ceabbda32da", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 1, "verified": 3, "wrong": 0}
---

# Setting

This module is a noncomputable section. It opens the multivariate polynomial namespace and works inside the namespace `Formalism.GradedWeylDivisibility`. There are no global variables or global hypotheses; each declaration introduces its own parameters. All natural numbers are ordinary natural numbers. For natural numbers $r,n$, variables are indexed by $\operatorname{Fin} r \times \operatorname{Fin} n$. The declaration D3 uses a type $\sigma$ that lies in `Type` (universe $0$), not in an arbitrary universe. All references to `colW`, `dualWeyl`, `fockQ`, `hw`, `RowDivClosed`, `HWInClosed`, `FockQPos`, `FockQBilin`, `FockQRowDivAdj`, `ClosedEqNabla`, `rowDivStable`, and `hwNe` are to the objects and propositions given in the reference material.

For a weight function $w$ and a finitely supported exponent vector $m$, Mathlib’s `Finsupp.weight` is the weighted sum

$$
\operatorname{weight}(w,m)=\sum_v m(v)\cdot w(v).
$$

When $w$ takes values in $\mathbb N^{\operatorname{Fin} n}$, this weighted sum is itself a function on $\operatorname{Fin} n$.

---

## D1. `Formalism.GradedWeylDivisibility.lclosedeq_weight_sum`

Let $r,n\in\mathbb N$, and let

$$
m:\operatorname{Fin} r\times \operatorname{Fin} n \to \mathbb N
$$

be finitely supported. Then

$$
\sum_{s\in \operatorname{Fin} n}
\bigl(\operatorname{weight}(\operatorname{colW} r n,m)\bigr)(s)
=
\operatorname{weight}(\mathbf 1,m),
$$

where $\mathbf 1$ is the constant function $1$ on $\operatorname{Fin} r\times \operatorname{Fin} n$. Equivalently, if one sums the column weights of $m$ over all columns $s$, one obtains the total degree of $m$.

Proof: The proof expands `Finsupp.weight` as a finite sum over the support of $m$, then interchanges the sum over columns with the sum over the support using commutativity of finite sums. For each variable $v=(i,s)$, the function `colW r n` is the basis vector supported at the second coordinate $s$. Thus each exponent $m(v)$ contributes exactly once, in column $v.2$. The right-hand side with constant weight $1$ is the sum of all exponents $m(v)$. The Lean proof uses `Finsupp.weight_apply`, `Finsupp.sum`, `Finset.sum_apply`, `Finset.sum_comm`, and finally `Pi.single_apply`.

---

## D2. `Formalism.GradedWeylDivisibility.lclosedeq_fd`

For every $r,n\in\mathbb N$ and every $\nu:\operatorname{Fin} n\to\mathbb N$, the $\mathbb Q$-vector space

$$
\operatorname{dualWeyl}(\mathbb Q,r,n,\nu)
$$

is finite-dimensional. Here `dualWeyl ℚ r n ν` is the submodule of the polynomial ring in variables $\operatorname{Fin} r\times \operatorname{Fin} n$ over $\mathbb Q$ defined in the reference material.

Proof: The proof first considers the set $S$ of finitely supported exponent vectors $d$ whose column weight with respect to `colW` is exactly $\nu$. It shows that $S$ is finite. For $d\in S$ and a variable $v=(i,s)$, one has

$$
d(v)\le \bigl(\operatorname{weight}(\operatorname{colW} r n,d)\bigr)(s)=\nu(s).
$$

Hence every $d\in S$ is bounded coordinatewise by the function $v\mapsto \nu(v.2)$, so $S$ lies inside a finite product of initial segments and is finite.

The weighted homogeneous submodule of the polynomial ring with column weight $\nu$ is then identified, using `weightedHomogeneousSubmodule_eq_finsupp_supported`, with the vector space of functions supported on the finite set $S$. Therefore that weighted homogeneous submodule is finite-dimensional over $\mathbb Q$. Since `dualWeyl ℚ r n ν` is contained in that weighted homogeneous submodule, namely in the first factor of its defining intersection, it is a submodule of a finite-dimensional space and is finite-dimensional by `Submodule.finiteDimensional_of_le`. This proof does not invoke D1.

---

## D3. `Formalism.GradedWeylDivisibility.lclosedeq_B`

Let $\sigma$ be a type in `Type` (universe $0$). Let `h2` be a proof of `FockQPos`, and let `h3` be a proof of `FockQBilin`. The parameters `h2` and `h3` are explicit; $\sigma$ is implicit. The declaration defines a $\mathbb Q$-bilinear form

$$
B:\operatorname{MvPolynomial}\sigma\,\mathbb Q\times \operatorname{MvPolynomial}\sigma\,\mathbb Q\to \mathbb Q.
$$

Its underlying scalar-valued function is

$$
B(f,g)=\operatorname{fockQ}(f,g).
$$

Thus, for all polynomials $f,f',g$ and all $c\in\mathbb Q$,

$$
B(f+f',g)=B(f,g)+B(f',g),\qquad
B(cf,g)=c\,B(f,g),
$$

and

$$
B(f,g+g')=B(f,g)+B(f,g'),\qquad
B(f,cg)=c\,B(f,g).
$$

The construction uses the additivity and scalar homogeneity of `fockQ` in the first argument supplied by `h3`. For the second argument, it uses the symmetry part of `h2` to swap the two arguments and then applies `h3` to the first slot. The positivity part of `h2` is not used in this definition. The whole module is in a noncomputable section.

---

## D4. `Formalism.GradedWeylDivisibility.closedEqNabla_of`

Assume the four propositions

$$
\text{HWInClosed},\quad
\text{FockQPos},\quad
\text{FockQBilin},\quad
\text{FockQRowDivAdj},
$$

in this order. Then `ClosedEqNabla` holds. Explicitly: for every $r,n\in\mathbb N$, every proof $hn:n\le r$, every $\nu:\operatorname{Fin} n\to\mathbb N$ with `Antitone` $\nu$, and every $\mathbb Q$-submodule $M$ of the polynomial ring in variables $\operatorname{Fin} r\times \operatorname{Fin} n$ over $\mathbb Q$, if

$$
M\le \operatorname{dualWeyl}(\mathbb Q,r,n,\nu),
$$

if $M$ is `RowDivClosed`, and if

$$
\operatorname{hw}(\mathbb Q,hn,\nu)\in M,
$$

then

$$
M=\operatorname{dualWeyl}(\mathbb Q,r,n,\nu).
$$

Proof: Fix $r,n,hn,\nu$, assume $\nu$ is antitone, and let $M$ satisfy the three hypotheses. First, D2 gives that `dualWeyl ℚ r n ν` is finite-dimensional over $\mathbb Q$. Since $M\le \operatorname{dualWeyl}$, $M$ is also finite-dimensional.

Using D3 with $\sigma=\operatorname{Fin} r\times \operatorname{Fin} n$, construct the bilinear form $B$ from `h2` and `h3`. Its values are $B(f,g)=\operatorname{fockQ}(f,g)$.

Next define the subspace $N$ inside `dualWeyl ℚ r n ν` consisting of all $x$ such that

$$
\operatorname{fockQ}(x,g)=0
$$

for every $g\in M$. Thus $N$ is the orthogonal complement of $M$ inside `dualWeyl` with respect to `fockQ`. Clearly $N\le \operatorname{dualWeyl}$. The proof shows that $N$ is `RowDivClosed`. For $x\in N$ and a row-division operator `rowDiv a b k`, first use the earlier result `rowDivStable` to show that `rowDiv a b k x` still lies in `dualWeyl`. For $g\in M$, the adjointness assumption `h4` gives

$$
\operatorname{fockQ}(\operatorname{rowDiv} a b k\,x,g)
=
\operatorname{fockQ}(x,\operatorname{rowDiv} b a k\,g).
$$

Because $M$ is row-division closed, $\operatorname{rowDiv} b a k\,g\in M$, so the right-hand side is zero. Hence $N$ is row-division closed.

The proof then shows $N=\bot$. Suppose $N\ne\bot$. Applying `h1` (`HWInClosed`) to $N$, which is a nonzero row-division closed submodule of `dualWeyl`, gives

$$
\operatorname{hw}(\mathbb Q,hn,\nu)\in N.
$$

But the highest-weight vector is assumed to lie in $M$, so the defining orthogonality of $N$ gives

$$
\operatorname{fockQ}(\operatorname{hw},\operatorname{hw})=0.
$$

On the other hand, the positivity part of `h2` says that a nonzero vector has strictly positive self-pairing, and `hwNe` gives that $\operatorname{hw}\ne 0$. This is a contradiction. Therefore $N=\bot$.

Now restrict $B$ to $M$, obtaining a bilinear form $B_M$ on the finite-dimensional space $M$, still with values $B_M(x,y)=\operatorname{fockQ}(x,y)$. The proof shows that $B_M$ is nondegenerate. For the left kernel, if $x\in M$ satisfies $B_M(x,y)=0$ for all $y\in M$, then in particular $\operatorname{fockQ}(x,x)=0$. If $x\ne 0$, the positivity part of `h2` gives $\operatorname{fockQ}(x,x)>0$, contradiction, so $x=0$. For the right kernel, if $B_M(x,y)=0$ for all $x$, the symmetry part of `h2` gives $B_M(y,x)=0$ for all $x$, and the left-kernel argument gives $y=0$. Hence $B_M$ is nondegenerate.

Since $M$ is finite-dimensional and $B_M$ is nondegenerate, every linear functional on $M$ is represented by an element of $M$. Now take an arbitrary $f\in \operatorname{dualWeyl}(\mathbb Q,r,n,\nu)$. The functional on $M$ sending $g$ to $\operatorname{fockQ}(f,g)$ is represented by some $p\in M$, so that

$$
\operatorname{fockQ}(p,g)=\operatorname{fockQ}(f,g)
$$

for all $g\in M$. Then $f-p\in \operatorname{dualWeyl}$ because $f\in \operatorname{dualWeyl}$ and $p\in M\le \operatorname{dualWeyl}$. For every $g\in M$,

$$
\operatorname{fockQ}(f-p,g)=\operatorname{fockQ}(f,g)-\operatorname{fockQ}(p,g)=0,
$$

so $f-p\in N$. Since $N=\bot$, it follows that $f-p=0$, hence $f=p\in M$. Therefore $\operatorname{dualWeyl}\le M$. Together with the assumed $M\le \operatorname{dualWeyl}$, this gives $M=\operatorname{dualWeyl}$, proving `ClosedEqNabla`.

The proof uses, in order: D2 for finite-dimensionality of `dualWeyl` and hence of $M$; D3 to obtain the bilinear form $B$ from `h2` and `h3`; the earlier result `rowDivStable` together with `h4` to show the orthogonal complement $N$ is row-division closed; `h1` together with positivity from `h2` and `hwNe` to prove $N=\bot$; positivity and symmetry from `h2` to prove nondegeneracy of $B$ on $M$; and finite-dimensional nondegenerate duality to represent the functional $g\mapsto \operatorname{fockQ}(f,g)$ and conclude $f\in M$.
