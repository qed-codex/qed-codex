---
module: "src/Formalism/ThickAverageLoss/ThickAverageProofs/Balance.lean"
declarations: ["Formalism.D5.Bal.zmod_two_ne_zero_iff_eq_one", "Formalism.D5.Bal.inPhi_add_topPl", "Formalism.D5.Bal.card_S", "Formalism.D5.Bal.card_G_eq", "Formalism.D5.Bal.phiSet_card_ne_zero", "Formalism.D5.Bal.chC_neg", "Formalism.D5.Bal.chC_mul_self", "Formalism.D5.Bal.chC_sq", "Formalism.D5.Bal.mul_chC_eq_zero_iff", "Formalism.D5.Bal.chC_ne_zero", "Formalism.D5.Bal.sum_neg_eq", "Formalism.D5.character_sum_balance"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d6a506c2ce867153e2dc6638cde7dbc28aaf35723adf3d7b07c9be087bc0a75f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 16, "undecided": 1, "verified": 12, "wrong": 3}
---

# Setting

The module is a `noncomputable section`. Declarations D1–D15 are in the namespace `Formalism.D5.Bal`; D16 is in the namespace `Formalism.D5` and uses the preceding `Bal` results.

Throughout D2–D13 and D15–D16, $H$ is a type in `Type` (universe 0) equipped with `AddCommGroup H`, `Fintype H`, and `DecidableEq H`. D1 and D14 do not depend on $H$. D3 additionally has a type $\beta$ in `Type*` with an `AddCommMonoid β` structure.

The imported notation and objects used include `E0`, `InPhi`, `cconj`, `topPl`, `PhiSet`, `CycHost`, `GC`, `askTop`, `ledTop`, `balTop`, and `Balance`, with their reference meanings. We write `univ` for the finite universal set, `filter` for finite-set filtering, `Icc 1 N` for the natural interval $\{1,\dots,N\}$, and `⌊x⌋₊` for the natural-number floor. Also `Λ` is the von Mangoldt function, $\gamma$ is `Real.eulerMascheroniConstant`, and `.re` denotes complex real part. For additive characters, the character denoted `0` is the trivial character with constant value $1$, and multiplication of characters is pointwise.

---

## D1. `Formalism.D5.Bal.zmod_two_ne_zero_iff_eq_one`

For every $e\in \mathbb Z/2\mathbb Z$,

$$
\neg(e=0)\iff e=1.
$$

The proof is finite case analysis on the two elements of $\mathbb Z/2\mathbb Z$.

---

## D2. `Formalism.D5.Bal.inPhi_add_topPl`

For any $H$ as above, any $g:E0\times H$, and any $t:H$,

$$
\operatorname{InPhi}(g+\operatorname{topPl} t)\iff \operatorname{InPhi} g.
$$

The proof observes that the first coordinate of $g+\operatorname{topPl} t$ is the first coordinate of $g$ plus $0$, and then simplifies.

---

## D3. `Formalism.D5.Bal.sum_S_rho`

Let $\beta$ be a type in any universe with `AddCommMonoid β`, let $t:H$, and let $F:E0\times H\to\beta$. Then

$$
\sum_{\substack{g:E0\times H\\ \neg \operatorname{InPhi}(g+\operatorname{topPl} t)}}
F(\operatorname{cconj}+g+\operatorname{topPl} t)
=
\sum_{\rho\in \operatorname{PhiSet}(H)} F(\rho).
$$

The proof constructs the bijection

$$
g\longmapsto \operatorname{cconj}+g+\operatorname{topPl} t
$$

from the filtered set on the left to `PhiSet`, with inverse

$$
\rho\longmapsto \rho-\operatorname{cconj}-\operatorname{topPl} t.
$$

