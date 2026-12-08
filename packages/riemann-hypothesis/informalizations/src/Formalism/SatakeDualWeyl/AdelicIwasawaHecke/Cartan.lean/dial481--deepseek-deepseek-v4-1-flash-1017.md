---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Cartan.lean"
declarations: ["Formalism.UG.P.cartan_entries_of_mem", "Formalism.UG.P.cartan_mem_of_entries", "Formalism.UG.P.cartan_exists_glint", "Formalism.UG.P.cartan_det_mem", "Formalism.UG.P.cartan_pigeon", "Formalism.UG.P.cartan_perm_glint", "Formalism.UG.P.cartan_mem_Ov", "Formalism.UG.P.cartan_unif_ne_zero", "Formalism.UG.P.cartan_unif_lt_one", "Formalism.UG.P.cartan_val_pow", "Formalism.UG.P.cartan_decomposition_holds", "Formalism.UG.P.cartan_decomposition_unique_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d643b24cdba920ece7240d70c988b9b471cad66640cbb5ac8a730057a3849973", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 21, "undecided": 9, "verified": 12, "wrong": 0}
---

# Setting

This module is in the namespace `Formalism.UG.P`, with `open Matrix`. The later adic section also opens `IsDedekindDomain` and `NumberField`. Every type variable declared in the module is declared as `Type`, i.e. it lies in universe `Type 0`, not in an arbitrary higher universe.

The ambient variables are organized by sections.

- In the Smith section: $R$ is a commutative ring, an integral domain, and a principal ideal ring; $n$ is a finite decidable index type.
- In the Generic section: $L$ is a field, $O$ is a subring of $L$, and $n$ is a finite decidable index type. Later in this section, $\Gamma$ is a linearly ordered commutative group with zero.
- In the Unique section: $L$ is a field, $O$ is a subring of $L$, and $\Gamma$ is a linearly ordered commutative group with zero. The declaration D8 does not use $L,O,\Gamma$ in its type.
- In the Decomp section: again $L$ is a field, $O$ is a subring of $L$, and $\Gamma$ is a linearly ordered commutative group with zero. D12 uses neither $O$ nor $\Gamma$ in its type.
- In the Adic section: $F$ is a number field, $v$ is a height-one spectrum of the ring of integers $\mathcal O_F$, and `Valued.v` is the corresponding valuation on the adic completion $F_v$. The subring `Ov F v` is the adic-completion integer subring.

Notation used below: for a finite type $n$, $\mathrm{GL}_n(L)$ denotes the group of invertible $n\times n$ matrices over $L$. For a subring $O\subseteq L$, $\mathrm{GLint}_n(O)$ is the subgroup of $\mathrm{GL}_n(L)$ consisting of matrices whose entries and whose inverse’s entries lie in $O$. For a vector $a$, $\operatorname{diag}(a)$ is the diagonal matrix with diagonal entries $a_i$. A function $a:\mathrm{Fin}(m)\to\mathbb Z$ is antitone when $i\le j$ implies $a_j\le a_i$. Powers such as $\varpi^{a_i}$ are integer powers. No declaration in this module is marked noncomputable; the module contains only theorems.

---

## D1. `Formalism.UG.P.cartan_mulVec_injective`

Let $R$ be a commutative ring, an integral domain, and a principal ideal ring. Let $n$ be a finite decidable index type. Let $G$ be an $n\times n$ matrix over $R$, and assume $\det(G)\ne 0$. Then the $R$-linear map from functions $n\to R$ to itself given by matrix-vector multiplication $x\mapsto Gx$ is injective.

Proof: rewrite injectivity of the linear map as trivial kernel, using the characterization that the kernel of matrix-vector multiplication by $G$ is zero precisely when $\det(G)\ne 0$. If a nonzero vector were sent to zero, then the existence lemma for nonzero vectors in the kernel would imply $\det(G)=0$, contradicting the hypothesis.

---

## D2. `Formalism.UG.P.cartan_smith`

With the same assumptions on $R$ and $n$, let $G$ be an $n\times n$ matrix over $R$ with $\det(G)\ne 0$. Then there exist matrices $P,C$ over $R$, a function $a:n\to R$, and hypotheses that every $a_i\ne 0$, such that:
- $\det(P)$ is a unit of $R$;
- $\det(C)$ is a unit of $R$;
- $G=P\operatorname{diag}(a)C$.

