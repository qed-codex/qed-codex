---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/BlockParabolicProductExtendedByZeroAssoc.lean"
declarations: ["GlobalTheory.GLm.HcAssoc.toG_coe", "GlobalTheory.GLm.HcAssoc.coe_toG", "GlobalTheory.GLm.HcAssoc.toG_mul", "GlobalTheory.GLm.HcAssoc.sum_conj", "GlobalTheory.GLm.HcAssoc.hcT_conj", "GlobalTheory.GLm.HcAssoc.hcT_sum", "GlobalTheory.GLm.HcAssoc.ext0", "GlobalTheory.GLm.HcAssoc.cP", "GlobalTheory.GLm.HcAssoc.hc_eq", "GlobalTheory.GLm.HcAssoc.indicatorIdempotent_eq_add_sum", "GlobalTheory.GLm.HcAssoc.inPar_iff", "GlobalTheory.GLm.HcAssoc.par_par", "GlobalTheory.GLm.HcAssoc.blockParabolicProductExtendedByZero_assoc", "GlobalTheory.GLm.HcAssoc.hc_assoc"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "18fa04341ea3d608c7ed9c3151381302574392bd2ac1921cd45b33525ace0136", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 2, "verified": 14, "wrong": 2}
---

# Setting

This is a noncomputable section in the namespace `GlobalTheory.GLm.HcAssoc`. It uses classical logic and opens the namespaces `Polynomial`, `Formalism.MainNotions.ArithmeticCylinders`, `GlobalTheory.GLq`, and `GlobalTheory.GLm`.

Throughout, except where a declaration binds its own $g$, there is an ambient natural number $g$ with an implicit instance `[Fact g.Prime]`, so $g$ is prime. We write

$$
G_{g,n}:=\operatorname{GL}_n(\mathbb Z/g\mathbb Z)
$$

for the reference abbreviation `GlobalTheory.GLq.Gn g n`, and

$$
M_{g,n}:=M_n(\mathbb Z/g\mathbb Z)
$$

for the reference abbreviation `GlobalTheory.GLq.Mt g n`. These are concrete types in Lean’s `Type`, not universe-polymorphic. All references to `tl`, `br`, `InPar`, `toG`, `hcT`, `hc`, `entN`, `IsClass`, and related objects are to the reference material; I do not restate their definitions.

For declarations D1–D17, the ambient $g$ and its prime instance are implicit parameters. D8 binds its own explicit $g$, and D18 explicitly quantifies its own $g$. All definitions in this module are noncomputable.

The arbitrary types appearing in D4 and D6 are also in Lean’s `Type` (not a universe variable): in D4, $G$ is a finite group in `Type`; in D6, $\iota$ is a finite type in `Type`.

---

## D1. `GlobalTheory.GLm.HcAssoc.toG_coe`

Implicit parameters: $n:\mathbb N$. Explicit parameter: $x\in G_{g,n}$.

Statement:

$$
\operatorname{toG}(x)=x,
$$

where $x$ is viewed as an element of $M_{g,n}$.

Proof: unfold `toG`. Since $x$ is a unit of the matrix ring, the unit branch is selected. The attached unit is shown to be $x$ itself using `Units.ext` and `IsUnit.unit_spec`.

---

## D2. `GlobalTheory.GLm.HcAssoc.coe_toG`

Implicit parameters: $n:\mathbb N$ and $M\in M_{g,n}$. Explicit parameter: a proof $h:\operatorname{IsUnit}(M)$.

Statement:

$$
(\operatorname{toG}(M):M_{g,n})=M.
$$

Proof: unfold `toG`, use $h$ to take the unit branch, and apply `IsUnit.unit_spec`.

---

## D3. `GlobalTheory.GLm.HcAssoc.toG_mul`

Implicit parameter: $n:\mathbb N$. Implicit parameters: $M,N\in M_{g,n}$. Explicit parameters: $h:\operatorname{IsUnit}(M)$ and $h':\operatorname{IsUnit}(N)$.

