---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/LogVandermondeVariationUnbounded.lean"
declarations: ["Formalism.LogVandermondeBounds.StandardLattice.abs_log_sub_le_of", "Formalism.LogVandermondeBounds.StandardLattice.abs_log_sub_le_log", "Formalism.LogVandermondeBounds.StandardLattice.gap_sum", "Formalism.LogVandermondeBounds.StandardLattice.ind_sum_le", "Formalism.LogVandermondeBounds.StandardLattice.inner_harm_le", "Formalism.LogVandermondeBounds.StandardLattice.harm_le", "Formalism.LogVandermondeBounds.StandardLattice.dist_cast", "Formalism.LogVandermondeBounds.StandardLattice.harm_double", "Formalism.LogVandermondeBounds.StandardLattice.variation_exponent_bound", "Formalism.LogVandermondeBounds.StandardLattice.variation_in_context"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e46d8f3e7190c4f405761cf41e0510e981e1731e664d648a64e529364b55d4c0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 1, "verified": 10, "wrong": 0}
---

# Setting

The module works in the namespace `Formalism.LogVandermondeBounds.StandardLattice` and opens the finite-set namespace `Finset`. All logarithms are the real logarithm `Real.log`. For a natural number $N$, $\operatorname{Fin}N$ denotes the finite type $\{0,\dots,N-1\}$, and for $a\in\operatorname{Fin}N$ we write $\operatorname{val}(a)$ for its underlying natural number. The order on $\operatorname{Fin}N$ is the order on underlying values. Sums written over $\operatorname{Fin}N$ or over filtered subsets are finite sums.

All quantified types occurring in this module are concrete types in `Type`: natural numbers, real numbers, and finite types $\operatorname{Fin}N$. There are no universe-polymorphic variables. The module introduces only theorem declarations; it introduces no definitions, structures, classes, or instances, and therefore no new noncomputability attributes. The reference notions `WordPair`, `vandLog`, `LogVandermondeVariation`, and `LogVandermondeVariationOfLogLe` are used as stated in the reference material.

## D1. `Formalism.LogVandermondeBounds.StandardLattice.abs_log_sub_le_of`

Let $x,y,m,e\in\mathbb R$. Assume

$$
0<m,\qquad m\le x,\qquad m\le y,\qquad |x-y|\le e.
$$

Then

$$
|\log x-\log y|\le \frac{e}{m}.
$$

Proof: The proof first derives $0<x$ and $0<y$. It applies the standard inequality $\log t\le t-1$ for $t>0$, first to $x/y$, giving

$$
\log x-\log y\le \frac{x-y}{y},
$$

and then to $y/x$, giving

$$
\log y-\log x\le \frac{y-x}{x}.
$$

From $|x-y|\le e$ it obtains $-e\le x-y\le e$ and $0\le e$. Using positivity of $x,y,m$, it proves

$$
\frac{x-y}{y}\le \frac{e}{m},\qquad \frac{y-x}{x}\le \frac{e}{m}.
$$

Combining these two inequalities with the characterization of absolute value gives the claim.

## D2. `Formalism.LogVandermondeBounds.StandardLattice.abs_log_sub_le_log`

Let $x,y,e\in\mathbb R$. Assume

$$
1\le x,\qquad 1\le y,\qquad |x-y|\le e.
$$

Then

$$
|\log x-\log y|\le \log(1+e).
$$

Proof: The proof derives $0<x$, $0<y$, and $0\le e$, and uses $|x-y|\le e$ to get $x-y\le e$ and $y-x\le e$. It rewrites $\log x-\log y$ as $\log(x/y)$ and applies monotonicity of the logarithm to show

$$
\log x-\log y\le \log(1+e).
$$

Similarly, it rewrites $\log y-\log x$ as $\log(y/x)$ and shows

$$
\log y-\log x\le \log(1+e).
$$

The absolute-value inequality follows.

## D3. `Formalism.LogVandermondeBounds.StandardLattice.gap_sum`

Let $n$ be a natural number, let $u:\operatorname{Fin}(n+2)\to\mathbb R$, let $g\in\mathbb R$, and suppose that for all $i,j\in\operatorname{Fin}(n+2)$,

$$
1\le \operatorname{val}(i),\qquad \operatorname{val}(j)=\operatorname{val}(i)+1,\qquad \operatorname{val}(j)\le n
$$

imply

$$
g\le u(i)-u(j).
$$