Proof: first apply D1 to see that the range $N$ of matrix-vector multiplication by $G$ has full rank, hence is linearly equivalent to the whole module $R^n$. Apply Smith normal form for submodules of finite free modules over the principal ideal ring $R$ to obtain an adapted basis and diagonal coefficients $a_i$. The nonzero determinant hypothesis forces all $a_i\ne 0$. The matrix $P$ is the change-of-basis matrix to the adapted basis, so its determinant is a unit. The matrix $C$ is constructed as the matrix of the resulting linear equivalence; an explicit inverse matrix is written down, showing $\det(C)$ is a unit. The factorization $G=P\operatorname{diag}(a)C$ is then checked by applying both sides to an arbitrary vector and using the Smith normal form coordinates.

---

## D3. `Formalism.UG.P.cartan_entries_of_mem`

Let $L$ be a field, $O\subseteq L$ a subring, and $n$ a finite decidable index type. Let $U\in \mathrm{GL}_n(L)$. If $U\in \mathrm{GLint}_n(O)$, then for every $i,j:n$, the $(i,j)$-entry of the underlying matrix of $U$ lies in $O$.

Proof: by definition of $\mathrm{GLint}_n(O)$ as the range of base change from $\mathrm{GL}_n(O)$ to $\mathrm{GL}_n(L)$, the matrix $U$ is the image of an invertible matrix over $O$. Each entry of the image is the image under the inclusion $O\hookrightarrow L$ of an entry in $O$, hence belongs to $O$.

---

## D4. `Formalism.UG.P.cartan_mem_of_entries`

Let $L,O,n$ be as in D3. Let $U\in \mathrm{GL}_n(L)$. Assume that all entries of the underlying matrix of $U$ lie in $O$, and all entries of the underlying matrix of $U^{-1}$ also lie in $O$. Then $U\in \mathrm{GLint}_n(O)$.

Proof: form matrices over $O$ whose entries are the corresponding entries of $U$ and of $U^{-1}$. The entrywise map from matrices over $O$ to matrices over $L$ is injective. Applying this map to the product of the two constructed matrices gives $UU^{-1}=1$, and to the reverse product gives $U^{-1}U=1$. Hence the two constructed matrices are inverse units over $O$. The image of this unit under base change is $U$, so $U$ lies in the range $\mathrm{GLint}_n(O)$.

---

## D5. `Formalism.UG.P.cartan_exists_glint`

Let $L,O,n$ be as in D3. Let $A,B$ be $n\times n$ matrices over $L$. Assume $AB=1$, all entries of $A$ lie in $O$, and all entries of $B$ lie in $O$. Then there exists $U\in \mathrm{GLint}_n(O)$ whose underlying matrix is exactly $A$.

Proof: from $AB=1$, also $BA=1$ for finite square matrices. Thus $A$ is a unit matrix over $L$ with inverse $B$. Since both $A$ and $B$ have all entries in $O$, D4 shows that this unit belongs to $\mathrm{GLint}_n(O)$. Taking this unit as $U$ gives the conclusion.

---

## D6. `Formalism.UG.P.cartan_det_mem`

Let $L,O,n$ be as in D3. If $M$ is an $n\times n$ matrix over $L$ and every entry $M_{ij}$ lies in $O$, then $\det(M)\in O$.

Proof: expand the determinant as the usual finite sum over permutations, with each summand equal to the sign of the permutation times a product of entries. Each product of entries lies in $O$ because $O$ is closed under multiplication; the signs are integer multiples, and $O$ is closed under finite sums and integer multiples. Hence the whole determinant lies in $O$.

---

## D7. `Formalism.UG.P.cartan_val_det`

Let $L$ be a field, $O\subseteq L$ a subring, $n$ a finite decidable index type, and $\Gamma$ a linearly ordered commutative group with zero. Let $val:L\to\Gamma$ be a valuation, and assume $O=\{x\in L: val(x)\le 1\}$. Let $U\in \mathrm{GL}_n(L)$, and assume $U\in \mathrm{GLint}_n(O)$. Then

$$
val(\det U)=1.
$$

