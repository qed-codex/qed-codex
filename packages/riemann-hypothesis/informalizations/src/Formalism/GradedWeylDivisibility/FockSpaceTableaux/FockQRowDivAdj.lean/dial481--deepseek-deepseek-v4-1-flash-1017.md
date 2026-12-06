---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockQRowDivAdj.lean"
declarations: ["Formalism.GradedWeylDivisibility.lfockq_mat", "Formalism.GradedWeylDivisibility.lfockq_mat_conjTranspose", "Formalism.GradedWeylDivisibility.lfockq_eval_rowGen", "Formalism.GradedWeylDivisibility.fock_space_row_divided_adjoint"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2af4167fec00710faebcb09b4ea4789946527d96f012e41bf2e796f9d69bc30d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 3, "verified": 4, "wrong": 4}
---

# Setting

The module is written inside the namespace `Formalism.GradedWeylDivisibility`. It opens `MvPolynomial` and `Formalism.REAL`, and all declarations lie in a `noncomputable section`. No ambient variables are fixed globally.

Throughout, `C` denotes the constant-polynomial embedding `MvPolynomial.C` when it appears inside multivariate polynomial expressions, `X` denotes a polynomial variable, and `star` denotes complex conjugation. The symbols `fockF` and `fockQ` are the forms from the reference material. The only universe-polymorphic type parameter appearing is the arbitrary type `σ` in D4–D6 and D8; no type in this module is required to live only in `Type`.

---

## D1. `Formalism.GradedWeylDivisibility.lfockq_mat`

For an implicit natural number $r$, and explicit parameters $a,b:\operatorname{Fin} r$ and $t:\mathbb C$, this defines the $r\times r$ complex matrix

$$
M=\mathrm{lfockq\_mat}(a,b,t)
$$

by its entries

$$
M_{c,d}
=
(\text{if }c=d\text{ then }1\text{ else }0)
+
(\text{if }c=b\text{ and }d=a\text{ then }t\text{ else }0).
$$

Thus it is the identity matrix plus the matrix with entry $t$ in row $b$, column $a$. If both conditions hold, the two contributions add.

---

## D2. `Formalism.GradedWeylDivisibility.lfockq_mat_conjTranspose`

For an implicit $r$, and explicit $a,b:\operatorname{Fin} r$ and $t:\mathbb C$,

$$
(\mathrm{lfockq\_mat}(a,b,t))^{*}
=
\mathrm{lfockq\_mat}(b,a,\overline t),
$$

where $*$ denotes conjugate transpose.

The proof compares entries: for row $i$ and column $j$, the conjugate-transpose entry is $\overline{M_{j,i}}$. Unfolding the definition of `lfockq_mat` and using that conjugation distributes over addition reduces the claim to a case split on the equalities $i=j$ and on the conjunction $i=a$ and $j=b$. Each case is immediate, including the overlapping case where both conditions hold.

---

## D3. `Formalism.GradedWeylDivisibility.lfockq_eval_rowGen`

For implicit $r,n:\mathbb N$, and explicit $a,b:\operatorname{Fin} r$, $t:\mathbb C$, and $f:\operatorname{MvPolynomial}(\operatorname{Fin} r\times \operatorname{Fin} n,\mathbb C)$,

$$
\operatorname{Polynomial.eval}(\mathrm{C}(t))(\mathrm{rowGen}_{\mathbb C}(a,b,f))
=
\mathrm{rowAct}_{\mathbb C}(\mathrm{lfockq\_mat}(a,b,t),f).
$$

Here $\mathrm{C}(t)$ is the constant multivariate polynomial with value $t$.

The proof is by induction on the multivariate polynomial $f$, using the standard induction principle for multivariate polynomials. The constant case is immediate. The addition case uses additivity of `rowGen`, polynomial evaluation, `rowAct`, and the induction hypothesis. For the case of multiplication by a variable $X_{i,j}$, after using multiplicativity and the induction hypothesis it remains to compare the two sides on the single variable $X_{i,j}$. If $i\neq b$, both sides are just $X_{i,j}$. If $i=b$, the left side is

$$
X_{i,j} + \mathrm{C}(t)X_{a,j},
$$

