---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LCssytLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.lcssyt_card_initial", "Formalism.GradedWeylDivisibility.lcssyt_colExp_apply_lt", "Formalism.GradedWeylDivisibility.lcssyt_colExp_apply_ge", "Formalism.GradedWeylDivisibility.lcssyt_shapeDeg_cons"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "784962442811adaed32b6471a0b49c11446f99125440c92720e50290c5b3e50d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 0, "verified": 4, "wrong": 6}
---

# Setting

This module is in the namespace `Formalism.GradedWeylDivisibility` and in a `noncomputable section`. It opens the namespaces `MvPolynomial` and `Finset`.

The declarations below concern natural numbers and finite types $\operatorname{Fin} n$. All types occurring in these declarations, such as $\mathbb N$, $\operatorname{Fin} n$, function types, and finsets of $\operatorname{Fin} r$, lie in `Type`; no universe-polymorphic parameters occur. We use the reference definitions `colExp`, `bidetExp`, and `shapeDeg` with their exact meanings from the reference material, without restating them here. We write $t.val$ for the underlying natural number of $t:\operatorname{Fin} n$. The notation $\operatorname{univ}$ denotes the universal finset of a finite type, and `filter P` denotes the finset of elements satisfying $P$.

---

## D1. `Formalism.GradedWeylDivisibility.lcssyt_card_initial`

Let $n:\mathbb N$ be implicit. Let $P:\operatorname{Fin} n\to \mathrm{Prop}$ be an explicit predicate, with an implicit decidability instance for $P$. Let

