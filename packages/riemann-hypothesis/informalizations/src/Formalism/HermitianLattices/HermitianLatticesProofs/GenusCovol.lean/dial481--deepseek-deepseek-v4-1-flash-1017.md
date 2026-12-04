---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/GenusCovol.lean"
declarations: ["Formalism.HermitianLatticesTheory.genusCovol_mem_locS", "Formalism.HermitianLatticesTheory.genusCovol_le_locS", "Formalism.HermitianLatticesTheory.genusCovol_locS_mono", "Formalism.HermitianLatticesTheory.genusCovol_locS_idem", "Formalism.HermitianLatticesTheory.genusCovol_pigeon", "Formalism.HermitianLatticesTheory.genusCovol_claimA", "Formalism.HermitianLatticesTheory.genusCovol_claimB", "Formalism.HermitianLatticesTheory.genusCovol_ri_peel", "Formalism.HermitianLatticesTheory.genusCovol_loc_eq_of_le_of_le", "Formalism.HermitianLatticesTheory.star_algebraMap_ringOfIntegers_mem_range", "Formalism.HermitianLatticesTheory.genusCovol_hinj", "Formalism.HermitianLatticesTheory.genusCovol_tdual", "Formalism.HermitianLatticesTheory.genusCovol_locS_locS", "Formalism.HermitianLatticesTheory.gmap_locS_comm", "Formalism.HermitianLatticesTheory.genusCovol_gmap_inf", "Formalism.HermitianLatticesTheory.genus_covolume_local_dual_le", "Formalism.HermitianLatticesTheory.genusCovol_dualBasis", "Formalism.HermitianLatticesTheory.genusCovol_zmap_mono", "Formalism.HermitianLatticesTheory.genusCovol_ri_zmap", "Formalism.HermitianLatticesTheory.genusCovol_local", "Formalism.HermitianLatticesTheory.genusCovol"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a0c67207f2326a61b5bc34612fa18881f7b72a1c3ae6b63a1606acba6aeaa49b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 3, "verified": 21, "wrong": 2}
---

# Setting

This is a noncomputable module in the namespace `Formalism.HermitianLatticesTheory`; the namespaces `Module` and `NumberField` are open. We write $\mathcal O_K$ for the ring of integers `NumberField.RingOfIntegers K` of a number field $K$, and $\mathbb E_N$ for the Euclidean space $\mathbb R^N$, i.e. `EuclideanSpace ℝ (Fin N)`.

For a commutative ring $R$, additive commutative group $W$, $R$-submodule $L\le W$, and submonoid $S\le R$, write

$$
\operatorname{locS}_S(L)=\{x\in W:\exists s\in S,\ s\cdot x\in L\}.
$$

For an ideal $P$, $P^c$ denotes its complement in $R$ (`P.primeCompl`). For additive subgroups $A,B$, write

$$
\operatorname{ri}(A,B)=A.\mathrm{relIndex}(B).
$$

For a star-linear form $h:V\to_{\star[K]}V\to_{[K]}K$, write $\operatorname{tdual}_h(L)$ for `genusCovol_tdual h L`; write $gL$ for the image `gmap g L` of a submodule $L$ under a $K$-linear equivalence $g$; and write $\operatorname{covol}$ for `ZLattice.covolume`.

The module has three main ambient contexts.

1. In PartS, $R$ and $W$ are arbitrary-universe types with $R$ a commutative ring, $W$ an additive commutative group, and $W$ an $R$-module. Thus D1–D11 use $R,W$ in arbitrary universes.

2. In PartT, PartE, and PartF, $K,V$ are types in `Type` (not arbitrary universes), with $K$ a field, a number field, and a star ring, $V$ an additive commutative group and a $K$-module, also an $\mathcal O_K$-module, and the scalar tower $\mathcal O_K\to K$ acting compatibly. Thus D12–D14 and D16–D25 use $K,V$ in `Type`.

3. D15 has its own general PartS-style variables, again with $R,W$ in arbitrary universes.

All declarations are in the noncomputable section. The form $h:V\to_{\star[K]}V\to_{[K]}K$ is a $K$-valued star-linear form, and `isom h` is the subgroup of $K$-linear automorphisms preserving $h$.

---

## D1. `Formalism.HermitianLatticesTheory.genusCovol_mem_locS`

Let $R$ be a commutative ring, $W$ an additive commutative group with $R$-module structure, $S\le R$ a submonoid, $L\le W$ an $R$-submodule, and $x\in W$. Implicit parameters are $R,W$; explicit parameters are $S,L,x$.

