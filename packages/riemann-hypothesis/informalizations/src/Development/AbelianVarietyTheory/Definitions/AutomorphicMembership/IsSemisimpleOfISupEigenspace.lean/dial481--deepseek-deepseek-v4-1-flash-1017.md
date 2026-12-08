---
module: "src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/IsSemisimpleOfISupEigenspace.lean"
declarations: ["GlobalTheory.WeilDeligne.isSemisimple_of_iSup_eigenspace", "GlobalTheory.WeilDeligne.aeval_dualMap", "GlobalTheory.WeilDeligne.diagEnd", "GlobalTheory.WeilDeligne.diagEnd_apply", "GlobalTheory.WeilDeligne.shiftEnd", "GlobalTheory.WeilDeligne.isNilpotent_shiftEnd", "GlobalTheory.WeilDeligne.shiftEnd_ne_zero"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1c1b53849ab9277636b5e45f1b68690075ccca16e1975ff98357110643a8bfc0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 22, "undecided": 10, "verified": 7, "wrong": 5}
---

# Setting

The module is in the namespace `GlobalTheory.WeilDeligne` and in a noncomputable section; all definitions are to be read as noncomputable.

The ambient section fixes complex vector spaces $V$ and $V'$, i.e. types in arbitrary Lean universes equipped with additive commutative group structures and $\mathbb C$-module structures. Finite-dimensionality assumptions occur only where explicitly stated. For an endomorphism $f$ of a complex vector space, $E_\alpha(f)$ denotes its eigenspace for eigenvalue $\alpha$, and “$f$ is semisimple” is the Mathlib notion `IsSemisimple` for endomorphisms. We write $\operatorname{End}_{\mathbb C}(V)$ for the algebra of $\mathbb C$-linear endomorphisms of $V$, and $\operatorname{Dual}_{\mathbb C}(V)$ for the complex dual space. Polynomials are over $\mathbb C$, written $\mathbb C[X]$, with $X$ the indeterminate. The symbol $q^r$ for real $q,r$ is the real power operation. Tensor products are over $\mathbb C$. All type variables appearing below are universe-polymorphic; none is required to be small in `Type`.

---

## D1. `GlobalTheory.WeilDeligne.isSemisimple_map`

Let $V,V'$ be complex vector spaces, with $V$ finite-dimensional. Let

$$
\varphi:\operatorname{End}_{\mathbb C}(V)\to \operatorname{End}_{\mathbb C}(V')
$$

be a unital $\mathbb C$-algebra homomorphism, and let $f\in \operatorname{End}_{\mathbb C}(V)$. If $f$ is semisimple, then $\varphi(f)$ is semisimple.

Proof: one applies the criterion `End.isSemisimple_of_squarefree_aeval_eq_zero` to $\varphi(f)$, using that the minimal polynomial of $f$ is squarefree because $f$ is semisimple. The polynomial evaluation at $\varphi(f)$ vanishes because polynomial evaluation commutes with algebra homomorphisms: `aeval_algHom_apply`, together with `minpoly.aeval` and `map_zero`.

---

## D2. `GlobalTheory.WeilDeligne.isSemisimple_of_iSup_eigenspace`

Let $V$ be finite-dimensional over $\mathbb C$, and let $f\in \operatorname{End}_{\mathbb C}(V)$. Suppose the supremum of all eigenspaces of $f$ is the whole space:

$$
\bigvee_{\alpha\in\mathbb C} E_\alpha(f)=V.
$$

Then $f$ is semisimple.

Proof: the set of eigenvalues of $f$ is finite. Let

$$
p(X)=\prod_{\alpha \text{ eigenvalue of } f}(X-\alpha).
$$

This polynomial is squarefree because its roots are distinct. The hypothesis that the eigenspaces span $V$ is used to show that $p(f)=0$. Indeed, it is enough to check the equality on each eigenspace. On $E_\alpha(f)$, the factor $X-\alpha$ kills the vector; if $\alpha$ is not an eigenvalue, the corresponding eigenspace is zero. Thus $p$ annihilates $f$, and the squarefree polynomial criterion `End.isSemisimple_of_squarefree_aeval_eq_zero` gives semisimplicity.

---

## D3. `GlobalTheory.WeilDeligne.isSemisimple_prodMap`

Let $V,V'$ be finite-dimensional complex vector spaces. Let $f\in \operatorname{End}_{\mathbb C}(V)$ and $g\in \operatorname{End}_{\mathbb C}(V')$. If $f$ and $g$ are semisimple, then the product map

