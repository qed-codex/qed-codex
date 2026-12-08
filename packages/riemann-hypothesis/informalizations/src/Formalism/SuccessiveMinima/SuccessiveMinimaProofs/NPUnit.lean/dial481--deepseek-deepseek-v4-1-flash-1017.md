---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/NPUnit.lean"
declarations: ["Formalism.FN.unit_eps", "Formalism.FN.unit_inv"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ff27e7e2f322bc41c74ab071760b83484b110f178f63cd2464606bb6af16445d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 1, "verified": 2, "wrong": 0}
---

# Setting

This module is contained in the namespace `Formalism.FN` and uses the filter and topology namespaces. It contains only three theorem/lemma declarations, with no new definitions, structures, classes, or instances. Consequently there are no noncomputable definitions to record.

The module uses the existing declarations `Formalism.FN.ConvOn`, `Formalism.FN.gNorm`, `Formalism.FN.wdeg`, `Formalism.FN.evalS`, `Formalism.FN.cmul`, `Formalism.FN.gNorm_bdd_of_conv`, and `Formalism.FN.wdeg_spec` as given in the reference material. Sequences are functions $\mathbb N\to K$, indexed from $0$. The notation $\|x\|$ is the norm on the relevant normed field, and $b\ne 0$ means that the sequence $b$ is not the zero sequence.

In D1, the field type $K$ is a member of `Type*`, i.e. it may lie in an arbitrary universe. In D2 and D3, the field type $K$ is written as a member of `Type`, i.e. the lowest universe, not an arbitrary universe. D1 assumes only that $K$ is a normed field. D2 assumes additionally completeness and the ultrametric property. D3 assumes the ultrametric property but not completeness.

---

## D1. `Formalism.FN.unit_eps`

Let $K$ be a type in an arbitrary universe with a `NormedField K` structure. Let

$$
b:\mathbb N\to K,\qquad r:\mathbb R.
$$

Assume

$$
0<r,\qquad \operatorname{ConvOn}(b,r),\qquad b\ne 0,\qquad \operatorname{wdeg}(b,r)=0.
$$

Then

$$
\|b_0\|=\operatorname{gNorm}(b,r)
$$

and

$$
0<\operatorname{gNorm}(b,r),
$$

and there exists a real number $\varepsilon$ such that

$$
0\le \varepsilon<1
$$

and for every natural number $k$ with $1\le k$,

$$
\|b_k\|\,r^k\le \varepsilon\,\operatorname{gNorm}(b,r).
$$

The parameters $b,r,0<r,\operatorname{ConvOn}(b,r),b\ne0,\operatorname{wdeg}(b,r)=0$ are explicit; $K$ and its normed-field structure are implicit.

Proof. First apply `Formalism.FN.wdeg_spec` to $b,r$ using $0<r$, $\operatorname{ConvOn}(b,r)$, and $b\ne0$. This gives

$$
\|b_{\operatorname{wdeg}(b,r)}\|\,r^{\operatorname{wdeg}(b,r)}
=\operatorname{gNorm}(b,r)
$$

and

$$
0<\operatorname{gNorm}(b,r).
$$

Since $\operatorname{wdeg}(b,r)=0$, the first equality becomes $\|b_0\|=\operatorname{gNorm}(b,r)$.

Next use `Formalism.FN.gNorm_bdd_of_conv` to see that the set of values $\|b_k\|r^k$ is bounded above, hence for every $k$,

$$
\|b_k\|r^k\le \operatorname{gNorm}(b,r).
$$

Because $\operatorname{ConvOn}(b,r)$ says $\|b_k\|r^k\to0$, and $\operatorname{gNorm}(b,r)>0$, choose $k_0$ such that for all $k\ge k_0$,

$$
\|b_k\|r^k<\frac12\operatorname{gNorm}(b,r).
$$

One then shows that for every $k\ge1$,

$$
\|b_k\|r^k<\operatorname{gNorm}(b,r).
$$

Indeed, if equality held for some $k\ge1$, then all indices attaining the maximum $\operatorname{gNorm}(b,r)$ would be bounded above by $k_0$; hence $k\le \operatorname{wdeg}(b,r)=0$, contradicting $k\ge1$.

Now choose $j$ maximizing the finitely many values

$$
\|b_{m}\|r^m\qquad (1\le m\le k_0+1).
$$

Define

$$
\varepsilon
=
\max\left(\frac12,\,
\frac{\|b_{j+1}\|r^{j+1}}{\operatorname{gNorm}(b,r)}
\right).
$$

The strict inequality just proved gives $\varepsilon<1$, while $\varepsilon\ge1/2$ gives $0\le\varepsilon$. For $k\le k_0+1$ and $k\ge1$, write $k=k'+1$ with $k'\le k_0$; maximality of $j$ gives

