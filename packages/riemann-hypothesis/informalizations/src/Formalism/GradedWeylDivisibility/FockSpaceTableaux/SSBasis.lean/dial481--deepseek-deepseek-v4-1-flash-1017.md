---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/SSBasis.lean"
declarations: ["Formalism.GradedWeylDivisibility.semistandard_basis"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7fd4e157a72c62a848349ef888e53f34e72cfe50710c52138fbdc0ad51efb509", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module lies in the namespace `Formalism.GradedWeylDivisibility`. It opens `MvPolynomial` and the scoped monomial-order notation. There are no ambient variables or global assumptions in the module. The single declaration is a theorem; it is not marked noncomputable.

The conclusion of the theorem is the proposition `SSBasis`. When unfolded, its quantifiers range over a type `R` that lies in `Type` (not a higher universe), with a commutative ring structure and an `IsDomain` instance, over natural numbers `k` and `n`, and over a function `ν : Fin n → ℕ`.

## D1. `Formalism.GradedWeylDivisibility.semistandard_basis`

The theorem `Formalism.GradedWeylDivisibility.semistandard_basis` proves the proposition `SSBasis`. Explicitly, it asserts the following.

For every type `R` in `Type` with `CommRing R` and `IsDomain R`, for every `k n : ℕ`, and for every `ν : Fin n → ℕ`, there exists a family

$$
b : \operatorname{ssIdx}(k,n,\nu) \to \operatorname{MvPolynomial}(\operatorname{Fin} k \times \operatorname{Fin} n, R)
$$

such that the following hold.

1. The family `b` is a weight basis for the dual Weyl module. That is,

$$
\operatorname{IsWeightBasis}\bigl(R,k,n,\nu,b, m \mapsto \operatorname{rowWt}(\bar m)\bigr)
$$

holds, where $\bar m$ denotes the underlying exponent vector of an element $m \in \operatorname{ssIdx}(k,n,\nu)$. Concretely, this means:
   - the family `b` is linearly independent over `R`;
   - the `R`-span of the range of `b` is exactly $\operatorname{dualWeyl}(R,k,n,\nu)$;
   - for every $m \in \operatorname{ssIdx}(k,n,\nu)$, the polynomial $b_m$ is weighted homogeneous for the row weight $\operatorname{rowW}(k,n)$, with weight $\operatorname{rowWt}(\bar m)$.

2. For every $m \in \operatorname{ssIdx}(k,n,\nu)$, with respect to the monomial order $\operatorname{colLex}(k,n)$,

$$
\deg_{\operatorname{colLex}(k,n)}(b_m) = \bar m,
$$

$$
\operatorname{lc}_{\operatorname{colLex}(k,n)}(b_m) = 1,
$$

and there exist natural numbers $K$, a function $sz : \operatorname{Fin} K \to \mathbb N$, a proof $hsz$ that $sz(i) \le n$ for every $i$, and functions

$$
I_i : \operatorname{Fin}(sz(i)) \to \operatorname{Fin} k
$$

such that

$$
\operatorname{shapeDeg}(sz) = \nu,
$$

$$
\forall i,\ \operatorname{StrictMono}(I_i),
$$

and

$$
b_m = \operatorname{bideterminant}(R,sz,hsz,I).
$$

Here $\operatorname{ssIdx}(k,n,\nu)$ is the set of finitely supported exponent vectors on $\operatorname{Fin} k \times \operatorname{Fin} n$ satisfying the interlacing condition and the column-sum condition

$$
\forall t : \operatorname{Fin} n,\quad \sum_{a : \operatorname{Fin} k} m(a,t) = \nu(t).
$$

The function $\operatorname{shapeDeg}(sz)$ at $t : \operatorname{Fin} n$ is the number of indices $i : \operatorname{Fin} K$ with $t < sz(i)$. The weight $\operatorname{rowWt}(\bar m)$ is the row-weight function $a \mapsto \sum_{t} \bar m(a,t)$.

### Proof

Fix `R`, `k`, `n`, and `ν`.

For each $m \in \operatorname{ssIdx}(k,n,\nu)$, apply `sSYTExists` to `k`, `n`, `ν`, the underlying exponent vector $\bar m$, the column-sum condition for $m$, and the interlacing condition for $m$. This produces data

$$
K_m,\quad sz_m : \operatorname{Fin} K_m \to \mathbb N,\quad hsz_m,\quad I_m
$$

such that

$$
\operatorname{shapeDeg}(sz_m) = \nu,
$$

$$
\forall i,\ \operatorname{StrictMono}(I_m(i)),
$$

and

$$
\operatorname{bidetExp}(sz_m,hsz_m,I_m) = \bar m.
$$

Choose such data for every $m$, and define

$$
b_m = \operatorname{bideterminant}(R,sz_m,hsz_m,I_m).
$$

The degree and leading-coefficient properties follow from `column_lex_bideterminant`. For each $m$, it gives

$$
\deg_{\operatorname{colLex}(k,n)}(b_m)
= \operatorname{bidetExp}(sz_m,hsz_m,I_m),
$$

and the chosen equality with $\bar m$ gives

$$
\deg_{\operatorname{colLex}(k,n)}(b_m) = \bar m.
$$

It also gives

$$
\operatorname{lc}_{\operatorname{colLex}(k,n)}(b_m) = 1.
$$

Membership in the dual Weyl module follows from `bidetMem`: the polynomial $b_m$ lies in

$$
\operatorname{dualWeyl}(R,k,n,\operatorname{shapeDeg}(sz_m)),
$$

and rewriting with $\operatorname{shapeDeg}(sz_m)=\nu$ gives

$$
b_m \in \operatorname{dualWeyl}(R,k,n,\nu).
$$

Linear independence is obtained from `ldbasis_linearIndependent` applied to the monomial order $\operatorname{colLex}(k,n)$, the family $b$, the proof that every leading coefficient is $1$, and the injectivity of the degree map. Injectivity follows because if two degrees agree, then

$$
\bar m = \deg_{\operatorname{colLex}(k,n)}(b_m)
= \deg_{\operatorname{colLex}(k,n)}(b_{m'})
= \bar m',
$$

so $m=m'$ by extensionality of the subtype.

For the span equality, one inclusion is immediate because every $b_m$ lies in $\operatorname{dualWeyl}(R,k,n,\nu)$. For the reverse inclusion, prove by well-founded induction on

$$
d = \operatorname{toSyn}\bigl(\deg_{\operatorname{colLex}(k,n)}(f)\bigr)
$$

that every $f \in \operatorname{dualWeyl}(R,k,n,\nu)$ lies in the span of the range of $b$. If $f=0$, this is trivial. Otherwise let

$$
m = \deg_{\operatorname{colLex}(k,n)}(f).
$$

Using `leadInterlaced`, the exponent vector $m$ is interlaced. Using `colSums`, together with the fact that $m$ is in the support of $f$ (from the degree-membership criterion for nonzero $f$), the column sums of $m$ equal $\nu$. Hence $m$ represents an element $m_0 \in \operatorname{ssIdx}(k,n,\nu)$.

Define

$$
f' = f - \operatorname{lc}_{\operatorname{colLex}(k,n)}(f)\cdot b_{m_0}.
$$

Both $f$ and $b_{m_0}$ lie in $\operatorname{dualWeyl}(R,k,n,\nu)$, so $f'$ also lies there. If $f'=0$, then $f$ is a scalar multiple of $b_{m_0}$ and hence is in the span. If $f'\ne 0$, apply `lcassem_sub_lt` with $b_{m_0}$ as the comparison polynomial. The hypotheses are exactly the degree equality

$$
\deg_{\operatorname{colLex}(k,n)}(b_{m_0})
= \deg_{\operatorname{colLex}(k,n)}(f)
$$

and the leading-coefficient equality

$$
\operatorname{lc}_{\operatorname{colLex}(k,n)}(b_{m_0}) = 1.
$$

It yields

$$
\operatorname{toSyn}\bigl(\deg_{\operatorname{colLex}(k,n)}(f')\bigr)
<
\operatorname{toSyn}\bigl(\deg_{\operatorname{colLex}(k,n)}(f)\bigr).
$$

Thus the induction hypothesis applies to $f'$, so $f'$ lies in the span. Since $b_{m_0}$ also lies in the span, the decomposition

$$
f = f' + \operatorname{lc}_{\operatorname{colLex}(k,n)}(f)\cdot b_{m_0}
$$

shows that $f$ lies in the span. This proves the reverse inclusion and hence the span equality.

Finally, weighted homogeneity follows from `ldbasis_bidet_rowHom` and `ldbasis_rowWt_bidetExp`. The first states that

$$
b_m = \operatorname{bideterminant}(R,sz_m,hsz_m,I_m)
$$

is weighted homogeneous for the row weight $\operatorname{rowW}(k,n)$ with weight

$$
\sum_i \sum_p \operatorname{Pi.single}(I_m(i,p))\,1.
$$

The second identifies

$$
\operatorname{rowWt}\bigl(\operatorname{bidetExp}(sz_m,hsz_m,I_m)\bigr)
$$

with that same sum. Since the chosen data satisfy

$$
\operatorname{bidetExp}(sz_m,hsz_m,I_m) = \bar m,
$$

the required weight is $\operatorname{rowWt}(\bar m)$. Therefore each $b_m$ is weighted homogeneous with the required weight.

Combining the linear independence, the span equality, the weighted homogeneity, the degree and leading-coefficient identities, and the existence of the chosen bideterminant presentation for each $m$, the family $b$ witnesses `SSBasis`.