$$
f\times g:V\times V'\to V\times V',\qquad (v,v')\mapsto (f(v),g(v')),
$$

is a semisimple endomorphism of $V\times V'$.

Proof: by D2 it suffices to show that the eigenspaces of $f\times g$ span $V\times V'$. Using the equalities of eigenspace suprema for $f$ and $g$, together with the decomposition of the product as a supremum of the two coordinate images, one checks that each vector in an eigenspace of $f$, embedded as $(v,0)$, lies in the corresponding eigenspace of $f\times g$, and similarly $(0,v')$ lies in the eigenspace for $g$. Hence the eigenspaces of $f\times g$ span the product.

---

## D4. `GlobalTheory.WeilDeligne.isSemisimple_tensorMap`

Let $V,V'$ be finite-dimensional complex vector spaces. Let $f\in \operatorname{End}_{\mathbb C}(V)$ and $g\in \operatorname{End}_{\mathbb C}(V')$. If $f$ and $g$ are semisimple, then the tensor-product map

$$
f\otimes g:V\otimes_{\mathbb C} V'\to V\otimes_{\mathbb C} V'
$$

is semisimple.

Proof: first consider $f\otimes \mathrm{id}_{V'}$, which is the image of $f$ under the right-tensor algebra homomorphism, and $\mathrm{id}_V\otimes g$, which is the image of $g$ under the left-tensor algebra homomorphism. By D1 both are semisimple. The tensor map $f\otimes g$ equals the composition of these two endomorphisms, and the two endomorphisms commute because they act on different tensor factors. The semisimplicity of a product of commuting semisimple endomorphisms, `End.IsSemisimple.mul_of_commute`, then gives the result.

---

## D5. `GlobalTheory.WeilDeligne.aeval_dualMap`

Let $V$ be any complex vector space, let $f\in \operatorname{End}_{\mathbb C}(V)$, and let $p\in \mathbb C[X]$. Then

$$
\operatorname{aeval}(f^{\mathrm{dual}},p)
=
\bigl(\operatorname{aeval}(f,p)\bigr)^{\mathrm{dual}},
$$

as endomorphisms of $\operatorname{Dual}_{\mathbb C}(V)$. Here $f^{\mathrm{dual}}$ is the transpose endomorphism on the dual space.

Proof: first, by induction on $n$, the $n$-th power of $f^{\mathrm{dual}}$ is the dual of the $n$-th power of $f$. Then one proves the statement for polynomials by induction on the polynomial expression: for monomials use `aeval_monomial`, and for sums use additivity of `aeval` and of the dual map.

---

## D6. `GlobalTheory.WeilDeligne.isSemisimple_dualMap`

Let $V$ be finite-dimensional over $\mathbb C$, let $f\in \operatorname{End}_{\mathbb C}(V)$, and suppose $f$ is semisimple. Then the dual endomorphism

$$
f^{\mathrm{dual}}:\operatorname{Dual}_{\mathbb C}(V)\to \operatorname{Dual}_{\mathbb C}(V)
$$

is semisimple.

Proof: since $f$ is semisimple, its minimal polynomial is squarefree. By D5, polynomial evaluation at $f^{\mathrm{dual}}$ is the dual of polynomial evaluation at $f$. In particular the minimal polynomial of $f$ annihilates $f^{\mathrm{dual}}$, and it is squarefree. Hence the squarefree polynomial criterion gives semisimplicity.

---

## D7. `GlobalTheory.WeilDeligne.diagEnd`

Let $\iota$ be an arbitrary type, and let $c:\iota\to\mathbb C$. The definition constructs a $\mathbb C$-linear endomorphism

$$
\operatorname{diagEnd}(c):(\iota\to\mathbb C)\to(\iota\to\mathbb C)
$$

by

$$
(\operatorname{diagEnd}(c)(v))(i)=c(i)\,v(i)
$$

for every $i\in\iota$. The type $\iota$ is an implicit parameter and may live in any universe; the function $c$ is explicit. The underlying function is coordinatewise multiplication by $c$. The additivity field says that $c(i)(v(i)+w(i))=c(i)v(i)+c(i)w(i)$. The scalar-linearity field says that for $a\in\mathbb C$,

$$
c(i)\,(a\,v(i))=a\,(c(i)\,v(i)).
$$

---

## D8. `GlobalTheory.WeilDeligne.diagEnd_apply`

Let $\iota$ be any type, let $c:\iota\to\mathbb C$, let $v:\iota\to\mathbb C$, and let $i\in\iota$. Then

$$
(\operatorname{diagEnd}(c)(v))(i)=c(i)v(i).
$$

This is the defining formula, stated as a simplification theorem; its proof is by reflexivity.

---

## D9. `GlobalTheory.WeilDeligne.isSemisimple_diagEnd`

Let $\iota$ be a finite type, and let $c:\iota\to\mathbb C$. Then $\operatorname{diagEnd}(c)$ is a semisimple endomorphism of $\iota\to\mathbb C$.

Proof: by D2 it suffices to show that the eigenspaces span the whole function space. For each $i\in\iota$, the singleton function supported at $i$ is an eigenvector for $\operatorname{diagEnd}(c)$ with eigenvalue $c(i)$. Every function $v$ is a finite sum of such singleton functions, because $\iota$ is finite. Hence every $v$ lies in the supremum of the eigenspaces.

---

## D10. `GlobalTheory.WeilDeligne.charpoly_diagEnd`

Let $\iota$ be a finite type with a chosen finite enumeration, and let $c:\iota\to\mathbb C$. The characteristic polynomial of $\operatorname{diagEnd}(c)$ is

$$
\chi_{\operatorname{diagEnd}(c)}(X)
=
\prod_{i\in\iota}(X-c(i)).
$$

Proof: the endomorphism $\operatorname{diagEnd}(c)$ is identified with the linear map represented by the diagonal matrix with diagonal entries $c(i)$. The characteristic polynomial of this matrix is the product of the factors $X-c(i)$. The proof uses `Matrix.charpoly_toLin'` and `Matrix.charpoly_diagonal`.

---

## D11. `GlobalTheory.WeilDeligne.absSpace`

Let $V$ be a complex vector space, let $f\in \operatorname{End}_{\mathbb C}(V)$, and let $r\in\mathbb R$. The definition assigns to $f$ and $r$ the submodule

$$
\operatorname{absSpace}(f,r)
=
\bigvee_{\substack{\alpha\in\mathbb C\\ |\alpha|=r}} E_\alpha(f).
$$

Thus it is the join, inside the lattice of submodules of $V$, of all eigenspaces of $f$ whose eigenvalue has complex absolute value $r$. The parameters $f$ and $r$ are explicit.

---

## D12. `GlobalTheory.WeilDeligne.map_absSpace_le`

Let $V,V'$ be complex vector spaces, let $f\in \operatorname{End}_{\mathbb C}(V)$, $g\in \operatorname{End}_{\mathbb C}(V')$, and let