$$
hP:\forall t,t':\operatorname{Fin} n,\quad t'\le t\to P(t)\to P(t')
$$

be explicit. Thus $P$ is downward closed: if a larger element satisfies $P$, then every smaller element does too. For an explicit $t:\operatorname{Fin} n$, the theorem states

$$
t.val < \left|\{x\in \operatorname{univ} : P(x)\}\right|
\iff P(t).
$$

Proof:  
For the forward implication, assume $t.val < |\{x:P(x)\}|$ and suppose $\neg P(t)$. If $x$ satisfies $P(x)$ and $t\le x$, then applying $hP$ to $x,t$ gives $P(t)$, contradiction. Hence every $x$ with $P(x)$ satisfies $x<t$. Thus $\{x:P(x)\}\subseteq \{x:x<t\}$. Taking cardinalities gives

$$
|\{x:P(x)\}|\le |\{x:x<t\}|=t.val,
$$

contradicting $t.val<|\{x:P(x)\}|$.

Conversely, assume $P(t)$. If $x\le t$, then applying $hP$ to $t,x$ gives $P(x)$. Hence $\{x:x\le t\}\subseteq \{x:P(x)\}$. Taking cardinalities gives

$$
t.val+1=|\{x:x\le t\}|\le |\{x:P(x)\}|,
$$

so $t.val<|\{x:P(x)\}|$. The proof uses the cardinality formulas for the initial intervals of $\operatorname{Fin} n$ and monotonicity of finset cardinality.

---

## D2. `Formalism.GradedWeylDivisibility.lcssyt_colExp_apply_lt`

Let $r,n,h:\mathbb N$ be implicit. Let

$$
c:\operatorname{Fin} h\to \operatorname{Fin} r,\qquad
hh:h\le n,\qquad
a:\operatorname{Fin} r,\qquad
t:\operatorname{Fin} n
$$

be explicit, and let $ht:t.val<h$ be explicit. Then

$$
\operatorname{colExp}(c,hh)(a,t)
=
\begin{cases}
1, & c(\langle t.val,ht\rangle)=a,\\
0, & \text{otherwise}.
\end{cases}
$$

Here $\langle t.val,ht\rangle$ is the element of $\operatorname{Fin} h$ with value $t.val$.

Proof:  
Unfold the defining sum of `colExp`. Evaluating the finitely supported sum at $(a,t)$ and using `Finsupp.finset_sum_apply`, all summands vanish except the unique $p:\operatorname{Fin} h$ with $p.val=t.val$, namely $p=\langle t.val,ht\rangle$. For that summand, the second coordinate is exactly $t$, and the coefficient of the single term is $1$ exactly when $c(p)=a$, otherwise $0$. For all other $p$, the second coordinate differs from $t$, so the single term has coefficient $0$. The proof uses `Finset.sum_eq_single` and `Finsupp.single_apply`.

---

## D3. `Formalism.GradedWeylDivisibility.lcssyt_colExp_apply_ge`

Let $r,n,h:\mathbb N$ be implicit. Let

$$
c:\operatorname{Fin} h\to \operatorname{Fin} r,\qquad
hh:h\le n,\qquad
a:\operatorname{Fin} r,\qquad
t:\operatorname{Fin} n
$$

be explicit, and let $ht:\neg(t.val<h)$ be explicit. Then

$$
\operatorname{colExp}(c,hh)(a,t)=0.
$$

Proof:  
Unfold `colExp` and evaluate the finitely supported sum at $(a,t)$. For each $p:\operatorname{Fin} h$, the second coordinate of the single term is the canonical inclusion of $p$ into $\operatorname{Fin} n$, whose value is $p.val<h$. It cannot equal $t$, because $ht$ says $t.val$ is not less than $h$. Hence every summand is zero. The proof uses `Finset.sum_eq_zero` and `Finsupp.single_apply`.

---

## D4. `Formalism.GradedWeylDivisibility.lcssyt_colExp_sum_lt`

Let $r,n,h:\mathbb N$ be implicit. Let

$$
c:\operatorname{Fin} h\to \operatorname{Fin} r,\qquad
hh:h\le n,\qquad
S:\operatorname{Finset}(\operatorname{Fin} r),\qquad
t:\operatorname{Fin} n
$$

be explicit, and let $ht:t.val<h$ be explicit. Then

$$
\sum_{b\in S} \operatorname{colExp}(c,hh)(b,t)
=
\begin{cases}
1, & c(\langle t.val,ht\rangle)\in S,\\
0, & \text{otherwise}.
\end{cases}
$$

Proof:  
Apply D2 to each summand $\operatorname{colExp}(c,hh)(b,t)$. The sum becomes

$$
\sum_{b\in S}
\begin{cases}
1, & c(\langle t.val,ht\rangle)=b,\\
0, & \text{otherwise}.
\end{cases}
$$

This finite sum over $b\in S$ is $1$ exactly when $c(\langle t.val,ht\rangle)\in S$, and $0$ otherwise. The proof uses `Finset.sum_ite_eq`.

---

## D5. `Formalism.GradedWeylDivisibility.lcssyt_colExp_sum_ge`

Let $r,n,h:\mathbb N$ be implicit. Let

$$
c:\operatorname{Fin} h\to \operatorname{Fin} r,\qquad
hh:h\le n,\qquad
S:\operatorname{Finset}(\operatorname{Fin} r),\qquad
t:\operatorname{Fin} n
$$

be explicit, and let $ht:\neg(t.val<h)$ be explicit. Then

$$
\sum_{b\in S} \operatorname{colExp}(c,hh)(b,t)=0.
$$

Proof:  
Apply D3 to every summand, so every term is zero; hence the finite sum is zero.

---

## D6. `Formalism.GradedWeylDivisibility.lcssyt_shapeDeg_cons`

Let $n,K:\mathbb N$ be implicit. Let $h:\mathbb N$, $sz:\operatorname{Fin} K\to\mathbb N$, and $t:\operatorname{Fin} n$ be explicit. Let $\operatorname{Fin.cons}(h,sz):\operatorname{Fin}(K+1)\to\mathbb N$ be the family sending $0$ to $h$ and the successor of $i$ to $sz(i)$. Then

$$
\operatorname{shapeDeg}(\operatorname{Fin.cons}(h,sz),t)
=
\begin{cases}
1, & t.val<h,\\
0, & \text{otherwise}
\end{cases}
+
\operatorname{shapeDeg}(sz,t).
$$

Proof:  
Unfold the reference definition of `shapeDeg`. Its cardinality of a filtered finset is rewritten using `Finset.card_filter` as a sum of indicator terms. Split the sum over $\operatorname{Fin}(K+1)$ into the first index $0$ and the successor indices via `Fin.sum_univ_succ`. The first term is the indicator of $t.val<h$, and the successor terms are exactly the sum defining $\operatorname{shapeDeg}(sz,t)$.

---

## D7. `Formalism.GradedWeylDivisibility.lcssyt_consSz`

Let $n,K,h:\mathbb N$ be implicit. Let

$$
hh:h\le n,\qquad
sz:\operatorname{Fin} K\to\mathbb N,\qquad
hsz:\forall k:\operatorname{Fin} K,\ sz(k)\le n
$$

be explicit. Then

$$
\forall k:\operatorname{Fin}(K+1),\quad
(\operatorname{Fin.cons}(h,sz))(k)\le n.
$$

Equivalently, the family obtained by adjoining $h$ to $sz$ is still bounded by $n$.

Proof:  
Case split on $k:\operatorname{Fin}(K+1)$. If $k=0$, the value is $h$, and the bound is $hh$. If $k=\operatorname{succ}(i)$, the value is $sz(i)$, and the bound is $hsz(i)$.

---

## D8. `Formalism.GradedWeylDivisibility.lcssyt_consI`

Let $r,K,h:\mathbb N$ be implicit. Let

$$
sz:\operatorname{Fin} K\to\mathbb N,\qquad
c:\operatorname{Fin} h\to \operatorname{Fin} r,\qquad
I:\forall k:\operatorname{Fin} K,\ \operatorname{Fin}(sz(k))\to \operatorname{Fin} r
$$

be explicit. The definition produces a dependent family

$$
\operatorname{lcssyt\_consI}(sz,c,I)
:
\forall k:\operatorname{Fin}(K+1),\ 
\operatorname{Fin}\bigl((\operatorname{Fin.cons}(h,sz))(k)\bigr)\to \operatorname{Fin} r.
$$

At $k=0$, it is the map $c:\operatorname{Fin} h\to\operatorname{Fin} r$. At $k=\operatorname{succ}(i)$, it is the map $I(i):\operatorname{Fin}(sz(i))\to\operatorname{Fin} r$. Thus it is the dependent “cons” of the family $c,I(0),I(1),\dots$, with domain sizes matching the consed shape $\operatorname{Fin.cons}(h,sz)$.

---

## D9. `Formalism.GradedWeylDivisibility.lcssyt_bidetExp_cons`

Let $r,n,K,h:\mathbb N$ be implicit. Let

$$
hh:h\le n,\qquad
c:\operatorname{Fin} h\to \operatorname{Fin} r,\qquad
sz:\operatorname{Fin} K\to\mathbb N,\qquad
hsz:\forall k:\operatorname{Fin} K,\ sz(k)\le n,\qquad
I:\forall k:\operatorname{Fin} K,\ \operatorname{Fin}(sz(k))\to \operatorname{Fin} r
$$

be explicit. Let $\operatorname{lcssyt\_consSz}(hh,sz,hsz)$ be the bound proof from D7 for the consed shape, and let $\operatorname{lcssyt\_consI}(sz,c,I)$ be the consed family from D8. Then

$$
\operatorname{bidetExp}
\bigl(\operatorname{Fin.cons}(h,sz),\ 
\operatorname{lcssyt\_consSz}(hh,sz,hsz),\ 
\operatorname{lcssyt\_consI}(sz,c,I)\bigr)
=
\operatorname{colExp}(c,hh)
+
\operatorname{bidetExp}(sz,hsz,I).
$$

The addition is addition of finitely supported functions on $\operatorname{Fin} r\times\operatorname{Fin} n$.

Proof:  
Unfold the reference definition of `bidetExp`. The sum over the index type $\operatorname{Fin}(K+1)$ is split into the first index $0$ and successor indices using `Fin.sum_univ_succ`. The first summand is exactly the defining sum for $\operatorname{colExp}(c,hh)$, by D8 at $k=0$. The successor summands are exactly the defining sum for $\operatorname{bidetExp}(sz,hsz,I)$, by D8 at $k=\operatorname{succ}(i)$. This gives the stated equality.

---

## D10. `Formalism.GradedWeylDivisibility.lcssyt_consI_strictMono`

Let $r,K,h:\mathbb N$ be implicit. Let

$$
sz:\operatorname{Fin} K\to\mathbb N,\qquad
c:\operatorname{Fin} h\to \operatorname{Fin} r,\qquad
I:\forall k:\operatorname{Fin} K,\ \operatorname{Fin}(sz(k))\to \operatorname{Fin} r
$$

be explicit. Assume

$$
hc:\operatorname{StrictMono}(c),
\qquad
hI:\forall k:\operatorname{Fin} K,\ \operatorname{StrictMono}(I(k)).
$$

Then

$$
\forall k:\operatorname{Fin}(K+1),\quad
\operatorname{StrictMono}\bigl(\operatorname{lcssyt\_consI}(sz,c,I)(k)\bigr).
$$

Thus every member of the consed dependent family is strictly monotone with respect to the usual order on the finite types.

Proof:  
Case split on $k:\operatorname{Fin}(K+1)$. If $k=0$, the map is $c$, so strict monotonicity is $hc$. If $k=\operatorname{succ}(i)$, the map is $I(i)$, so strict monotonicity is $hI(i)$.
