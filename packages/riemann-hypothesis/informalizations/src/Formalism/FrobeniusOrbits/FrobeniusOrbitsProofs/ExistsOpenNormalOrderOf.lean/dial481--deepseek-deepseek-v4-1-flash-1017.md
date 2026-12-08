---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/ExistsOpenNormalOrderOf.lean"
declarations: ["Formalism.FrobeniusOrbits.hostProG", "Formalism.FrobeniusOrbits.hostStab"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a5b49c6294f4da647c5237bec73d1290b1e42c9931ab4a70076c367d7cdc41d5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 1, "verified": 2, "wrong": 0}
---

# Setting

The module is a `noncomputable` section. It works inside the namespace `Formalism.FrobeniusOrbits`, opens the namespace `Formalism.TwoAdicCyclotomicDecomposition`, and the first theorem is additionally placed in the nested namespace `Stab`. There are no global variables or assumptions stated once for all declarations; each declaration introduces its own parameters.

The first theorem is universe-polymorphic in its group type. In the referenced propositions used by the second and third theorems, the quantified group type in `Formalism.FrobeniusOrbits.HostProG` and the quantified field type in `Formalism.FrobeniusOrbits.HostStab` are ordinary `Type` (universe level 0), not arbitrary universes. The first and third proofs use classical logic.

The notation in force is standard: `orderOf x` denotes the order of an element, $G/N$ denotes a quotient by the underlying subgroup of an open normal subgroup $N$, `hostE ζ a b` is the intermediate field from the reference material, and `HypOdd`, `IsLayer`, `HostProG`, and `HostStab` are as defined in the reference material.

## D1. `Formalism.FrobeniusOrbits.Stab.exists_open_normal_orderOf`

This theorem is universe-polymorphic in a type $G$. It assumes that $G$ has a group structure, a topology making it a topological group, that it is compact, and that it is totally disconnected. Given an element $x : G$ and a proof that $x$ has finite order, the theorem asserts that there exists an open normal subgroup $N$ of $G$ such that

$$
\operatorname{ord}_{G/N}(xN)=\operatorname{ord}_G(x).
$$

Here $N$ is bundled as an `OpenNormalSubgroup G`, and the quotient is by the underlying subgroup of $N$. The type $G$ and the typeclass assumptions are implicit; $x$ and the finite-order hypothesis are explicit.

Proof description: The proof starts by letting $n=\operatorname{ord}_G(x)$, which is positive by the finite-order hypothesis. It defines the finite set

$$
S=\{x^i \mid i\in \mathbb N,\ 0<i<n\}.
$$

This set is finite, hence closed. It does not contain $1$: if $x^i=1$ with $0<i<n$, then `pow_ne_one_of_lt_orderOf` gives a contradiction. Therefore the complement of $S$ is an open neighbourhood of $1$. Applying `ProfiniteGrp.exist_openNormalSubgroup_sub_open_nhds_of_one`, the proof obtains an open normal subgroup $N$ whose underlying set is contained in the complement of $S$, so $N\cap S=\varnothing$.

The proof then shows the desired equality of orders by two inequalities. First, the quotient map sends $x$ to $xN$, and `orderOf_map_dvd` shows that $\operatorname{ord}_{G/N}(xN)$ divides $\operatorname{ord}_G(x)$. Since $\operatorname{ord}_G(x)>0$, this gives

$$
\operatorname{ord}_{G/N}(xN)\le \operatorname{ord}_G(x).
$$

For the reverse inequality, suppose for contradiction that $r=\operatorname{ord}_{G/N}(xN)<\operatorname{ord}_G(x)$. Then $r>0$. Since the coset $xN$ has order $r$, one has $(xN)^r=1$, and `QuotientGroup.eq_one_iff` translates this to $x^r\in N$. But $0<r<\operatorname{ord}_G(x)$, so $x^r\in S$, contradicting $N\cap S=\varnothing$. Hence $\operatorname{ord}_G(x)\le r$, and the two inequalities combine to the stated equality.

## D2. `Formalism.FrobeniusOrbits.hostProG`

This theorem has no explicit parameters. Its conclusion is exactly the proposition `Formalism.FrobeniusOrbits.HostProG` from the reference material.

