---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/IsOpenStabOfMemNhds.lean"
declarations: ["GlobalTheory.CuspRep.BlockIx", "GlobalTheory.CuspRep.nilM", "GlobalTheory.CuspRep.nilM_mul_self", "GlobalTheory.CuspRep.nilM_mul", "GlobalTheory.CuspRep.unip", "GlobalTheory.CuspRep.invT"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1020dbb5fa5bfce742445b1d8a35ce8e276944736c3a369785808486cfee2972", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 2, "verified": 6, "wrong": 0}
---

# Setting

The entire module is contained in a `noncomputable` section. Its declarations live in the namespace `GlobalTheory.CuspRep`, with `Matrix` opened. The complex numbers are denoted by $\mathbb C$, and $\mathbb C^\times$ denotes their multiplicative units. $GL(\operatorname{Fin} a,R)$ denotes the group of units of the matrix ring of square matrices indexed by $\operatorname{Fin} a$ over $R$.

For D2–D5, the ambient variables are an implicit natural number $a$ and an implicit commutative ring $R$ of type `Type`; each of D2–D5 also has an implicit natural number $r$. D1 has explicit natural parameters $a,r$. D6 has explicit parameters $a:\mathbb N$ and $R:\mathrm{Type}$ with $R$ a commutative ring. D7 and D8 have implicit $G,V:\mathrm{Type}$, with the group and complex-module structures stated in each declaration. All types $R,G,V$ and all types $BlockIx a r$ in this module lie in `Type` (Type 0), not in an arbitrary universe.

## D1. `GlobalTheory.CuspRep.BlockIx`

For natural numbers $a$ and $r$, `BlockIx a r` is the subtype of $\operatorname{Fin} a \times \operatorname{Fin} a$ consisting of pairs $p=(i,j)$ such that the underlying natural number of $i$ is less than $r$, and $r$ is at most the underlying natural number of $j$. Thus an element is a pair $(i,j)$ together with a proof of $i.\mathrm{val}<r$ and $r\le j.\mathrm{val}$. There are no further assumptions on $a$ and $r$; in particular, the type may be empty.

## D2. `GlobalTheory.CuspRep.nilM`

Fix a natural number $a$, a commutative ring $R$, and a natural number $r$. Given an explicit function $x$ from `BlockIx a r` to $R$, `nilM x` is the square matrix indexed by $\operatorname{Fin} a$ over $R$ whose $(i,j)$-entry is $x$ applied to the block index $(i,j)$ with proof $i.\mathrm{val}<r$ and $r\le j.\mathrm{val}$ whenever that condition holds, and is $0$ otherwise. The parameters $a,R,r$ are implicit; the argument $x$ is explicit.

## D3. `GlobalTheory.CuspRep.nilM_mul_self`

With the same implicit $a,R$, for every implicit $r$ and explicit $x:\text{BlockIx }a r\to R$, the product matrix `nilM x * nilM x` is the zero matrix. Equivalently, `nilM x` is square-zero.

In the proof, one extends by matrix extensionality and computes the $(i,j)$-entry of the product as the sum over $l\in \operatorname{Fin} a$ of $(\text{nilM }x)_{i,l}(\text{nilM }x)_{l,j}$. For each $l$, one splits into the cases $l.\mathrm{val}<r$ and its negation. If $l.\mathrm{val}<r$, then the first factor is zero because its defining condition would require $r\le l.\mathrm{val}$, which is impossible. If $l.\mathrm{val}\ge r$, then the second factor is zero because its defining condition requires $l.\mathrm{val}<r$. Hence every summand is zero, and the sum is zero.

## D4. `GlobalTheory.CuspRep.nilM_mul`

With the same implicit $a,R$, for every implicit $r$ and explicit $x,y:\text{BlockIx }a r\to R$, the product `nilM x * nilM y` is the zero matrix.

The proof is the same entrywise argument as for D3. The $(i,j)$-entry of the product is the sum over $l\in \operatorname{Fin} a$. If $l.\mathrm{val}<r$, then the first factor $(\text{nilM }x)_{i,l}$ is zero because it would require $r\le l.\mathrm{val}$. If $l.\mathrm{val}\ge r$, then the second factor $(\text{nilM }y)_{l,j}$ is zero because it would require $l.\mathrm{val}<r$. Thus every summand is zero.

## D5. `GlobalTheory.CuspRep.unip`

With the same implicit $a,R$, for every implicit $r$ and explicit $x:\text{BlockIx }a r\to R$, `unip x` is an element of $GL(\operatorname{Fin} a,R)$. Its underlying matrix is the identity matrix plus `nilM x`, and its inverse is the identity matrix minus `nilM x`. Thus the matrix is $I+N$ with inverse $I-N$, where $N=\text{nilM }x$.

The two inverse identities are checked using D3, which says $N^2=0$: $(I+N)(I-N)=I-N^2=I$ and $(I-N)(I+N)=I-N^2=I$. The proof uses distributivity of matrix multiplication over addition and subtraction together with `nilM_mul_self`.

## D6. `GlobalTheory.CuspRep.invT`

For an explicit natural number $a$ and an explicit commutative ring $R$ of type `Type`, `invT a R` is a monoid homomorphism from $GL(\operatorname{Fin} a,R)$ to itself. It is defined as the monoid homomorphism underlying the multiplicative equivalence `Reformulated.TransposeInverseTheory.transposeInv`, instantiated at $n=\operatorname{Fin} a$ and coefficient ring $R$. No additional formula or property of this map is introduced in this module.

## D7. `GlobalTheory.CuspRep.twRep`

Let $G$ be an implicit group of type `Type`, and let $V$ be an implicit complex vector space of type `Type`, with additive commutative group structure and $\mathbb C$-module structure. Let $\rho$ be an explicit complex representation of $G$ on $V$, and let $\chi:G\to \mathbb C^\times$ be an explicit multiplicative character. Then `twRep ρ χ` is a new complex representation of $G$ on $V$. For each $g\in G$, its underlying linear map is scalar multiplication by the complex number $\chi(g)$, composed with $\rho(g)$; equivalently, it sends $v\in V$ to $\chi(g)\cdot \rho(g)(v)$.

The representation laws are proved as follows. For the identity, $\chi(1)=1$ and $\rho(1)$ is the identity linear map, so the scalar multiple is the identity. For multiplicativity, one uses that $\chi$ and $\rho$ are multiplicative, that the coercion $\mathbb C^\times\to\mathbb C$ respects multiplication, that scalar multiplication is central with respect to linear maps, and that $\mathbb C$ is commutative. These facts combine to show that the scalar multiple of $\rho(gh)$ equals the composite of the scalar multiples for $g$ and $h$.

## D8. `GlobalTheory.CuspRep.isOpen_stab_of_mem_nhds`

Let $G$ be an implicit group of type `Type` with a topology making it a topological group, and let $V$ be an implicit complex vector space of type `Type`. Let $\rho$ be an explicit monoid homomorphism from $G$ to the $\mathbb C$-linear endomorphisms of $V$, i.e. a complex representation, let $v\in V$, and let $h$ be the explicit hypothesis that the stabilizer set

$$
S=\{g\in G\mid \rho(g)(v)=v\}
$$

is a neighborhood of the identity $1\in G$. Then $S$ is open.

The proof is a direct application of the reference theorem `UpperTheory.Reformulated.B.IsOpenStabilizer.isOpen_stab_of_mem_nhds` to the same representation $\rho$, vector $v$, and hypothesis $h$. No additional argument or transformation is made.