Let $a\in\operatorname{Fin}(n+2)$ satisfy $1\le \operatorname{val}(a)$. Then for every natural number $m$ and every $b\in\operatorname{Fin}(n+2)$, if

$$
\operatorname{val}(b)=\operatorname{val}(a)+m
\quad\text{and}\quad
\operatorname{val}(b)\le n,
$$

then

$$
g\cdot m\le u(a)-u(b),
$$

where $m$ is regarded as a real number in the product.

Proof: The proof is by induction on $m$. For $m=0$, the condition $\operatorname{val}(b)=\operatorname{val}(a)$ forces $b=a$, and the inequality reduces to $0\le u(a)-u(a)$. For the successor step, one introduces the index $c\in\operatorname{Fin}(n+2)$ with $\operatorname{val}(c)=\operatorname{val}(a)+m$. The induction hypothesis gives $g\cdot m\le u(a)-u(c)$, and the assumed adjacent-gap hypothesis applied to $c$ and $b$ gives $g\le u(c)-u(b)$. Adding these inequalities yields $g\cdot(m+1)\le u(a)-u(b)$.

## D4. `Formalism.LogVandermondeBounds.StandardLattice.ind_sum_le`

Let $N$ be a natural number, let $a_0,b_0\in\operatorname{Fin}N$, let $L\in\mathbb R$, and assume $0\le L$. Then

$$
\sum_{a\in\operatorname{Fin}N}\ \sum_{\substack{b\in\operatorname{Fin}N\\ a<b}}
\begin{cases}
L, & a=a_0\text{ and }b=b_0,\\
0, & \text{otherwise},
\end{cases}
\le L.
$$

Proof: For each fixed $a$, the inner sum is either $0$ or $L$: if $a=a_0$, it selects the possible term with $b=b_0$, and otherwise every term is zero. Since $L\ge0$, each inner sum is at most $L$ when $a=a_0$, and is zero otherwise. Summing over $a$, only the $a=a_0$ term can contribute, and its value is at most $L$; in fact the total is exactly $L$ if the corresponding pair satisfies the filter, and $0$ otherwise. The proof uses the finite-sum evaluation lemma for indicator sums and the nonnegativity of $L$.

## D5. `Formalism.LogVandermondeBounds.StandardLattice.inner_harm_le`

Let $N$ be a natural number and let $a\in\operatorname{Fin}N$. Then

$$
\sum_{\substack{b\in\operatorname{Fin}N\\ a<b}}
\frac{1}{\bigl((\operatorname{val}(b)-\operatorname{val}(a)-1)_{\mathbb N}\bigr)_{\mathbb R}+1}
\le
\sum_{i=0}^{N-1}\frac{1}{i+1},
$$

where the subtraction inside the first denominator is natural-number subtraction, then cast to a real number, and then increased by $1$.

Proof: The proof rewrites the left-hand sum by the image of the map

$$
b\mapsto \operatorname{val}(b)-\operatorname{val}(a)-1
$$

on the filtered set $a<b$. This map is injective on that set: equal values force equal underlying natural numbers and hence equal elements of $\operatorname{Fin}N$. Its image is contained in $\{0,\dots,N-1\}$. Since the summands are nonnegative, the sum over this image is at most the full sum over all $i\in\{0,\dots,N-1\}$. This is exactly the stated inequality.

## D6. `Formalism.LogVandermondeBounds.StandardLattice.harm_le`

For every natural number $N$,

$$
\sum_{i=0}^{N-1}\frac{1}{i+1}\le 1+\log N.
$$

Proof: The proof applies the Mathlib harmonic-number estimate `harmonic_le_one_add_log` for $N$, then casts the rational harmonic sum to a real sum and rewrites the terms as $1/(i+1)$. This gives the stated real inequality.

## D7. `Formalism.LogVandermondeBounds.StandardLattice.dist_cast`

Let $N$ be a natural number and let $a,b\in\operatorname{Fin}N$ with $a<b$. Then

$$
\bigl((\operatorname{val}(b)-\operatorname{val}(a)-1)_{\mathbb N}\bigr)_{\mathbb R}+1
=
\operatorname{val}(b)-\operatorname{val}(a),
$$

where the right-hand side is computed in $\mathbb R$.

Proof: From $a<b$, one has $\operatorname{val}(a)<\operatorname{val}(b)$. The natural-number identity

