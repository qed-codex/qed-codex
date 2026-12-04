---
module: "src/Development/AbelianVarietyTheory/Definitions/TwistedInnerProducts/ValuationDetOfMemKO.lean"
declarations: ["GlobalTheory.StepData.IntM", "GlobalTheory.StepData.MaxM", "GlobalTheory.StepData.MaxM.intM", "GlobalTheory.StepData.intM_zero", "GlobalTheory.StepData.maxM_zero", "GlobalTheory.StepData.intM_one", "GlobalTheory.StepData.IntM.add", "GlobalTheory.StepData.IntM.neg", "GlobalTheory.StepData.MaxM.add", "GlobalTheory.StepData.MaxM.neg", "GlobalTheory.StepData.IntM.mul", "GlobalTheory.StepData.IntM.mul_maxM", "GlobalTheory.StepData.MaxM.mul_intM"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6fd6b508c8bdacde7e60abac473fbaca1528a9efaf2c0ca2a3788214105d3835", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 36, "undecided": 18, "verified": 13, "wrong": 5}
---

# Setting

The module is a noncomputable section in the namespace `GlobalTheory.StepData`. Let $k$ be a field with a valuation relation, and write $v_k$ for the valuation on $k$. Write $\mathcal O[k]$ for the associated integer ring. All type variables are universe-polymorphic; no type is required to lie specifically in `Type`.

For D1–D13 only the field structure and the valuation relation on $k$ are used. From D14 onward, unless explicitly stated otherwise, $k$ additionally has a topology and is a nonarchimedean local field, and the finite index type $n$ has a finite type and decidable equality. For a matrix $M$, $M_{ij}$ denotes its $(i,j)$-entry. For $g$ in a general linear group, write $g_{\mathrm m}$ for its underlying matrix. The symbols $\operatorname{KO} k n$, $\operatorname{KOne} k n$, and $\operatorname{IsTame}\mu$ are the corresponding notions from `GlobalTheory.SplitWeil`. In D36, $\operatorname{N}_{n,c,p}$ denotes `RootEx.N k n c p`, and $\operatorname{volN}_{\nu,n,c,p}$ denotes `RootEx.volN ν n c p`.

For a matrix on $a\oplus t$, write $h_{11},h_{12},h_{21},h_{22}$ for its four blocks, and similarly for the inverse.

---

## D1. `GlobalTheory.StepData.IntM`

For arbitrary types $m,n$, the predicate $\operatorname{IntM}$ is defined on an explicit matrix $M$ of size $m\times n$ over $k$ by

$$
\operatorname{IntM}(M)
\iff
\text{for every } i:m \text{ and } j:n,\quad M_{ij}\in \mathcal O[k].
$$

The types $m,n$ and the field $k$ are implicit; the matrix $M$ is explicit.

---

## D2. `GlobalTheory.StepData.MaxM`

For arbitrary types $m,n$, the predicate $\operatorname{MaxM}$ is defined on an explicit matrix $M$ of size $m\times n$ over $k$ by

$$
\operatorname{MaxM}(M)
\iff
\text{for every } i:m \text{ and } j:n,\quad v_k(M_{ij})<1.
$$

The types $m,n$ and the field $k$ are implicit; the matrix $M$ is explicit.

---

## D3. `GlobalTheory.StepData.MaxM.intM`

Let $M$ be a matrix of size $m\times n$. If $M$ satisfies $\operatorname{MaxM}$, then $M$ satisfies $\operatorname{IntM}$.

The matrix $M$ is implicit, and the hypothesis $\operatorname{MaxM}(M)$ is explicit. The proof is entrywise: each inequality $v_k(M_{ij})<1$ implies $v_k(M_{ij})\le 1$, which is precisely integrality of $M_{ij}$.

---

## D4. `GlobalTheory.StepData.intM_zero`

For arbitrary types $m,n$, the zero matrix of size $m\times n$ satisfies $\operatorname{IntM}$.

There are no explicit arguments. The proof checks each entry: the zero element belongs to the integer ring.

---

## D5. `GlobalTheory.StepData.maxM_zero`

For arbitrary types $m,n$, the zero matrix of size $m\times n$ satisfies $\operatorname{MaxM}$.

There are no explicit arguments. The proof checks each entry: the valuation of zero is strictly less than $1$.

---

## D6. `GlobalTheory.StepData.intM_one`

Let $n$ have decidable equality. The identity matrix of size $n\times n$ satisfies $\operatorname{IntM}$.

The type $n$ is implicit. The proof uses the entries of the identity matrix: diagonal entries are $1$, which is integral, and off-diagonal entries are $0$, which is integral.

---

## D7. `GlobalTheory.StepData.IntM.add`

Let $M$ and $M'$ be matrices of size $m\times n$. If $M$ and $M'$ satisfy $\operatorname{IntM}$, then $M+M'$ satisfies $\operatorname{IntM}$.

The matrices $M,M'$ are implicit, and the two integrality hypotheses are explicit. The proof is entrywise: each entry of $M+M'$ is the sum of two elements of $\mathcal O[k]$, and $\mathcal O[k]$ is closed under addition.

---

## D8. `GlobalTheory.StepData.IntM.neg`

Let $M$ be a matrix of size $m\times n$. If $M$ satisfies $\operatorname{IntM}$, then $-M$ satisfies $\operatorname{IntM}$.

The matrix $M$ is implicit, and the integrality hypothesis is explicit. The proof is entrywise: the negative of an element of $\mathcal O[k]$ again lies in $\mathcal O[k]$.

---

## D9. `GlobalTheory.StepData.MaxM.add`

Let $M$ and $M'$ be matrices of size $m\times n$. If $M$ and $M'$ satisfy $\operatorname{MaxM}$, then $M+M'$ satisfies $\operatorname{MaxM}$.

The matrices $M,M'$ are implicit, and the two hypotheses are explicit. The proof is entrywise and uses the ultrametric inequality for addition: if two elements both have valuation strictly less than $1$, their sum also has valuation strictly less than $1$.

---

## D10. `GlobalTheory.StepData.MaxM.neg`

Let $M$ be a matrix of size $m\times n$. If $M$ satisfies $\operatorname{MaxM}$, then $-M$ satisfies $\operatorname{MaxM}$.

The matrix $M$ is implicit, and the hypothesis is explicit. The proof uses that negation does not change the valuation.

---

## D11. `GlobalTheory.StepData.IntM.mul`

Let $l,m,n$ be types with $m$ finite. Let $M$ be a matrix of size $l\times m$ and $M'$ a matrix of size $m\times n$. If $M$ and $M'$ both satisfy $\operatorname{IntM}$, then the product $MM'$ satisfies $\operatorname{IntM}$.

The matrices are implicit, and the two integrality hypotheses are explicit. The proof expands the $(i,j)$-entry of the product as the finite sum

$$
\sum_{s:m} M_{is}M'_{sj}.
$$

Each product lies in $\mathcal O[k]$, and finite sums of integral elements remain integral.

---

## D12. `GlobalTheory.StepData.IntM.mul_maxM`

Let $l,m,n$ be types with $m$ finite. Let $M$ be an $l\times m$ matrix satisfying $\operatorname{IntM}$, and let $M'$ be an $m\times n$ matrix satisfying $\operatorname{MaxM}$. Then $MM'$ satisfies $\operatorname{MaxM}$.

The matrices are implicit, and the two hypotheses are explicit. For each summand $M_{is}M'_{sj}$, integrality of $M_{is}$ gives valuation at most $1$, while maximality of $M'_{sj}$ gives valuation strictly less than $1$. Hence the product has valuation strictly less than $1$. The ultrametric sum inequality then shows that the whole finite sum has valuation strictly less than $1$.

---

## D13. `GlobalTheory.StepData.MaxM.mul_intM`

Let $l,m,n$ be types with $m$ finite. Let $M$ be an $l\times m$ matrix satisfying $\operatorname{MaxM}$, and let $M'$ be an $m\times n$ matrix satisfying $\operatorname{IntM}$. Then $MM'$ satisfies $\operatorname{MaxM}$.

The matrices are implicit, and the two hypotheses are explicit. The proof is the same finite-sum argument as in D12, with the strict valuation bound on the first factor and the non-strict bound on the second.

---

## D14. `GlobalTheory.StepData.mem_KO`

Assume the full nonarchimedean local field structure on $k$, and let $n$ be finite with decidable equality. For an implicit element $g$ of $\operatorname{GL}_n(k)$,

$$
g\in \operatorname{KO} k n
\iff
\operatorname{IntM}(g_{\mathrm m})
\quad\text{and}\quad
\operatorname{IntM}\bigl((g^{-1})_{\mathrm m}\bigr).
$$

The proof is exactly the cited result `GlobalTheory.SplitFlip.mem_KO_iff`.

---

## D15. `GlobalTheory.StepData.intM_of_mem_KO`

For an implicit $g$ in $\operatorname{GL}_n(k)$, if $g\in \operatorname{KO} k n$, then $\operatorname{IntM}(g_{\mathrm m})$.

The membership hypothesis is explicit. The proof takes the first component of the equivalence D14.

---

## D16. `GlobalTheory.StepData.KOne_le_KO`

For the finite decidable type $n$, one has the subgroup inclusion

$$
\operatorname{KOne} k n\le \operatorname{KO} k n
$$

inside $\operatorname{GL}_n(k)$. The proof is the cited result `GlobalTheory.SplitWeil.Model.KOne_le_KO`.

---

## D17. `GlobalTheory.StepData.residue_eq_zero_iff_lt`

Let $\operatorname{res}$ denote the residue map of the local ring $\mathcal O[k]$. For an explicit element $x\in\mathcal O[k]$,

$$
\operatorname{res}(x)=0
\iff
v_k(x)<1,
$$

where on the right $x$ is viewed in $k$.

The proof rewrites vanishing of the residue as membership in the maximal ideal, uses that the maximal ideal consists of nonunits, and applies the criterion that a nonunit of the integer ring has valuation strictly less than $1$.

---

## D18. `GlobalTheory.StepData.residue_eq_iff_lt`

For explicit elements $x,y\in\mathcal O[k]$,

$$
\operatorname{res}(x)=\operatorname{res}(y)
\iff
v_k((x-y):k)<1.
$$

The proof reduces the equality of residues to vanishing of the residue of $x-y$, using additivity of the residue map, and then applies D17 to $x-y$.

---

## D19. `GlobalTheory.StepData.exists_mem_KOne`

Let $M$ be a matrix of size $n\times n$. Suppose

$$
\operatorname{MaxM}(M-1),
$$

where $1$ is the identity matrix of size $n$. Then there exists $g\in \operatorname{KOne} k n$ such that

$$
g_{\mathrm m}=M.
$$

The matrix $M$ is implicit, and the hypothesis $\operatorname{MaxM}(M-1)$ is explicit.

The proof first uses D3 and the identity matrix to show that $M$ is integral. It lifts $M$ to a matrix $A$ over $\mathcal O[k]$. The hypothesis and D18 show that the residue matrix of $A$ is the identity matrix. Therefore $\det A$ has residue $1$, so $A$ is invertible over $\mathcal O[k]$. Let $u$ be the resulting unit over $\mathcal O[k]$. Its residue matrix is the identity, so its image in $\operatorname{GL}_n(k)$ lies in $\operatorname{KOne} k n$, and its underlying matrix is $M$.

---

## D20. `GlobalTheory.StepData.mem_KOne`

For an implicit $g\in\operatorname{GL}_n(k)$,

$$
g\in \operatorname{KOne} k n
\iff
\operatorname{MaxM}(g_{\mathrm m}-1).
$$

For the forward implication, write $g$ as the image of a unit $u$ over $\mathcal O[k]$ whose residue matrix is the identity. For each entry, D18 gives the required strict valuation inequality. For the reverse implication, apply D19 to obtain an element of $\operatorname{KOne} k n$ with the same underlying matrix as $g$, and use extensionality of units to conclude equality.

---

## D21. `GlobalTheory.StepData.det_of_mem_KOne`

For an implicit $g\in\operatorname{GL}_n(k)$, if $g\in \operatorname{KOne} k n$, then

$$
v_k\bigl((\det g:k)-1\bigr)<1.
$$

Here $\det g$ is first regarded as an element of $k^\times$ and then viewed in $k$. The membership hypothesis is explicit.

The proof writes $g$ as the image of a unit $u$ over $\mathcal O[k]$ with residue matrix $1$. It shows that the residue of $\det u$ equals the residue of $1$, using multiplicativity of the determinant and of the residue map. Applying D18 to $\det u$ and $1$, and then converting the determinant along $\mathcal O[k]\to k$, gives the stated inequality.

---

## D22. `GlobalTheory.StepData.tame_det_of_mem_KOne`

Let $\mu:k^\times\to\mathbb C^\times$ be a multiplicative character, and assume that $\mu$ is tame. For an implicit $g\in\operatorname{GL}_n(k)$, if $g\in \operatorname{KOne} k n$, then

$$
\mu(\det g)=1.
$$

The character $\mu$ is implicit. The tameness hypothesis is explicit, and the membership hypothesis is explicit. The proof applies the definition of tameness to the unit $\det g$; the required valuation inequality is exactly D21.

---

## D23. `GlobalTheory.StepData.valuation_det_of_mem_KO`

For an implicit $g\in\operatorname{GL}_n(k)$, if $g\in \operatorname{KO} k n$, then

$$
v_k(\det g)=1,
$$

where $\det g\in k^\times$ is viewed in $k$. The membership hypothesis is explicit.

The proof writes $g$ as the image of a unit $u$ over $\mathcal O[k]$. Its determinant $\det u$ is a unit of $\mathcal O[k]$, and a unit of the integer ring has valuation $1$. Converting the determinant along $\mathcal O[k]\to k$ gives the claim.

---

## D24. `GlobalTheory.StepData.exists_mul_KOne`

Let $g\in\operatorname{GL}_n(k)$ and let $M$ be a matrix of size $n\times n$. Suppose

$$
g\in \operatorname{KO} k n
$$

and

$$
\operatorname{MaxM}(M-g_{\mathrm m}).
$$

Then there exists $u\in \operatorname{KOne} k n$ such that

$$
(gu)_{\mathrm m}=M.
$$

The element $g$ is implicit; the membership hypothesis is explicit. The matrix $M$ is implicit; the maximality hypothesis is explicit.

The proof uses D14 to obtain integrality of $(g^{-1})_{\mathrm m}$. Applying D12 to the integral matrix $(g^{-1})_{\mathrm m}$ and the maximal matrix $M-g_{\mathrm m}$ gives maximality of

$$
(g^{-1})_{\mathrm m}M-1.
$$

D19 then produces $u\in \operatorname{KOne} k n$ with

$$
u_{\mathrm m}=(g^{-1})_{\mathrm m}M.
$$

Finally, $(gu)_{\mathrm m}=g_{\mathrm m}(g^{-1})_{\mathrm m}M=M$.

---

## D25. `GlobalTheory.StepData.inv_mul_mem_KOne`

Let $g,g'\in\operatorname{GL}_n(k)$. Suppose

$$
g\in \operatorname{KO} k n
$$

and

$$
\operatorname{MaxM}(g'_{\mathrm m}-g_{\mathrm m}).
$$

Then

$$
g^{-1}g'\in \operatorname{KOne} k n.
$$

The elements $g,g'$ are implicit, and the two hypotheses are explicit. The proof applies D24 to obtain $u\in \operatorname{KOne} k n$ with $(gu)_{\mathrm m}=g'_{\mathrm m}$. Extensionality gives $gu=g'$, hence $u=g^{-1}g'$, so the latter lies in $\operatorname{KOne} k n$.

---

## D26. `GlobalTheory.StepData.blockGL`

Let $a$ and $t$ be finite types with decidable equality. For explicit data

$$
g\in\operatorname{GL}_a(k),\qquad
B\text{ an }a\times t\text{ matrix over }k,\qquad
D\in\operatorname{GL}_t(k),
$$

the element $\operatorname{blockGL}(g,B,D)\in\operatorname{GL}_{a\oplus t}(k)$ has underlying block matrix

$$
\begin{pmatrix}
g_{\mathrm m} & B\\
0 & D_{\mathrm m}
\end{pmatrix}.
$$

Its inverse has underlying block matrix

$$
\begin{pmatrix}
(g^{-1})_{\mathrm m} &
-\bigl((g^{-1})_{\mathrm m}\,B\,(D^{-1})_{\mathrm m}\bigr)\\
0 &
(D^{-1})_{\mathrm m}
\end{pmatrix}.
$$

The verification that these two block matrices are mutually inverse is by block multiplication. The parameters $g,B,D$ are explicit; the types $a,t$ are implicit.

---

## D27. `GlobalTheory.StepData.intM_fromBlocks`

Let $a,t,a',t'$ be arbitrary types. Let

$$
A:a\times a',\quad B:a\times t',\quad C:t\times a',\quad D:t\times t'
$$

be matrices over $k$, all implicit. Then

$$
\operatorname{IntM}
\begin{pmatrix}
A&B\\
C&D
\end{pmatrix}
\iff
\operatorname{IntM}(A)\ \text{and}\ \operatorname{IntM}(B)\ \text{and}\ \operatorname{IntM}(C)\ \text{and}\ \operatorname{IntM}(D).
$$

No finiteness, topology, or local-field assumptions are used. The proof splits an index of $a\oplus t$ into its two summands and reassembles the entrywise integrality conditions.

---

## D28. `GlobalTheory.StepData.maxM_fromBlocks`

With the same data as D27,

$$
\operatorname{MaxM}
\begin{pmatrix}
A&B\\
C&D
\end{pmatrix}
\iff
\operatorname{MaxM}(A)\ \text{and}\ \operatorname{MaxM}(B)\ \text{and}\ \operatorname{MaxM}(C)\ \text{and}\ \operatorname{MaxM}(D).
$$

Again no finiteness, topology, or local-field assumptions are used. The proof is the same split-and-glue argument as in D27.

---

## D29. `GlobalTheory.StepData.blockGL_mem_KO`

Assume the full nonarchimedean local field structure on $k$, and let $a,t$ be finite with decidable equality. Let

$$
g\in\operatorname{GL}_a(k),\qquad
B\text{ an }a\times t\text{ matrix over }k,\qquad
D\in\operatorname{GL}_t(k).
$$

Suppose

$$
g\in \operatorname{KO} k a,\qquad
\operatorname{IntM}(B),\qquad
D\in \operatorname{KO} k t.
$$

Then

$$
\operatorname{blockGL}(g,B,D)\in \operatorname{KO} k (a\oplus t).
$$

The data $g,B,D$ are implicit; the three hypotheses are explicit. The proof uses D14 for $g$ and $D$, obtaining integrality of their matrices and inverses. Applying D27 to the block matrix of $\operatorname{blockGL}(g,B,D)$ and to its inverse reduces the goal to four integrality statements. The top-right block of the inverse is a product of integral matrices, with a minus sign, hence integral by D11 and D8; the bottom-left block is zero, hence integral by D4. Finally D14 is applied in the reverse direction.

---

## D30. `GlobalTheory.StepData.det_blockGL`

Assume only the field structure on $k$, and let $a,t$ be finite with decidable equality. For explicit

$$
g\in\operatorname{GL}_a(k),\qquad
B\text{ an }a\times t\text{ matrix over }k,\qquad
D\in\operatorname{GL}_t(k),
$$

one has

$$
\det(\operatorname{blockGL}(g,B,D))
=
\det g\cdot \det D
$$

in $k^\times$. No valuation or topology is used. The proof applies extensionality of units and the determinant formula for a block upper-triangular matrix.

---

## D31. `GlobalTheory.StepData.blocks_inv`

Assume the full nonarchimedean local field structure on $k$, and let $a,t$ be finite with decidable equality. Let $h\in\operatorname{GL}_{a\oplus t}(k)$ be implicit. Suppose

$$
h\in \operatorname{KO} k (a\oplus t)
$$

and

$$
\operatorname{MaxM}(h_{21}),
$$

where $h_{21}$ is the lower-left block of $h_{\mathrm m}$. Then the following three statements hold:

$$
\operatorname{MaxM}\bigl(h_{11}(h^{-1})_{11}-1\bigr),
$$

$$
\operatorname{MaxM}\bigl(h_{22}(h^{-1})_{22}-1\bigr),
$$

and

$$
\operatorname{MaxM}\bigl((h^{-1})_{21}\bigr).
$$

The identities subtracted are identity matrices of the appropriate block sizes. The element $h$ is implicit; the two hypotheses are explicit.

The proof uses D14 to obtain integrality of $h_{\mathrm m}$ and $(h^{-1})_{\mathrm m}$. Writing both matrices in blocks and expanding the identities $hh^{-1}=1$ and $h^{-1}h=1$ gives block equations. From $h^{-1}h=1$ and maximality of $h_{21}$, the product $(h^{-1})_{12}h_{21}$ is maximal, and hence $(h^{-1})_{11}h_{11}-1$ is maximal. D19 then gives $u\in \operatorname{KOne} k a$ whose underlying matrix is $(h^{-1})_{11}h_{11}$. Using $u^{-1}$ and the block equations, one shows that $(h^{-1})_{21}$ is maximal. From $hh^{-1}=1$, the bottom-right block equation gives maximality of $h_{22}(h^{-1})_{22}-1$. Finally, using maximality of $(h^{-1})_{21}$ and the top-left block equation of $hh^{-1}=1$, one obtains maximality of $h_{11}(h^{-1})_{11}-1$.

---

## D32. `GlobalTheory.StepData.exists_mem_KO_of_mul`

Assume the full nonarchimedean local field structure on $k$, and let $n$ be finite with decidable equality. Let $A,A'$ be matrices of size $n\times n$, both implicit. Suppose

$$
\operatorname{IntM}(A),\qquad
\operatorname{IntM}(A'),\qquad
\operatorname{MaxM}(AA'-1).
$$

Then there exists $g\in \operatorname{KO} k n$ such that

$$
g_{\mathrm m}=A.
$$

The three hypotheses are explicit. The proof applies D19 to obtain $u\in \operatorname{KOne} k n$ with

$$
u_{\mathrm m}=AA'.
$$

Then $A\bigl(A'(u^{-1})_{\mathrm m}\bigr)=1$. One defines a unit $g$ with underlying matrix $A$ and inverse $A'(u^{-1})_{\mathrm m}$. Its inverse is integral because $A'$ is integral and $u^{-1}$ is integral by D16 and D14. Hence D14 gives $g\in \operatorname{KO} k n$, and its underlying matrix is $A$.

---

## D33. `GlobalTheory.StepData.exists_diag_blocks`

Assume the full nonarchimedean local field structure on $k$, and let $a,t$ be finite with decidable equality. Let $h\in\operatorname{GL}_{a\oplus t}(k)$ be implicit. Suppose

$$
h\in \operatorname{KO} k (a\oplus t)
$$

and

$$
\operatorname{MaxM}(h_{21}).
$$

Then

$$
\bigl(\exists g\in \operatorname{KO} k a,\ g_{\mathrm m}=h_{11}\bigr)
$$

and

$$
\bigl(\exists D\in \operatorname{KO} k t,\ D_{\mathrm m}=h_{22}\bigr).
$$

The element $h$ is implicit; the two hypotheses are explicit.

The proof first applies D31 to obtain maximality of

$$
h_{11}(h^{-1})_{11}-1
\quad\text{and}\quad
h_{22}(h^{-1})_{22}-1.
$$

From D14 applied to $h$, both $h_{\mathrm m}$ and $(h^{-1})_{\mathrm m}$ are integral; D27 gives integrality of each block. Applying D32 to the pair $h_{11},(h^{-1})_{11}$ gives the first required element of $\operatorname{KO} k a$, and applying D32 to the pair $h_{22},(h^{-1})_{22}$ gives the second required element of $\operatorname{KO} k t$.

---

## D34. `GlobalTheory.StepData.tame_det_blocks`

Assume the full nonarchimedean local field structure on $k$, and let $a,t$ be finite with decidable equality. Let $\mu:k^\times\to\mathbb C^\times$ be a multiplicative character, and assume that $\mu$ is tame. Let $h\in\operatorname{GL}_{a\oplus t}(k)$ be implicit, and suppose

$$
h\in \operatorname{KO} k (a\oplus t)
$$

and

$$
\operatorname{MaxM}(h_{21}).
$$

Let $g\in\operatorname{GL}_a(k)$ and $D\in\operatorname{GL}_t(k)$ be implicit with

$$
g_{\mathrm m}=h_{11}
\qquad\text{and}\qquad
D_{\mathrm m}=h_{22}.
$$

Then

$$
\mu(\det h)
=
\mu(\det g)\cdot \mu(\det D).
$$

The character $\mu$ is implicit. The tameness hypothesis is explicit. The element $h$ is implicit; its membership hypothesis and the maximality hypothesis are explicit. The elements $g,D$ are implicit; the equalities of their underlying matrices with $h_{11}$ and $h_{22}$ are explicit.

The proof applies D33 to obtain $g'\in \operatorname{KO} k a$ and $D'\in \operatorname{KO} k t$ with the corresponding diagonal block matrices. Extensionality and the given equalities identify $g'=g$ and $D'=D$. Consider the block element $\operatorname{blockGL}(g,h_{12},D)$. By D29 it lies in $\operatorname{KO} k(a\oplus t)$, since $g,D\in \operatorname{KO}$ and $h_{12}$ is integral by D15. The difference between $h$ and this block element has only its bottom-left block equal to $h_{21}$, and all other blocks zero; by D28 and the maximality of $h_{21}$, this difference is maximal. Applying D25 to $\operatorname{blockGL}(g,h_{12},D)$ and this difference gives

$$
(\operatorname{blockGL}(g,h_{12},D))^{-1}h
\in
\operatorname{KOne} k(a\oplus t).
$$

Then D22 gives that $\mu$ of its determinant is $1$. Using multiplicativity of the determinant and D30, this equality rearranges to

$$
\mu(\det h)=\mu(\det g)\cdot\mu(\det D).
$$

---

## D35. `GlobalTheory.StepData.isOpen_KOne`

Assume the full nonarchimedean local field structure on $k$, and let $n$ be finite with decidable equality. Then $\operatorname{KOne} k n$ is an open subset of $\operatorname{GL}_n(k)$.

The proof uses D20 to rewrite membership in $\operatorname{KOne} k n$ as the condition that every entry of $g_{\mathrm m}-1$ has valuation strictly less than $1$. Thus $\operatorname{KOne} k n$ is the finite intersection over all $i,j$ of the preimages under the continuous maps $g\mapsto (g_{\mathrm m}-1)_{ij}$ of the open set

$$
\{x\in k: v_k(x)<1\}.
$$

A finite intersection of open sets is open. Continuity follows from continuity of matrix entries, and the displayed set is open because it is a valuation ball.

---

## D36. `GlobalTheory.StepData.volN_ne_zero_ne_top`

Assume the full nonarchimedean local field structure on $k$, and let $n$ be finite with decidable equality. Let $c$ be an implicit natural number and $p$ an explicit natural number. Assume $k$ has a measurable space structure and a Borel space structure. Let $\nu$ be an explicit measure on $k$ that is an additive Haar measure. Let $H$ be an implicit subgroup of $\operatorname{GL}_{n\oplus \operatorname{Fin} c}(k)$. Suppose

$$
H \text{ is open}
\qquad\text{and}\qquad
H \text{ is compact}.
$$

Let $\operatorname{N}_{n,c,p}$ be `RootEx.N k n c p`. Then

$$
\operatorname{volN}_{\nu,n,c,p}(H\cap \operatorname{N}_{n,c,p})\ne 0
$$

and

$$
\operatorname{volN}_{\nu,n,c,p}(H\cap \operatorname{N}_{n,c,p})\ne \infty.
$$

Here $H\cap \operatorname{N}_{n,c,p}$ means $H$ viewed as a subgroup of $\operatorname{N}_{n,c,p}$, i.e. `H.subgroupOf (RootEx.N k n c p)`. The openness and compactness hypotheses are explicit.

The proof first obtains second-countability and the Hausdorff property for $k$ from the local-field assumptions. It unfolds `RootEx.volN`, which is the comap of a product Haar measure under the coordinate map sending $g$ to the entries $g_{rs}$ with $\operatorname{lev}(r)<\operatorname{lev}(s)$. Using the measurable embedding from `RootEx.Model.coord_embedding`, it rewrites the measure of $H\cap \operatorname{N}_{n,c,p}$ as the measure of the corresponding set of free coordinates.

For nonvanishing, the map from the free coordinate space to $\operatorname{N}_{n,c,p}$ given by `RootEx.Model.mkNel` is continuous; this is checked coordinatewise using the formula for `RootEx.Model.mkN` and the embedding of the general linear group into matrices. This map sends the zero coordinate to the identity matrix. Hence the preimage of the open subgroup $H$ is a nonempty open set. An additive Haar measure is positive on nonempty open sets, so this preimage has positive measure; the set corresponding to $H\cap \operatorname{N}_{n,c,p}$ contains it, hence has positive measure.

For finiteness, the coordinate projection from $\operatorname{GL}_{n\oplus \operatorname{Fin} c}(k)$ to the free coordinate space is continuous. Since $H$ is compact, its image under this projection is compact, and a compact set has finite Haar measure. The coordinate set corresponding to $H\cap \operatorname{N}_{n,c,p}$ is contained in this compact image, so its measure is finite, i.e. not infinite.