Statement:

$$
\operatorname{toG}(M\cdot N)=\operatorname{toG}(M)\cdot \operatorname{toG}(N).
$$

Proof: apply `Units.ext`. Rewrite the underlying matrix of a product of units using `Units.val_mul`, and use D2 (`coe_toG`) for $M\cdot N$, $M$, and $N$. Both sides become the same matrix product.

---

## D4. `GlobalTheory.GLm.HcAssoc.sum_conj`

Implicit parameters: a finite group $G$ in `Type` with group and finite-instance structures. Explicit parameters: functions $F,F':G\to\mathbb C$, elements $s,x\in G$, and a proof

$$
h:\quad \forall z\in G,\quad F(z)=F'(s^{-1}zs).
$$

Statement:

$$
\sum_{y\in G} F(y^{-1}xy)
=
\sum_{y\in G} F'(y^{-1}xy).
$$

Proof: rewrite every $F(\cdot)$ using $h$. Then reindex the finite sum by right multiplication by $s$. Associativity identifies

$$
s^{-1}(y^{-1}xy)s=(ys)^{-1}x(ys).
$$

Thus the two sums agree.

---

## D5. `GlobalTheory.GLm.HcAssoc.hcT_conj`

Implicit parameters: $a,b,n:\mathbb N$. Explicit parameters: $hn:n=a+b$, a function $\Phi:G_{g,a}\to G_{g,b}\to\mathbb C$, elements $h_1\in G_{g,a}$ and $h_2\in G_{g,b}$.

Statement:

$$
\operatorname{hcT}_{a,b}\bigl((u,v)\mapsto \Phi(h_1^{-1}uh_1,\;h_2^{-1}vh_2)\bigr)_n
=
\operatorname{hcT}_{a,b}(\Phi)_n
$$

as functions $G_{g,n}\to\mathbb C$.

Proof: substitute $n=a+b$ and argue pointwise. The proof constructs a block-diagonal unit $s\in G_{g,a+b}$ whose underlying matrix is

$$
\begin{pmatrix}h_1&0\\0&h_2\end{pmatrix},
$$

and whose inverse has underlying matrix

$$
\begin{pmatrix}h_1^{-1}&0\\0&h_2^{-1}\end{pmatrix}.
$$

This uses `isUnit_blkM`, `toG`, D2 (`coe_toG`), and the block multiplication formula for `ParBasic.blkM`.

A private conjugation lemma shows that, for $z$ with $\operatorname{InPar}_a(z)$, conjugating by this block-diagonal matrix preserves the parabolic condition and transforms the top-left and bottom-right blocks by $h_1^{-1}(\cdot)h_1$ and $h_2^{-1}(\cdot)h_2$. Therefore the corresponding indicator summands agree after replacing $z$ by $s^{-1}zs$. Applying D4 (`sum_conj`) to these indicator functions gives equality of the sums defining `hcT`; the normalizing cardinal factor is identical on both sides.

---

## D6. `GlobalTheory.GLm.HcAssoc.hcT_sum`

Implicit parameters: $a,b,n:\mathbb N$, a finite type $\iota$ in `Type`. Explicit parameters: $c\in\mathbb C$, a function $\Phi:\iota\to G_{g,a}\to G_{g,b}\to\mathbb C$, and $x\in G_{g,n}$.

Statement:

$$
\operatorname{hcT}_{a,b}\Bigl((u,v)\mapsto c\sum_{i\in\iota}\Phi_i(u,v)\Bigr)_n(x)
=
c\sum_{i\in\iota}\operatorname{hcT}_{a,b}(\Phi_i)_n(x).
$$

Proof: unfold `hcT`, distribute multiplication by $c$ over the finite sum, and interchange the finite sum over $y\in G_{g,n}$ with the sum over $i\in\iota$. Split on the parabolic condition. If the condition holds, use ring distributivity; if it fails, both sides are zero.

