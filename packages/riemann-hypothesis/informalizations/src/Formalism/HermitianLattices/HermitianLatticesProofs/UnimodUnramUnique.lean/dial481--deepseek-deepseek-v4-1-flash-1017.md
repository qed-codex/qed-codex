---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/UnimodUnramUnique.lean"
declarations: ["Formalism.HermitianLatticesTheory.unimodUnramUnique_lift", "Formalism.HermitianLatticesTheory.unimodUnramUnique_quad", "Formalism.HermitianLatticesTheory.unimodUnramUnique_fixUnit", "Formalism.HermitianLatticesTheory.unimodUnramUnique_unitAdd", "Formalism.HermitianLatticesTheory.unimodUnramUnique_trFix", "Formalism.HermitianLatticesTheory.unimodUnramUnique_nontriv", "Formalism.HermitianLatticesTheory.unimodUnramUnique_J", "Formalism.HermitianLatticesTheory.unimodUnramUnique_mem_J", "Formalism.HermitianLatticesTheory.unimodUnramUnique_hermFix", "Formalism.HermitianLatticesTheory.unimodUnramUnique_norm", "Formalism.HermitianLatticesTheory.unimodUnramUnique_scale", "Formalism.HermitianLatticesTheory.unimodUnramUnique_transv", "Formalism.HermitianLatticesTheory.unimodUnramUnique_block", "Formalism.HermitianLatticesTheory.unimodUnramUnique_main", "Formalism.HermitianLatticesTheory.unimodUnramUnique"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "321e1ee5724235a3a43a58e7ea60598b0974d0cde7aa979539db476c6c1c3760", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 20, "undecided": 5, "verified": 15, "wrong": 0}
---

# Setting

This module is a `noncomputable section` in the namespace `Formalism.HermitianLatticesTheory`, with `Polynomial`, `IsLocalRing`, and `Matrix` opened. The star operation is written $\operatorname{star}$, and $A^{\mathrm H}$ denotes the conjugate transpose of a matrix $A$ with respect to this star operation. The symbol $1$ in a matrix equation denotes the identity matrix of the relevant size.

There are two ambient variable contexts.

1. In the “Quad” section, $S$ is a universe-polymorphic type, written with `Type*`, equipped with `[CommRing S]` and `[HenselianLocalRing S]`. Individual declarations use only the assumptions actually appearing in their statements.

2. In the “Herm” section, $R$ is a type in `Type` (not a universe-polymorphic type), equipped with `[CommRing R]` and `[StarRing R]`, and $R_0$ is a subring of $R$. The index types $\iota$ and $\kappa$ below are also in `Type`. Additional assumptions on $R_0$, such as `[IsLocalRing R_0]`, `[HenselianLocalRing R_0]`, and finiteness of its residue field, are stated explicitly where used.

D1. `Formalism.HermitianLatticesTheory.unimodUnramUnique_lift`

Let $S$ be a commutative Henselian local ring. For explicit elements $T,N,d,s_0,t_0\in S$, assume

$$
s_0^2+T s_0 t_0+N t_0^2-d\in \operatorname{maximalIdeal}(S)
$$

and that

$$
2s_0+T t_0
$$

is a unit. Then there exist $s,t\in S$ such that

$$
s^2+T s t+N t^2=d.
$$

Proof: The proof forms the polynomial

$$
f(X)=X^2+C(Tt_0)X+C(Nt_0^2-d).
$$

It is monic. Its value at $s_0$ is exactly the element lying in the maximal ideal by hypothesis, and its derivative at $s_0$ is $2s_0+Tt_0$, which is a unit. Hensel’s lemma for $S$ gives a root $s$ of $f$. Taking $t=t_0$ and evaluating $f$ at $s$ gives the required equation.

D2. `Formalism.HermitianLatticesTheory.unimodUnramUnique_split`

Let $S$ be a commutative ring. For explicit $T,N,d,r\in S$, assume

$$
r^2+T r+N=0
$$

and that $T+2r$ is a unit. Then there exist $s,t\in S$ such that

$$
s^2+T s t+N t^2=d.
$$

Proof: Choose a right inverse $v$ of $T+2r$, so $(T+2r)v=1$. Put