$$
e:V\to V'
$$

be a $\mathbb C$-linear map satisfying

$$
e(f(v))=g(e(v))
$$

for all $v\in V$. Then for every $r\in\mathbb R$,

$$
e(\operatorname{absSpace}(f,r))\subseteq \operatorname{absSpace}(g,r).
$$

Equivalently, the image submodule of $\operatorname{absSpace}(f,r)$ under $e$ is contained in $\operatorname{absSpace}(g,r)$.

Proof: unfold the definition of $\operatorname{absSpace}$ as a supremum and use that image commutes with suprema of submodules. It remains to check each eigenspace: if $v\in E_\alpha(f)$, then

$$
g(e(v))=e(f(v))=e(\alpha v)=\alpha e(v),
$$

so $e(v)\in E_\alpha(g)$. Since the eigenvalue $\alpha$ has the same absolute value, the image lies in the corresponding `absSpace`.

---

## D13. `GlobalTheory.WeilDeligne.mem_absSpace_iff`

Let $V,V'$ be complex vector spaces, let $f\in \operatorname{End}_{\mathbb C}(V)$, $g\in \operatorname{End}_{\mathbb C}(V')$, and let

$$
e:V\simeq V'
$$

be a $\mathbb C$-linear equivalence satisfying

$$
e(f(v))=g(e(v))
$$

for all $v\in V$. Then for every $r\in\mathbb R$ and $v\in V$,

$$
e(v)\in \operatorname{absSpace}(g,r)
\iff
v\in \operatorname{absSpace}(f,r).
$$

Proof: the forward implication applies D12 to the inverse equivalence $e^{-1}:V'\to V$, which intertwines $g$ with $f$. The reverse implication applies D12 directly to $e$.

