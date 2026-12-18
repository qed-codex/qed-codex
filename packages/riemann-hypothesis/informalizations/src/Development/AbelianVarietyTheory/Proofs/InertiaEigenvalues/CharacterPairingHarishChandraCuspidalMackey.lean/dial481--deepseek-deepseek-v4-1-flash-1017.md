---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/CharacterPairingHarishChandraCuspidalMackey.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Fix a prime $\ell$, put $\mathbb F=\mathbb Z/\ell\mathbb Z$, and for each $n\ge 0$ let

$$
\Gamma_n=\operatorname{GL}_n(\mathbb F).
$$

Thus $\Gamma_0$ is the trivial group. For a finite group $H$, define the normalized bilinear pairing of complex-valued functions $\alpha,\beta$ on $H$ by

$$
\langle \alpha,\beta\rangle_H=\frac1{|H|}\sum_{x\in H}\alpha(x)\beta(x^{-1}).
$$

This is symmetric and bilinear; for characters it agrees with the usual normalized character inner product.

An entry is a pair $(d,\chi)$ with $d\ge 0$ and $\chi:\Gamma_d\to\mathbb C$. A list $L$ of entries has degree

$$
\deg L=\sum_{(d,\chi)\in L}d.
$$

For $0\le a\le n$, let $P_{a,n-a}\le \Gamma_n$ be the standard block upper-triangular parabolic subgroup consisting of matrices $x\in\Gamma_n$ whose lower-left $(n-a)\times a$ block vanishes (i.e., $x_{i,j}=0$ for $j<a\le i<n$). For $x\in P_{a,n-a}$, write $\operatorname{tl}_a(x)\in\Gamma_a$ and $\operatorname{br}_{a,n-a}(x)\in\Gamma_{n-a}$ for its upper-left $a\times a$ and lower-right $(n-a)\times(n-a)$ diagonal blocks (extended by zero outside $n$ and mapped to $\Gamma_b$ via unit-part extraction when $b\ne n-a$). The two-block Harish-Chandra restriction of $\chi:\Gamma_n\to\mathbb C$ to $\Gamma_a\times\Gamma_{n-a}$ is
$$
\operatorname{res}_{a,n-a}(\chi)(h_1,h_2)
=
\ell^{-a(n-a)}\sum_{\substack{x\in P_{a,n-a}\\ \operatorname{tl}_a(x)=h_1,\,\operatorname{br}_{a,n-a}(x)=h_2}}\chi(x).
$$
Given $\alpha:\Gamma_a\to\mathbb C$ and $\beta:\Gamma_b\to\mathbb C$, their two-block Harish-Chandra product $\operatorname{hc}_{a,b}(\alpha,\beta):\Gamma_{a+b}\to\mathbb C$ is
$$
\operatorname{hc}_{a,b}(\alpha,\beta)(x)
=
\frac{1}{|P_{a,b}|}\sum_{\substack{y\in\Gamma_{a+b}\\ y^{-1}xy\in P_{a,b}}}
\alpha\bigl(\operatorname{tl}_a(y^{-1}xy)\bigr)\,\beta\bigl(\operatorname{br}_{a,b}(y^{-1}xy)\bigr).
$$

To each list $L$ of entries we define the iterated Harish-Chandra product $\mathcal H_L$ on $\Gamma_{\deg L}$ recursively: $\mathcal H_\varnothing$ is the constant function $1$ on $\Gamma_0$, and if $L=(d,\chi)::M$ with $e=\deg M$, then $\mathcal H_L=\operatorname{hc}_{d,e}(\chi,\mathcal H_M)$ on $\Gamma_{d+e}$.

A function $\chi$ on $\Gamma_d$ is cuspidal if $d>0$, $\chi$ is an irreducible character (the character of a simple finite-dimensional complex representation of $\Gamma_d$), and for every $0<a<d$ the Harish-Chandra restriction satisfies $\operatorname{res}_{a,d-a}(\chi)(1,1)=0$.

The main result is an orthogonality theorem for the Harish-Chandra products $\mathcal H_L$ of lists of cuspidal entries: two products have pairing zero unless the lists differ by a permutation, and a self-pairing is normalized to $1$ when the list has no repeated entries. The proof reduces the pairing by Harish-Chandra reciprocity to a sum over subsets of indices, evaluates the singleton contributions by irreducible character orthogonality, and uses induction on the list.

## Pairing properties

<!-- lean: GlobalTheory.GLq.IpCuspProd.ip_comm -->
**Lemma 1 (Symmetry).** For every finite group $H$ and complex-valued functions $\alpha,\beta$ on $H$,

