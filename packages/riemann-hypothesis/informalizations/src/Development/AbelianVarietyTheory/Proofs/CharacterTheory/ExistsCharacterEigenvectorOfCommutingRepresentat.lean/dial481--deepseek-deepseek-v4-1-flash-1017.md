---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/ExistsCharacterEigenvectorOfCommutingRepresentat.lean"
declarations: ["GlobalTheory.exists_common_eigenvector_of_commute"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7cf82f2b03bd3751d402b88b1cf435066cd7ff7650d542740c435ee280f27d4a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 1, "wrong": 1}
---

# Setting

The module is contained in the namespace `GlobalTheory`. It contains two theorems and no definitions, structures, classes, or global variables. There are no noncomputable definitions.

Both theorems use types that are required to lie in `Type` rather than in an arbitrary universe: in D1 the types are $L,\iota,V$; in D2 they are $L,B,V$. In both theorems, $L$ is an algebraically closed field, and $V$ is a nontrivial finite-dimensional vector space over $L$. The endomorphism monoid $\operatorname{End}_L(V)$ has composition as multiplication.

## D1. `GlobalTheory.exists_common_eigenvector_of_commute`

Let $L$ be an algebraically closed field, let $\iota$ be any type, and let $V$ be a nontrivial finite-dimensional $L$-vector space. Let $f$ be a family, indexed by $\iota$, of $L$-linear endomorphisms of $V$. Suppose that for all $a,b\in \iota$,

$$
f(a)\circ f(b)=f(b)\circ f(a).
$$

Then there exists a nonzero vector $v\in V$ such that for every $b\in \iota$ there exists a scalar $\mu\in L$ with

$$
f(b)(v)=\mu v.
$$

In the signature, $L,\iota,V$ and the typeclass assumptions are implicit; the family $f$ and the commutativity hypothesis are explicit.

The proof applies `GlobalTheory.UnimodularLatticeLemma.main` with the same field $L$, index type $\iota$, vector space $V$, family $f$, and commutativity hypothesis. That theorem has exactly the displayed conclusion, so the result follows directly. The proof’s case-splitting only finds the appropriate exact or apply form of this same application; there are no additional mathematical arguments.

## D2. `GlobalTheory.exists_character_eigenvector_of_commute`

For every algebraically closed field $L$, every group $B$, every nontrivial finite-dimensional $L$-vector space $V$, and every representation

$$
\rho : B \to \operatorname{End}_L(V)
$$

of $B$ on $V$, if all operators in the image commute, i.e.

$$
\rho(a)\circ \rho(b)=\rho(b)\circ \rho(a)
$$

for all $a,b\in B$, then there exist a multiplicative character

$$
\lambda : B \to L^\times
$$

into the group of units of $L$, and a nonzero vector $v\in V$, such that for every $b\in B$,

$$
\rho(b)(v)=(\lambda(b))\,v,
$$

where $\lambda(b)\in L^\times$ is regarded as an element of $L$. The parameters $L,B,V,\rho$ and the commutativity hypothesis are quantified explicitly in the theorem statement; the field, group, module, finite-dimensionality, nontriviality, and algebraic-closedness assumptions are typeclass hypotheses.

The proof proceeds as follows.

1. Apply D1 to the family $b\mapsto \rho(b)$. The commutativity hypothesis gives a nonzero vector $v$ and, for each $b\in B$, a scalar $\mu_b\in L$ such that
   

$$
\rho(b)(v)=\mu_b v.
$$

   The proof chooses such a scalar $\mu_b$ for every $b$.

2. Because $v\neq 0$, the scalar multiplication map
   

$$
c\mapsto c v
$$

   from $L$ to $V$ is injective.

3. Define a function $\chi:B\to L$ by $\chi(b)=\mu_b$. The proof shows that $\chi$ is a multiplicative monoid homomorphism. For the identity, $\rho(1)(v)=v$, while also $\rho(1)(v)=\mu_1 v$, so injectivity gives $\mu_1=1$.

4. For multiplicativity, compute for $a,b\in B$:
   

$$
\rho(ab)(v)=\rho(a)(\rho(b)(v))
   =\rho(a)(\mu_b v)
   =\mu_b \rho(a)(v)
   =\mu_b\mu_a v.
$$

   Since also $\rho(ab)(v)=\mu_{ab}v$, injectivity gives
   

$$
\mu_{ab}=\mu_b\mu_a=\mu_a\mu_b,
$$

   using commutativity of multiplication in $L$. Thus $\chi(ab)=\chi(a)\chi(b)$.

5. Hence $\chi$ is a monoid homomorphism $B\to L$. Since $B$ is a group, every value $\chi(b)$ is a unit of $L$, with inverse $\chi(b^{-1})$. Therefore $\chi$ may be regarded as a multiplicative character
   

$$
\lambda:B\to L^\times.
$$

   The chosen vector $v$ and the equations $\rho(b)(v)=\mu_b v$ then give
   

$$
\rho(b)(v)=(\lambda(b))\,v
$$

   for all $b\in B$, completing the proof.
