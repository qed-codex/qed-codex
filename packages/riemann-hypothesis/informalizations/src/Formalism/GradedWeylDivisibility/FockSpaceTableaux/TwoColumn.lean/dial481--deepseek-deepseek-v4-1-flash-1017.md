---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/TwoColumn.lean"
declarations: ["Formalism.GradedWeylDivisibility.lctwo_le_weight", "Formalism.GradedWeylDivisibility.lctwo_le_of_mem", "Formalism.GradedWeylDivisibility.lctwo_sum_ite", "Formalism.GradedWeylDivisibility.lctwo_main", "Formalism.GradedWeylDivisibility.twoColumn_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4123b8e074d3a638d57d3eb201e5bf244ee539829a4b787925395d250d74b9b0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 5, "wrong": 0}
---

# Setting

All declarations are in the namespace `Formalism.GradedWeylDivisibility`. The module opens `MvPolynomial` and is inside a `noncomputable section`, so the declarations are noncomputable. There are no global ambient variables; all parameters are stated locally in each declaration.

The module contains one private auxiliary lemma, `apply_mul_le_weight_apply`: for any type `σ` (in any universe), any weight map `w : σ → (σ →₀ ℕ)`, any `d : σ →₀ ℕ`, and any `v x : σ`, one has

$$
d(v)\cdot w(v)(x)\le \operatorname{Finsupp.weight}(w,d)(x).
$$

This private lemma is used only in D1.

In D2 the type `B` is allowed to lie in an arbitrary universe (`Type*`). In D4 the type `B` is required to lie in `Type` (universe `0`), with `CommRing B` and `IsDomain B`. D5 has no new type parameter.

---

## D1. `Formalism.GradedWeylDivisibility.lctwo_le_weight`

Let $r,n\in\mathbb N$, let $l,j:\mathrm{Fin}\,n$, and assume $l\ne j$. Let

$$
d:\mathrm{Fin}\,r\times \mathrm{Fin}\,n\to_{\mathrm{fin}}\mathbb N
$$

be a finitely supported exponent, and let $b:\mathrm{Fin}\,r$. Then

$$
d(b,l)\le \operatorname{Finsupp.weight}(\mathrm{pairW}\,l\,j,d)(b,l)
$$

and

$$
d(b,j)\le \operatorname{Finsupp.weight}(\mathrm{pairW}\,l\,j,d)(b,l).
$$

Both inequalities use the same weight evaluation at the index $(b,l)$.

Proof: use the private lemma `apply_mul_le_weight_apply`. Since $l\ne j$, the weight map `pairW l j` sends both $(b,l)$ and $(b,j)$ to the basis vector $\mathrm{single}((b,l),1)$. Applying the private lemma with $v=(b,l)$ and $x=(b,l)$, respectively with $v=(b,j)$ and $x=(b,l)$, and evaluating the single-vector weight gives the two inequalities.

---

## D2. `Formalism.GradedWeylDivisibility.lctwo_le_of_mem`

Let $B$ be a type in `Type*` with `CommRing B`. Let $r,n\in\mathbb N$, let $l,j:\mathrm{Fin}\,n$, and assume $l\ne j$. Let

$$
\omega:\mathrm{Fin}\,r\times \mathrm{Fin}\,n\to_{\mathrm{fin}}\mathbb N
$$

and let $p$ be a multivariate polynomial over $B$ in the variables $\mathrm{Fin}\,r\times \mathrm{Fin}\,n$. Assume that $p$ is weighted homogeneous with respect to the weight `pairW l j` and total weight $\omega$, i.e.

$$
\mathrm{IsWeightedHomogeneous}(\mathrm{pairW}\,l\,j,p,\omega).
$$

Let

$$
m:\mathrm{Fin}\,r\times \mathrm{Fin}\,n\to_{\mathrm{fin}}\mathbb N
$$

be an exponent in the support of $p$, and let $b:\mathrm{Fin}\,r$. Then

$$
m(b,l)\le \omega(b,l)
$$

and

$$
m(b,j)\le \omega(b,l).
$$

Proof: since $m$ is in the support of $p$, weighted homogeneity gives

$$
\operatorname{Finsupp.weight}(\mathrm{pairW}\,l\,j,m)=\omega.
$$

Substituting this equality into the conclusion reduces the two claims to the two inequalities of D1 applied to the exponent $m$ and the index $b$.

---

## D3. `Formalism.GradedWeylDivisibility.lctwo_sum_ite`

Let $r\in\mathbb N$, let $a:\mathrm{Fin}\,r$, let $e\in\mathbb N$, let $f:\mathrm{Fin}\,r\to\mathbb N$, and let $P:\mathrm{Fin}\,r\to\mathrm{Prop}$ with a decidable predicate. Then

$$
\sum_{\substack{b:\mathrm{Fin}\,r\\P(b)}}
\left( (\text{if }a=b\text{ then }e\text{ else }0)+f(b)\right)
=
(\text{if }P(a)\text{ then }e\text{ else }0)
+
\sum_{\substack{b:\mathrm{Fin}\,r\\P(b)}} f(b).
$$

Proof: distribute the sum over the addition using `Finset.sum_add_distrib`. The sum of the term $(\text{if }a=b\text{ then }e\text{ else }0)$ over the subtype $\{b:\mathrm{Fin}\,r\mid P(b)\}$ is evaluated by `Finset.sum_ite_eq`, leaving $e$ exactly when $P(a)$ holds and $0$ otherwise.

---

## D4. `Formalism.GradedWeylDivisibility.lctwo_main`

Assume the four propositions `PeelDecomp`, `PeelHomog`, `PeelLead`, and `PeelDegBound`, in that order. Let $B$ be a type in `Type` with `CommRing B` and `IsDomain B`. Let $r,n\in\mathbb N$, let $l,j:\mathrm{Fin}\,n$, and assume $l<j$. Then for all $d,a_0,s\in\mathbb N$, all

$$
\omega:\mathrm{Fin}\,r\times \mathrm{Fin}\,n\to_{\mathrm{fin}}\mathbb N,
$$

and all $g$ a multivariate polynomial over $B$ in the variables $\mathrm{Fin}\,r\times \mathrm{Fin}\,n$, if

1. $r-a_0=d$,
2. $g\ne 0$,
3. $g$ is weighted homogeneous with respect to `pairW l j` and total weight $\omega$,
4. for every $b:\mathrm{Fin}\,r$, if $b.\mathrm{val}<a_0$ then $\omega(b,l)=0$,
5. $\operatorname{degreeOf}(\mathrm{none},\mathrm{colAddGen}\,B\,l\,j\,g)\le s$,

then

$$
\mathrm{InterlacedAt}(s,l,j,(\mathrm{colLex}\,r\,n).\mathrm{degree}(g)).
$$

Proof: prove by induction on $d$, with the equation $r-a_0=d$.

Base case $d=0$: then $r-a_0=0$, so $a_0\ge r$. Hence every $b:\mathrm{Fin}\,r$ satisfies $b.\mathrm{val}<a_0$. Since $g\ne0$, the degree exponent of $g$ lies in the support of $g$. Applying D2 to the weighted-homogeneous polynomial $g$, the exponent $(\mathrm{colLex}\,r\,n).\mathrm{degree}(g)$, and each $b$, we get

$$
(\mathrm{colLex}\,r\,n).\mathrm{degree}(g)(b,j)\le \omega(b,l).
$$

By hypothesis 4, $\omega(b,l)=0$, so every term $(\mathrm{colLex}\,r\,n).\mathrm{degree}(g)(b,j)$ is zero. Thus the left-hand sum in `InterlacedAt` is zero, and the desired inequality follows because the right-hand side is a natural number.

Inductive step: assume the result for $d$ and prove it for $d+1$. Let $a_0$ satisfy $r-a_0=d+1$. Then $a_0<r$, so there is a unique $A_0:\mathrm{Fin}\,r$ with $A_0.\mathrm{val}=a_0$.

First, using D2 and hypothesis 4, for every $b:\mathrm{Fin}\,r$ with $b.\mathrm{val}<a_0$,

$$
(\mathrm{colLex}\,r\,n).\mathrm{degree}(g)(b,j)=0.
$$

Also, for every $b<A_0$, one has $\omega(b,l)=0$.

Apply `PeelDecomp` to $g$, $A_0$, and $\omega$. This gives

$$
g=\sum_{k=0}^{\omega(A_0,l)}
X(A_0,l)^k X(A_0,j)^{\omega(A_0,l)-k}\,
\mathrm{peel}(l,j,A_0,k,g).
$$

Using D2 again, all terms with $k>\omega(A_0,l)$ have vanishing peeled part. Since $g\ne0$, not all peeled parts vanish. Choose $K$ to be the largest integer in the range $0\le k\le \omega(A_0,l)$ for which

$$
\mathrm{peel}(l,j,A_0,K,g)\ne0.
$$

Then $\mathrm{peel}(l,j,A_0,k,g)=0$ for every $k>K$. Therefore $g$ can be rewritten as

$$
g=\sum_{k=0}^{K}
X(A_0,l)^k X(A_0,j)^{e+(K-k)}
\,\mathrm{peel}(l,j,A_0,k,g),
$$

where $e=\omega(A_0,l)-K$.

Apply `PeelHomog` to see that every peeled part is weighted homogeneous with weight $\omega.\mathrm{erase}(A_0,l)$, and that every exponent in its support has zero $(A_0,l)$- and $(A_0,j)$-coordinates. In particular, $\mathrm{peel}(l,j,A_0,K,g)$ is nonzero and weighted homogeneous with weight $\omega.\mathrm{erase}(A_0,l)$.

Apply `PeelDegBound` to the rewritten sum, with parameters $A_0$, $K$, $e$, $s$, and the family of peeled parts. The degree hypothesis gives both

$$
e\le s
$$

and

$$
\operatorname{degreeOf}(\mathrm{none},\mathrm{colAddGen}\,B\,l\,j\,
\mathrm{peel}(l,j,A_0,K,g))\le s-e+K.
$$

Apply `PeelLead` with $l<j$, $A_0$, $\omega$, $g$, and $K$. Its hypotheses are satisfied: the lower vanishing condition holds for $A_0$, the peeled part at $K$ is nonzero, and all peeled parts above $K$ vanish. It gives

$$
(\mathrm{colLex}\,r\,n).\mathrm{degree}(g)
=
\mathrm{single}((A_0,l),K)
+
\mathrm{single}((A_0,j),e)
+
(\mathrm{colLex}\,r\,n).\mathrm{degree}
\bigl(\mathrm{peel}(l,j,A_0,K,g)\bigr).
$$

Here $e=\omega(A_0,l)-K$.

Now apply the induction hypothesis to $a_0+1$, the weight $\omega.\mathrm{erase}(A_0,l)$, the polynomial $\mathrm{peel}(l,j,A_0,K,g)$, and the degree bound $s-e+K$. The required equation $r-(a_0+1)=d$ holds because $r-a_0=d+1$. The vanishing condition for $\omega.\mathrm{erase}(A_0,l)$ below $a_0+1$ holds: for $b.\mathrm{val}<a_0$ it follows from the original vanishing condition, and at $b=A_0$ the erased weight is zero at $(A_0,l)$. Thus the induction hypothesis yields

$$
\mathrm{InterlacedAt}\left(s-e+K,l,j,
(\mathrm{colLex}\,r\,n).\mathrm{degree}
(\mathrm{peel}(l,j,A_0,K,g))\right).
$$

From the degree formula of `PeelLead`, for every $b:\mathrm{Fin}\,r$,

$$
(\mathrm{colLex}\,r\,n).\mathrm{degree}(g)(b,j)
=
(\text{if }A_0=b\text{ then }e\text{ else }0)
+
(\mathrm{colLex}\,r\,n).\mathrm{degree}
(\mathrm{peel}(l,j,A_0,K,g))(b,j),
$$

and

$$
(\mathrm{colLex}\,r\,n).\mathrm{degree}(g)(b,l)
=
(\text{if }A_0=b\text{ then }K\text{ else }0)
+
(\mathrm{colLex}\,r\,n).\mathrm{degree}
(\mathrm{peel}(l,j,A_0,K,g))(b,l).
$$

These formulas use $l\ne j$, which follows from $l<j$.

To prove the desired `InterlacedAt` inequality, fix $a:\mathrm{Fin}\,r$. If $a.\mathrm{val}<a_0$, then every $b\le a$ also satisfies $b.\mathrm{val}<a_0$, so the previously established vanishing result makes every summand on the left zero. The left-hand sum is therefore zero.

Otherwise $a.\mathrm{val}\ge a_0$. Use D3 to rewrite the two sums involving the degree of $g$:

$$
\sum_{b\le a} (\mathrm{colLex}\,r\,n).\mathrm{degree}(g)(b,j)
=
(\text{if }A_0\le a\text{ then }e\text{ else }0)
+
\sum_{b\le a}
(\mathrm{colLex}\,r\,n).\mathrm{degree}
(\mathrm{peel}(l,j,A_0,K,g))(b,j),
$$

and

$$
\sum_{b<a} (\mathrm{colLex}\,r\,n).\mathrm{degree}(g)(b,l)
=
(\text{if }A_0<a\text{ then }K\text{ else }0)
+
\sum_{b<a}
(\mathrm{colLex}\,r\,n).\mathrm{degree}
(\mathrm{peel}(l,j,A_0,K,g))(b,l).
$$

Since $a.\mathrm{val}\ge a_0$, the condition $A_0\le a$ holds.

If $a.\mathrm{val}=a_0$, then $a=A_0$, so $A_0<a$ is false. Also every $b\le a$ has $b.\mathrm{val}<a_0+1$, and the peeled part has zero $(A_0,j)$-coordinate in every support exponent, so the entire $j$-sum over the peeled part is zero. The desired inequality reduces to $e\le s$, which was obtained from `PeelDegBound`.

If $a.\mathrm{val}>a_0$, then $A_0<a$ holds. The induction inequality for this $a$ gives

$$
\sum_{b\le a}
(\mathrm{colLex}\,r\,n).\mathrm{degree}
(\mathrm{peel}(l,j,A_0,K,g))(b,j)
\le
(s-e+K)
+
\sum_{b<a}
(\mathrm{colLex}\,r\,n).\mathrm{degree}
(\mathrm{peel}(l,j,A_0,K,g))(b,l).
$$

Adding $e$ to both sides and using $e\le s$, this becomes exactly the rewritten `InterlacedAt` inequality for $g$. This completes the induction.

---

## D5. `Formalism.GradedWeylDivisibility.twoColumn_of`

Assume the four propositions `PeelDecomp`, `PeelHomog`, `PeelLead`, and `PeelDegBound`. Then the proposition `TwoColumn` holds.

Proof: unfold `TwoColumn`. Let $B$ be a type in `Type` with `CommRing B` and `IsDomain B`, let $r,n\in\mathbb N$, let $l,j:\mathrm{Fin}\,n$ with $l<j$, and let $a_0,s\in\mathbb N$, $\omega:\mathrm{Fin}\,r\times \mathrm{Fin}\,n\to_{\mathrm{fin}}\mathbb N$, and $g$ be a polynomial over $B$. Assume the hypotheses of `TwoColumn`: $g\ne0$, $g$ is weighted homogeneous with respect to `pairW l j` and weight $\omega$, for every $b:\mathrm{Fin}\,r$ with $b.\mathrm{val}<a_0$ one has $\omega(b,l)=0$, and

$$
\operatorname{degreeOf}(\mathrm{none},\mathrm{colAddGen}\,B\,l\,j\,g)\le s.
$$

Apply D4 with the same four assumed propositions, the same $B,r,n,l,j,l<j$, and with

$$
d=r-a_0.
$$

The equation $r-a_0=r-a_0$ holds by reflexivity, and all other hypotheses match exactly. D4 gives

$$
\mathrm{InterlacedAt}(s,l,j,(\mathrm{colLex}\,r\,n).\mathrm{degree}(g)),
$$

which is precisely the conclusion required by `TwoColumn`.