---

## D14. `GlobalTheory.WeilDeligne.IsPurePair`

Let $V$ be a complex vector space, let $q\in\mathbb R$, and let $f,N\in \operatorname{End}_{\mathbb C}(V)$. The proposition `IsPurePair q f N` is the conjunction of two conditions:

1. The submodules $\operatorname{absSpace}(f,q^{i/2})$, for $i\in\mathbb Z$, span $V$:

$$
\bigvee_{i\in\mathbb Z}\operatorname{absSpace}\bigl(f,q^{i/2}\bigr)=V.
$$

2. For every $i\in\mathbb N$, the $i$-th power $N^i$ gives a bijection, in the sense of `Set.BijOn`, from

$$
\operatorname{absSpace}\bigl(f,q^{-i/2}\bigr)
$$

onto

$$
\operatorname{absSpace}\bigl(f,q^{i/2}\bigr).
$$

Thus $N^i$ maps the first set into the second, is injective on the first, and is surjective onto the second.

The exponent is the real power operation; $i$ is cast to a real number and divided by $2$. The power $N^i$ is composition power in $\operatorname{End}_{\mathbb C}(V)$.

---

## D15. `GlobalTheory.WeilDeligne.IsPurePair.of_equiv`

Let $q\in\mathbb R$, let $f,N\in \operatorname{End}_{\mathbb C}(V)$, let $g,M\in \operatorname{End}_{\mathbb C}(V')$, and let

$$
e:V\simeq V'
$$

be a $\mathbb C$-linear equivalence. Suppose

$$
e(f(v))=g(e(v)),\qquad e(N(v))=M(e(v))
$$

for all $v\in V$. If `IsPurePair q f N` holds, then `IsPurePair q g M` holds.

Proof: first show by induction on $i$ that

$$
e(N^i(v))=M^i(e(v))
$$

for all $i\in\mathbb N$ and $v\in V$.

For the spanning condition, use the spanning condition for $f$. Since $e$ is surjective, $V'$ is the image of $V$. The image of the supremum of the $f$-absolute spaces is contained in the corresponding supremum of the $g$-absolute spaces by D12. Hence the $g$-absolute spaces also span $V'$.

For the bijection condition at a natural number $i$, let $A^-_f=\operatorname{absSpace}(f,q^{-i/2})$, $A^+_f=\operatorname{absSpace}(f,q^{i/2})$, and similarly for $g$. Using D13, membership in $A^\pm_g$ is equivalent, after applying $e^{-1}$, to membership in $A^\pm_f$.

- If $v\in A^-_g$, write $v=e(u)$. Then $u\in A^-_f$. The hypothesis `IsPurePair q f N` gives $N^i(u)\in A^+_f$. Applying $e$ and using the power intertwining relation gives $M^i(v)\in A^+_g$.
- If $v,v'\in A^-_g$ and $M^i(v)=M^i(v')$, write $v=e(u)$, $v'=e(u')$. Then $u,u'\in A^-_f$, and the equality becomes $e(N^i(u))=e(N^i(u'))$. Injectivity of $e$ gives $N^i(u)=N^i(u')$, and the injectivity part of the hypothesis gives $u=u'$, hence $v=v'$.
- If $v\in A^+_g$, write $v=e(u)$. Then $u\in A^+_f$. By surjectivity from the hypothesis, there exists $u_0\in A^-_f$ with $N^i(u_0)=u$. Then $e(u_0)\in A^-_g$ and $M^i(e(u_0))=e(N^i(u_0))=e(u)=v$. Thus $M^i$ is surjective onto $A^+_g$.

Therefore the two defining conditions of `IsPurePair q g M` hold.

---

## D16. `GlobalTheory.WeilDeligne.mem_absSpace_diagEnd`

Let $\iota$ be a finite type, let $c:\iota\to\mathbb C$, let $r\in\mathbb R$, and let $v:\iota\to\mathbb C$. Then

$$
v\in \operatorname{absSpace}(\operatorname{diagEnd}(c),r)
\iff
\forall i\in\iota,\quad |c(i)|\ne r\implies v(i)=0.
$$

Thus a vector lies in this absolute space exactly when it is supported only on coordinates whose multiplier $c(i)$ has absolute value $r$.

Proof: if $v$ belongs to the absolute space, then it suffices to check that the coordinate projection at $i$ vanishes on every eigenspace $E_\alpha(\operatorname{diagEnd}(c))$ with $|\alpha|=r$. On such an eigenspace,

$$
c(i)u(i)=\alpha u(i).
$$

If $|c(i)|\ne r=|\alpha|$, then $c(i)\ne\alpha$, so $u(i)=0$. Hence every vector in the absolute space has zero $i$-th coordinate.

Conversely, suppose $v(i)=0$ whenever $|c(i)|\ne r$. Since $\iota$ is finite, $v$ is a finite sum of singleton functions supported at its nonzero coordinates. For each index $i$ with $|c(i)|=r$, the singleton function at $i$ is an eigenvector of $\operatorname{diagEnd}(c)$ with eigenvalue $c(i)$, hence lies in the corresponding eigenspace and therefore in the absolute space. All other coordinates are zero by the support assumption, so $v$ lies in the absolute space.

---

## D17. `GlobalTheory.WeilDeligne.shiftEnd`

For each natural number $n$, the definition constructs a $\mathbb C$-linear endomorphism

$$
\operatorname{shiftEnd}(n):(\operatorname{Fin} n\to\mathbb C)\to(\operatorname{Fin} n\to\mathbb C)
$$

by the formula

$$
(\operatorname{shiftEnd}(n)(v))(i)=
\begin{cases}
v(i-1), & 1\le i,\\
0, & i=0,
\end{cases}
$$

where $i\in\operatorname{Fin} n$ is viewed as a natural number, and $i-1$ is the corresponding element of $\operatorname{Fin} n$ when $1\le i$. Thus coordinate $i$ of the output is the previous coordinate of the input, with the zero-th coordinate killed. The parameter $n$ is explicit. Additivity and $\mathbb C$-linearity are checked coordinatewise by splitting on whether $i=0$ or $i\ge1$.

---

## D18. `GlobalTheory.WeilDeligne.shiftEnd_apply`

Let $n\in\mathbb N$, $v:\operatorname{Fin} n\to\mathbb C$, and $i\in\operatorname{Fin} n$. Then

$$
(\operatorname{shiftEnd}(n)(v))(i)=
\begin{cases}
v(i-1), & 1\le i,\\
0, & i=0.
\end{cases}
$$

This is exactly the defining formula, stated as a simplification theorem.

---

## D19. `GlobalTheory.WeilDeligne.shiftEnd_pow_apply`

Let $n,k\in\mathbb N$, $v:\operatorname{Fin} n\to\mathbb C$, and $i\in\operatorname{Fin} n$. Then

$$
\bigl(\operatorname{shiftEnd}(n)^k(v)\bigr)(i)=
\begin{cases}
v(i-k), & k\le i,\\
0, & k>i.
\end{cases}
$$

Here $i-k$ is the natural subtraction, interpreted in $\operatorname{Fin} n$ when $k\le i<n$.

Proof: induction on $k$, generalizing over $i$. The case $k=0$ is immediate. For the successor step, apply the defining formula for `shiftEnd` and the induction hypothesis to the predecessor coordinate. If $i=0$, both sides are zero. If $i\ge1$, the new coordinate is the old $(i-1)$-coordinate shifted by $k$, which yields the stated case distinction between $k+1\le i$ and $k+1>i$.

---

## D20. `GlobalTheory.WeilDeligne.isNilpotent_shiftEnd`

For every $n\in\mathbb N$, the endomorphism $\operatorname{shiftEnd}(n)$ is nilpotent. In fact,

$$
\operatorname{shiftEnd}(n)^n=0.
$$

Proof: use D19 with $k=n$. For every $i\in\operatorname{Fin} n$, the inequality $n\le i$ is impossible, so every coordinate of $\operatorname{shiftEnd}(n)^n(v)$ is zero. Hence the $n$-th power is the zero endomorphism.

---

## D21. `GlobalTheory.WeilDeligne.shiftEnd_ne_zero`

For every $n\in\mathbb N$ with $2\le n$, the endomorphism $\operatorname{shiftEnd}(n)$ is not the zero endomorphism.

Proof: suppose it were zero. Apply it to the constant function $1$ and evaluate at the coordinate $1\in\operatorname{Fin} n$, which exists because $2\le n$. The formula gives the value $1$ at that coordinate, whereas the zero endomorphism would give $0$, a contradiction.

---

## D22. `GlobalTheory.WeilDeligne.isPurePair_diagEnd_shiftEnd`

Let $q\in\mathbb R$ with $1<q$. Let $n\in\mathbb N$, and let $c:\operatorname{Fin} n\to\mathbb C$. Suppose that for every $i\in\operatorname{Fin} n$,

$$
|c(i)|=q^{\,i-\frac{n-1}{2}},
$$

where on the right $i$ is viewed as a natural number and the exponent is real. Then

$$
\operatorname{IsPurePair}\bigl(q,\operatorname{diagEnd}(c),\operatorname{shiftEnd}(n)\bigr)
$$

holds.

Proof: write $f=\operatorname{diagEnd}(c)$ and $N=\operatorname{shiftEnd}(n)$. Since $q>1$, the real power function $q^x$ is injective in $x$. Combining the hypothesis on $|c(i)|$ with D16 gives the following support characterization: for every $j\in\mathbb Z$ and every vector $v:\operatorname{Fin} n\to\mathbb C$,

$$
v\in \operatorname{absSpace}\bigl(f,q^{j/2}\bigr)
\iff
\forall i\in\operatorname{Fin} n,\quad
2i+1-n\ne j\implies v(i)=0,
$$

where the expression $2i+1-n$ is computed in $\mathbb Z$. Indeed, the condition $|c(i)|=q^{j/2}$ is equivalent to

$$
i-\frac{n-1}{2}=\frac j2,
$$

i.e. $2i+1-n=j$.

For the spanning condition in the definition of `IsPurePair`, take any vector $v$. Since $\operatorname{Fin} n$ is finite, $v$ is the finite sum of its singleton coordinate functions. For each coordinate $i$, choose

$$
j=2i+1-n.
$$

Then the singleton function at $i$ satisfies the support characterization for $q^{j/2}$, so it lies in $\operatorname{absSpace}(f,q^{j/2})$. Therefore every $v$ lies in the supremum over all $j\in\mathbb Z$, and the supremum is the whole space.

For the bijection condition, fix $k\in\mathbb N$. By the support characterization, a vector belongs to

$$
A^-:=\operatorname{absSpace}\bigl(f,q^{-k/2}\bigr)
$$

exactly when it is supported only at indices $i$ satisfying $2i+1-n=-k$, and it belongs to

$$
A^+:=\operatorname{absSpace}\bigl(f,q^{k/2}\bigr)
$$

exactly when it is supported only at indices $i$ satisfying $2i+1-n=k$.

We prove that $N^k$ is a bijection from $A^-$ to $A^+$.

- Mapping into $A^+$: if $v\in A^-$, then by D19 the $i$-th coordinate of $N^k(v)$ is $v(i-k)$ when $k\le i$, and is $0$ otherwise. If $v(i-k)\ne0$, then $i-k$ is a support index for $A^-$, so
  

$$
2(i-k)+1-n=-k.
$$

  Rearranging gives $2i+1-n=k$. Thus every possible nonzero coordinate of $N^k(v)$ satisfies the support condition for $A^+$, so $N^k(v)\in A^+$.

- Injectivity on $A^-$: suppose $v,v'\in A^-$ and $N^k(v)=N^k(v')$. For an index $i$, if $2i+1-n=-k$, compare the common vector at coordinate $i+k$; D19 shows that the two coordinates there are $v(i)$ and $v'(i)$, hence $v(i)=v'(i)$. If $2i+1-n\ne -k$, then the support characterization for $A^-$ gives $v(i)=0$ and $v'(i)=0$. Hence $v=v'$.

- Surjectivity onto $A^+$: given $v\in A^+$, define $u$ by
  

$$
u(i)=
  \begin{cases}
  v(i+k), & i+k<n,\\
  0, & i+k\ge n.
  \end{cases}
$$

  If $u(i)\ne0$, then $i+k<n$ and $v(i+k)\ne0$. Since $v\in A^+$, this gives
  

$$
2(i+k)+1-n=k,
$$

  hence $2i+1-n=-k$, so $u\in A^-$. Using D19, one checks that $N^k(u)=v$: for $k\le i$, the $i$-th coordinate is $u(i-k)=v(i)$, while for $i<k$, both sides are zero, using the support condition for $v\in A^+$. Thus $N^k$ is surjective onto $A^+$.

Together with the spanning condition, this proves `IsPurePair q (diagEnd c) (shiftEnd n)`.