Proof description: The proof unfolds `HostProG`. Let $g$ be a prime, let $G$ be a compact totally disconnected topological group, and assume that every open normal subgroup of $G$ has index of the form $g^m$ for some natural number $m$. Let $x\in G$ have finite order. Apply D1 to $x$, obtaining an open normal subgroup $N$ such that

$$
\operatorname{ord}_{G/N}(xN)=\operatorname{ord}_G(x).
$$

Applying the assumed index condition to the underlying open normal subgroup of $N$, the proof obtains $m$ with

$$
[G:N]=g^m.
$$

The quotient $G/N$ is finite because $N$ is open in the compact group $G$. The order of the coset $xN$ divides the cardinality of $G/N$, and that cardinality equals the index $[G:N]$. Hence $\operatorname{ord}_G(x)$ divides $g^m$. Since $g$ is prime, `Nat.dvd_prime_pow` shows that every divisor of $g^m$ is itself a power of $g$. Therefore there exists $j$ with $\operatorname{ord}_G(x)=g^j$, which is the required conclusion.

## D3. `Formalism.FrobeniusOrbits.hostStab`

This theorem has no explicit parameters. Its conclusion is exactly the proposition `Formalism.FrobeniusOrbits.HostStab` from the reference material.

Proof description: The proof unfolds `HostStab`. It works with natural numbers $e,q,d$, an assumption `HypOdd q d`, a field $L$ of characteristic zero with a number-field structure, elements $\zeta,a,b:L$, and an assumption `IsLayer (e+2) q d ζ a b`. It then takes natural numbers $k,g$, a proof that $g$ is prime, and the inequality

$$
2^{e+2}k<g-1.
$$

It considers a subgroup $\Gamma$ of the general linear group of $k\times k$ matrices over the field `hostE ζ a b`, with the hypothesis that every element $\gamma\in\Gamma$ has order $g^m$ for some natural number $m$. The goal is to prove $\Gamma=\bot$.

First, the proof applies `Galois.finrank_cmField` to the assumptions `HypOdd q d` and `IsLayer (e+2) q d ζ a b`, obtaining

$$
[\texttt{hostE } \zeta a b:\mathbb Q]=2^{e+2}.
$$

Therefore the $\mathbb Q$-vector space of $k$-tuples over `hostE ζ a b` has dimension $2^{e+2}k$.

The central auxiliary claim is: if a matrix $\delta$ in the general linear group satisfies $\delta^g=1$, then $\delta=1$. To prove this, suppose $\delta^g=1$ and $\delta\ne1$. Let $f$ be the $\mathbb Q$-linear endomorphism of the vector space given by multiplication by the matrix $\delta$. Then $f^g=1$, while $f\ne1$. Its minimal polynomial over $\mathbb Q$ divides

$$
X^g-1=(X-1)\Phi_g(X),
$$

where $\Phi_g$ is the $g$-th cyclotomic polynomial. Since $g$ is prime, $\Phi_g$ is irreducible over $\mathbb Q$ and has degree $g-1$. If $\Phi_g$ divides the minimal polynomial, then

$$
g-1\le \deg(\text{minimal polynomial})\le \deg(\text{characteristic polynomial})=2^{e+2}k,
$$

contradicting the strict inequality $2^{e+2}k<g-1$. If $\Phi_g$ does not divide the minimal polynomial, irreducibility gives that $\Phi_g$ is coprime to the minimal polynomial; since the minimal polynomial divides $(X-1)\Phi_g$, it must divide $X-1$. Then $f=1$, again a contradiction. Hence the auxiliary claim holds.

Now take any $\gamma\in\Gamma$. By the hypothesis on $\Gamma$, $\operatorname{ord}(\gamma)=g^m$ for some $m$. If $m=0$, then $\operatorname{ord}(\gamma)=1$, so $\gamma=1$. If $m$ is positive, write $m=n+1$ and set $\delta=\gamma^{g^n}$. Then

$$
\delta^g=\gamma^{g^{n+1}}=\gamma^{\operatorname{ord}(\gamma)}=1.
$$

By the auxiliary claim, $\delta=1$, so $\gamma^{g^n}=1$. But $g^n>0$ and $g^n<g^{n+1}=\operatorname{ord}(\gamma)$, so `pow_ne_one_of_lt_orderOf` gives $\gamma^{g^n}\ne1$, a contradiction. Thus the positive case is impossible, so every $\gamma\in\Gamma$ is $1$. Therefore $\Gamma=\bot$, as required.