$$
z=(d-1)v,\qquad s=1+rz,\qquad t=z.
$$

Then $s^2+T s t+N t^2=d$, using $r^2+T r+N=0$ and $(T+2r)v=1$.

D3. `Formalism.HermitianLatticesTheory.unimodUnramUnique_ff`

Let $k$ be a finite field, and let $T,N,d\in k$. Assume

$$
T^2-4N\ne 0.
$$

Then there exist $a,b\in k$ such that

$$
a^2+T a b+N b^2=d.
$$

Proof: If $k$ has even cardinality, then it has characteristic $2$, and every element of $k$ is a square. Taking a square root $c$ of $d$ and setting $a=c$, $b=0$ gives the result. If $k$ has odd cardinality, then $2\ne0$ in $k$. The proof applies the finite-field result that suitable two quadratic polynomials have values summing to zero; here the polynomials are $X^2$ and $-(T^2-4N)X^2-4d$. This gives $x,y\in k$ with

$$
x^2-(T^2-4N)y^2-4d=0.
$$

Then

$$
a=\frac{x-Ty}{2},\qquad b=y
$$

satisfy the required equation.

D4. `Formalism.HermitianLatticesTheory.unimodUnramUnique_quad`

Let $S$ be a commutative Henselian local ring with finite residue field. For explicit $T,N,d\in S$, assume that $T^2-4N$ is a unit and that $d$ is a unit. Then there exist $s,t\in S$ such that

$$
s^2+T s t+N t^2=d.
$$

Proof: Reduce modulo the maximal ideal. If the residue equation

$$
\rho^2+\bar T \rho+\bar N=0
$$

has a solution $\rho$ in the residue field, lift it to $r_0\in S$. Consider

$$
g(X)=X^2+C(T)X+C(N).
$$

Its value at $r_0$ lies in the maximal ideal, and its derivative at $r_0$ is $2r_0+T$. The identity

$$
(2r_0+T)^2=(T^2-4N)+4(r_0^2+T r_0+N)
$$

and the fact that $T^2-4N$ is a unit show that this derivative is a unit. Hensel’s lemma gives $r\in S$ with $r^2+T r+N=0$. Then $T+2r$ is a unit because its square equals $T^2-4N$, and D2 applies.

If the residue equation has no solution, then the residue of $N$ is nonzero, so $N$ is a unit. D3 applied in the residue field gives a solution modulo the maximal ideal. Lift it to $s_0,t_0\in S$, so

$$
s_0^2+T s_0 t_0+N t_0^2-d
$$

lies in the maximal ideal. If $2s_0+Tt_0$ is a unit, D1 applies. Otherwise, using the fact that $N$ is a unit and the residue equation modulo the maximal ideal, one shows that $T s_0+2N t_0$ is a unit. Multiplying the equation by an inverse of $N$ reduces to the previous lifting theorem with parameters $T N^{-1},N^{-1},dN^{-1}$, and rearranging gives the desired $s,t$.

D5. `Formalism.HermitianLatticesTheory.unimodUnramUnique_fixUnit`

Let $R$ be a commutative star ring, let $R_0$ be a subring, and assume

$$
\forall x\in R,\quad x\in R_0 \iff \operatorname{star}(x)=x.
$$

Let $x\in R$. If $\operatorname{star}(x)=x$ and $x$ is a unit in $R$, then the element of $R_0$ with underlying element $x$, using the fixed-point condition, is a unit in $R_0$.

Proof: Take a right inverse $y$ of $x$, so $xy=1$. Applying star gives $\operatorname{star}(y)x=1$. One shows $\operatorname{star}(y)=y$ by

$$
\operatorname{star}(y)=\operatorname{star}(y)(xy)=(\operatorname{star}(y)x)y=y.
$$

Thus $y\in R_0$, and it is an inverse of $x$ inside $R_0$.

D6. `Formalism.HermitianLatticesTheory.unimodUnramUnique_unitAdd`

Let $R_0$ be a local subring of $R$, and assume

$$
\forall x\in R,\quad x\in R_0 \iff \operatorname{star}(x)=x.
$$

Let $x,y\in R$. Assume $\operatorname{star}(x)=x$, $\operatorname{star}(y)=y$, and that $x+y$ is a unit in $R$. Then either $x$ is a unit in $R$ or $y$ is a unit in $R$.