$$
\langle \alpha,\beta\rangle_H=\langle \beta,\alpha\rangle_H.
$$

Indeed, substituting $x\mapsto x^{-1}$ and using commutativity of multiplication in $\mathbb C$ gives the equality.

<!-- lean: GlobalTheory.GLq.IpCuspProd.ip_prod -->
**Lemma 2 (Product factorization).** Let $H,J$ be finite groups, let $A,C:H\to\mathbb C$ and $B,D:J\to\mathbb C$. Define functions on $H\times J$ by $(A\otimes B)(h,j)=A(h)B(j)$ and $(C\otimes D)(h,j)=C(h)D(j)$. Then

$$
\langle A\otimes B,C\otimes D\rangle_{H\times J}
=
\langle A,C\rangle_H\,\langle B,D\rangle_J.
$$

This follows from $|H\times J|=|H||J|$, componentwise inversion in the product, and separation of the double sum.

<!-- lean: GlobalTheory.GLq.IpCuspProd.ip_sum_left -->
**Lemma 3 (Additivity in the first variable).** For a finite group $H$, a finite index set $S$, functions $\alpha_i:H\to\mathbb C$ for $i\in S$, and a function $\beta:H\to\mathbb C$,

$$
\left\langle \sum_{i\in S}\alpha_i,\beta\right\rangle_H
=
\sum_{i\in S}\langle \alpha_i,\beta\rangle_H.
$$

This is immediate from exchanging the finite sum over $S$ with the sum over $H$.

## Characters and cuspidal functions

<!-- lean: GlobalTheory.GLq.IpCuspProd.isClass_of_isChar -->
**Lemma 4 (Characters are class functions).** If $\chi$ is the character of a finite-dimensional complex representation of a group $H$, then

$$
\chi(yxy^{-1})=\chi(x)
$$

for all $x,y\in H$. This is the invariance of trace under conjugation.

<!-- lean: GlobalTheory.GLq.IpCuspProd.isChar_of_isCusp -->
**Lemma 5 (Cuspidal functions are characters).** If $\chi$ is cuspidal on $\Gamma_d$, then $\chi$ is a character of a finite-dimensional complex representation. This is part of the definition of cuspidality, which includes irreducibility of $\chi$.

## Degrees and sublists

<!-- lean: GlobalTheory.GLq.IpCuspProd.degL_cons -->
**Lemma 6 (Degree of a cons).** For an entry $(d,\chi)$ and a list $L$,

$$
\deg((d,\chi)::L)=d+\deg L.
$$

This is immediate from the definition.

<!-- lean: GlobalTheory.GLq.IpCuspProd.degL_append -->
**Lemma 7 (Degree of an append).** For lists $L,M$,

$$
\deg(L{+}\!{+}M)=\deg L+\deg M.
$$

Again this is immediate from the definition.

<!-- lean: GlobalTheory.GLq.IpCuspProd.degL_perm -->
**Lemma 8 (Degree under permutation).** If $L$ and $M$ are permutations of one another, then $\deg L=\deg M$. The degree is the sum of the first components over the underlying multiset.

<!-- lean: GlobalTheory.GLq.IpCuspProd.degL_pos -->
**Lemma 9 (Positive degree).** If $L$ is nonempty and every entry of $L$ is cuspidal, then $\deg L>0$. Indeed, the first entry is $(d,\chi)$ with $d>0$, and all remaining degrees are nonnegative.

<!-- lean: GlobalTheory.GLq.IpCuspProd.degL_sort -->
**Lemma 10 (Degree of a sorted sublist).** Let $L$ be a list of length $m$, and let $I\subseteq\{0,\dots,m-1\}$. Let $L_I$ be the sublist of entries of $L$ indexed by $I$, taken in increasing index order. If $L_i=(d_i,\chi_i)$, then

$$
\deg L_I=\sum_{i\in I}d_i.
$$

This follows because sorting and mapping preserve exactly the first components indexed by $I$.

<!-- lean: GlobalTheory.GLq.IpCuspProd.perm_split -->
**Lemma 11 (Splitting by a subset).** With $L$ and $I$ as above, let $I^c$ be the complement of $I$ in the index set. Then

$$
L_I{+}\!{+}L_{I^c}
$$

is a permutation of $L$. The two sorted sublists together contain every position of $L$ exactly once.

<!-- lean: GlobalTheory.GLq.IpCuspProd.mem_sort_map -->
**Lemma 12 (Membership in a sorted sublist).** If an entry $p$ occurs in $L_I$, then $p$ occurs in $L$. Every element of $L_I$ is some entry $L_i$ of $L$.

