---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/LinearMapShortExactCommute.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

The main result is the trace formula for a short exact sequence of finite-dimensional vector spaces. Let $K$ be a field, let $U,V,W$ be finite-dimensional $K$-vector spaces, and suppose

$$
0 \to U \xrightarrow{i} V \xrightarrow{p} W \to 0
$$

is short exact, meaning that $i$ is injective, $p$ is surjective, and $\operatorname{im} i=\ker p$. Let

$$
a:U\to U,\qquad b:V\to V,\qquad c:W\to W
$$

be linear endomorphisms. If $b$ intertwines the maps of the exact sequence in the sense that

$$
b\circ i=i\circ a
\qquad\text{and}\qquad
p\circ b=c\circ p,
$$

then

$$
\operatorname{tr}_V(b)=\operatorname{tr}_U(a)+\operatorname{tr}_W(c).
$$

Here composition is read from right to left: $b\circ i$ means apply $i$ first, then $b$.

The central idea is to choose linear sections of the exact sequence and use them to decompose $b$ as a sum of two compositions. The trace of each summand is then computed by cyclically permuting the factors in the composition.

## Trace Commutation Lemma

*Lemma.* Let $X$ and $Y$ be finite-dimensional vector spaces over a field $K$. If $F:X\to Y$ and $G:Y\to X$ are linear maps, then

$$
\operatorname{tr}_Y(F\circ G)=\operatorname{tr}_X(G\circ F).
$$

**Proof.** Choose a basis $x_1,\dots,x_n$ of $X$ and a basis $y_1,\dots,y_m$ of $Y$. Write

$$
F(x_j)=\sum_{k=1}^m A_{k j}y_k,
\qquad
G(y_k)=\sum_{j=1}^n B_{j k}x_j.
$$

Then the diagonal coefficient of $G\circ F$ at $x_j$ is $\sum_k B_{j k}A_{k j}$, so

$$
\operatorname{tr}_X(G\circ F)=\sum_{j=1}^n\sum_{k=1}^m B_{j k}A_{k j}.
$$

Similarly, the diagonal coefficient of $F\circ G$ at $y_k$ is $\sum_j A_{k j}B_{j k}$, hence

$$
\operatorname{tr}_Y(F\circ G)=\sum_{k=1}^m\sum_{j=1}^n A_{k j}B_{j k}.
$$

The two sums are equal after interchanging the finite summation order and using commutativity of multiplication in $K$. ∎

## Linear Sections Lemma

*Lemma.* Let $I_0:U_0\to V_0$ be an injective linear map and let $P_0:V_0\to W_0$ be a surjective linear map. Then there exist linear maps $R_0:V_0\to U_0$ and $S_0:W_0\to V_0$ such that

$$
R_0\circ I_0=\operatorname{id}_{U_0},
\qquad
P_0\circ S_0=\operatorname{id}_{W_0}.
$$

**Proof.** For the injective map $I_0$, extend a basis of the image $I_0(U_0)$ to a basis of $V_0$, define $R_0$ on $I_0(U_0)$ as the inverse of $I_0$, and define it to be zero on the complementary basis vectors. For the surjective map $P_0$, choose a basis of $W_0$ and for each basis vector choose a preimage in $V_0$; the unique linear extension of this choice gives $S_0$. ∎

## Main Theorem

<!-- lean: GlobalTheory.trace_eq_add_of_shortExact -->
**Theorem.** Let $K$ be a field, let $U,V,W$ be finite-dimensional $K$-vector spaces, and let

$$
i:U\to V,\qquad p:V\to W,\qquad
a:U\to U,\qquad b:V\to V,\qquad c:W\to W
$$

be $K$-linear maps. Assume that

1. $i$ is injective,
2. $p$ is surjective,
3. $\operatorname{im} i=\ker p$,
4. $b\circ i=i\circ a$,
5. $p\circ b=c\circ p$.

Then

$$
\operatorname{tr}_V(b)=\operatorname{tr}_U(a)+\operatorname{tr}_W(c).
$$

**Proof.** By the linear sections lemma, choose linear maps $s:W\to V$ and $r_0:V\to U$ such that

$$
p\circ s=\operatorname{id}_W,
\qquad
r_0\circ i=\operatorname{id}_U.
$$

The surjectivity of $p$ is used to obtain $s$, and the injectivity of $i$ is used to obtain $r_0$.

From the exactness condition $\operatorname{im} i=\ker p$, we have $p(i(u))=0$ for every $u\in U$. Define

$$
r=r_0\circ\bigl(\operatorname{id}_V-s\circ p\bigr):V\to U.
$$

For $u\in U$,

$$
r(i(u))
=r_0\bigl(i(u)-s(p(i(u)))\bigr)
=r_0(i(u))
=u,
$$

where we used $p(i(u))=0$ and $r_0\circ i=\operatorname{id}_U$. Thus

$$
r\circ i=\operatorname{id}_U.
$$

Next we show that

$$
i\circ r=\operatorname{id}_V-s\circ p.
$$

For $v\in V$, the exactness condition gives

$$
p\bigl(v-s(p(v))\bigr)
=p(v)-p(s(p(v)))
=p(v)-p(v)=0,
$$

so $v-s(p(v))\in\ker p=\operatorname{im} i$. Hence there is $u\in U$ with

$$
i(u)=v-s(p(v)).
$$

Then

$$
r(v)=r_0(v-s(p(v)))=r_0(i(u))=u,
$$

and therefore

$$
i(r(v))=i(u)=v-s(p(v)).
$$

This proves $i\circ r=\operatorname{id}_V-s\circ p$.

Using this identity, for every $v\in V$,

$$
v=i(r(v))+s(p(v)).
$$

Applying $b$ and using linearity,

$$
b(v)=b(i(r(v)))+b(s(p(v))).
$$

The first term is $(b\circ i)(r(v))$, and the second is $(b\circ s)(p(v))$. Hence

$$
b=(b\circ i)\circ r+(b\circ s)\circ p.
$$

We now identify the two summands. For $u\in U$,

$$
r(b(i(u)))=r(i(a(u)))=a(u),
$$

because $b\circ i=i\circ a$ and $r\circ i=\operatorname{id}_U$. Thus

$$
r\circ(b\circ i)=a.
$$

For $w\in W$,

$$
p(b(s(w)))=c(p(s(w)))=c(w),
$$

because $p\circ b=c\circ p$ and $p\circ s=\operatorname{id}_W$. Thus

$$
p\circ(b\circ s)=c.
$$

Finally, using linearity of the trace and the decomposition of $b$,

$$
\operatorname{tr}_V(b)
=\operatorname{tr}_V\bigl((b\circ i)\circ r\bigr)
+\operatorname{tr}_V\bigl((b\circ s)\circ p\bigr).
$$

By the trace commutation lemma, applied to the finite-dimensional spaces $U,V,W$,

$$
\operatorname{tr}_V\bigl((b\circ i)\circ r\bigr)
=\operatorname{tr}_U\bigl(r\circ(b\circ i)\bigr)
=\operatorname{tr}_U(a),
$$

and

$$
\operatorname{tr}_V\bigl((b\circ s)\circ p\bigr)
=\operatorname{tr}_W\bigl(p\circ(b\circ s)\bigr)
=\operatorname{tr}_W(c).
$$

Combining these equalities gives

$$
\operatorname{tr}_V(b)=\operatorname{tr}_U(a)+\operatorname{tr}_W(c).
$$

This completes the proof. ∎
