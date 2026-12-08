---
module: "src/Development/AbelianVarietyTheory/PublishedTheorems/PublishedFoundations/BlockTriangularOfSubOne.lean"
declarations: ["GlobalTheory.FiniteGL.twoBlocks", "GlobalTheory.FiniteGL.genericChar", "GlobalTheory.FiniteGL.genericChar_apply", "GlobalTheory.FiniteGL.lineRep", "GlobalTheory.FiniteGL.lineRep_apply", "GlobalTheory.FiniteGL.lineRep_isIrreducible", "GlobalTheory.FiniteGL.signGL₂", "GlobalTheory.FiniteGL.transvGL₂", "GlobalTheory.FiniteGL.signGL₂_transv"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b66393225e2cd8ae9d5838c140b08207d5b404403623b57f85ca62ebf3a79e7b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 29, "undecided": 19, "verified": 9, "wrong": 1}
---

# Setting

The entire module is inside a noncomputable section. It opens the namespaces `Matrix`, `Formalism.EigenvalueLevelCeiling`, and `Formalism.L2.Indef.Tree`. Declarations D1–D26 are in the namespace `GlobalTheory.FiniteGL`; declarations D27–D29 are in `GlobalTheory.Published`.

In the radical part, the ambient variables are a type $k$ in `Type` with a field structure, and a natural number $N$. In the generic part, the ambient variables are a type $k$ in `Type` with a field structure and a `Fintype` structure, and a natural number $n$. All type variables mentioned as `Type` are in universe $0$. The scalar field for representations is $\mathbb C$. We use the reference notions `GL (Fin N) k`, `Matrix`, `Representation`, `AddChar`, `supd`, `mirabSub`, and `uniSub` as supplied in the reference material. For a matrix $Y$ and a function $b$, the Mathlib predicate $Y.\mathrm{BlockTriangular}(b)$ means $Y_{ij}=0$ whenever $b(j)<b(i)$.

---

## D1. `GlobalTheory.FiniteGL.IsStrictBlock`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]`; implicit $N:\mathbb N$; explicit $b:\mathrm{Fin}\,N\to\mathbb N$; explicit $X:\mathrm{Matrix}\,(\mathrm{Fin}\,N)\,(\mathrm{Fin}\,N)\,k$.

The predicate $\mathrm{IsStrictBlock}(b,X)$ is defined by

$$
\forall i,j:\mathrm{Fin}\,N,\quad b(j)\le b(i)\implies X_{ij}=0.
$$

There is no monotonicity assumption on $b$.

---

## D2. `GlobalTheory.FiniteGL.IsStrictBlock.mul_blockTriangular`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]`; implicit $N:\mathbb N$; implicit $b:\mathrm{Fin}\,N\to\mathbb N$; implicit $X,Y:\mathrm{Matrix}\,(\mathrm{Fin}\,N)\,(\mathrm{Fin}\,N)\,k$; explicit $h_X:\mathrm{IsStrictBlock}(b,X)$; explicit $h_Y:Y.\mathrm{BlockTriangular}(b)$.

The conclusion is

$$
\mathrm{IsStrictBlock}(b,X\cdot Y).
$$

Proof: take $i,j$ with $b(j)\le b(i)$. Expand

$$
(XY)_{ij}=\sum_{\ell} X_{i\ell}Y_{\ell j}.
$$

For each $\ell$, if $b(\ell)\le b(i)$, then $X_{i\ell}=0$ by $h_X$. Otherwise $b(i)<b(\ell)$, and since $b(j)\le b(i)$, we get $b(j)<b(\ell)$, so $Y_{\ell j}=0$ by $h_Y$. Every summand is zero, hence the sum is zero.

---

## D3. `GlobalTheory.FiniteGL.blockTriangular_of_sub_one`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]`; implicit $N:\mathbb N$; implicit $b:\mathrm{Fin}\,N\to\mathbb N$; implicit $X:\mathrm{Matrix}\,(\mathrm{Fin}\,N)\,(\mathrm{Fin}\,N)\,k$; explicit $h_X:\mathrm{IsStrictBlock}(b,X-1)$.

The conclusion is

$$
X.\mathrm{BlockTriangular}(b).
$$

