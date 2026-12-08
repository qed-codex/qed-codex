---
module: "src/Formalism/SmithDeterminants/StatementGram.lean"
declarations: ["Formalism.A.famZ", "Formalism.A.famG"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a222e960c9f653fd132af43d28821955d95b44ede44135f30fa279c55e8ee047", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 4, "verified": 2, "wrong": 5}
---

# Setting

The module is in the namespace `Formalism.A`, inside a `noncomputable` section. It opens `Finset` and the scoped notation `ComplexOrder`. The definitions are therefore presented as noncomputable Lean definitions.

For D1–D9, the type parameters are universe-polymorphic: `σ` and, when present, `ι` are arbitrary types in any universe (`Type*`). In D10 and D11, however, the quantified index type `ι` is required to lie in `Type` itself, not in an arbitrary universe. The type `Fin k` also lies in `Type`.

Throughout, `MvPolynomial σ R` denotes the multivariate polynomial ring with variables indexed by `σ` and coefficients in `R`. An element of `σ →₀ ℕ` is a finitely supported exponent vector. For a polynomial `f`, `f.support` is the finite set of exponent vectors with nonzero coefficient, and `f.coeff m` is the coefficient of the monomial with exponent vector `m`. The expression `monomial (α a) 1` denotes the monomial with exponent vector `α a` and coefficient `1`.

`GaussianInt` denotes the Gaussian integers. It has the conjugation operation `star`, the map `GaussianInt.toComplex` into the complex numbers, and real and imaginary part projections `.re` and `.im` to `ℤ`. The notation `padicValInt p z` denotes the `p`-adic valuation of an integer `z`, while `padicValNat p n` denotes the `p`-adic valuation of a natural number `n`. `Matrix.PosDef` denotes positive definiteness of a matrix over an ordered or complex base field, including the Hermitian condition in the complex case. `LinearIndependent R v` denotes linear independence of a family over the ring or semiring `R`.

---

## D1. `Formalism.A.mfact`

For an arbitrary type `σ` and an exponent vector `g : σ →₀ ℕ`, define

$$
\operatorname{mfact}(g)=\prod_{x\in \operatorname{supp}(g)} (g(x))! \in \mathbb{N}.
$$

The type parameter `σ` is implicit. The argument `g : σ →₀ ℕ` is explicit. Equivalently, since variables outside the support have exponent `0` and `0! = 1`, this is the product of factorials of the finitely many exponents of `g`. This is a definition; no proof is supplied.

---

## D2. `Formalism.A.fockZ`

For an arbitrary type `σ` and polynomials `f g : MvPolynomial σ ℤ`, define

$$
\operatorname{fockZ}(f,g)
=
\sum_{m\in \operatorname{supp}(f)}
f.\operatorname{coeff}(m)\; g.\operatorname{coeff}(m)\; (\operatorname{mfact}(m) : \mathbb{Z})
\in \mathbb{Z}.
$$

The type parameter `σ` is implicit. The arguments `f` and `g` are explicit. This is an integer-valued factorial-weighted pairing of the exponent-vector coefficients. This is a definition; no proof is supplied.

---

## D3. `Formalism.A.gramZ`

For arbitrary types `σ` and `ι`, and a family

$$
f : ι \to MvPolynomial σ ℤ,
$$

define the matrix

$$
\operatorname{gramZ}(f) : \operatorname{Matrix}(ι,ι,\mathbb{Z})
$$

by

$$
(\operatorname{gramZ}(f))_{a,b}
=
\operatorname{fockZ}(f(a),f(b)).
$$

The type parameters `σ` and `ι` are implicit. The family `f` is explicit. No finiteness assumptions on `ι` are made in this definition. This is a definition; no proof is supplied.

---

## D4. `Formalism.A.l1Z`

For an arbitrary type `σ` and a polynomial `f : MvPolynomial σ ℤ`, define

$$
\operatorname{l1Z}(f)
=
\sum_{m\in \operatorname{supp}(f)}
|f.\operatorname{coeff}(m)|
\in \mathbb{Z}.
$$

Here `|·|` is the absolute value on `ℤ`, so the sum is again an integer. The type parameter `σ` is implicit. The argument `f` is explicit. This is a definition; no proof is supplied.

---

## D5. `Formalism.A.famZ`

For arbitrary types `σ` and `ι`, a family

$$
E : ι \to MvPolynomial σ ℤ,
$$

a family of exponent vectors

$$
\alpha : ι \to (σ \to₀ \mathbb{N}),
$$

and an index `a : ι`, define

$$
\operatorname{famZ}(E,\alpha,a)
=
E(a)\cdot \operatorname{monomial}(\alpha(a),1)
\in MvPolynomial σ ℤ.
$$

Thus `famZ` multiplies the polynomial `E a` by the monomial with exponent vector `α a` and coefficient `1`. The type parameters `σ` and `ι` are implicit. The arguments `E`, `α`, and `a` are explicit. This is a definition; no proof is supplied.

---

## D6. `Formalism.A.fockG`

For an arbitrary type `σ` and polynomials

$$
f g : MvPolynomial σ \operatorname{GaussianInt},
$$

define

$$
\operatorname{fockG}(f,g)
=
\sum_{m\in \operatorname{supp}(f)}
f.\operatorname{coeff}(m)\;
\operatorname{star}(g.\operatorname{coeff}(m))\;
(\operatorname{mfact}(m) : \operatorname{GaussianInt})
\in \operatorname{GaussianInt}.
$$

Here `star` is the conjugation on the Gaussian integers. The type parameter `σ` is implicit. The arguments `f` and `g` are explicit. This is a Gaussian-integer-valued Hermitian factorial-weighted pairing. This is a definition; no proof is supplied.

---

## D7. `Formalism.A.gramG`

For arbitrary types `σ` and `ι`, and a family

$$
f : ι \to MvPolynomial σ \operatorname{GaussianInt},
$$

define the matrix

$$
\operatorname{gramG}(f) : \operatorname{Matrix}(ι,ι,\operatorname{GaussianInt})
$$

by

$$
(\operatorname{gramG}(f))_{a,b}
=
\operatorname{fockG}(f(a),f(b)).
$$

The type parameters `σ` and `ι` are implicit. The family `f` is explicit. No finiteness assumptions on `ι` are made in this definition. This is a definition; no proof is supplied.

---

## D8. `Formalism.A.l1G`

For an arbitrary type `σ` and a polynomial

$$
f : MvPolynomial σ \operatorname{GaussianInt},
$$

define

$$
\operatorname{l1G}(f)
=
\sum_{m\in \operatorname{supp}(f)}
\left\|\operatorname{GaussianInt.toComplex}(f.\operatorname{coeff}(m))\right\|
\in \mathbb{R}.
$$

Here `GaussianInt.toComplex` maps a Gaussian integer to a complex number, and the norm is the usual complex Euclidean norm. The type parameter `σ` is implicit. The argument `f` is explicit. This is a definition; no proof is supplied.

---

## D9. `Formalism.A.famG`

For arbitrary types `σ` and `ι`, a family

$$
E : ι \to MvPolynomial σ \operatorname{GaussianInt},
$$

a family of exponent vectors

$$
\alpha : ι \to (σ \to₀ \mathbb{N}),
$$

and an index `a : ι`, define

$$
\operatorname{famG}(E,\alpha,a)
=
E(a)\cdot \operatorname{monomial}(\alpha(a),1)
\in MvPolynomial σ \operatorname{GaussianInt}.
$$

Thus `famG` is the Gaussian-coefficient analogue of `famZ`. The type parameters `σ` and `ι` are implicit. The arguments `E`, `α`, and `a` are explicit. This is a definition; no proof is supplied.

---

## D10. `Formalism.A.GramZ`

`Formalism.A.GramZ` is a nullary definition whose value is a proposition. It states the following.

For every pair of natural numbers `k` and `s`, for every type `ι` in `Type` equipped with a `Fintype` instance and a `DecidableEq` instance, for every family

$$
E : ι \to MvPolynomial (\operatorname{Fin} k) \mathbb{Z},
$$

every function `e : ι → ℕ`, and every family

$$
\alpha : ι \to (\operatorname{Fin} k \to₀ \mathbb{N}),
$$

if the following hypotheses hold:

1. For every `a : ι`, the polynomial `E a` is homogeneous of degree `e a`.
2. For every `a : ι`,
   

$$
\operatorname{Finsupp.degree}(\alpha(a)) + e(a) = s,
$$

   where `Finsupp.degree` is the total degree of the exponent vector.
3. For every `a : ι`,
   

$$
\operatorname{l1Z}(E(a)) \le (k : \mathbb{Z})^{e(a)}.
$$

4. The family
   

$$
a \mapsto \operatorname{famZ}(E,\alpha,a)
$$

   is linearly independent over `ℤ`,

then the following conjunction holds, in this order:

1. For all `a b : ι`,
   

$$
(\operatorname{mfact}(\alpha(a)) : \mathbb{Z})
   \mid
   \operatorname{gramZ}(\operatorname{famZ}(E,\alpha))_{a,b}.
$$

2. The matrix obtained from
   

$$
\operatorname{gramZ}(\operatorname{famZ}(E,\alpha))
$$

   by casting every integer entry to a real number via the canonical map `ℤ → ℝ` is positive definite.
3. The integer determinant satisfies
   

$$
0 <
   \det(\operatorname{gramZ}(\operatorname{famZ}(E,\alpha))).
$$

4. The determinant is at most the product of the diagonal entries:
   

$$
\det(\operatorname{gramZ}(\operatorname{famZ}(E,\alpha)))
   \le
   \prod_{a\in ι}
   \operatorname{gramZ}(\operatorname{famZ}(E,\alpha))_{a,a}.
$$

5. For every `a : ι`,
   

$$
\operatorname{gramZ}(\operatorname{famZ}(E,\alpha))_{a,a}
   \le
   (\operatorname{mfact}(\alpha(a)) : \mathbb{Z})
   \cdot
   \bigl((k : \mathbb{Z})^2 \cdot s\bigr)^{e(a)}.
$$

6. The product of the factorials divides the determinant:
   

$$
\left(\prod_{a\in ι} (\operatorname{mfact}(\alpha(a)) : \mathbb{Z})\right)
   \mid
   \det(\operatorname{gramZ}(\operatorname{famZ}(E,\alpha))).
$$

7. With integer division,
   

$$
0 <
   \frac{
   \det(\operatorname{gramZ}(\operatorname{famZ}(E,\alpha)))
   }{
   \prod_{a\in ι} (\operatorname{mfact}(\alpha(a)) : \mathbb{Z})
   }.
$$

8. Still with integer division,
   

$$
\frac{
   \det(\operatorname{gramZ}(\operatorname{famZ}(E,\alpha)))
   }{
   \prod_{a\in ι} (\operatorname{mfact}(\alpha(a)) : \mathbb{Z})
   }
   \le
   \prod_{a\in ι}
   \bigl((k : \mathbb{Z})^2 \cdot s\bigr)^{e(a)}.
$$

9. For every natural prime `p`,
   

$$
(\operatorname{padicValInt} p
   \det(\operatorname{gramZ}(\operatorname{famZ}(E,\alpha))) : \mathbb{R})
   \le
   \sum_{a\in ι}
   \left(
   (\operatorname{padicValNat} p (\operatorname{mfact}(\alpha(a))) : \mathbb{R})
   +
   (e(a) : \mathbb{R})
   \cdot
   \frac{\log((k : \mathbb{R})^2 \cdot s)}{\log p}
   \right),
$$

   where `log` is the real logarithm.
10. For every `a : ι`,
    

$$
\operatorname{mfact}(\alpha(a)) \mid s!,
$$

    as a divisibility relation in the natural numbers.

This declaration is a definition of a proposition, not a theorem; no proof is supplied.

---

## D11. `Formalism.A.GramGauss`

`Formalism.A.GramGauss` is a nullary definition whose value is a proposition. It states the following.

For every pair of natural numbers `k` and `s`, for every type `ι` in `Type` equipped with a `Fintype` instance and a `DecidableEq` instance, for every family

$$
E : ι \to MvPolynomial (\operatorname{Fin} k) \operatorname{GaussianInt},
$$

every function `e : ι → ℕ`, and every family

$$
\alpha : ι \to (\operatorname{Fin} k \to₀ \mathbb{N}),
$$

if the following hypotheses hold:

1. For every `a : ι`, the polynomial `E a` is homogeneous of degree `e a`.
2. For every `a : ι`,
   

$$
\operatorname{Finsupp.degree}(\alpha(a)) + e(a) = s,
$$

   where `Finsupp.degree` is the total degree of the exponent vector.
3. For every `a : ι`,
   

$$
\operatorname{l1G}(E(a)) \le (k : \mathbb{R})^{e(a)}.
$$

4. The family
   

$$
a \mapsto \operatorname{famG}(E,\alpha,a)
$$

   is linearly independent over `GaussianInt`,

then the following conjunction holds, in this order:

1. For all `a b : ι`,
   

$$
(\operatorname{mfact}(\alpha(a)) : \operatorname{GaussianInt})
   \mid
   \operatorname{gramG}(\operatorname{famG}(E,\alpha))_{a,b}.
$$

2. The matrix obtained from
   

$$
\operatorname{gramG}(\operatorname{famG}(E,\alpha))
$$

   by applying `GaussianInt.toComplex` to every entry is positive definite over the complex numbers.
3. For every `a : ι`, the diagonal entry
   

$$
G_{a,a}
   :=
   \operatorname{gramG}(\operatorname{famG}(E,\alpha))_{a,a}
$$

   has imaginary part zero:
   

$$
\operatorname{im}(G_{a,a}) = 0,
$$

   and its real part satisfies
   

$$
\operatorname{re}(G_{a,a})
   \le
   (\operatorname{mfact}(\alpha(a)) : \mathbb{Z})
   \cdot
   \bigl((k : \mathbb{Z})^2 \cdot s\bigr)^{e(a)}.
$$

4. There exists an integer `N : ℤ` such that all of the following hold:
   - The determinant of the Gaussian-integer Gram matrix is the image of `N`:
     

$$
\det(\operatorname{gramG}(\operatorname{famG}(E,\alpha)))
     =
     (N : \operatorname{GaussianInt}).
$$

   - The integer `N` is positive:
     

$$
0 < N.
$$

   - The integer `N` is at most the product of the real parts of the diagonal entries:
     

$$
N
     \le
     \prod_{a\in ι}
     \operatorname{re}\left(
       \operatorname{gramG}(\operatorname{famG}(E,\alpha))_{a,a}
     \right).
$$

   - The product of factorials divides `N`:
     

$$
\left(\prod_{a\in ι} (\operatorname{mfact}(\alpha(a)) : \mathbb{Z})\right)
     \mid
     N.
$$

   - With integer division,
     

$$
0 <
     \frac{
       N
     }{
       \prod_{a\in ι} (\operatorname{mfact}(\alpha(a)) : \mathbb{Z})
     }.
$$

   - Still with integer division,
     

$$
\frac{
       N
     }{
       \prod_{a\in ι} (\operatorname{mfact}(\alpha(a)) : \mathbb{Z})
     }
     \le
     \prod_{a\in ι}
     \bigl((k : \mathbb{Z})^2 \cdot s\bigr)^{e(a)}.
$$

   - For every natural prime `p`,
     

$$
(\operatorname{padicValInt} p N : \mathbb{R})
     \le
     \sum_{a\in ι}
     \left(
     (\operatorname{padicValNat} p (\operatorname{mfact}(\alpha(a))) : \mathbb{R})
     +
     (e(a) : \mathbb{R})
     \cdot
     \frac{\log((k : \mathbb{R})^2 \cdot s)}{\log p}
     \right),
$$

     where `log` is the real logarithm.

This declaration is a definition of a proposition, not a theorem; no proof is supplied.
