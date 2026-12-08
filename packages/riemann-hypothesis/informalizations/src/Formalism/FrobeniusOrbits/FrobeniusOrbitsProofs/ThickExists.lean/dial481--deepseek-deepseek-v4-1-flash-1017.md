---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/ThickExists.lean"
declarations: ["Formalism.FrobeniusOrbits.ThickExists.coeff_zero", "Formalism.FrobeniusOrbits.ThickExists.map_lt", "Formalism.FrobeniusOrbits.ThickExists.cast_map", "Formalism.FrobeniusOrbits.ThickExists.noRel_image", "Formalism.FrobeniusOrbits.ThickExists.card_image", "Formalism.FrobeniusOrbits.hostThickExists"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "803aa50e8c58ca9ff5803134d18c645853a93121b3e8d719fca9ecdda01ca184", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 1, "verified": 6, "wrong": 0}
---

# Setting

The module is written in a noncomputable section and opens `Finset`. Declarations D1–D6 live in the namespace `Formalism.FrobeniusOrbits.ThickExists`; D7 lives in the namespace `Formalism.FrobeniusOrbits`. There are no ambient variables or assumptions beyond those stated in each declaration. All finite sums are over `Fin S`; all types occurring are concrete types such as `ℕ`, `ℤ`, functions into them, and `ℝ`, and no universe-polymorphic parameters occur. The names `Behrend.map`, `Behrend.sphere`, `NoRel`, `HostThickExists`, and `Bl.general_b_fact_second_last.goal1` are used with their existing meanings.

## D1. `Formalism.FrobeniusOrbits.ThickExists.coeff_zero`

Let $B\in\mathbb Z$. For every natural number $S$, every function $c:\operatorname{Fin}S\to\mathbb Z$, if

$$
|c(m)|<B\quad\text{for every }m\in\operatorname{Fin}S
$$

and

$$
\sum_{m\in\operatorname{Fin}S} c(m)\,B^m=0,
$$

then

$$
c(m)=0\quad\text{for every }m\in\operatorname{Fin}S.
$$

Here $B$ and $c$ are explicit parameters; $S$ is implicit in the original statement. The proof is a direct application of the reference theorem `Bl.general_b_fact_second_last.goal1` with the same integer $B$, the same coefficient function $c$, and the same two hypotheses. The source only introduces the implicit $S$ and the hypotheses as needed to match that reference theorem; no other earlier result is used.

## D2. `Formalism.FrobeniusOrbits.ThickExists.map_lt`

Let $B\in\mathbb N$. For every natural number $S$ and every function $v:\operatorname{Fin}S\to\mathbb N$, if

$$
v(m)<B\quad\text{for every }m\in\operatorname{Fin}S,
$$

then

$$
\operatorname{Behrend.map}(B,v)<B^S.
$$

Here $B$ and $v$ are explicit; $S$ is implicit. The proof is by induction on $S$. For $S=0$, the map of the empty vector is $0$, and $B^0=1$, so the claim is immediate. For the successor step, using the defining formula of `Behrend.map`, split off the first coordinate:

$$
\operatorname{Behrend.map}(B,v)
= v(0)+B\cdot \operatorname{Behrend.map}\bigl(B,(m\mapsto v(m+1))\bigr).
$$

The induction hypothesis applies to the tail vector and gives

$$
\operatorname{Behrend.map}\bigl(B,(m\mapsto v(m+1))\bigr)<B^S.
$$

Since $v(0)<B$, one obtains

$$
v(0)+B\cdot \operatorname{Behrend.map}\bigl(B,(m\mapsto v(m+1))\bigr)
< B+B\cdot B^S
= B^{S+1}.
$$

This proves the successor case.

## D3. `Formalism.FrobeniusOrbits.ThickExists.sphere_rel`

Let $S\in\mathbb N$, let $v_1,v_2,v_3:\operatorname{Fin}S\to\mathbb Z$, and let $k\in\mathbb Z$. Suppose

$$
\sum_{m\in\operatorname{Fin}S} v_1(m)^2=k,\qquad
\sum_{m\in\operatorname{Fin}S} v_2(m)^2=k,\qquad
\sum_{m\in\operatorname{Fin}S} v_3(m)^2=k.
$$