## Elementary values of Harish-Chandra products

<!-- lean: GlobalTheory.GLq.IpCuspProd.ip_triv -->
**Lemma 13 (Trivial product).** On the trivial group $\Gamma_0$, the empty Harish-Chandra product satisfies

$$
\langle \mathcal H_\varnothing,\mathcal H_\varnothing\rangle_{\Gamma_0}=1.
$$

Indeed, $\mathcal H_\varnothing$ is the constant function $1$ and $\Gamma_0$ has one element.

<!-- lean: GlobalTheory.GLq.IpCuspProd.hcL_single -->
**Lemma 14 (Singleton product).** Let $\chi$ be a class function on $\Gamma_d$. Then

$$
\mathcal H_{[(d,\chi)]}=\chi
$$

on $\Gamma_d$. The Harish-Chandra construction with trivial tail averages $\chi$ over conjugates; the class-function hypothesis makes every summand equal to $\chi(x)$.

<!-- lean: GlobalTheory.GLq.IpCuspProd.ip_long_cusp -->
**Lemma 15 (Long cuspidal product).** Let $\psi$ be cuspidal on $\Gamma_a$. Let $K$ be a list of entries with length at least $2$, degree $a$, and all entries cuspidal. Then

$$
\langle \mathcal H_K,\psi\rangle_{\Gamma_a}=0.
$$

Write $K=(d,\chi)::M$. Since $M$ is nonempty and all its entries are cuspidal, $e=\deg M>0$, and also $d>0$ with $d+e=a$. By symmetry of the pairing, $\langle \mathcal H_K,\psi\rangle_{\Gamma_a}=\langle \psi,\mathcal H_K\rangle_{\Gamma_a}$. Since $\psi$ is cuspidal, it is a class function, so Harish-Chandra reciprocity gives

$$
\langle \psi,\mathcal H_{(d,\chi)::M}\rangle_{\Gamma_{d+e}}
=
\langle \operatorname{res}_{d,e}(\psi),\,\chi\otimes \mathcal H_M\rangle_{\Gamma_d\times \Gamma_e},
$$

where $\operatorname{res}_{d,e}(\psi)$ is the two-block Harish-Chandra restriction of $\psi$ to $\Gamma_d\times \Gamma_e$. Because $\psi$ is cuspidal and $0<d<a$ with $a-d=e$, the two-block restriction $\operatorname{res}_{d,e}(\psi)$ vanishes identically on $\Gamma_d\times \Gamma_e$, so the inner product over $\Gamma_d\times \Gamma_e$ is $0$.

<!-- lean: GlobalTheory.GLq.IpCuspProd.ip_single_cusp -->
**Lemma 16 (Singleton cuspidal pairing).** Let $\psi$ be cuspidal on $\Gamma_a$. Let $p=(d,\chi)$ with $\chi$ cuspidal and $d=a$. Then

$$
\langle \mathcal H_{[p]},\psi\rangle_{\Gamma_a}
=
\begin{cases}
1,& p=(a,\psi),\\
0,& p\ne (a,\psi).
\end{cases}
$$

By Lemma 14, $\mathcal H_{[p]}=\chi$. Since $\chi$ and $\psi$ are irreducible characters, character orthogonality gives $\langle \chi,\psi\rangle_{\Gamma_a}=1$ if $\chi=\psi$ and $0$ otherwise. Because $d=a$, this is exactly the stated indicator.

<!-- lean: GlobalTheory.GLq.IpCuspProd.ip_sub_cusp -->
**Lemma 17 (Sublist cuspidal pairing).** Let $L$ be a list all of whose entries are cuspidal. Let $\psi$ be cuspidal on $\Gamma_a$, and let $I$ be a subset of the index set of $L$ such that

$$
\sum_{i\in I} d_i=a,
$$

where $L_i=(d_i,\chi_i)$. Then

$$
\langle \mathcal H_{L_I},\psi\rangle_{\Gamma_a}
=
\begin{cases}
1,& \text{if }I=\{i\}\text{ and }L_i=(a,\psi),\\
0,& \text{otherwise}.
\end{cases}
$$

If $|I|\ge 2$, then $L_I$ has length at least $2$, degree $a$, and all entries cuspidal, so Lemma 15 gives zero. If $|I|=0$, then $a=0$, contradicting cuspidality of $\psi$, so this case cannot occur. If $|I|=1$, say $I=\{i\}$, then $L_I=[L_i]$ and the degree condition forces the first component of $L_i$ to be $a$; Lemma 16 gives the stated indicator.

