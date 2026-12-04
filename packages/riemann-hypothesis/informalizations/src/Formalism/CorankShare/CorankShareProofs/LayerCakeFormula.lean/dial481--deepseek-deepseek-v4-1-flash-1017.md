---
module: "src/Formalism/CorankShare/CorankShareProofs/LayerCakeFormula.lean"
declarations: ["Formalism.CorankShareLayerCake.FR.Pgsn2pfran.ind_anti", "Formalism.CorankShareLayerCake.FR.Pgsn2pfran.ind_int", "Formalism.CorankShareLayerCake.FR.Pgsn2pfran.ind_lb", "Formalism.CorankShareLayerCake.FR.layer_cake_formula"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "002f90e0ca7e539cc1582f1c8095ad0a84c4f22b39cd606b2a7cf2ac29eb1615", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

The module is written in a `noncomputable section`. It works inside the namespace `Formalism.CorankShareLayerCake.FR`, and the first three declarations are inside the subnamespace `Formalism.CorankShareLayerCake.FR.Pgsn2pfran`. After that subnamespace is closed, the main namespace opens it, so the fourth theorem is in `Formalism.CorankShareLayerCake.FR`. The module opens `Finset` and `MeasureTheory`.

There are no ambient variables declared once for all declarations; each theorem quantifies its own parameters explicitly. All real numbers are over $\mathbb R$, natural numbers over $\mathbb N$, and the only types used are concrete types such as $\mathbb R$, $\mathbb N$, $\mathrm{Fin}\,D$, and functions between them. No universe-polymorphic type variables occur in this module. The notation includes finite sums over `Fin D`, cardinalities of finite sets cast to real numbers, and interval integrals over real intervals with respect to Lebesgue measure `MeasureTheory.volume`. The module contains no definitions, structures, or classes; it contains only theorem declarations.

---

## D1. `Formalism.CorankShareLayerCake.FR.Pgsn2pfran.ind_anti`

For every real number $c$, the function

$$
f_c(\tau)=
\begin{cases}
1, & \tau<c,\\
0, & \tau\ge c,
\end{cases}
$$

is antitone on $\mathbb R$. That is, for all real $a,b$, if $a\le b$, then $f_c(b)\le f_c(a)$.

The proof fixes $a\le b$. If $b<c$, then also $a<c$, so both values are $1$ and the inequality holds. If $b\ge c$, then $f_c(b)=0$. If $a<c$, then $f_c(a)=1$, so $0\le1$; if $a\ge c$, then $f_c(a)=0$, so the inequality is equality.

---

## D2. `Formalism.CorankShareLayerCake.FR.Pgsn2pfran.ind_int`

Let $c,HH\in\mathbb R$. Assume $0\le c$ and $c\le HH$. Then

$$
\int_0^{HH} f_c(\tau)\,d\tau = c,
$$

where

$$
f_c(\tau)=
\begin{cases}
1, & \tau<c,\\
0, & \tau\ge c.
\end{cases}
$$

The integral is the interval integral with respect to Lebesgue measure.

The proof uses D1 to know that $f_c$ is interval-integrable on both $[0,c]$ and $[c,HH]$. It splits the integral by the adjacent-interval formula:

$$
\int_0^{HH} f_c
=
\int_0^c f_c+\int_c^{HH} f_c.
$$

On the interval from $0$ to $c$, since $c\ge0$, the only possible point where the indicator could fail to be $1$ is $\tau=c$, which has measure zero; hence $f_c=1$ almost everywhere there, so its integral equals $\int_0^c 1=c$. On the interval from $c$ to $HH$, every point satisfies $\tau\ge c$, so $f_c=0$ there, and its integral is $0$. Adding gives $c$.

---

## D3. `Formalism.CorankShareLayerCake.FR.Pgsn2pfran.ind_lb`

Let $a,x_j,HH\in\mathbb R$. Assume

$$
a-HH\le x_j
$$

and

$$
0\le HH.
$$

Then

$$
a-x_j
\le
\int_0^{HH} f_{a-x_j}(\tau)\,d\tau,
$$

where

$$
f_{a-x_j}(\tau)=
\begin{cases}
1, & \tau<a-x_j,\\
0, & \tau\ge a-x_j.
\end{cases}
$$

The proof sets $d=a-x_j$. The hypothesis $a-HH\le x_j$ implies $d\le HH$. It splits on whether $d\le0$ or $0\le d$.

If $d\le0$, the integrand is always $0$ or $1$, hence nonnegative, and since $HH\ge0$, the interval integral is nonnegative. Thus $d\le0\le\int_0^{HH}f_d$.

If $0\le d$, then $0\le d$ and $d\le HH$, so D2 with $c=d$ gives

$$
\int_0^{HH} f_d = d = a-x_j.
$$

Hence the desired inequality holds, in fact with equality.

---

## D4. `Formalism.CorankShareLayerCake.FR.layer_cake_formula`

This theorem has no explicit arguments and concludes

$$
\texttt{Formalism.CorankShareLayerCake.FR.LayerCake}.
$$

Thus, after unfolding the reference definition `LayerCake`, it asserts the following. For every natural number $D$, every real function $x:\mathrm{Fin}\,D\to\mathbb R$, every $a,HH,w$ with $a,HH\in\mathbb R$ and $w:\mathbb R\to\mathbb R$, if

1. $0<D$;
2. $0\le HH$;
3. for every index $j$, $a-HH\le x_j$;
4. the function $\tau\mapsto \min(1,w(\tau))$ is interval-integrable on $[0,HH]$ with respect to Lebesgue measure;
5. for every $\tau\in[0,HH]$,

$$
\#\{j\in\mathrm{Fin}\,D : x_j<a-\tau\}
\le
w(\tau)\,D,
$$

where the cardinality is regarded as a real number;

then

$$
a-\int_0^{HH}\min(1,w(\tau))\,d\tau
\le
\frac{\sum_{j\in\mathrm{Fin}\,D}x_j}{D}.
$$

The proof proceeds by unfolding `LayerCake` and introducing $D,x,a,HH,w$ together with the hypotheses above. It first records that $D>0$ as a real number. It then proves the counting identity

$$
\sum_{j\in\mathrm{Fin}\,D} f_{a-x_j}(\tau)
=
\#\{j\in\mathrm{Fin}\,D : x_j<a-\tau\}
$$

for every real $\tau$, where $f_c(\tau)=1$ if $\tau<c$ and $0$ otherwise; this is just the pointwise equivalence $\tau<a-x_j\iff x_j<a-\tau$.

Next it shows that the function

$$
\tau\mapsto \sum_{j\in\mathrm{Fin}\,D} f_{a-x_j}(\tau)
$$

is antitone, by summing the antitone functions from D1. Therefore it is interval-integrable, and the integral of the finite sum over $[0,HH]$ equals the finite sum of the integrals:

$$
\int_0^{HH}\sum_{j\in\mathrm{Fin}\,D} f_{a-x_j}(\tau)\,d\tau
=
\sum_{j\in\mathrm{Fin}\,D}\int_0^{HH} f_{a-x_j}(\tau)\,d\tau.
$$

Using D3 coordinatewise gives

$$
\sum_{j\in\mathrm{Fin}\,D}(a-x_j)
\le
\sum_{j\in\mathrm{Fin}\,D}\int_0^{HH} f_{a-x_j}(\tau)\,d\tau.
$$

The left-hand side is algebraically

$$
\sum_{j\in\mathrm{Fin}\,D}(a-x_j)
=
D a-\sum_{j\in\mathrm{Fin}\,D}x_j.
$$

The proof then bounds the integral of the sum. For each $\tau\in[0,HH]$, the counting identity and the hypothesis on $w$ give

$$
\sum_{j\in\mathrm{Fin}\,D} f_{a-x_j}(\tau)
\le
w(\tau)D.
$$

Also this sum is at most $D$, because it is the cardinality of a subset of $\mathrm{Fin}\,D$. Hence

$$
\sum_{j\in\mathrm{Fin}\,D} f_{a-x_j}(\tau)
\le
D\min(1,w(\tau)).
$$

Integrating over $[0,HH]$ and using monotonicity of the interval integral gives

$$
\int_0^{HH}\sum_{j\in\mathrm{Fin}\,D} f_{a-x_j}(\tau)\,d\tau
\le
D\int_0^{HH}\min(1,w(\tau))\,d\tau.
$$

Combining these inequalities yields

$$
D a-\sum_{j\in\mathrm{Fin}\,D}x_j
\le
D\int_0^{HH}\min(1,w(\tau))\,d\tau.
$$

Since $D>0$, dividing by $D$ and rearranging gives exactly

$$
a-\int_0^{HH}\min(1,w(\tau))\,d\tau
\le
\frac{\sum_{j\in\mathrm{Fin}\,D}x_j}{D}.
$$