Proof: Since $x+y$ is fixed by star, D5 shows that $x+y$, regarded as an element of $R_0$, is a unit. This element is the sum of the images of $x$ and $y$ in $R_0$. Because $R_0$ is local, a sum of two elements is a unit only if one summand is a unit. Mapping the resulting unit in $R_0$ back to $R$ gives the conclusion.

D7. `Formalism.HermitianLatticesTheory.unimodUnramUnique_trFix`

For every $x\in R$,

$$
\operatorname{star}(x+\operatorname{star}(x))=x+\operatorname{star}(x).
$$

Proof: Use additivity of star, the involution $\operatorname{star}(\operatorname{star}(x))=x$, and commutativity of addition.

D8. `Formalism.HermitianLatticesTheory.unimodUnramUnique_nontriv`

Let $R_0$ be a local subring of $R$. Then $R$ is nontrivial.

Proof: Since $R_0$ is local, it is nontrivial, so $0\ne1$ in $R_0$. The inclusion $R_0\subseteq R$ then gives $0\ne1$ in $R$.

D9. `Formalism.HermitianLatticesTheory.unimodUnramUnique_J`

Let $R_0$ be a local subring of $R$, and assume

$$
\forall x\in R,\quad x\in R_0 \iff \operatorname{star}(x)=x.
$$

The definition constructs an ideal $J$ of $R$. Its underlying set is

$$
J=\{r\in R\mid \forall c\in R,\ c r+\operatorname{star}(c r)\text{ is not a unit}\}.
$$

As an `Ideal R`, its fields are as follows.

- `carrier`: the set described above.
- `add_mem'`: if $a,b\in J$, then $a+b\in J$. For any $c$, one rewrites
  

$$
c(a+b)+\operatorname{star}(c(a+b))
  =(ca+\operatorname{star}(ca))+(cb+\operatorname{star}(cb)).
$$

  Both summands are fixed by star by D7. If their sum were a unit, D6 would make one summand a unit, contradicting $a\in J$ or $b\in J$.
- `zero_mem'`: $0\in J$. For every $c$, $c\cdot0+\operatorname{star}(c\cdot0)=0$, which is not a unit because $R$ is nontrivial by D8.
- `smul_mem'`: if $r\in J$ and $a\in R$, then $a r\in J$. For any $c$,
  

$$
c(ar)+\operatorname{star}(c(ar))=(ca)r+\operatorname{star}((ca)r),
$$

  which is not a unit by the defining property of $r\in J$ applied to $ca$.

D10. `Formalism.HermitianLatticesTheory.unimodUnramUnique_mem_J`

Let $R_0$ be a local subring of $R$, assume the fixed-point condition, and let $r\in R$. Then

$$
r\in J
\iff
\forall c\in R,\ c r+\operatorname{star}(c r)\text{ is not a unit}.
$$

Proof: This is exactly the defining membership condition of D9.

D11. `Formalism.HermitianLatticesTheory.unimodUnramUnique_hermFix`

Let $A$ be a matrix indexed by an arbitrary type $\iota$, and assume $A^{\mathrm H}=A$. Then for all $i,j\in\iota$,

$$
\operatorname{star}(A_{j i})=A_{i j}.
$$

Proof: Apply the matrix equality $A^{\mathrm H}=A$ at the entry $(i,j)$ and use the formula for entries of the conjugate transpose.

D12. `Formalism.HermitianLatticesTheory.unimodUnramUnique_offdiag`

Let $R_0$ be a local subring of $R$, assume the fixed-point condition, let $\theta\in R$ be such that $\theta-\operatorname{star}(\theta)$ is a unit, let $\iota$ be a nonempty finite type with decidable equality, and let $A$ be an $\iota\times\iota$ matrix over $R$. Assume $A^{\mathrm H}=A$, that $\det A$ is a unit, and that no diagonal entry $A_{i i}$ is a unit. Then there exist $i,j\in\iota$ and $c\in R$ such that $i\ne j$ and

$$
c A_{i j}+\operatorname{star}(c A_{i j})
$$

is a unit.

Proof: Suppose not. Then for every distinct $i,j$ and every $c$, the displayed element is not a unit. For diagonal entries, D11 gives $\operatorname{star}(A_{i i})=A_{i i}$, so