Proof: let $i,j$ satisfy $b(j)<b(i)$. Then $b(j)\le b(i)$, so $h_X$ gives $(X-1)_{ij}=0$. Also $b(j)<b(i)$ implies $i\ne j$, so the identity matrix has $(1)_{ij}=0$. Therefore $X_{ij}=0$.

---

## D4. `GlobalTheory.FiniteGL.unipRadical`

Parameters: explicit $k:\mathsf{Type}$ with `[Field k]`; implicit $N:\mathbb N$; explicit $b:\mathrm{Fin}\,N\to\mathbb N$.

The definition is the subgroup of $\mathrm{GL}(\mathrm{Fin}\,N,k)$ whose carrier is

$$
\{\,u\mid \mathrm{IsStrictBlock}\bigl(b,\,(u:\mathrm{Matrix}\,(\mathrm{Fin}\,N)\,(\mathrm{Fin}\,N)\,k)-1\bigr)\,\}.
$$

Equivalently, $u$ belongs to this subgroup exactly when

$$
\forall i,j:\mathrm{Fin}\,N,\quad b(j)\le b(i)\implies ((u)_{ij}-\delta_{ij})=0.
$$

The subgroup closure is proved using D2 and D3: the product formula

$$
(uv-1)=(u-1)v+(v-1)
$$

and the inverse formula

$$
(u^{-1}-1)=-((u-1)u^{-1}),
$$

together with block-triangularity and inverse block-triangularity.

---

## D5. `GlobalTheory.FiniteGL.mem_unipRadical`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]`; implicit $N:\mathbb N$; implicit $b:\mathrm{Fin}\,N\to\mathbb N$; implicit $u:\mathrm{GL}(\mathrm{Fin}\,N,k)$.

The statement is

$$
u\in \mathrm{unipRadical}(k,b)
\iff
\forall i,j:\mathrm{Fin}\,N,\quad b(j)\le b(i)\implies ((u)_{ij}-\delta_{ij})=0.
$$

It holds by definition, i.e. by reflexivity of the iff after unfolding the subgroup carrier.

---

## D6. `GlobalTheory.FiniteGL.IsCuspidal`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]`; implicit $N:\mathbb N$; implicit $V:\mathsf{Type}$ with `[AddCommGroup V]` and `[Module ℂ V]`; explicit $\rho:\mathrm{Representation}\,\mathbb C\,(\mathrm{GL}(\mathrm{Fin}\,N,k))\,V$.

The predicate $\mathrm{IsCuspidal}(\rho)$ is

$$
\forall b:\mathrm{Fin}\,N\to\mathbb N,\quad
\mathrm{Monotone}(b)\to
(\exists i,j,\ b(i)\ne b(j))\to
\forall v:V,\quad
\bigl(\forall u\in \mathrm{unipRadical}(k,b),\ \rho(u)v=v\bigr)\to v=0.
$$

Thus every vector fixed by the unipotent radical attached to a nondecreasing, nonconstant block-size function $b$ is zero.

---

## D7. `GlobalTheory.FiniteGL.twoBlocks`

Parameters: explicit $N:\mathbb N$; explicit $a:\mathbb N$.

The function

$$
\mathrm{twoBlocks}(N,a):\mathrm{Fin}\,N\to\mathbb N
$$

is defined by

$$
i\mapsto
\begin{cases}
0,& (i:\mathbb N)<a,\\
1,& \text{otherwise}.
\end{cases}
$$

---

## D8. `GlobalTheory.FiniteGL.isCuspidal_iff_twoBlocks`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]`; implicit $N:\mathbb N$; implicit $V:\mathsf{Type}$ with `[AddCommGroup V]` and `[Module ℂ V]`; explicit $\rho:\mathrm{Representation}\,\mathbb C\,(\mathrm{GL}(\mathrm{Fin}\,N,k))\,V$.

The statement is

$$
\mathrm{IsCuspidal}(\rho)
\iff
\forall a:\mathbb N,\quad
0<a\to a<N\to
\forall v:V,\quad
\bigl(\forall u\in \mathrm{unipRadical}(k,\mathrm{twoBlocks}(N,a)),\ \rho(u)v=v\bigr)\to v=0.
$$

