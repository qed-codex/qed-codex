---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/ExampleZ.lean"
declarations: ["Formalism.HermitianLatticesTheory.exampleZ_mem_one", "Formalism.HermitianLatticesTheory.exampleZ_mem_span", "Formalism.HermitianLatticesTheory.exampleZ_mem_dual", "Formalism.HermitianLatticesTheory.exampleZ_mem_locP", "Formalism.HermitianLatticesTheory.exampleZ_len_top", "Formalism.HermitianLatticesTheory.exampleZ_odd", "Formalism.HermitianLatticesTheory.exampleZ_not_mem_of_odd", "Formalism.HermitianLatticesTheory.exampleZ_two_le", "Formalism.HermitianLatticesTheory.exampleZ_inf", "Formalism.HermitianLatticesTheory.exampleZ_coatom", "Formalism.HermitianLatticesTheory.exampleZ_all", "Formalism.HermitianLatticesTheory.exampleZ_len_self", "Formalism.HermitianLatticesTheory.exampleZ"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4d3a23a58b775dd708d8382e95497f5b11cc2db311a030f0cc7ae7895593e975", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 0, "verified": 13, "wrong": 0}
---

# Setting

The module is a `noncomputable section` in the namespace `Formalism.HermitianLatticesTheory`. It contains only theorems; there are no new definitions, structures, classes, or instances. There are no ambient variables stated once for all: each theorem introduces its own parameters. The relevant base ring is $\mathbb Z$, and the relevant field is $\mathbb Q$. Write

$$
U=(1:\operatorname{Submodule}_{\mathbb Z}\mathbb Q),\qquad
L_2=\operatorname{span}_{\mathbb Z}\{2:\mathbb Q\},\qquad
L_{1/2}=\operatorname{span}_{\mathbb Z}\{1/2:\mathbb Q\}.
$$

For a prime ideal $p$ of $\mathbb Z$, write $\operatorname{loc}_2(p,L)$ for `localization₂ p L`, $\operatorname{dual}_h(L)$ for `dual h L`, $\operatorname{locLen}_p(A,B)$ for `locLen p A B`, and $\operatorname{lidx}_p(A,B)$ for `lidx p A B`. These are as in the reference material. In D5 the type $M$ is universe-polymorphic (`Type*`); all other types are concrete $\mathbb Q$ or $\mathbb Z$.

## D1. `Formalism.HermitianLatticesTheory.exampleZ_mem_one`

For every rational $x$,

$$
x\in U \iff \exists n\in\mathbb Z,\quad (n:\mathbb Q)=x.
$$

The proof rewrites membership in the unit submodule using `Submodule.mem_one` and then simplifies.

## D2. `Formalism.HermitianLatticesTheory.exampleZ_mem_span`

For rationals $c,x$,

$$
x\in \operatorname{span}_{\mathbb Z}\{c\}
\iff
\exists n\in\mathbb Z,\quad (n:\mathbb Q)\cdot c=x.
$$

The proof uses `Submodule.mem_span_singleton` and rewrites integer scalar multiplication as multiplication in $\mathbb Q$ via `zsmul_eq_mul`.

## D3. `Formalism.HermitianLatticesTheory.exampleZ_mem_dual`

Let $h$ be a star-$\mathbb Q$-linear map $\mathbb Q\to_{\star\mathbb Q}(\mathbb Q\to_{\mathbb Q}\mathbb Q)$, let $L$ be a $\mathbb Z$-submodule of $\mathbb Q$, and let $x\in\mathbb Q$. Then

$$
x\in \operatorname{dual}_h(L)
\iff
\forall y\in L,\quad h(y)(x)\in U.
$$

The proof unfolds `dual` and `Formalism.E.hdual`, then simplifies membership in an infimum, in a comap, and the scalar restriction.

## D4. `Formalism.HermitianLatticesTheory.exampleZ_mem_locP`

Let $p$ be a prime ideal of $\mathbb Z$, let $L$ be a $\mathbb Z$-submodule of $\mathbb Q$, and let $x\in\mathbb Q$. Then

$$
x\in \operatorname{loc}_2(p,L)
\iff
\exists s\in\mathbb Z,\quad s\notin p \ \text{and}\ (s:\mathbb Q)\cdot x\in L.
$$

The proof unfolds `localization₂` and `locS`, converts the scalar action to multiplication in $\mathbb Q$, and rewrites the prime complement.

## D5. `Formalism.HermitianLatticesTheory.exampleZ_len_top`

Let $M$ be any type in any universe with an additive commutative group structure and a $\mathbb Z$-module structure. Let $N$ be a $\mathbb Z$-submodule of $M$, and assume $N=\top$. Then

$$
\bigl(\operatorname{Module.length}_{\mathbb Z}(M/N)\bigr).\mathrm{toNat}=0.
$$

The proof substitutes $N=\top$, uses `Module.length_eq_zero_iff` to see that the quotient has module length zero, and then concludes by reflexivity.

## D6. `Formalism.HermitianLatticesTheory.exampleZ_odd`

For an integer $s$, if

$$
s\notin \operatorname{span}_{\mathbb Z}\{2\},
$$

then $s$ is odd. The proof rewrites membership in the principal ideal $(2)$, uses the equivalence between being even and being divisible by $2$, and applies `Int.not_even_iff_odd`.

## D7. `Formalism.HermitianLatticesTheory.exampleZ_not_mem_of_odd`

For an integer $s$, if $s$ is odd, then

$$
s\notin \operatorname{span}_{\mathbb Z}\{2\}.
$$

The proof is the converse direction of the same rewrites used in D6: principal-ideal membership, divisibility by $2$, and `Int.not_even_iff_odd`.

## D8. `Formalism.HermitianLatticesTheory.exampleZ_two_le`

The $\mathbb Z$-span of $2$ is contained in the unit submodule:

$$
L_2\le U.
$$

The proof rewrites the submodule inclusion as a singleton subset condition and then uses D1 to show that $2\in U$, with witness $2\in\mathbb Z$.

## D9. `Formalism.HermitianLatticesTheory.exampleZ_inf`

The intersection of the unit submodule and the span of $2$ equals the span of $2$:

$$
U\sqcap L_2=L_2.
$$

The proof applies `inf_of_le_right` to the inclusion $L_2\le U$ from D8.

## D10. `Formalism.HermitianLatticesTheory.exampleZ_coatom`

Let $p$ be a prime ideal of $\mathbb Z$, and assume

$$
p=\operatorname{span}_{\mathbb Z}\{2\}.
$$

Let

$$
A_p=\operatorname{loc}_2(p,U),\qquad
B_p=\operatorname{loc}_2(p,L_2),
$$

and let $\iota_p:A_p\to\mathbb Q$ be the inclusion. Then the pulled-back submodule

$$
\iota_p^{-1}(B_p)
=
B_p.\mathrm{comap}\bigl((A_p).\mathrm{subtype}\bigr)
$$

is a coatom in the lattice of $\mathbb Z$-submodules of $A_p$: it is not top, and every strictly larger submodule of $A_p$ is top.

The proof first establishes the membership description

$$
x\in \operatorname{loc}_2(p,L)
\iff
\exists s\in\mathbb Z,\quad s\text{ odd and }(s:\mathbb Q)\cdot x\in L,
$$

by combining D4 with $p=(2)$ and D6/D7.

To prove that the pulled-back submodule is not top, assume it is top. The rational $1$ lies in $A_p$ using the witness $s=1$. Hence $1\in B_p$, so by the membership description there is an odd integer $s$ with $s\cdot 1\in L_2$. By D2, $s=n\cdot 2$ for some integer $n$, contradicting that $s$ is odd.

For the coatom property, take any submodule $b$ of $A_p$ strictly larger than the pulled-back submodule, and choose $x\in b$ not in it. The membership description gives an odd integer $t$ with $t x\in U$, so by D1 there is an integer $m$ with $m=t x$. If $m$ were even, then $x$ would lie in the pulled-back submodule, so $m$ is odd. Now take arbitrary $y\in A_p$. Again write $u y=k$ with $u$ odd and $k\in\mathbb Z$. If $k$ is even, then $y$ lies in the pulled-back submodule and hence in $b$. If $k$ is odd, then $t k-u m$ is even, say $2j$. Using D2 and the odd witness $tu$, one shows $y-x$ lies in the pulled-back submodule. Since $x\in b$ and the pulled-back submodule is contained in $b$, it follows that $y\in b$. Thus $b=A_p$, so the pulled-back submodule is a coatom.

## D11. `Formalism.HermitianLatticesTheory.exampleZ_all`

Let $p$ be a prime ideal of $\mathbb Z$, and assume

$$
p=\operatorname{span}_{\mathbb Z}\{3\}.
$$

With $A_p=\operatorname{loc}_2(p,U)$ and $B_p=\operatorname{loc}_2(p,L_2)$, the pulled-back submodule

$$
\iota_p^{-1}(B_p)
=
B_p.\mathrm{comap}\bigl((A_p).\mathrm{subtype}\bigr)
$$

equals $\top$ inside $A_p$. Equivalently, every element of $A_p$ lies in $B_p$.

The proof takes $x\in A_p$. By D4, there is $s\notin p$ with $(s:\mathbb Q)x\in U$. By D1, this product is an integer $n$. Since $p=(3)$, one has $2\notin p$. Because $p$ is prime, $2s\notin p$. Then $(2s)x=2n=n\cdot 2\in L_2$ by D2, so $x\in B_p$. Hence all of $A_p$ is contained in $B_p$, so the comap is top.

## D12. `Formalism.HermitianLatticesTheory.exampleZ_len_self`

Let $p$ be a prime ideal of $\mathbb Z$, and let $B$ be a $\mathbb Z$-submodule of $\mathbb Q$. Then

$$
\operatorname{locLen}_p(B,B)=0.
$$

The proof unfolds `locLen`. The submodule

$$
(\operatorname{loc}_2(p,B)).\mathrm{comap}\bigl((\operatorname{loc}_2(p,B)).\mathrm{subtype}\bigr)
$$

is the whole of $\operatorname{loc}_2(p,B)$, by `Submodule.comap_subtype_self`. Therefore the quotient in the definition of `locLen` is trivial, and D5 gives its module length as $0$.

## D13. `Formalism.HermitianLatticesTheory.exampleZ`

The theorem proves the proposition `ExampleZ`. Explicitly, for every star-$\mathbb Q$-linear map

$$
h:\mathbb Q\to_{\star\mathbb Q}(\mathbb Q\to_{\mathbb Q}\mathbb Q)
$$

satisfying

$$
h(x)(y)=x y \qquad\text{for all }x,y\in\mathbb Q,
$$

the following seven assertions hold:

1. $U$ satisfies the lattice condition `Submodule.IsLattice ℚ U`.
2. $h$ is unimodular on $U$: `IsUnimodular h U`.
3. $h$ is integral on $L_2$: `IsIntegralLat h L_2`.
4. $\operatorname{dual}_h(L_2)=L_{1/2}$.
5. $h$ is not unimodular on $L_2$: $\neg$ `IsUnimodular h L_2`.
6. For every prime ideal $p$ of $\mathbb Z$ with $p=\operatorname{span}_{\mathbb Z}\{2\}$,
   

$$
\operatorname{lidx}_p(U,L_2)=1.
$$

7. For every prime ideal $p$ of $\mathbb Z$ with $p=\operatorname{span}_{\mathbb Z}\{3\}$,
   

$$
\operatorname{lidx}_p(U,L_2)=0.
$$

The proof proceeds as follows.

First it derives from D3 and the identity $h(x)(y)=xy$ that for every submodule $L$ and every $x\in\mathbb Q$,

$$
x\in \operatorname{dual}_h(L)
\iff
\forall y\in L,\quad y x\in U.
$$

Then it proves

$$
\operatorname{dual}_h(L_2)=L_{1/2}.
$$

For the forward inclusion, apply the membership criterion to $y=2\in L_2$; then $2x\in U$, so by D1 there is $n\in\mathbb Z$ with $n=2x$. Hence $x=n(1/2)$, and D2 gives $x\in L_{1/2}$. For the reverse inclusion, write $x=n(1/2)$ and $y=m\cdot 2$ using D2; then $yx=mn\in\mathbb Z$, so $yx\in U$ by D1.

For assertion 1, the lattice condition is proved in its two parts. The submodule $U$ is finitely generated because it is the span of the singleton $\{1\}$, using `Submodule.one_eq_span` and `Submodule.fg_span_singleton`. Its $\mathbb Q$-span is all of $\mathbb Q$, because any rational $x$ is $x\cdot 1$ with $1\in U$.

For assertion 2, show $\operatorname{dual}_h(U)=U$. If $x\in \operatorname{dual}_h(U)$, apply the membership criterion to $y=1\in U$, giving $x\in U$. Conversely, if $x\in U$, write $x=m$ with $m\in\mathbb Z$ using D1. For any $y\in U$, write $y=n$ with $n\in\mathbb Z$; then $yx=nm\in\mathbb Z$, so $yx\in U$ by D1. Hence $x\in \operatorname{dual}_h(U)$.

For assertion 3, take $x,y\in L_2$. By D2, write $x=n\cdot 2$ and $y=m\cdot 2$. Then

$$
h(x)(y)=xy=(n\cdot 2)(m\cdot 2)=2n\cdot 2m\in U
$$

by D1, so $h$ is integral on $L_2$.

Assertion 4 is exactly the equality $\operatorname{dual}_h(L_2)=L_{1/2}$ proved above.

For assertion 5, suppose $L_2$ were unimodular, so $\operatorname{dual}_h(L_2)=L_2$. By assertion 4, $L_{1/2}=L_2$, hence $1/2\in L_2$. By D2, there is $n\in\mathbb Z$ with $n\cdot 2=1/2$. Multiplying by $2$ gives $4n=1$ in $\mathbb Z$, impossible.

For assertion 6, let $p=(2)$. By D9,

$$
U\sqcap L_2=L_2.
$$

By the definition of `lidx`,

$$
\operatorname{lidx}_p(U,L_2)
=
\operatorname{locLen}_p(U,L_2)-\operatorname{locLen}_p(L_2,L_2).
$$

D12 gives $\operatorname{locLen}_p(L_2,L_2)=0$. The first term is the length of the quotient of $A_p=\operatorname{loc}_2(p,U)$ by the pulled-back submodule from D10. D10 says this pulled-back submodule is a coatom in $A_p$, so the quotient is simple, using `isSimpleModule_iff_isCoatom`. Hence its module length is $1$, using `Module.length_eq_one_iff`, and therefore $\operatorname{locLen}_p(U,L_2)=1$. Thus $\operatorname{lidx}_p(U,L_2)=1-0=1$.

For assertion 7, let $p=(3)$. Again D9 gives $U\sqcap L_2=L_2$, and D12 kills the second `locLen` term, so

$$
\operatorname{lidx}_p(U,L_2)
=
\operatorname{locLen}_p(U,L_2).
$$

The relevant quotient is now the quotient of $A_p=\operatorname{loc}_2(p,U)$ by the pulled-back submodule from D11. D11 says that pulled-back submodule is top in $A_p$, so the quotient is trivial. By D5, its module length is $0$. Hence $\operatorname{locLen}_p(U,L_2)=0$, and so $\operatorname{lidx}_p(U,L_2)=0$.
