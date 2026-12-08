---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/ExistsCuspidalListHarishChandraPairingNeZero.lean"
declarations: ["GlobalTheory.GLq.SuppCusp.ip_add_left", "GlobalTheory.GLq.SuppCusp.irr_char", "GlobalTheory.GLq.SuppCusp.char_class", "GlobalTheory.GLq.SuppCusp.ip_irr_char_nat", "GlobalTheory.GLq.SuppCusp.ip_prod_single", "GlobalTheory.GLq.SuppCusp.ip_prod_list", "GlobalTheory.GLq.SuppCusp.sum_nat_ne_zero", "GlobalTheory.GLq.SuppCusp.degL_append", "GlobalTheory.GLq.SuppCusp.class_hcL", "GlobalTheory.GLq.SuppCusp.char_hcL", "GlobalTheory.GLq.SuppCusp.exists_cusp_list"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5e5743bd4bfca952844cb850877b7885ed3766071f1cbd8aa42146a0c76ddfcf", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 2, "verified": 11, "wrong": 0}
---

# Setting

The module is a noncomputable section using classical logic. It lives in the namespace `GlobalTheory.GLq.SuppCusp` and opens `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`. No new definitions, structures, classes, or instances are introduced; the module contains only the thirteen theorems listed below.

All ambient types $G,H$ are in `Type` (not in an arbitrary universe). The main ambient assumptions are:

- In the first group of theorems, $G$ is a finite group, with $G : \mathrm{Type}$, `[Group G]`, and `[Fintype G]`.
- In the product theorems, $G$ and $H$ are finite groups, with $G,H : \mathrm{Type}$, group and fintype instances on both.
- In the later list and cusp theorems, $g : \mathbb N$ is a natural number with `[Fact g.Prime]`, i.e. $g$ is prime.

The imported notation is as in the reference material: $\operatorname{ip}$ is the normalized Hermitian inner product on complex-valued functions on a finite group,

$$
\operatorname{ip}(\alpha,\beta)
=
|G|^{-1}\sum_{x\in G}\alpha(x)\beta(x^{-1}),
$$

and `IsIrr`, `IsChar`, `IsClass`, `Gn`, `Pc`, `degL`, `hc`, `hcL`, `res`, and `IsCusp` have the meanings stated in the reference material. The group $\operatorname{Gn} g n$ is the finite group of $n\times n$ invertible matrices over $\mathbb Z/g\mathbb Z$, and $\operatorname{Pc} g$ is the sigma type of pairs consisting of a natural degree and a complex-valued function on the corresponding $\operatorname{Gn} g d$.

## D1. `GlobalTheory.GLq.SuppCusp.ip_add_left`

Let $G$ be a finite group, and let $u,v,w:G\to\mathbb C$. Then

$$
\operatorname{ip}(u+v,w)=\operatorname{ip}(u,w)+\operatorname{ip}(v,w),
$$

where $u+v$ denotes the pointwise sum of functions.

Proof: Unfold the definition of $\operatorname{ip}$. The summand for $x$ is

$$
(u(x)+v(x))w(x^{-1})
=
u(x)w(x^{-1})+v(x)w(x^{-1}),
$$

so the finite sum splits by additivity of sums. The common factor $|G|^{-1}$ is then factored out using ring distributivity. No earlier named result from this module is used.

## D2. `GlobalTheory.GLq.SuppCusp.ip_add_right`

Let $G$ be a finite group, and let $u,v,w:G\to\mathbb C$. Then

$$
\operatorname{ip}(u,v+w)=\operatorname{ip}(u,v)+\operatorname{ip}(u,w),
$$

where $v+w$ denotes the pointwise sum of functions.

Proof: Again unfold the definition of $\operatorname{ip}$. The summand is

$$
u(x)(v(x^{-1})+w(x^{-1}))
=
u(x)v(x^{-1})+u(x)w(x^{-1}),
$$

and the finite sum splits. Factoring out $|G|^{-1}$ gives the stated equality. No earlier named result from this module is used.

## D3. `GlobalTheory.GLq.SuppCusp.irr_char`

Let $G$ be a finite group, and let $\chi:G\to\mathbb C$. If $\chi$ is irreducible in the sense of `GlobalTheory.GLq.IsIrr`, then $\chi$ is a character in the sense of `GlobalTheory.GLq.IsChar`.

Proof: The hypothesis `IsIrr χ` gives a finite-dimensional complex representation $V$ of $G$ together with the assertion that $V$ is simple and that the character of $V$ is $\chi$. The same representation $V$, forgetting the simplicity assertion, witnesses `IsChar χ`. This uses only the definitions of `IsIrr` and `IsChar`.

## D4. `GlobalTheory.GLq.SuppCusp.char_class`

Let $G$ be a finite group, and let $\chi:G\to\mathbb C$. If $\chi$ is a character, then $\chi$ is a class function.

Proof: This is obtained directly from the part of
`GlobalTheory.T.character_decomposition_and_classFunction_expansion`
which states that every character is a class function. Applying that theorem to $G$ and $\chi$, and then using the hypothesis `IsChar χ`, gives `IsClass χ`.

## D5. `GlobalTheory.GLq.SuppCusp.ip_irr_char_nat`

Let $G$ be a finite group, let $\alpha,A:G\to\mathbb C$, suppose $\alpha$ is irreducible, and suppose $A$ is a character. Then there exists a natural number $c$ such that

$$
\operatorname{ip}(\alpha,A)=(c:\mathbb C).
$$

Proof: Use the character decomposition part of
`GlobalTheory.T.character_decomposition_and_classFunction_expansion`
to write $A$ as a finite sum of irreducible characters, say a list $L$ with $A=\sum_{\rho\in L}\rho$. Induct on this list.

- For the empty list, $A=0$, and $\operatorname{ip}(\alpha,0)=0$, so take $c=0$.
- For a list with head $\rho$ and tail $L$, the induction hypothesis gives $c$ with
  $\operatorname{ip}(\alpha,\sum_{\rho'\in L}\rho')=(c:\mathbb C)$.
  The orthogonality statement in
  `GlobalTheory.T.centralIdempotentOfIrrCharacter_orthogonal_central`
  gives
  

$$
\operatorname{ip}(\alpha,\rho)=
  \begin{cases}
  1,&\alpha=\rho,\\
  0,&\alpha\ne \rho.
  \end{cases}
$$

  Additivity in the second argument, namely D2
  `GlobalTheory.GLq.SuppCusp.ip_add_right`, gives
  

$$
\operatorname{ip}\left(\alpha,\rho+\sum_{\rho'\in L}\rho'\right)
  =
  \operatorname{ip}(\alpha,\rho)
  +
  \operatorname{ip}\left(\alpha,\sum_{\rho'\in L}\rho'\right),
$$

  which is a natural number, namely $(\text{if }\alpha=\rho\text{ then }1\text{ else }0)+c$.

Thus the desired natural number exists.

## D6. `GlobalTheory.GLq.SuppCusp.ip_prod_single`

Let $G$ and $H$ be finite groups, and let $\alpha,A:G\to\mathbb C$ and $\beta,B:H\to\mathbb C$. Then

$$
\operatorname{ip}\bigl((x,y)\mapsto \alpha(x)\beta(y),\ (x,y)\mapsto A(x)B(y)\bigr)
=
\operatorname{ip}(\alpha,A)\,\operatorname{ip}(\beta,B),
$$

where the left-hand inner product is taken on the finite product group $G\times H$.

Proof: Unfold $\operatorname{ip}$. Use $|G\times H|=|G|\,|H|$ and separate the sum over the product group into a double sum. For fixed $x\in G$ and $y\in H$, the summand

$$
\alpha(x)\beta(y)A(x^{-1})B(y^{-1})
$$

is rearranged as

$$
\bigl(\alpha(x)A(x^{-1})\bigr)\bigl(\beta(y)B(y^{-1})\bigr).
$$

Then the double sum factors as a product of the two one-variable sums. Finally use $(|G||H|)^{-1}=|G|^{-1}|H|^{-1}$. The proof uses standard facts about cardinalities and sums over product types.

## D7. `GlobalTheory.GLq.SuppCusp.ip_prod_list`

Let $G$ and $H$ be finite groups, let $R$ be a list of pairs

$$
R=[(\alpha_i,\beta_i)]_i,
$$

where each $\alpha_i:G\to\mathbb C$ and each $\beta_i:H\to\mathbb C$, and let $A:G\to\mathbb C$, $B:H\to\mathbb C$. Then

$$
\operatorname{ip}\left(
(x,y)\mapsto \sum_{(\alpha,\beta)\in R}\alpha(x)\beta(y),
\ (x,y)\mapsto A(x)B(y)
\right)
=
\sum_{(\alpha,\beta)\in R}
\operatorname{ip}(\alpha,A)\operatorname{ip}(\beta,B).
$$

Here both sides are complex numbers.

Proof: Induct on the list $R$.

- For the empty list, both sides are $0$.
- For a cons with head $k=(\alpha,\beta)$ and tail $R$, use D1
  `GlobalTheory.GLq.SuppCusp.ip_add_left` to split the inner product of the sum
  

$$
\alpha(x)\beta(y)+\sum_{k'\in R}k'_1(x)k'_2(y)
$$

  into the inner product of the head term plus the inner product of the tail sum. The induction hypothesis rewrites the tail contribution. Finally D6
  `GlobalTheory.GLq.SuppCusp.ip_prod_single` computes the head contribution as
  $\operatorname{ip}(\alpha,A)\operatorname{ip}(\beta,B)$.

## D8. `GlobalTheory.GLq.SuppCusp.sum_nat_ne_zero`

Let $G,H$ be finite groups, let $R$ be a list of pairs of functions
$(\alpha_i,\beta_i)$ with $\alpha_i:G\to\mathbb C$ and $\beta_i:H\to\mathbb C$. Assume every pair in $R$ consists of irreducible characters:

$$
\forall k\in R,\quad \operatorname{IsIrr}(k_1)\land \operatorname{IsIrr}(k_2).
$$

Let $A:G\to\mathbb C$ and $B:H\to\mathbb C$ be characters. Then there exists a natural number $N$ such that

$$
\sum_{k\in R}\operatorname{ip}(k_1,A)\operatorname{ip}(k_2,B)=(N:\mathbb C),
$$

and, moreover, if there exists $k\in R$ such that

$$
\operatorname{ip}(k_1,A)\ne 0
\quad\text{and}\quad
\operatorname{ip}(k_2,B)\ne 0,
$$

then $N\ne 0$ as a natural number.

Proof: Induct on $R$.

- For the empty list, take $N=0$. The sum is $0$, and the nonvanishing condition is vacuous.
- For a cons with head $k=(\alpha,\beta)$ and tail $R$, the induction hypothesis gives a natural number $N$ for the tail. Apply D5
  `GlobalTheory.GLq.SuppCusp.ip_irr_char_nat` twice: first to the irreducible $\alpha$ and the character $A$, obtaining $c\in\mathbb N$ with
  $\operatorname{ip}(\alpha,A)=(c:\mathbb C)$, and second to the irreducible $\beta$ and the character $B$, obtaining $d\in\mathbb N$ with
  $\operatorname{ip}(\beta,B)=(d:\mathbb C)$.
  Take the new natural number to be $c d+N$. The equality follows by splitting the sum over the cons and substituting the two expressions.
  For the nonvanishing assertion, if a witness lies in the head, then $c\ne0$ and $d\ne0$, so $c d\ne0$, hence $c d+N\ne0$. If a witness lies in the tail, the induction hypothesis gives $N\ne0$, hence again $c d+N\ne0$.

## D9. `GlobalTheory.GLq.SuppCusp.degL_append`

Let $g$ be prime and let $L_1,L_2$ be lists of elements of $\operatorname{Pc} g$. Then

$$
\operatorname{degL}(L_1\mathbin{+\!+}L_2)
=
\operatorname{degL}(L_1)+\operatorname{degL}(L_2).
$$

Proof: Unfold `degL` as the sum of the first components of the list. The map over an appended list is the append of the two mapped lists, and the sum of an appended list is the sum of the two sums. The proof uses `List.map_append` and `List.sum_append`.

## D10. `GlobalTheory.GLq.SuppCusp.class_hcL`

Let $g$ be prime, let $L$ be a list of elements of $\operatorname{Pc} g$, and assume that every second component in $L$ is a character:

$$
\forall p\in L,\quad \operatorname{IsChar}(p_2).
$$

Then

$$
\operatorname{IsClass}\bigl(\operatorname{hcL} L (\operatorname{degL} L)\bigr).
$$

Proof: Apply
`GlobalTheory.T.harishChandraProductList_isCharacter_and_perm_invariant`
to $L,L$ with total degree $\operatorname{degL} L$. The reflexive degree equality and the character hypothesis are exactly what this theorem needs. Its first conclusion gives

$$
\operatorname{IsChar}\bigl(\operatorname{hcL} L(\operatorname{degL} L)\bigr).
$$

Then D4 `GlobalTheory.GLq.SuppCusp.char_class` converts this character into a class function.

## D11. `GlobalTheory.GLq.SuppCusp.char_hcL`

Let $g$ be prime, let $L$ be a list of elements of $\operatorname{Pc} g$, and assume

$$
\forall p\in L,\quad \operatorname{IsChar}(p_2).
$$

Then

$$
\operatorname{IsChar}\bigl(\operatorname{hcL} L(\operatorname{degL} L)\bigr).
$$

Proof: This is the first conclusion of
`GlobalTheory.T.harishChandraProductList_isCharacter_and_perm_invariant`
applied to $L,L$ with total degree $\operatorname{degL} L$, using the reflexive degree equality and the given character hypothesis.

## D12. `GlobalTheory.GLq.SuppCusp.hcL_append`

Let $g$ be prime, let $L_1,L_2$ be lists of elements of $\operatorname{Pc} g$, let $n\in\mathbb N$, and assume:

1. every second component in the concatenated list is a character:
   

$$
\forall p\in L_1\mathbin{+\!+}L_2,\quad \operatorname{IsChar}(p_2);
$$

2. the total degree is the sum of the two degrees:
   

$$
n=\operatorname{degL}(L_1)+\operatorname{degL}(L_2).
$$

Then

$$
\operatorname{hcL}(L_1\mathbin{+\!+}L_2,n)
=
\operatorname{hc}
\bigl(
\operatorname{degL} L_1,
\operatorname{degL} L_2,
\operatorname{hcL}(L_1,\operatorname{degL} L_1),
\operatorname{hcL}(L_2,\operatorname{degL} L_2),
n
\bigr).
$$

Here the right-hand side is the Harish-Chandra induction product `hc` of the two list-products, at total degree $n$.

Proof: Induct on $L_1$, generalizing $n$.

- If $L_1$ is empty, then the degree equality becomes $n=\operatorname{degL} L_2$. The list-product on the left is just `hcL L₂ n`, and the list-product of the empty list at degree $0$ is the constant function $1$. The equality is therefore the left identity component of
  `GlobalTheory.T.harishChandraInductionExteriorProduct_assoc_comm`,
  applied with first degree $0$, second degree $\operatorname{degL} L_2$, function `hcL L₂`, and constant functions $1$. The needed class hypotheses come from D10 for $L_2$ and from the constant functions being class functions.
- If $L_1=p::L_1'$, write $d=p_1$, $d_1=\operatorname{degL}L_1'$, and $d_2=\operatorname{degL}L_2$. The hypothesis on the concatenated list gives that $p_2$, all entries of $L_1'$, all entries of $L_2$, and all entries of $L_1'++L_2$ have character second components. Use the imported identity `GlobalTheory.GLq.hcL_cons` to expand the list-product on the left. Use the induction hypothesis for $L_1'$, whose total degree is $\operatorname{degL}(L_1'++L_2)=d_1+d_2$ by D9, to replace `hcL (L_1'++L_2)` by the corresponding `hc` of `hcL L_1'` and `hcL L_2`. Use `GlobalTheory.GLq.hcL_cons` and D9 again to rewrite the right-hand side with degrees $d+d_1$ and $d_2$. The resulting equality is the associativity component of
  `GlobalTheory.T.harishChandraInductionExteriorProduct_assoc_comm`,
  applied to the class functions $p_2$, `hcL L_1'`, and `hcL L_2`. The class hypotheses are supplied by D4 for $p_2$ and D10 for $L_1'$ and $L_2$. The required degree condition follows from $n=d+d_1+d_2$.

## D13. `GlobalTheory.GLq.SuppCusp.exists_cusp_list`

Let $g$ be prime, let $n\in\mathbb N$, let $\chi:\operatorname{Gn} g n\to\mathbb C$, and assume $\chi$ is irreducible. Then there exists a list $L$ of elements of $\operatorname{Pc} g$ such that:

1. every second component in $L$ is cuspidal:
   

$$
\forall p\in L,\quad \operatorname{IsCusp}(p_2);
$$

2. the total degree is $n$:
   

$$
\operatorname{degL} L=n;
$$

3. the inner product of $\chi$ with the Harish-Chandra product-list character is nonzero:
   

$$
\operatorname{ip}\bigl(\chi,\operatorname{hcL} L n\bigr)\ne0.
$$

Proof: Use strong induction on $n$. Let

$$
h_{\mathrm{cls}}:\operatorname{IsClass}\chi
$$

be obtained from D3 `irr_char` and D4 `char_class`. From the orthogonality statement in
`GlobalTheory.T.centralIdempotentOfIrrCharacter_orthogonal_central`,
one has

$$
\operatorname{ip}(\chi,\chi)=1.
$$

First consider the case $n=0$. Every element of $\operatorname{Gn} g 0$ is the identity, the finite type has a single element, and hence for every $f:\operatorname{Gn} g 0\to\mathbb C$,

$$
\operatorname{ip}(\chi,f)=\chi(1)f(1).
$$

Using `GlobalTheory.GLq.hcL_nil` and the equality $\operatorname{ip}(\chi,\chi)=1$, one obtains

$$
\operatorname{ip}(\chi,\operatorname{hcL}[]\,0)\ne0.
$$

Thus the empty list works.

Now assume $n\ne0$.

If $\chi$ is cuspidal, take the singleton list

$$
L=[(n,\chi)].
$$

The first two requirements are immediate. The imported identity `GlobalTheory.GLq.hcL_cons`, together with the right identity component of
`GlobalTheory.T.harishChandraInductionExteriorProduct_assoc_comm`
(applied with first degree $n$, second degree $0$, function $\chi$, and constant function $1$), shows

$$
\operatorname{hcL}L\,n=\chi.
$$

Then

$$
\operatorname{ip}(\chi,\operatorname{hcL}L\,n)=\operatorname{ip}(\chi,\chi)=1\ne0.
$$

It remains to consider the case where $n\ne0$ and $\chi$ is not cuspidal. Since $n>0$ and $\chi$ is irreducible, the negation of the cusp condition gives some $a$ with

$$
0<a<n
\quad\text{and}\quad
\operatorname{res}(a,n-a,\chi)(1,1)\ne0.
$$

Put $b=n-a$, so $n=a+b$. Apply the second part of
`GlobalTheory.T.harishChandra_induction_character_restriction_decomp`
to $\chi$, using D3 `irr_char` to know that $\chi$ is a character. This gives a list $R$ of pairs of irreducible characters on $\operatorname{Gn} g a$ and $\operatorname{Gn} g b$ such that for all $x,y$,

$$
\operatorname{res}(a,b,\chi)(x,y)
=
\sum_{k\in R} k_1(x)k_2(y).
$$

Because the value at $(1,1)$ is nonzero, $R$ is nonempty. Choose $k\in R$. Then $k_1$ and $k_2$ are irreducible.

Apply the strong induction hypothesis to $a<n$ and the irreducible character $k_1$, obtaining a list $L_1$ of cuspidal entries with

$$
\operatorname{degL}L_1=a
\quad\text{and}\quad
\operatorname{ip}\bigl(k_1,\operatorname{hcL}L_1 a\bigr)\ne0.
$$

Apply the strong induction hypothesis to $b<n$ and the irreducible character $k_2$, obtaining a list $L_2$ of cuspidal entries with

$$
\operatorname{degL}L_2=b
\quad\text{and}\quad
\operatorname{ip}\bigl(k_2,\operatorname{hcL}L_2 b\bigr)\ne0.
$$

Let

$$
L=L_1\mathbin{+\!+}L_2.
$$

All entries of $L$ are cuspidal. By D9,

$$
\operatorname{degL}L=a+b=n.
$$

It remains to prove

$$
\operatorname{ip}\bigl(\chi,\operatorname{hcL}L n\bigr)\ne0.
$$

Every entry of $L$ is irreducible, hence a character by D3, so D11 `char_hcL` gives that both
$\operatorname{hcL}L_1 a$ and $\operatorname{hcL}L_2 b$ are characters. D12 `hcL_append`, using $n=a+b$, rewrites

$$
\operatorname{hcL}L\,n
=
\operatorname{hc}(a,b,\operatorname{hcL}L_1 a,\operatorname{hcL}L_2 b,n).
$$

By
`GlobalTheory.T.harishChandra_frobenius_reciprocity`
applied to $n=a+b$, $\chi$, and the product function

$$
(x,y)\mapsto \operatorname{hcL}L_1 a(x)\operatorname{hcL}L_2 b(y),
$$

using $h_{\mathrm{cls}}$, the inner product $\operatorname{ip}(\chi,\operatorname{hcL}L n)$ equals

$$
\operatorname{ip}\left(
(x,y)\mapsto \operatorname{res}(a,b,\chi)(x,y),
\ (x,y)\mapsto \operatorname{hcL}L_1 a(x)\operatorname{hcL}L_2 b(y)
\right).
$$

Replace the restriction by its expansion over $R$. Then D7 `ip_prod_list` gives

$$
\operatorname{ip}\bigl(\chi,\operatorname{hcL}L n\bigr)
=
\sum_{k\in R}
\operatorname{ip}(k_1,\operatorname{hcL}L_1 a)
\operatorname{ip}(k_2,\operatorname{hcL}L_2 b).
$$

Finally apply D8 `sum_nat_ne_zero` to $R$, the characters $\operatorname{hcL}L_1 a$ and $\operatorname{hcL}L_2 b$, and the irreducibility hypothesis on the two components of every element of $R$. It produces a natural number equal to the above sum, and since the chosen $k\in R$ has both inner products nonzero, that natural number is nonzero. Hence the complex sum is nonzero, so

$$
\operatorname{ip}\bigl(\chi,\operatorname{hcL}L n\bigr)\ne0.
$$

Thus $L$ satisfies all required properties.
