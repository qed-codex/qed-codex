---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LHwrowLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.idPoint", "Formalism.GradedWeylDivisibility.eval_idPoint_lpMinor", "Formalism.GradedWeylDivisibility.hwrow_sum_single_castLE", "Formalism.GradedWeylDivisibility.lpMinor_rowHom"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1c0e7086b923a1daf0549025ad95681d8d29f07b72c8424ecd893004a9a6c1b7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

All declarations live in the namespace `Formalism.GradedWeylDivisibility`, and the module opens the `MvPolynomial` namespace. There are no global variables or section hypotheses. The only type parameter is $R$, which is universe-polymorphic (`Type*`); it is not required to lie in a particular universe such as `Type`. When present, the assumption is that $R$ is a commutative ring. The definition is not marked noncomputable. Throughout, `Fin n` denotes the type of natural numbers less than $n$, and `Equiv.Perm (Fin s)` denotes the permutation group of `Fin s`.

## D1. `Formalism.GradedWeylDivisibility.idPoint`

This defines a function

$$
\mathrm{idPoint}(R,r,n): \mathrm{Fin}(r)\times \mathrm{Fin}(n)\to R.
$$

The explicit parameters are:
- $R$, of universe-polymorphic type `Type*`;
- $r:\mathbb N$;
- $n:\mathbb N$.

There is an implicit typeclass assumption `[CommRing R]`.

For a pair $(i,j)$, where $i:\mathrm{Fin}(r)$ and $j:\mathrm{Fin}(n)$, the value is

$$
\mathrm{idPoint}(R,r,n)(i,j)=
\begin{cases}
1,& i.val=j.val,\\
0,& i.val\ne j.val.
\end{cases}
$$

Here $i.val$ and $j.val$ are the underlying natural numbers. No further conditions on $r$ and $n$ are imposed.

## D2. `Formalism.GradedWeylDivisibility.eval_idPoint_lpMinor`

Let $R$ be a commutative ring. The explicit parameters are:
- $R$, of universe-polymorphic type `Type*`;
- $s:\mathbb N$;
- a proof $hr:s\le r$;
- a proof $hn:s\le n$.

The parameters $r,n:\mathbb N$ are implicit, as is `[CommRing R]`.

The statement is:

$$
\operatorname{eval}\bigl(\mathrm{idPoint}(R,r,n)\bigr)
\bigl(\mathrm{lpMinor}(R,s,hr,hn)\bigr)=1
$$

in $R$. Here $\operatorname{eval}$ is polynomial evaluation of an element of $\mathrm{MvPolynomial}(\mathrm{Fin}(r)\times\mathrm{Fin}(n),R)$ at the point $\mathrm{idPoint}(R,r,n)$.

The proof first unfolds `lpMinor` and commutes evaluation past the determinant using `RingHom.map_det`. It then shows that the evaluated matrix is the identity matrix: for matrix indices $p,q:\mathrm{Fin}(s)$, the corresponding evaluated entry is $1$ exactly when the underlying values of the casted indices agree, which is equivalent to $p=q$. The determinant of the identity matrix is $1$ by `Matrix.det_one`, so the result follows. The final identification of the conditional uses `Fin.val_inj`.

## D3. `Formalism.GradedWeylDivisibility.hwrow_sum_single_castLE`

The implicit parameters are $r,s:\mathbb N$. The explicit parameters are:
- a proof $hr:s\le r$;
- a permutation $\sigma:\mathrm{Equiv.Perm}(\mathrm{Fin}(s))$.

The statement is an equality in the function space $\mathrm{Fin}(r)\to\mathbb N$:

$$
\sum_{q:\mathrm{Fin}(s)}
\bigl(\mathrm{Pi.single}(\mathrm{Fin.castLE}(hr)(\sigma q),1):\mathrm{Fin}(r)\to\mathbb N\bigr)
=
\bigl(a\mapsto
\begin{cases}
1,& a.val<s,\\
0,& a.val\ge s
\end{cases}\bigr).
$$

