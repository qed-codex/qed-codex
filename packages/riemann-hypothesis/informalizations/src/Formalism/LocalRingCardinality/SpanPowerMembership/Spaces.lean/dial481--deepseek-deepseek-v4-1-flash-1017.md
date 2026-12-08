---
module: "src/Formalism/LocalRingCardinality/SpanPowerMembership/Spaces.lean"
declarations: ["Formalism.BasicNotions.Examples₂.sgn", "Formalism.BasicNotions.Examples₂.star_sgn", "Formalism.BasicNotions.Examples₂.sgn_mul_self", "Formalism.BasicNotions.Examples₂.sgn_ne_zero", "Formalism.BasicNotions.Examples₂.map_sgn", "Formalism.BasicNotions.Examples₂.star_isIntegral", "Formalism.BasicNotions.Examples₂.star_integral", "Formalism.BasicNotions.Examples₂.castAdd_ne_natAdd'"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "fab3c524982267040b93b1cf3bc30c78414545bd7e09b879c9f92ee6e1e6f80c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 49, "undecided": 37, "verified": 8, "wrong": 4}
---

# Setting

All declarations are noncomputable. They live in the namespace `Formalism.BasicNotions.Examples₂`. The module opens `NumberField`, the scoped tensor-product notation, and `IsDedekindDomain`. Every type explicitly written as `Type` in the source is in universe `Type` (universe 0), not in a higher universe.

For a number field $E$, write $\mathcal O_E$ for its ring of integers. Write $x^*$ for $\operatorname{star} x$. Write $E^N$ for the type of functions $\{0,\dots,N-1\}\to E$, and $e_i(a)$ for the vector which is $a$ at index $i$ and $0$ elsewhere. For a Boolean $b$, the sign $\operatorname{sgn}_A(b)$ in a ring $A$ is $-1$ when $b$ is true and $1$ when $b$ is false.

The module uses the reference rank object `Formalism.BasicNotions.Examples₂.R0`; its relevant values and computations are supplied by the reference material. In the later sections the ambient variables include a field $F$ and a number field $E$ with $F$-algebra structure, a hypothesis $h_\star$ that conjugation preserves integrality over $\mathbb Z$, a CM datum `Formalism.BasicNotions.CMData` for $F,E$, a natural number $T$ with primality hypothesis, an element $pz$ satisfying $pz^*pz=T$, and a hypothesis $hy$ asserting the existence of an element $y$ in $E\otimes_F \operatorname{FiniteAdeleRing}(\mathcal O_F,F)$ such that the reference map $\operatorname{sigR}$ satisfies $\operatorname{sigR}(cm.sig,A)(y)\cdot y=-1$. Individual declarations below list which of these they use.

---

D1. `Formalism.BasicNotions.Examples₂.sgn`

For any type $A$ in `Type` with a ring structure and any Boolean $b$, define $\operatorname{sgn}_A(b)\in A$ by $\operatorname{sgn}_A(b)=-1$ if $b$ is true, and $\operatorname{sgn}_A(b)=1$ if $b$ is false. The type parameter $A$ is implicit; the Boolean $b$ is explicit.

---

D2. `Formalism.BasicNotions.Examples₂.star_sgn`

Let $E$ be a field, number field, and star ring. For every Boolean $b$,

$$
(\operatorname{sgn}_E(b))^*=\operatorname{sgn}_E(b).
$$

The proof splits on $b$. In the true case it uses $(-1)^*=-1$; in the false case it uses $1^*=1$. It uses D1.

---

D3. `Formalism.BasicNotions.Examples₂.sgn_mul_self`

For any ring $A$ and Boolean $b$,

$$
\operatorname{sgn}_A(b)\cdot \operatorname{sgn}_A(b)=1.
$$

The proof splits on $b$: for true, $(-1)(-1)=1$; for false, $1\cdot 1=1$. It uses D1.

---

D4. `Formalism.BasicNotions.Examples₂.sgn_ne_zero`

For any nontrivial ring $A$ and Boolean $b$,

$$
\operatorname{sgn}_A(b)\neq 0.
$$

The proof splits on $b$, using that $1$ and $-1$ are nonzero in a nontrivial ring. It uses D1.

---

D5. `Formalism.BasicNotions.Examples₂.map_sgn`

For rings $A,B$, a ring homomorphism $f:A\to B$, and Boolean $b$,

$$
f(\operatorname{sgn}_A(b))=\operatorname{sgn}_B(b).
$$

The proof splits on $b$ and uses $f(-1)=-1$ and $f(1)=1$. It uses D1.

---

D6. `Formalism.BasicNotions.Examples₂.diagForm`

Let $E$ be a field, number field, and star ring. For $N:\mathbb N$ and $neg:\{0,\dots,N-1\}\to \mathrm{Bool}$, define a form

$$
\operatorname{diagForm}_{N,neg}:E^N\times E^N\to E
$$

which is conjugate-linear in the first variable and linear in the second, by

$$
\operatorname{diagForm}_{N,neg}(x,y)
=
\sum_{i\in\{0,\dots,N-1\}} x_i^*\cdot \operatorname{sgn}_E(neg(i))\cdot y_i .
$$

The parameters $N$ and $neg$ are explicit.

---

D7. `Formalism.BasicNotions.Examples₂.diagForm_apply`

With the same data $N,neg$ and $x,y:E^N$,

$$
\operatorname{diagForm}_{N,neg}(x,y)
=
\sum_i x_i^*\cdot \operatorname{sgn}_E(neg(i))\cdot y_i .
$$

The proof is by definition.

---

D8. `Formalism.BasicNotions.Examples₂.diagForm_single`

For $N$, $neg$, and indices $i,j$,

$$
\operatorname{diagForm}_{N,neg}(e_i(1),e_j(1))
=
\begin{cases}
\operatorname{sgn}_E(neg(i)),& i=j,\\
0,& i\neq j.
\end{cases}
$$

The proof expands D7. Only the term with index $i$ survives; if $i=j$ one obtains $1^*\operatorname{sgn}(neg(i))1$, and if $i\neq j$ the single-vector product is zero. It uses D7 and D1.

---

D9. `Formalism.BasicNotions.Examples₂.diagForm_isSymm`

The form $\operatorname{diagForm}_{N,neg}$ is Hermitian symmetric:

$$
\operatorname{diagForm}_{N,neg}(x,y)
=
\bigl(\operatorname{diagForm}_{N,neg}(y,x)\bigr)^*
$$

for all $x,y:E^N$.
The proof expands both sides using D7, applies conjugation to the sum, uses additivity and multiplicativity of conjugation, double conjugation, and D2 to replace $\operatorname{sgn}(neg(i))^*$ by $\operatorname{sgn}(neg(i))$. Commutativity of $E$ finishes.

---

D10. `Formalism.BasicNotions.Examples₂.diagForm_nondeg`

The form $\operatorname{diagForm}_{N,neg}$ is nondegenerate: if $x$ pairs with every $y$ to zero, then $x=0$; and if $y$ pairs with every $x$ to zero, then $y=0$.
The proof tests against standard basis vectors $e_i(1)$. Using D8, the equation becomes $x_i^*\operatorname{sgn}(neg(i))=0$ in the first case and $\operatorname{sgn}(neg(i))y_i=0$ in the second. D4 gives the sign nonzero, so each coordinate is zero. Function extensionality gives the zero vector.

---

D11. `Formalism.BasicNotions.Examples₂.stdLat`

Let $E$ be a field, number field, and star ring. For $N:\mathbb N$, define $\operatorname{stdLat}(N)$ as the $\mathcal O_E$-submodule of $E^N$ spanned over $\mathcal O_E$ by the standard basis vectors $e_i(1)$. The parameter $N$ is explicit.

---

D12. `Formalism.BasicNotions.Examples₂.stdLat_isLattice`

For every $N$, the submodule $\operatorname{stdLat}(N)$ is an $\mathcal O_E$-lattice in $E^N$: it is finitely generated as an $\mathcal O_E$-module and its span over $E$ is all of $E^N$.
The proof shows finite generation because the standard basis range is finite. The spanning condition follows by rewriting the $E$-span of the $\mathcal O_E$-span as the $E$-span of the standard basis and using that the standard basis spans $E^N$. It uses D11.

---

D13. `Formalism.BasicNotions.Examples₂.star_isIntegral`

For $x:E$, if $x$ is integral over $\mathbb Z$, then $x^*$ is integral over $\mathbb Z$.
The proof applies the general fact that integrality is preserved by ring homomorphisms to the conjugation endomorphism of $E$.

---

D14. `Formalism.BasicNotions.Examples₂.star_integral`

Assume $h_\star$: every element of $E$ integral over $\mathbb Z$ has integral conjugate. For every $s\in\mathcal O_E$, the conjugate of the image of $s$ under $\mathcal O_E\to E$ lies in the range of $\mathcal O_E\to E$.
The proof notes that $s$ is integral over $\mathbb Z$, applies $h_\star$ to get that $s^*$ is integral, and hence $s^*\in\mathcal O_E$. That element maps to the desired conjugate.

---

D15. `Formalism.BasicNotions.Examples₂.stdLat_unimod`

Assume $h_\star$. For every $N$ and every sign function $neg:\{0,\dots,N-1\}\to\mathrm{Bool}$, the lattice $\operatorname{stdLat}(N)$ is unimodular with respect to $\operatorname{diagForm}_{N,neg}$:

$$
\operatorname{dual}(\operatorname{diagForm}_{N,neg},\operatorname{stdLat}(N))
=
\operatorname{stdLat}(N).
$$

The proof uses the reference Hermitian-dual result with the standard basis. The Gram matrix is diagonal with entries $\operatorname{sgn}(neg(i))$ in $\mathcal O_E$; its entries are checked using D8 and D5. Its determinant is a product of signs, hence a unit, using D3 to supply the inverse. D14 supplies the integrality hypothesis. The conclusion is exactly the definition of unimodularity.

---

D16. `Formalism.BasicNotions.Examples₂.stdSpace`

Assume $h_\star$. For $N,p,q:\mathbb N$ and $neg:\{0,\dots,N-1\}\to\mathrm{Bool}$, define an `HSpace` over $E$ as follows. The underlying vector space is $E^N$, with the canonical additive group, $E$-module, $\mathcal O_E$-module, scalar tower, and finite-dimensional structure. The Hermitian form is $\operatorname{diagForm}_{N,neg}$, with symmetry from D9 and nondegeneracy from D10. The rank is $N$, and the rank equality is the standard fact $\dim_E(E^N)=N$. The frame is the standard basis. The signature function is the constant function with value $(p,q)$. The base lattice is $\operatorname{stdLat}(N)$, which is a lattice by D12 and is unimodular by D15. The parameters $h_\star,N,neg,p,q$ are explicit.

---

D17. `Formalism.BasicNotions.Examples₂.stdSpace_gram_apply`

For $h_\star,N,neg,p,q$ and indices $i,j$,

$$
(\operatorname{stdSpace}(h_\star,N,neg,p,q))_{\mathrm{gram}}(i,j)
=
\begin{cases}
\operatorname{sgn}_E(neg(i)),& i=j,\\
0,& i\neq j.
\end{cases}
$$

The proof unfolds the Gram matrix and the frame, then applies D8.

---

D18. `Formalism.BasicNotions.Examples₂.posSpace`

For $h_\star$ and $N:\mathbb N$, define

$$
\operatorname{posSpace}(h_\star,N)
=
\operatorname{stdSpace}(h_\star,N,\text{constant false},N,0).
$$

Thus it is the positive-definite standard space on $E^N$: all signs are $+1$, the signature is $(N,0)$, and the base lattice is $\operatorname{stdLat}(N)$.

---

D19. `Formalism.BasicNotions.Examples₂.posSpace_sigOK`

For every $N$, the space $\operatorname{posSpace}(h_\star,N)$ satisfies `SigOK`: for every ring homomorphism $\tau:E\to\mathbb C$,

$$
\operatorname{HasSignature}\bigl((\operatorname{posSpace}(h_\star,N))_{\mathrm{gram}}\text{ mapped by }\tau,N,0\bigr).
$$

The proof uses D17 to see that the Gram matrix is the identity after applying $\tau$. It then applies the reference result `Formalism.UG.P.stdform_sig_one` for the index type $\{0,\dots,N-1\}$.

---

D20. `Formalism.BasicNotions.Examples₂.negLast`

Define $negLast:\{0,\dots,8\}\to\mathrm{Bool}$ by $negLast(i)$ is true exactly when $i=8$, and false otherwise.

---

D21. `Formalism.BasicNotions.Examples₂.negLast_castAdd`

For every $i\in\{0,\dots,7\}$,

$$
negLast(\operatorname{castAdd}_1(i))=\text{false}.
$$

The proof uses that the value of $\operatorname{castAdd}_1(i)$ is less than $8$, and D20.

---

D22. `Formalism.BasicNotions.Examples₂.castAdd_ne_natAdd'`

For every $i\in\{0,\dots,7\}$ and $j\in\{0\}$,

$$
\operatorname{castAdd}_1(i)\neq \operatorname{natAdd}_8(j)
$$

as elements of $\{0,\dots,8\}$. The proof compares the underlying natural-number values: the left is $<8$, the right is $8$.

---

D23. `Formalism.BasicNotions.Examples₂.negLast_natAdd`

For every $j\in\{0\}$,

$$
negLast(\operatorname{natAdd}_8(j))=\text{true}.
$$

The proof does finite case analysis on $j$ and uses D20.

---

D24. `Formalism.BasicNotions.Examples₂.lorentzDiagonal_hasSignature`

The complex diagonal matrix of size $9=8+1$ with diagonal entries

$$
i\mapsto \operatorname{sgn}_{\mathbb C}(negLast(i))
$$

has signature $(8,1)$:

$$
\operatorname{HasSignature}
\left(
\operatorname{diagonal}\bigl(i\mapsto \operatorname{sgn}_{\mathbb C}(negLast(i))\bigr),
8,1
\right).
$$

The proof chooses the equivalence $\{0,\dots,7\}\oplus\{0\}\simeq\{0,\dots,8\}$ given by the standard finite-sum equivalence and the identity change-of-basis matrix. It checks the four blocks: the first eight diagonal entries are $+1$, the last diagonal entry is $-1$, and all off-diagonal entries are zero. It uses D21, D22, D23, and the reference definition of $J_{8,1}$.

---

D25. `Formalism.BasicNotions.Examples₂.lorentzSpace`

For $h_\star$, define

$$
\operatorname{lorentzSpace}(h_\star)
=
\operatorname{stdSpace}(h_\star,8+1,negLast,8,1).
$$

Thus its underlying space is $E^9$, its form is $\operatorname{diagForm}_{9,negLast}$ (positive on the first eight coordinates and negative on the last), its signature is $(8,1)$, and its base lattice is $\operatorname{stdLat}(9)$.

---

D26. `Formalism.BasicNotions.Examples₂.lorentzSpace_signature_ok`

The space $\operatorname{lorentzSpace}(h_\star)$ satisfies `SigOK`: for every $\tau:E\to\mathbb C$,

$$
\operatorname{HasSignature}\bigl((\operatorname{lorentzSpace}(h_\star))_{\mathrm{gram}}\text{ mapped by }\tau,8,1\bigr).
$$

The proof uses D17 to identify the Gram matrix with the diagonal matrix of signs, D5 to commute $\tau$ through the sign, and D24.

---

D27. `Formalism.BasicNotions.Examples₂.diagForm_single_left`

For $N,neg$, $j$, $b:E$, and $x:E^N$,

$$
\operatorname{diagForm}_{N,neg}(e_j(b),x)
=
b^*\cdot \operatorname{sgn}_E(neg(j))\cdot x_j .
$$

The proof expands D7 and isolates the $j$-th term.

---

D28. `Formalism.BasicNotions.Examples₂.diagForm_single_right`

For $N,neg$, $x:E^N$, $j$, and $b:E$,

$$
\operatorname{diagForm}_{N,neg}(x,e_j(b))
=
x_j^*\cdot \operatorname{sgn}_E(neg(j))\cdot b .
$$

The proof expands D7 and isolates the $j$-th term.

---

D29. `Formalism.BasicNotions.Examples₂.extZero`

For $n:\mathbb N$, define an $E$-linear map

$$
\operatorname{extZero}_n:E^n\to E^{n+1}
$$

by sending $x$ to the vector whose $i$-th coordinate is $x_i$ if $i<n$, and $0$ at the last index $n$. Equivalently, it appends a zero at the end. The parameter $n$ is explicit.

---

D30. `Formalism.BasicNotions.Examples₂.extZero_castSucc`

For $x:E^n$ and $i\in\{0,\dots,n-1\}$,

$$
\operatorname{extZero}_n(x)(\operatorname{castSucc}(i))=x_i.
$$

The proof is by definition of D29.

---

D31. `Formalism.BasicNotions.Examples₂.extZero_last`

For $x:E^n$,

$$
\operatorname{extZero}_n(x)(\operatorname{last}(n))=0.
$$

The proof is by definition of D29.

---

D32. `Formalism.BasicNotions.Examples₂.extZero_isom`

For $n$, $neg:\{0,\dots,n-1\}\to\mathrm{Bool}$, $neg':\{0,\dots,n\}\to\mathrm{Bool}$, and a hypothesis

$$
\forall i<n,\quad neg'(\operatorname{castSucc}(i))=neg(i),
$$

one has for all $x,y:E^n$

$$
\operatorname{diagForm}_{n+1,neg'}(\operatorname{extZero}_n(x),\operatorname{extZero}_n(y))
=
\operatorname{diagForm}_{n,neg}(x,y).
$$

The proof expands both forms with D7, splits the sum over $\{0,\dots,n\}$ into the first $n$ indices and the last index, uses D30 for the first part, D31 for the last coordinate of $\operatorname{extZero}_n(x)$ being zero, and the hypothesis to match signs.

---

D33. `Formalism.BasicNotions.Examples₂.toyX`

For $h_\star$ and $j:\mathbb N$, define

$$
\operatorname{toyX}(h_\star,j)
=
\operatorname{posSpace}(h_\star,R0.N(j)).
$$

Thus it is the positive-definite standard space of rank $R0.N(j)$ and signature $(R0.N(j),0)$. The parameters $h_\star$ and $j$ are explicit.

---

D34. `Formalism.BasicNotions.Examples₂.exampleTargetSpace`

For $h_\star$, define a function $\mathbb N\to\mathrm{HSpace}(E)$ by

$$
\operatorname{exampleTargetSpace}(h_\star,0)
=
\operatorname{lorentzSpace}(h_\star),
$$

and for every $j$,

$$
\operatorname{exampleTargetSpace}(h_\star,j+1)
=
\operatorname{posSpace}(h_\star,R0.rankY(j+1)).
$$

Thus index $0$ is the Lorentz space of rank $9$ and signature $(8,1)$; index $1$ is positive definite of rank $R0.rankY(1)$; index $2$ has rank $R0.rankY(2)$; and so on.

---

D35. `Formalism.BasicNotions.Examples₂.toyW`

For $h_\star$, define a function $\mathbb N\to\mathrm{HSpace}(E)$ by

$$
\operatorname{toyW}(h_\star,1)
=
\operatorname{lorentzSpace}(h_\star),
$$

and for every $j\neq 1$,

$$
\operatorname{toyW}(h_\star,j)
=
\operatorname{posSpace}(h_\star,R0.r).
$$

Thus at index $1$ it is the Lorentz space of signature $(8,1)$, and at every other index it is the positive-definite space of rank $R0.r$ and signature $(R0.r,0)$.

---

D36. `Formalism.BasicNotions.Examples₂.exampleSpaceMap`

For $h_\star$, define a dependent family of $E$-linear maps

$$
\operatorname{exampleSpaceMap}(h_\star,j)
:
(\operatorname{toyX}(h_\star,j))_V
\to
(\operatorname{exampleTargetSpace}(h_\star,j))_V
$$

by cases on $j$:
- for $j=0$, it is $\operatorname{extZero}_8:E^8\to E^9$;
- for $j=1$, it is the identity linear map on $E^{24}$;
- for $j=k+2$ with $k\ge 0$, it is the zero linear map from $E^{R0.N(j)}$ to $E^{R0.rankY(j)}$.

---

D37. `Formalism.BasicNotions.Examples₂.definite_last_vector_anisotropic`

In $E^{40}$ with the form $\operatorname{diagForm}_{40,\text{constant false}}$, the last standard vector

$$
z=e_{39}(1)
$$

has nonzero self-pairing:

$$
\operatorname{diagForm}_{40,\text{constant false}}(z,z)\neq 0.
$$

The proof uses D27 to compute the pairing as $1^*\operatorname{sgn}(\text{false})1=1$, which is nonzero.

---

D38. `Formalism.BasicNotions.Examples₂.definite_extension_orthogonal_last`

For every $x:E^{39}$,

$$
\operatorname{diagForm}_{40,\text{constant false}}
(\operatorname{extZero}_{39}(x),e_{39}(1))=0.
$$

The proof uses D28 to expand the pairing as $(\operatorname{extZero}_{39}(x))_{39}^*\operatorname{sgn}(\text{false})1$; D31 says the last coordinate is $0$.

---

D39. `Formalism.BasicNotions.Examples₂.lorentz_last_vector_norm`

Let $T:\mathbb N$, $pz:E$, and assume $pz^*pz=T$. In $E^9$ with the Lorentz form $\operatorname{diagForm}_{9,negLast}$, the vector

$$
z=e_8(pz)
$$

has norm

$$
\operatorname{diagForm}_{9,negLast}(z,z)=-(T:E).
$$

The proof uses D27 to compute the pairing as $pz^*\operatorname{sgn}(negLast(8))pz$. Since $negLast(8)$ is true, the sign is $-1$, so this is $-pz^*pz$. The hypothesis rewrites $pz^*pz$ as $T$.

---

D40. `Formalism.BasicNotions.Examples₂.lorentz_extension_orthogonal_last`

For every $pz:E$ and $x:E^8$,

$$
\operatorname{diagForm}_{9,negLast}
(\operatorname{extZero}_8(x),e_8(pz))=0.
$$

The proof uses D28 and D31: the last coordinate of $\operatorname{extZero}_8(x)$ is zero.

---

D41. `Formalism.BasicNotions.Examples₂.standardLattice_orthogonal`

The standard lattice $\operatorname{stdLat}(24)$ in $E^{24}$ is orthonormal with respect to the positive standard form $\operatorname{diagForm}_{24,\text{constant false}}$:

$$
\operatorname{IsOrthoLattice}
(\operatorname{diagForm}_{24,\text{constant false}})
(\operatorname{stdLat}(24))
(24).
$$

The proof takes the orthonormal basis to be the standard basis. Its linear independence and spanning properties are the standard basis properties. The lattice equality holds by D11. The inner products are computed by D8: the pairing is $1$ when $i=j$ and $0$ otherwise.

---

D42. `Formalism.BasicNotions.Examples₂.cT_diagonal`

Let $n$ be a finite decidable index type, $A$ a commutative ring, $\sigma:A\to A$ a ring homomorphism, and $d:n\to A$. Then

$$
\operatorname{cT}_\sigma(\operatorname{diagonal}(d))
=
\operatorname{diagonal}\bigl(i\mapsto \sigma(d_i)\bigr),
$$

where $\operatorname{cT}_\sigma$ is the reference operation taking the transpose after applying $\sigma$ entrywise. The proof extends by entries and checks diagonal and off-diagonal cases.

---

D43. `Formalism.BasicNotions.Examples₂.diag_congr`

Let $n$ be finite and decidable, $A$ a commutative ring, $\sigma:A\to A$, and $d,s,t:n\to A$. Assume

$$
\forall i,\quad \sigma(d_i)s_i d_i=t_i.
$$

Then

$$
\operatorname{cT}_\sigma(\operatorname{diagonal}(d))
\cdot \operatorname{diagonal}(s)
\cdot \operatorname{diagonal}(d)
=
\operatorname{diagonal}(t).
$$

The proof uses D42 to rewrite the first factor as a diagonal matrix, multiplies the three diagonal matrices, and reduces the equality entrywise to the hypothesis.

---

D44. `Formalism.BasicNotions.Examples₂.diagUnit`

Let $n$ be a finite decidable index type, $A$ a commutative ring, $d,d':n\to A$, and assume

$$
\forall i,\quad d_i d'_i=1.
$$

Define an element of $\operatorname{GL}_n(A)$ whose underlying matrix is $\operatorname{diagonal}(d)$ and whose inverse is $\operatorname{diagonal}(d')$. The inverse identities hold because multiplication of diagonal matrices is entrywise and the hypothesis gives $d_i d'_i=1$; commutativity gives $d'_i d_i=1$ as well. The parameters $d,d'$ and the hypothesis are explicit.

---

D45. `Formalism.BasicNotions.Examples₂.diagUnit_val`

With the same data as D44, the underlying matrix of $\operatorname{diagUnit}(d,d',h)$ is

$$
\operatorname{diagonal}(d).
$$

The proof is by definition.

---

D46. `Formalism.BasicNotions.Examples₂.example_baseSpace_isometric_graded`

Let $A=E\otimes_F \operatorname{FiniteAdeleRing}(\mathcal O_F,F)$. Given $h_\star$, the CM datum $cm$, and the hypothesis $hy$ that there exists $y\in A$ with $\operatorname{sigR}(cm.sig,A)(y)\cdot y=-1$, for every natural $j$ with

$$
1\le j\le R0.m
$$

there exist an equivalence

$$
e:\operatorname{Fin}(\operatorname{rank}(\operatorname{exampleTargetSpace}(h_\star,0)))
\simeq
\operatorname{Fin}(\operatorname{rank}(\operatorname{toyW}(h_\star,j)))
$$

and an invertible matrix

$$
g\in \operatorname{GL}_{\operatorname{rank}(\operatorname{toyW}(h_\star,j))}(A)
$$

such that

$$
\operatorname{cT}_{\operatorname{sigR}(cm.sig,A)}(g)
\cdot
\bigl((\operatorname{exampleTargetSpace}(h_\star,0))_{\mathrm{gram}}
\text{ reindexed by }e,e\text{ and mapped by }\operatorname{inclE}(A)\bigr)
\cdot g
=
(\operatorname{toyW}(h_\star,j))_{\mathrm{gram}}
\text{ mapped by }\operatorname{inclE}(A).
$$

The proof uses the reference fact that $R0.m=2$ and splits into $j=1$ and $j=2$. For $j=1$, both spaces are the Lorentz space, and the identity equivalence and identity matrix work. For $j=2$, one chooses $y$ from $hy$ and defines a diagonal unit with entries $y$ at the last index and $1$ elsewhere, and inverse entries $-\operatorname{sigR}(cm.sig,A)(y)$ at the last index and $1$ elsewhere. The matrix identity is then checked entrywise using D17, D20, D21, D23, D42, D43, and D44.

---

D47. `Formalism.BasicNotions.Examples₂.spacesExample`

Given $h_\star$, $cm$, $T$, $hT$, $pz$, $hpz$, and $hy$, define an element

$$
S=\operatorname{spacesExample}(h_\star,cm,T,hT,pz,hpz,hy)
$$

of `Formalism.BasicNotions.Spaces` for the rank object $R0$. Its fields, in the order of the structure `Formalism.BasicNotions.Spaces`, are as follows.

- The `cm` field is $cm$.
- The `T` field is $T$.
- The `T_prime` field is $hT$.
- The `X` field is $j\mapsto \operatorname{toyX}(h_\star,j)$.
- The `X_sig` field assigns to each $j$ the proof that $\operatorname{toyX}(h_\star,j)$ satisfies `SigOK`, supplied by D19 for the positive space of rank $R0.N(j)$.
- The `X_rank` field states that for $j\le R0.m$, the rank of $\operatorname{toyX}(h_\star,j)$ is $R0.N(j)$. This holds definitionally.
- The `X_def` field states that for $j\le R0.m$, $\operatorname{toyX}(h_\star,j)$ is definite; its signature is $(R0.N(j),0)$, so the first disjunct of definiteness holds.
- The `X'` field is $\operatorname{posSpace}(h_\star,39)$.
- The `X'_sig` field is the proof that this space satisfies `SigOK`, supplied by D19 for $N=39$.
- The `X'_rank` field states that the rank of $X'$ is $R0.rankX'$. Both are $39$, using the reference computation of $R0.rankX'$.
- The `iX'` field is $\operatorname{extZero}_{39}:E^{39}\to E^{40}$. Indeed $X(R0.m)=X(2)$ is the positive space of rank $40$.
- The `iX'_isom` field states that for all $x,y:E^{39}$, the form of $X(2)$ at $\operatorname{extZero}_{39}(x)$ and $\operatorname{extZero}_{39}(y)$ equals the form of $X'$ at $x,y$. This is D32 with $n=39$ and both sign functions constantly false.
- The `z` field is $e_{39}(1)$ in $E^{40}$.
- The `z_anis` field states that the self-pairing of $z$ under the form of $X(2)$ is nonzero; this is D37.
- The `z_orth` field states that for every $x:E^{39}$, the form of $X(2)$ at $\operatorname{extZero}_{39}(x)$ and $z$ is zero; this is D38.
- The `Y` field is $j\mapsto \operatorname{exampleTargetSpace}(h_\star,j)$.
- The `Y_sig` field assigns to $j=0$ the proof from D26 and to $j=k+1$ the proof from D19.
- The `Y_rank` field states that for $j\le R0.m$, the rank of $Y(j)$ is $R0.rankY(j)$. This is checked by cases $j=0$ and $j=k+1$, both definitionally using the reference definitions.
- The `iXY` field is $j\mapsto \operatorname{exampleSpaceMap}(h_\star,j)$.
- The `iXY_isom` field states that for $j<R0.m$, the map $\operatorname{exampleSpaceMap}(h_\star,j)$ is an isometric embedding. Since $R0.m=2$, the possibilities are $j=0$ and $j=1$. For $j=0$, this is D32 with $n=8$, source sign function constantly false, target sign function $negLast$, and D21. For $j=1$, the map is the identity and the equality is definitional.
- The `eYm` field is the identity linear equivalence from $X'.V=E^{39}$ to $(Y(R0.m)).V=(Y(2)).V=E^{39}$.
- The `eYm_isom` field states that this identity equivalence preserves the form; both forms are $\operatorname{diagForm}_{39,\text{constant false}}$.
- The `zm` field is $e_8(pz)$ in $(Y(0)).V=E^9$.
- The `zm_norm` field states that the form of $Y(0)$ at $zm,zm$ is $-(T:E)$; this is D39 using $hpz$.
- The `zm_orth` field states that for every $x$ in $(X(0)).V=E^8$, the form of $Y(0)$ at $\operatorname{exampleSpaceMap}(h_\star,0)(x)$ and $zm$ is zero; this is D40.
- The `hypE` field is a function from $\operatorname{Fin}(R0.rS)$ to $(Y(0)).V$. Since $R0.rS=0$, this is the empty family.
- The `hypF` field is similarly the empty family from $\operatorname{Fin}(R0.rS)$ to $(Y(0)).V$.
- The `hyp_ee` field states that for all $i,i'$ in the empty index set, the pairing of $hypE(i)$ and $hypE(i')$ is zero; this is vacuous.
- The `hyp_ff` field states that for all $i,i'$, the pairing of $hypF(i)$ and $hypF(i')$ is zero; this is vacuous.
- The `hyp_ef` field states that for all $i,i'$, the pairing of $hypE(i)$ and $hypF(i')$ is $1$ if $i=i'$ and $0$ otherwise; this is vacuous.
- The `hyp_orthX` field states that for all $i$ and $x$, both pairings of $\operatorname{exampleSpaceMap}(h_\star,0)(x)$ with $hypE(i)$ and with $hypF(i)$ are zero; this is vacuous.
- The `hyp_orthz` field states that for all $i$, both pairings of $zm$ with $hypE(i)$ and with $hypF(i)$ are zero; this is vacuous.
- The `baseSpace_signature_eq` field states that for every $\tau:E\to\mathbb C$, the signature of $Y(0)$ at $\tau$ is $R0.sigY0$. Both sides are $(8,1)$, so this is definitional.
- The `W` field is $j\mapsto \operatorname{toyW}(h_\star,j)$.
- The `W_sig` field assigns to $j=0$ the proof from D19 for the positive space of rank $R0.r$, to $j=1$ the proof from D26 for the Lorentz space, and to $j=k+2$ the proof from D19.
- The `W_rank` field states that for $1\le j\le R0.m$, the rank of $W(j)$ is $R0.r$. Since $R0.m=2$, this is checked for $j=1$ and $j=2$, both definitionally.
- The `W_sigval` field states that for $1\le j\le R0.m$ and every $\tau:E\to\mathbb C$, the signature of $W(j)$ at $\tau$ is $R0.sigW(j)$. For $j=1$ both are $(8,1)$; for $j=2$ both are $(9,0)$.
- The `baseSpace_isometric_graded` field states that for $1\le j\le R0.m$, the isometric graded condition holds; this is supplied by D46 with $h_\star$, $cm$, and $hy$.
- The `V` field is the constant family $j\mapsto \operatorname{posSpace}(h_\star,R0.nV)$. Here $R0.nV=24$.
- The `V_sig` field is the proof that each such space satisfies `SigOK`, supplied by D19 for $N=R0.nV$.
- The `V_rank` field states that for $1\le j\le R0.m$, the rank of $V(j)$ is $R0.nV$; this is definitional.
- The `Vneg` field is the constant function $j\mapsto\text{false}$.
- The `V_std` field states that for $1\le j\le R0.m$, the lattice $(V(j)).L0$ is orthonormal with respect to the form $(V(j)).hT$ (because $Vneg(j)$ is false) at rank $R0.nV$. This is exactly D41, using $R0.nV=24$.

---

D48. `Formalism.BasicNotions.Examples₂.spacesToy_T`

For all the parameters of D47,

$$
(\operatorname{spacesExample}(h_\star,cm,T,hT,pz,hpz,hy)).T = T.
$$

The proof is by definition.

---

D49. `Formalism.BasicNotions.Examples₂.spacesExample_Ysig`

For all the parameters of D47, for every $j\le R0.m$, and for every ring homomorphism $\tau:E\to\mathbb C$,

$$
\bigl((\operatorname{spacesExample}(h_\star,cm,T,hT,pz,hpz,hy)).Y(j)\bigr)_{\mathrm{sig}}(\tau)
=
\operatorname{sigYD}(R0,j).
$$

The reference definition is

$$
\operatorname{sigYD}(R0,j)
=
\left(
R0.rankY(j)-\frac{R0.m-j}{2},
\frac{R0.m-j}{2}
\right).
$$

Since $R0.m=2$, the possible cases are $j=0,1,2$. For $j=0$, both sides are $(8,1)$; for $j=1$, both sides are $(24,0)$; for $j=2$, both sides are $(39,0)$. The proof splits into these three cases and checks each definitionally, using D47 and the reference definition of `sigYD`.
