---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LeadInterlaced.lean"
declarations: ["Formalism.GradedWeylDivisibility.leadInterlaced_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a29b879c8fdb99a4c92e1836df0572c2d7cc33c31db8620dab86554aad660bc1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 1, "wrong": 1}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.GradedWeylDivisibility`. It opens the multivariate-polynomial namespace. There are no ambient variables or typeclass assumptions stated once for all declarations, and no special notation is introduced. The module contains only the two theorems listed below; it contains no definitions, structures, classes, or instances.

In D1, the commutative ring $B$ and the variable type $\sigma$ are universe-polymorphic. In D2, when the conclusion `Formalism.GradedWeylDivisibility.LeadInterlaced` is unfolded, the ring $B$ is quantified as a type in `Type` (not universe-polymorphic), as recorded in the reference material.

---

## D1. `Formalism.GradedWeylDivisibility.lclint_degreeOf_none_rename_some`

Let $B$ be a commutative ring in an arbitrary universe, let $\sigma$ be a type in an arbitrary universe, and let $p$ be a multivariate polynomial in variables $\sigma$ over $B$. Let $\rho$ be the variable renaming induced by the inclusion $\sigma \to \mathrm{Option}(\sigma)$, $x \mapsto \mathrm{some}(x)$. Then the degree in the variable $\mathrm{none}$ of $\rho(p)$ is zero:

$$
\deg_{\mathrm{none}}\bigl(\rho(p)\bigr)=0.
$$

The polynomial $p$ is explicit; $B$ and $\sigma$ are implicit. No decidable equality on $\sigma$ is assumed.

Proof: work classically. Since the target is a natural number equal to zero, it suffices by `Nat.eq_zero_of_le_zero` to prove the degree is at most zero. By the characterization `degreeOf_le_iff`, it suffices to show that every monomial in the support of the renamed polynomial has exponent at $\mathrm{none}$ at most zero, hence equal to zero. Because the map $x \mapsto \mathrm{some}(x)$ is injective, `support_rename_of_injective` identifies the support of the renamed polynomial with the image under `Finsupp.mapDomain` of the support of $p$. Thus every such monomial is of the form obtained by applying `Finsupp.mapDomain` to some monomial in the support of $p$. Since $\mathrm{none}$ is not in the range of the inclusion, `Finsupp.mapDomain_notin_range` gives that the exponent of $\mathrm{none}$ in that monomial is zero. Therefore every exponent at $\mathrm{none}$ is zero, so the degree at $\mathrm{none}$ is at most zero. Applying `Nat.eq_zero_of_le_zero` gives the equality to zero.

---

## D2. `Formalism.GradedWeylDivisibility.leadInterlaced_of`

The theorem has no explicit parameters. It asserts the implication

$$
\texttt{CompDeg}\longrightarrow \texttt{LeadComp}\longrightarrow \texttt{TwoColumn}\longrightarrow \texttt{LeadInterlaced}.
$$

More explicitly, given hypotheses `CompDeg`, `LeadComp`, and `TwoColumn`, in that order, the conclusion is `LeadInterlaced`.

Unfolding `LeadInterlaced`, the conclusion says: for every commutative ring $B$ in `Type` that is an integral domain, natural numbers $r,n$, a function $\nu:\mathrm{Fin}(n)\to\mathbb{N}$, and a polynomial $f$ in variables $\mathrm{Fin}(r)\times\mathrm{Fin}(n)$ over $B$, if $f$ belongs to `dualWeyl` $B\,r\,n\,\nu$ and $f\neq 0$, then the leading exponent vector of $f$ with respect to the column-lex monomial order `colLex` $r\,n$ is `Interlaced`. Here `Interlaced` means: for every $l,j:\mathrm{Fin}(n)$ with $j.\mathrm{val}=l.\mathrm{val}+1$, and every $a:\mathrm{Fin}(r)$,

$$
\sum_{b\le a} m(b,j)\le \sum_{b<a} m(b,l),
$$

where $m$ is the leading exponent vector.

Proof: unfold `LeadInterlaced`. Fix a commutative ring $B$ that is an integral domain, natural numbers $r,n$, a function $\nu:\mathrm{Fin}(n)\to\mathbb{N}$, and a polynomial $f$ in variables $\mathrm{Fin}(r)\times\mathrm{Fin}(n)$ over $B$, with $f\in\texttt{dualWeyl}\,B\,r\,n\,\nu$ and $f\neq 0$. We must prove `Interlaced` for the leading exponent vector $m$ of $f$ under `colLex` $r\,n$. So fix $l,j:\mathrm{Fin}(n)$ with $j.\mathrm{val}=l.\mathrm{val}+1$. This gives $l<j$.

Let $w$ be the weight function `pairW` $l\,j$, and let $\omega$ be the weight of $m$ under $w$. Let $g$ be the weighted homogeneous component of $f$ with respect to $w$ and $\omega$.

Apply `LeadComp` to $B,r,n$, the additive monoid of finitely supported functions from $\mathrm{Fin}(r)\times\mathrm{Fin}(n)$ to $\mathbb{N}$, the weight $w$, and the polynomial $f$. This gives that the leading exponent vector of $g$ under `colLex` $r\,n$ equals $m$.

Next, the coefficient of $m$ in $g$ equals the coefficient of $m$ in $f$. This follows from the defining property of weighted homogeneous components: the coefficient at a monomial is retained precisely when the monomial has the chosen weight, and here $m$ has weight $\omega$ by definition.

Now $g\neq 0$. If $g=0$, then the coefficient of $m$ in $g$ is zero, so by the previous paragraph the coefficient of $m$ in $f$ is zero. But since $f\neq 0$, the coefficient at its leading monomial $m$ is nonzero by the monomial-order property `coeff_degree_ne_zero_iff`. Contradiction.

Since $f\in\texttt{dualWeyl}\,B\,r\,n\,\nu$ and $l<j$, a private auxiliary result established earlier in the module gives that the column-addition map `colAddGen` $B\,l\,j$ applied to $f$ equals the renaming of $f$ along the inclusion $x\mapsto\mathrm{some}(x)$. Then D1 gives that the degree in the variable $\mathrm{none}$ of this polynomial is zero. Hence

$$
\deg_{\mathrm{none}}\bigl(\texttt{colAddGen}_{l,j}(f)\bigr)\le 0.
$$

Apply `CompDeg` to $B,r,n,l,j$, the weight $\omega$, the bound $s=0$, and the polynomial $f$, using the inequality just obtained. This yields

$$
\deg_{\mathrm{none}}\bigl(\texttt{colAddGen}_{l,j}(g)\bigr)\le 0.
$$

Also, $g$ is weighted homogeneous with respect to $w$ and weight $\omega$, by `weightedHomogeneousComponent_isWeightedHomogeneous`.

Now apply `TwoColumn` to $B,r,n,l,j$, the inequality $l<j$, the parameters $a_0=0$ and $s=0$, the weight $\omega$, and the polynomial $g$. The required hypotheses are: $g\neq 0$; $g$ is weighted homogeneous with respect to $w$ and weight $\omega$; the condition that $\omega(b,l)=0$ for every $b$ with $b.\mathrm{val}<0$ is vacuous; and the degree inequality for `colAddGen` just obtained. The conclusion is

$$
\texttt{InterlacedAt}\,0\,l\,j\,(\text{leading exponent vector of }g).
$$

Using the equality of leading exponent vectors of $g$ and $f$, this becomes

$$
\texttt{InterlacedAt}\,0\,l\,j\,m.
$$

Since $l,j$ were arbitrary with $j.\mathrm{val}=l.\mathrm{val}+1$, this proves `Interlaced` for $m$. Therefore `LeadInterlaced` holds.
