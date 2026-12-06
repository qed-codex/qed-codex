---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/HWDiag.lean"
declarations: ["Formalism.REAL.HWDiag_cov", "Formalism.REAL.HWDiag_covApply", "Formalism.REAL.HWDiag_upper", "Formalism.REAL.generatorPowDiagRecursion_holds", "Formalism.REAL.HWDiag_charpoly", "Formalism.REAL.diagChar_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f082ad95dea2e5d5bed9b4bb9f9533cf3c3236a603807ef9552cd09a1478176c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 1, "verified": 6, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.REAL`, opens `Finset`, and lies in a `noncomputable` section. There are no module-wide variables or assumptions: each declaration introduces its own parameters. The abstract ring type $A$ and vector-space type $V$ are universe-polymorphic, i.e. not restricted to the smallest type universe; the complex field $\mathbb C$, the finite types $\mathrm{Fin}\,n$, and the matrix and polynomial types over $\mathbb C$ are the fixed small types used. All listed declarations are theorems.

---

## D1. `Formalism.REAL.HWDiag_cov`

Let $A$ be a type in an arbitrary universe with a ring structure, let $n$ be a natural number, let $E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to A$, and let $hE$ be a proof of `Formalism.REAL.GlRel E`. The parameters $A$, $n$, and the ring instance are implicit; $E$ and $hE$ are explicit.

The theorem states that for every $k:\mathbb N$ and all $a,b,c,d:\mathrm{Fin}\,n$, writing

$$
P_{xy}=\operatorname{epow}(E,k,x,y),
$$

one has

$$
E_{c d}P_{a b}-P_{a b}E_{c d}
=
(\text{if }d=a\text{ then }P_{c b}\text{ else }0)
-
(\text{if }b=c\text{ then }P_{a d}\text{ else }0),
$$

where $E_{xy}=E(x)(y)$. The variables $k,a,b,c,d$ are explicit.

Proof: induct on $k$. For $k=0$, use the defining equation of `epow` at $0$; the left side becomes zero, and splitting on whether $d=a$ and $c=b$ shows the right side is also zero. For the successor step, rewrite `epow E (k+1)` by its defining sum, distribute the products over the sum, apply the induction hypothesis to each summand together with the relation $hE$, and then split on $d=a$ and $b=c$. The remaining identities are rearrangements in the additive group.

---

## D2. `Formalism.REAL.HWDiag_covApply`

Let $V$ be a type in an arbitrary universe with an additive commutative group structure and a module structure over $\mathbb C$. Let $n:\mathbb N$, let

$$
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \operatorname{End}_{\mathbb C}(V),
$$

let $hE$ be a proof of `Formalism.REAL.GlRel E`, let $k:\mathbb N$, let $a,b,c,d:\mathrm{Fin}\,n$, and let $v:V$. The parameters $V$, its two instances, and $n$ are implicit; $E,hE,k,a,b,c,d,v$ are explicit.

Writing $P_{xy}=\operatorname{epow}(E,k,x,y)$, the theorem states

$$
P_{a b}\big(E_{c d}(v)\big)
=
E_{c d}\big(P_{a b}(v)\big)
-
\left(
(\text{if }d=a\text{ then }P_{c b}(v)\text{ else }0)
-
(\text{if }b=c\text{ then }P_{a d}(v)\text{ else }0)
\right).
$$

Proof: apply the equality of D1 to the vector $v$. Use that multiplication of endomorphisms is composition, simplify evaluation of subtraction, rewrite by the algebraic identity

$$
P_{a b}(E_{c d}v)
=
E_{c d}(P_{a b}v)-\big(E_{c d}(P_{a b}v)-P_{a b}(E_{c d}v)\big),
$$

then substitute D1 and split the resulting conditional expressions.

---

## D3. `Formalism.REAL.HWDiag_upper`

Let $V$ be a type in an arbitrary universe with an additive commutative group structure and a module structure over $\mathbb C$. Let $n:\mathbb N$, let

$$
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \operatorname{End}_{\mathbb C}(V),
$$

let $\nu:\mathrm{Fin}\,n\to\mathbb C$, let $v:V$, let $hE$ be a proof of `Formalism.REAL.GlRel E`, and let $hv$ be a proof of `Formalism.REAL.IsHW E ν v`. The parameters $V$, its instances, and $n$ are implicit; $E,\nu,v,hE,hv$ are explicit.

The theorem states that for every $k:\mathbb N$ and all $a,b:\mathrm{Fin}\,n$, if $a<b$, then

$$
\operatorname{epow}(E,k,a,b)(v)=0.
$$

The variables $k,a,b$ and the hypothesis $a<b$ are explicit after the colon.

Proof: induct on $k$. For $k=0$, use the defining equation of `epow` at $0$, and note that $a<b$ implies $a\ne b$. For the successor step, rewrite `epow E (k+1,a,b)` as the sum over $c$ of $P_{a c}E_{c b}$, and apply this finite sum of endomorphisms to $v$. For each $c$, split into the three cases $c<b$, $c=b$, and $b<c$. In the first case $hv$ gives $E_{c b}v=0$. In the second, $hv$ gives the diagonal action of $E_{b b}$, and the induction hypothesis gives $P_{a b}v=0$. In the third, apply D2 to the pair $(c,b)$, use the induction hypothesis for $a<c$ and for $a<b$, and simplify.

---

## D4. `Formalism.REAL.generatorPowDiagRecursion_holds`

This theorem has no parameters and proves the proposition `Formalism.REAL.HWDiag`.

Proof: unfold `HWDiag` and fix $V$, its instances, $n$, $E$, $\nu$, $v$, $hE$, $hv$, $k$, and $a$. For each $c:\mathrm{Fin}\,n$, prove

$$
\operatorname{epow}(E,k,a,c)(E_{c a}v)
=
(\text{if }c=a\text{ then }\nu_a\bullet \operatorname{epow}(E,k,a,a)v\text{ else }0)
+
(\text{if }a<c\text{ then }
\operatorname{epow}(E,k,a,a)v-\operatorname{epow}(E,k,c,c)v
\text{ else }0).
$$

This is done by trichotomy on $c$ versus $a$. If $c<a$, use $hv$ to get $E_{c a}v=0$. If $c=a$, use the diagonal action from $hv$. If $a<c$, use D2 and D3 to kill $\operatorname{epow}(E,k,a,c)v$, then simplify.

Next expand $\operatorname{epow}(E,k+1,a,a)v$ as $\sum_c \operatorname{epow}(E,k,a,c)(E_{c a}v)$, apply the finite-sum evaluation of endomorphisms, and substitute the formula for each $c$. Separate the $c=a$ term and the $a<c$ terms. The $c=a$ sum is $\nu_a\bullet \operatorname{epow}(E,k,a,a)v$. The $a<c$ sum becomes a filtered sum over $\{c:a<c\}$. Its constant part has coefficient equal to the cardinality of this set, namely $n-1-a$, which is then cast to $\mathbb C$ as $(n:\mathbb C)-1-a$. Finally use the definition of `lsh` and rearrange additively.

---

## D5. `Formalism.REAL.HWDiag_Amat_upper`

Let $n:\mathbb N$ and let $l:\mathrm{Fin}\,n\to\mathbb C$. The natural number $n$ is implicit and $l$ is explicit. The theorem states that the matrix `Formalism.REAL.Amat l` is upper triangular, i.e. every entry with row index $i$ and column index $j$ satisfying $j<i$ is zero.

Proof: let $i,j:\mathrm{Fin}\,n$ with $j<i$. Since $i\ne j$ and it is not true that $i<j$, the defining conditional formula for `Amat l i j` gives $0$.

---

## D6. `Formalism.REAL.HWDiag_charpoly`

Let $n:\mathbb N$ and let $l:\mathrm{Fin}\,n\to\mathbb C$. The natural number $n$ is implicit and $l$ is explicit. The theorem states

$$
\operatorname{charpoly}(\operatorname{Amat} l)
=
\prod_{s:\mathrm{Fin}\,n}
\left(X-C(l_s)\right),
$$

where $X$ is the polynomial variable and $C$ is the constant polynomial map over $\mathbb C$.

Proof: first use D5 to know that `Amat l` is upper triangular. Then use the standard result that the characteristic polynomial of an upper triangular matrix is the product over its diagonal entries of $X$ minus the corresponding diagonal entry. The diagonal entry of `Amat l` at $s$ is $l_s$, so the product is exactly $\prod_s (X-C(l_s))$.

---

## D7. `Formalism.REAL.diagChar_of`

The theorem takes one explicit hypothesis $h$, a proof of `Formalism.REAL.HWDiag`, and concludes `Formalism.REAL.DiagChar`. There are no other parameters.

Proof: unfold `HWDiag` at $h$ and unfold `DiagChar`. Fix $V$, its instances, $n$, $E$, $\nu$, $v$, $hE$, $hv$, and $a$. Let

$$
M=\operatorname{Amat}(\operatorname{lsh}\nu).
$$

Using the hypothesis $h$ and the private identity

$$
\sum_c M_{b c}\bullet y_c
=
\operatorname{lsh}(\nu)_b\bullet y_b
-
\sum_{c:b<c} y_c,
$$

obtain the recurrence

$$
\operatorname{epow}(E,k+1,b,b)(v)
=
\sum_c M_{b c}\bullet \operatorname{epow}(E,k,c,c)(v).
$$

By induction on $k$, prove

$$
\operatorname{epow}(E,k,b,b)(v)
=
\sum_c (M^k)_{b c}\bullet v.
$$

D6 gives

$$
\prod_{s:\mathrm{Fin}\,n}\left(X-C(\operatorname{lsh}\nu_s)\right)
=
\operatorname{charpoly} M.
$$

The degree of this characteristic polynomial is $n$, hence less than $n+1$. Cayley–Hamilton gives

$$
\operatorname{aeval} M\,(\operatorname{charpoly} M)=0.
$$

Rewriting this with the degree bound gives

$$
\sum_{i=0}^{n}
\operatorname{coeff}_i(\operatorname{charpoly} M)\,M^i
=0.
$$

Taking the $(a,c)$-entry yields, for every $c$,

$$
\sum_{i=0}^{n}
\operatorname{coeff}_i(\operatorname{charpoly} M)\,(M^i)_{a c}
=0.
$$

Finally substitute the formula for $\operatorname{epow}(E,i,a,a)(v)$ into the target sum, commute the finite sums over $i$ and $c$, and use the entrywise Cayley–Hamilton relation above to obtain zero.