$$
c A_{i i}+\operatorname{star}(c A_{i i})=(c+\operatorname{star}(c))A_{i i}.
$$

If this were a unit, then $A_{i i}$ would be a unit, contradicting the hypothesis. Hence every entry $A_{i j}$ lies in the ideal $J$ from D9. Therefore the image of $A$ in the quotient $R/J$ is the zero matrix, so $\det A\in J$. Since $\det A$ is a unit, $J=R$, so $1\in J$. On the other hand, take $v$ with $(\theta-\operatorname{star}\theta)v=1$. Applying star shows $\operatorname{star}(v)=-v$, and then

$$
\theta v+\operatorname{star}(\theta v)=1.
$$

Thus $1$ is a unit of the form $cr+\operatorname{star}(cr)$, contradicting $1\in J$.

D13. `Formalism.HermitianLatticesTheory.unimodUnramUnique_norm`

Let $R_0$ be a Henselian local subring of $R$ with finite residue field, and assume the fixed-point condition. Let $\theta\in R$ be such that $\theta-\operatorname{star}(\theta)$ is a unit. Let $d\in R$ satisfy $\operatorname{star}(d)=d$, and assume $d$ is a unit. Then there exists $w\in R$ such that

$$
\operatorname{star}(w)w=d.
$$

Proof: Set

$$
T=\theta+\operatorname{star}(\theta),\qquad
N=\operatorname{star}(\theta)\theta,\qquad
d_0=d.
$$

D7 shows $T$ is fixed by star; $N$ and $d$ are also fixed. The element

$$
T^2-4N=(\theta-\operatorname{star}\theta)^2
$$

is fixed by star and is a unit because $\theta-\operatorname{star}\theta$ is a unit. By D5, $T^2-4N$ and $d$ are units in $R_0$. Applying D4 to $T,N,d_0$ gives $s,t\in R_0$ with

$$
s^2+T s t+N t^2=d.
$$

Set $w=s+t\theta$. Since $s,t$ are fixed by star,

$$
\operatorname{star}(w)w
=s^2+s t(\theta+\operatorname{star}\theta)+t^2\operatorname{star}(\theta)\theta
=d.
$$

D14. `Formalism.HermitianLatticesTheory.unimodUnramUnique_scale`

Let $R_0$ be a Henselian local subring of $R$ with finite residue field, assume the fixed-point condition, and let $\theta\in R$ be such that $\theta-\operatorname{star}(\theta)$ is a unit. Let $A$ be a Hermitian matrix indexed by a finite type $\iota$ with decidable equality. Let $i\in\iota$, and assume $A_{i i}$ is a unit. Then there exists a matrix $g$ of the same size such that $\det g$ is a unit and

$$
(g^{\mathrm H} A g)_{i i}=1.
$$

Proof: By D11, $A_{i i}$ is fixed by star. Choose an inverse $v$ of $A_{i i}$. As in D5, one shows $\operatorname{star}(v)=v$, and $v$ is a unit. Apply D13 to the fixed unit $v$, obtaining $w$ with

$$
\operatorname{star}(w)w=v.
$$

Then $w$ is a unit. Let $g$ be the diagonal matrix which is $w$ at the index $i$ and $1$ elsewhere. Its determinant is a product of diagonal entries and is a unit. The $i,i$-entry of $g^{\mathrm H} A g$ is

$$
\operatorname{star}(w)A_{i i}w
=A_{i i}\operatorname{star}(w)w
=A_{i i}v
=1.
$$

D15. `Formalism.HermitianLatticesTheory.unimodUnramUnique_transv`

Let $\iota$ be a finite type with decidable equality, let $A$ be a matrix over $R$, let $i,j\in\iota$, and let $c\in R$. Then

$$
\big((\operatorname{transvection}_{j i} c)^{\mathrm H} A (\operatorname{transvection}_{j i} c)\big)_{i i}
=
A_{i i}
+\big(cA_{i j}+\operatorname{star}(c)A_{j i}\big)
+\operatorname{star}(c)cA_{j j}.
$$

Proof: This is a direct computation with the definition of transvection matrices, conjugate transpose, and matrix multiplication, followed by ring simplification.