$$
\operatorname{val}(b)-\operatorname{val}(a)-1+1+\operatorname{val}(a)=\operatorname{val}(b)
$$

is then cast to the real numbers, and a short linear rearrangement gives the equality.

## D8. `Formalism.LogVandermondeBounds.StandardLattice.pair_bound`

Let $n$ be a natural number, let $\Delta\in\mathbb R$, let $u,u':\operatorname{Fin}(n+2)\to\mathbb R$, and assume `WordPair n Δ u u'`. For all $a,b\in\operatorname{Fin}(n+2)$ with $a<b$,

$$
\begin{aligned}
&\left|\log(u(a)-u(b))-\log(u'(a)-u'(b))\right|\\
&\le
\frac{2}{\bigl((\operatorname{val}(b)-\operatorname{val}(a)-1)_{\mathbb N}\bigr)_{\mathbb R}+1}
+
\left(
\begin{cases}
\log(1+\Delta), & a=0_{n+2}\text{ and }b=1_{n+2},\\
0, & \text{otherwise}
\end{cases}
\right.\\
&\qquad\qquad\qquad\qquad
\left.
+
\begin{cases}
\log(1+\Delta), & a=n_{n+2}\text{ and }b=(n+1)_{n+2},\\
0, & \text{otherwise}
\end{cases}
\right),
\end{aligned}
$$

where $0_{n+2}$ is the element of value $0$, $1_{n+2}$ is the element of value $1$, $n_{n+2}$ is the element of value $n$, and $(n+1)_{n+2}$ is the last element of value $n+1$.

Proof: The proof unpacks `WordPair n Δ u u'` into its positivity of $\Delta$, the two lower-gap bounds $1\le u(a)-u(b)$ and $1\le u'(a)-u'(b)$ for $a<b$, the pointwise closeness $|u(i)-u'(i)|\le\Delta$, the two endpoint equalities, and the adjacent-gap lower bounds involving $3\Delta$. It first sets $H=\log(1+\Delta)$, which is nonnegative because $\Delta>0$. By D7, the denominator in the statement is the real number $\operatorname{val}(b)-\operatorname{val}(a)$. The proof also invokes D3 twice, once for $u$ with gap $3\Delta$ and once for $u'$ with gap $3\Delta$, to convert adjacent gaps into lower bounds over intervals.

It then splits into six cases according to the positions of $a$ and $b$:

1. $a=0$ and $b=n+1$. The endpoint equalities make the two logarithms equal, so the left-hand side is $0$.
2. $a=0$ and $b=1$. The endpoint equality at $0$ and closeness at $b$ give $|(u(a)-u(b))-(u'(a)-u'(b))|\le\Delta$. D2, together with the lower-gap bounds, gives the logarithmic difference at most $H$, and the first indicator contributes exactly $H$.
3. $a=n$ and $b=n+1$. This is symmetric to the previous case, using the endpoint equality at the last index and the second indicator.
4. $a=0$ and $2\le \operatorname{val}(b)\le n$. D3 from $1$ to $b$ gives $3\Delta(\operatorname{val}(b)-1)\le u(1)-u(b)$, and the lower gap from $0$ to $1$ makes $u(0)-u(b)$ at least this quantity. The same holds for $u'$. The endpoint equality at $0$ and closeness at $b$ give $|(u(a)-u(b))-(u'(a)-u'(b))|\le\Delta$. Applying D1 with $m=3\Delta(\operatorname{val}(b)-1)$ and $e=\Delta$ bounds the logarithmic difference by $\Delta/(3\Delta(\operatorname{val}(b)-1))$, which is at most $2/(\operatorname{val}(b)-\operatorname{val}(a))$. The indicator terms are nonnegative.
5. $1\le \operatorname{val}(a)$, $\operatorname{val}(a)+1\le n$, and $b=n+1$. This is symmetric to the previous case, using D3 from $a$ to $n$ and the endpoint equality at the last index.
6. $1\le \operatorname{val}(a)$ and $\operatorname{val}(b)\le n$. D3 from $a$ to $b$ gives $3\Delta(\operatorname{val}(b)-\operatorname{val}(a))\le u(a)-u(b)$, and the same for $u'$. Closeness at $a$ and $b$ gives $|(u(a)-u(b))-(u'(a)-u'(b))|\le 2\Delta$. Applying D1 with $m=3\Delta(\operatorname{val}(b)-\operatorname{val}(a))$ and $e=2\Delta$ gives the reciprocal bound.