$$
\|b_k\|r^k\le \|b_{j+1}\|r^{j+1}
\le \varepsilon\,\operatorname{gNorm}(b,r).
$$

For $k>k_0+1$, the choice of $k_0$ gives

$$
\|b_k\|r^k<\frac12\operatorname{gNorm}(b,r)
\le \varepsilon\,\operatorname{gNorm}(b,r).
$$

Thus the required $\varepsilon$ exists.

---

## D2. `Formalism.FN.unit_norm`

Let $K$ be a type in `Type` with a `NontriviallyNormedField K` structure, a `CompleteSpace K` structure, and an `IsUltrametricDist K` structure. Let

$$
b:\mathbb N\to K,\qquad r:\mathbb R,\qquad x:K.
$$

Assume

$$
0<r,\qquad \operatorname{ConvOn}(b,r),\qquad b\ne0,\qquad
\operatorname{wdeg}(b,r)=0,\qquad \|x\|\le r.
$$

Then

$$
\|\operatorname{evalS}(b,x)\|=\operatorname{gNorm}(b,r).
$$

The parameters $b,r,0<r,\operatorname{ConvOn}(b,r),b\ne0,\operatorname{wdeg}(b,r)=0,x,\|x\|\le r$ are explicit; $K$ and its structures are implicit.

Proof. Apply D1, `Formalism.FN.unit_eps`, to obtain

$$
\|b_0\|=\operatorname{gNorm}(b,r),\qquad
0<\operatorname{gNorm}(b,r),
$$

and a real $\varepsilon$ with $0\le\varepsilon<1$ such that

$$
\|b_k\|r^k\le \varepsilon\,\operatorname{gNorm}(b,r)
\qquad(k\ge1).
$$

For every $k$,

$$
\|b_k x^k\|\le \|b_k\|r^k,
$$

because $\|x\|\le r$. Since $\|b_k\|r^k\to0$, the nonarchimedean summability criterion implies that the series

$$
\sum_{k=0}^{\infty} b_k x^k
$$

is summable.

Let

$$
T=\sum_{k=0}^{\infty} b_{k+1}x^{k+1}
$$

be the tail after the zeroth term. Using the ultrametric bound for norms of infinite sums, and the estimate for $k+1\ge1$,

$$
\|T\|\le \varepsilon\,\operatorname{gNorm}(b,r).
$$

Since $\varepsilon<1$ and $\operatorname{gNorm}(b,r)>0$,

$$
\varepsilon\,\operatorname{gNorm}(b,r)<\operatorname{gNorm}(b,r).
$$

Now split the sum:

$$
\operatorname{evalS}(b,x)=b_0+T.
$$

The norms of $b_0$ and $T$ are unequal, because $\|b_0\|=\operatorname{gNorm}(b,r)$ and $\|T\|<\operatorname{gNorm}(b,r)$. In an ultrametric space, the norm of a sum of two unequal-norm terms is the maximum of their norms. Hence

$$
\|b_0+T\|
=
\max\bigl(\|b_0\|,\|T\|\bigr)
=
\operatorname{gNorm}(b,r).
$$

Thus $\|\operatorname{evalS}(b,x)\|=\operatorname{gNorm}(b,r)$.

---

## D3. `Formalism.FN.unit_inv`

Let $K$ be a type in `Type` with a `NontriviallyNormedField K` structure and an `IsUltrametricDist K` structure. Let

$$
b:\mathbb N\to K,\qquad r:\mathbb R.
$$

Assume

$$
0<r,\qquad \operatorname{ConvOn}(b,r),\qquad b\ne0,\qquad
\operatorname{wdeg}(b,r)=0.
$$

Then there exists a sequence

$$
u:\mathbb N\to K
$$

such that

$$
\operatorname{ConvOn}(u,r)
$$

and

$$
\operatorname{cmul}(b,u)
=
\bigl(n\mapsto \delta_{n,0}\bigr),
$$

where $\delta_{n,0}=1$ if $n=0$, and $\delta_{n,0}=0$ otherwise. Equivalently, for every $n$,

$$
\sum_{i=0}^{n} b_i u_{n-i}
=
\begin{cases}
1,& n=0,\\
0,& n\ne0.
\end{cases}
$$

The parameters $b,r,0<r,\operatorname{ConvOn}(b,r),b\ne0,\operatorname{wdeg}(b,r)=0$ are explicit; $K$ and its structures are implicit.

Proof. First apply D1, `Formalism.FN.unit_eps`, to obtain

$$
\|b_0\|=M,\qquad M:=\operatorname{gNorm}(b,r)>0,
$$

and a real $\varepsilon$ with $0\le\varepsilon<1$ such that

