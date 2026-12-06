---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LClosedeqLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.lclosedeq_rowGen_map", "Formalism.GradedWeylDivisibility.lclosedeq_rowDiv_map", "Formalism.GradedWeylDivisibility.lclosedeq_applyWord_map", "Formalism.GradedWeylDivisibility.lclosedeq_lpMinor_map", "Formalism.GradedWeylDivisibility.lclosedeq_hw_map"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "daff41aa2b8fecaa4f49e491631dfd979198ca462923e9c6ae7b79abf8ea0001", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 5, "wrong": 0}
---

# Setting

The module lies in the namespace `Formalism.GradedWeylDivisibility`, opens the `MvPolynomial` namespace, and is a `noncomputable` section. It declares no ambient variables or global assumptions; each theorem introduces its own parameters. In every theorem, $R$ and $S$ are arbitrary universe-polymorphic types equipped with commutative ring structures, and $r,n$ are natural numbers. In the formulas below, $M_\varphi$ denotes `MvPolynomial.map φ`, the coefficient-extension map on multivariate polynomials induced by a ring homomorphism $\varphi : R \to S$. The symbol `Polynomial.map` denotes the coefficient-extension map on univariate polynomials.

---

### D1. `Formalism.GradedWeylDivisibility.lclosedeq_rowGen_map`

Let $R,S$ be commutative rings, let $\varphi : R \to S$ be a ring homomorphism, let $r,n \in \mathbb N$, let $a,b \in \mathrm{Fin}\,r$, and let

$$
f \in R[X_{i,j} : i \in \mathrm{Fin}\,r,\ j \in \mathrm{Fin}\,n].
$$

Then

$$
\operatorname{rowGen}_S(a,b)\bigl(M_\varphi(f)\bigr)
=
\operatorname{Polynomial.map}\bigl(M_\varphi\bigr)\bigl(\operatorname{rowGen}_R(a,b)(f)\bigr).
$$

Here the left-hand side is a univariate polynomial over the multivariate polynomial ring in the same variables with coefficients in $S$, and the right-hand side is obtained by mapping every coefficient of the univariate polynomial $\operatorname{rowGen}_R(a,b)(f)$ through $M_\varphi$. The parameters $R,S,r,n$ are implicit; $\varphi,a,b,f$ are explicit.

Proof: proceed by induction on the multivariate polynomial $f$, using the standard induction principle with cases for constants, sums, and products by a variable. For constants $c$, both sides reduce to the constant polynomial over $S$ corresponding to $C(C(\varphi(c)))$. Addition is handled by additivity of $M_\varphi$, of `rowGen`, and of `Polynomial.map`. For the product case $pX_v$, the induction hypothesis handles $p$, and it remains to check the generator $X_v$. The definition of `rowGen` sends $X_v$ to

$$
C(X_v)+\begin{cases}
X\cdot C(X_{(a,v.2)}), & v.1=b,\\
0, & v.1\ne b,
\end{cases}
$$

and $M_\varphi$ commutes with $C$, $X$, addition, and multiplication while preserving the condition $v.1=b$. Hence the desired equality holds.

---

### D2. `Formalism.GradedWeylDivisibility.lclosedeq_rowDiv_map`

Let $R,S$ be commutative rings, let $\varphi : R \to S$ be a ring homomorphism, let $r,n \in \mathbb N$, let $a,b \in \mathrm{Fin}\,r$, let $k \in \mathbb N$, and let

$$
f \in R[X_{i,j} : i \in \mathrm{Fin}\,r,\ j \in \mathrm{Fin}\,n].
$$

Then

$$
\operatorname{rowDiv}_S(a,b,k)\bigl(M_\varphi(f)\bigr)
=
M_\varphi\bigl(\operatorname{rowDiv}_R(a,b,k)(f)\bigr).
$$

The parameters $R,S,r,n$ are implicit; $\varphi,a,b,k,f$ are explicit.

Proof: by definition, `rowDiv` is the coefficient of $X^k$ in `rowGen`. Apply D1 to rewrite

$$
\operatorname{rowGen}_S(a,b)(M_\varphi(f))
=
\operatorname{Polynomial.map}(M_\varphi)\bigl(\operatorname{rowGen}_R(a,b)(f)\bigr).
$$

