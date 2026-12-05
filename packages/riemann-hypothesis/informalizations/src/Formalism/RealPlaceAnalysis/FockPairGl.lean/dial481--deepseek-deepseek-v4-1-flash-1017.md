---
module: "src/Formalism/RealPlaceAnalysis/FockPairGl.lean"
declarations: ["Formalism.REAL.sgnv"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "02032a9211334a6eeb816e3bca5f55bb7a0d059e1c76320158439335357d853f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 7, "verified": 1, "wrong": 3}
---

# Setting

The module is placed in the `noncomputable` section, so its declarations are noncomputable. It opens the `MvPolynomial` namespace and all declarations live in the namespace `Formalism.REAL`. There are no module-level variables or assumptions; every parameter is either attached to a declaration or universally quantified inside a proposition. The module contains only definitions, including definitions of propositions; there are no theorems or instances to prove.

The polynomial rings appearing below are multivariate polynomial rings over the complex numbers. In D1 the variable set is an arbitrary type `σ`; this `σ` is allowed to live in any universe. In D2–D11 the variable set is `Fin M × Fin n'`, so the polynomial ring lives in the ordinary universe `Type`. The type of ℂ-linear endomorphisms of a polynomial ring is denoted below by $\operatorname{End}_{\mathbb C}$. Multiplication in this endomorphism ring is composition, and sums, differences, and scalar multiplications are taken in that ring. The symbols `X (i,a)` denote the polynomial variable indexed by the pair $(i,a)$, and `pderiv (i,a)` denotes partial differentiation with respect to that variable.

The referenced declarations `Formalism.REAL.GlRel`, `Formalism.REAL.sgn`, and `Formalism.REAL.Cas` are used but not redefined here.

D1. `Formalism.REAL.fockF`

For an implicit type `σ` (any universe) and explicit complex multivariate polynomials $f,g$ in variables indexed by `σ`, the definition `fockF f g` is the complex number

$$
\sum_{m\in \operatorname{supp}(f)}
f_m\,\overline{g_m}\,
\left(\prod_{k\in \operatorname{supp}(m)} (m_k)!\right),
$$

where $f_m$ and $g_m$ are the coefficients of the monomial $m$ in $f$ and $g$, respectively, $\operatorname{supp}(f)$ is the finite set of monomials with nonzero coefficient in $f$, $m_k$ is the exponent of the variable $k$ in the monomial $m$, and $\operatorname{supp}(m)$ is the finite set of variables with nonzero exponent in $m$. The factorial product is a natural number, then cast to $\mathbb C$. The complex conjugate is applied only to $g_m$. The result is a complex number.

D2. `Formalism.REAL.sgnv`

For implicit natural numbers $M,n'$, explicit functions $\varepsilon:\mathrm{Fin}\,M\to \mathrm{Bool}$, $\varepsilon':\mathrm{Fin}\,n'\to \mathrm{Bool}$, and explicit indices $i:\mathrm{Fin}\,M$, $a:\mathrm{Fin}\,n'$, the definition `sgnv ε ε' i a` is a Boolean value. It is true exactly when $\varepsilon(i)=\varepsilon'(a)$ under Boolean equality, and false otherwise. It is a Boolean equality test, not a real-valued sign.

D3. `Formalism.REAL.bop`

For implicit $M,n'$, explicit $\varepsilon:\mathrm{Fin}\,M\to\mathrm{Bool}$, $\varepsilon':\mathrm{Fin}\,n'\to\mathrm{Bool}$, $i:\mathrm{Fin}\,M$, and $a:\mathrm{Fin}\,n'$, the definition `bop ε ε' i a` is a ℂ-linear endomorphism of the polynomial ring in variables indexed by $\mathrm{Fin}\,M\times\mathrm{Fin}\,n'$. If `sgnv ε ε' i a` is true, i.e. if $\varepsilon(i)=\varepsilon'(a)$, then it is the partial derivative with respect to the variable indexed by $(i,a)$, regarded as a ℂ-linear endomorphism. If `sgnv ε ε' i a` is false, then it is multiplication by the variable $X_{(i,a)}$, regarded as a ℂ-linear endomorphism.

D4. `Formalism.REAL.bpl`

For the same implicit and explicit parameters as in D3, the definition `bpl ε ε' i a` is a ℂ-linear endomorphism of the same polynomial ring. If `sgnv ε ε' i a` is true, i.e. if $\varepsilon(i)=\varepsilon'(a)$, then it is multiplication by the variable $X_{(i,a)}$. If `sgnv ε ε' i a` is false, then it is the negative of the partial derivative with respect to the variable indexed by $(i,a)$, regarded as a ℂ-linear endomorphism.

D5. `Formalism.REAL.Eg`

For implicit $M,n'$, explicit $\varepsilon:\mathrm{Fin}\,M\to\mathrm{Bool}$, $\varepsilon':\mathrm{Fin}\,n'\to\mathrm{Bool}$, and explicit $i,j:\mathrm{Fin}\,M$, the definition `Eg ε ε' i j` is the ℂ-linear endomorphism

$$
\sum_{a\in \mathrm{Fin}\,n'}
\bigl(\mathrm{bpl}_{\varepsilon,\varepsilon'}(i,a)\bigr)
\bigl(\mathrm{bop}_{\varepsilon,\varepsilon'}(j,a)\bigr),
$$

where the product is multiplication in the endomorphism ring, i.e. composition, in the order written. The sum is finite over all $a:\mathrm{Fin}\,n'$.

D6. `Formalism.REAL.Eg'`

For implicit $M,n'$, explicit $\varepsilon:\mathrm{Fin}\,M\to\mathrm{Bool}$, $\varepsilon':\mathrm{Fin}\,n'\to\mathrm{Bool}$, and explicit $a,b:\mathrm{Fin}\,n'$, the definition `Eg' ε ε' a b` is the ℂ-linear endomorphism

$$
-\sum_{i\in \mathrm{Fin}\,M}
\bigl(\mathrm{bpl}_{\varepsilon,\varepsilon'}(i,b)\bigr)
\bigl(\mathrm{bop}_{\varepsilon,\varepsilon'}(i,a)\bigr),
$$

where the product is endomorphism composition in the order written, and the minus sign applies to the whole sum.

D7. `Formalism.REAL.NN`

For implicit $M,n'$ and explicit $\varepsilon:\mathrm{Fin}\,M\to\mathrm{Bool}$, $\varepsilon':\mathrm{Fin}\,n'\to\mathrm{Bool}$, the definition `NN ε ε'` is the ℂ-linear endomorphism

$$
\sum_{i\in \mathrm{Fin}\,M} \mathrm{Eg}_{\varepsilon,\varepsilon'}(i,i).
$$

Thus it is the sum of the diagonal `Eg` endomorphisms over $i:\mathrm{Fin}\,M$.

D8. `Formalism.REAL.CCR`

The definition `CCR` is a proposition with no parameters. It asserts that for every choice of natural numbers $M,n'$, functions $\varepsilon:\mathrm{Fin}\,M\to\mathrm{Bool}$, $\varepsilon':\mathrm{Fin}\,n'\to\mathrm{Bool}$, indices $i,j:\mathrm{Fin}\,M$, and indices $a,b:\mathrm{Fin}\,n'$, all three of the following hold in the endomorphism ring:

1. The commutator relation

$$
\mathrm{bop}(i,a)\,\mathrm{bpl}(j,b)
-
\mathrm{bpl}(j,b)\,\mathrm{bop}(i,a)
=
\begin{cases}
1, & \text{if } i=j \text{ and } a=b,\\
0, & \text{otherwise},
\end{cases}
$$

where $1$ is the identity endomorphism and $0$ is the zero endomorphism.

2. All `bop` endomorphisms commute with each other:

$$
\mathrm{bop}(i,a)\,\mathrm{bop}(j,b)
=
\mathrm{bop}(j,b)\,\mathrm{bop}(i,a).
$$

3. All `bpl` endomorphisms commute with each other:

$$
\mathrm{bpl}(i,a)\,\mathrm{bpl}(j,b)
=
\mathrm{bpl}(j,b)\,\mathrm{bpl}(i,a).
$$

The parameters $\varepsilon,\varepsilon'$ are understood in all displayed endomorphisms.

D9. `Formalism.REAL.FockPairGl`

The definition `FockPairGl` is a proposition with no parameters. It asserts that for every choice of natural numbers $M,n'$ and functions $\varepsilon:\mathrm{Fin}\,M\to\mathrm{Bool}$, $\varepsilon':\mathrm{Fin}\,n'\to\mathrm{Bool}$, the following conjunction holds:

1. The referenced predicate `Formalism.REAL.GlRel` holds for the family $\mathrm{Eg}_{\varepsilon,\varepsilon'}$, viewed as a family indexed by $\mathrm{Fin}\,M\times\mathrm{Fin}\,M$.
2. The referenced predicate `Formalism.REAL.GlRel` holds for the family $\mathrm{Eg}'_{\varepsilon,\varepsilon'}$, viewed as a family indexed by $\mathrm{Fin}\,n'\times\mathrm{Fin}\,n'$.
3. For every $i,j:\mathrm{Fin}\,M$ and every $a,b:\mathrm{Fin}\,n'$,

$$
\mathrm{Eg}_{\varepsilon,\varepsilon'}(i,j)\,
\mathrm{Eg}'_{\varepsilon,\varepsilon'}(a,b)
=
\mathrm{Eg}'_{\varepsilon,\varepsilon'}(a,b)\,
\mathrm{Eg}_{\varepsilon,\varepsilon'}(i,j),
$$

where the products are taken in the endomorphism ring.

D10. `Formalism.REAL.FockAdj`

The definition `FockAdj` is a proposition with no parameters. It asserts that for every choice of natural numbers $M,n'$, functions $\varepsilon:\mathrm{Fin}\,M\to\mathrm{Bool}$, $\varepsilon':\mathrm{Fin}\,n'\to\mathrm{Bool}$, and polynomials $f,g$ in variables indexed by $\mathrm{Fin}\,M\times\mathrm{Fin}\,n'$, the following three statements hold.

1. For every $i:\mathrm{Fin}\,M$ and $a:\mathrm{Fin}\,n'$,

$$
\mathrm{fockF}\bigl(\mathrm{bop}_{\varepsilon,\varepsilon'}(i,a)f,\,g\bigr)
=
s_{i,a}\,
\mathrm{fockF}\bigl(f,\,\mathrm{bpl}_{\varepsilon,\varepsilon'}(i,a)g\bigr),
$$

where $s_{i,a}$ is the complex number $1$ if `sgnv ε ε' i a` is true and $-1$ if it is false.

2. For every $i,j:\mathrm{Fin}\,M$,

$$
\mathrm{fockF}\bigl(\mathrm{Eg}_{\varepsilon,\varepsilon'}(i,j)f,\,g\bigr)
=
\bigl(\mathrm{sgn}\,\varepsilon\,i\,j:\mathbb C\bigr)\,
\mathrm{fockF}\bigl(f,\,\mathrm{Eg}_{\varepsilon,\varepsilon'}(j,i)g\bigr),
$$

where the referenced real sign `Formalism.REAL.sgn ε i j` is cast to a complex number.

3. For every $a,b:\mathrm{Fin}\,n'$,

$$
\mathrm{fockF}\bigl(\mathrm{Eg}'_{\varepsilon,\varepsilon'}(a,b)f,\,g\bigr)
=
\bigl(\mathrm{sgn}\,\varepsilon'\,a\,b:\mathbb C\bigr)\,
\mathrm{fockF}\bigl(f,\,\mathrm{Eg}'_{\varepsilon,\varepsilon'}(b,a)g\bigr),
$$

where the referenced real sign `Formalism.REAL.sgn ε' a b` is cast to a complex number.

D11. `Formalism.REAL.FockCas`

The definition `FockCas` is a proposition with no parameters. It asserts that for every choice of natural numbers $M,n'$ and functions $\varepsilon:\mathrm{Fin}\,M\to\mathrm{Bool}$, $\varepsilon':\mathrm{Fin}\,n'\to\mathrm{Bool}$, the following two identities hold in the endomorphism ring.

1.

$$
\mathrm{NN}_{\varepsilon,\varepsilon'}
=
-\sum_{a\in \mathrm{Fin}\,n'}
\mathrm{Eg}'_{\varepsilon,\varepsilon'}(a,a).
$$

2.

$$
\mathrm{Cas}\bigl(\mathrm{Eg}_{\varepsilon,\varepsilon'}\bigr)
-
(M:\mathbb C)\bullet \mathrm{NN}_{\varepsilon,\varepsilon'}
=
\mathrm{Cas}\bigl(\mathrm{Eg}'_{\varepsilon,\varepsilon'}\bigr)
-
(n':\mathbb C)\bullet \mathrm{NN}_{\varepsilon,\varepsilon'},
$$

where `Formalism.REAL.Cas` is the referenced Casimir-type sum, the natural numbers $M$ and $n'$ are cast to complex scalars, and $\bullet$ denotes scalar multiplication of the endomorphism ring by complex numbers.
