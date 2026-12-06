---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LNondomLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.nd_weight_apply"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8a36468f2dc111c1d5efebc35621580838c9ebd584080e88305e47593c7c926b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 6, "verified": 1, "wrong": 3}
---

# Setting

The module is in the namespace `Formalism.GradedWeylDivisibility`, opens `MvPolynomial`, and lies in a `noncomputable` section. Throughout, $R$ is a commutative ring in an arbitrary universe, $r$ and $n$ are natural numbers, and the ambient polynomial ring is the multivariate polynomial ring over $R$ with variables indexed by $\mathrm{Fin}(r)\times \mathrm{Fin}(n)$. For a pair $v=(a,t)$, write $X_v=X_{(a,t)}$ for the corresponding variable. All derivations below are $R$-linear derivations from this polynomial ring to itself. No type is restricted to lie in `Type` rather than an arbitrary universe, except that $R$ is allowed to be in any universe.

The declarations occur in a section named `NonDom`, but that is not part of their full names. In D1–D3, the parameters $R,r,n$ are explicit, with the commutative-ring assumption implicit. In D4–D10, $R,r,n$ are implicit ambient section variables with the same commutative-ring assumption; additional assumptions are stated locally.

## D1. `Formalism.GradedWeylDivisibility.ndEul`

For an explicit commutative ring $R$, natural numbers $r,n$, and an explicit index $s:\mathrm{Fin}(n)$, this defines an $R$-linear derivation

$$
E_s=\mathrm{ndEul}(R,r,n,s):
\mathrm{MvPolynomial}(\mathrm{Fin}(r)\times\mathrm{Fin}(n),R)
\to
\mathrm{MvPolynomial}(\mathrm{Fin}(r)\times\mathrm{Fin}(n),R).
$$

On each variable $X_{(a,t)}$, it is specified by

$$
E_s(X_{(a,t)}) = \operatorname{colW}(r,n,(a,t),s)\cdot X_{(a,t)},
$$

where the scalar is a natural-number multiple and `colW` is the reference-defined column weight. The derivation is extended uniquely from these values on variables by $R$-linearity and the Leibniz rule. Equivalently, using the reference definition of `colW`, variables in column $s$ are sent to themselves and variables in other columns are sent to $0$.

## D2. `Formalism.GradedWeylDivisibility.ndE`

For an explicit commutative ring $R$, natural numbers $r,n$, and explicit indices $l,j:\mathrm{Fin}(n)$, this defines an $R$-linear derivation

$$
E_{l,j}=\mathrm{ndE}(R,r,n,l,j):
\mathrm{MvPolynomial}(\mathrm{Fin}(r)\times\mathrm{Fin}(n),R)
\to
\mathrm{MvPolynomial}(\mathrm{Fin}(r)\times\mathrm{Fin}(n),R).
$$

On variables it is specified by

$$
E_{l,j}(X_{(a,t)}) =
\begin{cases}
X_{(a,l)}, & t=j,\\
0, & t\neq j.
\end{cases}
$$

It is extended from these variable values by $R$-linearity and the Leibniz rule.

## D3. `Formalism.GradedWeylDivisibility.ndF`

For an explicit commutative ring $R$, natural numbers $r,n$, and explicit indices $l,j:\mathrm{Fin}(n)$, this defines an $R$-linear derivation

$$
F_{l,j}=\mathrm{ndF}(R,r,n,l,j):
\mathrm{MvPolynomial}(\mathrm{Fin}(r)\times\mathrm{Fin}(n),R)
\to
\mathrm{MvPolynomial}(\mathrm{Fin}(r)\times\mathrm{Fin}(n),R).
$$

On variables it is specified by

$$
F_{l,j}(X_{(a,t)}) =
\begin{cases}
X_{(a,j)}, & t=l,\\
0, & t\neq l.
\end{cases}
$$

It is extended from these variable values by $R$-linearity and the Leibniz rule.

## D4. `Formalism.GradedWeylDivisibility.nd_weight_apply`