Proof: apply D3 to $U$ and to $U^{-1}$, both of which lie in $\mathrm{GLint}_n(O)$, so all entries of both matrices lie in $O$. By D6, both $\det(U)$ and $\det(U^{-1})$ lie in $O$. Hence by the characterization of $O$, both valuations are at most $1$. Their product equals $val(\det(U)\det(U^{-1}))=val(1)=1$. Thus $val(\det U)\cdot val(\det U^{-1})=1$ with the second factor at most $1$. Since $val(\det U)\ne 0$, this forces $val(\det U)\ge 1$, and together with $val(\det U)\le 1$ gives equality.

---

## D8. `Formalism.UG.P.cartan_pigeon`

Let $m$ be a natural number, let $\sigma$ be a permutation of $\mathrm{Fin}(m)$, and let $i\in \mathrm{Fin}(m)$. Then there exists $j\in \mathrm{Fin}(m)$ such that

$$
j\le i \quad\text{and}\quad i\le \sigma(j).
$$

This declaration does not depend on $L,O,\Gamma$.

Proof: suppose not. Then for every $j\le i$, one has $\sigma(j)<i$. Thus $\sigma$ maps the set $\{j:j\le i\}$, which has $i+1$ elements, injectively into the set $\{k:k<i\}$, which has $i$ elements. This contradicts the cardinality inequality for injective maps between finite sets.

---

## D9. `Formalism.UG.P.cartan_core`

Let $L$ be a field, $O\subseteq L$ a subring, and $\Gamma$ a linearly ordered commutative group with zero. Let $val:L\to\Gamma$ be a valuation and assume $O=\{x: val(x)\le 1\}$. Let $\varpi\in L$ satisfy $\varpi\ne 0$ and $val(\varpi)<1$. Let $m$ be a natural number. Let $a,b:\mathrm{Fin}(m)\to\mathbb Z$ be antitone. Let $k\in \mathrm{GL}_m(L)$ lie in $\mathrm{GLint}_m(O)$. Let $k'$ be an $m\times m$ matrix over $L$, all of whose entries lie in $O$. Assume the equality

$$
\operatorname{diag}(\varpi^{a_i})_{i} \cdot k
=
k' \cdot \operatorname{diag}(\varpi^{b_i})_{i}.
$$

Then for every index $i\in\mathrm{Fin}(m)$, the inequality $a_i<b_i$ is impossible.

Proof: extract the $(p,q)$-entry of the matrix equality:

$$
\varpi^{a_p} k_{p,q}=k'_{p,q}\varpi^{b_q}.
$$

If $i\le p$ and $q\le i$, antitonicity gives $a_p\le a_i$ and $b_i\le b_q$. The assumption $a_i<b_i$ then implies $b_q-a_p\ge 1$. Rewriting $k_{p,q}=k'_{p,q}\varpi^{b_q-a_p}$, using $val(k'_{p,q})\le 1$, $val(\varpi)<1$, and the fact that a positive power of $val(\varpi)$ is still $<1$, gives $val(k_{p,q})<1$. All other entries of $k$ have valuation at most $1$ by D3 and the characterization of $O$. Now expand $\det(k)$ as a sum over permutations. For each permutation, D8 provides an index $j\le i$ with $i\le\sigma(j)$, so the corresponding factor $k_{\sigma(j),j}$ has valuation $<1$, while all other factors have valuation at most $1$. Hence each determinant summand has valuation $<1$. The valuation of a finite sum of terms of valuation $<1$ is again $<1$, so $val(\det k)<1$. This contradicts D7, which gives $val(\det k)=1$.

---

## D10. `Formalism.UG.P.cartan_unique_gen`

Let $L,O,\Gamma,val,\varpi$ be as in D9, with $O=\{x: val(x)\le 1\}$, $\varpi\ne 0$, and $val(\varpi)<1$. Let $m$ be natural, let $a,a':\mathrm{Fin}(m)\to\mathbb Z$ be antitone, and let $k_1,k_2\in \mathrm{GL}_m(L)$ lie in $\mathrm{GLint}_m(O)$. Assume