and the right side is the sum over $d:\operatorname{Fin} r$ of the entries of `lfockq_mat` in row $i$, column $d$, multiplied by $X_{d,j}$. Since the matrix is the identity plus $t$ in row $b$, column $a$, this sum is again

$$
X_{i,j}+tX_{a,j}.
$$

Thus the two sides agree.

---

## D4. `Formalism.GradedWeylDivisibility.lfockq_eval_C`

Let $\sigma$ be an arbitrary type, implicit. For explicit

$$
P:\operatorname{Polynomial}(\operatorname{MvPolynomial}(\sigma,\mathbb C)),
\quad N:\mathbb N,
\quad h_N:P.\mathrm{natDegree}<N,
\quad t:\mathbb C,
$$

one has

$$
\operatorname{Polynomial.eval}(\mathrm{C}(t))(P)
=
\sum_{i\in\operatorname{Finset.range}N}
\mathrm{C}(t^i)\,P_i,
$$

where $P_i=P.\mathrm{coeff}(i)$ and $\mathrm{C}(t^i)$ is the constant multivariate polynomial with value $t^i$.

The proof uses the standard formula expressing polynomial evaluation as a finite sum up to a bound larger than the natDegree. The hypothesis $h_N$ permits the sum over $i<N$. Then each term is rewritten using the fact that the constant-polynomial map preserves powers, together with commutativity of multiplication.

---

## D5. `Formalism.GradedWeylDivisibility.lfockq_fockF_eval_left`

Let $\sigma$ be arbitrary and implicit. For explicit

$$
P:\operatorname{Polynomial}(\operatorname{MvPolynomial}(\sigma,\mathbb C)),
\quad N:\mathbb N,
\quad h_N:P.\mathrm{natDegree}<N,
\quad t:\mathbb C,
\quad G:\operatorname{MvPolynomial}(\sigma,\mathbb C),
$$

one has

$$
\mathrm{fockF}\bigl(\operatorname{Polynomial.eval}(\mathrm{C}(t))(P),G\bigr)
=
\sum_{i\in\operatorname{Finset.range}N}
t^i\,\mathrm{fockF}(P_i,G),
$$

where $P_i=P.\mathrm{coeff}(i)$.

The proof first rewrites $\operatorname{Polynomial.eval}(\mathrm{C}(t))(P)$ using D4 as the finite sum $\sum_i \mathrm{C}(t^i)P_i$. It then uses the private additivity of `fockF` in its first argument, first for sums of two polynomials and then by induction over finite sums, to pull the finite sum outside `fockF`. Finally it applies the reference result `LFocks_C_mul_left` termwise:

$$
\mathrm{fockF}(\mathrm{C}(t^i)P_i,G)=t^i\,\mathrm{fockF}(P_i,G).
$$

---

## D6. `Formalism.GradedWeylDivisibility.lfockq_fockF_eval_right`

Let $\sigma$ be arbitrary and implicit. For explicit

$$
P:\operatorname{Polynomial}(\operatorname{MvPolynomial}(\sigma,\mathbb C)),
\quad N:\mathbb N,
\quad h_N:P.\mathrm{natDegree}<N,
\quad t:\mathbb C,
\quad F:\operatorname{MvPolynomial}(\sigma,\mathbb C),
$$

one has

$$
\mathrm{fockF}\bigl(F,\operatorname{Polynomial.eval}(\mathrm{C}(t))(P)\bigr)
=
\sum_{i\in\operatorname{Finset.range}N}
\overline{t^i}\,\mathrm{fockF}(F,P_i),
$$

where $P_i=P.\mathrm{coeff}(i)$.

The proof is the right-hand analogue of D5. It rewrites the evaluation using D4, then uses the private additivity of `fockF` in its second argument to interchange `fockF` with the finite sum. Finally it applies the reference result `LFocks_C_mul_right` termwise:

$$
\mathrm{fockF}(F,\mathrm{C}(t^i)P_i)
=
\overline{t^i}\,\mathrm{fockF}(F,P_i).
$$

---

## D7. `Formalism.GradedWeylDivisibility.lfockq_adjC`

For implicit $r,n:\mathbb N$, and explicit $a,b:\operatorname{Fin} r$, $k:\mathbb N$, and

$$
F,G:\operatorname{MvPolynomial}(\operatorname{Fin} r\times\operatorname{Fin} n,\mathbb C),
$$

