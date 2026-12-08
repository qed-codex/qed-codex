---
module: "src/Formalism/FockGram/FockGramProofs/FockPerm.lean"
declarations: ["Formalism.E.FockPermanent.bil", "Formalism.E.FockPermanent.bil_eq_of_subset", "Formalism.E.FockPermanent.bil_add_left", "Formalism.E.FockPermanent.bil_add_right", "Formalism.E.FockPermanent.deg1", "Formalism.E.FockPermanent.lin_repr", "Formalism.E.FockPermanent.pderiv_lin"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b794afce4997018c30adb98625c288811fe61aa058b221f140ba852fc54afbb3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 0, "verified": 7, "wrong": 0}
---

# Setting

The module is a noncomputable section. It opens `Finset`, `Matrix`, and `MvPolynomial`, and all declarations below lie in the nested namespace `Formalism.E.FockPermanent`. Throughout, $R$ and $\tau$ are universe-polymorphic types, with an implicit instance making $R$ a commutative ring. No type is forced to lie in `Type`; both $R$ and $\tau$ live in arbitrary universes. Polynomials are multivariate polynomials with variables indexed by $\tau$ and coefficients in $R$. For a polynomial $f$, write $f_m$ for the coefficient of the monomial with exponent vector $m:\tau\to_0\mathbb N$, and write $\operatorname{supp} f$ for the finite set of $m$ with $f_m\neq 0$. Write $\varepsilon_k$ for the finitely supported function $\tau\to\mathbb N$ that is $1$ at $k$ and $0$ elsewhere. $C(a)$ denotes the constant polynomial with value $a$, and $X_k$ denotes the variable polynomial indexed by $k$. A polynomial is homogeneous of degree $1$ when all its monomials have total degree $1$. The symbol `Formalism.A.mfact` is the reference natural number, cast to $R$ when it appears in an $R$-valued formula. The definition `bil` is noncomputable; several proofs use classical reasoning.

D1. `Formalism.E.FockPermanent.bil`

This is a noncomputable definition. Its implicit parameters are the type $R$, the type $\tau$, and the commutative-ring structure on $R$. Its explicit parameters are $f,g$, both multivariate polynomials over $R$ in variables $\tau$. It returns an element of $R$, defined by

$$
\operatorname{bil}(f,g)
=
\sum_{m\in \operatorname{supp} f}
f_m\, g_m\, \bigl(\texttt{Formalism.A.mfact}(m):R\bigr).
$$

Thus the sum is over the finite support of $f$ only, and each summand is the product of the coefficient of $f$ at $m$, the coefficient of $g$ at $m$, and the natural number `Formalism.A.mfact m` cast to $R$.

D2. `Formalism.E.FockPermanent.bil_eq_of_subset`

The implicit parameters are $R,\tau$, the commutative-ring instance, polynomials $f,g$, and a finite set

$$
S:\operatorname{Finset}(\tau\to_0\mathbb N).
$$

The explicit parameter is a proof $h$ that $\operatorname{supp} f\subseteq S$. The conclusion is

$$
\operatorname{bil}(f,g)
=
\sum_{m\in S}
f_m\, g_m\, \bigl(\texttt{Formalism.A.mfact}(m):R\bigr).
$$

The proof unfolds the definition of `bil` and applies `Finset.sum_subset` with the hypothesis $h$. For any $m\in S$ that is not in $\operatorname{supp} f$, the coefficient $f_m$ is zero, so the corresponding summand is zero. Therefore extending the summation set from $\operatorname{supp} f$ to $S$ does not change the sum.

D3. `Formalism.E.FockPermanent.bil_add_left`

The implicit parameters are $R,\tau$ and the commutative-ring instance. The explicit parameters are polynomials $f,f',g$. The theorem states