---

## D7. `GlobalTheory.GLm.HcAssoc.ext0`

This is a definition. The ambient $g$ and its prime instance are implicit. Explicit parameters:

$$
a,b:\mathbb N,\quad
\alpha:G_{g,a}\to\mathbb C,\quad
\beta:G_{g,b}\to\mathbb C,\quad
n:\mathbb N,\quad
z\in G_{g,n}.
$$

It returns a complex number defined by

$$
\operatorname{ext0}_{a,b}(\alpha,\beta)_n(z)
=
\begin{cases}
\alpha\!\left(\operatorname{toG}(\operatorname{tl}_a(z))\right)\,
\beta\!\left(\operatorname{toG}(\operatorname{br}_{a,b}(z))\right),
& \text{if }\operatorname{InPar}_a(z),\\[2mm]
0,& \text{otherwise}.
\end{cases}
$$

Here $z$ is viewed as an $n\times n$ matrix, $\operatorname{tl}_a(z)$ is the $a\times a$ top-left block, and $\operatorname{br}_{a,b}(z)$ is the $b\times b$ bottom-right block starting at row and column $a$.

---

## D8. `GlobalTheory.GLm.HcAssoc.cP`

This is a definition that binds its own explicit natural number $g$ and an implicit prime instance `[Fact g.Prime]`. It does not use the ambient $g$. Explicit parameters: $a,n:\mathbb N$. It returns a complex number:

$$
\operatorname{cP}(g,a,n)
=
\left(
\#\{p\in G_{g,n}:\operatorname{InPar}_a(p)\}
\right)^{-1}.
$$

Equivalently, it is the inverse of the cardinality of the set of elements of $G_{g,n}$ whose underlying matrix satisfies `InPar a`, with that cardinal regarded as a complex number.

---

## D9. `GlobalTheory.GLm.HcAssoc.hc_eq`

Explicit parameters: $a,b:\mathbb N$, functions $\alpha:G_{g,a}\to\mathbb C$, $\beta:G_{g,b}\to\mathbb C$, $n:\mathbb N$, and $x\in G_{g,n}$.

Statement:

$$
\operatorname{hc}_{a,b}(\alpha,\beta)_n(x)
=
\operatorname{cP}(g,a,n)
\sum_{y\in G_{g,n}}
\operatorname{ext0}_{a,b}(\alpha,\beta)_n(y^{-1}xy).
$$

Proof: this is a definitional equality. Unfolding `hc` as `hcT` with the product function $(u,v)\mapsto \alpha(u)\beta(v)$, and then unfolding `hcT` and `ext0`, gives exactly the displayed identity. The proof is by reflexivity.

---

## D10. `GlobalTheory.GLm.HcAssoc.indicatorIdempotent_eq_add_sum`

Implicit parameters: $a,b,n:\mathbb N$. Explicit parameter: $hn:n=a+b$.

Statement:

$$
\operatorname{cP}(g,a,n)
=
\left(
|G_{g,a}|\cdot |G_{g,b}|\cdot g^{ab}
\right)^{-1},
$$

where the cardinalities are regarded as complex numbers.

Proof: substitute $n=a+b$ and unfold `cP`. The reference theorem
`GlobalTheory.T.blockParabolic_unitriangular_subgroups_GLnPrimeField`
applied to $g,a,b,a+b$ gives the cardinality of the parabolic set:

$$
\#\{x\in G_{g,a+b}:\operatorname{InPar}_a(x)\}
=
|G_{g,a}|\cdot |G_{g,b}|\cdot g^{ab}.
$$

Rewriting the filter cardinal by this equality and casting multiplication and powers from $\mathbb N$ to $\mathbb C$ gives the result.

---

## D11. `GlobalTheory.GLm.HcAssoc.stage_left`