Let $i,j\in\mathbb Z$. Suppose

$$
j\ne0,\qquad i\ne j,
$$

and suppose that for every $m\in\operatorname{Fin}S$,

$$
j\bigl(v_2(m)-v_1(m)\bigr)=i\bigl(v_3(m)-v_1(m)\bigr).
$$

Then

$$
v_2=v_1.
$$

Here $S$ is implicit; $v_1,v_2,v_3,k,i,j$ are explicit.

The proof first forms

$$
A=\sum_m\left(2v_1(m)(v_2(m)-v_1(m))+(v_2(m)-v_1(m))^2\right).
$$

Pointwise the summand equals $v_2(m)^2-v_1(m)^2$, so using the two equalities for the sums of squares gives $A=0$. Similarly,

$$
B'=\sum_m\left(2v_1(m)(v_3(m)-v_1(m))+(v_3(m)-v_1(m))^2\right)=0.
$$

Using the pointwise relation between $v_1,v_2,v_3$, one proves for each $m$ the identity

$$
i(i-j)(v_3(m)-v_1(m))^2
=
j^2\bigl(2v_1(m)(v_2(m)-v_1(m))+(v_2(m)-v_1(m))^2\bigr)
-
ij\bigl(2v_1(m)(v_3(m)-v_1(m))+(v_3(m)-v_1(m))^2\bigr).
$$

Summing this and using $A=B'=0$ yields

$$
\sum_m i(i-j)(v_3(m)-v_1(m))^2=0.
$$

If $i=0$, the original relation and $j\ne0$ immediately give $v_2=v_1$. If $i\ne0$, then $i(i-j)\ne0$, so the last sum forces every square $(v_3(m)-v_1(m))^2$ to vanish, because the terms are nonnegative. Hence $v_3=v_1$. Substituting this into the original relation and using $j\ne0$ again gives $v_2=v_1$.

## D4. `Formalism.FrobeniusOrbits.ThickExists.cast_map`

Let $B\in\mathbb N$, let $S\in\mathbb N$, and let $v:\operatorname{Fin}S\to\mathbb N$. Then, as an integer,

$$
\bigl(\operatorname{Behrend.map}(B,v)\bigr)
=
\sum_{m\in\operatorname{Fin}S} (v(m):\mathbb Z)\,(B:\mathbb Z)^m.
$$

Here $B$ and $v$ are explicit; $S$ is implicit. There are no hypotheses. The proof rewrites `Behrend.map` by its defining formula as a natural-number sum, then casts that sum to $\mathbb Z$, using that casting commutes with finite sums, multiplication, and natural powers.

## D5. `Formalism.FrobeniusOrbits.ThickExists.noRel_image`

Let $L,S,d,k\in\mathbb N$ and assume

$$
1\le L.
$$

Let

$$
T=\bigl(\operatorname{Behrend.sphere}(S,d,k)\bigr)
   \text{ under the image of }
   \operatorname{Behrend.map}(4Ld).
$$

Equivalently,

$$
T=\{\operatorname{Behrend.map}(4Ld,v): v\in \operatorname{Behrend.sphere}(S,d,k)\}.
$$

Then

$$
\operatorname{NoRel}(T,L)
$$

holds, where `NoRel` is the reference predicate. All parameters $L,S,d,k$ and the hypothesis $1\le L$ are explicit.

The proof unfolds `NoRel`. Suppose, toward a contradiction, that $s_1,s_2,s_3\in T$ are pairwise distinct and that $i,j\in\mathbb Z$ satisfy

$$
0<|i|,\quad |i|\le L,\quad 0<|j|,\quad |j|\le L,\quad i\ne j,
$$

and

$$
j(s_2-s_1)=i(s_3-s_1)
$$

in $\mathbb Z$. Choose preimages $v_1,v_2,v_3\in\operatorname{Behrend.sphere}(S,d,k)$ with

$$
s_r=\operatorname{Behrend.map}(4Ld,v_r)\qquad(r=1,2,3).
$$

Membership in the sphere gives, for each coordinate $m$,

$$
0\le v_r(m)<d
$$

and also $\sum_m v_r(m)^2=k$.

