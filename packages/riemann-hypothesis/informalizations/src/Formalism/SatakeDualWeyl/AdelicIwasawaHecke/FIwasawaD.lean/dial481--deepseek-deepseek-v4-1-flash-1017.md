---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/FIwasawaD.lean"
declarations: ["Formalism.UG.P.fIwasawa_exists_max_pivot"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "88613b5be565848423691d7513917d719669660124e51188848dbc9a215102c8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 1, "verified": 1, "wrong": 0}
---

# Setting

The module is written in the namespace `Formalism.UG.P`, with `Formalism.UG` and `Matrix` opened. It works in a section whose ambient variables are:

- a type $L$ in `Type` (universe 0), equipped with a field structure;
- a valuation $v$ on $L$, with value group `WithZero (Multiplicative ℤ)`, i.e. an instance of `Valued L (WithZero (Multiplicative ℤ))`;
- a ring endomorphism $\sigma : L \to L$;
- a natural number $n$.

Matrices are $n \times n$ matrices over $L$ with rows and columns indexed by $\operatorname{Fin} n$. The reversal operation on indices is denoted by $\operatorname{rev}$. For brevity in this account, write:

- $H_\sigma(u,w)$ for `Formalism.UG.P.fIwasawaH σ u w`;
- $U_\sigma(M)$ for `Formalism.UG.P.fIwasawaUn σ M`;
- $T_r(M)$ for `Formalism.UG.P.fIwasawaTri r M`;
- $I(M)$ for `Formalism.UG.P.fIwasawaInt M`;
- $K_\sigma(M)$ for `Formalism.UG.P.fIwasawaKm σ M`;
- $P_\pi$ for `Formalism.UG.P.fIwasawaP π`;
- $E_\sigma(e,z,c)$ for `Formalism.UG.P.fIwasawaE σ e z c`.

The module introduces no new definitions; both declarations are theorems. There are no noncomputable definitions in this module.

## D1. `Formalism.UG.P.fIwasawa_exists_max_pivot`

Let $L$ be a field in `Type`, let $v$ be a valuation with values in `WithZero (Multiplicative ℤ)`, let $\sigma : L \to L$ be a ring endomorphism, and let $n : \mathbb N$.

The implicit parameters are $L$, the field structure on $L$, the valuation structure on $L$, and $n$. The explicit parameters, in order, are:

1. $\sigma : L \to L$, a ring endomorphism;
2. $h_{\sigma v} : \forall x : L,\ v(\sigma x) = v(x)$;
3. $M$, an $n \times n$ matrix over $L$;
4. $h_M : U_\sigma(M)$;
5. $r : \mathbb N$;
6. $h_T : T_r(M)$;
7. $\rho : \operatorname{Fin} n$;
8. $h_{\rho r} : \rho.\mathrm{val} = r$;
9. $h_\rho : \rho < \operatorname{rev}(\rho)$.

Under these hypotheses, there exists an $n \times n$ matrix $k$ over $L$ such that:

1. $K_\sigma(k)$;
2. $T_r(kM)$;
3. the $(\rho,\rho)$-entry of $kM$ is nonzero;
4. for every $i : \operatorname{Fin} n$, if $\rho \le i$ and $i \le \operatorname{rev}(\rho)$, then
   

$$
v\bigl((kM)_{i,\rho}\bigr) \le v\bigl((kM)_{\rho,\rho}\bigr).
$$

Proof. The proof is classical. Let

$$
W = \{\, i : \operatorname{Fin} n \mid \rho \le i \le \operatorname{rev}(\rho) \,\}.
$$

Using `Formalism.UG.P.fIwasawa_col_zero` with $\rho$, one has $M_{i,\rho}=0$ whenever $\operatorname{rev}(\rho)<i$.

First the proof shows that some entry $M_{j,\rho}$ with $j\in W$ is nonzero. If all such entries were zero, then the Gram relation `Formalism.UG.P.fIwasawa_gram_un` evaluated at $(\operatorname{rev}\rho,\rho)$ would give

$$
1 = \sum_j \sigma\bigl(M_{\operatorname{rev} j,\operatorname{rev}\rho}\bigr) M_{j,\rho}.
$$

Every summand is zero: for $j<\rho$, `Formalism.UG.P.fIwasawa_rows` applied to $s=j$ (using $j.\mathrm{val}<r$, which follows from $h_{\rho r}$) gives $M_{\operatorname{rev} j,\operatorname{rev}\rho}=0$; for $\operatorname{rev}\rho<j$, `Formalism.UG.P.fIwasawa_col_zero` gives $M_{j,\rho}=0$; otherwise $j\in W$, and the supposition gives $M_{j,\rho}=0$. This contradiction gives a nonzero entry $M_{j_0,\rho}$ with $j_0\in W$.

Next choose $a_0\in W$ maximizing $v(M_{i,\rho})$ over $i\in W$. Since some entry in the column is nonzero, the maximal valuation is nonzero. The proof then finds a maximizer $a\in W$ with $a\ne \operatorname{rev}(a)$. If $a_0\ne \operatorname{rev}(a_0)$, take $a=a_0$. If $a_0=\operatorname{rev}(a_0)$, suppose no maximizer in $W$ is non-self-reverse. Then $a_0$ is the unique maximizer and every other $i\in W$ satisfies $v(M_{i,\rho})<v(M_{a_0,\rho})$. Now use `Formalism.UG.P.fIwasawa_iso` at $\rho$:

$$
\sum_j \sigma\bigl(M_{\operatorname{rev} j,\rho}\bigr) M_{j,\rho}=0.
$$

Split off the term $j=a_0$. Since $a_0=\operatorname{rev}(a_0)$, this term is

$$
\sigma(M_{a_0,\rho}) M_{a_0,\rho},
$$

whose valuation is $v(M_{a_0,\rho})^2$, positive because $M_{a_0,\rho}\ne0$. Every other term has valuation strictly less than $v(M_{a_0,\rho})^2$: if $j\in W$, one factor has valuation at most $v(M_{a_0,\rho})$ and the other is strictly smaller; if $j\notin W$, then either $j<\rho$ or $\operatorname{rev}\rho<j$, and `Formalism.UG.P.fIwasawa_col_zero` makes one factor zero. By the nonarchimedean inequality for sums, the sum of all terms except $a_0$ has valuation strictly less than $v(M_{a_0,\rho})^2$. But it equals the negative of the $a_0$-term, whose valuation is $v(M_{a_0,\rho})^2$, a contradiction. Hence there exists a maximizer $a\in W$ with $a\ne \operatorname{rev}(a)$.

Apply `Formalism.UG.P.fIwasawa_perm` to $\rho$ and $a$. The hypotheses $\rho\le a\le \operatorname{rev}(\rho)$ come from $a\in W$, and $a\ne \operatorname{rev}(a)$ is exactly the required condition. This gives a permutation $\pi$ of $\operatorname{Fin} n$ such that

- $\pi(\rho)=a$;
- $\pi$ commutes with reversal: $\pi(\operatorname{rev} i)=\operatorname{rev}(\pi i)$ for all $i$;
- $\pi i=i$ whenever $i<\rho$ or $\operatorname{rev}\rho<i$.

Let $k=P_\pi$, the associated permutation matrix.

Then $K_\sigma(k)$ holds. Indeed, `Formalism.UG.P.permMatrix_isUnitary_of_commute_rev` gives $U_\sigma(k)$ from the commutation of $\pi$ with reversal. The entries of a permutation matrix are $0$ or $1$, so each has valuation at most $1$; hence $I(k)$ holds directly.

Next, $T_r(kM)$ holds. For $j.\mathrm{val}<r$ and $j<i$, `Formalism.UG.P.permMatrix_mul_apply₂` gives

$$
(kM)_{i,j}=M_{\pi i,j}.
$$

If $i\in W$, then $\pi i\in W$, so $\rho\le \pi i$. Since $j.\mathrm{val}<r=\rho.\mathrm{val}$, we have $j<\rho\le \pi i$, and $h_T$ gives $M_{\pi i,j}=0$. If $i\notin W$, then $i<\rho$ or $\operatorname{rev}\rho<i$, so $\pi$ fixes $i$; then $h_T$ with $j<i$ gives $M_{i,j}=0$. Thus $kM$ is triangular up to $r$.

Finally,

$$
(kM)_{\rho,\rho}=M_{\pi\rho,\rho}=M_{a,\rho},
$$

which is nonzero because $a$ is a maximizer and some entry in the column has nonzero valuation. For any $i$ with $\rho\le i\le \operatorname{rev}\rho$, we have $i\in W$, hence $\pi i\in W$, and the maximality of $a$ gives

$$
v\bigl((kM)_{i,\rho}\bigr)
= v(M_{\pi i,\rho})
\le v(M_{a,\rho})
= v\bigl((kM)_{\rho,\rho}\bigr).
$$

This completes the proof.

## D2. `Formalism.UG.P.fIwasawa_E_fix`

Let $L$ be a field in `Type`, let $\sigma : L \to L$ be a ring endomorphism, and let $n : \mathbb N$. The final statement does not require the valuation instance.

The implicit parameters are $L$, the field structure on $L$, and $n$. The explicit parameters, in order, are:

1. $\sigma : L \to L$, a ring endomorphism;
2. $\rho : \operatorname{Fin} n$;
3. $z : \operatorname{Fin} n \to L$;
4. $c : L$;
5. $h_z : \forall t : \operatorname{Fin} n,\ z(t)\ne0 \to \rho<t \land t<\operatorname{rev}(\rho)$;
6. $w : \operatorname{Fin} n \to L$;
7. $h_{w\rho} : w(\rho)=0$;
8. $h_w : \forall t : \operatorname{Fin} n,\ \rho<t \to t<\operatorname{rev}(\rho) \to w(t)=0$.

Let $e$ be the unit vector with $e(\operatorname{rev}\rho)=1$ and $e(t)=0$ for $t\ne \operatorname{rev}\rho$. Then

$$
E_\sigma(e,z,c)\,w = w,
$$

where the product is matrix-vector multiplication.

Proof. First compute $H_\sigma(e,w)$. By the defining sum for $H_\sigma$,

$$
H_\sigma(e,w)=\sum_j \sigma\bigl(e(\operatorname{rev} j)\bigr) w_j.
$$

The vector $e(\operatorname{rev} j)$ is $1$ exactly when $\operatorname{rev} j=\operatorname{rev}\rho$, i.e. exactly when $j=\rho$, and is $0$ otherwise. Hence the sum reduces to $w_\rho$, which is zero by $h_{w\rho}$. Therefore

$$
H_\sigma(e,w)=0.
$$

Second compute $H_\sigma(z,w)$:

$$
H_\sigma(z,w)=\sum_j \sigma\bigl(z(\operatorname{rev} j)\bigr) w_j.
$$

If $z(\operatorname{rev} j)=0$, the $j$-th term is zero. If $z(\operatorname{rev} j)\ne0$, then $h_z$ applied to $\operatorname{rev} j$ gives

$$
\rho<\operatorname{rev} j
\quad\text{and}\quad
\operatorname{rev} j<\operatorname{rev}\rho.
$$

Reversing these inequalities gives

$$
\rho<j
\quad\text{and}\quad
j<\operatorname{rev}\rho,
$$

so $h_w$ gives $w_j=0$. Thus every term is zero, and

$$
H_\sigma(z,w)=0.
$$

Now use the vector formula `Formalism.UG.P.fIwasawa_E_mulVec`:

$$
E_\sigma(e,z,c)\,w
= w + H_\sigma(e,w)\,z - H_\sigma(z,w)\,e + (c\,H_\sigma(e,w))\,e.
$$

Substituting $H_\sigma(e,w)=0$ and $H_\sigma(z,w)=0$ gives

$$
E_\sigma(e,z,c)\,w = w,
$$

as required.