Implicit parameters: $m,c,n:\mathbb N$. Explicit parameters: $hn:n=m+c$, $k\in\mathbb C$, functions $\varphi,F:G_{g,m}\to\mathbb C$, $\gamma:G_{g,c}\to\mathbb C$, a hypothesis

$$
hF:\quad \forall u\in G_{g,m},\quad
F(u)=k\sum_{h\in G_{g,m}}\varphi(h^{-1}uh),
$$

and $x\in G_{g,n}$.

Statement:

$$
\operatorname{hc}_{m,c}(F,\gamma)_n(x)
=
k\cdot |G_{g,m}|\cdot
\operatorname{hc}_{m,c}(\varphi,\gamma)_n(x).
$$

Proof: rewrite the product function $(u,v)\mapsto F(u)\gamma(v)$ using $hF$, then apply D6 (`hcT_sum`) with index set $G_{g,m}$ and constant $k$. For each $h\in G_{g,m}$, apply D5 (`hcT_conj`) with first conjugating element $h$ and second conjugating element $1$ to show

$$
\operatorname{hcT}_{m,c}\bigl((u,v)\mapsto \varphi(h^{-1}uh)\gamma(v)\bigr)
=
\operatorname{hcT}_{m,c}\bigl((u,v)\mapsto \varphi(u)\gamma(v)\bigr).
$$

Thus the summand is independent of $h$. Summing over the $|G_{g,m}|$ possible $h$'s and simplifying with ring operations gives the stated factor.

---

## D12. `GlobalTheory.GLm.HcAssoc.stage_right`

Implicit parameters: $a,m,n:\mathbb N$. Explicit parameters: $hn:n=a+m$, $k\in\mathbb C$, functions $\varphi,F:G_{g,m}\to\mathbb C$, $\alpha:G_{g,a}\to\mathbb C$, a hypothesis

$$
hF:\quad \forall u\in G_{g,m},\quad
F(u)=k\sum_{h\in G_{g,m}}\varphi(h^{-1}uh),
$$

and $x\in G_{g,n}$.

Statement:

$$
\operatorname{hc}_{a,m}(\alpha,F)_n(x)
=
k\cdot |G_{g,m}|\cdot
\operatorname{hc}_{a,m}(\alpha,\varphi)_n(x).
$$

Proof: rewrite $(u,v)\mapsto \alpha(u)F(v)$ using $hF$, then apply D6 (`hcT_sum`) with index set $G_{g,m}$ and constant $k$. For each $h\in G_{g,m}$, apply D5 (`hcT_conj`) with first conjugating element $1$ and second conjugating element $h$. This shows every summand equals

$$
\operatorname{hcT}_{a,m}\bigl((u,v)\mapsto \alpha(u)\varphi(v)\bigr).
$$

Summing over the $|G_{g,m}|$ possible $h$'s and simplifying gives the stated factor.

---

## D13. `GlobalTheory.GLm.HcAssoc.entN_tl`

Implicit parameters: $m,n:\mathbb N$ and $i,j:\mathbb N$. Explicit parameters: $M\in M_{g,n}$, $hi:i<m$, $hj:j<m$.

Statement:

$$
\operatorname{entN}(\operatorname{tl}_m(M),i,j)
=
\operatorname{entN}(M,i,j).
$$

Proof: unfold `entN`. Since $i<m$ and $j<m$, the in-bounds branch for the $m\times m$ matrix $\operatorname{tl}_m(M)$ is used. The entry of $\operatorname{tl}_m(M)$ at $(i,j)$ is by definition $\operatorname{entN}(M,i,j)$, so reflexivity finishes.

---

## D14. `GlobalTheory.GLm.HcAssoc.entN_br`

Implicit parameters: $a,m,n:\mathbb N$ and $i,j:\mathbb N$. Explicit parameters: $M\in M_{g,n}$, $hi:i<m$, $hj:j<m$.

Statement:

$$
\operatorname{entN}(\operatorname{br}_{a,m}(M),i,j)
=
\operatorname{entN}(M,a+i,a+j).
$$