The theorem states

$$
x\in \operatorname{locS}_S(L)
\quad\Longleftrightarrow\quad
\exists s\in S,\ s\cdot x\in L.
$$

The proof is exactly the defining membership condition for `locS`, so it is immediate.

---

## D2. `Formalism.HermitianLatticesTheory.genusCovol_le_locS`

With $R,W$ implicit and $S,L$ explicit as above, one has

$$
L\le \operatorname{locS}_S(L).
$$

Indeed, if $x\in L$, then $1\in S$ and $1\cdot x=x\in L$, so $x\in \operatorname{locS}_S(L)$.

---

## D3. `Formalism.HermitianLatticesTheory.genusCovol_locS_mono`

Let $S\le R$ be a submonoid and let $L,M\le W$ be submodules. The parameters $L,M$ are implicit; $S$ and the hypothesis $h:L\le M$ are explicit. If $L\le M$, then

$$
\operatorname{locS}_S(L)\le \operatorname{locS}_S(M).
$$

The proof takes $x\in \operatorname{locS}_S(L)$, witnessed by $s\in S$ with $s\cdot x\in L$. Since $L\le M$, the same $s$ witnesses $x\in \operatorname{locS}_S(M)$.

---

## D4. `Formalism.HermitianLatticesTheory.genusCovol_locS_idem`

For $S\le R$ and $L\le W$, with $S,L$ explicit, one has only the inclusion

$$
\operatorname{locS}_S(\operatorname{locS}_S(L))
\le \operatorname{locS}_S(L).
$$

The proof takes $x$ in the left-hand side, so there are $s\in S$ and $t\in S$ with

$$
t\cdot(s\cdot x)\in L.
$$

Then $ts\in S$ and

$$
(ts)\cdot x=t\cdot(s\cdot x)\in L,
$$

so $x\in \operatorname{locS}_S(L)$.

---

## D5. `Formalism.HermitianLatticesTheory.genusCovol_le_of_loc`

Let $Y,X\le W$ be submodules, with $Y,X$ implicit. The explicit hypothesis is: for every maximal ideal $P\le R$,

$$
Y\le \operatorname{locS}_{P^c}(X).
$$

Under this hypothesis,

$$
Y\le X.
$$

The proof takes $y\in Y$ and considers the ideal

$$
I=\{r\in R: r\cdot y\in X\}.
$$

If $I=R$, then $1\in I$, so $y\in X$. Otherwise choose a maximal ideal $P$ containing $I$. The hypothesis gives $s\in P^c$ with $s\cdot y\in X$, hence $s\in I\le P$, a contradiction. Thus $y\in X$.

---

## D6. `Formalism.HermitianLatticesTheory.genusCovol_pigeon`

Let $X,Y\le W$ be submodules, with $X,Y$ implicit. The explicit parameters are a nonzero relative-index hypothesis

$$
\operatorname{ri}(X,Y)\ne 0,
$$

an element $r\in R$, an element $z\in W$ (implicit), and the hypothesis $z\in Y$. Then there exist natural numbers $m,k$ with $k>0$ such that

$$
r^m\cdot z-r^{m+k}\cdot z\in X.
$$

The proof passes to the finite quotient

$$
Y/(X\cap Y),
$$

which is finite because $\operatorname{ri}(X,Y)\ne0$. The infinite sequence $n\mapsto r^n z$ in this finite quotient has two equal values at distinct indices $a,b$. Their difference lies in $X$, and choosing $m,k$ according to the smaller/larger index gives the stated element.

---

## D7. `Formalism.HermitianLatticesTheory.genusCovol_claimA`

Let $S\le R$ be a submonoid, and let $X,Y\le W$ be submodules with

$$
\operatorname{ri}(X,Y)\ne0.
$$

The parameters $S$ and the nonzero-index hypothesis are explicit; $X,Y$ are implicit. Then

$$
\operatorname{locS}_S(Y)\le Y\sqcup \operatorname{locS}_S(X).
$$

Proof: take $y\in\operatorname{locS}_S(Y)$, witnessed by $s\in S$ with $s\cdot y\in Y$. Apply D6 to $r=s$ and $z=s\cdot y\in Y$. This gives $m,k$ with $k>0$ and

$$
s^m\cdot(s\cdot y)-s^{m+k}\cdot(s\cdot y)\in X.
$$

Then $s^k\cdot y\in Y$, and