D16. `Formalism.HermitianLatticesTheory.unimodUnramUnique_diag`

Let $R_0$ be a Henselian local subring of $R$ with finite residue field, assume the fixed-point condition, and let $\theta\in R$ be such that $\theta-\operatorname{star}(\theta)$ is a unit. Let $\iota$ be a nonempty finite type with decidable equality, and let $A$ be a Hermitian matrix over $R$ with unit determinant. Then there exist a matrix $g$ with unit determinant and an index $i\in\iota$ such that

$$
(g^{\mathrm H} A g)_{i i}=1.
$$

Proof: If some diagonal entry $A_{i i}$ is a unit, D14 directly gives the result.

Otherwise, D12 gives distinct indices $i,j$ and $c\in R$ such that

$$
u=cA_{i j}+\operatorname{star}(cA_{i j})
$$

is a unit. Let $g_1$ be the transvection matrix with parameter $c$, and put

$$
B=g_1^{\mathrm H} A g_1.
$$

Then $B$ is Hermitian. By D15 and D11,

$$
B_{i i}=u+v,
$$

where

$$
v=A_{i i}+\operatorname{star}(c)cA_{j j}.
$$

The element $v$ is fixed by star. If $v$ were a unit, D6 would imply that either $A_{i i}$ is a unit or $\operatorname{star}(c)cA_{j j}$ is a unit; the latter would imply $A_{j j}$ is a unit. Both contradict the assumption that no diagonal entry is a unit. Thus $v$ is not a unit. Since $u$ is a unit and $B_{i i}=u+v$, if $B_{i i}$ were not a unit, then writing $B_{i i}+(-v)=u$ and applying D6 to the fixed elements $B_{i i}$ and $-v$ would again give a contradiction. Hence $B_{i i}$ is a unit. Applying D14 to $B$ at $i$ gives a matrix $g_2$ with unit determinant and $(g_2^{\mathrm H}B g_2)_{i i}=1$. The final matrix is $g=g_1g_2$. Its determinant is a unit because the determinant of a transvection is $1$, and the conjugated matrix becomes identity at the chosen diagonal entry.

D17. `Formalism.HermitianLatticesTheory.unimodUnramUnique_block`

Let $\kappa$ be a finite type with decidable equality. Assume the induction hypothesis

$$
IH:\quad
\forall A:\operatorname{Matrix}_{\kappa,\kappa}(R),\quad
A^{\mathrm H}=A\to \det A\text{ is a unit}\to
\exists g,\ \det g\text{ is a unit}\land g^{\mathrm H} A g=1.
$$

Let $B$ be a matrix indexed by $\operatorname{Unit}\oplus\kappa$. Assume $B^{\mathrm H}=B$, $\det B$ is a unit, and the top-left entry satisfies

$$
B_{\operatorname{inl}(\ast),\operatorname{inl}(\ast)}=1.
$$

Then there exists a matrix $g$ indexed by $\operatorname{Unit}\oplus\kappa$ such that $\det g$ is a unit and

$$
g^{\mathrm H} B g=1.
$$

Proof: Decompose $B$ into blocks

$$
B=\begin{pmatrix}1&P\\ Q&D_0\end{pmatrix}.
$$

The Hermitian condition gives the corresponding conjugate-transpose relations between $P,Q,D_0$. The determinant formula for a block matrix with top-left block $1$ gives

$$
\det B=\det(D_0-QP).
$$

The matrix $D_0-QP$ is Hermitian, and its determinant is a unit. Apply the induction hypothesis $IH$ to obtain $g'$ with unit determinant and

$$
(g')^{\mathrm H}(D_0-QP)g'=1.
$$

Then the block matrix

$$
g=\begin{pmatrix}1&-Pg'\\0&g'\end{pmatrix}
$$

has determinant equal to $\det g'$, hence is a unit, and a direct block multiplication using the Hermitian relations and $(g')^{\mathrm H}(D_0-QP)g'=1$ shows $g^{\mathrm H} B g=1$.

D18. `Formalism.HermitianLatticesTheory.unimodUnramUnique_transport`

Let $\kappa$ and $\iota$ be finite types with decidable equality, and let $e:\kappa\simeq\iota$ be an equivalence. Let $B$ be a matrix indexed by $\iota$, and let $g$ be a matrix indexed by $\kappa$. Assume