Taking the $k$-th coefficient of both sides and using that coefficient extraction commutes with `Polynomial.map`, i.e. that the $k$-th coefficient of a mapped polynomial is the image under $M_\varphi$ of the $k$-th coefficient, gives the result.

---

### D3. `Formalism.GradedWeylDivisibility.lclosedeq_applyWord_map`

Let $R,S$ be commutative rings, let $\varphi : R \to S$ be a ring homomorphism, let $r,n \in \mathbb N$, let

$$
w \in \operatorname{List}(\mathrm{Fin}\,r \times \mathrm{Fin}\,r \times \mathbb N),
$$

and let

$$
f \in R[X_{i,j} : i \in \mathrm{Fin}\,r,\ j \in \mathrm{Fin}\,n].
$$

Then

$$
\operatorname{applyWord}_S\bigl(w,M_\varphi(f)\bigr)
=
M_\varphi\bigl(\operatorname{applyWord}_R(w,f)\bigr).
$$

The parameters $R,S,r,n$ are implicit; $\varphi,w,f$ are explicit.

Proof: induct on the list $w$. For the empty list, `applyWord` is the identity on both sides, so the equality is immediate. For a cons $x :: w$, write $x=(a,b,k)$. The definition of `applyWord` gives

$$
\operatorname{applyWord}(x::w,f)
=
\operatorname{rowDiv}(a,b,k)\bigl(\operatorname{applyWord}(w,f)\bigr).
$$

Use the induction hypothesis to commute $M_\varphi$ through the tail `applyWord w`, and then use D2 to commute $M_\varphi$ through the final `rowDiv`. This proves the cons case.

---

### D4. `Formalism.GradedWeylDivisibility.lclosedeq_lpMinor_map`

Let $R,S$ be commutative rings, let $\varphi : R \to S$ be a ring homomorphism, let $r,n \in \mathbb N$, let $s \in \mathbb N$, and suppose $h_r : s \le r$ and $h_n : s \le n$. Then

$$
M_\varphi\bigl(\operatorname{lpMinor}_R(s,h_r,h_n)\bigr)
=
\operatorname{lpMinor}_S(s,h_r,h_n).
$$

The parameters $R,S,r,n$ are implicit; $\varphi,s,h_r,h_n$ are explicit.

Proof: unfold `lpMinor`, which is the determinant of the $s \times s$ matrix whose $(p,q)$-entry is the variable

$$
X_{(\operatorname{castLE}(h_r,p),\,\operatorname{castLE}(h_n,q))}.
$$

The map $M_\varphi$ is a ring homomorphism, so it commutes with determinants. It remains to check that it sends each entry variable $X_{(i,j)}$ over $R$ to the corresponding variable $X_{(i,j)}$ over $S$. This is true by the definition of `MvPolynomial.map`. Hence the two determinant matrices are entrywise equal, and their determinants are equal.

---

### D5. `Formalism.GradedWeylDivisibility.lclosedeq_hw_map`

Let $R,S$ be commutative rings, let $\varphi : R \to S$ be a ring homomorphism, let $r,n \in \mathbb N$, suppose $h_n : n \le r$, and let $\nu : \mathrm{Fin}\,n \to \mathbb N$. Then

$$
M_\varphi\bigl(\operatorname{hw}_R(h_n,\nu)\bigr)
=
\operatorname{hw}_S(h_n,\nu).
$$

The parameters $R,S,r,n$ are implicit; $\varphi,h_n,\nu$ are explicit.

Proof: by definition, `hw` is the finite product over $s \in \mathrm{Fin}\,n$ of powers

$$
\bigl(\operatorname{lpMinor}_R(s.\mathrm{val}+1,\_,\_)\bigr)^{\nu(s)-\operatorname{nuNext}(\nu,s)}.
$$

The map $M_\varphi$ commutes with finite products and with powers. For each factor, D4 identifies the image of the corresponding `lpMinor` over $R$ with the `lpMinor` over $S$. The exponent and the index $s$ are unchanged. Therefore the whole product maps to the corresponding product defining $\operatorname{hw}_S(h_n,\nu)$.