one has

$$
\mathrm{fockF}(\mathrm{rowDiv}_{\mathbb C}(a,b,k,F),G)
=
\mathrm{fockF}(F,\mathrm{rowDiv}_{\mathbb C}(b,a,k,G)).
$$

The proof proceeds as follows.

1. Set

$$
N=
\max\Bigl(
\max\bigl((\mathrm{rowGen}_{\mathbb C}(a,b,F)).\mathrm{natDegree},
(\mathrm{rowGen}_{\mathbb C}(b,a,G)).\mathrm{natDegree}\bigr),
k
\Bigr)+1.
$$

Then $k<N$, and both relevant `rowGen` polynomials have natDegree strictly less than $N$.

2. For an arbitrary $t:\mathbb C$, prove the auxiliary sum identity

$$
\sum_{i=0}^{N-1} t^i\,\mathrm{fockF}((\mathrm{rowGen}_{\mathbb C}(a,b,F))_i,G)
=
\sum_{i=0}^{N-1} t^i\,\mathrm{fockF}(F,(\mathrm{rowGen}_{\mathbb C}(b,a,G))_i).
$$

To do this, use the adjointness identity for row actions:

$$
\mathrm{fockF}(\mathrm{rowAct}_{\mathbb C}(\mathrm{lfockq\_mat}(a,b,t),F),G)
=
\mathrm{fockF}(F,\mathrm{rowAct}_{\mathbb C}((\mathrm{lfockq\_mat}(a,b,t))^{*},G)).
$$

This identity is obtained from `LFocks_rowAct_eq_sub`, `LFocks_subAdj`, and `LFocks_rowMat_conjTranspose`. Then replace the conjugate transpose by D2, rewrite both `rowAct` terms back using D3, and expand the left and right sides by D5 and D6 respectively. The right side initially involves $\overline{\,\overline t^{\,i}}$, which simplifies to $t^i$ using conjugation of powers and the involution property of conjugation.

3. Define two complex polynomials

$$
p(X)=\sum_{i=0}^{N-1} \mathrm{C}\bigl(\mathrm{fockF}((\mathrm{rowGen}_{\mathbb C}(a,b,F))_i,G)\bigr)X^i,
$$

$$
q(X)=\sum_{i=0}^{N-1} \mathrm{C}\bigl(\mathrm{fockF}(F,(\mathrm{rowGen}_{\mathbb C}(b,a,G))_i)\bigr)X^i.
$$

The auxiliary sum identity says $p(t)=q(t)$ for every $t:\mathbb C$. Hence $p=q$ by polynomial extensionality over $\mathbb C$.

4. Compare the coefficient of $X^k$. Since $k<N$, the coefficient of $X^k$ in $p$ is

$$
\mathrm{fockF}((\mathrm{rowGen}_{\mathbb C}(a,b,F))_k,G),
$$

and the coefficient of $X^k$ in $q$ is

$$
\mathrm{fockF}(F,(\mathrm{rowGen}_{\mathbb C}(b,a,G))_k).
$$

By the definition of `rowDiv` as the $k$-th coefficient of `rowGen`, this is exactly the desired equality.

---

## D8. `Formalism.GradedWeylDivisibility.lfockq_cast`

Let $\sigma$ be an arbitrary type, implicit. For explicit

$$
f,g:\operatorname{MvPolynomial}(\sigma,\mathbb Q),
$$

let $\iota:\mathbb Q\to\mathbb C$ be the rational-to-complex cast. Then

$$
\iota(\mathrm{fockQ}(f,g))
=
\mathrm{fockF}(\mathrm{map}_{\iota}(f),\mathrm{map}_{\iota}(g)).
$$

Here $\mathrm{map}_{\iota}$ is the coefficient map induced by $\iota$.

The proof unfolds both `fockQ` and `fockF`. It rewrites the support of a coefficient-mapped polynomial using `support_map_of_injective`, using injectivity of the rational-to-complex cast. Then it pushes the cast through the finite sum and through products and factorials, and finally identifies coefficients via the coefficient formula for `MvPolynomial.map`.

---

## D9. `Formalism.GradedWeylDivisibility.lfockq_map_rowGen`