Let $B=4Ld$. By D4, in $\mathbb Z$,

$$
s_r=\sum_m (v_r(m):\mathbb Z)B^m.
$$

Substituting these expressions into $j(s_2-s_1)=i(s_3-s_1)$ and moving all terms to one side gives

$$
\sum_m c_m B^m=0,
$$

where

$$
c_m=j(v_2(m)-v_1(m))-i(v_3(m)-v_1(m)).
$$

Using $0\le v_r(m)<d$, $|i|\le L$, $|j|\le L$, and $1\le L$, one obtains

$$
|c_m|<4Ld=B
$$

for every $m$. If $S=0$, this condition is vacuous; otherwise membership in the sphere forces $d\ge1$, so the bound is meaningful. Applying D1 to the integer coefficients $c_m$ gives $c_m=0$ for every $m$. Hence, for every $m$,

$$
j(v_2(m)-v_1(m))=i(v_3(m)-v_1(m)).
$$

The three square-sum equalities also hold after casting to $\mathbb Z$. Since $0<|j|$ implies $j\ne0$, and $i\ne j$, D3 applies with the integer $k$ and yields

$$
v_2=v_1.
$$

Therefore $s_2=s_1$, contradicting the assumption that $s_1,s_2,s_3$ are pairwise distinct. Thus `NoRel(T,L)` holds.

## D6. `Formalism.FrobeniusOrbits.ThickExists.card_image`

Let $L,S,d,k\in\mathbb N$ and assume

$$
1\le L.
$$

Then

$$
\left|\{\operatorname{Behrend.map}(4Ld,v): v\in\operatorname{Behrend.sphere}(S,d,k)\}\right|
=
\left|\operatorname{Behrend.sphere}(S,d,k)\right|.
$$

All parameters $L,S,d,k$ and the hypothesis $1\le L$ are explicit.

The proof shows that the map $v\mapsto\operatorname{Behrend.map}(4Ld,v)$ is injective on the sphere, and then uses the standard fact that a finite set and its image under an injective map have the same cardinality. Suppose $v,w$ are in the sphere and

$$
\operatorname{Behrend.map}(4Ld,v)=\operatorname{Behrend.map}(4Ld,w).
$$

Casting this equality to $\mathbb Z$ and applying D4 to both sides gives

$$
\sum_m \bigl((v(m):\mathbb Z)-(w(m):\mathbb Z)\bigr)(4Ld)^m=0.
$$

Membership in the sphere gives $0\le v(m),w(m)<d$. With $1\le L$, this yields

$$
|(v(m):\mathbb Z)-(w(m):\mathbb Z)|<4Ld
$$

for every coordinate $m$ (vacuously when $S=0$). Applying D1 to the integer coefficients $v(m)-w(m)$ gives $v(m)=w(m)$ for every $m$. Hence $v=w$, so the map is injective on the sphere. Therefore the image has the same cardinality as the sphere.

## D7. `Formalism.FrobeniusOrbits.hostThickExists`

This theorem has no parameters and asserts

$$
\texttt{Formalism.FrobeniusOrbits.HostThickExists}.
$$

Equivalently, using the reference definition, it asserts that there exists a positive real $C$ such that for all $n,L\in\mathbb N$ with $2\le L$, there exists a finite set $T\subseteq\mathbb N$ satisfying:

$$
4Ls<n\quad\text{for every }s\in T,
$$

$$
\operatorname{NoRel}(T,L),
$$

and

$$
\frac{n\,e^{-C\sqrt{\log n\,\log L}}}{L}\le |T|.
$$

The proof constructs the theorem with the explicit constant $C=32$.

The proof proceeds as follows. Set $C=32$ and fix $n,L\in\mathbb N$ with $2\le L$. Put

$$
x=\log n,\qquad y=\log L,\qquad s=\sqrt{xy}.
$$

Since $L\ge2$, one has $y>1/2$, in particular $y>0$, using the known lower bound for $\log2$.

First consider the case

$$
\frac{n e^{-32s}}{L}\le1.
$$