Proof: unfold `entN`. Since $i<m$ and $j<m$, the in-bounds branch for the $m\times m$ matrix $\operatorname{br}_{a,m}(M)$ is used. The entry of $\operatorname{br}_{a,m}(M)$ at $(i,j)$ is by definition $\operatorname{entN}(M,a+i,a+j)$, so reflexivity finishes.

---

## D15. `GlobalTheory.GLm.HcAssoc.inPar_iff`

Implicit parameters: $a,n:\mathbb N$. Explicit parameter: $M\in M_{g,n}$.

Statement:

$$
\operatorname{InPar}_a(M)
\iff
\forall i,j\in\mathbb N,\quad
i<n \to j<a \to a\le i \to
\operatorname{entN}(M,i,j)=0.
$$

Proof: for the forward direction, take natural $i,j$ with $i<n$, $j<a$, and $a\le i$. Since $a\le i<n$, also $j<n$. View $i,j$ as elements of $\operatorname{Fin} n$, apply the definition of `InPar`, and rewrite `entN` using the in-bounds proof. For the reverse direction, take $\operatorname{Fin} n$ indices $i,j$ with $j<a$ and $a\le i$. Apply the displayed natural-number condition to their underlying naturals and rewrite `entN` using the in-bounds proof.

---

## D16. `GlobalTheory.GLm.HcAssoc.par_par`

Implicit parameters: $a,b,c,n:\mathbb N$. Explicit parameters: $hn:n=a+b+c$ and $M\in M_{g,n}$.

Statement:

$$
\bigl(\operatorname{InPar}_{a+b}(M)\ \land\
\operatorname{InPar}_a(\operatorname{tl}_{a+b}(M))\bigr)
\iff
\bigl(\operatorname{InPar}_a(M)\ \land\
\operatorname{InPar}_b(\operatorname{br}_{a,b+c}(M))\bigr).
$$

Proof: rewrite all four `InPar` statements using D15 (`inPar_iff`). For the forward implication, the first conjunct gives the desired $a$-parabolic condition on $M$ by splitting whether the row index is below $a+b$: if it is, use the condition on $\operatorname{tl}_{a+b}(M)$ and D13; otherwise use the condition on $M$. The second conjunct is obtained by D14 (`entN_br`) from the condition on $M$. For the reverse implication, prove `InPar (a+b) M` by splitting on whether the column index is below $a$; the case above $a$ uses D14 and the condition on $\operatorname{br}_{a,b+c}(M)$. The condition on $\operatorname{tl}_{a+b}(M)$ follows from D13 and the condition on $M$.

---

## D17. `GlobalTheory.GLm.HcAssoc.blockParabolicProductExtendedByZero_assoc`

Implicit parameters: $a,b,c,n:\mathbb N$. Explicit parameters: $hn:n=a+b+c$, functions $\alpha:G_{g,a}\to\mathbb C$, $\beta:G_{g,b}\to\mathbb C$, $\gamma:G_{g,c}\to\mathbb C$, and $z\in G_{g,n}$.

Statement:

$$
\operatorname{ext0}_{a+b,c}
\bigl(\operatorname{ext0}_{a,b}(\alpha,\beta)_{a+b},\gamma\bigr)_n(z)
=
\operatorname{ext0}_{a,b+c}
\bigl(\alpha,\operatorname{ext0}_{b,c}(\beta,\gamma)_{b+c}\bigr)_n(z).
$$

Proof: first use the reference block-parabolic theorem for the decompositions $(a+b,c)$ and $(a,b+c)$. It gives that, under the relevant `InPar` hypotheses, the top-left and bottom-right blocks are units, so `toG` of those blocks may be identified with the actual group elements via D2 (`coe_toG`). Then unfold `ext0` and split on $\operatorname{InPar}_{a+b}(z)$ and $\operatorname{InPar}_a(z)$. In the main case where both hold, split further on $\operatorname{InPar}_a(\operatorname{tl}_{a+b}(z))$. The equivalence D16 (`par_par`) relates this to $\operatorname{InPar}_b(\operatorname{br}_{a,b+c}(z))$.

