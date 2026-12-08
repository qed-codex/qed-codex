---
module: "src/Development/AbelianVarietyTheory/Proofs/FoundationProofs/CentralIdempotentIrreducibleCharacterProps.lean"
declarations: ["GlobalTheory.BadShare.ZCalc.character_inv", "GlobalTheory.BadShare.ZCalc.op_zc", "GlobalTheory.BadShare.ZCalc.conv_zc_of_scalar", "GlobalTheory.BadShare.ZCalc.op_conv_eq", "GlobalTheory.BadShare.ZCalc.rk_eq_trace", "GlobalTheory.BadShare.ZCalc.zc_calc"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "473c1893acfae39adbae7a335da3a653d89a5534aab37be7d8ccd02ebba49d35", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 6, "wrong": 0}
---

# Setting

This module is a noncomputable section. It opens `Polynomial`, `Classical`, and `GlobalTheory.BadShare`, and works inside the namespace `GlobalTheory.BadShare.ZCalc`.

For D1–D5 there is an ambient implicit type $G$ in `Type` with a group structure and a `Fintype` instance, so $G$ is a finite group. The complex field is denoted $\mathbb C$. A term $V : \mathrm{FDRep}\,\mathbb C\,G$ is a finite-dimensional complex representation of $G$; its character is written $\chi_V$, corresponding to `V.character`. Its representation homomorphism is written $\rho_V$, corresponding to `V.ρ`. The notation $|G|$ means the complex cast of `Fintype.card G`.

The reference definitions `conv`, `op`, `rk`, `IsProj`, and `zc` are used with their meanings from the supplied reference material, as are `PI.CharIdem.charIdem`, `PI.CharIdem.act`, and `PI.CharIdemW.Scalar`. The complex conjugate is `starRingEnd ℂ`.

---

## D1. `GlobalTheory.BadShare.ZCalc.character_inv`

Let $G$ be a finite group, let $V$ be a finite-dimensional complex representation of $G$, and let $t\in G$. Then

$$
\chi_V(t^{-1}) = \overline{\chi_V(t)}.
$$

Proof. Choose a finite $\mathbb C$-basis $b$ of $V$. For every $s\in G$, the character value $\chi_V(s)$ is the trace of the matrix of $\rho_V(s)$ in the basis $b$. Put $B$ equal to the matrix of $\rho_V(t)$, $C$ equal to the matrix of $\rho_V(t^{-1})$, and $N=|G|$. Since $t^{|G|}=1$, one has $B^{|G|}=1$. Since $t^{-1}t=1$, one has $C B=1$. Also $|G|\ne 0$. Applying `Formalism.L2.DIV.trace_inv_of_pow_eq_one` gives

$$
\operatorname{tr}(C)=\overline{\operatorname{tr}(B)}.
$$

Substituting the trace descriptions of the character values gives the stated equality.

---

## D2. `GlobalTheory.BadShare.ZCalc.op_zc`

Let $G$ be a finite group and let $V,W$ be finite-dimensional complex representations of $G$. Then, as endomorphisms of the underlying space of $W$,

$$
\operatorname{op}_W(\operatorname{zc}(\chi_V))
=
\operatorname{act}_W(\operatorname{charIdem}(V)).
$$

Here the left side is `op W.ρ (zc V.character)` and the right side is `PI.CharIdem.act W (PI.CharIdem.charIdem V)`.

Proof. Apply `PI.CharIdemW.act_charIdem`, which expands

$$
\operatorname{act}_W(\operatorname{charIdem}(V))
=
\sum_{g\in G}
\left(\frac{\dim_\mathbb C V}{|G|}\chi_V(g^{-1})\right)\rho_W(g).
$$

On the other hand, expanding the reference definition of `op` and `zc` gives

$$
\operatorname{op}_W(\operatorname{zc}(\chi_V))
=
\sum_{g\in G}
\left(\frac{\chi_V(1)}{|G|}\chi_V(g^{-1})\right)\rho_W(g).
$$

The library identity `FDRep.char_one` identifies $\chi_V(1)$ with $\dim_\mathbb C V$. Hence the two sums agree termwise.

---

## D3. `GlobalTheory.BadShare.ZCalc.conv_zc_of_scalar`

Let $G$ be a finite group, let $\chi:G\to\mathbb C$, let $W$ be a finite-dimensional complex representation of $G$, let $c\in\mathbb C$, and suppose

$$
\operatorname{op}_W(\operatorname{zc}(\chi)) = c\cdot 1,
$$

where $1$ is the identity endomorphism of $W$. Then for every $x\in G$,

$$
\operatorname{conv}(\operatorname{zc}(\chi),\operatorname{zc}(\chi_W))(x)
=
c\,\operatorname{zc}(\chi_W)(x).
$$

Proof. First prove

