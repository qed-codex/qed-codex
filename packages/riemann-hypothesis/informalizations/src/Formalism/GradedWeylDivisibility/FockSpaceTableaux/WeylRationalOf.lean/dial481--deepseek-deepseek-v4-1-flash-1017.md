---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/WeylRationalOf.lean"
declarations: ["Formalism.GradedWeylDivisibility.lclosedeq_weyl_denom", "Formalism.GradedWeylDivisibility.weyl_module_rational"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4d2b294a194aca4ec26c61d0c81d81d38bbfa9d8502f9620a863ebd127f5e434", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module lies in the namespace `Formalism.GradedWeylDivisibility`, is inside a `noncomputable section`, and opens `MvPolynomial`. There are no module-level variables or hypotheses. All polynomial rings occurring in the two declarations have variables indexed by $\operatorname{Fin} r \times \operatorname{Fin} n$ and coefficients in either $\mathbb Z$ or $\mathbb Q$. These types are ordinary types, not higher-universe parameters.

Let $\iota$ denote coefficient extension from integer polynomials to rational polynomials along the cast $\mathbb Z\to\mathbb Q$. This map is injective and is used in both theorems. The declarations refer to the previously defined objects `weyl`, `dualWeyl`, `hw`, `applyWord`, `rowDiv`, etc.; their statements are as in the reference material.

---

## D1. `Formalism.GradedWeylDivisibility.lclosedeq_weyl_denom`

### Statement

Let $r,n\in\mathbb N$. The parameters $r$ and $n$ are implicit. The explicit parameters, in order, are:

1. $h_n : n\le r$;
2. $\nu : \operatorname{Fin} n\to\mathbb N$;
3. $F\in \mathbb Q[x_{i,j}: i\in\operatorname{Fin}r,\ j\in\operatorname{Fin}n]$;
4. a hypothesis $h_F$ that $F$ belongs to the rational Weyl module $\operatorname{weyl}_{\mathbb Q}(r,n,h_n,\nu)$.

Then there exist $c\in\mathbb Z$ with $c\ne 0$, and an integer polynomial

$$
u\in \mathbb Z[x_{i,j}: i\in\operatorname{Fin}r,\ j\in\operatorname{Fin}n]
$$

such that

$$
u\in \operatorname{weyl}_{\mathbb Z}(r,n,h_n,\nu)
$$

and

$$
\iota(u)=c_{\mathbb Q}\cdot F,
$$

where $c_{\mathbb Q}$ is the image of $c$ in $\mathbb Q$, and the scalar multiplication on the right is the rational scalar multiplication on rational polynomials.

No antitonicity assumption on $\nu$ is required in this theorem.

### Proof

Before this theorem, the module privately proves compatibility facts saying that coefficient extension $\iota:\mathbb Z[x]\to\mathbb Q[x]$ commutes with the operations used in the definition of the Weyl modules. In particular, for integer polynomials:

- extension after `rowGen` equals `rowGen` after extension, with the coefficient map applied to the resulting polynomial coefficient ring;
- consequently extension after `rowDiv` equals `rowDiv` after extension;
- extension after `applyWord` equals `applyWord` after extension;
- extension of the integer highest-weight polynomial $\operatorname{hw}_{\mathbb Z}(h_n,\nu)$ is the rational highest-weight polynomial $\operatorname{hw}_{\mathbb Q}(h_n,\nu)$. This last fact is proved using multiplicativity of the coefficient map, compatibility with determinants, products, and powers.

The theorem is then proved by unfolding the definition of the rational Weyl module as a submodule span. The element $F$ is an element of the rational span of all elements obtained by applying a list of row-division operations to the rational highest-weight vector. The proof uses submodule span induction, with the following cases.

1. **Generator case.** Suppose the element is
   

$$
x=\operatorname{applyWord}_{\mathbb Q}(w,\operatorname{hw}_{\mathbb Q}(h_n,\nu))
$$

   for some list $w$ of triples of row indices and exponents. Choose $c=1$ and
   

$$
u=\operatorname{applyWord}_{\mathbb Z}(w,\operatorname{hw}_{\mathbb Z}(h_n,\nu)).
$$

   Then $u$ lies in the integral Weyl module because it is one of its spanning generators. The private compatibility lemmas give
   

$$
\iota(u)=x=1\cdot x.
$$

2. **Zero case.** Choose $c=1$ and $u=0$. The zero polynomial lies in the integral Weyl module, and its extension is $0$.

3. **Addition case.** Suppose $x$ has a witness $(c,u)$ and $y$ has a witness $(d,v)$, meaning
   

$$
\iota(u)=c_{\mathbb Q}\cdot x,\qquad \iota(v)=d_{\mathbb Q}\cdot y.
$$

   Choose the nonzero integer $cd$ and the integer polynomial
   

$$
d\cdot u+c\cdot v.
$$

   It lies in the integral Weyl module because submodules are closed under integer scalar multiplication and addition. Its extension is computed using additivity and multiplicativity of $\iota$:
   

$$
\iota(d\cdot u+c\cdot v)
   =d_{\mathbb Q}\iota(u)+c_{\mathbb Q}\iota(v)
   =d_{\mathbb Q}c_{\mathbb Q}x+c_{\mathbb Q}d_{\mathbb Q}y
   =(cd)_{\mathbb Q}(x+y).
$$

4. **Rational scalar case.** Suppose $x$ has a witness $(c,u)$ and one multiplies $x$ by a rational number $q$. Write $q=\operatorname{num}(q)/\operatorname{den}(q)$. Choose
   

$$
c'=\operatorname{den}(q)\cdot c\in\mathbb Z,
$$

   which is nonzero, and choose the integer polynomial
   

$$
u'=\operatorname{num}(q)\cdot u.
$$

   It lies in the integral Weyl module by closure under integer scalar multiplication. Using the identity $q\cdot \operatorname{den}(q)=\operatorname{num}(q)$, one checks
   

$$
\iota(u')=\operatorname{num}(q)_{\mathbb Q}\iota(u)
   =\operatorname{num}(q)_{\mathbb Q}c_{\mathbb Q}x
   =c'_{\mathbb Q}(q x).
$$

   Thus the required witness is obtained.

This completes the span induction and proves the existence of the nonzero integer multiplier and the integral element.

---

## D2. `Formalism.GradedWeylDivisibility.weyl_module_rational`

### Statement

The theorem has no explicit parameters; its declared type is `WeylRationalOf`. Expanding the definitions, it states the following implication.

Assume `WeylEqNablaQ`: for all $r,n\in\mathbb N$, all $h_n:n\le r$, all $\nu:\operatorname{Fin}n\to\mathbb N$, if $\nu$ is antitone, then

$$
\operatorname{weyl}_{\mathbb Q}(r,n,h_n,\nu)
=
\operatorname{dualWeyl}_{\mathbb Q}(r,n,\nu).
$$

Then `WeylRational` holds: for all $r,n\in\mathbb N$, all $h_n:n\le r$, all $\nu:\operatorname{Fin}n\to\mathbb N$, if $\nu$ is antitone, then for every integer polynomial

$$
f\in \mathbb Z[x_{i,j}: i\in\operatorname{Fin}r,\ j\in\operatorname{Fin}n]
$$

with

$$
f\in \operatorname{dualWeyl}_{\mathbb Z}(r,n,\nu),
$$

there exists $c\in\mathbb Z$ with $c\ne0$ such that

$$
c\cdot f\in \operatorname{weyl}_{\mathbb Z}(r,n,h_n,\nu),
$$

where the scalar multiplication is integer scalar multiplication.

### Proof

The module first privately proves that coefficient extension $\iota:\mathbb Z[x]\to\mathbb Q[x]$ sends the integral dual Weyl module into the rational dual Weyl module: if $f$ lies in $\operatorname{dualWeyl}_{\mathbb Z}(r,n,\nu)$, then $\iota(f)$ lies in $\operatorname{dualWeyl}_{\mathbb Q}(r,n,\nu)$. This is proved by unfolding the definition of `dualWeyl`: the weighted-homogeneity condition is transported using the behavior of coefficients under coefficient extension, and the column-vanishing conditions are transported using the private compatibility lemma saying that `colAddGen` commutes with coefficient extension, together with compatibility of `rename` and `map`.

Now assume `WeylEqNablaQ`, and let

$$
r,\ n,\ h_n:n\le r,\ \nu:\operatorname{Fin}n\to\mathbb N
$$

with $\nu$ antitone, and let $f$ be an integer polynomial in $\operatorname{dualWeyl}_{\mathbb Z}(r,n,\nu)$.

1. By the private lemma just described, $\iota(f)\in \operatorname{dualWeyl}_{\mathbb Q}(r,n,\nu)$.
2. Using the assumed `WeylEqNablaQ` at the same $r,n,h_n,\nu$, the rational dual Weyl module equals the rational Weyl module. Hence
   

$$
\iota(f)\in \operatorname{weyl}_{\mathbb Q}(r,n,h_n,\nu).
$$

3. Apply D1, `Formalism.GradedWeylDivisibility.lclosedeq_weyl_denom`, to the rational polynomial $\iota(f)$ and this membership. One obtains $c\in\mathbb Z$, $c\ne0$, and $u\in \operatorname{weyl}_{\mathbb Z}(r,n,h_n,\nu)$ such that
   

$$
\iota(u)=c_{\mathbb Q}\cdot \iota(f).
$$

4. The coefficient extension $\iota$ is injective. Under $\iota$, the integer scalar multiple $c\cdot f$ has extension
   

$$
\iota(c\cdot f)=c_{\mathbb Q}\cdot \iota(f).
$$

   Therefore $\iota(u)=\iota(c\cdot f)$, so $u=c\cdot f$.
5. Since $u\in \operatorname{weyl}_{\mathbb Z}(r,n,h_n,\nu)$, it follows that
   

$$
c\cdot f\in \operatorname{weyl}_{\mathbb Z}(r,n,h_n,\nu).
$$

Thus the required nonzero integer $c$ exists, proving `WeylRational`, and hence proving `WeylRationalOf`.