In the nonzero cases, use elementary identities for entries of `tl` and `br`:

$$
\operatorname{tl}_a(\operatorname{tl}_{a+b}(z))=\operatorname{tl}_a(z),
$$

$$
\operatorname{br}_{a,b}(\operatorname{tl}_{a+b}(z))
=
\operatorname{tl}_b(\operatorname{br}_{a,b+c}(z)),
$$

and

$$
\operatorname{br}_{a+b,c}(z)
=
\operatorname{br}_{b,c}(\operatorname{br}_{a,b+c}(z)).
$$

After rewriting these, both sides are products of the same three scalar factors, and ring closes the equality. In the remaining cases, D16 gives the needed negations of parabolic conditions, and both sides reduce to zero because one of the nested `ext0` factors is zero.

---

## D18. `GlobalTheory.GLm.HcAssoc.hc_assoc`

This theorem explicitly quantifies its own natural number $g$ with an implicit prime instance `[Fact g.Prime]`. Explicit parameters: $a,b,c,n:\mathbb N$, functions

$$
\alpha:G_{g,a}\to\mathbb C,\quad
\beta:G_{g,b}\to\mathbb C,\quad
\gamma:G_{g,c}\to\mathbb C,
$$

and explicit hypotheses

$$
\operatorname{IsClass}(\alpha),\quad
\operatorname{IsClass}(\beta),\quad
\operatorname{IsClass}(\gamma),\quad
n=a+b+c.
$$

The conclusion is the equality of functions $G_{g,n}\to\mathbb C$:

$$
\operatorname{hc}_{a+b,c}
\bigl(\operatorname{hc}_{a,b}(\alpha,\beta)_{a+b},\gamma\bigr)_n
=
\operatorname{hc}_{a,b+c}
\bigl(\alpha,\operatorname{hc}_{b,c}(\beta,\gamma)_{b+c}\bigr)_n.
$$

Proof: the class-function hypotheses are present in the statement but are not used in the proof. First apply function extensionality, fixing $x\in G_{g,n}$. Apply D11 (`stage_left`) with $m=a+b$, $c=c$, $k=\operatorname{cP}(g,a,a+b)$, $\varphi=\operatorname{ext0}_{a,b}(\alpha,\beta)_{a+b}$, $F=\operatorname{hc}_{a,b}(\alpha,\beta)_{a+b}$, and $\gamma=\gamma$. The hypothesis $hF$ is supplied by D9 (`hc_eq`). Apply D12 (`stage_right`) with $a=a$, $m=b+c$, $k=\operatorname{cP}(g,b,b+c)$, $\varphi=\operatorname{ext0}_{b,c}(\beta,\gamma)_{b+c}$, $F=\operatorname{hc}_{b,c}(\beta,\gamma)_{b+c}$, and $\alpha=\alpha$, again using D9 for the hypothesis.

After these two stage reductions, rewrite the remaining outer `hc` terms by D9 (`hc_eq`). Then apply D17 (`blockParabolicProductExtendedByZero_assoc`) to identify the nested `ext0` expressions. Rewrite the four `cP` factors using D10 (`indicatorIdempotent_eq_add_sum`) for the decompositions $(a,b)$, $(b,c)$, $(a+b,c)$, and $(a,b+c)$, using the given equality $n=a+b+c$ and the evident rearrangements. Finally, use that all cardinalities of the finite groups $G_{g,a}$, $G_{g,b}$, $G_{g,c}$, $G_{g,a+b}$, and $G_{g,b+c}$ are nonzero in $\mathbb C$, and that $g\neq 0$ because $g$ is prime. Clear denominators by field simplification and finish with ring arithmetic.