Proof: for the forward direction, take $a$ with $0<a<N$. The function $\mathrm{twoBlocks}(N,a)$ is monotone, and it is nonconstant because at index $0$ it has value $0$ and at index $a$ it has value $1$. Applying D6 gives the required conclusion.

For the reverse direction, assume the displayed condition for all two-block functions. Let $b$ be monotone and nonconstant. Choose indices $i_1,j_1$ with $b(i_1)\ne b(j_1)$. Let $i_0$ be the first index. Since $b$ is monotone, $b(i_0)$ is minimal. Nonconstancy gives some index $m$ with $b(i_0)<b(m)$. Let $a$ be the least natural number below $N$ such that $b(i_0)<b(\langle a\rangle)$. One checks that for every $i$,

$$
(i:\mathbb N)<a \iff \neg\bigl(b(i_0)<b(i)\bigr).
$$

Using this equivalence, every element of $\mathrm{unipRadical}(k,\mathrm{twoBlocks}(N,a))$ also lies in $\mathrm{unipRadical}(k,b)$. Therefore any vector fixed by the former radical is fixed by the latter, and the assumed two-block condition gives $v=0$.

---

## D9. `GlobalTheory.FiniteGL.not_isCuspidal_trivial`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]`; implicit $N:\mathbb N$; explicit $h_N:2\le N$.

The conclusion is

$$
\neg\,\mathrm{IsCuspidal}\bigl(\mathrm{Representation.trivial}\,\mathbb C\,(\mathrm{GL}(\mathrm{Fin}\,N,k))\,\mathbb C\bigr).
$$

Proof: suppose the trivial representation were cuspidal. Use D8 with $a=1$. Since $2\le N$, we have $0<1<N$. The vector $1\in\mathbb C$ is fixed by every group element, so the two-block criterion forces $1=0$, contradicting $1\ne0$ in $\mathbb C$.

---

## D10. `GlobalTheory.FiniteGL.genericChar`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]` and `[Fintype k]`; explicit $n:\mathbb N$; explicit $\psi_0:\mathrm{AddChar}\,k\,\mathbb C$.

The definition is a multiplicative monoid homomorphism

$$
\mathrm{genericChar}(n,\psi_0):\mathrm{uniSub}(k,n)\to\mathbb C.
$$

For $u\in\mathrm{uniSub}(k,n)$, let $\widetilde u\in\mathrm{GL}(\mathrm{Fin}(n+1),k)$ be its underlying element and let $\widetilde u$ also denote the underlying matrix. Then

$$
\mathrm{genericChar}(n,\psi_0)(u)
=
\psi_0\bigl(\mathrm{supd}(\widetilde u)\bigr).
$$

It is a monoid homomorphism because on unipotent upper-triangular matrices, $\mathrm{supd}(1)=0$ and $\mathrm{supd}(uv)=\mathrm{supd}(u)+\mathrm{supd}(v)$.

---

## D11. `GlobalTheory.FiniteGL.genericChar_apply`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]` and `[Fintype k]`; explicit $n:\mathbb N$; explicit $\psi_0:\mathrm{AddChar}\,k\,\mathbb C$; explicit $u:\mathrm{uniSub}(k,n)$.

The statement is

$$
\mathrm{genericChar}(n,\psi_0)(u)
=
\psi_0\bigl(\mathrm{supd}(\widetilde u)\bigr),
$$

where $\widetilde u$ is the underlying matrix of $u$ in $\mathrm{GL}(\mathrm{Fin}(n+1),k)$. The proof is by reflexivity.

---

## D12. `GlobalTheory.FiniteGL.genericLine`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]` and `[Fintype k]`; explicit $n:\mathbb N$; explicit $\psi_0:\mathrm{AddChar}\,k\,\mathbb C$.

The definition is the one-dimensional representation

$$
\mathrm{genericLine}(n,\psi_0):
\mathrm{Representation}\,\mathbb C\,(\mathrm{uniSub}(k,n))\,\mathbb C.
$$

It is obtained by composing the scalar action of $\mathbb C$ on itself with the monoid homomorphism $\mathrm{genericChar}(n,\psi_0)$. Thus $u\in\mathrm{uniSub}(k,n)$ acts on $z\in\mathbb C$ by multiplication by $\mathrm{genericChar}(n,\psi_0)(u)$.

---