$$
y-s^k\cdot y\in \operatorname{locS}_S(X)
$$

with witness $s^{m+1}$. Hence $y$ is the sum of an element of $Y$ and an element of $\operatorname{locS}_S(X)$.

---

## D8. `Formalism.HermitianLatticesTheory.genusCovol_claimB`

Let $P,Q\le R$ be prime ideals, let $a\in R$, and let $X,Y\le W$ be submodules. The explicit hypotheses are $a\in P$, $a\notin Q$, and

$$
\operatorname{ri}(X,Y)\ne0.
$$

Then

$$
\operatorname{locS}_{Q^c}(Y)
\le
\operatorname{locS}_{Q^c}\bigl(Y\cap \operatorname{locS}_{P^c}(X)\bigr).
$$

Proof: take $y'$ in the left-hand side, witnessed by $t\notin Q$ with $t\cdot y'\in Y$. Apply D6 to $r=a$ and $z=t\cdot y'\in Y$. This gives $m,k>0$ with

$$
a^m\cdot(t\cdot y')-a^{m+k}\cdot(t\cdot y')\in X.
$$

The element $a^m t$ lies outside $Q$: otherwise primality of $Q$ would give $a\in Q$ or $t\in Q$. Also $a^m t\cdot y'\in Y$. The element $1-a^k$ lies outside $P$: otherwise, since $a^k\in P$, we would get $1\in P$. Finally