$$
\|b_k\|r^k\le \varepsilon M
\qquad(k\ge1).
$$

Since $M>0$, the equality $\|b_0\|=M$ implies $b_0\ne0$.

Form the formal power series

$$
B(X)=\sum_{k=0}^{\infty} b_k X^k.
$$

Because its constant coefficient $b_0$ is nonzero, $B$ is invertible as a formal power series. Let

$$
B(X)^{-1}=\sum_{n=0}^{\infty} u_n X^n
$$

and define $u_n$ to be the coefficient of $X^n$ in $B(X)^{-1}$. The coefficient identity

$$
B(X)B(X)^{-1}=1
$$

gives, for every $n$,

$$
\sum_{i=0}^{n} b_i u_{n-i}
=
\begin{cases}
1,& n=0,\\
0,& n\ne0.
\end{cases}
$$

This is exactly $\operatorname{cmul}(b,u)=\delta_0$.

It remains to prove $\operatorname{ConvOn}(u,r)$, i.e.

$$
\|u_n\|r^n\to0.
$$

For $n\ge1$, the convolution identity gives the recurrence

$$
b_0 u_n
=
-\sum_{i=0}^{n-1} b_{i+1}u_{n-(i+1)}.
$$

The proof uses the following estimate. Let $C\ge0$. If for every $i<n$,

$$
\bigl(\|b_{i+1}\|r^{i+1}\bigr)
\bigl(\|u_{n-(i+1)}\|r^{n-(i+1)}\bigr)
\le C,
$$

then, by the ultrametric bound for sums and the identity

$$
r^n=r^{i+1}r^{n-(i+1)},
$$

one obtains

$$
M\bigl(\|u_n\|r^n\bigr)\le C.
$$

Also, from $b_0u_0=1$,

$$
M\bigl(\|u_0\|r^0\bigr)=1.
$$

Next one proves a decay estimate. Suppose $0\le\delta\le1$, $k_0\ge1$, and for all $k\ge k_0$,

$$
\|b_k\|r^k\le \delta M.
$$

Then for every $n$,

$$
M\bigl(\|u_n\|r^n\bigr)
\le
\max\bigl(\delta,\,
\varepsilon^{\lfloor n/k_0\rfloor}\bigr),
$$

where $n/k_0$ denotes integer division. This is proved by strong induction on $n$. The case $n=0$ is the identity $M(\|u_0\|r^0)=1$. For $n>0$, apply the preceding estimate with

$$
C=\max\bigl(\delta,\,
\varepsilon^{\lfloor n/k_0\rfloor}\bigr).
$$

For each $i<n$, let $m=n-(i+1)$. If $i+1\ge k_0$, then

$$
\|b_{i+1}\|r^{i+1}\le \delta M,
$$

and the induction hypothesis together with the fact that the maximum is at most $1$ gives the required bound by $C$. If $i+1<k_0$, then $i+1\ge1$, so

$$
\|b_{i+1}\|r^{i+1}\le \varepsilon M.
$$

Using the induction hypothesis for $m$ gives a bound by

$$
\varepsilon\max\bigl(\delta,\,
\varepsilon^{\lfloor m/k_0\rfloor}\bigr)
=
\max\bigl(\varepsilon\delta,\,
\varepsilon^{\lfloor m/k_0\rfloor+1}\bigr).
$$

Since $0\le\varepsilon<1$, $0\le\delta\le1$, and

$$
\left\lfloor \frac{m}{k_0}\right\rfloor+1
\ge
\left\lfloor \frac{n}{k_0}\right\rfloor,
$$

this is at most $C$. Thus the induction step is complete.

Finally, fix $\eta>0$. Choose

$$
\delta=\min\left(1,\frac{\eta M}{2}\right)>0.
$$

By $\operatorname{ConvOn}(b,r)$, eventually

$$
\|b_k\|r^k<\delta M.
$$

Choose $k_0\ge1$ so that this holds for all $k\ge k_0$. Since $0\le\varepsilon<1$, choose $m$ with

$$
\varepsilon^m<\frac{\eta M}{2}.
$$

For all sufficiently large $n$, in particular $n\ge m k_0$, the decay estimate gives

$$
M\bigl(\|u_n\|r^n\bigr)
\le
\max\bigl(\delta,\,
\varepsilon^{\lfloor n/k_0\rfloor}\bigr)
\le
\max\left(\frac{\eta M}{2},\,
\varepsilon^m\right)
<
\eta M.
$$

Dividing by $M>0$,

$$
\|u_n\|r^n<\eta
$$

for all sufficiently large $n$. Therefore $\|u_n\|r^n\to0$, so $\operatorname{ConvOn}(u,r)$. This completes the proof.
