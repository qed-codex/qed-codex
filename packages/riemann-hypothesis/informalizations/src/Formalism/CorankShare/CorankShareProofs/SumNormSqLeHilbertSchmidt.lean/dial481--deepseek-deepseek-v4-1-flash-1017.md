---
module: "src/Formalism/CorankShare/CorankShareProofs/SumNormSqLeHilbertSchmidt.lean"
declarations: ["Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.norm_inner_swap", "Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.sum_adj_eq", "Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.hilbert_schmidt_eq_basis_sum", "Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.hilbert_schmidt_nonneg_alt", "Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.sum_norm_sq_le_hilbert_schmidt", "Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.sum_re_inner_bound", "Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.fam_bound", "Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.re_inner_Q", "Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.Q_symm", "Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.tQ_eq", "Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.trace_frame_sq_eq_sum", "Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.W_upper", "Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.final_real", "Formalism.CorankShareLayerCake.FR.frame_linear_algebra_bound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "918cab71ee99a08b57bd7545451c8d9613eabb6caea37723d63ca1acdc982006", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 15, "undecided": 0, "verified": 14, "wrong": 1}
---

# Setting

The module is in a `noncomputable` section. The outer namespace is `Formalism.CorankShareLayerCake.FR`; declarations D1–D14 lie in the inner namespace `Formalism.CorankShareLayerCake.FR.Pgsn2pfrla`, while D15 lies in the outer namespace. The module opens `Finset`, `Module`, `LinearMap`, and the scoped notation for inner-product spaces. The inner product is denoted $\langle x,y\rangle_{\mathbb C}$, the norm by $\|x\|$, and $\operatorname{Re}$ denotes real part. The adjoint of a complex linear map $A$ is denoted $A^*$.

All vector spaces below are complex inner-product spaces which are normed additive commutative groups and finite-dimensional over $\mathbb C$. For D1–D7 the ambient types $E,F$ are universe-polymorphic; for D8–D12 the finite index type $\iota$, the family $V_i$, and $H$ are universe-polymorphic; for D13 the types $V,H$ are universe-polymorphic. D14 concerns only real numbers. D15 has no ambient variables and proves the proposition `FrameLA`; in that proposition the quantified types are in `Type` (universe $0$), not arbitrary universes. In all inequalities, natural numbers such as `Fintype.card κ` and `finrank` are coerced to real numbers. The notation `stdOrthonormalBasis ℂ X` denotes the standard orthonormal basis of a finite-dimensional complex inner-product space $X$, with its standard finite index.

The reference definitions `hs2`, `frK`, `frQ`, and `FrameLA` are used below as named in the reference material.

---

## D1. `Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.norm_inner_swap`

Let $E$ be a finite-dimensional complex inner-product space. For all $x,y\in E$,

$$
\|\langle x,y\rangle_{\mathbb C}\|=\|\langle y,x\rangle_{\mathbb C}\|.
$$

The proof is the standard symmetry of the norm of the complex inner product, using `norm_inner_symm`.

---

## D2. `Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.sum_adj_eq`

Let $E,F$ be finite-dimensional complex inner-product spaces, let $\iota,\kappa$ be finite index types, let $A:E\to F$ be complex linear, let $v$ be an orthonormal basis of $E$ indexed by $\iota$, and let $u$ be an orthonormal basis of $F$ indexed by $\kappa$. Then

$$
\sum_{n:\kappa}\|A^*(u_n)\|^2
=
\sum_{m:\iota}\|A(v_m)\|^2.
$$

For each $n$, the term $\|A^*(u_n)\|^2$ is expanded in the orthonormal basis $v$:

$$
\|A^*(u_n)\|^2=\sum_m \|\langle u_n,A(v_m)\rangle_{\mathbb C}\|^2,
$$

using the adjoint identity and D1. For each $m$,

$$
\|A(v_m)\|^2=\sum_n \|\langle u_n,A(v_m)\rangle_{\mathbb C}\|^2
$$

by expansion in the orthonormal basis $u$. The two finite sums are then interchanged.

---

## D3. `Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.hilbert_schmidt_eq_basis_sum`

Let $E,F$ be finite-dimensional complex inner-product spaces, let $A:E\to F$ be complex linear, let $\iota$ be a finite index type, and let $v$ be an orthonormal basis of $E$ indexed by $\iota$. Then

$$
\operatorname{hs2}(A)=\sum_{m:\iota}\|A(v_m)\|^2.
$$

The proof uses the trace formula in an orthonormal basis:

$$
\operatorname{tr}(T)=\sum_i \langle v_i,Tv_i\rangle_{\mathbb C}.
$$

Applying this to $T=A^*A$, taking real parts, and using

$$
\operatorname{Re}\langle v_m,A^*Av_m\rangle_{\mathbb C}
=\|Av_m\|^2
$$

gives the result.

---

## D4. `Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.hilbert_schmidt_nonneg_alt`

Let $E,F$ be finite-dimensional complex inner-product spaces and let $A:E\to F$ be complex linear. Then

$$
0\le \operatorname{hs2}(A).
$$

The proof rewrites $\operatorname{hs2}(A)$ using D3 with the standard orthonormal basis of $E$, and then uses nonnegativity of the finite sum of squared norms.

---

## D5. `Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.sum_norm_sq_le_hilbert_schmidt`

Let $E,F$ be finite-dimensional complex inner-product spaces, let $A:E\to F$ be complex linear, let $\kappa$ be a finite index type, and let $g:\kappa\to E$ be an orthonormal family. Then

$$
\sum_{l:\kappa}\|A(g_l)\|^2\le \operatorname{hs2}(A).
$$

The proof rewrites $\operatorname{hs2}(A)$ using D3 with the standard orthonormal basis of $E$, and rewrites it again using D2 with standard orthonormal bases of $E$ and $F$. Each $\|A(g_l)\|^2$ is expanded in the standard orthonormal basis of $F$. After interchanging finite sums, Bessel’s inequality for the orthonormal family $g$ is applied to each basis vector.

---

## D6. `Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.sum_re_inner_bound`

Let $E$ be a finite-dimensional complex inner-product space, let $A:E\to E$ be complex linear, let $\kappa$ be a finite index type, and let $g:\kappa\to E$ be an orthonormal family. Then

$$
\left|\sum_{l:\kappa}\operatorname{Re}\langle g_l,A(g_l)\rangle_{\mathbb C}\right|
\le
\sqrt{\operatorname{card}\kappa}\,\sqrt{\operatorname{hs2}(A)}.
$$

The proof first bounds each term:

$$
|\operatorname{Re}\langle g_l,A(g_l)\rangle_{\mathbb C}|
\le \|A(g_l)\|,
$$

using the norm inequality for inner products and $\|g_l\|=1$. Hence

$$
\left|\sum_l \operatorname{Re}\langle g_l,A(g_l)\rangle_{\mathbb C}\right|
\le \sum_l \|A(g_l)\|.
$$

By Cauchy–Schwarz,

$$
\left(\sum_l \|A(g_l)\|\right)^2
\le \operatorname{card}\kappa \sum_l \|A(g_l)\|^2.
$$

D5 bounds the last sum by $\operatorname{hs2}(A)$, and taking square roots gives the claim.

---

## D7. `Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.fam_bound`

Let $E,F$ be finite-dimensional complex inner-product spaces, let $c\in\mathbb R$, let $B:E\to F$ be complex linear, let $\kappa$ be a finite index type, and let $g:\kappa\to E$ be an orthonormal family. Then

$$
\left|c\sum_{l:\kappa}\|B(g_l)\|^2-\operatorname{card}\kappa\right|
\le
\sqrt{\operatorname{card}\kappa}\,
\sqrt{\operatorname{hs2}\bigl(\operatorname{frK}(c,B)-\operatorname{id}\bigr)}.
$$

For each $l$, using the definition of `frK`, the adjoint identity, and $\|g_l\|=1$, one computes

$$
\operatorname{Re}\left\langle g_l,\bigl(\operatorname{frK}(c,B)-\operatorname{id}\bigr)(g_l)\right\rangle_{\mathbb C}
=
c\|B(g_l)\|^2-1.
$$

Summing over $l$ gives

$$
\sum_l \operatorname{Re}\left\langle g_l,\bigl(\operatorname{frK}(c,B)-\operatorname{id}\bigr)(g_l)\right\rangle_{\mathbb C}
=
c\sum_l\|B(g_l)\|^2-\operatorname{card}\kappa.
$$

Applying D6 to the endomorphism $\operatorname{frK}(c,B)-\operatorname{id}$ and the orthonormal family $g$ yields the stated absolute-value bound.

---

## D8. `Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.re_inner_Q`

Let $\iota$ be a finite index type, let $V_i$ be finite-dimensional complex inner-product spaces, let $H$ be a finite-dimensional complex inner-product space, let $c:\iota\to\mathbb R$, let $B_i:V_i\to H$ be complex linear for each $i$, and let $x\in H$. For $Q=\operatorname{frQ}(c,B)$,

$$
\operatorname{Re}\langle x,Qx\rangle_{\mathbb C}
=
\sum_i c_i\,\|B_i^*(x)\|^2.
$$

The proof unfolds $Q$ as a finite sum of scalar multiples of $B_i\circ B_i^*$. It expands the inner product with the sum and takes real parts. For each $i$, the adjoint identity gives

$$
\operatorname{Re}\langle x,B_iB_i^*x\rangle_{\mathbb C}
=
\|B_i^*x\|^2.
$$

Since each $c_i$ is real, its scalar factors come out of the real part.

---

## D9. `Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.Q_symm`

With the same data as D8, for all $x,y\in H$,

$$
\langle Qx,y\rangle_{\mathbb C}
=
\langle x,Qy\rangle_{\mathbb C}.
$$

Thus $Q=\operatorname{frQ}(c,B)$ is self-adjoint. The proof expands $Q$ as a sum and uses the inner-product identities for sums and real scalars. For each summand, the adjoint relation for $B_i$ and $B_i^*$ identifies both sides. The scalars $c_i$ are real, so complex conjugation does not change them.

---

## D10. `Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.tQ_eq`

With the same data as D8, for $Q=\operatorname{frQ}(c,B)$,

$$
\operatorname{Re}\operatorname{tr}(Q)
=
\sum_i c_i \sum_m \|B_i(e_{i,m})\|^2,
$$

where $e_{i,m}$ runs over the standard orthonormal basis of $V_i$. The proof uses linearity of trace and real part to reduce to each summand. For each $i$, cyclicity of trace gives

$$
\operatorname{tr}(B_iB_i^*)=\operatorname{tr}(B_i^*B_i).
$$

The real trace of $B_i^*B_i$ is $\operatorname{hs2}(B_i)$, and D3 with the standard orthonormal basis of $V_i$ rewrites it as the displayed sum of squared norms.

---

## D11. `Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.trace_frame_sq_eq_sum`

With the same data as D8, for $Q=\operatorname{frQ}(c,B)$,

$$
\operatorname{Re}\operatorname{tr}(Q\circ Q)
=
\sum_n \|Q(e_n)\|^2,
$$

where $e_n$ runs over the standard orthonormal basis of $H$. The proof first uses D9 to show that $Q$ is self-adjoint, so $Q=Q^*$. Then D3, applied to the endomorphism $Q$ with the standard orthonormal basis of $H$, gives

$$
\operatorname{hs2}(Q)=\sum_n\|Q(e_n)\|^2.
$$

Unfolding $\operatorname{hs2}(Q)$ gives the real trace of $Q^*\circ Q$, and replacing $Q^*$ by $Q$ yields the real trace of $Q\circ Q$.

---

## D12. `Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.hilbert_schmidt_sub_scalar`

With the same data as D8, let $\lambda\in\mathbb R$. For $Q=\operatorname{frQ}(c,B)$,

$$
\operatorname{hs2}\bigl(Q-\lambda I\bigr)
=
\operatorname{Re}\operatorname{tr}(Q\circ Q)
-2\lambda\,\operatorname{Re}\operatorname{tr}(Q)
+\lambda^2\,\operatorname{finrank}_{\mathbb C}(H).
$$

Here $\lambda I$ means multiplication by the complex scalar corresponding to the real number $\lambda$. The proof first uses D9 and self-adjointness of the identity to show that $Q-\lambda I$ is self-adjoint. Thus in the definition of $\operatorname{hs2}$ one may replace the adjoint by the map itself. Expanding

$$
(Q-\lambda I)\circ(Q-\lambda I)
=
Q\circ Q-\lambda Q-\lambda Q+\lambda^2 I
$$

and taking real traces gives the displayed identity, using $\operatorname{tr}(I)=\operatorname{finrank}_{\mathbb C}(H)$.

---

## D13. `Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.W_upper`

Let $V,H$ be finite-dimensional complex inner-product spaces, let $B:V\to H$ be complex linear, let $N\subseteq V$ be a complex submodule, let $\kappa$ be a finite index type, and let $g:\kappa\to H$ be an orthonormal family. Assume

$$
\langle B(n),g_l\rangle_{\mathbb C}=0
\qquad
\text{for all }l\text{ and all }n\in N.
$$

Then

$$
\sum_{l:\kappa}\|B^*(g_l)\|^2
\le
\sum_m \|B(e_m)\|^2,
$$

where $e_m$ runs over the standard orthonormal basis of the orthogonal complement $N^\perp\subseteq V$.

The hypothesis implies $B^*(g_l)\in N^\perp$ for every $l$, because for $n\in N$,

$$
\langle n,B^*(g_l)\rangle_{\mathbb C}
=
\langle B(n),g_l\rangle_{\mathbb C}=0.
$$

For each $l$, expand $\|B^*(g_l)\|^2$ in the orthonormal basis of $N^\perp$, using D1 to swap the order of the inner product. After interchanging finite sums, Bessel’s inequality for the orthonormal family $g$ gives the stated bound.

---

## D14. `Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.final_real`

Let $D,R,w,e,\varepsilon,\eta,t,X,tW$ be real numbers. Assume

$$
D>0,\qquad R>0,\qquad 0\le e,\qquad e\le \frac14,\qquad 0\le \varepsilon,
$$

$$
0\le w,\qquad w\le D,\qquad R(1-\sqrt e)\le t,
$$

$$
0\le X,\qquad X\le \frac{\eta t^2}{D},
$$

$$
\frac{t}{D}w-\sqrt w\sqrt X\le tW,
\qquad
tW\le \varepsilon R+R\sqrt{\varepsilon e}.
$$

Then

$$
w\le (2\eta+4\varepsilon+4\sqrt e)D.
$$

The proof is purely a real-variable estimate. Set $s=\sqrt e$. From $e\le1/4$ get $0\le s\le1/2$. Then $R(1-s)\le t$ implies $R/2\le t$, so $t>0$. From $X\le\eta t^2/D$, $X\ge0$, $D>0$, and $t>0$, one gets $\eta\ge0$.

If $K=2\eta+4\varepsilon+4s\ge1$, then $w\le D\le KD$. Otherwise $K<1$, hence $\varepsilon\le1$ and $\sqrt\varepsilon\le1$. Also $\sqrt{\varepsilon e}=\sqrt\varepsilon\sqrt e$.

The inequality $XD\le\eta t^2$, together with $0\le w$, gives

$$
\sqrt w\sqrt X D
\le
\frac{t(w+\eta D)}{2},
$$

by squaring both sides and using

$$
4w\eta D\le (w+\eta D)^2.
$$

Combining the lower and upper bounds on $tW$,

$$
\frac{t}{D}w-\sqrt w\sqrt X
\le
\varepsilon R+R\sqrt{\varepsilon e},
$$

multiplying by $D$, and using the preceding estimate yields

$$
\frac{t(w-\eta D)}{2}
\le
DR(\varepsilon+\sqrt\varepsilon\sqrt e).
$$

If $w\le\eta D$, the desired inequality is immediate. If $w>\eta D$, then using $t\ge R/2$ and $w-\eta D>0$ gives

$$
R(w-\eta D)
\le
4DR(\varepsilon+\sqrt\varepsilon\sqrt e).
$$

Since $R>0$,

$$
w-\eta D
\le
4D(\varepsilon+\sqrt\varepsilon\sqrt e)
\le
4D(\varepsilon+\sqrt e),
$$

using $\sqrt\varepsilon\le1$. Hence

$$
w\le (\eta+4\varepsilon+4\sqrt e)D
\le (2\eta+4\varepsilon+4\sqrt e)D.
$$

---

## D15. `Formalism.CorankShareLayerCake.FR.frame_linear_algebra_bound`

The theorem has no additional parameters; its statement is exactly

$$
\texttt{FrameLA}.
$$

Thus it proves the proposition `FrameLA` from the reference material.

The proof unfolds `FrameLA`. Let $\iota$ be finite, let $V_i$ and $H$ be finite-dimensional complex inner-product spaces, let $B_i:V_i\to H$ be complex linear, let $c_i\in\mathbb R$, let $N_i\subseteq V_i$ be complex submodules, and let $e,\eta,\varepsilon\in\mathbb R$. Denote

$$
Q=\operatorname{frQ}(c,B),\qquad
d=\operatorname{finrank}_{\mathbb C}(H),\qquad
r_i=\operatorname{finrank}_{\mathbb C}(V_i),
$$

$$
W=\bigvee_i B_i(N_i),\qquad
w=\operatorname{finrank}_{\mathbb C}(W^\perp),\qquad
R=\sum_i r_i,\qquad
t=\operatorname{Re}\operatorname{tr}(Q).
$$

The hypotheses of `FrameLA` are used in the following order.

First, D4 gives

$$
h_i:=\operatorname{hs2}\bigl(\operatorname{frK}(c_i,B_i)-I\bigr)\ge0
$$

for every $i$. Also $R>0$ by the hypothesis $0<\sum_i r_i$, and $e\le1/4$ gives $\sqrt e\le1/2$.

For each $i$, apply D7 to $c_i$, $B_i$, and the standard orthonormal basis of $V_i$. The lower side of the resulting absolute-value bound is

$$
r_i-\sqrt{r_i}\sqrt{h_i}
\le
c_i\sum_m \|B_i(e_{i,m})\|^2.
$$

Summing over $i$ and using D10 identifies the right side with $t$. Hence

$$
\sum_i r_i-\sum_i\sqrt{r_i}\sqrt{h_i}\le t.
$$

By Cauchy–Schwarz for the square roots and the hypothesis

$$
\sum_i h_i\le e\sum_i r_i=eR,
$$

one gets

$$
\sum_i\sqrt{r_i}\sqrt{h_i}
\le
\sqrt R\sqrt{eR}
=
R\sqrt e.
$$

Therefore

$$
R(1-\sqrt e)\le t.
$$

Next, the dimension formula for orthogonal complements gives

$$
r_i-\operatorname{finrank}_{\mathbb C}(N_i)
=
\operatorname{finrank}_{\mathbb C}(N_i^\perp).
$$

Thus the hypothesis on the $N_i$ gives

$$
\sum_i \operatorname{finrank}_{\mathbb C}(N_i^\perp)
\le
\varepsilon R.
$$

The left side is nonnegative, so $\varepsilon\ge0$.

Let $g$ be the standard orthonormal basis of $W^\perp$, viewed as an orthonormal family in $H$. For every $i$, every $l$, and every $n\in N_i$, one has

$$
\langle B_i(n),g_l\rangle_{\mathbb C}=0,
$$

because $B_i(n)\in W$ and $g_l\in W^\perp$.

Using D8 and interchanging finite sums,

$$
\sum_l \operatorname{Re}\langle g_l,Qg_l\rangle_{\mathbb C}
=
\sum_i c_i\sum_l \|B_i^*(g_l)\|^2.
$$

For each $i$, D13 bounds $\sum_l\|B_i^*(g_l)\|^2$ by the sum of $\|B_i(e)\|^2$ over the standard orthonormal basis of $N_i^\perp$. Applying D7 to $B_i$ on that orthonormal basis and using $c_i>0$ yields

$$
c_i\sum_l \|B_i^*(g_l)\|^2
\le
\operatorname{finrank}_{\mathbb C}(N_i^\perp)
+
\sqrt{\operatorname{finrank}_{\mathbb C}(N_i^\perp)}
\sqrt{h_i}.
$$

Summing over $i$, using

$$
\sum_i \operatorname{finrank}_{\mathbb C}(N_i^\perp)\le\varepsilon R
$$

and Cauchy–Schwarz again,

$$
\sum_i
\sqrt{\operatorname{finrank}_{\mathbb C}(N_i^\perp)}
\sqrt{h_i}
\le
\sqrt{\varepsilon R}\sqrt{eR}
=
R\sqrt{\varepsilon e}.
$$

Therefore

$$
tW:=\sum_l \operatorname{Re}\langle g_l,Qg_l\rangle_{\mathbb C}
\le
\varepsilon R+R\sqrt{\varepsilon e}.
$$

Now set

$$
\lambda=\frac{t}{d},\qquad
T=Q-\lambda I,\qquad
X=\operatorname{hs2}(T).
$$

D6 applied to the endomorphism $T$ and the orthonormal family $g$ gives

$$
\left|
\sum_l \operatorname{Re}\langle g_l,Tg_l\rangle_{\mathbb C}
\right|
\le
\sqrt w\,\sqrt X.
$$

Since $g$ is orthonormal,

$$
\sum_l \operatorname{Re}\langle g_l,Tg_l\rangle_{\mathbb C}
=
tW-\lambda w.
$$

The lower side of the absolute-value bound therefore gives

$$
\frac{t}{d}w-\sqrt w\sqrt X\le tW.
$$

D12 applied to $Q$ and $\lambda=t/d$ gives

$$
X
=
\operatorname{Re}\operatorname{tr}(Q\circ Q)
-2\lambda t+\lambda^2 d.
$$

Using $\lambda=t/d$ and the hypothesis

$$
\operatorname{Re}\operatorname{tr}(Q\circ Q)
\le
(1+\eta)\frac{t^2}{d},
$$

one obtains

$$
X\le \eta\frac{t^2}{d}.
$$

Also $X\ge0$ by D4, and $w\le d$ because $W^\perp$ is a submodule of $H$.

Finally, D14 is applied with

$$
D=d,\quad R=R,\quad w=w,\quad e=e,\quad \varepsilon=\varepsilon,\quad
\eta=\eta,\quad t=t,\quad X=X,\quad tW=tW.
$$

The hypotheses needed for D14 have all been verified: $d>0$, $R>0$, $0\le e$, $e\le1/4$, $0\le\varepsilon$, $0\le w$, $w\le d$, $R(1-\sqrt e)\le t$, $0\le X$, $X\le\eta t^2/d$, the lower bound on $tW$, and the upper bound on $tW$. The conclusion of D14 is

$$
w\le (2\eta+4\varepsilon+4\sqrt e)d.
$$

Since $w=\operatorname{finrank}_{\mathbb C}(W^\perp)$ and $W=\bigvee_i B_i(N_i)$, this is exactly the conclusion required by `FrameLA`.