In every case, adding the nonnegative indicator terms yields the stated inequality.

## D9. `Formalism.LogVandermondeBounds.StandardLattice.harm_double`

For every natural number $N$,

$$
\sum_{a\in\operatorname{Fin}N}\ \sum_{\substack{b\in\operatorname{Fin}N\\ a<b}}
\frac{2}{\bigl((\operatorname{val}(b)-\operatorname{val}(a)-1)_{\mathbb N}\bigr)_{\mathbb R}+1}
\le
2N(1+\log N),
$$

where $N$ on the right is regarded as a real number.

Proof: For each fixed $a$, D5 bounds the inner sum with numerator $1$ by the harmonic sum $\sum_{i=0}^{N-1}1/(i+1)$. D6 then bounds that harmonic sum by $1+\log N$. Multiplying by $2$ gives an inner bound of $2(1+\log N)$. Summing this constant over the $N$ possible values of $a$ gives $N\cdot 2(1+\log N)=2N(1+\log N)$.

## D10. `Formalism.LogVandermondeBounds.StandardLattice.variation_exponent_bound`

The theorem has statement exactly `LogVandermondeVariation`. Explicitly, for every natural number $n$, every $\Delta\in\mathbb R$, and every pair of functions $u,u':\operatorname{Fin}(n+2)\to\mathbb R$, if `WordPair n Δ u u'` holds, then

$$
|\operatorname{vandLog}(u)-\operatorname{vandLog}(u')|
\le
6(n+2)\bigl(1+\log(n+2)\bigr)+2\log(1+\Delta),
$$

where $n+2$ is regarded as a real number.

Proof: The proof begins by rewriting

$$
\operatorname{vandLog}(u)-\operatorname{vandLog}(u')
=
\sum_{a\in\operatorname{Fin}(n+2)}
\sum_{\substack{b\in\operatorname{Fin}(n+2)\\ a<b}}
\left(\log(u(a)-u(b))-\log(u'(a)-u'(b))\right).
$$

It then applies the triangle inequality for finite sums twice, bounding the absolute value of the double sum by the double sum of the absolute values of the summands. For each pair $a<b$, D8 gives a bound by the reciprocal term $2/(((\operatorname{val}(b)-\operatorname{val}(a)-1)_{\mathbb N})_{\mathbb R}+1)$ plus two endpoint indicators involving $\log(1+\Delta)$.

After summing, the reciprocal part is bounded by D9 with $N=n+2$, giving at most

$$
2(n+2)\bigl(1+\log(n+2)\bigr).
$$

Each of the two endpoint-indicator sums is bounded by D4 with $L=\log(1+\Delta)$. The nonnegativity of this $L$ follows from $\Delta>0$. Thus the total is at most

$$
2(n+2)\bigl(1+\log(n+2)\bigr)+2\log(1+\Delta).
$$

Finally, since $(n+2)(1+\log(n+2))\ge0$, this is at most

$$
6(n+2)\bigl(1+\log(n+2)\bigr)+2\log(1+\Delta),
$$

which is the claimed bound.

## D11. `Formalism.LogVandermondeBounds.StandardLattice.variation_in_context`

The theorem has statement exactly `LogVandermondeVariationOfLogLe`. Explicitly, for every natural number $n$, every $\Delta\in\mathbb R$, and every pair of functions $u,u':\operatorname{Fin}(n+2)\to\mathbb R$, if `WordPair n Δ u u'` holds and

$$
\log(1+\Delta)\le n+2,
$$

then

$$
|\operatorname{vandLog}(u)-\operatorname{vandLog}(u')|
\le
8(n+2)\bigl(1+\log(n+2)\bigr),
$$

where $n+2$ is regarded as a real number.

Proof: The proof applies D10 to obtain

$$
|\operatorname{vandLog}(u)-\operatorname{vandLog}(u')|
\le
6(n+2)\bigl(1+\log(n+2)\bigr)+2\log(1+\Delta).
$$

Using $\log(1+\Delta)\le n+2$, the right-hand side is at most

$$
6(n+2)\bigl(1+\log(n+2)\bigr)+2(n+2).
$$

Since $\log(n+2)\ge0$, one has $(n+2)\log(n+2)\ge0$, and therefore

$$
6(n+2)\bigl(1+\log(n+2)\bigr)+2(n+2)
\le
8(n+2)\bigl(1+\log(n+2)\bigr).
$$

This gives the stated bound.
