---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/MinorExpLt.lean"
declarations: ["Formalism.GradedWeylDivisibility.minorExponentLt"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a839dd31c7e8cf17b674dc2714759cab4426cf9a13a08ecc22da3fad29e2ab1d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in a `noncomputable section` and works in the namespace `Formalism.GradedWeylDivisibility`. It opens `MvPolynomial` and opens the scoped notation `MonomialOrder`. The listed declaration uses the previously defined objects `Formalism.GradedWeylDivisibility.cmIdx`, `Formalism.GradedWeylDivisibility.colLex`, and the proposition `Formalism.GradedWeylDivisibility.MinorExpLt`. There are no top-level ambient variables or assumptions in the module; all quantifiers in the theorem are internal to the proposition `MinorExpLt`. The listed theorem is a proposition and has no universe-polymorphic parameters; the types occurring in its unfolded statement are concrete finite types and the finitely supported function type $\mathrm{Fin}(r)\times\mathrm{Fin}(n)\to_0\mathbb{N}$.

## D1. `Formalism.GradedWeylDivisibility.minorExponentLt`

The theorem has type

$$
\texttt{Formalism.GradedWeylDivisibility.minorExponentLt} :
\texttt{Formalism.GradedWeylDivisibility.MinorExpLt}.
$$

Unfolding `MinorExpLt`, the theorem states the following.

For all natural numbers $r,n,s$, for every function

$$
I : \mathrm{Fin}(s) \to \mathrm{Fin}(r)
$$

and every proof $hs : s \le n$, if $I$ is strictly monotone with respect to the usual orders on $\mathrm{Fin}(s)$ and $\mathrm{Fin}(r)$, then for every permutation $\sigma$ of $\mathrm{Fin}(s)$, if $\sigma$ is not the identity permutation, then

$$
\sum_{q\in \mathrm{Fin}(s)}
e_{(I(\sigma(q)),\ \operatorname{castLE}(hs,q))}
\;\prec_{\operatorname{colLex}(r,n)}\;
\sum_{q\in \mathrm{Fin}(s)}
e_{(I(q),\ \operatorname{castLE}(hs,q))}.
$$

Here $e_{(a,t)}$ denotes the standard unit vector in
$\mathrm{Fin}(r)\times\mathrm{Fin}(n)\to_0\mathbb{N}$, namely the finitely supported function equal to $1$ at $(a,t)$ and $0$ elsewhere. The expression $\operatorname{castLE}(hs,q)$ is the element of $\mathrm{Fin}(n)$ obtained from $q\in\mathrm{Fin}(s)$ using the inequality $hs : s\le n$, with the same numerical value. The relation $\prec_{\operatorname{colLex}(r,n)}$ is the strict comparison of the monomial order `colLex r n`.

The proof proceeds as follows. Since $\sigma$ is not the identity, the set of $q\in\mathrm{Fin}(s)$ with $\sigma(q)\ne q$ is nonempty. Choose its least element $q_0$ with respect to the usual order on $\mathrm{Fin}(s)$. Then every $q<q_0$ satisfies $\sigma(q)=q$. One shows that $q_0<\sigma(q_0)$: if $\sigma(q_0)<q_0$, minimality gives $\sigma(\sigma(q_0))=\sigma(q_0)$, and injectivity of $\sigma$ gives $\sigma(q_0)=q_0$, a contradiction; equality is also impossible. Hence $q_0<\sigma(q_0)$. Since $I$ is strictly monotone, this implies

$$
I(q_0) < I(\sigma(q_0)).
$$

Let $A$ and $B$ be respectively the permuted and unpermuted sums appearing in the conclusion. The monomial order `colLex r n` is defined by transporting exponent vectors along `cmIdx r n` and then applying the lexicographic order `toLex`. A private auxiliary computation gives the coordinate formula

$$
(\operatorname{cmIdx}(r,n)(a,t)).\mathrm{val}
= a.\mathrm{val} + r\cdot t.\mathrm{val}.
$$

Consequently, lexicographic comparison after applying `cmIdx r n` is column-major: it first compares the second coordinate $t$, and within a fixed column it compares the first coordinate $a$. The proof uses this formula to show that the transformed versions of $A$ and $B$ agree at every index strictly below

$$
i=\operatorname{cmIdx}(r,n)\bigl(I(q_0),\operatorname{castLE}(hs,q_0)\bigr).
$$

Indeed, any earlier index corresponds either to a column $t<q_0$, where minimality of $q_0$ makes $\sigma$ fix the relevant index and the two sums have the same value, or to the same column $q_0$ but a row $b<I(q_0)$, where both sums have value $0$. At the index $i$ itself, the unpermuted sum $B$ has value $1$, because it contains the unit vector at $(I(q_0),q_0)$, while the permuted sum $A$ has value $0$, because $I(\sigma(q_0))\ne I(q_0)$. Therefore the transformed $A$ is lexicographically smaller than the transformed $B$. By the defining property of `colLex r n`—equivalently, by `Formalism.GradedWeylDivisibility.colLex_lt_iff`—this gives

$$
A\prec_{\operatorname{colLex}(r,n)}B,
$$

which is exactly the desired conclusion. The proof uses private auxiliary lemmas for the coordinate formula for `cmIdx`, for comparing `cmIdx` values by column and then row, for evaluating sums of unit vectors at a coordinate, for the lexicographic criterion `toLex`, and for converting the resulting `toLex` inequality back to the `colLex` inequality.