$$
\sum_{y\in G}\operatorname{zc}(\chi)(y)\,\chi_W(yx^{-1})
=
c\,\chi_W(x^{-1}).
$$

This is obtained by considering the trace of

$$
\operatorname{op}_W(\operatorname{zc}(\chi))\,\rho_W(x^{-1}).
$$

By the hypothesis this trace equals $c\,\chi_W(x^{-1})$. Expanding $\operatorname{op}_W$ as a sum and using linearity of trace gives the displayed sum.

Next, for each $y\in G$, use the defining formula for `zc` and the identity

$$
\chi_W\bigl((y^{-1}x)^{-1}\bigr)=\chi_W(yx^{-1}),
$$

which follows from inverse and commutativity identities for characters. This gives

$$
\operatorname{zc}(\chi)(y)\,\operatorname{zc}(\chi_W)(y^{-1}x)
=
\frac{\chi_W(1)}{|G|}
\left(
\operatorname{zc}(\chi)(y)\,\chi_W(yx^{-1})
\right).
$$

Summing over $y$ and using the first displayed identity gives

$$
\operatorname{conv}(\operatorname{zc}(\chi),\operatorname{zc}(\chi_W))(x)
=
\frac{\chi_W(1)}{|G|}\,c\,\chi_W(x^{-1}).
$$

Finally rewrite $\operatorname{zc}(\chi_W)(x)=\chi_W(1)/|G|\cdot \chi_W(x^{-1})$, and the result follows.

---

## D4. `GlobalTheory.BadShare.ZCalc.op_conv_eq`

Let $G$ be a finite group. Let $M$ be a type in `Type` with an additive commutative group structure and a complex module structure; no finite-dimensionality is assumed. Let $\rho$ be a complex representation of $G$ on $M$, and let $a,b:G\to\mathbb C$. Then

$$
\operatorname{op}_\rho(\operatorname{conv}(a,b))
=
\operatorname{op}_\rho(a)\,\operatorname{op}_\rho(b).
$$

The product on the right is composition of endomorphisms.

Proof. Expand both sides. The left side is

$$
\sum_{z\in G}
\left(\sum_{y\in G} a(y)b(y^{-1}z)\right)\rho(z).
$$

The right side is

$$
\left(\sum_{y\in G}a(y)\rho(y)\right)
\left(\sum_{w\in G}b(w)\rho(w)\right)
=
\sum_{y,w\in G} a(y)b(w)\,\rho(yw).
$$

After interchanging sums, for each fixed $y$ reindex the sum over $w$ by the bijection $w\mapsto yw$, equivalently $z=yw$, so that $w=y^{-1}z$. The two expressions become identical.

---

## D5. `GlobalTheory.BadShare.ZCalc.rk_eq_trace`

Let $G$ be a finite group, let $M$ be a finite-dimensional complex representation space of $G$, let $\rho$ be a complex representation of $G$ on $M$, and let $e:G\to\mathbb C$. Assume

$$
\operatorname{conv}(e,e)=e.
$$

Then, as an equality in $\mathbb C$,

$$
\operatorname{rk}_\rho(e)
=
\sum_{\gamma\in G} e(\gamma)\,\operatorname{trace}_{\mathbb C}\bigl(\rho(\gamma)\bigr).
$$

Here the natural number $\operatorname{rk}_\rho(e)$ is cast to $\mathbb C$.

Proof. By D4 and the hypothesis,

$$
\operatorname{op}_\rho(e)
=
\operatorname{op}_\rho(\operatorname{conv}(e,e))
=
\operatorname{op}_\rho(e)\operatorname{op}_\rho(e),
$$

so $\operatorname{op}_\rho(e)$ is idempotent. For an idempotent endomorphism, its trace equals the dimension of its range, via the library result `LinearMap.IsIdempotentElem.isProj_range`. The definition of `rk` is exactly the complex dimension of the range of $\operatorname{op}_\rho(e)$. Thus

$$
\operatorname{rk}_\rho(e)
=
\operatorname{trace}_{\mathbb C}\bigl(\operatorname{op}_\rho(e)\bigr).
$$

Expanding $\operatorname{op}_\rho(e)=\sum_\gamma e(\gamma)\rho(\gamma)$ and using linearity of trace gives

$$
\operatorname{trace}_{\mathbb C}\bigl(\operatorname{op}_\rho(e)\bigr)
=
\sum_\gamma e(\gamma)\operatorname{trace}_{\mathbb C}(\rho(\gamma)).
$$

This proves the claim.

---

## D6. `GlobalTheory.BadShare.ZCalc.zc_calc`

For every type $G$ in `Type` equipped with a group structure and a `Fintype` instance, and for every finite-dimensional complex representation $V$ of $G$ that is simple, the following four statements hold.

1. The function $\operatorname{zc}(\chi_V)$ satisfies the reference predicate `IsProj`.