Let $s:\mathrm{Fin}(n)$ and let $m:\mathrm{Fin}(r)\times\mathrm{Fin}(n)\to_0\mathbb N$ be a finitely supported exponent vector. Then

$$
\operatorname{Finsupp.weight}\bigl(v\mapsto \operatorname{colW}(r,n,v,s),\,m\bigr)
=
\bigl(\operatorname{Finsupp.weight}(\operatorname{colW}(r,n),m)\bigr)(s).
$$

The right-hand side is the $s$-th coordinate of a function $\mathrm{Fin}(n)\to\mathbb N$.

The proof unfolds the definition of `Finsupp.weight` and the finite sum. Both sides become the same sum over variables $v$, using that evaluation at $s$ commutes with finite sums. No earlier declaration of this module is used.

## D5. `Formalism.GradedWeylDivisibility.ndEul_coeff`

Let $s:\mathrm{Fin}(n)$, let $g$ be a polynomial in $\mathrm{MvPolynomial}(\mathrm{Fin}(r)\times\mathrm{Fin}(n),R)$, and let $m:\mathrm{Fin}(r)\times\mathrm{Fin}(n)\to_0\mathbb N$. Then

$$
\operatorname{coeff}_m\bigl(\mathrm{ndEul}(R,r,n,s)(g)\bigr)
=
\left(\operatorname{Finsupp.weight}(v\mapsto \operatorname{colW}(r,n,v,s),m):R\right)\,
\operatorname{coeff}_m(g).
$$

Here the natural-number weight is cast to $R$ before multiplying the coefficient.

The proof is by induction on $g$ using the polynomial induction principle, generalized over the exponent vector $m$. The constant case uses that the derivation of a constant is zero and the coefficient formulas for constants. The addition case uses additivity of the derivation and of coefficients. The multiplication-by-variable case uses the Leibniz rule, the already computed value of the derivation on the variable, and coefficient identities for multiplication by a variable. It splits on whether that variable occurs in $m$; in the occurring case it writes $m$ as $(m-\mathrm{single}(v,1))+\mathrm{single}(v,1)$, uses additivity of `Finsupp.weight` and the weight of a single exponent, then finishes by arithmetic. The proof uses `Derivation.leibniz`, `coeff_mul_X'`, `coeff_X_mul'`, `Finsupp.single_le_iff`, `Finsupp.mem_support_iff`, and `Finsupp.weight_single`.

## D6. `Formalism.GradedWeylDivisibility.ndEul_homog`

Let $g$ be weighted homogeneous with respect to the weight function $\operatorname{colW}(r,n)$ and multidegree $\mu:\mathrm{Fin}(n)\to\mathbb N$, i.e.

$$
\mathrm{IsWeightedHomogeneous}(\operatorname{colW}(r,n),g,\mu).
$$

Then for every $s:\mathrm{Fin}(n)$,

$$
\mathrm{ndEul}(R,r,n,s)(g) = (\mu(s):R)\cdot g.
$$

Here $\mu(s)$ is a natural number cast to $R$, and the multiplication is scalar multiplication in the polynomial ring.

The proof extends by coefficient extensionality over an arbitrary exponent vector $m$. It rewrites the coefficient of the left side using D5 and the coefficient of the right side using scalar multiplication. If $\operatorname{coeff}_m(g)=0$, both sides vanish. Otherwise weighted homogeneity gives that the weight of $m$ under `colW` is $\mu$; D4 identifies the scalar weight appearing in D5 with the $s$-th coordinate of that weight, namely $\mu(s)$. Hence the coefficients agree for every $m$.

## D7. `Formalism.GradedWeylDivisibility.ndEul_neg_eq_zero`

Assume additionally that $R$ is a domain and has characteristic zero. Let $s:\mathrm{Fin}(n)$ and let $g$ be a polynomial. If

$$
\mathrm{ndEul}(R,r,n,s)(g) = -g,
$$

then

$$
g=0.
$$