## D13. `GlobalTheory.FiniteGL.genericLine_apply`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]` and `[Fintype k]`; explicit $n:\mathbb N$; explicit $\psi_0:\mathrm{AddChar}\,k\,\mathbb C$; explicit $u:\mathrm{uniSub}(k,n)$; explicit $z:\mathbb C$.

The statement is

$$
\mathrm{genericLine}(n,\psi_0)(u)(z)
=
\mathrm{genericChar}(n,\psi_0)(u)\cdot z.
$$

It is a simp lemma and holds by reflexivity.

---

## D14. `GlobalTheory.FiniteGL.MirabInducedSpace`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]` and `[Fintype k]`; explicit $n:\mathbb N$; explicit $\psi_0:\mathrm{AddChar}\,k\,\mathbb C$.

This is an abbreviation for the $\mathbb C$-submodule of functions

$$
\mathrm{mirabSub}(k,n)\to\mathbb C
$$

given by

$$
\mathrm{MirabInducedSpace}(n,\psi_0)
=
\mathrm{Representation.coindV}\bigl((\mathrm{uniSub}(k,n)).\mathrm{subtype},\,
\mathrm{genericLine}(n,\psi_0)\bigr).
$$

By D15, it consists exactly of those functions $f$ satisfying

$$
f(ux)=\mathrm{genericChar}(n,\psi_0)(u)\,f(x)
$$

for all $u\in\mathrm{uniSub}(k,n)$ and $x\in\mathrm{mirabSub}(k,n)$.

---

## D15. `GlobalTheory.FiniteGL.mem_mirabInducedSpace`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]` and `[Fintype k]`; explicit $n:\mathbb N$; explicit $\psi_0:\mathrm{AddChar}\,k\,\mathbb C$; explicit $f:\mathrm{mirabSub}(k,n)\to\mathbb C$.

The statement is

$$
f\in\mathrm{MirabInducedSpace}(n,\psi_0)
\iff
\forall u:\mathrm{uniSub}(k,n),\ \forall x:\mathrm{mirabSub}(k,n),\quad
f((u:\mathrm{mirabSub}(k,n))x)
=
\mathrm{genericChar}(n,\psi_0)(u)\,f(x).
$$

Proof: unfold membership in `Representation.coindV`, simplify the subgroup subtype coercion, and use the defining formula D13 for `genericLine`.

---

## D16. `GlobalTheory.FiniteGL.mirabInduced`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]` and `[Fintype k]`; explicit $n:\mathbb N$; explicit $\psi_0:\mathrm{AddChar}\,k\,\mathbb C$.

The definition is the representation

$$
\mathrm{mirabInduced}(n,\psi_0):
\mathrm{Representation}\,\mathbb C\,(\mathrm{mirabSub}(k,n))\,(\mathrm{MirabInducedSpace}(n,\psi_0)),
$$

given by

$$
\mathrm{Representation.coind}\bigl((\mathrm{uniSub}(k,n)).\mathrm{subtype},\,
\mathrm{genericLine}(n,\psi_0)\bigr).
$$

It is the representation coinduced from $\mathrm{uniSub}(k,n)$ to $\mathrm{mirabSub}(k,n)$.

---

## D17. `GlobalTheory.FiniteGL.mirabInduced_apply`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]` and `[Fintype k]`; explicit $n:\mathbb N$; explicit $\psi_0:\mathrm{AddChar}\,k\,\mathbb C$; explicit $h,x:\mathrm{mirabSub}(k,n)$; explicit $f:\mathrm{MirabInducedSpace}(n,\psi_0)$.

The statement is

$$
\bigl(\mathrm{mirabInduced}(n,\psi_0)(h)(f)\bigr)(x)
=
f(xh).
$$

Here the left side is evaluated as a function $\mathrm{mirabSub}(k,n)\to\mathbb C$, and the right side is the value of $f$ at the product $xh$ in $\mathrm{mirabSub}(k,n)$. It is a simp lemma and holds by reflexivity.

---

## D18. `GlobalTheory.FiniteGL.restrictMirab`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]` and `[Fintype k]`; explicit $n:\mathbb N$; implicit $V:\mathsf{Type}$ with `[AddCommGroup V]` and `[Module ℂ V]`; explicit $\rho:\mathrm{Representation}\,\mathbb C\,(\mathrm{GL}(\mathrm{Fin}(n+1),k))\,V$.