$$
\operatorname{bil}(f+f',g)
=
\operatorname{bil}(f,g)+\operatorname{bil}(f',g).
$$

The proof works classically and uses D2 three times with the finite set

$$
S=\operatorname{supp} f\cup \operatorname{supp} f'.
$$

The containment $\operatorname{supp}(f+f')\subseteq S$ is supplied by `support_add`; the containments $\operatorname{supp} f\subseteq S$ and $\operatorname{supp} f'\subseteq S$ are the two union inclusions. Thus all three sums are rewritten over the same finite set $S$. The sum of the two right-hand sums is combined into a single sum using the reverse direction of `Finset.sum_add_distrib`. For each $m\in S$, the coefficient identity for addition gives

$$
(f+f')_m=f_m+f'_m,
$$

and the summand identity follows by commutativity and distributivity in $R$ (the proof uses `ring`).

D4. `Formalism.E.FockPermanent.bil_add_right`

The implicit parameters are $R,\tau$ and the commutative-ring instance. The explicit parameters are polynomials $f,g,g'$. The theorem states

$$
\operatorname{bil}(f,g+g')
=
\operatorname{bil}(f,g)+\operatorname{bil}(f,g').
$$

The proof unfolds the definition of `bil` on all three occurrences. Since all sums are over the same finite set $\operatorname{supp} f$, the reverse direction of `Finset.sum_add_distrib` combines the two right-hand sums into one sum over $\operatorname{supp} f$. For each $m$, the coefficient identity

$$
(g+g')_m=g_m+g'_m
$$

is used, and the resulting equality of summands is closed by commutativity and distributivity in $R$ (the proof uses `ring`). This proof does not use D2.

D5. `Formalism.E.FockPermanent.deg1`

Only the type $\tau$ is relevant; the statement does not involve $R$ or the commutative-ring instance. The explicit parameters are an exponent vector $d:\tau\to_0\mathbb N$ and a proof $h$ that the total degree of $d$ is $1$. The conclusion is

$$
\exists k:\tau,\quad d=\varepsilon_k,
$$

i.e. there exists $k$ such that $d$ is the finitely supported function taking value $1$ at $k$ and $0$ elsewhere.

The proof uses the multiset `Finsupp.toMultiset d`, whose cardinality is the sum of the values of $d$. By `Finsupp.card_toMultiset` and `Finsupp.sum`, the hypothesis $d.\text{degree}=1$ gives that this multiset has cardinality $1$. Then `Multiset.card_eq_one` produces some $k$ such that `Finsupp.toMultiset d` is the singleton multiset $\{k\}$. Finally, using `Finsupp.toMultiset_toFinsupp`, one converts back from the multiset to the finitely supported function; evaluating the singleton gives $d=\varepsilon_k$.

D6. `Formalism.E.FockPermanent.lin_repr`

The implicit parameters are $R,\tau$ and the commutative-ring instance. The explicit parameters are a polynomial $x$ and a proof $hx$ that $x$ is homogeneous of degree $1$. The theorem states

$$
x
=
\sum_{k\in x.\mathrm{vars}}
C\bigl(x_{\varepsilon_k}\bigr)\, X_k,
$$

where $x.\mathrm{vars}$ is the finite set of variables occurring in $x$, and $x_{\varepsilon_k}$ is the coefficient of the monomial $X_k$ in $x$. Thus every homogeneous polynomial of degree $1$ is exactly the linear combination of the variables occurring in it, with coefficient at $X_k$ equal to the coefficient of that monomial in $x$.

The proof compares coefficients at an arbitrary exponent vector $n$. It rewrites the coefficient of the right-hand sum using `Finset.coeff_sum` and the coefficient identities `coeff_C_mul` and `coeff_X`. There are two cases.

If $x_n=0$, each summand on the right has zero coefficient: either the indicator for $n=\varepsilon_k$ is false, or, when $n=\varepsilon_k$, the coefficient $x_{\varepsilon_k}=x_n$ is zero. Hence the right-hand coefficient is zero.

If $x_n\neq 0$, homogeneity of $x$ implies $n$ must have total degree $1$; otherwise `IsHomogeneous.coeff_eq_zero` would force $x_n=0$. By D5, $n=\varepsilon_k$ for some $k$. Substituting this into the coefficient comparison, the sum over variables collapses to the single term indexed by $k$ using `Finset.sum_eq_single`. For $b\neq k$, the monomials $\varepsilon_b$ and $\varepsilon_k$ are distinct, so the coefficient of $X_b$ at $n$ is zero; distinctness follows from injectivity of `Finsupp.single` with nonzero value. Finally, $k$ belongs to $x.\mathrm{vars}$: the monomial $\varepsilon_k$ is in the support of $x$ because $x_{\varepsilon_k}=x_n\neq0$, and $k$ occurs in $\varepsilon_k$. Thus the remaining coefficient is exactly $x_n$. Hence all coefficients of both sides agree.

D7. `Formalism.E.FockPermanent.pderiv_lin`

The implicit parameters are $R,\tau$ and the commutative-ring instance. The explicit parameters are a polynomial $z$, a proof $hz$ that $z$ is homogeneous of degree $1$, and a variable index $k:\tau$. The theorem states

$$
\partial_k z
=
C\bigl(z_{\varepsilon_k}\bigr),
$$

where $\partial_k z$ is the formal partial derivative of $z$ with respect to the variable $k$, and $C(z_{\varepsilon_k})$ is the constant polynomial equal to the coefficient of the monomial $X_k$ in $z$.

The proof compares coefficients at an arbitrary exponent vector $m$. The coefficient formula for formal partial derivatives gives

$$
\operatorname{coeff}_m(\partial_k z)
=
(m(k)+1)\, z_{m+\varepsilon_k}.
$$

The coefficient of the constant polynomial $C(z_{\varepsilon_k})$ at $m$ is $z_{\varepsilon_k}$ when $m=0$, and is $0$ otherwise.

If $m=0$, the derivative coefficient is $(0+1)z_{\varepsilon_k}=z_{\varepsilon_k}$, matching the constant side.

If $m\neq0$, then the total degree of $m$ is nonzero, so the total degree of $m+\varepsilon_k$ is $\deg(m)+1$, which is not $1$. Since $z$ is homogeneous of degree $1$, `IsHomogeneous.coeff_eq_zero` gives $z_{m+\varepsilon_k}=0$. Hence the derivative coefficient is zero, matching the constant side. The proof uses `Finsupp.degree_single` for the degree of $\varepsilon_k$, `Finsupp.degree_eq_zero_iff` to relate nonzeroness of $m$ to nonzero total degree, and arithmetic (`omega`) to finish the degree comparison.