$$
(1-a^k)\cdot(a^m t\cdot y')
=
a^m\cdot(t\cdot y')-a^{m+k}\cdot(t\cdot y')\in X.
$$

Thus $a^m t\cdot y'$ lies in $Y\cap \operatorname{locS}_{P^c}(X)$, so $y'$ lies in the right-hand side.

---

## D9. `Formalism.HermitianLatticesTheory.genusCovol_ri_peel`

Let $S\le R$ be a submonoid, and let $X\le Y\le W$. Assume

$$
\operatorname{ri}(X,Y)\ne0.
$$

Then

$$
\operatorname{ri}\bigl(Y\cap \operatorname{locS}_S(X),Y\bigr)
=
\operatorname{ri}\bigl(\operatorname{locS}_S(X),\operatorname{locS}_S(Y)\bigr).
$$

The proof uses D7 to obtain

$$
\operatorname{locS}_S(Y)=\operatorname{locS}_S(X)\sqcup Y.
$$

Then it applies the standard relative-index identities for an additive subgroup and a supremum/infimum, rewriting the left-hand side as a relative index involving $\operatorname{locS}_S(X)$ and $\operatorname{locS}_S(Y)$.

---

## D10. `Formalism.HermitianLatticesTheory.genusCovol_loc_eq_of_le_of_le`

Let $S\le R$ be a submonoid and let $X,Z\le W$. The explicit hypotheses are

$$
X\le Z,\qquad Z\le \operatorname{locS}_S(X).
$$

Then

$$
\operatorname{locS}_S(Z)=\operatorname{locS}_S(X).
$$

The proof is by antisymmetry. From $X\le Z$, D3 gives

$$
\operatorname{locS}_S(X)\le \operatorname{locS}_S(Z).
$$

From $Z\le \operatorname{locS}_S(X)$, D3 and D4 give

$$
\operatorname{locS}_S(Z)\le
\operatorname{locS}_S(\operatorname{locS}_S(X))
\le \operatorname{locS}_S(X).
$$

---

## D11. `Formalism.HermitianLatticesTheory.genusCovol_lemmaS`

Let $R,W$ be as in PartS. For every natural number $n$ and submodules $X,Y,X',Y'\le W$, assume:

$$
X\le Y,\qquad X'\le Y',
$$

$$
\operatorname{ri}(X,Y)=n,\qquad n\ne0,\qquad \operatorname{ri}(X',Y')\ne0,
$$

and assume that for every maximal ideal $P\le R$ there exists an injective additive homomorphism $f:W\to W$ such that, as additive subgroups,

$$
f\bigl(\operatorname{locS}_{P^c}(X)\bigr)=\operatorname{locS}_{P^c}(X'),
\qquad
f\bigl(\operatorname{locS}_{P^c}(Y)\bigr)=\operatorname{locS}_{P^c}(Y').
$$

Then

$$
\operatorname{ri}(X',Y')=n.
$$

The proof is by strong induction on $n$. If $Y\le \operatorname{locS}_{P^c}(X)$ for every maximal $P$, then D5 gives $Y\le X$. Using the local maps $f$, the same argument gives $Y'\le X'$. Hence both relative indices are $1$, so $n=1$ and the conclusion follows. Otherwise choose a maximal $P$ with $Y\nleq \operatorname{locS}_{P^c}(X)$. Put

$$
Z=Y\cap \operatorname{locS}_{P^c}(X),\qquad
Z'=Y'\cap \operatorname{locS}_{P^c}(X').
$$

The relative-index multiplicativity formula gives

$$
\operatorname{ri}(X,Y)=\operatorname{ri}(X,Z)\operatorname{ri}(Z,Y).
$$

The second factor is not $1$, so $\operatorname{ri}(X,Z)<n$. The induction hypothesis is applied to $X,Z,X',Z'$. For $Q=P$, the given local map works after using D10 to identify the localizations of $Z$ and $X$; for $Q\ne P$, D8 identifies the localizations of $Z$ with those of $Y$, and similarly for $Z'$ with $Y'$. The induction gives $\operatorname{ri}(X',Z')=\operatorname{ri}(X,Z)$. D9 identifies $\operatorname{ri}(Z,Y)$ with $\operatorname{ri}(\operatorname{locS}_{P^c}(X),\operatorname{locS}_{P^c}(Y))$, and the map $f$ identifies the latter with $\operatorname{ri}(Z',Y')$. Multiplying the two factor identities gives $\operatorname{ri}(X',Y')=\operatorname{ri}(X,Y)=n$.

---

## D12. `Formalism.HermitianLatticesTheory.star_algebraMap_ringOfIntegers_mem_range`

Let $K$ be a number field with a star-ring structure, and let $V$ be as in PartT. For $r\in\mathcal O_K$,

$$
\operatorname{star}\bigl(\operatorname{algebraMap}_{\mathcal O_K,K}(r)\bigr)
\in
\operatorname{range}\bigl(\operatorname{algebraMap}_{\mathcal O_K,K}\bigr).
$$

The proof uses the fact that $r$ is integral over $\mathbb Z$, so its image under the star involution is again integral, hence belongs to the image of $\mathcal O_K$.

---

## D13. `Formalism.HermitianLatticesTheory.genusCovol_hinj`

In the same PartT context, the algebra map

$$
\mathcal O_K\longrightarrow K
$$

is injective:

$$
\operatorname{algebraMap}_{\mathcal O_K,K}\text{ is injective}.
$$

The proof invokes the standard faithful-smul algebra-map injectivity lemma.

---

## D14. `Formalism.HermitianLatticesTheory.genusCovol_tdual`

Let $K,V$ be as in PartT, let

$$
h:V\to_{\star[K]}V\to_{[K]}K
$$

be a star-linear form, and let $L\le V$ be an $\mathcal O_K$-submodule. The definition is noncomputable and produces an $\mathcal O_K$-submodule

$$
\operatorname{tdual}_h(L)\le V
$$

whose carrier is

$$
\left\{y\in V:\forall x\in L,\ \exists z\in\mathbb Z,\ 
\operatorname{Trace}_{K/\mathbb Q}(h(x,y))=z\right\}.
$$

Here the integer $z$ is regarded as an element of $\mathbb Q$. The submodule structure is justified as follows: zero and addition are immediate from additivity of trace; for scalar multiplication, if $r\in\mathcal O_K$ and $y\in\operatorname{tdual}_h(L)$, one tests $r y$ against $\sigma(r)x$, where $\sigma(r)\in\mathcal O_K$ is the conjugate of $r$ supplied by D12 and the map `locBasic_sigma`, and then uses the scalar rules for $h$ and the fact that $L$ is stable under $\mathcal O_K$-scalars.

---

## D15. `Formalism.HermitianLatticesTheory.genusCovol_locS_locS`

Let $R,W$ be in arbitrary universes, let $S\le T\le R$ be submonoids, and let $Z\le W$ be an $R$-submodule. Then

$$
\operatorname{locS}_T(\operatorname{locS}_S(Z))
=
\operatorname{locS}_T(Z).
$$

The proof uses antisymmetry. For the $\le$ direction, $S\le T$ gives $\operatorname{locS}_S(Z)\le \operatorname{locS}_T(Z)$; applying D3 and then D4 gives the inclusion. For the $\ge$ direction, D2 gives $Z\le \operatorname{locS}_S(Z)$, and D3 gives $\operatorname{locS}_T(Z)\le \operatorname{locS}_T(\operatorname{locS}_S(Z))$.

---

## D16. `Formalism.HermitianLatticesTheory.gmap_locS_comm`

In the PartT context, let $g:V\simeq_K V$, let $S\le \mathcal O_K$ be a submonoid, and let $Z\le V$ be an $\mathcal O_K$-submodule. Then

$$
g\bigl(\operatorname{locS}_S(Z)\bigr)
=
\operatorname{locS}_S(gZ).
$$

The proof extends scalars and uses the membership equivalences for `gmap` and `locS`. For $x\in V$,

$$
x\in g(\operatorname{locS}_S(Z))
\iff
g^{-1}x\in \operatorname{locS}_S(Z)
\iff
\exists s\in S,\ s\cdot g^{-1}x\in Z.
$$

Using the fact that $g$ commutes with the $\mathcal O_K$-scalar action, this is equivalent to

$$
\exists s\in S,\ g^{-1}(s\cdot x)\in Z,
$$

which is exactly $x\in \operatorname{locS}_S(gZ)$.

---

## D17. `Formalism.HermitianLatticesTheory.genusCovol_gmap_inf`

In the PartT context, for $g:V\simeq_K V$ and $\mathcal O_K$-submodules $A,B\le V$,

$$
g(A\cap B)=gA\cap gB.
$$

The proof is by extensionality. For $x\in V$, one uses that $x\in gA$ iff $g^{-1}x\in A$; the statement then reduces to membership in an intersection.

---

## D18. `Formalism.HermitianLatticesTheory.genusCovol_gmap_gmap_inv`

In the PartT context, for $g:V\simeq_K V$ and an $\mathcal O_K$-submodule $Z\le V$,

$$
g\bigl(g^{-1}Z\bigr)=Z.
$$

The proof applies the reference result `genusBasic_gmap_inv` to $g^{-1}$ and $Z$, then simplifies $(g^{-1})^{-1}=g$.

---

## D19. `Formalism.HermitianLatticesTheory.genus_covolume_local_dual_le`

In the PartT context, let $h$ be a star-linear form, let $g:V\simeq_K V$, and let $g\in \operatorname{isom}(h)$. Let $P\le \mathcal O_K$ be a prime ideal, and let $L,M\le V$ be $\mathcal O_K$-submodules. Assume $M$ is finitely generated and

$$
M\le g(\operatorname{loc}_P(L)).
$$

Then

$$
g\bigl(\operatorname{locS}_{P^c}(\operatorname{tdual}_h(L))\bigr)
\le
\operatorname{locS}_{P^c}(\operatorname{tdual}_h(M)).
$$

Proof: choose a finite generating set $F$ of $M$. For each $m\in F$, the hypothesis $m\in g(\operatorname{loc}_P(L))$ gives $t_m\in \operatorname{hcompl}(P)$ with

$$
t_m\cdot g^{-1}m\in L.
$$

Let $T=\prod_{m\in F}t_m$. Then $T\in\operatorname{hcompl}(P)$, and the $\mathcal O_K$-linear map

$$
f=T\cdot g^{-1}
$$

satisfies $M\le L.\mathrm{comap}(f)$. Now take $x$ in the left-hand side. There is $s\in P^c$ with

$$
s\cdot g^{-1}x\in \operatorname{tdual}_h(L).
$$

Let $\sigma(T)$ be the conjugate of $T$, which again lies in $\operatorname{hcompl}(P)$. One shows $\sigma(T)s\in P^c$. For any $m\in M$, since $T g^{-1}m\in L$ and $s g^{-1}x\in \operatorname{tdual}_h(L)$,

$$
\operatorname{Trace}_{K/\mathbb Q}\bigl(h(T g^{-1}m)(s g^{-1}x)\bigr)\in\mathbb Z.
$$

Using the scalar rules for $h$, the identity for $\sigma(T)$, and the invariance of $h$ under $g$, this trace equals

$$
\operatorname{Trace}_{K/\mathbb Q}\bigl(h(m)((\sigma(T)s)\cdot x)\bigr).
$$

Hence $(\sigma(T)s)\cdot x\in\operatorname{tdual}_h(M)$, so $x$ lies in the right-hand side.

---

## D20. `Formalism.HermitianLatticesTheory.genusCovol_dualBasis`

In the PartE context, let $h$ be a star-linear form, $N$ a natural number, and

$$
\iota:V\to \mathbb E_N
$$

an additive homomorphism satisfying

$$
\langle \iota x,\iota y\rangle
=
\bigl(\operatorname{Trace}_{K/\mathbb Q}(h(x,y)):\mathbb Q\bigr)\otimes_{\mathbb Q}\mathbb R
$$

for all $x,y\in V$. Let $M\le V$ be an $\mathcal O_K$-submodule such that $\operatorname{zmap}_\iota(M)$ has the discrete topology and is a $\mathbb Z$-lattice in $\mathbb E_N$.

Then there exists an $\mathbb R$-basis

$$
bv
$$

of $\mathbb E_N$, indexed by the chosen $\mathbb Z$-basis index of $\Lambda=\operatorname{zmap}_\iota(M)$, such that

$$
\operatorname{zmap}_\iota(\operatorname{tdual}_h(M))
=
\operatorname{span}_{\mathbb Z}(\operatorname{range}(bv))
$$

and

$$
\operatorname{covol}(\Lambda)\cdot
\operatorname{covol}\bigl(\operatorname{span}_{\mathbb Z}(\operatorname{range}(bv))\bigr)
=1.
$$

The proof chooses a $\mathbb Z$-basis $bz$ of $\Lambda$ and the associated real basis $bR$. For each basis vector choose $m_i\in M$ with $\iota(m_i)=bz_i$. Form the Gram matrix $G$ over $\mathbb Q$ with entries $\operatorname{Trace}(h(m_i,m_j))$; its real cast is the Gram matrix of $bR$. The covolume of $\Lambda$ is $\sqrt{\det G}$. Since $G$ is positive definite and symmetric, it is invertible. Let $Gi=G^{-1}$, and define

$$
y_i=\sum_j (Gi_{ij})\cdot m_j.
$$

One shows $h(m_k,y_i)=\delta_{ki}$ and that each $y_i$ lies in $\operatorname{tdual}_h(M)$. Then $v_i=\iota(y_i)$ is the dual basis to $bR$. These $v_i$ are linearly independent and have the correct cardinality, so they define the required basis $bv$. The span identity follows from the integer-coordinate description of elements of $\Lambda$ and the fact that the $y_i$ lie in the trace-dual. Finally, the Gram matrix of $bv$ is $Gi$, so its covolume is $1/\sqrt{\det G}$, giving the product $1$.

---

## D21. `Formalism.HermitianLatticesTheory.genusCovol_zmap_mono`

In the PartE context, let $N$ and $\iota:V\to\mathbb E_N$. If $A\le B$ are $\mathcal O_K$-submodules of $V$, then

$$
\operatorname{zmap}_\iota(A)\le \operatorname{zmap}_\iota(B).
$$

The proof takes $v\in\operatorname{zmap}_\iota(A)$. By the membership characterization `genusCovolBound_mem_zmap`, there is $x\in A$ with $\iota x=v$. Since $A\le B$, $x\in B$, so $v\in\operatorname{zmap}_\iota(B)$.

---

## D22. `Formalism.HermitianLatticesTheory.genusCovol_ri_zmap`

In the PartE context, let $N$, let $\iota:V\to\mathbb E_N$ be injective, and let $A,B\le V$ be $\mathcal O_K$-submodules. Then

$$
\operatorname{ri}\bigl(\operatorname{zmap}_\iota(A),\operatorname{zmap}_\iota(B)\bigr)
=
\operatorname{ri}(A,B),
$$

where the relative indices are those of the underlying additive subgroups. The proof unfolds `zmap` as the image of the additive subgroup under $\iota$, then applies the standard identity that relative index is preserved by an injective additive map.

---

## D23. `Formalism.HermitianLatticesTheory.genusCovol_sq`

In the PartE context, let $h$ be a star-linear form satisfying

$$
x\ne0\implies 0<\operatorname{Trace}_{K/\mathbb Q}(h(x,x)).
$$

Let $N$, $\iota:V\to\mathbb E_N$, and assume

$$
\langle \iota x,\iota y\rangle
=
\bigl(\operatorname{Trace}_{K/\mathbb Q}(h(x,y)):\mathbb Q\bigr)\otimes_{\mathbb Q}\mathbb R
$$

for all $x,y$. Let $A\le V$ be an $\mathcal O_K$-submodule such that $\operatorname{zmap}_\iota(A)$ is discrete and a $\mathbb Z$-lattice. Let $D$ be a positive natural number, and assume

$$
\forall x\in A,\quad D\cdot x\in \operatorname{tdual}_h(A).
$$

Then the following three assertions hold:

$$
\operatorname{ri}\bigl(A\cap \operatorname{tdual}_h(A),A\bigr)\ne0,
$$

$$
\operatorname{ri}\bigl(A\cap \operatorname{tdual}_h(A),\operatorname{tdual}_h(A)\bigr)\ne0,
$$

and, in $\mathbb R$,

$$
\operatorname{covol}(\operatorname{zmap}_\iota(A))^2
\cdot
\operatorname{ri}\bigl(A\cap \operatorname{tdual}_h(A),A\bigr)
=
\operatorname{ri}\bigl(A\cap \operatorname{tdual}_h(A),\operatorname{tdual}_h(A)\bigr).
$$

The proof uses D20 to obtain a basis $bv$ for the trace-dual lattice with

$$
\operatorname{zmap}_\iota(\operatorname{tdual}_h(A))
=
\operatorname{span}_{\mathbb Z}(\operatorname{range}(bv))
$$

and

$$
\operatorname{covol}(\Lambda)\operatorname{covol}(\operatorname{span}_{\mathbb Z}(\operatorname{range}(bv)))=1,
$$

where $\Lambda=\operatorname{zmap}_\iota(A)$. The positivity and trace-inner-product assumptions imply that $\iota$ is injective. Put

$$
NE=\operatorname{zmap}_\iota\bigl(A\cap \operatorname{tdual}_h(A)\bigr).
$$

Then $NE\le \Lambda$ and $NE\le \operatorname{span}_{\mathbb Z}(\operatorname{range}(bv))$. The submodule $NE$ inherits discreteness from $\Lambda$. The hypothesis $D\cdot A\subseteq \operatorname{tdual}_h(A)$ shows that every element of $\Lambda$ lies in the real span of $NE$ after scaling by $D$; hence $NE$ is a $\mathbb Z$-lattice. Applying the covolume-ratio formula to $NE\le\Lambda$ and to $NE\le \operatorname{span}_{\mathbb Z}(\operatorname{range}(bv))$, rewriting the relative indices using D22, and using the product of covolumes equal to $1$, gives the displayed square identity. The nonzero relative-index statements follow from positivity of the relevant covolumes and the ratio formula.

---

## D24. `Formalism.HermitianLatticesTheory.genusCovol_local`

In the PartF context, let $h$ be a star-linear form, $L,M\le V$ $\mathcal O_K$-submodules with $L$ and $M$ finitely generated. Let $P\le \mathcal O_K$ be a prime ideal, let $g:V\simeq_K V$, assume $g\in\operatorname{isom}(h)$, and assume

$$
g(\operatorname{loc}_P(L))=\operatorname{loc}_P(M).
$$

Then

$$
g\bigl(\operatorname{locS}_{P^c}(L)\bigr)
=
\operatorname{locS}_{P^c}(M)
$$

and

$$
g\bigl(\operatorname{locS}_{P^c}(\operatorname{tdual}_h(L))\bigr)
=
\operatorname{locS}_{P^c}(\operatorname{tdual}_h(M)).
$$

For the first equality, use that `hcompl P` is contained in $P^c$. By D15,

$$
\operatorname{locS}_{P^c}(L)
=
\operatorname{locS}_{P^c}(\operatorname{loc}_P(L)).
$$

D16 lets $g$ commute with `locS`; the assumed equality then gives the result for $M$.

For the second equality, D19 gives one inclusion:

$$
g\bigl(\operatorname{locS}_{P^c}(\operatorname{tdual}_h(L))\bigr)
\le
\operatorname{locS}_{P^c}(\operatorname{tdual}_h(M)).
$$

For the reverse inclusion, apply D19 to $g^{-1}$, which also belongs to $\operatorname{isom}(h)$, interchanging the roles of $L$ and $M$. The needed hypothesis $L\le g^{-1}(\operatorname{loc}_P(M))$ follows from the assumed equality and the reverse-image identity `genusBasic_gmap_inv`. Applying the resulting inclusion and then mapping by $g$, using D18 to cancel $g g^{-1}$, gives the reverse inclusion.

---

## D25. `Formalism.HermitianLatticesTheory.genusCovol_addData`

In the PartF context, let $g:V\simeq_K V$, let $X,Y\le V$ be $\mathcal O_K$-submodules, and assume

$$
gX=Y.
$$

Then the image of the additive subgroup underlying $X$ under the additive map induced by $g$ is the additive subgroup underlying $Y$:

$$
X_{\mathbb Z}\cdot g = Y_{\mathbb Z}.
$$

The proof rewrites $Y$ as $gX$ and then the equality is definitional for `gmap`.

---

## D26. `Formalism.HermitianLatticesTheory.genusCovol`

The theorem has no explicit parameters. It proves the closed proposition `GenusCovol`. Unfolding the reference definition, this says:

For any number field $K$, finite-dimensional $K$-vector space $V$ with compatible $\mathcal O_K$-module structure, and any star-linear form $h:V\to_{\star[K]}V\to_{[K]}K$, assume $h$ is symmetric and positive definite in the sense that

$$
x\ne0\implies 0<\operatorname{Trace}_{K/\mathbb Q}(h(x,x)).
$$

Let $N$ be a natural number and let $\iota:V\to\mathbb E_N$ be an additive homomorphism satisfying

$$
\langle \iota x,\iota y\rangle
=
\bigl(\operatorname{Trace}_{K/\mathbb Q}(h(x,y)):\mathbb Q\bigr)\otimes_{\mathbb Q}\mathbb R
$$

for all $x,y\in V$. Let $L,M\le V$ be $\mathcal O_K$-submodules, assume $L$ is a $K$-lattice and $M\in\operatorname{genus}_h(L)$. Finally assume $\operatorname{zmap}_\iota(L)$ and $\operatorname{zmap}_\iota(M)$ are discrete and are $\mathbb Z$-lattices in $\mathbb E_N$. Then

$$
\operatorname{covol}\bigl(\operatorname{zmap}_\iota(M)\bigr)
=
\operatorname{covol}\bigl(\operatorname{zmap}_\iota(L)\bigr).
$$

The proof proceeds as follows. The reference result `genusScale` gives a positive integer $d$ such that for every $A\in\operatorname{genus}_h(L)$ and all $x,y\in A$,

$$
(d:K)\cdot h(x,y)\in (1:\text{Submodule}_{\mathcal O_K}(\mathcal O_K,K)).
$$

Using `genusCovolBound_trace_int`, this implies

$$
\forall A\in\operatorname{genus}_h(L),\ \forall x\in A,\quad
d\cdot x\in \operatorname{tdual}_h(A).
$$

Apply D23 to $L$ and to $M$ with this same $d$. This gives nonzero relative-index statements and square identities for both $L$ and $M$. From the membership $M\in\operatorname{genus}_h(L)$, for each maximal ideal $P$ there is $g_P\in\operatorname{isom}(h)$ with

$$
g_P(\operatorname{loc}_P(L))=\operatorname{loc}_P(M).
$$

D24 upgrades this to local equality also for the trace-duals. D17 gives local equality for the intersections

$$
L\cap \operatorname{tdual}_h(L),\qquad M\cap \operatorname{tdual}_h(M),
$$

and D25 converts these `gmap` equalities into equalities of additive-subgroup images. Applying D11 twice—first to the pair

$$
(L\cap \operatorname{tdual}_h(L),L)
\quad\text{and}\quad
(M\cap \operatorname{tdual}_h(M),M),
$$

and second to

$$
(L\cap \operatorname{tdual}_h(L),\operatorname{tdual}_h(L))
\quad\text{and}\quad
(M\cap \operatorname{tdual}_h(M),\operatorname{tdual}_h(M))
$$

—yields

$$
\operatorname{ri}\bigl(M\cap \operatorname{tdual}_h(M),M\bigr)
=
\operatorname{ri}\bigl(L\cap \operatorname{tdual}_h(L),L\bigr),
$$

$$
\operatorname{ri}\bigl(M\cap \operatorname{tdual}_h(M),\operatorname{tdual}_h(M)\bigr)
=
\operatorname{ri}\bigl(L\cap \operatorname{tdual}_h(L),\operatorname{tdual}_h(L)\bigr).
$$

Substituting these into the square identity for $M$, and using the square identity for $L$, gives

$$
\operatorname{covol}(\operatorname{zmap}_\iota(M))^2
=
\operatorname{covol}(\operatorname{zmap}_\iota(L))^2.
$$

The relative index appearing in the cancellation is nonzero by the first part of D23. Since both covolumes are positive, taking positive square roots gives

$$
\operatorname{covol}(\operatorname{zmap}_\iota(M))
=
\operatorname{covol}(\operatorname{zmap}_\iota(L)).
$$

This is the assertion `GenusCovol`.
