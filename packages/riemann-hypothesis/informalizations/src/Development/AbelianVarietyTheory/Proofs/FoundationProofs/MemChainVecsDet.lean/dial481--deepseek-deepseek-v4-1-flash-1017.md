---
module: "src/Development/AbelianVarietyTheory/Proofs/FoundationProofs/MemChainVecsDet.lean"
declarations: ["GlobalTheory.GLp.Supp.GLRep", "GlobalTheory.GLp.Supp.tameRep"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c1d723b589d572f933cd4b64a65b0dcc70d16c995494f7952ccf432decbbdc3b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 6, "verified": 2, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `GlobalTheory.GLp.Supp`. It uses classical logic and opens the namespaces `Polynomial`, `GlobalTheory.GLq`, `GlobalTheory.GLp`, and `TensorProduct`.

Throughout, $g$ is a natural number with an implicit prime assumption. We write $\mathbb Q_g$ for `ℚ_[g]`, $\mathbb Z_g$ for `ℤ_[g]`, and $\mathbb Z/g$ for `ZMod g`. For a ring $R$, $GL_n(R)$ denotes the unit group of $n\times n$ matrices over $R$. The abbreviations `Gn g n` and `Mt g n` denote $GL_n(\mathbb Z/g)$ and the ring of $n\times n$ matrices over $\mathbb Z/g$, respectively.

The vector spaces $V,W,W'$ occurring below are in `Type` (universe $0$), equipped with additive commutative group and complex module structures. The type `GLRep g` lies in `Type 1`. All declarations are noncomputable.

## D1. `GlobalTheory.GLp.Supp.IsUnram`

For a prime $g$ and a multiplicative character

$$
\nu : (\mathbb Q_g)^\times \to \mathbb C^\times,
$$

the predicate `IsUnram ν` says that $\nu$ is trivial on the units coming from $\mathbb Z_g$. More precisely, if

$$
\iota : (\mathbb Z_g)^\times \to (\mathbb Q_g)^\times
$$

is the unit map induced by the inclusion $\mathbb Z_g \to \mathbb Q_g$, then

$$
\operatorname{IsUnram}(\nu)
$$

means

$$
\forall u\in (\mathbb Z_g)^\times,\qquad \nu(\iota(u))=1.
$$

The prime $g$ is implicit, and the character $\nu$ is explicit.

## D2. `GlobalTheory.GLp.Supp.MapsToProd`

Let $g$ be prime, let $n,a,b$ be natural numbers, and let

$$
\pi : GL_n(\mathbb Q_g) \to \operatorname{End}_{\mathbb C}(V),\quad
\sigma : GL_a(\mathbb Q_g) \to \operatorname{End}_{\mathbb C}(W),\quad
\rho : GL_b(\mathbb Q_g) \to \operatorname{End}_{\mathbb C}(W')
$$

be complex representations, where $V,W,W'$ are in `Type` with additive commutative group and complex module structures. The parameters $n,a,b,V,W,W'$ are implicit; the representations $\pi,\sigma,\rho$ are explicit.

The proposition `MapsToProd π σ ρ` states the following two things.

First,

$$
n=a+b.
$$

Second, there exist multiplicative characters

$$
\nu_1,\nu_2 : (\mathbb Q_g)^\times \to \mathbb C^\times
$$

and a nonzero $\mathbb C$-linear map

$$
\Lambda : V \to W\otimes_{\mathbb C} W'
$$

such that both $\nu_1$ and $\nu_2$ are unramified, and such that for every

$$
p\in GL_n(\mathbb Q_g),\qquad x\in GL_a(\mathbb Q_g),\qquad y\in GL_b(\mathbb Q_g),
$$

if the matrix $p$ has zeros in the lower-left block,

$$
p_{ij}=0 \quad\text{whenever } j<a\le i,
$$

if the top-left $a\times a$ block of $p$ is $x$,

$$
x_{ij}=p_{ij}\qquad (i,j\in \operatorname{Fin} a),
$$

and if the bottom-right $b\times b$ block of $p$ is $y$,

$$
y_{ij}=p_{a+i,a+j}\qquad (i,j\in \operatorname{Fin} b),
$$

then for every $v\in V$,

$$
\Lambda(\pi(p)v)
=
\bigl(\nu_1(\det x)\,\nu_2(\det y)\bigr)
\cdot
\bigl(\sigma(x)\otimes \rho(y)\bigr)(\Lambda v).
$$

Here the product $\nu_1(\det x)\nu_2(\det y)$ is taken in $\mathbb C^\times$ and then regarded as a complex scalar.

## D3. `GlobalTheory.GLp.Supp.GLRep`

For a prime $g$, `GLRep g` is an abbreviation for the dependent pair type whose elements are pairs

$$
(n,R),
$$

where $n:\mathbb N$ and $R$ is a bundled complex representation of $GL_n(\mathbb Q_g)$ whose underlying vector space lies in universe $0$. There is no irreducibility condition and no further restriction in the abbreviation itself. The type `GLRep g` lies in `Type 1`. The prime $g$ is an explicit parameter, with an implicit proof that $g$ is prime.

For an element $\pi:\operatorname{GLRep}_g$, we write $n_\pi$ for its first component and $R_\pi$ for the underlying representation of its second component.

## D4. `GlobalTheory.GLp.Supp.InInd`

For a prime $g$, `InInd` is an inductive proposition relating an element $\pi:\operatorname{GLRep}_g$ and a list $S$ of elements of $\operatorname{GLRep}_g$. It has exactly two constructors.

The first constructor, `nil`, takes $\pi:\operatorname{GLRep}_g$, together with the hypotheses

$$
n_\pi=0
$$

and

$$
\operatorname{IsIrrRep}(R_\pi),
$$

and concludes

$$
\operatorname{InInd}(\pi,[]).
$$

The second constructor, `cons`, takes $\pi,\sigma,\rho:\operatorname{GLRep}_g$ and a list $S$ of elements of $\operatorname{GLRep}_g$, together with the hypotheses

$$
\operatorname{IsIrrRep}(R_\pi),\qquad
\operatorname{IsIrrRep}(R_\rho),\qquad
\operatorname{InInd}(\sigma,S),
$$

and

$$
\operatorname{MapsToProd}(R_\pi,R_\sigma,R_\rho).
$$

It concludes

$$
\operatorname{InInd}(\pi,\rho::S).
$$

These are the only constructors. The prime $g$ is implicit.

## D5. `GlobalTheory.GLp.Supp.tameRep`

For a prime $g$ and a multiplicative character

$$
\chi : (\mathbb Z/g)^\times \to \mathbb C^\times,
$$

`tameRep χ` is the element of `GLRep g` whose first component is $1$ and whose second component is the bundled representation obtained by applying `Rep.of` to

$$
\operatorname{Model.detRep}\bigl(1,\operatorname{Model.tame}\chi\bigr).
$$

Thus it is the one-dimensional representation of $GL_1(\mathbb Q_g)$ attached to the tame character `Model.tame χ`, bundled as an element of `GLRep g`. The prime $g$ is implicit, and $\chi$ is explicit.

## D6. `GlobalTheory.GLp.Supp.SuppAdds`

Let $g$ be prime, let $\sigma,\pi:\operatorname{GLRep}_g$, let $t$ be a natural number, let $s$ be an implicit natural number, and let

$$
\chi : \operatorname{Fin} s \to \bigl((\mathbb Z/g)^\times \to \mathbb C^\times\bigr)
$$

be a family of multiplicative characters. The proposition `SuppAdds σ π t χ` states that there exist lists $S,S'$ of elements of $\operatorname{GLRep}_g$ such that

$$
\operatorname{InInd}(\pi,S),\qquad
\operatorname{InInd}(\sigma,S'),
$$

and $S$ is a permutation of the list obtained from $S'$ by appending, for each $i:\operatorname{Fin} s$, exactly $t$ copies of $\operatorname{tameRep}(\chi_i)$. More explicitly,

$$
S \sim S' \;+\!\!\!+\; \operatorname{flatten}\Bigl(
  \bigl(i\mapsto [\operatorname{tameRep}(\chi_i),\dots,\operatorname{tameRep}(\chi_i)]
  \text{ with } t \text{ copies}\bigr)_{i:\operatorname{Fin} s}
\Bigr),
$$

where $\sim$ denotes list permutation. The parameters $\sigma,\pi,t,\chi$ are explicit; $s$ and $g$ are implicit.

## D7. `GlobalTheory.GLp.Supp.chainVecs`

Let $g$ be prime, let $n$ be an implicit natural number, let $V$ be a complex vector space in `Type`, let

$$
\pi : GL_n(\mathbb Q_g) \to \operatorname{End}_{\mathbb C}(V)
$$

be a representation, let $r,t$ be natural numbers, let $s$ be an implicit natural number, and let

$$
\chi : \operatorname{Fin} s \to \bigl((\mathbb Z/g)^\times \to \mathbb C^\times\bigr).
$$

Then `chainVecs π r t χ` is a $\mathbb C$-submodule of $V$.

Its carrier consists of all $v\in V$ such that for every

$$
h\in GL_n(\mathbb Z_g)
$$

and every

$$
y:\operatorname{Fin} s \to GL_t(\mathbb Z/g),
$$

the following implications hold. Let

$$
M=\operatorname{red}_n(h)
$$

be the reduction of $h$ modulo $g$, regarded as an $n\times n$ matrix over $\mathbb Z/g$. If

$$
\operatorname{tl}_r(M)=1,
$$

meaning that the top-left $r\times r$ block of $M$ is the identity matrix, and if for every $i:\operatorname{Fin} s$,

$$
\operatorname{InPar}_{r+i t}(M),
$$

meaning that $M$ has zeros below and to the left of the cutoff $r+i t$, and if for every $i:\operatorname{Fin} s$,

$$
\operatorname{br}_{r+i t,t}(M)=y_i,
$$

meaning that the $t\times t$ block of $M$ starting at $r+i t$ equals $y_i$, then

$$
\pi(\operatorname{inc}_n(h))v
=
\left(\prod_{i:\operatorname{Fin} s}\chi_i(\det y_i)\right)\cdot v,
$$

where the product is taken in $\mathbb C^\times$ and then regarded as a complex scalar.

The submodule structure is as follows. For closure under addition, if $a,b$ satisfy the carrier condition, then using additivity of the representation one rewrites the action on $a+b$, substitutes the two membership equalities, and rewrites scalar addition. For the zero vector, the condition follows from the representation sending zero to zero and scalar multiplication by zero. For closure under scalar multiplication, if $v$ satisfies the condition and $c$ is a complex scalar, then using linearity of the representation one rewrites the action on $c v$, substitutes the membership equality for $v$, and uses commutativity of scalar multiplication.

## D8. `GlobalTheory.GLp.Supp.InInd.irr`

Let $g$ be prime, let $\pi:\operatorname{GLRep}_g$, let $S$ be a list of elements of $\operatorname{GLRep}_g$, and suppose

$$
h:\operatorname{InInd}(\pi,S).
$$

Then

$$
\operatorname{IsIrrRep}(R_\pi).
$$

The proof is by case analysis on the inductive hypothesis $h$. In the `nil` constructor, the irreducibility of $R_\pi$ is one of the constructor hypotheses. In the `cons` constructor, the irreducibility of $R_\pi$ is again one of the constructor hypotheses. Hence in each case the desired conclusion is exactly the corresponding hypothesis.