$$
g^{\mathrm H}(B_{e(k),e(l)})g=1,
$$

where $B_{e(k),e(l)}$ denotes the submatrix of $B$ obtained by pulling back along $e$. Then

$$
(g_{e^{-1}(i),e^{-1}(j)})^{\mathrm H} B (g_{e^{-1}(i),e^{-1}(j)})=1,
$$

where the displayed matrix is the submatrix of $g$ pulled back along $e^{-1}$.

Proof: Use the identities

$$
B=(B_{e(k),e(l)})_{e^{-1}(i),e^{-1}(j)},
$$

the compatibility of conjugate transpose with submatrices, the compatibility of matrix multiplication with submatrices along the same equivalence, the assumed equality, and the fact that the identity matrix transports to the identity matrix.

D19. `Formalism.HermitianLatticesTheory.unimodUnramUnique_main`

Let $R_0$ be a Henselian local subring of $R$ with finite residue field, assume the fixed-point condition, and let $\theta\in R$ be such that $\theta-\operatorname{star}(\theta)$ is a unit. For every natural number $n$, for every type $\iota$ in `Type` with finite type and decidable equality and with $\operatorname{card}(\iota)=n$, and for every Hermitian matrix $A$ over $R$ indexed by $\iota$ with unit determinant, there exists a matrix $g$ over $R$ of the same size such that $\det g$ is a unit and

$$
g^{\mathrm H} A g=1.
$$

Proof: Proceed by induction on $n$. For $n=0$, the index type is empty; the identity matrix has unit determinant and the desired equality holds vacuously by matrix extensionality.

For the successor step, assume the statement for $n$ and consider a finite type $\iota$ with cardinality $n+1$. It is nonempty. D16 gives a matrix $g_1$ with unit determinant and an index $i\in\iota$ such that

$$
B=g_1^{\mathrm H} A g_1
$$

is Hermitian, has unit determinant, and satisfies $B_{i i}=1$. Let

$$
\kappa=\{j\in\iota\mid j\ne i\},
$$

so $\kappa$ has cardinality $n$. Choose an equivalence $e:\operatorname{Unit}\oplus\kappa\simeq\iota$ sending the unique element of `Unit` to $i$ and the remaining elements to their images in $\kappa$. The pulled-back matrix $B'=B_{e(\alpha),e(\beta)}$ is Hermitian, has unit determinant, and has top-left entry $1$. The induction hypothesis for $\kappa$ and D17 produce a matrix $g_2$ on $\operatorname{Unit}\oplus\kappa$ with unit determinant and

$$
g_2^{\mathrm H} B' g_2=1.
$$

D18 transports this equality back along $e$, giving a matrix $g_3$ on $\iota$ with unit determinant and $g_3^{\mathrm H} B g_3=1$. Finally $g=g_1g_3$ has unit determinant and satisfies $g^{\mathrm H} A g=1$.

D20. `Formalism.HermitianLatticesTheory.unimodUnramUnique`

The theorem `Formalism.HermitianLatticesTheory.unimodUnramUnique` has type

$$
\texttt{Formalism.HermitianLatticesTheory.UnimodUnramUnique}.
$$

Thus it proves the proposition named `UnimodUnramUnique` from the reference material.

Proof: The proof introduces a commutative ring $R$, an involutive ring automorphism $\sigma$ of $R$, a subring $R_0$ equal to the fixed points of $\sigma$, the assumptions that $R_0$ is Henselian local with finite residue field, and the existence of an element $\theta$ such that $\theta-\sigma(\theta)$ is a unit. It then defines a star-ring structure on $R$ by taking $\operatorname{star}=\sigma$. The multiplicative law for star uses that $\sigma$ is a ring homomorphism and that $R$ is commutative; additivity and involution are the given properties of $\sigma$. Under this star structure, the fixed-point condition for $R_0$ and the Hermitian condition for $A$ become the hypotheses of D19. Applying D19 to the index type $\operatorname{Fin} n$ yields a matrix $g$ with unit determinant and $g^{\mathrm H} A g=1$, which is exactly the required conjugated identity for the original automorphism $\sigma$.
