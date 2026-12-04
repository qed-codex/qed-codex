---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/FrameLinearAlgebraFirst.lean"
declarations: ["Formalism.HN.PframeLA1.final_real1", "Formalism.HN.frame_linear_algebra_first"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7071cfc59147e6feff82c27610d3bc3f158a4f0914520dfbfbca6110c79fb4b2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is a `noncomputable` section. The declarations live in the namespace `Formalism.HN`; the first declaration is additionally inside the nested namespace `PframeLA1`, while the second is directly in `Formalism.HN`.

The module opens the namespaces `Finset`, `Module`, `LinearMap`, `Formalism.CorankShareLayerCake.FR`, and `Formalism.CorankShareLayerCake.FR.Pgsn2pfrla`, and uses the scoped notation for inner product spaces. All sums are finite sums. The real square root is denoted by $\sqrt{\cdot}$.

The first declaration has only real-number parameters and no implicit type parameters. The second declaration is a closed proposition; all type quantifiers occur inside the reference proposition `Formalism.HN.FrameLA1`, whose type variables are explicitly in `Type` as recorded in the reference material, not universe-polymorphic.

## D1. `Formalism.HN.PframeLA1.final_real1`

This theorem has ten explicit real parameters

$$
D,R,w,e,\varepsilon,\eta,t,X,tW:\mathbb R,
$$

and the following explicit hypotheses, in order:

1. $0<D$;
2. $0<R$;
3. $0\le e$;
4. $e\le \frac14$;
5. $0\le \varepsilon$;
6. $0\le w$;
7. $w\le D$;
8. $R(1-\sqrt e)\le t$;
9. $0\le X$;
10. $X\le \eta t^{2}/D$;
11. $\frac{t}{D}w-\sqrt w\,\sqrt X\le tW$;
12. $tW\le \varepsilon R+R\sqrt{\varepsilon e}$.

The conclusion is

$$
w\le (\eta+4\varepsilon+4\sqrt e)D.
$$

In the proof, first use $\sqrt w^{\,2}=w$ and $\sqrt X^{\,2}=X$, and $e\le 1/4$ to get $\sqrt e\le 1/2$. From $R(1-\sqrt e)\le t$ this gives $R\le 2t$, hence $t>0$. The inequality $0\le X\le \eta t^{2}/D$, together with $D>0$ and $t>0$, implies $\eta\ge 0$.

If $\varepsilon\ge 1/4$, then $4\varepsilon\ge 1$, so $\eta+4\varepsilon+4\sqrt e\ge 1$. Since $w\le D$, the desired inequality follows.

Otherwise $\varepsilon<1/4$. Put $q=\sqrt{\varepsilon e}$ and $y=(D/t)\sqrt X$. Then $q\le \sqrt e$ and $y^{2}\le \eta D$. The hypotheses on $tW$ and the bound $R\le 2t$ imply

$$
t\bigl(w-\sqrt w\,y\bigr)\le 2tD(\varepsilon+q).
$$

Since $t>0$,

$$
w-\sqrt w\,y\le 2D(\varepsilon+q).
$$

Using the elementary inequality

$$
\sqrt w\,y\le \frac{w+y^{2}}2,
$$

one obtains

$$
w\le y^{2}+4D(\varepsilon+q)\le \eta D+4D\varepsilon+4Dq.
$$

Finally $q\le \sqrt e$ gives

$$
w\le (\eta+4\varepsilon+4\sqrt e)D.
$$

## D2. `Formalism.HN.frame_linear_algebra_first`

This theorem has no explicit parameters. Its statement is the closed proposition

$$
\texttt{Formalism.HN.FrameLA1}.
$$

Unfolding the reference definition of `Formalism.HN.FrameLA1`, the theorem proves the following. Let $I$ be a finite index type, let $V_i$ be finite-dimensional complex inner product spaces for $i\in I$, and let $H$ be a finite-dimensional complex inner product space. Let

$$
B_i:V_i\to H
$$

be complex-linear maps, let $c_i\in\mathbb R$, let $N_i\subseteq V_i$ be complex submodules, and let $e,\eta,\varepsilon\in\mathbb R$. Put

$$
Q=\operatorname{frQ}(c,B),
\qquad
D=\dim_{\mathbb C}H,
\qquad
R=\sum_i \dim_{\mathbb C} V_i,
$$

and let

$$
W=\left(\bigsqcup_i B_i(N_i)\right)^{\perp}
$$

be the orthogonal complement in $H$ of the sum of the images of the $N_i$ under the $B_i$. Assume, in order:

1. $0<c_i$ for every $i$;
2. $0<R$;
3. $\displaystyle \sum_i \operatorname{hs2}\bigl(\operatorname{frK}(c_i,B_i)-\operatorname{id}\bigr)\le eR$;
4. $0\le e\le \frac14$;
5. $0\le \eta$;
6. $\displaystyle \operatorname{Re}\operatorname{tr}(Q\circ Q)\le (1+\eta)\frac{(\operatorname{Re}\operatorname{tr}Q)^2}{D}$;
7. $\displaystyle \sum_i\bigl(\dim_{\mathbb C}V_i-\dim_{\mathbb C}N_i\bigr)\le \varepsilon R$.

Then

$$
\dim_{\mathbb C}W\le (\eta+4\varepsilon+4\sqrt e)\,D.
$$

The proof proceeds as follows.

First, if $D=0$, then every subspace of $H$ has dimension $0$, in particular $\dim W=0$, so the inequality is immediate. Hence assume $D>0$. Let

$$
R=\sum_i\dim_{\mathbb C}V_i.
$$

The hypothesis $0<R$ gives $R>0$. Also $\dim N_i\le \dim V_i$ for each $i$, so

$$
\sum_i(\dim V_i-\dim N_i)\ge 0.
$$

Together with the hypothesis $\sum_i(\dim V_i-\dim N_i)\le \varepsilon R$, this implies $\varepsilon\ge 0$.

Using `fam_bound` with the standard orthonormal basis of each $V_i$, one obtains for every $i$

$$
\dim V_i-\sqrt{\dim V_i}\sqrt{\operatorname{hs2}(\operatorname{frK}(c_i,B_i)-\operatorname{id})}
\le
c_i\sum_m\|B_i(v_{i,m})\|^2,
$$

where $(v_{i,m})$ is the standard orthonormal basis of $V_i$. Summing over $i$, and using the Cauchy–Schwarz inequality for finite sums together with the nonnegativity of $\operatorname{hs2}$, which follows from `hilbert_schmidt_eq_basis_sum` and nonnegativity of squares, and the hypothesis on the sum of the $\operatorname{hs2}$-terms, gives

$$
\sum_i \sqrt{\dim V_i}\sqrt{\operatorname{hs2}(\operatorname{frK}(c_i,B_i)-\operatorname{id})}
\le R\sqrt e.
$$

The identity `tQ_eq` computes

$$
\operatorname{Re}\operatorname{tr}Q
=
\sum_i c_i\sum_m\|B_i(v_{i,m})\|^2.
$$

Combining the previous two displays yields

$$
R(1-\sqrt e)\le \operatorname{Re}\operatorname{tr}Q.
$$

This will be the hypothesis $R(1-\sqrt e)\le t$ in `final_real1`, with $t=\operatorname{Re}\operatorname{tr}Q$.

Next let $g$ be the inclusion into $H$ of the standard orthonormal basis of $W$, and define

$$
tW=\sum_l \operatorname{Re}\langle g_l,Q(g_l)\rangle.
$$

By `re_inner_Q` and commutativity of finite sums,

$$
tW
=
\sum_i c_i\sum_l\|\operatorname{adjoint}(B_i)(g_l)\|^2.
$$

For each $i$, each $g_l$ is orthogonal to every $B_i(n)$ with $n\in N_i$, because $g_l\in W$ and $W$ is the orthogonal complement of the sum of the images. Hence `W_upper` applies and gives

$$
\sum_l\|\operatorname{adjoint}(B_i)(g_l)\|^2
\le
\sum_m\|B_i((\text{standard basis of }N_i^\perp)_m)\|^2.
$$

Applying `fam_bound` with $c_i$ and the standard orthonormal basis of $N_i^\perp$, and using

$$
\dim_{\mathbb C}(N_i^\perp)
=
\dim_{\mathbb C}V_i-\dim_{\mathbb C}N_i,
$$

yields

$$
c_i\sum_l\|\operatorname{adjoint}(B_i)(g_l)\|^2
\le
(\dim V_i-\dim N_i)
+
\sqrt{\dim V_i-\dim N_i}
\sqrt{\operatorname{hs2}(\operatorname{frK}(c_i,B_i)-\operatorname{id})}.
$$

Summing over $i$, using the hypothesis

$$
\sum_i(\dim V_i-\dim N_i)\le \varepsilon R
$$

for the first summand, and using Cauchy–Schwarz plus the hypothesis on the $\operatorname{hs2}$-sum for the second summand, gives

$$
tW\le \varepsilon R+R\sqrt{\varepsilon e}.
$$

This will be the upper bound on $tW$ in `final_real1`.

Now set

$$
s=\frac{\operatorname{Re}\operatorname{tr}Q}{D},
\qquad
A=Q-s\,\operatorname{id}.
$$

Applying `sum_re_inner_bound` to $A$ and the orthonormal family $g$, and using $\langle g_l,g_l\rangle=1$, one obtains

$$
s\dim W-\sqrt{\dim W}\sqrt{\operatorname{hs2}A}\le tW.
$$

This is the lower bound needed for `final_real1`.

It remains to bound $\operatorname{hs2}A$. Let $(u_n)$ be the standard orthonormal basis of $H$. For each $n$,

$$
\|A u_n\|^2
=
\|Q u_n\|^2
-2s\operatorname{Re}\langle u_n,Q u_n\rangle
+s^2.
$$

Summing over $n$, using `hilbert_schmidt_eq_basis_sum` for $A$, `trace_frame_sq_eq_sum` for $Q\circ Q$, and the trace formula for $Q$, gives

$$
\operatorname{hs2}A
=
\operatorname{Re}\operatorname{tr}(Q\circ Q)
-
\frac{(\operatorname{Re}\operatorname{tr}Q)^2}{D}.
$$

The quadratic trace hypothesis

$$
\operatorname{Re}\operatorname{tr}(Q\circ Q)
\le
(1+\eta)\frac{(\operatorname{Re}\operatorname{tr}Q)^2}{D}
$$

therefore implies

$$
\operatorname{hs2}A
\le
\eta\frac{(\operatorname{Re}\operatorname{tr}Q)^2}{D}.
$$

Also $\operatorname{hs2}A\ge 0$.

Finally apply `Formalism.HN.PframeLA1.final_real1` with

$$
D=\dim_{\mathbb C}H,\quad
R=\sum_i\dim_{\mathbb C}V_i,\quad
w=\dim_{\mathbb C}W,\quad
t=\operatorname{Re}\operatorname{tr}Q,\quad
X=\operatorname{hs2}A,
$$

and with the same $e,\varepsilon,\eta,tW$. The hypotheses are exactly those established above: positivity of $D$ and $R$, the bounds on $e$, nonnegativity of $\varepsilon$, nonnegativity and upper bound for $w$, the inequality $R(1-\sqrt e)\le t$, nonnegativity of $X$, the bound $X\le \eta t^2/D$, the lower bound involving $tW$, and the upper bound on $tW$. The conclusion of `final_real1` is

$$
\dim_{\mathbb C}W\le (\eta+4\varepsilon+4\sqrt e)\dim_{\mathbb C}H,
$$

which is precisely the conclusion of `Formalism.HN.FrameLA1`. The hypothesis $0\le\eta$ appearing in `FrameLA1` is not separately used in this final application; the needed nonnegativity of $\eta$ is derived inside `final_real1` from the other inequalities.