For the forward direction, if $g$ is not in $\operatorname{InPhi}(g+\operatorname{topPl} t)$, then $g$'s first coordinate is nonzero; in $\mathbb Z/2\mathbb Z$ it is therefore $1$, so adding `cconj`, whose first coordinate is $1$, gives first coordinate $0$. For the inverse direction, if $\rho\in \operatorname{PhiSet}$, then $\rho$'s first coordinate is $0$; subtracting `cconj` and `topPl` gives first coordinate $1$, hence the resulting element is not in the left filter, using D2. The two composites are the identity by cancellation in the abelian group $E0\times H$. Finally, the sum is reindexed along this bijection.

---

## D4. `Formalism.D5.Bal.card_S`

For every $t:H$,

$$
\left|\{g:E0\times H\mid \neg \operatorname{InPhi}(g+\operatorname{topPl} t)\}\right|
=
|\operatorname{PhiSet}(H)|.
$$

The proof writes both cardinalities as sums of the constant function $1$ and applies D3 with $\beta=\mathbb N$ and $F$ constantly $1$.

---

## D5. `Formalism.D5.Bal.card_G_eq`

For any $H$ as above,

$$
|E0\times H|_{\mathbb C}=2\,|\operatorname{PhiSet}(H)|_{\mathbb C},
$$

where both cardinalities are cast to $\mathbb C$.

The proof partitions the universal finite set into the elements satisfying `InPhi` and those not satisfying it. The `InPhi` part is exactly `PhiSet` by definition. The non-`InPhi` part has cardinality $|\operatorname{PhiSet}(H)|$ by D4 with $t=0$, using D2 to identify the relevant filter. Thus the total cardinality is the sum of two copies of $|\operatorname{PhiSet}(H)|$, and after casting to $\mathbb C$ this gives the stated equality.

---

## D6. `Formalism.D5.Bal.phiSet_card_ne_zero`

For any $H$ as above,

$$
(|\operatorname{PhiSet}(H)|:\mathbb C)\ne 0.
$$

The proof notes that the zero element of $E0\times H$ lies in `PhiSet`, since its first coordinate is $0$. Hence the natural cardinality of `PhiSet` is positive, so its cast to $\mathbb C$ is nonzero.

---

## D7. `Formalism.D5.Bal.chC_neg`

For any `CycHost H` object $Hs$ and any $g:E0\times H$,

$$
Hs.\mathrm{chC}(-g)=Hs.\mathrm{chC}(g).
$$

The proof rewrites both sides using the field $Hs.\mathrm{chC\_apply}$, which says that the value is $\operatorname{sgn2}$ of the first coordinate. In $\mathbb Z/2\mathbb Z$, the first coordinate of $-g$ equals the first coordinate of $g$, so the values agree.

---

## D8. `Formalism.D5.Bal.chC_mul_self`

For any $Hs:\operatorname{CycHost} H$,

$$
Hs.\mathrm{chC}\cdot Hs.\mathrm{chC}=0,
$$

where $0$ denotes the trivial additive character. Equivalently, the pointwise square of $Hs.\mathrm{chC}$ is the constant character $1$.

The proof applies extensionality for additive characters. For each $g$, the value of the product is

$$
Hs.\mathrm{chC}(g)\,Hs.\mathrm{chC}(g).
$$

Using $Hs.\mathrm{chC\_apply}$, this is $\operatorname{sgn2}(g_{1})^{2}$. The function $\operatorname{sgn2}$ takes only the values $1$ and $-1$, so its square is always $1$, which is the value of the trivial character at $g$.

---

## D9. `Formalism.D5.Bal.chC_sq`

For any $Hs:\operatorname{CycHost} H$ and any $g:E0\times H$,

$$
Hs.\mathrm{chC}(g)\cdot Hs.\mathrm{chC}(g)=1.
$$

The proof rewrites the left side as the value at $g$ of the product character $Hs.\mathrm{chC}\cdot Hs.\mathrm{chC}$, uses D8 to identify this product with the trivial character $0$, and then evaluates the trivial character at $g$ to get $1$.

---

## D10. `Formalism.D5.Bal.mul_chC_eq_zero_iff`

For any $Hs:\operatorname{CycHost} H$ and any additive character $\psi:E0\times H\to\mathbb C$,