For implicit $r,n:\mathbb N$, and explicit $a,b:\operatorname{Fin} r$ and

$$
f:\operatorname{MvPolynomial}(\operatorname{Fin} r\times\operatorname{Fin} n,\mathbb Q),
$$

let $\iota:\mathbb Q\to\mathbb C$ be the rational-to-complex cast. Then

$$
\mathrm{rowGen}_{\mathbb C}\bigl(a,b,\mathrm{map}_{\iota}(f)\bigr)
=
\operatorname{Polynomial.map}\bigl(\mathrm{map}_{\iota}\bigr)
\bigl(\mathrm{rowGen}_{\mathbb Q}(a,b,f)\bigr).
$$

Here the outer `Polynomial.map` maps the coefficients of the polynomial by the multivariate coefficient map $\mathrm{map}_{\iota}$.

The proof proves equality of the two corresponding ring homomorphisms from multivariate polynomials over $\mathbb Q$ to polynomials over multivariate polynomials over $\mathbb C$. By `MvPolynomial.ringHom_ext`, it suffices to check agreement on rational constants and on a single variable $X_v$. The constant case is immediate. For a variable $v=(i,j)$, both sides reduce to the same expression

$$
\mathrm{C}(X_{i,j})
+
(\text{if }i=b\text{ then }\operatorname{Polynomial.X}\cdot \mathrm{C}(X_{a,j})\text{ else }0),
$$

with rational coefficients cast to complex coefficients. The proof splits on whether $i=b$. Applying the resulting ring-homomorphism equality to $f$ gives the claim.

---

## D10. `Formalism.GradedWeylDivisibility.lfockq_map_rowDiv`

For implicit $r,n:\mathbb N$, and explicit $a,b:\operatorname{Fin} r$, $k:\mathbb N$, and

$$
f:\operatorname{MvPolynomial}(\operatorname{Fin} r\times\operatorname{Fin} n,\mathbb Q),
$$

let $\iota:\mathbb Q\to\mathbb C$ be the rational-to-complex cast. Then

$$
\mathrm{map}_{\iota}\bigl(\mathrm{rowDiv}_{\mathbb Q}(a,b,k,f)\bigr)
=
\mathrm{rowDiv}_{\mathbb C}\bigl(a,b,k,\mathrm{map}_{\iota}(f)\bigr).
$$

The proof unfolds `rowDiv` as the $k$-th coefficient of `rowGen`. It rewrites the right-hand `rowGen` using D9, so that the right side becomes the $k$-th coefficient of a polynomial obtained by applying `Polynomial.map` to `rowGen_{\mathbb Q}(a,b,f)`. Then it uses the coefficient formula for `Polynomial.map`, which commutes coefficient extraction with coefficient mapping.

---

## D11. `Formalism.GradedWeylDivisibility.fock_space_row_divided_adjoint`

This theorem has no parameters and asserts the proposition

$$
\mathrm{FockQRowDivAdj}
$$

from the reference material.

The proof introduces arbitrary $r,n:\mathbb N$, $a,b:\operatorname{Fin} r$, $k:\mathbb N$, and

$$
f,g:\operatorname{MvPolynomial}(\operatorname{Fin} r\times\operatorname{Fin} n,\mathbb Q).
$$

Let $F=\mathrm{map}_{\iota}(f)$ and $G=\mathrm{map}_{\iota}(g)$, where $\iota:\mathbb Q\to\mathbb C$ is the rational-to-complex cast. Apply D7 to $F,G$, obtaining

$$
\mathrm{fockF}(\mathrm{rowDiv}_{\mathbb C}(a,b,k,F),G)
=
\mathrm{fockF}(F,\mathrm{rowDiv}_{\mathbb C}(b,a,k,G)).
$$

Rewrite both occurrences of `rowDiv` on complexifications using D10 backwards, and rewrite both sides of the `fockF` equality using D8 backwards. The resulting equality is the image under the cast $\mathbb Q\to\mathbb C$ of the desired rational equality

$$
\mathrm{fockQ}(\mathrm{rowDiv}_{\mathbb Q}(a,b,k,f),g)
=
\mathrm{fockQ}(f,\mathrm{rowDiv}_{\mathbb Q}(b,a,k,g)).
$$

Since the rational-to-complex cast is injective, the rational equality follows.