Here $\mathrm{Pi.single}(i,1)$ is the standard basis function that is $1$ at $i$ and $0$ elsewhere, and $\mathrm{Fin.castLE}(hr)$ maps $\mathrm{Fin}(s)$ into $\mathrm{Fin}(r)$ by preserving the underlying natural number.

The proof first reindexes the sum along the permutation $\sigma$, using `Equiv.sum_comp`, so that the sum becomes

$$
\sum_{q:\mathrm{Fin}(s)}
\mathrm{Pi.single}(\mathrm{Fin.castLE}(hr)(q),1).
$$

Then it applies function extensionality to a coordinate $a:\mathrm{Fin}(r)$. Evaluating the sum at $a$, the term indexed by $q$ contributes $1$ exactly when $\mathrm{Fin.castLE}(hr)(q)=a$. If $a.val<s$, there is a unique such $q$, namely the element of $\mathrm{Fin}(s)$ with value $a.val$; the sum is $1$. If $a.val\ge s$, no such $q$ exists and every term is $0$, so the sum is $0$. The proof uses `Finset.sum_eq_single` in the first case and `Finset.sum_eq_zero` in the second.

## D4. `Formalism.GradedWeylDivisibility.lpMinor_rowHom`

Let $R$ be a commutative ring. The explicit parameters are:
- $R$, of universe-polymorphic type `Type*`;
- $s:\mathbb N$;
- a proof $hr:s\le r$;
- a proof $hn:s\le n$.

The parameters $r,n:\mathbb N$ are implicit, as is `[CommRing R]`.

The statement is:

$$
\mathrm{IsWeightedHomogeneous}
\bigl(\mathrm{rowW}(r,n)\bigr)
\bigl(\mathrm{lpMinor}(R,s,hr,hn)\bigr)
\bigl(a\mapsto
\begin{cases}
1,& a.val<s,\\
0,& a.val\ge s
\end{cases}\bigr).
$$

Here `rowW r n` assigns to a variable indexed by $(i,j):\mathrm{Fin}(r)\times\mathrm{Fin}(n)$ the standard basis vector at $i$ in $\mathbb N^{\mathrm{Fin}(r)}$. Thus the weight of a variable counts its row. The predicate `IsWeightedHomogeneous` says that the polynomial lies in the weighted homogeneous submodule for this variable weight and total degree $d$, where

$$
d(a)=
\begin{cases}
1,& a.val<s,\\
0,& a.val\ge s.
\end{cases}
$$

Equivalently, every monomial appearing with nonzero coefficient has total row-weight $d$.

The proof unfolds `lpMinor` and expands the determinant as a sum over permutations using `Matrix.det_apply`. The determinant expansion is a signed sum of products

$$
\prod_{i:\mathrm{Fin}(s)} X_{\mathrm{Fin.castLE}(hr)(\sigma i),\,\mathrm{Fin.castLE}(hn)(i)}.
$$

For each fixed permutation $\sigma$, the proof shows that this product is weighted homogeneous of degree $d$. Indeed, each factor $X$ is weighted homogeneous with its variable weight by `isWeightedHomogeneous_X`, and the product is weighted homogeneous with the sum of those weights by `IsWeightedHomogeneous.prod`. The sum of the row weights appearing in the product is

$$
\sum_{i:\mathrm{Fin}(s)}
\mathrm{Pi.single}(\mathrm{Fin.castLE}(hr)(\sigma i),1),
$$

which equals the function $d$ by the previous theorem `hwrow_sum_single_castLE` applied to $\sigma$. Therefore each permutation summand has degree $d$. Finally, `IsWeightedHomogeneous.sum` shows that the whole determinant sum is weighted homogeneous of degree $d$. The signs in the determinant expansion are integer scalar factors, handled by passing to the weighted homogeneous submodule and using closure under integer scalar multiplication.