$$
\psi\cdot Hs.\mathrm{chC}=0
\iff
\psi=Hs.\mathrm{chC}.
$$

Here again $0$ is the trivial character.

For the forward implication, evaluate the equality at an arbitrary $g$. This gives

$$
\psi(g)\,Hs.\mathrm{chC}(g)=1.
$$

Using D9,

$$
Hs.\mathrm{chC}(g)=Hs.\mathrm{chC}(g)\bigl(Hs.\mathrm{chC}(g)\bigr)^2
$$

in the appropriate rearranged form, one obtains

$$
\psi(g)=Hs.\mathrm{chC}(g).
$$

Since $g$ was arbitrary, character extensionality gives $\psi=Hs.\mathrm{chC}$. For the reverse implication, if $\psi=Hs.\mathrm{chC}$, then $\psi\cdot Hs.\mathrm{chC}=Hs.\mathrm{chC}\cdot Hs.\mathrm{chC}=0$ by D8.

---

## D11. `Formalism.D5.Bal.chC_ne_zero`

For any $Hs:\operatorname{CycHost} H$,

$$
Hs.\mathrm{chC}\ne 0.
$$

The proof assumes $Hs.\mathrm{chC}=0$ and evaluates at $\operatorname{cconj}$. The trivial character has value $1$ at $\operatorname{cconj}$. On the other hand, the first coordinate of $\operatorname{cconj}$ is $1$, and $Hs.\mathrm{chC\_apply}$ makes the value $\operatorname{sgn2}(1)=-1$, since $1\ne 0$ in $\mathbb Z/2\mathbb Z$. This is a contradiction.

---

## D12. `Formalism.D5.Bal.sum_neg_eq`

For any function $F:E0\times H\to\mathbb C$,

$$
\sum_{g:E0\times H}F(-g)=\sum_{g:E0\times H}F(g).
$$

The proof uses that negation is an equivalence of the finite abelian group $E0\times H$, and reindexes the finite sum along it.

---

## D13. `Formalism.D5.Bal.sum_S_char`

Let $Hs:\operatorname{CycHost} H$, $t:H$, and let $\psi:E0\times H\to\mathbb C$ be an additive character with $\psi\ne 0$. Then

$$
\sum_{\substack{g:E0\times H\\ \neg \operatorname{InPhi}(g+\operatorname{topPl} t)}}
\psi(-g)
=
\begin{cases}
-|\operatorname{PhiSet}(H)|_{\mathbb C}, & \psi=Hs.\mathrm{chC},\\
0, & \psi\ne Hs.\mathrm{chC}.
\end{cases}
$$

The proof first uses D2 and the explicit formula for $Hs.\mathrm{chC}$ to establish the pointwise indicator identity

$$
\mathbf 1_{\neg \operatorname{InPhi}(g+\operatorname{topPl} t)}
=
\frac{1-Hs.\mathrm{chC}(g)}{2}.
$$

Therefore the filtered sum equals

$$
\frac12\left(
\sum_{g}\psi(-g)
-
\sum_{g}\psi(-g)Hs.\mathrm{chC}(g)
\right).
$$

The first sum is $0$ because $\psi\ne 0$ is a nontrivial additive character. For the second sum, D7 gives

$$
\psi(-g)Hs.\mathrm{chC}(g)=(\psi\cdot Hs.\mathrm{chC})(-g),
$$

and D12 converts the sum over $-g$ to the sum over $g$. If $\psi=Hs.\mathrm{chC}$, then $\psi\cdot Hs.\mathrm{chC}=Hs.\mathrm{chC}\cdot Hs.\mathrm{chC}=0$ by D8, so this sum is the total cardinality $|E0\times H|=2|\operatorname{PhiSet}(H)|$ by D5; the displayed value is $-|\operatorname{PhiSet}(H)|$. If $\psi\ne Hs.\mathrm{chC}$, then D10 implies $\psi\cdot Hs.\mathrm{chC}\ne 0$, so its total character sum is $0$, giving the second displayed value.