The definition is the restriction of $\rho$ to the mirabolic subgroup:

$$
\mathrm{restrictMirab}(n,\rho):
\mathrm{Representation}\,\mathbb C\,(\mathrm{mirabSub}(k,n))\,V,
$$

obtained by composing $\rho$ with the inclusion $\mathrm{mirabSub}(k,n)\hookrightarrow \mathrm{GL}(\mathrm{Fin}(n+1),k)$.

---

## D19. `GlobalTheory.FiniteGL.restrictMirab_apply`

Parameters: implicit $k:\mathsf{Type}$ with `[Field k]` and `[Fintype k]`; explicit $n:\mathbb N$; implicit $V:\mathsf{Type}$ with `[AddCommGroup V]` and `[Module ℂ V]`; explicit $\rho:\mathrm{Representation}\,\mathbb C\,(\mathrm{GL}(\mathrm{Fin}(n+1),k))\,V$; explicit $h:\mathrm{mirabSub}(k,n)$.

The statement is

$$
\mathrm{restrictMirab}(n,\rho)(h)
=
\rho(h),
$$

where on the right $h$ is regarded as an element of $\mathrm{GL}(\mathrm{Fin}(n+1),k)$. It is a simp lemma and holds by reflexivity.

---

## D20. `GlobalTheory.FiniteGL.lineRep`

Parameters: implicit $G:\mathsf{Type}$ with `[Group G]`; explicit $\chi:G\to^*\mathbb C$.

The definition is the one-dimensional representation

$$
\mathrm{lineRep}(\chi):
\mathrm{Representation}\,\mathbb C\,G\,(\mathrm{Fin}\,1\to\mathbb C),
$$

obtained by composing the scalar action of $\mathbb C$ on $\mathrm{Fin}\,1\to\mathbb C$ with $\chi$. Thus $g\in G$ acts on $v$ by multiplication by the scalar $\chi(g)$.

---

## D21. `GlobalTheory.FiniteGL.lineRep_apply`

Parameters: implicit $G:\mathsf{Type}$ with `[Group G]`; explicit $\chi:G\to^*\mathbb C$; explicit $g:G$; explicit $v:\mathrm{Fin}\,1\to\mathbb C$.

The statement is

$$
\mathrm{lineRep}(\chi)(g)(v)=\chi(g)\bullet v,
$$

where $\bullet$ denotes scalar multiplication on $\mathrm{Fin}\,1\to\mathbb C$. It holds by reflexivity.

---

## D22. `GlobalTheory.FiniteGL.lineRep_isIrreducible`

Parameters: implicit $G:\mathsf{Type}$ with `[Group G]`; explicit $\chi:G\to^*\mathbb C$.

The statement is

$$
(\mathrm{lineRep}(\chi)).\mathrm{IsIrreducible}.
$$

Proof: the vector space $\mathrm{Fin}\,1\to\mathbb C$ is one-dimensional over $\mathbb C$, hence its submodule lattice is simple. Using the equivalence between subrepresentations and invariant submodules, every subrepresentation has underlying submodule either $0$ or the whole space. The bottom and top subrepresentations are distinct. Injectivity of the map from subrepresentations to submodules then shows every subrepresentation is bottom or top, so the representation is irreducible.

---

## D23. `GlobalTheory.FiniteGL.signGL₂`

No parameters.

The definition is a monoid homomorphism

$$
\mathrm{signGL}_2:\mathrm{GL}(\mathrm{Fin}\,2,\mathbb Z/2\mathbb Z)\to^*\mathbb C.
$$

For $g\in\mathrm{GL}_2(\mathbb F_2)$, let $\sigma_g$ be the permutation of the four vectors $\mathrm{Fin}\,2\to\mathbb Z/2\mathbb Z$ induced by the natural action of $g$. Then

$$
\mathrm{signGL}_2(g)
=
(\mathrm{sign}(\sigma_g):\mathbb Z)\text{ cast to }\mathbb C.
$$

Thus the values are $\pm1$ in $\mathbb C$.

---

## D24. `GlobalTheory.FiniteGL.transvGL₂`

No parameters.

The definition is the element of $\mathrm{GL}(\mathrm{Fin}\,2,\mathbb Z/2\mathbb Z)$ whose underlying matrix is

