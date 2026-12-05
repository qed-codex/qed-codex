---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/ReductionLemmaSecond.lean"
declarations: ["Formalism.DivisionValues.Rb.tw", "Formalism.DivisionValues.Rb.conjT_map_conj", "Formalism.DivisionValues.Rb.pos_real", "Formalism.DivisionValues.lemmaRb_of", "Formalism.DivisionValues.reduction_lemma_second"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c0f9e1062f4b72ee18fa7253a325722e4f16fdb95fabbadb3b0b140304684771", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 21, "undecided": 6, "verified": 5, "wrong": 10}
---

# Setting

Everything below is in a noncomputable section. The declarations D1–D19 lie in the namespace `Formalism.DivisionValues.Rb`; D20–D21 lie in `Formalism.DivisionValues`.

For D1–D19, except where the type does not mention it, $K$ is an implicit type in `Type` (universe 0), equipped with `Field K`, `NumberField K`, and `StarRing K`. The star operation on $K$ is written $a^\star$. The type $\mathbb C$ carries complex conjugation. The declarations D8 and D16 do not actually depend on $K$. D20 and D21 have no ambient $K$.

We write:
- $A^\varphi$ for the matrix obtained by applying a ring hom $\varphi$ entrywise;
- $A^{\mathsf H}$ for conjugate transpose;
- $A^{-1}$ for matrix inverse;
- $e_i$ for the standard vector with $1$ in position $i$ and $0$ elsewhere;
- $v.\mathrm{embedding}$ for the chosen complex embedding of an infinite place $v$;
- $\overline{\cdot}$ for complex conjugation;
- $\operatorname{re}$ for real part.

The complex order on $\mathbb C$ is in force. All uses of `InfinitePlace K` and `HeightOneSpectrum (𝓞 K)` are as in the reference material.

---

## D1. `Formalism.DivisionValues.Rb.tw`

For the fixed implicit $K$, let $\sigma : K \to \mathbb C$ be an explicit ring homomorphism. Define

$$
\operatorname{tw}(\sigma):K\to\mathbb C,\qquad 
\operatorname{tw}(\sigma)(a)=\overline{\sigma(a^\star)}.
$$

This is a ring homomorphism $K\to\mathbb C$.

---

## D2. `Formalism.DivisionValues.Rb.tw_apply`

For every $\sigma:K\to\mathbb C$ and $a:K$,

$$
\operatorname{tw}(\sigma)(a)=\overline{\sigma(a^\star)}.
$$

The proof is definitional equality.

---

## D3. `Formalism.DivisionValues.Rb.tw_tw`

For every $\sigma:K\to\mathbb C$,

$$
\operatorname{tw}(\operatorname{tw}(\sigma))=\sigma.
$$

The proof extends both ring homomorphisms to elements $a$, applies D2 twice, uses $a^{\star\star}=a$, and uses that complex conjugation is involutive.

---

## D4. `Formalism.DivisionValues.Rb.tw_conjugate`

For every $\sigma:K\to\mathbb C$,

$$
\operatorname{tw}\bigl(\operatorname{ComplexEmbedding.conjugate}(\sigma)\bigr)
=
\operatorname{ComplexEmbedding.conjugate}\bigl(\operatorname{tw}(\sigma)\bigr).
$$

The proof extends to elements and rewrites both sides using D2 and the defining equality for `ComplexEmbedding.conjugate`.

---

## D5. `Formalism.DivisionValues.Rb.plc`

For an explicit infinite place $v$ of $K$, define

$$
\operatorname{plc}(v)=\operatorname{InfinitePlace.mk}\bigl(\operatorname{tw}(v.\mathrm{embedding})\bigr).
$$

Thus $\operatorname{plc}(v)$ is the infinite place represented by the conjugate-twisted embedding of $v$.

---

## D6. `Formalism.DivisionValues.Rb.plc_plc`

For every infinite place $v$,

$$
\operatorname{plc}(\operatorname{plc}(v))=v.
$$

The proof unfolds `plc`, uses `InfinitePlace.embedding_mk_eq` to split the chosen embedding of the new place into the two possible representatives, and then uses D3, D4, and the standard identities relating `InfinitePlace.mk` with an embedding and with its conjugate.

---

## D7. `Formalism.DivisionValues.Rb.Qd`

For implicit natural numbers $n,D$, explicit matrices

$$
P\in M_{D\times n}(K),\qquad H\in M_{n\times n}(K),
$$

and an explicit ring homomorphism $\varphi:K\to\mathbb C$, define

$$
\operatorname{Qd}(P,H,\varphi)
=
\det\!\left(P^\varphi (H^\varphi)^{-1} (P^\varphi)^{\mathsf H}\right)\in\mathbb C.
$$

No invertibility hypothesis is imposed in the definition; the inverse is the field-valued matrix inverse.

---

## D8. `Formalism.DivisionValues.Rb.conjT_map_conj`

For arbitrary implicit types $m,k$ in `Type` and an explicit matrix $X:M_{m\times k}(\mathbb C)$,

$$
(\overline{X})^{\mathsf H}
=
\overline{X^{\mathsf H}}.
$$

Thus entrywise complex conjugation commutes with conjugate transpose. The proof extends to entries and simplifies.

---

## D9. `Formalism.DivisionValues.Rb.Qd_conjugate`

For $P,H,\varphi$ as in D7,

$$
\operatorname{Qd}\bigl(P,H,\operatorname{ComplexEmbedding.conjugate}(\varphi)\bigr)
=
\overline{\operatorname{Qd}(P,H,\varphi)}.
$$

The proof first shows that applying the conjugate embedding entrywise to $P$ and $H$ is the same as applying $\varphi$ and then complex-conjugating entries. It then rewrites `Qd`, uses that complex conjugation commutes with matrix inverse, with conjugate transpose by D8, with matrix multiplication, and with determinant.

---

## D10. `Formalism.DivisionValues.Rb.Qd_re_mk`

For $P,H,\varphi$,

$$
\operatorname{re}\!\left(
\operatorname{Qd}\bigl(P,H,(\operatorname{InfinitePlace.mk}\varphi).\mathrm{embedding}\bigr)
\right)
=
\operatorname{re}\!\left(\operatorname{Qd}(P,H,\varphi)\right).
$$

The proof uses `InfinitePlace.embedding_mk_eq`: the chosen embedding of the place is either $\varphi$ itself or its complex conjugate. In the first case the equality is trivial; in the second case it follows from D9 and the fact that a complex number and its conjugate have the same real part.

---

## D11. `Formalism.DivisionValues.Rb.Cmap`

For $P,H,\varphi$,

$$
\bigl(P H^{-1} P^{\mathsf H}\bigr)^\varphi
=
P^\varphi (H^\varphi)^{-1} (P^{\operatorname{tw}\varphi})^{\mathsf H}.
$$

The proof distributes entrywise mapping over multiplication, uses that mapping by $\varphi$ commutes with matrix inverse, and checks the conjugate-transpose identity entrywise using the definition of `tw`.

---

## D12. `Formalism.DivisionValues.Rb.Hmap_tw`

Let $K_0$ be an explicit subfield of $K$ satisfying `IsCMSub K0`. Let $H\in M_{n\times n}(K)$ have all entries in $K_0$. Then for every $\varphi:K\to\mathbb C$,

$$
H^{\operatorname{tw}\varphi}=H^\varphi.
$$

The proof checks entries. For $a\in K_0$, the CM condition gives $\varphi(a^\star)=\overline{\varphi(a)}$. Hence

$$
\operatorname{tw}\varphi(a)=\overline{\varphi(a^\star)}=\varphi(a).
$$

---

## D13. `Formalism.DivisionValues.Rb.gramStd`

For every family $X$ of $d\times d$ complex matrices indexed by infinite places, every infinite place $v$, and the standard basis $e_i$ of $K^d$,

$$
\operatorname{gram}\bigl(X,v,(e_i)_{i=1}^d\bigr)=\operatorname{metMat}(X,v).
$$

The proof compares entries. It unfolds `gram` and uses the identity expressing `majAt` through `metMat`, the fact that `cv` sends standard vectors to standard vectors, and the dot-product identity for standard vectors.

---

## D14. `Formalism.DivisionValues.Rb.gramR_std`

For every $\Gamma\in M_{D\times D}(K)$,

$$
\operatorname{gramR}\bigl(\Gamma,(e_i)_{i=1}^D\bigr)=\det(\Gamma).
$$

The proof shows that the star of a standard basis vector is itself, so the Gram matrix appearing in `gramR` is exactly $\Gamma$. Taking determinants gives the result.

---

## D15. `Formalism.DivisionValues.Rb.metMat_posDef`

Let $X$ be a family of $d\times d$ complex matrices indexed by infinite places, let $v$ be an infinite place, and suppose $\det(X v)$ is a unit. Then

$$
\operatorname{metMat}(X,v)
$$

is positive definite.
The proof writes

$$
\operatorname{metMat}(X,v)=((X v)^{-1})^{\mathsf H}(X v)^{-1},
$$

applies the standard positive-definiteness result for a conjugate-transpose product, and uses that multiplication by $(X v)^{-1}$ is injective because its determinant is a unit.

---

## D16. `Formalism.DivisionValues.Rb.pos_real`

For $z\in\mathbb C$, if $0<z$ in the complex order, then

$$
z=(z.\operatorname{re})_{\mathbb C}
\quad\text{and}\quad
0<z.\operatorname{re}.
$$

The proof uses the definition of the complex order to obtain that the real part of $z$ is positive and the imaginary part is zero, then reconstructs $z$ from its real part.

---

## D17. `Formalism.DivisionValues.Rb.Qd_place`

Let $P\in M_{D\times n}(K)$, $H\in M_{n\times n}(K)$, let $X_Q$ be a family of $D\times D$ complex matrices indexed by infinite places, suppose $X_Q$ satisfies `IsQuotMetric P H XQ`, and let $u$ be an infinite place. Then

$$
\operatorname{Qd}(P,H,u.\mathrm{embedding})
=
\det(\operatorname{metMat}(X_Q,u))^{-1}.
$$

The proof uses the second part of `IsQuotMetric`, which says that $\operatorname{metMat}(X_Q,u)$ is the inverse of

$$
P^{u.\mathrm{embedding}}(H^{u.\mathrm{embedding}})^{-1}(P^{u.\mathrm{embedding}})^{\mathsf H}.
$$

Then it applies determinant, the determinant of an inverse, and involutivity of inversion in $\mathbb C$.

---

## D18. `Formalism.DivisionValues.Rb.Qd_place_re`

With the same hypotheses as D17,

$$
\operatorname{re}\!\left(\operatorname{Qd}(P,H,u.\mathrm{embedding})\right)
=
\left(\operatorname{re}\det(\operatorname{metMat}(X_Q,u))\right)^{-1},
$$

and

$$
0<\operatorname{re}\det(\operatorname{metMat}(X_Q,u)).
$$

The proof first uses D15 to see that $\operatorname{metMat}(X_Q,u)$ is positive definite, hence its determinant is positive in the complex order. D16 writes this determinant as a positive real number. Combining this with D17 gives the formula for the real part.

---

## D19. `Formalism.DivisionValues.Rb.place_ineq`

Assume `DetCS` as an explicit hypothesis. Let $K_0$ be an explicit subfield of $K$ satisfying `IsCMSub K0`. Let $n,D$ be natural numbers. Let

$$
H\in M_{n\times n}(K)
$$

have all entries in $K_0$, and assume $H^{v.\mathrm{embedding}}$ is positive definite for every infinite place $v$. Let

$$
P\in M_{D\times n}(K),
$$

let $X_Q$ be a family of $D\times D$ complex matrices satisfying `IsQuotMetric P H XQ`, assume

$$
\det(P H^{-1} P^{\mathsf H})\ne 0,
$$

and let $v$ be an infinite place. Then

$$
\operatorname{re}\det(\operatorname{metMat}(X_Q,v))
\cdot
\operatorname{re}\det(\operatorname{metMat}(X_Q,\operatorname{plc}(v)))
\le
\left(\left\|v.\mathrm{embedding}\bigl(\det(P H^{-1}P^{\mathsf H})\bigr)\right\|^2\right)^{-1}.
$$

The proof applies the determinant Cauchy–Schwarz hypothesis `DetCS` to the positive definite matrix $(H^{v.\mathrm{embedding}})^{-1}$, with $A=P^{v.\mathrm{embedding}}$ and $B=P^{\operatorname{tw}(v.\mathrm{embedding})}$. It uses D11 to identify $v.\mathrm{embedding}(\det(P H^{-1}P^{\mathsf H}))$ with the determinant appearing in the Cauchy–Schwarz inequality. It uses D18 to replace the two determinant real parts by inverse real parts of the corresponding `metMat` determinants, and D12 to replace $H^{\operatorname{tw}(v.\mathrm{embedding})}$ by $H^{v.\mathrm{embedding}}$ under the CM hypothesis. Finally, positivity of the relevant real parts allows the inequality to be inverted by the standard comparison between an inequality and its inverse.

---

## D20. `Formalism.DivisionValues.lemmaRb_of`

The theorem takes, in this order, explicit hypotheses

$$
hPF:\operatorname{ProdFormula},\quad
hCS:\operatorname{DetCS},\quad
hLB:\operatorname{LcvBasis},\quad
hIC:\operatorname{IdxChange},\quad
hVB:\operatorname{ValBasic},\quad
hGC:\operatorname{GramChange},\quad
hFC:\operatorname{FinsumConj}.
$$

It concludes

$$
\operatorname{LemmaRb}.
$$

The proof is as follows.

Fix the data quantified by `LemmaRb`: a totally complex number field $K$, a CM subfield $K_0$, a conjugate infinite place $v_0$, matrices $H,P$, a quotient metric family $X_Q$, a lattice $M$, and local bases $e_w$ for the lattice $\operatorname{matLat}(P,M)$ at every height-one place $w$.

First, $\operatorname{matLat}(P,M)$ is shown to be a lattice. Since $M$ is a lattice and $P$ is surjective on the underlying vector spaces, the image $\operatorname{matLat}(P,M)$ is finitely generated and has span top.

Let $e_i$ be the standard basis of $K^D$. It is linearly independent. Apply the hypothesis `hLB` to $X_Q$, the lattice $\operatorname{matLat}(P,M)$, and this standard basis. This gives finiteness of the support of

$$
w\mapsto \operatorname{lw}(w)\operatorname{idx}_w(\operatorname{span}(e_i),\operatorname{matLat}(P,M)),
$$

and gives the covolume formula for $\operatorname{lcv}(X_Q,\operatorname{matLat}(P,M))$ in terms of the determinants of $\operatorname{gram}(X_Q,v,e_i)$ and the finite sum of the local indices.

Next, set

$$
G_0=\operatorname{gramR}(\operatorname{quotGram}(P,H),e_i).
$$

Using D14 and the definition of `quotGram`, one gets

$$
G_0=\det(P H^{-1}P^{\mathsf H})^{-1}.
$$

The determinant $\det(P H^{-1}P^{\mathsf H})$ is nonzero: using the conjugate-place hypothesis on $v_0$, D17, and D15, its image under $v_0.\mathrm{embedding}$ equals the inverse of a positive real determinant, hence cannot be zero. Therefore $G_0\ne0$.

Apply `hPF` to $G_0$. This gives finiteness of the support of

$$
w\mapsto \operatorname{lw}(w)\operatorname{vw}_w(G_0)
$$

and gives the product formula

$$
\frac{2}{[K:\mathbb Q]}\sum_v \log\|v.\mathrm{embedding}(G_0)\|
=
\sum_w \operatorname{lw}(w)\operatorname{vw}_w(G_0).
$$

For each infinite place $v$, D18 gives positivity of the real determinants of $\operatorname{metMat}(X_Q,v)$ and $\operatorname{metMat}(X_Q,\operatorname{plc}(v))$. D19 gives the inequality

$$
\operatorname{re}\det(\operatorname{metMat}(X_Q,v))
\cdot
\operatorname{re}\det(\operatorname{metMat}(X_Q,\operatorname{plc}(v)))
\le
\left(\|v.\mathrm{embedding}(\det(P H^{-1}P^{\mathsf H}))\|^2\right)^{-1}.
$$

Taking logarithms and using $G_0=\det(P H^{-1}P^{\mathsf H})^{-1}$ yields

$$
\log\operatorname{re}\det(\operatorname{metMat}(X_Q,v))
+
\log\operatorname{re}\det(\operatorname{metMat}(X_Q,\operatorname{plc}(v)))
\le
2\log\|v.\mathrm{embedding}(G_0)\|.
$$

Summing over $v$, and using D6 that $\operatorname{plc}$ is an involution, the two summands on the left combine to twice the same sum. D13 identifies $\operatorname{gram}(X_Q,v,e_i)$ with $\operatorname{metMat}(X_Q,v)$. Hence

$$
\sum_v \log\det(\operatorname{gram}(X_Q,v,e_i)).\operatorname{re}
\le
\sum_v \log\|v.\mathrm{embedding}(G_0)\|.
$$

Multiplying by the nonnegative factor $2/[K:\mathbb Q]$ and using the product formula for $G_0$ gives

$$
\frac{2}{[K:\mathbb Q]}
\sum_v \log\det(\operatorname{gram}(X_Q,v,e_i)).\operatorname{re}
\le
\sum_w \operatorname{lw}(w)\operatorname{vw}_w(G_0).
$$

Now fix a height-one place $w$. Write the local basis $e_w$ as

$$
e_w(i)=\sum_k \gamma_{k i} e_k
$$

for a matrix $\gamma$. Because $e_w$ is linearly independent, $\det\gamma\ne0$. Apply `hIC` to the lattice $\operatorname{matLat}(P,M)$, the standard basis, the place $w$, and this matrix $\gamma$. This gives

$$
\operatorname{idx}_w(\operatorname{span}(e_i),\operatorname{matLat}(P,M))
=
\operatorname{vw}_w(\det\gamma),
$$

and similarly at the conjugate place $\operatorname{plc}(w)$:

$$
\operatorname{idx}_{\operatorname{plc}(w)}(\operatorname{span}(e_i),\operatorname{matLat}(P,M))
=
\operatorname{vw}_{\operatorname{plc}(w)}(\det\gamma).
$$

Apply `hGC` to obtain

$$
\operatorname{gramR}(\operatorname{quotGram}(P,H),e_w)
=
(\det\gamma)^\star(\det\gamma)\,
\operatorname{gramR}(\operatorname{quotGram}(P,H),e_i).
$$

Using `hVB`, the valuation is multiplicative, and

$$
\operatorname{vw}_w((\det\gamma)^\star)
=
\operatorname{vw}_{\operatorname{plc}(w)}(\det\gamma),
\qquad
\operatorname{lw}(\operatorname{plc}(w))=\operatorname{lw}(w).
$$

Combining these gives the pointwise identity

$$
\begin{aligned}
&\operatorname{lw}(w)\operatorname{vw}_w(\operatorname{gramR}(\operatorname{quotGram}(P,H),e_w))\\
&=
\operatorname{lw}(w)\operatorname{vw}_w(G_0)
+
\operatorname{lw}(w)\operatorname{idx}_w(\operatorname{span}(e_i),\operatorname{matLat}(P,M))\\
&\qquad+
\operatorname{lw}(\operatorname{plc}(w))\operatorname{idx}_{\operatorname{plc}(w)}(\operatorname{span}(e_i),\operatorname{matLat}(P,M)).
\end{aligned}
$$

Using `hVB`, the map $\operatorname{plc}$ is injective. Together with the finiteness from `hLB`, this gives finiteness of the support of the conjugate-place index term. Combining finite supports under addition gives finiteness of the required support for

$$
w\mapsto \operatorname{lw}(w)\operatorname{vw}_w(\operatorname{gramR}(\operatorname{quotGram}(P,H),e_w)).
$$

Finally, rewrite the finite sum of the pointwise identity. Distribute over the finite supports, apply `hFC` to replace the sum over $\operatorname{plc}(w)$ of the index term by the same sum over $w$, and use the covolume formula from `hLB` together with the earlier inequality. This yields

$$
\operatorname{lcv}(X_Q,\operatorname{matLat}(P,M))
\le
\sum_w \operatorname{lw}(w)\operatorname{vw}_w(\operatorname{gramR}(\operatorname{quotGram}(P,H),e_w)),
$$

which is the inequality required by `LemmaRb`.

---

## D21. `Formalism.DivisionValues.reduction_lemma_second`

There are no hypotheses. The theorem concludes

$$
\operatorname{LemmaRb}.
$$

The proof is exactly an application of D20, `Formalism.DivisionValues.lemmaRb_of`, with the seven hypotheses supplied in order by:
1. `Formalism.DivisionValues.prod_formula'`;
2. `Formalism.DivisionValues.determinant_cauchy_schwarz`;
3. `Formalism.DivisionValues.covolume_via_basis`;
4. `Formalism.DivisionValues.index_change_formula`;
5. `Formalism.DivisionValues.valuation_basic_properties`;
6. `Formalism.DivisionValues.gram_matrix_change`;
7. `Formalism.DivisionValues.finite_sum_conjugation`.