---

## D14. `Formalism.D5.Bal.term_real`

For real numbers $a,w$, a natural number $n$, and hypothesis $w\ne 0$,

$$
\frac{a}{n}-w
=
w\left(\frac{a/w}{n}-1\right).
$$

The proof is elementary field algebra over $\mathbb R$, using $w\ne 0$.

---

## D15. `Formalism.D5.Bal.askC_eq`

Let $Hs:\operatorname{CycHost} H$, let $\psi:E0\times H\to\mathbb C$ be an additive character, let $a,w\in\mathbb R$, and assume $0<a$ and $0<w$. Then

$$
\sum_{n\in \operatorname{Icc}\left(1,\left\lfloor a/w\right\rfloor_{\mathbb N}\right)}
\Lambda(n)\,Hs.\mathrm{cv}(\psi,n)\left(\frac{a}{n}-w\right)_{\mathbb C}
=
w_{\mathbb C}\,GC(Hs,\psi,a/w)
+
\begin{cases}
\left(a\log a-a\log w-(1+\gamma)a\right)_{\mathbb C},
& \psi=0,\\[2mm]
-a_{\mathbb C}\,Hs.\mathrm{ell}(\psi),
& \psi\ne 0,
\end{cases}
$$

where the left summands are understood as complex numbers via the displayed real factors.

The proof uses D14, since $w>0$ implies $w\ne 0$, to rewrite each term

$$
\frac{a}{n}-w
=
w\left(\frac{a/w}{n}-1\right).
$$

Thus the whole sum is $w$ times the corresponding sum with $a/w$ in place of $a$.

If $\psi=0$, the field $Hs.\mathrm{cv}(0,n)=1$, so the sum becomes

$$
w\cdot \operatorname{Sz}(a/w).
$$

Using the definition of `Gz`,

$$
Gz(a/w)=\operatorname{Sz}(a/w)-(a/w)\log(a/w)+(1+\gamma)(a/w),
$$

and the identity $\log(a/w)=\log a-\log w$, together with $w(a/w)=a$, gives

$$
w\,Gz(a/w)+\bigl(a\log a-a\log w-(1+\gamma)a\bigr)
=
w\,\operatorname{Sz}(a/w).
$$

Since $GC(Hs,0,a/w)=Gz(a/w)$, this is the stated $\psi=0$ case.

If $\psi\ne 0$, the definition of `GC` gives

$$
GC(Hs,\psi,a/w)
=
\sum_{n}\Lambda(n)Hs.\mathrm{cv}(\psi,n)\left(\frac{a/w}{n}-1\right)
+
\frac{a}{w}\,Hs.\mathrm{ell}(\psi).
$$

Multiplying by $w$ and subtracting $a\,Hs.\mathrm{ell}(\psi)$, using $w(a/w)=a$, yields exactly the left-hand sum.

---

## D16. `Formalism.D5.character_sum_balance`

For every $H$ as above,

$$
\operatorname{Balance}(H)
$$

holds. Explicitly, for every $Hs:\operatorname{CycHost} H$, every real $a$, every $t:H$, and every function $W:E0\times H\to\mathbb R$, if $0<a$ and $W(\rho)>0$ for every $\rho:E0\times H$, then

$$
\operatorname{askTop}(Hs,a,t,W)-\operatorname{ledTop}(Hs,a,W)
=
\operatorname{balTop}(Hs,a,t,W).
$$

The proof proceeds as follows.

1. Let
   

$$
C=|\operatorname{PhiSet}(H)|.
$$

   By D6, $C\ne 0$, including after casting to $\mathbb C$ and to $\mathbb R$.

2. Let
   

$$
S_t=\{g:E0\times H\mid \neg \operatorname{InPhi}(g+\operatorname{topPl} t)\}.
$$

   For $g\in S_t$, set
   

$$
x_g=W(\operatorname{cconj}+g+\operatorname{topPl} t).
$$

   The hypothesis $W>0$ gives $x_g>0$.

