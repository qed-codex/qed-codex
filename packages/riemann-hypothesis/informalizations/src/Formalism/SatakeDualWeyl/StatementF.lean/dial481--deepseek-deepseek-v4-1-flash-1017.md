---
module: "src/Formalism/SatakeDualWeyl/StatementF.lean"
declarations: ["Formalism.UG.ordL", "Formalism.UG.antiJ", "Formalism.UG.GU", "Formalism.UG.IsBorelU", "Formalism.UG.IsUnipU", "Formalism.UG.tMat", "Formalism.UG.chiDeltaU"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "281714c21469936491cb847c1e3d71aed7a822f7995b8d5e49506cd52d67689d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 17, "undecided": 5, "verified": 7, "wrong": 5}
---

# Setting

The module is inside a `noncomputable section` and the namespace `Formalism.UG`. All declarations below are noncomputable.

The ambient variables are

$$
\{L:\mathrm{Type}\}\quad [\mathrm{Field}\ L]\quad [\mathrm{Valued}\ L\ (\mathrm{WithZero}\ (\mathrm{Multiplicative}\ \mathbb Z))].
$$

Here $L$ is exactly `Type`, not a universe-polymorphic type. The valuation map is written $v$ or `Valued.v`; its value group is the multiplicative monoid with zero $\mathrm{WithZero}(\mathrm{Multiplicative}\ \mathbb Z)$. The declarations `intL` and `antiJ` take an explicit type parameter $L$ which shadows the ambient $L$.

The closed propositions D13–D17 do not use the ambient $L$; they quantify their own field type $L:\mathrm{Type}$ and, in D14, a coefficient type $k:\mathrm{Type}$. All type quantifiers in those propositions are exactly `Type`.

There are no theorem or instance declarations in this module; every listed declaration is a definition or abbreviation. The definition `SatU` uses classical logic locally (`open Classical in`) to decide the existential condition inside an `if`.

---

## D1. `Formalism.UG.ordL`

Parameters: the ambient type $L$ is implicit, with its field and valuation assumptions; the argument $x:L$ is explicit.

It defines a function $L\to\mathbb Z$. For $x:L$, if $v(x)=0$, then `ordL x` is $0$. Otherwise, using the proof $h:v(x)\ne 0$, it is

$$
-\operatorname{Multiplicative.toAdd}(\operatorname{WithZero.unzero}(h)).
$$

Thus it is the negative additive valuation exponent when the valuation is nonzero.

---

## D2. `Formalism.UG.intL`

Parameters: $L:\mathrm{Type}$ is explicit and shadows the ambient $L$; the assumptions $[\mathrm{Field}\ L]$ and $[\mathrm{Valued}\ L\ (\mathrm{WithZero}\ (\mathrm{Multiplicative}\ \mathbb Z))]$ are implicit.

It returns a subring of $L$, namely the integer subring of the valuation:

$$
(\operatorname{Valued.v}).\mathrm{integer}.
$$

---

## D3. `Formalism.UG.IsUnramInv`

Parameters: the ambient $L$ is implicit with field and valuation assumptions; the arguments $\varpi:L$, $\sigma:L\to^+ L$, and $q:\mathbb N$ are explicit. It returns a proposition.

Let $v=\operatorname{Valued.v}$. The proposition is the conjunction, in this order, of:

1. for every $x:L$, $\sigma(\sigma(x))=x$;
2. for every $x:L$, $v(\sigma(x))=v(x)$;
3. $\sigma(\varpi)=\varpi$;
4. $v(\varpi)$ is the element of $\mathrm{WithZero}(\mathrm{Multiplicative}\ \mathbb Z)$ corresponding to $\operatorname{Multiplicative.ofAdd}(-1)$;
5. there exists $x\in \operatorname{intL}(L)$ such that $v(\sigma(x)-x)=1$;
6. $2\le q$;
7. the natural-number cardinality of the quotient of $(v).\mathrm{integer}$ by the maximal ideal of $(v).\mathrm{valuationSubring}$ equals $q^2$.

---

## D4. `Formalism.UG.antiJ`

Parameters: $L:\mathrm{Type}$ is explicit with assumption $[\mathrm{Field}\ L]$; $n:\mathbb N$ is explicit. No valuation assumption is used.

It returns the matrix $J\in M_n(L)$ indexed by $\mathrm{Fin}\,n$, with entry

$$
J_{ij}=
\begin{cases}
1,& i+j+1=n,\\
0,& \text{otherwise},
\end{cases}
$$

where $i,j$ are interpreted by their natural values. This is the anti-diagonal matrix.

---

## D5. `Formalism.UG.GU`

Parameters: the ambient $L$ is implicit with its field assumption; the valuation assumption is not used. The arguments $\sigma:L\to^+ L$ and $n:\mathbb N$ are explicit.

This is an abbreviation returning a subgroup of $\mathrm{GL}(\mathrm{Fin}\,n,L)$:

$$
\mathrm{GU}(\sigma,n):=\operatorname{UJ}(\sigma,\operatorname{antiJ}(L,n)).
$$

It is definitionally equal to this `UJ` subgroup.

---

## D6. `Formalism.UG.KU`

Parameters: the ambient $L$ is implicit with field and valuation assumptions; $\sigma:L\to^+ L$ and $n:\mathbb N$ are explicit.

It returns a subgroup of `GU σ n`, defined as

$$
\left(\operatorname{intPts}((\operatorname{intL}(L)).\mathrm{subtype},\,\mathrm{GU}(\sigma,n))\right).\mathrm{subgroupOf}(\mathrm{GU}(\sigma,n)).
$$

Thus it consists of those elements of `GU σ n` whose underlying matrix lies in the integer-points subgroup obtained from the inclusion $\operatorname{intL}(L)\to L$.

---

## D7. `Formalism.UG.IsBorelU`

Parameters: the ambient $L$ is implicit with its field assumption; $\sigma:L\to^+ L$ and $n:\mathbb N$ are implicit; the argument $b:\mathrm{GU}(\sigma,n)$ is explicit. The valuation assumption is not used.

It is the proposition that for all $i,j:\mathrm{Fin}\,n$, if $j<i$, then the $(i,j)$-entry of the underlying matrix of $b$ in $\mathrm{GL}(\mathrm{Fin}\,n,L)$ is $0$. In other words, $b$ is lower triangular.

---

## D8. `Formalism.UG.IsUnipU`

Parameters: the ambient $L$ is implicit with its field assumption; $\sigma$ and $n$ are implicit; the argument $u:\mathrm{GU}(\sigma,n)$ is explicit.

It is the proposition

$$
\operatorname{IsBorelU}(u)
$$

and, for every $i:\mathrm{Fin}\,n$, the diagonal entry $(i,i)$ of the underlying matrix of $u$ is $1$. Thus $u$ is lower triangular with all diagonal entries equal to $1$.

---

## D9. `Formalism.UG.tMat`

Parameters: the ambient $L$ is implicit with its field assumption; the valuation assumption is not used. The arguments $\varpi:L$, $n:\mathbb N$, $m:\mathbb N$, and $a:\mathrm{Fin}\,m\to\mathbb Z$ are explicit.

It returns a diagonal matrix in $M_n(L)$. For an index $i:\mathrm{Fin}\,n$, let $i_0=i.\mathrm{val}$. The diagonal entry is defined as follows.

- If $i_0<m$, with proof $h:i_0<m$, the entry is
  

$$
\varpi^{a(\langle i_0,h\rangle)}.
$$

- Otherwise, if $n-m\le i_0$ and $n-1-i_0<m$, with proof $h'$ of that conjunction, the entry is
  

$$
\varpi^{-a(\langle n-1-i_0,h'.2\rangle)}.
$$

- Otherwise the entry is $1$.

All subtractions in the conditions are natural-number subtraction. Off-diagonal entries are $0$.

---

## D10. `Formalism.UG.chiDeltaU`

Parameters: the ambient $L$ is implicit with field and valuation assumptions; $\sigma:L\to^+ L$, $n:\mathbb N$, and $m:\mathbb N$ are implicit; $q:\mathbb N$, $\alpha:\mathrm{Fin}\,m\to\mathbb C$, and $b:\mathrm{GU}(\sigma,n)$ are explicit.

It returns a complex number, the product over $i:\mathrm{Fin}\,m$ of the following factor. Let $M(b)$ be the underlying matrix of $b$ in $\mathrm{GL}(\mathrm{Fin}\,n,L)$. If $i.\mathrm{val}<n$, with proof $h:i.\mathrm{val}<n$, the factor is

$$
\alpha_i^{\operatorname{ordL}(M(b)_{\langle i.\mathrm{val},h\rangle,\langle i.\mathrm{val},h\rangle})}
\cdot
q^{-\operatorname{ordL}(M(b)_{\langle i.\mathrm{val},h\rangle,\langle i.\mathrm{val},h\rangle})
\cdot ((n)-1-2i.\mathrm{val})},
$$

where $q$ is coerced to $\mathbb C$, and the exponents are integer exponents. If $i.\mathrm{val}\ge n$, the factor is $1$.

---

## D11. `Formalism.UG.SatU`

Parameters: the ambient $L$ is implicit with field and valuation assumptions; $\sigma$, $n$, and $m$ are implicit; $\varpi:L$, $q:\mathbb N$, $h:\mathrm{GU}(\sigma,n)\to\mathbb C$, and $\alpha:\mathrm{Fin}\,m\to\mathbb C$ are explicit.

This definition uses classical logic for the existential `if`. It is a finite-support sum over all $a:\mathrm{Fin}\,m\to\mathbb Z$. The summand is

$$
\left(\prod_{i:\mathrm{Fin}\,m}
\alpha_i^{a_i}\,
q^{-a_i((n)-1-2i)}
\right)
\cdot
\sum^{f}_{x:\mathrm{GU}(\sigma,n)/\mathrm{KU}(\sigma,n)}
\begin{cases}
h(x.\mathrm{out}), & \text{if the condition below holds},\\
0, & \text{otherwise},
\end{cases}
$$

where the second sum is also a finite-support sum over the quotient of `GU σ n` by `KU σ n`, and $x.\mathrm{out}$ is a chosen representative of the coset.

The condition is: there exists $u:\mathrm{GU}(\sigma,n)$ with `IsUnipU u`, and there exists $k\in \mathrm{KU}(\sigma,n)$, such that

$$
M(x.\mathrm{out})
=
\operatorname{tMat}(\varpi,n,m,a)\,
M(u)\,
M(k),
$$

where $M(-)$ denotes the underlying matrix in $\mathrm{GL}(\mathrm{Fin}\,n,L)$. If this condition holds, the inner summand is $h(x.\mathrm{out})$; otherwise it is $0$.

---

## D12. `Formalism.UG.IsSphericalU`

Parameters: the ambient $L$ is implicit with field and valuation assumptions; $\sigma$, $n$, and $m$ are implicit; $q:\mathbb N$, $\alpha:\mathrm{Fin}\,m\to\mathbb C$, and $\varphi:\mathrm{GU}(\sigma,n)\to\mathbb C$ are explicit.

It is the proposition that for all $b,g,k:\mathrm{GU}(\sigma,n)$, if `IsBorelU b` and $k\in \mathrm{KU}(\sigma,n)$, then

$$
\varphi(bgk)
=
\operatorname{chiDeltaU}(q,\alpha,b)\cdot \varphi(g),
$$

with multiplication in $\mathrm{GU}(\sigma,n)$ on the left and complex multiplication on the right.

---

## D13. `Formalism.UG.SphericalExistsU`

This is a closed proposition with no parameters.

For every type $L:\mathrm{Type}$ with $[\mathrm{Field}\ L]$, $[\mathrm{Valued}\ L\ (\mathrm{WithZero}\ (\mathrm{Multiplicative}\ \mathbb Z))]$, and $[\mathrm{CompleteSpace}\ L]$, for every $\varpi:L$, $\sigma:L\to^+ L$, and $q,n,m:\mathbb N$, if `IsUnramInv ϖ σ q`, $2m\le n$, and $n\le 2m+1$, then for every $\alpha:\mathrm{Fin}\,m\to\mathbb C$ such that $\alpha_i\ne 0$ for all $i$, there exists a function $\varphi:\mathrm{GU}(\sigma,n)\to\mathbb C$ such that:

1. `IsSphericalU q α φ`;
2. $\varphi(1)=1$, where $1$ is the identity of $\mathrm{GU}(\sigma,n)$;
3. for every $\psi:\mathrm{GU}(\sigma,n)\to\mathbb C$, if `IsSphericalU q α ψ`, then for all $g:\mathrm{GU}(\sigma,n)$,
   

$$
\psi(g)=\psi(1)\,\varphi(g).
$$

---

## D14. `Formalism.UG.HeckeCommU`

This is a closed proposition with no parameters.

For every type $L:\mathrm{Type}$ with $[\mathrm{Field}\ L]$, $[\mathrm{Valued}\ L\ (\mathrm{WithZero}\ (\mathrm{Multiplicative}\ \mathbb Z))]$, and $[\mathrm{CompleteSpace}\ L]$, for every $\varpi:L$, $\sigma:L\to^+ L$, $q,n:\mathbb N$, and every type $k:\mathrm{Type}$ with $[\mathrm{CommRing}\ k]$, if `IsUnramInv ϖ σ q`, then for all $f_1,f_2\in \operatorname{Hecke}(k,\mathrm{KU}(\sigma,n))$,

$$
\operatorname{conv}(\mathrm{KU}(\sigma,n),f_1,f_2)
=
\operatorname{conv}(\mathrm{KU}(\sigma,n),f_2,f_1)
$$

as functions $\mathrm{GU}(\sigma,n)\to k$.

---

## D15. `Formalism.UG.SatakeInert`

This is a closed proposition with no parameters.

For every type $L:\mathrm{Type}$ with $[\mathrm{Field}\ L]$, $[\mathrm{Valued}\ L\ (\mathrm{WithZero}\ (\mathrm{Multiplicative}\ \mathbb Z))]$, and $[\mathrm{CompleteSpace}\ L]$, for every $\varpi:L$, $\sigma:L\to^+ L$, and $q,n,m:\mathbb N$, if `IsUnramInv ϖ σ q`, $2m\le n$, and $n\le 2m+1$, then for every $\alpha:\mathrm{Fin}\,m\to\mathbb C$ with all $\alpha_i\ne 0$, for every $h\in \operatorname{Hecke}(\mathbb C,\mathrm{KU}(\sigma,n))$ and every $\varphi:\mathrm{GU}(\sigma,n)\to\mathbb C$, if `IsSphericalU q α φ`, then

$$
\operatorname{hAct}(\mathrm{KU}(\sigma,n),h,\varphi)
=
\operatorname{SatU}(\varpi,q,h,\alpha)\cdot \varphi
$$

as functions $\mathrm{GU}(\sigma,n)\to\mathbb C$, with pointwise scalar multiplication by the complex number $\operatorname{SatU}(\varpi,q,h,\alpha)$.

---

## D16. `Formalism.UG.SatWeyl`

This is a closed proposition with no parameters.

For every type $L:\mathrm{Type}$ with $[\mathrm{Field}\ L]$, $[\mathrm{Valued}\ L\ (\mathrm{WithZero}\ (\mathrm{Multiplicative}\ \mathbb Z))]$, and $[\mathrm{CompleteSpace}\ L]$, for every $\varpi:L$, $\sigma:L\to^+ L$, and $q,n,m:\mathbb N$, if `IsUnramInv ϖ σ q`, $2m\le n$, and $n\le 2m+1$, then for every $\alpha:\mathrm{Fin}\,m\to\mathbb C$ with all $\alpha_i\ne 0$, for every $h\in \operatorname{Hecke}(\mathbb C,\mathrm{KU}(\sigma,n))$, both of the following hold:

1. for every permutation $\pi$ of $\mathrm{Fin}\,m$,
   

$$
\operatorname{SatU}(\varpi,q,h,\alpha\circ\pi)
   =
   \operatorname{SatU}(\varpi,q,h,\alpha),
$$

   where $(\alpha\circ\pi)(i)=\alpha(\pi(i))$;
2. for every $i:\mathrm{Fin}\,m$,
   

$$
\operatorname{SatU}\bigl(\varpi,q,h,\text{the function obtained from }\alpha
   \text{ by replacing the }i\text{-th coordinate by }(\alpha_i)^{-1}\bigr)
   =
   \operatorname{SatU}(\varpi,q,h,\alpha).
$$

---

## D17. `Formalism.UG.SatMul`

This is a closed proposition with no parameters.

For every type $L:\mathrm{Type}$ with $[\mathrm{Field}\ L]$, $[\mathrm{Valued}\ L\ (\mathrm{WithZero}\ (\mathrm{Multiplicative}\ \mathbb Z))]$, and $[\mathrm{CompleteSpace}\ L]$, for every $\varpi:L$, $\sigma:L\to^+ L$, and $q,n,m:\mathbb N$, if `IsUnramInv ϖ σ q`, $2m\le n$, and $n\le 2m+1$, then for every $\alpha:\mathrm{Fin}\,m\to\mathbb C$ with all $\alpha_i\ne 0$, for all $h_1,h_2\in \operatorname{Hecke}(\mathbb C,\mathrm{KU}(\sigma,n))$,

$$
\operatorname{SatU}\bigl(\varpi,q,\operatorname{conv}(\mathrm{KU}(\sigma,n),h_1,h_2),\alpha\bigr)
=
\operatorname{SatU}(\varpi,q,h_1,\alpha)\,
\operatorname{SatU}(\varpi,q,h_2,\alpha).
$$

The equality is in $\mathbb C$.
