---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockDiagBound.lean"
declarations: ["Formalism.GradedWeylDivisibility.ldiag_rowAct_diag_eq", "Formalism.GradedWeylDivisibility.ldiag_aeval_monomial", "Formalism.GradedWeylDivisibility.ldiag_coeff_rowAct_diag", "Formalism.GradedWeylDivisibility.ldiag_term", "Formalism.GradedWeylDivisibility.ldiag_term0", "Formalism.GradedWeylDivisibility.fockDiagBound_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "90a87cc09060cb535230d24c803bf63b0288a851a998765b9004e79dd58b0f63", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 0, "verified": 6, "wrong": 1}
---

# Setting

The file lies in a `noncomputable section`. It opens `MvPolynomial` and `Finset`, and works in the namespace `Formalism.GradedWeylDivisibility`. It opens `Formalism.REAL` only for the name `fockF`. There are no ambient variables or typeclass assumptions declared once for all; every declaration introduces its own natural numbers and functions. All index sets are finite types of the form `Fin r`, `Fin n`, or products of them. The coefficient field is $\mathbb C$, and real parameters are $\mathbb R$. All types used are small (`Type`); there are no universe-polymorphic parameters. In the statements, $C$ denotes the constant polynomial, $X$ a polynomial variable, $\operatorname{monomial}(u,c)$ the monomial with exponent vector $u$ and coefficient $c$, $\operatorname{coeff}_m$ the coefficient of exponent $m$, and `star` complex conjugation. The functions `rowAct`, `rowDeg`, `fockF`, `DomPow`, and `FockDiagBound` are as supplied in the reference material and are not redefined here.

D1. `Formalism.GradedWeylDivisibility.ldiag_rowAct_diag_eq`

Let $r,n\in\mathbb N$ and $t:\operatorname{Fin} r\to\mathbb C$. Consider the $\mathbb C$-algebra of polynomials in variables indexed by $\operatorname{Fin} r\times \operatorname{Fin} n$. Then the $\mathbb C$-algebra endomorphism

$$
\operatorname{rowAct}_{\mathbb C}(\operatorname{diag}(t))
$$

is equal to the algebra endomorphism determined by sending each variable $X_{(a,s)}$ to $C(t_a)X_{(a,s)}$. Equivalently,

$$
\operatorname{rowAct}_{\mathbb C}(\operatorname{diag}(t))
=
\operatorname{aeval}\bigl(v\mapsto C(t_{v_1})X_v\bigr),
$$

where $v=(v_1,v_2)\in \operatorname{Fin} r\times \operatorname{Fin} n$, and the equality is an equality of $\mathbb C$-algebra endomorphisms of $\mathbb C[X_{(a,s)}]$.

Proof: Unfold `rowAct`, whose variable image is

$$
v\mapsto \sum_{b:\operatorname{Fin} r} C(g_{v_1,b})X_{(b,v_2)}.
$$

For the diagonal matrix $g=\operatorname{diag}(t)$, only the term $b=v_1$ survives. The proof uses `Finset.sum_eq_single` at $b=v_1$: the diagonal entry gives $g_{v_1,v_1}=t_{v_1}$, and all off-diagonal entries vanish by `Matrix.diagonal_apply_ne`. Thus the variable image is $v\mapsto C(t_{v_1})X_v$, proving the equality of algebra homomorphisms.

D2. `Formalism.GradedWeylDivisibility.ldiag_prod_rowDeg`

Let $r,n\in\mathbb N$, let $t:\operatorname{Fin} r\to\mathbb C$, and let $u:\operatorname{Fin} r\times \operatorname{Fin} n\to_0\mathbb N$ be a finitely supported exponent vector. Then

$$
\prod_{v\in\operatorname{supp}(u)} t_{v_1}^{\,u(v)}
=
\prod_{a:\operatorname{Fin} r} t_a^{\operatorname{rowDeg}(u,a)}.
$$

In the left side, the product is the Finsupp product over the support of $u$, with factor $t_{v_1}^{u(v)}$ at $v$; equivalently it is $\prod_{v:\operatorname{Fin} r\times\operatorname{Fin} n} t_{v_1}^{u(v)}$, since omitted exponents are zero.

Proof: First rewrite the Finsupp product over the finite type $\operatorname{Fin} r\times\operatorname{Fin} n$, using the convention $t_{v_1}^0=1$. Then split the product over the product type by `Fintype.prod_prod_type`:

$$
\prod_{v=(a,s)} t_a^{u(a,s)}
=
\prod_{a:\operatorname{Fin} r}\prod_{s:\operatorname{Fin} n} t_a^{u(a,s)}.
$$

For each fixed $a$, use `Finset.prod_pow_eq_pow_sum`:

$$
\prod_{s:\operatorname{Fin} n} t_a^{u(a,s)}
=
t_a^{\sum_{s:\operatorname{Fin} n}u(a,s)}.
$$

The exponent is exactly `rowDeg u a`.

D3. `Formalism.GradedWeylDivisibility.ldiag_aeval_monomial`

Let $r,n\in\mathbb N$, $t:\operatorname{Fin} r\to\mathbb C$, $u:\operatorname{Fin} r\times\operatorname{Fin} n\to_0\mathbb N$, and $c\in\mathbb C$. Let

$$
\phi(v)=C(t_{v_1})X_v.
$$

Then

$$
\operatorname{aeval}(\phi)\bigl(\operatorname{monomial}(u,c)\bigr)
=
\operatorname{monomial}\!\left(u,\; c\prod_{a:\operatorname{Fin} r} t_a^{\operatorname{rowDeg}(u,a)}\right).
$$

Thus evaluating a monomial multiplies its coefficient by the row-weight product and leaves the exponent vector unchanged.

Proof: Use the standard formula `MvPolynomial.aeval_monomial` for evaluating a monomial, write the monomial as a constant times a product of powers of variables, and separate the constant and variable parts. The product of the scalar parts is

$$
\prod_{v} t_{v_1}^{u(v)}.
$$

By D2 this equals

$$
\prod_{a:\operatorname{Fin} r} t_a^{\operatorname{rowDeg}(u,a)}.
$$

The variable part remains the monomial with exponent $u$. The proof uses `monomial_eq`, `algebraMap_eq`, `C_mul`, distributivity of products and powers, and finally `ring` to rearrange the scalar coefficient.

D4. `Formalism.GradedWeylDivisibility.ldiag_coeff_rowAct_diag`

Let $r,n\in\mathbb N$, $t:\operatorname{Fin} r\to\mathbb C$, $f\in\mathbb C[X_{(a,s)}]$, and $m:\operatorname{Fin} r\times\operatorname{Fin} n\to_0\mathbb N$. Then

$$
\operatorname{coeff}_m\!\left(\operatorname{rowAct}_{\mathbb C}(\operatorname{diag}(t))(f)\right)
=
\operatorname{coeff}_m(f)\cdot
\prod_{a:\operatorname{Fin} r} t_a^{\operatorname{rowDeg}(m,a)}.
$$

In particular, applying the diagonal row action multiplies the coefficient of each monomial by a factor depending only on the row degrees of its exponent vector.

Proof: First replace `rowAct` on a diagonal matrix by the explicit `aeval` family from D1. Then prove the coefficient formula by induction on $f$ using `MvPolynomial.induction_on'`, which reduces to monomials and addition.

For a monomial $f=\operatorname{monomial}(u,c)$, use D3:

$$
\operatorname{aeval}(\phi)(\operatorname{monomial}(u,c))
=
\operatorname{monomial}\!\left(u,\; c\prod_a t_a^{\operatorname{rowDeg}(u,a)}\right).
$$

Now extract the coefficient of $m$. If $m=u$, both sides are $c\prod_a t_a^{\operatorname{rowDeg}(u,a)}$. If $m\ne u$, both coefficients vanish; the right side is $0$ times the product. For the additive step, use additivity of `rowAct` and of coefficient extraction, the two induction hypotheses, and distributivity.

D5. `Formalism.GradedWeylDivisibility.ldiag_term`

For every $z\in\mathbb C$, $w\in\mathbb R$, and $N\in\mathbb N$,

$$
z\,w\,\overline{z\,w}\,N
=
\iota_{\mathbb C}\!\left(\operatorname{normSq}(z)\,w^2\,N\right),
$$

where $w$ and $N$ are regarded as real numbers on the right, $\iota_{\mathbb C}$ is the real-to-complex coercion, and $\operatorname{normSq}(z)$ is the real number $z\bar z$.

Proof: The proof applies `Complex.ext` to prove equality by comparing real and imaginary parts. It uses that `star` on $\mathbb C$ is the same as `starRingEnd`, then simplifies the real and imaginary parts of multiplication, real casts, natural-number casts, conjugation, and `Complex.normSq`, and finishes both components by `ring`.

D6. `Formalism.GradedWeylDivisibility.ldiag_term0`

For every $z\in\mathbb C$ and $N\in\mathbb N$,

$$
z\,\bar z\,N
=
\iota_{\mathbb C}\!\left(\operatorname{normSq}(z)\,N\right),
$$

where again $N$ is regarded as a real number on the right and $\bar z$ is the complex conjugate of $z$.

Proof: This is the same calculation as D5 with the real factor $w$ omitted. The proof uses `Complex.ext`, rewrites `star` as `starRingEnd`, simplifies real and imaginary parts of multiplication, casts, conjugation, and `Complex.normSq`, and finishes with `ring`.

D7. `Formalism.GradedWeylDivisibility.fockDiagBound_of`

The theorem states the implication

$$
\operatorname{DomPow}\longrightarrow \operatorname{FockDiagBound}.
$$

Thus, given a proof $h$ of `DomPow`, it proves `FockDiagBound`.

Proof: Assume $h:\operatorname{DomPow}$. To prove `FockDiagBound`, let $r,n\in\mathbb N$, $t:\operatorname{Fin} r\to\mathbb R$, and $\lambda:\operatorname{Fin} r\to\mathbb N$. Assume $t_a\ge0$ for all $a$ and that $t$ is antitone. Let $f\in\mathbb C[X_{(a,s)}]$ and assume the two row-degree hypotheses appearing in `FockDiagBound`: for every $m\in\operatorname{supp}(f)$, the prefix sums of `rowDeg m` are bounded by the corresponding prefix sums of $\lambda$, and the total sums of `rowDeg m` and $\lambda$ are equal.

Put

$$
A=\operatorname{rowAct}_{\mathbb C}\!\left(\operatorname{diag}(t_{\mathbb C})\right)(f),
\qquad t_{\mathbb C}(a)=(t_a:\mathbb C).
$$

The goal is

$$
\Re \operatorname{fockF}(A,A)
\le
\left(\prod_{a:\operatorname{Fin} r} t_a^{2\lambda_a}\right)
\Re \operatorname{fockF}(f,f).
$$

First, by D4, for every exponent $m$,

$$
\operatorname{coeff}_m(A)
=
\operatorname{coeff}_m(f)\cdot
\iota_{\mathbb C}(P_m),
\qquad
P_m=\prod_{a:\operatorname{Fin} r} t_a^{\operatorname{rowDeg}(m,a)}\in\mathbb R.
$$

Because $t_a\ge0$, each $P_m\ge0$. If $m\notin\operatorname{supp}(f)$, then $\operatorname{coeff}_m(f)=0$, hence $\operatorname{coeff}_m(A)=0$. Therefore

$$
\operatorname{supp}(A)\subseteq \operatorname{supp}(f).
$$

Use `Formalism.REAL.fischerInner_eq_sum_of_subset` to rewrite $\operatorname{fockF}(A,A)$ as a sum over $\operatorname{supp}(f)$, using the support containment, and to rewrite $\operatorname{fockF}(f,f)$ as the sum over its own support. For each $m\in\operatorname{supp}(f)$, let

$$
N_m=\prod_{k\in\operatorname{supp}(m)} (m(k))! \in\mathbb N.
$$

Substituting the coefficient formula gives, for each $m$,

$$
\operatorname{coeff}_m(A)\overline{\operatorname{coeff}_m(A)}\,N_m
=
\operatorname{normSq}(\operatorname{coeff}_m(f))\,P_m^2\,N_m
$$

as a real number cast to $\mathbb C$, by D5 applied with $z=\operatorname{coeff}_m(f)$, $w=P_m$, $N=N_m$. Similarly, D6 gives

$$
\operatorname{coeff}_m(f)\overline{\operatorname{coeff}_m(f)}\,N_m
=
\operatorname{normSq}(\operatorname{coeff}_m(f))\,N_m.
$$

Taking real parts turns both sides into the corresponding real sums.

Next set

$$
q=\prod_{a:\operatorname{Fin} r} t_a^{\lambda_a}.
$$

The factor on the right satisfies

$$
\prod_{a:\operatorname{Fin} r} t_a^{2\lambda_a}
=
q^2.
$$

For each $m\in\operatorname{supp}(f)$, the prefix and total row-degree hypotheses allow the hypothesis $h:\operatorname{DomPow}$ to be applied with $\mu=\operatorname{rowDeg}(m)$ and $\lambda=\lambda$. It yields

$$
P_m=\prod_a t_a^{\operatorname{rowDeg}(m,a)}
\le
\prod_a t_a^{\lambda_a}
=q.
$$

The proof then uses the auxiliary real inequality

$$
c\,p^2\,N\le q^2\,(c\,N)
$$

whenever $c,N,p\in\mathbb R$ are nonnegative and $p\le q$. It is applied with

$$
c=\operatorname{normSq}(\operatorname{coeff}_m(f)),\qquad
p=P_m,\qquad
N=N_m.
$$

Here $c\ge0$, $N_m\ge0$, and $P_m\ge0$. Therefore each summand of $\Re\operatorname{fockF}(A,A)$ is bounded by the corresponding summand of

$$
q^2\,\Re\operatorname{fockF}(f,f).
$$

Finally, factor the constant $q^2$ out of the sum and apply `Finset.sum_le_sum` termwise. This proves the required inequality, hence `FockDiagBound`.