$$
k_1\operatorname{diag}(\varpi^{a_i})k_2
=
\operatorname{diag}(\varpi^{a'_i}).
$$

Then $a=a'$.

Proof: since $\mathrm{GLint}_m(O)$ is a subgroup, $k_1^{-1}$ and $k_2^{-1}$ also lie in it. Rearranging the assumed equality gives

$$
\operatorname{diag}(\varpi^{a_i})k_2
=
k_1^{-1}\operatorname{diag}(\varpi^{a'_i})
$$

and

$$
\operatorname{diag}(\varpi^{a'_i})k_2^{-1}
=
k_1\operatorname{diag}(\varpi^{a_i}).
$$

To prove equality of functions, fix $i$. First show $a_i\le a'_i$. If not, then $a'_i<a_i$, and applying D9 to the second rearranged equality, with exponent vectors $a'$ and $a$, gives a contradiction. Next show $a'_i\le a_i$. If not, then $a_i<a'_i$, and applying D9 to the first rearranged equality, with exponent vectors $a$ and $a'$, gives a contradiction. Hence $a_i=a'_i$ for every $i$.

---

## D11. `Formalism.UG.P.cartan_perm_glint`

Let $L$ be a field, $O\subseteq L$ a subring, and $m$ a natural number. For every permutation $\tau$ of $\mathrm{Fin}(m)$, there exists $U\in \mathrm{GLint}_m(O)$ whose underlying matrix is the permutation matrix associated to $\tau$, namely the matrix obtained from $\tau$ by the standard construction through `Equiv.Perm.toPEquiv` and `PEquiv.toMatrix`.

Proof: apply D5 to the permutation matrix $A$ of $\tau$ and the permutation matrix $B$ of $\tau^{-1}$. The standard permutation-matrix multiplication identities give $AB=1$. Every entry of $A$ and of $B$ is either $0$ or $1$, both of which lie in the subring $O$. Thus D5 produces the required integral unit $U$.

---

## D12. `Formalism.UG.P.cartan_diag_perm`

Let $L$ be a field and $m$ a natural number. Let $d:\mathrm{Fin}(m)\to L$ and let $\sigma$ be a permutation of $\mathrm{Fin}(m)$. Let $P(\tau)$ denote the permutation matrix associated to a permutation $\tau$. Then

$$
\operatorname{diag}(d)
=
P(\sigma^{-1})\operatorname{diag}(d\circ\sigma)P(\sigma).
$$

Equivalently, the diagonal matrix with entries $d_i$ is obtained by permuting the diagonal entries by $\sigma$, written using the permutation matrices for $\sigma^{-1}$ and $\sigma$.

Proof: use the standard identities for multiplying a matrix on the left or right by a permutation matrix. After rewriting, compare entries. If $i=j$, the resulting entry is $d_i$; if $i\ne j$, both sides have zero entry.

---

## D13. `Formalism.UG.P.cartan_sort`

Let $L$ be a field, $O\subseteq L$ a subring, and $m$ a natural number. Let $\varpi\in L$ and $a:\mathrm{Fin}(m)\to\mathbb Z$. Then there exist an antitone function $a':\mathrm{Fin}(m)\to\mathbb Z$ and elements $S_1,S_2\in\mathrm{GLint}_m(O)$ such that

$$
\operatorname{diag}(\varpi^{a_i})
=
S_1\operatorname{diag}(\varpi^{a'_i})S_2.
$$

Thus an arbitrary diagonal matrix with powers of $\varpi$ can be permuted into antitone diagonal order by integral units.

Proof: use the standard tuple-sorting result to choose a permutation $\sigma$ such that $i\mapsto -a_i$ composed with $\sigma$ is monotone. Then $a'=a\circ\sigma$ is antitone. Apply D11 to $\sigma^{-1}$ and to $\sigma$, obtaining $S_1,S_2\in\mathrm{GLint}_m(O)$ equal to the corresponding permutation matrices. Apply D12 with $d_i=\varpi^{a_i}$. This gives

$$
\operatorname{diag}(\varpi^{a_i})
=
P(\sigma^{-1})\operatorname{diag}(\varpi^{a_{\sigma(i)}})P(\sigma)
=
S_1\operatorname{diag}(\varpi^{a'_i})S_2.
$$

---

## D14. `Formalism.UG.P.cartan_diag_units`

Let $L$ be a field, $O\subseteq L$ a subring, and $\Gamma$ a linearly ordered commutative group with zero. Let $val:L\to\Gamma$ be a valuation and assume $O=\{x: val(x)\le 1\}$. Let $\varpi\ne 0$. Assume that every nonzero $x\in L$ has $val(x)=val(\varpi)^k$ for some integer $k$. Let $m$ be natural and let $d:\mathrm{Fin}(m)\to L$ satisfy $d_i\ne 0$ for all $i$. Then there exist $a:\mathrm{Fin}(m)\to\mathbb Z$ and $U\in\mathrm{GLint}_m(O)$ such that

$$
\operatorname{diag}(d)
=
U\operatorname{diag}(\varpi^{a_i}).
$$

Proof: for each $i$, choose $a_i\in\mathbb Z$ with $val(d_i)=val(\varpi)^{a_i}$. Define

$$
A=\operatorname{diag}(d_i\varpi^{-a_i}),
\qquad
B=\operatorname{diag}(d_i^{-1}\varpi^{a_i}).
$$

A direct diagonal computation using $d_i\ne 0$ and $\varpi\ne 0$ gives $AB=1$. Each diagonal entry of $A$ and $B$ has valuation $1$, so by the characterization of $O$ all entries of $A$ and $B$, including the off-diagonal zeros, lie in $O$. Apply D5 to obtain $U\in\mathrm{GLint}_m(O)$ with underlying matrix $A$. Then

$$
U\operatorname{diag}(\varpi^{a_i})
=
\operatorname{diag}(d_i\varpi^{-a_i})\operatorname{diag}(\varpi^{a_i})
=
\operatorname{diag}(d_i).
$$

---

## D15. `Formalism.UG.P.cartan_decomp_gen`

Let $L$ be a field, $O\subseteq L$ a subring, and $\Gamma$ a linearly ordered commutative group with zero. Assume additionally that $O$ is a principal ideal ring. Let $val:L\to\Gamma$ be a valuation and assume $O=\{x: val(x)\le 1\}$. Let $\varpi\in L$ with $\varpi\ne 0$. Assume every nonzero $x\in L$ satisfies $val(x)=val(\varpi)^k$ for some $k\in\mathbb Z$. Let $m$ be natural, let $g\in\mathrm{GL}_m(L)$, let $c\in O$, and assume $c\ne 0$. Assume that the matrix $(c:L)\cdot g$, obtained by scalar multiplication of the matrix of $g$ by the image of $c$ in $L$, is the entrywise image of a matrix over $O$. Then there exist an antitone function $a:\mathrm{Fin}(m)\to\mathbb Z$ and elements $k_1,k_2\in\mathrm{GLint}_m(O)$ such that

$$
g
=
k_1\operatorname{diag}(\varpi^{a_i})k_2.
$$

Proof: choose a matrix $G$ over $O$ whose entrywise image in $L$ is $c\cdot g$. Since $c\ne 0$ and $g$ is invertible, $\det(g)\ne 0$. Applying the determinant to the identity $c\cdot g=G$ shows $\det(G)\ne 0$, because the image of $\det(G)$ is $c^m\det(g)\ne 0$. Apply D2 to $G$: there are matrices $P,C$ over $O$ with unit determinants and a vector $d$ of nonzero elements of $O$ such that

$$
G=P\operatorname{diag}(d)C.
$$

Let $P_L,C_L$ be the images of $P,C$ in $\mathrm{GL}_m(L)$; both lie in $\mathrm{GLint}_m(O)$. Define $d'_i=c^{-1}d_i$ in $L$. Since $G$ maps to $c\cdot g$, one obtains

$$
g=P_L\operatorname{diag}(d')C_L.
$$

Apply D14 to the nonzero diagonal vector $d'$ to find $a$ and $U\in\mathrm{GLint}_m(O)$ with

$$
\operatorname{diag}(d')=U\operatorname{diag}(\varpi^{a_i}).
$$

Apply D13 to $a$ to obtain an antitone $a'$ and $S_1,S_2\in\mathrm{GLint}_m(O)$ with

$$
\operatorname{diag}(\varpi^{a_i})
=
S_1\operatorname{diag}(\varpi^{a'_i})S_2.
$$

Taking $k_1=P_L U S_1$ and $k_2=S_2 C_L$ gives the required decomposition with exponent vector $a'$.

---

## D16. `Formalism.UG.P.cartan_mem_Ov`

Let $F$ be a number field and let $v$ be a height-one spectrum of the ring of integers of $F$. For every $x$ in the adic completion $F_v$,

$$
x\in Ov(F,v)
\quad\Longleftrightarrow\quad
Valued.v(x)\le 1.
$$

Proof: this is immediate from the definition of `Ov` as the subring underlying the adic-completion integer ring, together with the standard membership characterization for the adic completion integers.

---

## D17. `Formalism.UG.P.cartan_unif_ne_zero`

Let $F,v$ be as in D16. Let $\varpi\in F_v$. If $\varpi$ is a uniformizer in the sense of `IsUnifV F v`, then $\varpi\ne 0$.

Proof: suppose $\varpi=0$. Then $Valued.v(\varpi)=0$. But the defining equality of `IsUnifV` says that the valuation of $\varpi$ is the element corresponding to $-1$ in the multiplicative integers inside the value group with zero. This element is not zero, contradiction.

---

## D18. `Formalism.UG.P.cartan_unif_lt_one`

Let $F,v$ be as in D16 and let $\varpi\in F_v$. If $\varpi$ is a uniformizer in the sense of `IsUnifV F v`, then

$$
Valued.v(\varpi)<1.
$$

Proof: unfold the definition of `IsUnifV`. The valuation of $\varpi$ is the element corresponding to the multiplicative integer $-1$ inside the value group with zero. The value $1$ corresponds to the multiplicative integer $0$. Since $-1<0$ in the ordered group, the corresponding value is $<1$.

---

## D19. `Formalism.UG.P.cartan_val_pow`

Let $F,v$ be as in D16, let $\varpi\in F_v$ be a uniformizer in the sense of `IsUnifV F v`, and let $x\in F_v$ with $x\ne 0$. Then there exists $k\in\mathbb Z$ such that

$$
Valued.v(x)=Valued.v(\varpi)^k.
$$

Proof: since $x\ne 0$, its valuation is nonzero, so it is of the form $c^g$ for some element $g$ of the multiplicative integer value group. The uniformizer valuation is $c^{-1}$. Taking $k=-\operatorname{toAdd}(g)$ gives the desired integer power.

---

## D20. `Formalism.UG.P.cartan_decomposition_holds`

This theorem asserts the proposition `Formalism.UG.CartanDecomp`.

Proof: to prove `Formalism.UG.CartanDecomp`, take a number field $F$, a height-one spectrum $v$, a natural number $n$, a uniformizer $\varpi$, the hypothesis $\varpi\in Ov(F,v)$, the hypothesis `IsUnifV F v \varpi`, and an arbitrary $g\in\mathrm{GL}_n(F_v)$. The membership hypothesis $\varpi\in Ov(F,v)$ is not used. Apply the reference result `Formalism.UG.P.glint_exists_denom` to the adic-completion integer valuation subring and to $g$, obtaining a nonzero $c$ such that $c\cdot g$ has entries in the adic-completion integer subring; only the first matrix condition is needed. The adic-completion integer subring is a principal ideal ring, and it agrees with `Ov F v`. Apply D15 with $O=Ov(F,v)$, $val=Valued.v$, and the characterization of $Ov$ from D16. The uniformizer is nonzero by D17, and the integer-power valuation property is D19. The range condition is supplied by the choice of $c$. The conclusion is exactly the required Cartan decomposition.

---

## D21. `Formalism.UG.P.cartan_decomposition_unique_holds`

This theorem asserts the proposition `Formalism.UG.CartanUnique`.

Proof: to prove `Formalism.UG.CartanUnique`, take the data and hypotheses appearing in that proposition: a number field $F$, a height-one spectrum $v$, a natural number $n$, a uniformizer $\varpi$, the membership hypothesis $\varpi\in Ov(F,v)$, the hypothesis `IsUnifV F v \varpi`, antitone exponent vectors $a,a'$, and matrices $k_1,k_2\in\mathrm{GLint}_n(Ov(F,v))$. Assume

$$
k_1\operatorname{diag}(\varpi^{a_i})k_2
=
\operatorname{diag}(\varpi^{a'_i}).
$$

The membership hypothesis $\varpi\in Ov(F,v)$ is not used. Apply D10 with $O=Ov(F,v)$ and $val=Valued.v$, using D16 for the characterization $O=\{x: val(x)\le 1\}$. The uniformizer is nonzero by D17 and has valuation $<1$ by D18. D10 then gives $a=a'$, which is precisely the required uniqueness statement.