If $n=0$, take $T=\varnothing$. The thickness condition is vacuous, `NoRel(∅,L)` is vacuous, and the cardinality bound is $0\le0$. If $n>0$, take $T=\{0\}$. Then the only element satisfies $4L\cdot0=0<n$, and `NoRel({0},L)` holds because there are not three pairwise distinct elements in a singleton. Its cardinality is $1$, and the desired cardinality lower bound is exactly the case assumption.

Now assume

$$
1<\frac{n e^{-32s}}{L}.
$$

Then $n>0$. Taking logarithms gives

$$
0<x-32s-y.
$$

Since $s^2=xy$, this forces

$$
32y<s.
$$

Together with $y>1/2$, this gives $16<s$.

Let

$$
S=\left\lfloor\frac{s}{y}\right\rfloor\in\mathbb N.
$$

Then

$$
S\le \frac{s}{y}<S+1,
$$

so $Sy\le s<(S+1)y$. From $32y<s<(S+1)y$, one gets $31<S$, hence $S>0$. Define

$$
a=\frac{x-y-3}{S}.
$$

Then

$$
aS=x-y-3.
$$

The proof establishes the estimates

$$
s\le2Sy,\qquad x\le2sS,\qquad a\le2s,\qquad 7+y\le a,
$$

and

$$
3+S(7+y)+S+2a\le32s.
$$

Next define

$$
d=\left\lfloor\frac{e^a}{4L}\right\rfloor\in\mathbb N.
$$

The estimates imply $d>0$, and the proof records

$$
4Ld\le e^a,\qquad d\le e^a,\qquad \frac{e^a}{8L}\le d,
$$

as well as

$$
(e^a)^S\le d^S(8L)^S.
$$

Also, since $aS=x-y-3$,

$$
n=e^{aS}Le^3=(e^a)^SLe^3.
$$

Furthermore,

$$
e^3(8L)^S S(e^a)^2\le e^{32s}.
$$

Now apply the existing large-sphere theorem `Behrend.exists_large_sphere` to $S$ and $d$. This gives a natural number $k$ such that

$$
\left|\operatorname{Behrend.sphere}(S,d,k)\right|
\ge
\frac{d^S}{S d^2}.
$$

Define

$$
T=\{\operatorname{Behrend.map}(4Ld,v):v\in\operatorname{Behrend.sphere}(S,d,k)\}.
$$

For the thickness condition, take $v$ in the sphere. Membership gives $v(m)<d$ for every coordinate. Since $L\ge1$, also $d\le4Ld$, so $v(m)<4Ld$. By D2 with base $4Ld$,

$$
\operatorname{Behrend.map}(4Ld,v)<(4Ld)^S.
$$

The estimates $4Ld\le e^a$ and $e^3\ge4$ give

$$
4L\,\operatorname{Behrend.map}(4Ld,v)
<
4L(4Ld)^S
\le
4L(e^a)^S
\le
(e^a)^SLe^3
=
n.
$$

Thus every $s\in T$ satisfies $4Ls<n$.

For the relation condition, D5 applies with the same $L,S,d,k$ and with $1\le L$, which follows from $2\le L$. Hence `NoRel(T,L)` holds.

For the cardinality condition, D6 gives

$$
|T|=\left|\operatorname{Behrend.sphere}(S,d,k)\right|.
$$

It remains to compare the desired lower bound with the large-sphere bound. Since $S>0$ and $d>0$, it suffices to prove

$$
\frac{n e^{-32s}}{L}
\le
\frac{d^S}{S d^2},
$$

or equivalently

$$
n e^{-32s}S d^2\le d^S L.
$$

The proof obtains this by the chain

$$
\begin{aligned}
n e^{-32s}S d^2
&\le n e^{-32s}S(e^a)^2\\
&=(e^a)^SLe^3e^{-32s}S(e^a)^2\\
&\le d^S(8L)^SLe^3e^{-32s}S(e^a)^2\\
&=d^SL\left(e^{-32s}e^3(8L)^SS(e^a)^2\right)\\
&\le d^SL\,e^{-32s}e^{32s}\\
&=d^SL.
\end{aligned}
$$

Therefore

$$
\frac{n e^{-32s}}{L}\le |T|.
$$

Thus the constructed set $T$ satisfies all three required properties, completing the proof that `HostThickExists` holds with $C=32$.
