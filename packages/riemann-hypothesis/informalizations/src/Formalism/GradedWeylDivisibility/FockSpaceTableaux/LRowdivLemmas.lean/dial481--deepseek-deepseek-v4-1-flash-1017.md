---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LRowdivLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $R$ be a commutative ring, let $r,n$ be natural numbers, and let $P=R[x_{i,j}:0\le i<r,\ 0\le j<n]$ be the polynomial ring in variables $x_{i,j}$ indexed by pairs $(i,j)$ with $0\le i<r$ and $0\le j<n$. For row indices $a,b$ and a natural number $k$, the row-division operation $D_{a,b,k}:P\to P$ is defined by taking the $k$-th coefficient of the row-generating univariate polynomial attached to a polynomial $f\in P$:
\[
D_{a,b,k}(f)=[t^k]\,G_{a,b}(f).
\]
Here $G_{a,b}:P\to P[t]$ is the $R$-algebra homomorphism sending $x_{i,j}$ to $x_{b,j}+t\,x_{a,j}$ when $i=b$ and to $x_{i,j}$ when $i\ne b$, viewed as a univariate polynomial in $t$ with coefficients in $P$. For a word $w$ in triples $(a,b,k)$, the word-application operation $A_w:P\to P$ is the right fold determined by
\[
A_{\varnothing}(f)=f,\qquad
A_{(a,b,k)::w}(f)=D_{a,b,k}(A_w(f)).
\]
Thus the first entry of the word is applied last, after the rest of the word has been applied to $f$.

The main point of the module is that each row-division operation is additive and $R$-homogeneous, hence is an $R$-linear endomorphism of $P$, and that word application satisfies the expected empty-word and cons-word recursion.

<!-- lean: Formalism.GradedWeylDivisibility.rowDiv_add -->
**Lemma 1 (Additivity of row division).** Let $a,b$ be row indices, let $k$ be a natural number, and let $f,g\in P$. Then
\[
D_{a,b,k}(f+g)=D_{a,b,k}(f)+D_{a,b,k}(g).
\]

Indeed, the row-generating construction is additive in its polynomial argument, so $G_{a,b}(f+g)=G_{a,b}(f)+G_{a,b}(g)$. Coefficient extraction from univariate polynomials is additive, hence the displayed identity follows.

<!-- lean: Formalism.GradedWeylDivisibility.rowDiv_smul -->
**Lemma 2 ($R$-homogeneity of row division).** Let $a,b$ be row indices, let $k$ be a natural number, let $c\in R$, and let $f\in P$. Then
\[
D_{a,b,k}(c\cdot f)=c\cdot D_{a,b,k}(f).
\]

The row-generating construction is $R$-linear in its polynomial argument, so $G_{a,b}(c\cdot f)=c\cdot G_{a,b}(f)$. Coefficient extraction is $R$-linear as well, which gives the identity. The commutative-ring hypothesis supplies the usual $R$-module structure on $P$ used here.

<!-- lean: Formalism.GradedWeylDivisibility.rowDivL -->
**Definition 3 (Row-division linear operator).** For fixed row indices $a,b$ and a natural number $k$, define $L_{a,b,k}:P\to P$ by
\[
L_{a,b,k}(f)=D_{a,b,k}(f).
\]
By Lemmas 1 and 2, $L_{a,b,k}$ is an $R$-linear endomorphism of $P$.

<!-- lean: Formalism.GradedWeylDivisibility.rowDivL_apply -->
**Lemma 4 (Evaluation of the row-division operator).** For every $f\in P$,
\[
L_{a,b,k}(f)=D_{a,b,k}(f).
\]
This is immediate from the definition of $L_{a,b,k}$: its underlying function is exactly $D_{a,b,k}$.

<!-- lean: Formalism.GradedWeylDivisibility.applyWord_nil -->
**Lemma 5 (Empty word).** For every $f\in P$,
\[
A_{\varnothing}(f)=f.
\]
This is the defining value of the right fold over the empty word.

<!-- lean: Formalism.GradedWeylDivisibility.applyWord_cons -->
**Lemma 6 (Cons rule for word application).** Let $u=(a,b,k)$ be a triple consisting of two row indices and a natural number, let $w$ be a word of such triples, and let $f\in P$. Then
\[
A_{u::w}(f)=D_{a,b,k}\bigl(A_w(f)\bigr).
\]
Equivalently, applying the word with head $u$ and tail $w$ first applies the tail word $w$ to $f$, and then applies the row-division operation corresponding to $u$ to the result. This is exactly the defining recursion for the right fold.