3. Unfold `askTop` and `vonMangoldtClassSum`. For each $g\in S_t$, apply D15 with $a$ and $x_g$ to the inner sum over $n$ and each character $\psi$. Use D5,
   

$$
|E0\times H|_{\mathbb C}=2C,
$$

   to replace the factor $2/|E0\times H|$ by $1/C$. This gives
   

$$
\operatorname{askTop}
   =
   \operatorname{Re}\left(
   \frac1C
   \sum_{g\in S_t}
   \sum_{\psi}
   \left[
   \psi(-g)\,x_g\,GC(Hs,\psi,a/x_g)
   +
   \psi(-g)\,
   \begin{cases}
   a\log a-a\log x_g-(1+\gamma)a, & \psi=0,\\
   -a\,Hs.\mathrm{ell}(\psi), & \psi\ne 0.
   \end{cases}
   \right]
   \right).
$$

4. Split the inner sum into the $GC$-part and the remaining part. The $GC$-part is exactly the real part defining `balTop`:
   

$$
\operatorname{balTop}
   =
   \operatorname{Re}\left(
   \frac1C
   \sum_{g\in S_t}
   \sum_{\psi}
   \psi(-g)\,x_g\,GC(Hs,\psi,a/x_g)
   \right).
$$

5. It remains to identify the real part of the remaining part with `ledTop`. For the $\psi=0$ term, the contribution is
   

$$
\sum_{g\in S_t}\bigl(a\log a-a\log x_g-(1+\gamma)a\bigr).
$$

   By D4, $|S_t|=C$. By D3 with $F(\rho)=\log(W(\rho))$, the sum of $\log x_g$ over $g\in S_t$ equals
   

$$
\sum_{\rho\in \operatorname{PhiSet}(H)}\log(W(\rho)).
$$

   Hence this contribution is
   

$$
C(a\log a-(1+\gamma)a)
   -
   a\sum_{\rho\in \operatorname{PhiSet}(H)}\log(W(\rho)).
$$

6. For the nonzero-character terms, swap the finite sums over $g$ and over $\psi\ne 0$. By D13, for each $\psi\ne 0$,
   

$$
\sum_{g\in S_t}\psi(-g)
   =
   \begin{cases}
   -C, & \psi=Hs.\mathrm{chC},\\
   0, & \psi\ne Hs.\mathrm{chC}.
   \end{cases}
$$

   Since D11 gives $Hs.\mathrm{chC}\ne 0$, the character $Hs.\mathrm{chC}$ occurs in the sum over $\psi\ne 0$. Thus the total nonzero-character contribution is
   

$$
(-a\,Hs.\mathrm{ell}(Hs.\mathrm{chC}))(-C)
   =
   C\,a\,Hs.\mathrm{ell}(Hs.\mathrm{chC}).
$$

7. Combining the two contributions and multiplying by $1/C$, then taking real parts, gives
   

$$
a\log a-(1+\gamma)a
   -
   \frac{a}{C}\sum_{\rho\in \operatorname{PhiSet}(H)}\log(W(\rho))
   +
   a\,\operatorname{Re}(Hs.\mathrm{ell}(Hs.\mathrm{chC})).
$$

   This is exactly
   

$$
\operatorname{ledTop}(Hs,a,W)
   =
   a\left(
   \log a-1-\gamma+\operatorname{Re}(Hs.\mathrm{ell}(Hs.\mathrm{chC}))
   -
   \frac1C\sum_{\rho\in \operatorname{PhiSet}(H)}\log(W(\rho))
   \right).
$$

Therefore

$$
\operatorname{askTop}(Hs,a,t,W)
=
\operatorname{balTop}(Hs,a,t,W)+\operatorname{ledTop}(Hs,a,W),
$$

which rearranges to the required equality

$$
\operatorname{askTop}(Hs,a,t,W)-\operatorname{ledTop}(Hs,a,W)
=
\operatorname{balTop}(Hs,a,t,W).
$$

This proves `Balance` for every $H$ as in the setting.
