---
module: "src/Formalism/FockGram/StatementFock.lean"
declarations: ["Formalism.E.fock", "Formalism.E.symMono", "Formalism.E.symFact", "Formalism.E.symPow", "Formalism.E.symGram", "Formalism.E.FockBridge"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a50e0b06ed858d8aa64291e2bff604a220a078b98a6d9bed2458373e1f532061", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 15, "undecided": 9, "verified": 6, "wrong": 0}
---

# Setting

This module is in the namespace `Formalism.E` and inside a `noncomputable section`, so all definitions listed below are noncomputable. It opens `Finset`, `Matrix`, and `MvPolynomial`, so sums/products over finite sets and the usual matrix and multivariate-polynomial notation are available.

For D1–D6, all type parameters are universe-polymorphic. For D7–D15, every type variable explicitly quantified inside the proposition is an ordinary small type, i.e. it lies in `Type` (Type 0), not in an arbitrary universe. The fixed coefficient types `ℤ` and `GaussianInt` are small types. The reference declarations `Formalism.A.mfact`, `Formalism.A.fockZ`, and `Formalism.A.fockG` are used as in the reference material and are not redefined here.

## D1. `Formalism.E.fock`

`Formalism.E.fock` is a noncomputable definition. It has implicit type parameters $R$ and $\tau$, both universe-polymorphic, with instance assumptions `CommRing R` and `StarRing R`. It takes explicit arguments $f,g:\operatorname{MvPolynomial}\tau R$. It returns an element of $R$, defined by

$$
\operatorname{fock}(f,g)
=
\sum_{m\in \operatorname{supp}(f)}
f_m \,\star(g_m)\,(\operatorname{mfact}(m):R),
$$

where $f_m$ and $g_m$ are the coefficients of $f$ and $g$ at the exponent vector $m:\tau\to_0\mathbb N$, $\star$ is the star operation on $R$, and `Formalism.A.mfact m` is the reference natural number cast to $R$.

## D2. `Formalism.E.fockGram`

`Formalism.E.fockGram` is a noncomputable definition. It has implicit type parameters $R,\tau,\iota$, all universe-polymorphic, with instance assumptions `CommRing R` and `StarRing R`. It takes an explicit argument $v:\iota\to\operatorname{MvPolynomial}\tau R$. It returns the matrix of type $\operatorname{Matrix}\iota\iota R$ whose $(i,j)$-entry is

$$
\operatorname{fock}(v_i,v_j).
$$

## D3. `Formalism.E.symMono`

`Formalism.E.symMono` is a noncomputable definition. It has implicit type parameters $R,\sigma,\tau$, all universe-polymorphic, with instance assumption `CommRing R`. It also has an implicit natural number $a:\mathbb N$. It takes explicit arguments

$$
e:\sigma\to\operatorname{MvPolynomial}\tau R,
\qquad
s:\operatorname{Sym}\sigma a.
$$

It returns the polynomial

$$
\prod_{x\in \operatorname{multiset}(s)} e(x),
$$

i.e. the product in $\operatorname{MvPolynomial}\tau R$ of the polynomials $e(x)$ over the multiset underlying the symmetric-power element $s$. For the empty multiset the product is $1$.

## D4. `Formalism.E.symFact`

`Formalism.E.symFact` is a noncomputable definition. It has an implicit universe-polymorphic type parameter $\sigma$, an instance assumption `DecidableEq σ`, and an implicit natural number $a:\mathbb N$. It takes an explicit argument $s:\operatorname{Sym}\sigma a$. It returns the natural number

$$
\operatorname{symFact}(s)
=
\operatorname{mfact}\bigl(\operatorname{Multiset.toFinsupp}(s)\bigr),
$$

where $s$ is regarded as a multiset of cardinality $a$, and `Multiset.toFinsupp` sends it to its multiplicity function $\sigma\to_0\mathbb N$. Equivalently, this is the product over $x:\sigma$ of the factorial of the multiplicity of $x$ in $s$.

## D5. `Formalism.E.symPow`

`Formalism.E.symPow` is a noncomputable definition. It has implicit type parameters $R,\sigma$, both universe-polymorphic, with instance assumptions `CommRing R`, `Fintype σ`, and `DecidableEq σ`. It takes explicit arguments $a:\mathbb N$ and $A:\operatorname{Matrix}\sigma\sigma R$. It returns a matrix indexed by $\operatorname{Sym}\sigma a$ on both sides, with entries in $R$. For $s,t:\operatorname{Sym}\sigma a$, the $(s,t)$-entry is the coefficient of the monomial whose exponent vector is $\operatorname{Multiset.toFinsupp}(t)$ in the polynomial

$$
\prod_{i\in \operatorname{multiset}(s)}
\left(\sum_{j\in \sigma} A_{ij} X_j\right),
$$

where $X_j$ are the polynomial variables and $A_{ij}$ are regarded as constant coefficients. Thus the product is over the multiset $s$, and the coefficient is taken at the exponent vector represented by the multiset $t$.

## D6. `Formalism.E.symGram`

`Formalism.E.symGram` is a noncomputable definition. It has the same implicit type parameters and instance assumptions as `symPow`: $R,\sigma$ universe-polymorphic, `CommRing R`, `Fintype σ`, and `DecidableEq σ`. It takes explicit arguments $a:\mathbb N$ and $G:\operatorname{Matrix}\sigma\sigma R$. It returns the matrix indexed by $\operatorname{Sym}\sigma a$ defined by

$$
\operatorname{symGram}(a,G)
=
\operatorname{symPow}(a,G)\cdot D,
$$

where $D$ is the diagonal matrix with diagonal entry

$$
D_{t,t}=(\operatorname{symFact}(t):R).
$$

Equivalently, its $(s,t)$-entry is

$$
\operatorname{symPow}(a,G)_{s,t}\cdot(\operatorname{symFact}(t):R).
$$

## D7. `Formalism.E.FockSesq`

`Formalism.E.FockSesq` is a definition of a proposition. It has no explicit parameters; all variables are bound inside. It states: for every small type $R$ with `CommRing R` and `StarRing R`, and every small type $\tau$, there exists a map

$$
B:\operatorname{MvPolynomial}\tau R
\to_{R}
\bigl(\operatorname{MvPolynomial}\tau R \to_{\star R} R\bigr),
$$

i.e. $B$ is $R$-linear in its first argument and each $B(f)$ is a star-linear (conjugate-linear) map in its second argument, such that for all $f,g:\operatorname{MvPolynomial}\tau R$,

$$
B(f)(g)=\operatorname{fock}(f,g).
$$

## D8. `Formalism.E.FockHerm`

`Formalism.E.FockHerm` is a definition of a proposition. It has no explicit parameters. It states: for every small type $R$ with `CommRing R` and `StarRing R`, every small type $\tau$, and all $f,g:\operatorname{MvPolynomial}\tau R$,

$$
\star\bigl(\operatorname{fock}(f,g)\bigr)
=
\operatorname{fock}(g,f).
$$

## D9. `Formalism.E.FockBridge`

`Formalism.E.FockBridge` is a definition of a proposition. It has no explicit parameters. It is the conjunction of two statements:

1. For every small type $\tau$ and all $f,g:\operatorname{MvPolynomial}\tau\mathbb Z$,
   

$$
\texttt{Formalism.A.fockZ}(f,g)=\operatorname{fock}(f,g).
$$

2. For every small type $\tau$ and all $f,g:\operatorname{MvPolynomial}\tau\,\texttt{GaussianInt}$,
   

$$
\texttt{Formalism.A.fockG}(f,g)=\operatorname{fock}(f,g).
$$

## D10. `Formalism.E.FockPerm`

`Formalism.E.FockPerm` is a definition of a proposition. It has no explicit parameters. It states: for every small type $R$ with `CommRing R` and `StarRing R`, every small type $\tau$, every $a:\mathbb N$, and every pair of families

$$
x,y:\operatorname{Fin} a\to\operatorname{MvPolynomial}\tau R,
$$

if every $x_s$ is homogeneous of degree $1$ and every $y_t$ is homogeneous of degree $1$, then

$$
\operatorname{fock}\left(\prod_{s:\operatorname{Fin} a}x_s,\,
\prod_{t:\operatorname{Fin} a}y_t\right)
=
\operatorname{permanent}\bigl(M\bigr),
$$

where $M$ is the $\operatorname{Fin} a$-indexed square matrix with entries

$$
M_{s,t}=\operatorname{fock}(x_s,y_t).
$$

## D11. `Formalism.E.FockGramSym`

`Formalism.E.FockGramSym` is a definition of a proposition. It has no explicit parameters. It states: for every small type $R$ with `CommRing R` and `StarRing R`, every small type $\sigma$ with `Fintype σ` and `DecidableEq σ`, every small type $\tau$, every $a:\mathbb N$, and every family

$$
e:\sigma\to\operatorname{MvPolynomial}\tau R,
$$

if every $e_i$ is homogeneous of degree $1$, then

$$
\operatorname{fockGram}\bigl(\operatorname{symMono}(e)\bigr)
=
\operatorname{symGram}\bigl(a,\operatorname{fockGram}(e)\bigr).
$$

Here the left side is a matrix indexed by $\operatorname{Sym}\sigma a$, using the function $s\mapsto\operatorname{symMono}(e,s)$, and the right side is the symmetric Gram matrix built from the $\sigma\times\sigma$ matrix $\operatorname{fockGram}(e)$.

## D12. `Formalism.E.DetSymPow`

`Formalism.E.DetSymPow` is a definition of a proposition. It has no explicit parameters. It states: for every small type $R$ with `CommRing R`, every small type $\sigma$ with `Fintype σ` and `DecidableEq σ`, every $a:\mathbb N$, and every matrix $A:\operatorname{Matrix}\sigma\sigma R$,

$$
\det\bigl(\operatorname{symPow}(a,A)\bigr)
=
\det(A)^{\binom{\operatorname{card}\sigma+a-1}{\operatorname{card}\sigma}},
$$

where the binomial coefficient is the natural number

$$
(\operatorname{card}\sigma+a-1)\operatorname{choose}(\operatorname{card}\sigma).
$$

## D13. `Formalism.E.DetSymGram`

`Formalism.E.DetSymGram` is a definition of a proposition. It has no explicit parameters. It states: for every small type $R$ with `CommRing R`, every small type $\sigma$ with `Fintype σ` and `DecidableEq σ`, every $a:\mathbb N$, and every matrix $G:\operatorname{Matrix}\sigma\sigma R$,

$$
\det\bigl(\operatorname{symGram}(a,G)\bigr)
=
\det(G)^{\binom{\operatorname{card}\sigma+a-1}{\operatorname{card}\sigma}}
\cdot
\prod_{t:\operatorname{Sym}\sigma a}(\operatorname{symFact}(t):R).
$$

## D14. `Formalism.E.DetFockSym`

`Formalism.E.DetFockSym` is a definition of a proposition. It has no explicit parameters. It states: for every small type $R$ with `CommRing R` and `StarRing R`, every small type $\sigma$ with `Fintype σ` and `DecidableEq σ`, every small type $\tau$, every $a:\mathbb N$, and every family

$$
e:\sigma\to\operatorname{MvPolynomial}\tau R,
$$

if every $e_i$ is homogeneous of degree $1$, then

$$
\det\bigl(\operatorname{fockGram}(\operatorname{symMono}(e))\bigr)
=
\det\bigl(\operatorname{fockGram}(e)\bigr)^{
\binom{\operatorname{card}\sigma+a-1}{\operatorname{card}\sigma}}
\cdot
\prod_{t:\operatorname{Sym}\sigma a}(\operatorname{symFact}(t):R).
$$

Here $\operatorname{symMono}(e)$ means the family $s\mapsto\operatorname{symMono}(e,s)$ indexed by $\operatorname{Sym}\sigma a$.

## D15. `Formalism.E.FockStd`

`Formalism.E.FockStd` is a definition of a proposition. It has no explicit parameters. It states: for every small type $R$ with `CommRing R` and `StarRing R`, every small type $\sigma$ with `Fintype σ` and `DecidableEq σ`, and every $a:\mathbb N$, the following two statements hold, where $X:\sigma\to\operatorname{MvPolynomial}\sigma R$ is the variable family $i\mapsto X_i$:

1. The matrix
   

$$
\operatorname{fockGram}\bigl(\operatorname{symMono}(X)\bigr),
$$

   indexed by $\operatorname{Sym}\sigma a$, is the diagonal matrix with diagonal entries
   

$$
t\mapsto(\operatorname{symFact}(t):R).
$$

2. The determinant of that same matrix is
   

$$
\prod_{t:\operatorname{Sym}\sigma a}(\operatorname{symFact}(t):R).
$$
