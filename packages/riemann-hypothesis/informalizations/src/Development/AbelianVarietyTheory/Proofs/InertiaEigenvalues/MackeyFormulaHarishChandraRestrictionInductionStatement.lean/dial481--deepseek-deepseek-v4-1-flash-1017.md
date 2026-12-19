---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/MackeyFormulaHarishChandraRestrictionInductionStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $q$ be a prime, and for each $m\ge 0$ put

$$
G_m=\mathrm{GL}_m(\mathbb F_q).
$$

The main result is the Mackey formula for Harish-Chandra restriction and induction: it computes the restriction to the standard Levi subgroup $G_c\times G_d$ of a Harish-Chandra induced function from $G_a\times G_b$, as a finite sum indexed by the possible dimensions of intersections of the two Levi blocks.

A complex-valued function $f$ on a group is a class function if $f(yxy^{-1})=f(x)$ for all $x,y$.

For $k,l\ge 0$, let $P_{k,l}\subset G_{k+l}$ be the standard parabolic subgroup of block upper triangular matrices

$$
P_{k,l}=
\left\{
\begin{pmatrix} A & B\\ 0 & D\end{pmatrix}
: A\in G_k,\ D\in G_l,\ B\in \mathbb F_q^{\,k\times l}
\right\}.
$$

For $x\in P_{k,l}$, write

$$
\alpha_{k,l}(x)=A\in G_k,\qquad \beta_{k,l}(x)=D\in G_l
$$

for its two diagonal blocks.

For a function $\chi:G_{k+l}\to\mathbb C$, define its normalized restriction

$$
R_{k,l}(\chi):G_k\times G_l\to\mathbb C
$$

by

$$
R_{k,l}(\chi)(s,t)
=
q^{-kl}
\sum_{\substack{\zeta\in P_{k,l}\\ \alpha_{k,l}(\zeta)=s,\ \beta_{k,l}(\zeta)=t}}
\chi(\zeta).
$$

Thus one averages $\chi$ over the unipotent radical of $P_{k,l}$ after fixing the two diagonal blocks.

For a function $F:G_k\times G_l\to\mathbb C$, define its Harish-Chandra induction

$$
I_{k,l}(F):G_{k+l}\to\mathbb C
$$

by

$$
I_{k,l}(F)(g)
=
|P_{k,l}|^{-1}
\sum_{y\in G_{k+l}}
\mathbf 1_{P_{k,l}}(y^{-1}gy)\,
F\bigl(\alpha_{k,l}(y^{-1}gy),\beta_{k,l}(y^{-1}gy)\bigr),
$$

where the indicator is zero when $y^{-1}gy\notin P_{k,l}$.

<!-- lean: GlobalTheory.T.mackey_formula_harishChandra_restriction_induction -->
**Theorem 1 (Mackey formula for Harish-Chandra restriction and induction).** Let $a,b,c,d,n$ be nonnegative integers with

$$
n=a+b=c+d.
$$

Let

$$
\Phi:G_a\times G_b\to\mathbb C
$$

be a function such that for each $s\in G_b$, the function $\xi\mapsto \Phi(\xi,s)$ is a class function on $G_a$, and for each $t\in G_a$, the function $s\mapsto \Phi(t,s)$ is a class function on $G_b$. Then for every $h_1\in G_c$ and $h_2\in G_d$,

$$
R_{c,d}\bigl(I_{a,b}(\Phi)\bigr)(h_1,h_2)
=
\sum_{i\in I}
I_{i,c-i}\!\left(
(u,w)\in G_i\times G_{c-i}
\mapsto
I_{a-i,b-c+i}\!\left(
(v,z)\in G_{a-i}\times G_{b-c+i}
\mapsto
R_{i,a-i}\!\left(
x\in G_a\mapsto R_{c-i,b-c+i}(\Phi(x))(w,z)
\right)(u,v)
\right)(h_2)
\right)(h_1),
$$

where

$$
I=\{\,i\in\mathbb Z:0\le i\le a,\ i\le c,\ c-i\le b\,\}.
$$

Equivalently, $i$ ranges from $\max(0,c-b)$ to $\min(a,c)$.

The proof is the Mackey formula. One decomposes the double cosets of $P_{c,d}$ and $P_{a,b}$ in $G_n$; each double coset is determined by the dimension $i$ of the overlap of the first block of $P_{c,d}$ with the first block of a conjugate of $P_{a,b}$, and the possible dimensions are exactly the set $I$. Summing over the corresponding unipotent radicals produces the normalized restrictions $R_{i,a-i}$ and $R_{c-i,b-c+i}$, while the remaining Levi variables give the two nested Harish-Chandra inductions displayed above. The condition $i\in I$ makes all block sizes $i,a-i,c-i,b-c+i$ nonnegative, the equalities $n=a+b=c+d$ (together with $i\in I$) make all ambient dimensions match ($i+(c-i)=c$ and $(a-i)+(b-c+i)=d$), and the primality of $q$ makes $\mathbb Z/q\mathbb Z$ the field $\mathbb F_q$. The two class-function hypotheses on $\Phi$ are precisely the hypotheses under which the Mackey formula is applied.