2. For every $a:G\to\mathbb C$,

$$
\operatorname{conv}(\operatorname{zc}(\chi_V),a)
=
\operatorname{conv}(a,\operatorname{zc}(\chi_V))
$$

as functions $G\to\mathbb C$.

3. For every simple finite-dimensional complex representation $W$ of $G$, if

$$
\chi_V\ne \chi_W,
$$

then

$$
\operatorname{conv}(\operatorname{zc}(\chi_V),\operatorname{zc}(\chi_W))=0
$$

as the zero function $G\to\mathbb C$.

4. For every $e:G\to\mathbb C$ satisfying $\operatorname{conv}(e,e)=e$,

$$
\operatorname{conv}(\operatorname{zc}(\chi_V),e)(1)
=
\frac{\dim_\mathbb C V\cdot \operatorname{rk}_{V}(e)}{|G|}.
$$

Here $1$ on the left is the identity element of $G$, and the right side is an equality in $\mathbb C$.

Proof. Let $V$ be simple.

For the first part of `IsProj`, namely idempotence of $\operatorname{zc}(\chi_V)$, apply `PI.CharIdemW.scalar` to the pair $(V,V)$. Since $V\cong V$, it gives

$$
\operatorname{act}_V(\operatorname{charIdem}(V))=1.
$$

By D2,

$$
\operatorname{op}_V(\operatorname{zc}(\chi_V))=1.
$$

Then D3 with $\chi=\chi_V$, $W=V$, and $c=1$ gives

$$
\operatorname{conv}(\operatorname{zc}(\chi_V),\operatorname{zc}(\chi_V))
=
\operatorname{zc}(\chi_V).
$$

For the second part of `IsProj`, let $x\in G$. Expanding `zc`, using $\chi_V(1)=\dim_\mathbb C V$ and the fact that this dimension is real, and applying D1 with $t=x^{-1}$, gives

$$
\operatorname{zc}(\chi_V)(x^{-1})
=
\overline{\operatorname{zc}(\chi_V)(x)}.
$$

Thus `IsProj (zc V.character)` holds.

For the centrality statement, fix $a:G\to\mathbb C$ and $x\in G$. Expand both sides of

$$
\operatorname{conv}(\operatorname{zc}(\chi_V),a)(x)
=
\operatorname{conv}(a,\operatorname{zc}(\chi_V))(x).
$$

Reindex the second convolution sum by the bijection $y\mapsto y^{-1}x$. The character factors match because $\chi_V$ is invariant under conjugation: indeed

$$
\chi_V\bigl(x^{-1}y^{-1}x\bigr)=\chi_V(y^{-1}).
$$

Hence the two sums are equal termwise.

For the orthogonality statement, let $W$ be simple and assume $\chi_V\ne\chi_W$. Then $V$ and $W$ cannot be isomorphic, since an isomorphism would imply equality of characters. Therefore the isomorphism type $V\cong W$ is empty. Apply the second part of `PI.CharIdemW.scalar` to $V,W$; it gives

$$
\operatorname{act}_W(\operatorname{charIdem}(V))=0.
$$

By D2,

$$
\operatorname{op}_W(\operatorname{zc}(\chi_V))=0.
$$

Then D3 with $c=0$ gives

$$
\operatorname{conv}(\operatorname{zc}(\chi_V),\operatorname{zc}(\chi_W))(x)=0
$$

for every $x\in G$, so the convolution is the zero function.

For the final identity, let $e:G\to\mathbb C$ satisfy $\operatorname{conv}(e,e)=e$. By D5 applied to $V$,

$$
\operatorname{rk}_V(e)
=
\sum_{\gamma\in G} e(\gamma)\operatorname{trace}_{\mathbb C}(\rho_V(\gamma)).
$$

Now expand the left side at the identity:

$$
\operatorname{conv}(\operatorname{zc}(\chi_V),e)(1)
=
\sum_{y\in G}\operatorname{zc}(\chi_V)(y)e(y^{-1}).
$$

Reindex this sum by inversion $y\mapsto y^{-1}$. Using $\chi_V(1)=\dim_\mathbb C V$ and the definition of `zc`, one obtains

$$
\operatorname{conv}(\operatorname{zc}(\chi_V),e)(1)
=
\frac{\dim_\mathbb C V}{|G|}
\sum_{y\in G} e(y)\chi_V(y).
$$

Finally $\chi_V(y)=\operatorname{trace}_{\mathbb C}(\rho_V(y))$, and substituting the D5 expression for $\operatorname{rk}_V(e)$ yields

$$
\operatorname{conv}(\operatorname{zc}(\chi_V),e)(1)
=
\frac{\dim_\mathbb C V\cdot \operatorname{rk}_V(e)}{|G|}.
$$

This completes the proof.