## Orthogonality

<!-- lean: GlobalTheory.GLq.IpCuspProd.eq_nil_of_degL -->
**Lemma 18 (Degree-zero emptiness).** If $L$ is a list of cuspidal entries and $\deg L=0$, then $L$ is empty. If $L=(d,\chi)::M$, cuspidality gives $d>0$, so $\deg L=d+\deg M\ge d>0$, contradicting $\deg L=0$.

<!-- lean: GlobalTheory.GLq.IpCuspProd.finiteRing_sq_sub_mul_sq_eq_of_card -->
**Theorem 19 (Orthogonality for two cuspidal lists).** Let $L$ and $L'$ be lists of cuspidal entries with

$$
\deg L=\deg L'=n.
$$

Then:
1. If $L$ is not a permutation of $L'$, then

$$
\langle \mathcal H_L,\mathcal H_{L'}\rangle_{\Gamma_n}=0.
$$

2. If $L$ is a permutation of $L'$ and $L$ has no repeated entries, then

$$
\langle \mathcal H_L,\mathcal H_{L'}\rangle_{\Gamma_n}=1.
$$

The proof is by induction on $L'$. The base case $L'=\varnothing$ follows from Lemma 18: a cuspidal list of degree $0$ is empty, and Lemma 13 gives the self-pairing $1$.

For the induction step, write $L'=(a,\psi)::M$, and put $e=\deg M$. Since all entries of $L$ are cuspidal, $\mathcal H_L$ is a character, hence a class function. Harish-Chandra reciprocity and the restriction formula for a cuspidal product give the finite sum

$$
\langle \mathcal H_L,\mathcal H_{L'}\rangle_{\Gamma_{a+e}}
=
\sum_{\substack{I\subseteq\{0,\dots,|L|-1\}\\ \sum_{i\in I}d_i=a}}
\langle \mathcal H_{L_I},\psi\rangle_{\Gamma_a}
\langle \mathcal H_{L_{I^c}},\mathcal H_M\rangle_{\Gamma_e}.
$$

Here $L_I$ denotes the sorted sublist indexed by $I$, and $I^c$ is its complement.

If $L$ is not a permutation of $L'$, consider any summand. By Lemma 17 the first factor is zero unless $I=\{i\}$ and $L_i=(a,\psi)$. In that exceptional case, Lemma 11 shows that $L$ is a permutation of $(a,\psi)::L_{I^c}$. If $L_{I^c}$ were a permutation of $M$, then $L$ would be a permutation of $(a,\psi)::M=L'$, contrary to hypothesis. Hence the induction hypothesis gives that the second factor is zero. Thus every summand vanishes.

Now suppose $L$ is a permutation of $L'$ and $L$ has no repeated entries. Then $(a,\psi)$ occurs in $L$, and by uniqueness there is exactly one index $i_0$ with $L_{i_0}=(a,\psi)$. Lemma 17 shows that only the subset $I=\{i_0\}$ can contribute, and its first factor is $1$. The complement $L_{I^c}$ is a permutation of $M$ by Lemma 11 and the permutation hypothesis, and it has no repeated entries. Its degree is $e$. The induction hypothesis therefore gives that the second factor is $1$. The sum is thus $1$.

<!-- lean: GlobalTheory.GLq.IpCuspProd.ip_hcL_cusp -->
**Corollary 20 (Orthogonality and normalization).** Let $L,L'$ be lists of cuspidal entries with $\deg L=\deg L'=n$. If $L$ is not a permutation of $L'$, then

$$
\langle \mathcal H_L,\mathcal H_{L'}\rangle_{\Gamma_n}=0.
$$

If $L$ has no repeated entries, then

$$
\langle \mathcal H_L,\mathcal H_L\rangle_{\Gamma_n}=1.
$$

The first assertion is the first part of Theorem 19. The second follows by applying the second part of Theorem 19 with $L'=L$ and using the identity permutation.

## Matrix entries

<!-- lean: GlobalTheory.GLq.IpCuspProd.entN_fin' -->
**Lemma 21 (Entry extension).** Let $M$ be an $n\times n$ matrix over $\mathbb F$. Extend its entries to pairs of natural numbers by declaring the entry to be $M_{a,b}$ when $a<n$ and $b<n$, and $0$ otherwise. Then for every pair of indices $u,v\in\{0,\dots,n-1\}$, the extended entry at $(u,v)$ is exactly the matrix entry $M_{u,v}$. This is immediate because the conditions $u<n$ and $v<n$ hold.