The proof extends by coefficient extensionality over $m$. Applying $\operatorname{coeff}_m$ to the hypothesis and using D5 and the coefficient of negation gives

$$
\left((w:R)+1\right)\operatorname{coeff}_m(g)=0,
$$

where $w=\operatorname{Finsupp.weight}(v\mapsto \operatorname{colW}(r,n,v,s),m)$. Since $R$ is a domain, one factor is zero. The factor $(w:R)+1$ is nonzero because $R$ has characteristic zero. Hence $\operatorname{coeff}_m(g)=0$. Since $m$ was arbitrary, $g=0$.

## D8. `Formalism.GradedWeylDivisibility.nd_comm_EF`

Let $l,j:\mathrm{Fin}(n)$ with $l\neq j$, and let $g$ be a polynomial. Write $E_{l,j}=\mathrm{ndE}(R,r,n,l,j)$, $F_{l,j}=\mathrm{ndF}(R,r,n,l,j)$, and $Eul_s=\mathrm{ndEul}(R,r,n,s)$. Then

$$
E_{l,j}\bigl(F_{l,j}(g)\bigr)
=
F_{l,j}\bigl(E_{l,j}(g)\bigr)
+
\bigl(Eul_l(g)-Eul_j(g)\bigr).
$$

Equivalently, the commutator of derivations satisfies

$$
[E_{l,j},F_{l,j}] = Eul_l-Eul_j,
$$

where $[D_1,D_2](x)=D_1(D_2(x))-D_2(D_1(x))$.

The proof first establishes the derivation identity

$$
[E_{l,j},F_{l,j}]=Eul_l-Eul_j
$$

by `MvPolynomial.derivation_ext`: it checks equality on each variable $X_{(a,t)}$. It splits into the cases $t=l$, $t=j$, and $t\notin\{l,j\}$, using the definitions of D1–D3 and the assumption $l\neq j$. Then it applies the resulting derivation identity to $g$, unfolds the commutator as $E_{l,j}(F_{l,j}(g))-F_{l,j}(E_{l,j}(g))$, and rearranges to obtain the stated equality.

## D9. `Formalism.GradedWeylDivisibility.nd_comm_EulF_l`

Let $l,j:\mathrm{Fin}(n)$ with $l\neq j$, and let $g$ be a polynomial. With the same notation as above,

$$
Eul_l\bigl(F_{l,j}(g)\bigr)
=
F_{l,j}\bigl(Eul_l(g)\bigr)
-
F_{l,j}(g).
$$

Equivalently,

$$
[Eul_l,F_{l,j}] = -F_{l,j}.
$$

The proof first proves the derivation identity $[Eul_l,F_{l,j}]=-F_{l,j}$ by checking on variables $X_{(a,t)}$, splitting into the cases $t=l$, $t=j$, and $t\notin\{l,j\}$, and using D1 and D3 together with $l\neq j$. Applying this identity to $g$ gives

$$
Eul_l(F_{l,j}(g))-F_{l,j}(Eul_l(g))=-F_{l,j}(g),
$$

and rearranging yields the stated formula.

## D10. `Formalism.GradedWeylDivisibility.nd_comm_EulF_j`

Let $l,j:\mathrm{Fin}(n)$ with $l\neq j$, and let $g$ be a polynomial. With the same notation,

$$
Eul_j\bigl(F_{l,j}(g)\bigr)
=
F_{l,j}\bigl(Eul_j(g)\bigr)
+
F_{l,j}(g).
$$

Equivalently,

$$
[Eul_j,F_{l,j}] = F_{l,j}.
$$

The proof first proves the derivation identity $[Eul_j,F_{l,j}]=F_{l,j}$ by checking on variables $X_{(a,t)}$, splitting into the cases $t=l$, $t=j$, and $t\notin\{l,j\}$, and using D1 and D3 together with $l\neq j$. Applying this identity to $g$ gives

$$
Eul_j(F_{l,j}(g))-F_{l,j}(Eul_j(g))=F_{l,j}(g),
$$

and rearranging yields the stated formula.