$$
\begin{pmatrix}1&1\\0&1\end{pmatrix}.
$$

Over $\mathbb F_2$, this matrix is its own inverse; the unit structure is verified by decision.

---

## D25. `GlobalTheory.FiniteGL.signGL₂_transv`

No parameters.

The statement is

$$
\mathrm{signGL}_2(\mathrm{transvGL}_2)=-1.
$$

Proof: the permutation of the four vectors induced by $\mathrm{transvGL}_2$ has sign $-1$; this is checked by decision. Unfolding $\mathrm{signGL}_2$ and simplifying gives the result.

---

## D26. `GlobalTheory.FiniteGL.signGL₂_cuspidal`

No parameters.

The statement is

$$
(\mathrm{lineRep}(\mathrm{signGL}_2)).\mathrm{IsIrreducible}
\;\land\;
\mathrm{IsCuspidal}(\mathrm{lineRep}(\mathrm{signGL}_2)).
$$

Here the cuspidality predicate is with $k=\mathbb Z/2\mathbb Z$, $N=2$, and $V=\mathrm{Fin}\,1\to\mathbb C$.

Proof: the first conjunct is D22. For cuspidality, use D8. Let $a$ satisfy $0<a<2$; then $a=1$. Take a vector $v$ fixed by $\mathrm{unipRadical}(\mathbb Z/2\mathbb Z,\mathrm{twoBlocks}(2,1))$. The matrix $\mathrm{transvGL}_2$ lies in this radical; this is checked using D5 and finite case analysis. Therefore

$$
\mathrm{lineRep}(\mathrm{signGL}_2)(\mathrm{transvGL}_2)(v)=v.
$$

By D21 and D25, the left side is $-v$. Hence $-v=v$, so $2v=0$, and over $\mathbb C$ this gives $v=0$. Thus D8 applies and the representation is cuspidal.

---

## D27. `GlobalTheory.Published.CuspidalExists`

No parameters. It is the proposition:

$$
\forall (k:\mathsf{Type})\ [\mathrm{Field}(k)]\ [\mathrm{Fintype}(k)]\ (n:\mathbb N),\quad
\exists (d:\mathbb N)\ (\rho:\mathrm{Representation}\,\mathbb C\,(\mathrm{GL}(\mathrm{Fin}(n+1),k))\,(\mathrm{Fin}\,d\to\mathbb C)),
$$

such that

$$
\rho.\mathrm{IsIrreducible}\ \land\ \mathrm{IsCuspidal}(\rho).
$$

The cuspidality predicate is taken with the same $k$ and with $N=n+1$.

---

## D28. `GlobalTheory.Published.CuspidalRestrictsToInduced`

No parameters. It is the proposition:

$$
\forall (k:\mathsf{Type})\ [\mathrm{Field}(k)]\ [\mathrm{Fintype}(k)]\ (n:\mathbb N)\ (\psi_0:\mathrm{AddChar}\,k\,\mathbb C),
$$

if $\psi_0\ne 1$ (i.e. $\psi_0$ is nontrivial), then for every

$$
V:\mathsf{Type}\quad [\mathrm{AddCommGroup}(V)]\ [\mathrm{Module}\,\mathbb C\,V]\ [\mathrm{FiniteDimensional}\,\mathbb C\,V]
$$

and every

$$
\rho:\mathrm{Representation}\,\mathbb C\,(\mathrm{GL}(\mathrm{Fin}(n+1),k))\,V,
$$

if $\rho.\mathrm{IsIrreducible}$ and $\mathrm{IsCuspidal}(\rho)$, then

$$
\mathrm{Nonempty}\bigl((\mathrm{restrictMirab}(n,\rho)).\mathrm{Equiv}(\mathrm{mirabInduced}(n,\psi_0))\bigr).
$$

Thus the restriction of such an irreducible cuspidal representation to the mirabolic subgroup is isomorphic (as a representation of that subgroup) to the mirabolically induced representation built from the nontrivial additive character $\psi_0$.

---

## D29. `GlobalTheory.Published.CuspidalMirabolic`

No parameters. It is the proposition

$$
\mathrm{CuspidalExists}\ \land\ \mathrm{CuspidalRestrictsToInduced}.
$$
