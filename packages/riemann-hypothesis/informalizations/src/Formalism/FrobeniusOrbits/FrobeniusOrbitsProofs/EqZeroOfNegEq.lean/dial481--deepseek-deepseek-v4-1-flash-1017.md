---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/EqZeroOfNegEq.lean"
declarations: ["Formalism.FrobeniusOrbits.Cond.ringChar_ne_two", "Formalism.FrobeniusOrbits.Cond.Cyc", "Formalism.FrobeniusOrbits.Cond.cycInst", "Formalism.FrobeniusOrbits.Cond.z", "Formalism.FrobeniusOrbits.Cond.z_spec", "Formalism.FrobeniusOrbits.Cond.pow_mod_of", "Formalism.FrobeniusOrbits.Cond.pow_congr_of", "Formalism.FrobeniusOrbits.Cond.splits_pow", "Formalism.FrobeniusOrbits.Cond.splits_sq", "Formalism.FrobeniusOrbits.Cond.prim_pow", "Formalism.FrobeniusOrbits.Cond.sqrt_exists", "Formalism.FrobeniusOrbits.Cond.top_adjoin", "Formalism.FrobeniusOrbits.Cond.emb", "Formalism.FrobeniusOrbits.Cond.fix", "Formalism.FrobeniusOrbits.Cond.cop_of_mod_one", "Formalism.FrobeniusOrbits.Cond.eq_zero_of_neg_eq", "Formalism.FrobeniusOrbits.Cond.dvd_of_sq", "Formalism.FrobeniusOrbits.hostConductor"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9c07faae7b755106485f28df70c7ea9a32925a2ebe8702558b23b115ae85b929", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 29, "undecided": 6, "verified": 18, "wrong": 5}
---

# Setting

The module lives in the namespace `Formalism.FrobeniusOrbits`, then inside `Formalism.FrobeniusOrbits.Cond`. It opens `NumberField`, `IntermediateField`, `Polynomial`, and `Formalism.TwoAdicCyclotomicDecomposition`. The whole development is in a noncomputable section. We use the reference notions `HostHyp`, `HostConductor`, `IsLayer`, `hostE`, `E0`, `F1`, and related material without redefining them here.

The abbreviation `Cyc m` denotes the cyclotomic field `CyclotomicField m ℚ`; it is a type in `Type` (not universe-polymorphic). The element `z m` is the chosen primitive $m$-th root of unity in `Cyc m`. In the Gauss section there is a field $K$ (universe-polymorphic). Some declarations only need a field; the statements involving Gauss sums squared and nonzero Gauss sums require characteristic zero. The type parameter $L$ is universe-polymorphic in D14 and D26, but is in `Type` in D27, D28, and in the reference definition of `HostConductor`.

# D1. `Formalism.FrobeniusOrbits.Cond.chi`

For a natural number $p$, an implicit proof that $p$ is prime, and an explicit field $K$ (universe-polymorphic), `chi p K` is the multiplicative character from the multiplicative monoid of `ZMod p` to $K$. It is obtained by taking the quadratic character on `ZMod p` (valued in $\mathbb Z$) and composing it with the canonical integer cast into $K$. Thus, for $a \in \mathbb Z/p\mathbb Z$, $\chi(a)$ is the image in $K$ of the quadratic character value of $a$. No characteristic-zero assumption is part of this definition.

# D2. `Formalism.FrobeniusOrbits.Cond.gs`

For a prime $p$ (implicit instance), a field $K$, an implicit element $x \in K$, and an explicit hypothesis $h_x : x^p = 1$, `gs p h_x` is the Gauss sum

$$
\sum_{a \in \mathbb Z/p\mathbb Z} \chi(a)\,\psi(a) \in K,
$$

where $\chi = \texttt{chi p K}$ and $\psi$ is the additive character `AddChar.zmodChar p h_x` determined by $x$ and $x^p=1$. The parameter $p$ is explicit, $K$ and $x$ are implicit, and $h_x$ is explicit.

# D3. `Formalism.FrobeniusOrbits.Cond.ringChar_ne_two`

Let $p$ be prime (implicit instance) and assume $h_{p4} : p \bmod 4 = 3$. Then

$$
\operatorname{ringChar}(\mathbb Z/p\mathbb Z) \neq 2.
$$

Proof: rewrite the ring characteristic of `ZMod p` as $p$; if it were $2$, then $p=2$, contradicting $p \bmod 4 = 3$. The proof uses `ZMod.ringChar_zmod_n` and arithmetic.

# D4. `Formalism.FrobeniusOrbits.Cond.chi_neg_one`

Let $p$ be prime, assume $h_{p4} : p \bmod 4 = 3$, and let $K$ be a field (universe-polymorphic). Then

$$
\texttt{chi p K}(-1) = -1,
$$

where the left $-1$ lies in `ZMod p` and the right $-1$ lies in $K$. Proof: D3 gives $\operatorname{ringChar}(\mathbb Z/p\mathbb Z)\neq 2$, so the quadratic character of $-1$ is computed by `quadraticChar_neg_one`. Since $p \equiv 3 \pmod 4$, `ZMod.χ₄_nat_three_mod_four` identifies the value as $-1$, and the integer cast to $K$ preserves it.

# D5. `Formalism.FrobeniusOrbits.Cond.gs_sq`

Let $p$ be prime, assume $h_{p4} : p \bmod 4 = 3$, let $K$ be a field of characteristic zero, and let $x \in K$ be a primitive $p$-th root of unity. Then

$$
\texttt{gs p }(x^p=1)^2 = -(p : K).
$$

Proof: first show $\texttt{chi p K}\neq 1$ by evaluating at $-1$ using D4; the trivial character takes value $1$ at $-1$. The character `chi p K` is quadratic because the quadratic character on `ZMod p` is quadratic and composition with the integer cast preserves this. The additive character `AddChar.zmodChar p h_x` is primitive because $x$ is a primitive $p$-th root. Applying `gaussSum_sq` gives the square of the Gauss sum, and D4 gives $\chi(-1)=-1$; using the cardinality of `ZMod p` equal to $p$, ring simplification yields $-(p:K)$.

# D6. `Formalism.FrobeniusOrbits.Cond.gs_ne_zero`

Under the same hypotheses as D5: $p$ prime, $p \bmod 4 = 3$, $K$ a field of characteristic zero, and $x$ a primitive $p$-th root of unity in $K$,

$$
\texttt{gs p }(x^p=1) \neq 0.
$$

Proof: suppose the Gauss sum is zero. D5 gives $0 = -(p:K)$, hence $p=0$ in $K$. But $p$ is a prime, so $p\neq 0$ as an integer, and characteristic zero makes its image in $K$ nonzero. Contradiction.

# D7. `Formalism.FrobeniusOrbits.Cond.gs_map`

Let $p$ be prime, $p \bmod 4 = 3$, $K$ a field, $x \in K$ with $x^p=1$, $\sigma : K \to K$ a ring homomorphism, $v$ a natural number, and assume

$$
\sigma(x)=x^v,\qquad (v : \mathbb Z/p\mathbb Z)=-1.
$$

Then

$$
\sigma(\texttt{gs p }(x^p=1)) = -\,\texttt{gs p }(x^p=1).
$$

Proof: for each $a \in \mathbb Z/p\mathbb Z$, $\sigma$ fixes $\chi(a)$ because $\chi(a)$ is an integer cast. Also $\sigma(\psi(a))=\psi(-a)$, using $\sigma(x)=x^v$ and $v\equiv -1 \pmod p$. The identity $\chi(a)=\chi(-1)\chi(-a)$ and D4, $\chi(-1)=-1$, show that the sum after applying $\sigma$ is the negative of the original Gauss sum after reindexing $a \mapsto -a$.

# D8. `Formalism.FrobeniusOrbits.Cond.Cyc`

For a natural number $m$, `Cyc m` is an abbreviation for the cyclotomic field `CyclotomicField m ℚ`. It is a type in `Type`. The parameter $m$ is explicit; there are no additional assumptions.

# D9. `Formalism.FrobeniusOrbits.Cond.cycInst`

For every natural number $m$, there is an instance

$$
\texttt{IsCyclotomicExtension } \{m\}\ \mathbb Q\ (\texttt{Cyc }m).
$$

Thus `Cyc m` is a cyclotomic extension of $\mathbb Q$ for the singleton set $\{m\}$. Proof: convert the canonical `IsCyclotomicExtension` instance for `CyclotomicField m ℚ`, and identify the algebra structures using subsingleton elimination.

# D10. `Formalism.FrobeniusOrbits.Cond.z`

For a natural number $m$ with an implicit instance `NeZero m`, `z m` is the chosen primitive $m$-th root of unity in `Cyc m`, namely

$$
\texttt{IsCyclotomicExtension.zeta } m\ \mathbb Q\ (\texttt{Cyc }m).
$$

The parameter $m$ is explicit; the nonzero assumption is an implicit instance. The definition is noncomputable.

# D11. `Formalism.FrobeniusOrbits.Cond.z_spec`

For every natural number $m$ with `NeZero m`,

$$
\texttt{IsPrimitiveRoot }(\texttt{z }m)\ m.
$$

That is, the chosen element `z m` is a primitive $m$-th root of unity. Proof: it is exactly `IsCyclotomicExtension.zeta_spec m ℚ (Cyc m)`.

# D12. `Formalism.FrobeniusOrbits.Cond.pow_mod_of`

Let $K$ be a monoid (universe-polymorphic), $w \in K$, $N$ a natural number, and assume $h_w : w^N=1$. For every natural number $a$,

$$
w^{a \bmod N} = w^a.
$$

Proof: write $a=(a\bmod N)+N\cdot(a/N)$. Then

$$
w^a=w^{a\bmod N}\,(w^N)^{a/N}=w^{a\bmod N}.
$$

The proof uses `Nat.mod_add_div`, `pow_add`, `pow_mul`, and $h_w$. No `NeZero N` assumption is present.

# D13. `Formalism.FrobeniusOrbits.Cond.pow_congr_of`

Let $K$ be a monoid, $w\in K$, $N$ a natural number, and assume $h_w : w^N=1$. For natural numbers $a,b$, if

$$
a\bmod N = b\bmod N,
$$

then

$$
w^a = w^b.
$$

Proof: rewrite both sides using D12, `pow_mod_of`, and then use the equality of residues.

# D14. `Formalism.FrobeniusOrbits.Cond.splits_of_dvd`

Let $L$ and $K$ be fields (universe-polymorphic) equipped with $\mathbb Q$-algebra structures. Let $x\in L$, $f\in \mathbb Q[X]$, and assume:

$$
f\neq 0,\qquad \operatorname{aeval}_x(f)=0,\qquad
(f.map(\mathbb Q\to K))\text{ splits in }K[X].
$$

Then

$$
\operatorname{IsIntegral}_{\mathbb Q}(x)
\quad\text{and}\quad
(\operatorname{minpoly}_{\mathbb Q}(x)).map(\mathbb Q\to K)\text{ splits in }K[X].
$$

Proof: since $x$ is a root of a nonzero polynomial over $\mathbb Q$, it is algebraic, hence integral. The minimal polynomial of $x$ divides $f$ in $\mathbb Q[X]$. Mapping this divisibility to $K[X]$, and using that the image of $f$ is nonzero because $\mathbb Q\to K$ is injective, any divisor of a splitting polynomial splits. The proof uses `IsAlgebraic.isIntegral`, `minpoly.dvd`, `Polynomial.map_dvd`, `Polynomial.map_ne_zero_iff`, and `Polynomial.Splits.of_dvd`.

# D15. `Formalism.FrobeniusOrbits.Cond.splits_pow`

Let $K$ be a field with a $\mathbb Q$-algebra structure, $n$ a natural number, and $\xi\in K$ a primitive $n$-th root of unity. Then the image in $K[X]$ of

$$
X^n-1\in \mathbb Q[X]
$$

splits over $K$. Proof: the image of $X^n-1$ under $\mathbb Q\to K$ is $X^n-C(1)$, and `X_pow_sub_one_splits` applied to the primitive root $\xi$ gives splitting.

# D16. `Formalism.FrobeniusOrbits.Cond.splits_sq`

Let $K$ be a field with a $\mathbb Q$-algebra structure, $c$ a natural number, and $g\in K$ satisfy

$$
g^2=-(c:K).
$$

Then the image in $K[X]$ of

$$
X^2+C(c:\mathbb Q)\in \mathbb Q[X]
$$

splits over $K$. Proof: the mapped polynomial factors as

$$
(X-C(g))(X-C(-g)),
$$

using $g^2=-c$. A product of linear factors splits.

# D17. `Formalism.FrobeniusOrbits.Cond.prim_pow`

Let $N,m$ be natural numbers, with an implicit instance `NeZero N`, and assume $h_m : m\mid N$. Then

$$
\texttt{IsPrimitiveRoot }\bigl(\texttt{z }N^{\,N/m}\bigr)\ m.
$$

That is, raising the chosen primitive $N$-th root `z N` to the power $N/m$ gives a primitive $m$-th root. Proof: `z_spec N` says `z N` is primitive of order $N$. Since $N=(N/m)m$, the power $N/m$ has order $m$, using the standard power property of primitive roots.

# D18. `Formalism.FrobeniusOrbits.Cond.sqrt_exists`

Let $p$ be prime, assume $h_{p4}:p\bmod 4=3$, let $N$ be a natural number with `NeZero N`, and assume $h_p:p\mid N$. Then there exists $g\in \texttt{Cyc }N$ such that

$$
g^2=-(p:\texttt{Cyc }N).
$$

Proof: D17 applied to $h_p$ gives a primitive $p$-th root `z N ^ (N/p)` in `Cyc N`. Taking the Gauss sum `gs p` of that primitive root, D5 gives its square equal to $-(p:\texttt{Cyc }N)$. The witness is this Gauss sum.

# D19. `Formalism.FrobeniusOrbits.Cond.top_adjoin`

For every natural number $m$ with `NeZero m`,

$$
\operatorname{IntermediateField.adjoin}_{\mathbb Q}\bigl(\{\texttt{z }m\}\bigr)=\top
$$

inside `Cyc m`. That is, the intermediate field generated over $\mathbb Q$ by the chosen primitive $m$-th root is the whole cyclotomic field. Proof: use `IntermediateField.adjoin_eq_top_of_algebra` together with `IsCyclotomicExtension.adjoin_primitive_root_eq_top` applied to `z_spec m`.

# D20. `Formalism.FrobeniusOrbits.Cond.emb`

Let $m,N$ be natural numbers, with `NeZero m` and `NeZero N`, and assume $h_m:m\mid N$. Then

$$
\operatorname{Nonempty}\bigl(\texttt{Cyc }m \to_{\mathbb Q} \texttt{Cyc }N\bigr),
$$

i.e. there exists a $\mathbb Q$-algebra homomorphism from `Cyc m` to `Cyc N`. Proof: regard `Cyc m` as a splitting field of $X^m-1$ over $\mathbb Q$. The image of $X^m-1$ in `Cyc N` splits by D15 applied to a primitive $m$-th root obtained from D17. Then `Polynomial.IsSplittingField.lift` gives the desired $\mathbb Q$-algebra homomorphism.

# D21. `Formalism.FrobeniusOrbits.Cond.aut`

Let $N$ be a natural number with `NeZero N`, let $v$ be a natural number, and assume $h_v:\operatorname{Coprime}(v,N)$. Then there exists a $\mathbb Q$-algebra automorphism

$$
\sigma:\texttt{Cyc }N \simeq_{\mathbb Q} \texttt{Cyc }N
$$

such that for every $w\in \texttt{Cyc }N$,

$$
w^N=1 \implies \sigma(w)=w^v.
$$

Proof: let $u\in(\mathbb Z/N\mathbb Z)^\times$ be the unit corresponding to $v$ via `ZMod.unitOfCoprime`. Using irreducibility of the cyclotomic polynomial over $\mathbb Q$, `IsCyclotomicExtension.autEquivPow` gives an automorphism associated to $u$. On the chosen root `z N`, its action is $z N\mapsto z N^v$, by `autToPow_spec` and the definition of $u$. For an arbitrary $N$-th root $w$, `z_spec N` shows $w$ is a power of `z N`; applying $\sigma$ to that power gives $w^v$.

# D22. `Formalism.FrobeniusOrbits.Cond.fix`

Let $m,N$ be natural numbers with `NeZero m`, assume $h_m:m\mid N$. Let

$$
\iota:\texttt{Cyc }m\to_{\mathbb Q}\texttt{Cyc }N
$$

be a $\mathbb Q$-algebra homomorphism, let $\sigma$ be a $\mathbb Q$-algebra automorphism of `Cyc N`, and let $v$ be a natural number. Assume:

$$
\forall w\in\texttt{Cyc }N,\quad w^N=1 \implies \sigma(w)=w^v,
$$

and

$$
v\bmod m = 1\bmod m.
$$

Then for every $y\in\texttt{Cyc }m$,

$$
\sigma(\iota(y))=\iota(y).
$$

Proof: it suffices to prove $\sigma\circ\iota=\iota$ as $\mathbb Q$-algebra homomorphisms. By D19, `Cyc m` is generated by `z m`. The element $\iota(\texttt{z }m)$ is an $m$-th root and also an $N$-th root because $m\mid N$. Applying the power action of $\sigma$ gives

$$
\sigma(\iota(\texttt{z }m))=\iota(\texttt{z }m)^v.
$$

Since $\iota(\texttt{z }m)^m=1$ and $v\equiv 1\pmod m$, D13 gives $\iota(\texttt{z }m)^v=\iota(\texttt{z }m)$. Extensionality on the generating root then gives $\sigma(\iota(y))=\iota(y)$ for all $y$.

# D23. `Formalism.FrobeniusOrbits.Cond.cop_of_mod_one`

Let $v,n$ be natural numbers. If

$$
v\bmod n = 1\bmod n,
$$

then $v$ and $n$ are coprime. Proof: unfold `Nat.Coprime`; use `gcd_comm`, `gcd_rec`, the congruence hypothesis, `gcd_rec` again, and `gcd_one_right`.

# D24. `Formalism.FrobeniusOrbits.Cond.eq_zero_of_neg_eq`

Let $K$ be a field of characteristic zero and let $g\in K$. If $-g=g$, then $g=0$. Proof: the hypothesis gives $2g=0$. Since $K$ is a field, either $2=0$ or $g=0$; characteristic zero excludes $2=0$, so $g=0$.

# D25. `Formalism.FrobeniusOrbits.Cond.dvd_of_sq`

Let $p$ be prime, assume $h_{p4}:p\bmod 4=3$, let $m$ be a natural number with `NeZero m`, let $y\in\texttt{Cyc }m$, and assume

$$
y^2=-(p:\texttt{Cyc }m).
$$

Then $p\mid m$.

Proof: argue by contradiction, assuming $p\nmid m$. Since $p\equiv 3\pmod 4$, we have $p\ge 3$. Put $N=mp$. The Chinese remainder theorem gives a natural number $v$ with

$$
v\equiv 1\pmod m,\qquad v\equiv p-1\pmod p.
$$

D23 shows $v$ is coprime to $m$ and to $p$, hence to $mp=N$. By D21, there is an automorphism $\sigma$ of `Cyc N` acting as $w\mapsto w^v$ on all $N$-th roots of unity. By D20, there is an embedding $\iota:\texttt{Cyc }m\to\texttt{Cyc }N$. Since $v\equiv 1\pmod m$, D22 shows $\sigma$ fixes $\iota(y)$.

Choose a primitive $p$-th root $x$ in `Cyc N`, using D17. Since $v\equiv -1\pmod p$, D7 gives

$$
\sigma(\texttt{gs }p(x^p=1))=-\,\texttt{gs }p(x^p=1).
$$

Both $\iota(y)$ and the Gauss sum $g=\texttt{gs }p(x^p=1)$ square to $-(p:\texttt{Cyc }N)$: the first by applying $\iota$ to $y^2=-p$, the second by D5. Hence

$$
(\iota(y)-g)(\iota(y)+g)=0.
$$

Since the field `Cyc N` has no zero divisors, either $\iota(y)=g$ or $\iota(y)=-g$. Applying $\sigma$, the left side is fixed while the right side changes sign. D6 gives $g\neq 0$, and D24 rules out a nonzero element satisfying $-g=g$. Contradiction. Therefore $p\mid m$.

# D26. `Formalism.FrobeniusOrbits.Cond.layer_emb`

Let $n,q,d$ be natural numbers, with implicit prime instances for $q$ and $d$. Assume

$$
h_{q4}:q\bmod 4=3,\qquad h_{d4}:d\bmod 4=3.
$$

Let $L$ be a number field (a field with `NumberField` instance, universe-polymorphic), let $\zeta,a,b\in L$, and assume

$$
h:\texttt{IsLayer }n\ q\ d\ \zeta\ a\ b.
$$

Let $N$ be a natural number with `NeZero N`, and assume

$$
h_2:2^n\mid N,\qquad h_q:q\mid N,\qquad h_d:d\mid N.
$$

Then

$$
\operatorname{Nonempty}\bigl(L\to_{\mathbb Q}\texttt{Cyc }N\bigr).
$$

That is, there exists a $\mathbb Q$-algebra homomorphism from $L$ to `Cyc N`.

Proof: by D18, because $q\mid N$ and $d\mid N$, choose $g_q,g_d\in\texttt{Cyc }N$ with

$$
g_q^2=-q,\qquad g_d^2=-d.
$$

The `IsLayer` hypothesis gives that $\zeta$ is a primitive $2^n$-th root, $a^2=-q$, $b^2=-d$, and $\mathbb Q(\zeta,a,b)=L$. For $\zeta$, the polynomial $X^{2^n}-1$ has a primitive $2^n$-th root in `Cyc N` by D17 and splits by D15. For $a$, the polynomial $X^2+q$ splits by D16 using $g_q$; similarly $X^2+d$ splits by D16 using $g_d$. D14 shows the relevant elements are integral with splitting minimal polynomials. Since $\zeta,a,b$ generate $L$, `IntermediateField.nonempty_algHom_of_adjoin_splits` produces the desired homomorphism $L\to\texttt{Cyc }N$. The proof also uses the auxiliary fact that $X^2+C(c)\neq 0$ for natural $c$.

# D27. `Formalism.FrobeniusOrbits.Cond.emb_zero`

Let $q,d$ be natural numbers, with implicit prime instances. Assume

$$
h_{q4}:q\bmod 4=3,\qquad h_{d4}:d\bmod 4=3.
$$

Let $L$ be a number field in `Type`, let $\zeta,a,b\in L$, and assume

$$
h:\texttt{IsLayer }(0+2)\ q\ d\ \zeta\ a\ b.
$$

Let $N$ be a natural number with `NeZero N`, and assume $h_q:q\mid N$, $h_d:d\mid N$. Then

$$
\operatorname{Nonempty}\bigl(\texttt{hostE }\zeta\ a\ b \to_{\mathbb Q}\texttt{Cyc }N\bigr).
$$

Here `hostE ζ a b` is the intermediate field $\mathbb Q(a,b,\zeta+\zeta^{-1})$.

Proof: from $h$, $\zeta$ is a primitive $4$-th root. Then $\zeta^2=-1$ (because $(\zeta^2)^2=1$ but $\zeta^2\neq 1$), hence $\zeta+\zeta^{-1}=0$. Therefore

$$
\texttt{hostE }\zeta\ a\ b
= \mathbb Q(a,b,\zeta+\zeta^{-1})
= \mathbb Q(a,b,0).
$$

Rewrite `hostE ζ a b` as the adjoin of $\{a,b\}\cup\{\zeta+\zeta^{-1}\}$. Using D18 and $q\mid N,d\mid N$, choose square roots of $-q$ and $-d$ in `Cyc N`. Apply `IntermediateField.nonempty_algHom_adjoin_of_splits` to the generators $a,b,0$. For $a$ and $b$, D16 gives splitting of $X^2+q$ and $X^2+d$. For $0$, the polynomial $X^2+0$ splits using the zero square root. D14 supplies the integrality and splitting conditions for the minimal polynomials. This yields the required homomorphism from `hostE ζ a b` to `Cyc N`.

# D28. `Formalism.FrobeniusOrbits.Cond.two_dvd`

Let $e,q,d$ be natural numbers, assume $h_H:\texttt{HostHyp }q\ d$, and assume $h_e:e\neq 0$. Let $L$ be a number field in `Type`, let $\zeta,a,b\in L$, and assume

$$
h:\texttt{IsLayer }(e+2)\ q\ d\ \zeta\ a\ b.
$$

Let $m$ be a natural number with `NeZero m`, and let

$$
\varphi:\texttt{hostE }\zeta\ a\ b \to_{\mathbb Q}\texttt{Cyc }m
$$

be a $\mathbb Q$-algebra homomorphism. Then

$$
2^{e+2}\mid m.
$$

The hypothesis `h_H` is not used in the proof.

Proof: suppose $2^{e+2}\nmid m$. Write $m=2^j m'$ with $m'$ odd. Since $2^{e+2}\nmid m$, we have $j\le e+1$. Put $M=2^{e+1}m'$. Then $m\mid M$. Using D23, the number $1+M$ is coprime to $2M$: it is odd and congruent to $1$ modulo $M$. By D21, there is an automorphism $\sigma$ of `Cyc (2M)` acting as $w\mapsto w^{1+M}$ on all $2M$-th roots of unity. By D20, embed `Cyc m` into `Cyc M`, then into `Cyc (2M)`. Composing with $\varphi$ gives a homomorphism

$$
\psi:\texttt{hostE }\zeta\ a\ b\to\texttt{Cyc }(2M).
$$

Since $1+M\equiv 1\pmod M$ and $m\mid M$, D22 shows that $\sigma$ fixes every value of $\psi$.

By D17, choose a primitive $2^{e+2}$-th root $\omega$ in `Cyc (2M)`. Because $M=2^{e+1}m'$ with $m'$ odd, one has $\omega^M=-1$. Hence $\sigma(\omega)=-\omega$.

Define elements

$$
C_j=\zeta^{2^j}+(\zeta^{2^j})^{-1}\in\texttt{hostE }\zeta\ a\ b.
$$

They satisfy $C_{j+1}=C_j^2-2$, and $C_e=0$ because $\zeta$ is primitive of order $2^{e+2}$. An induction shows that for each $i\le e$, there is an odd $t$ such that

$$
\psi(C_{e-i})=(\omega^t)^{2^{e-i}}+((\omega^t)^{2^{e-i}})^{-1}.
$$

At $i=e$, this gives $\psi(C_0)=0$. Since $\psi$ is injective on the field `hostE ζ a b`, we get $C_0=0$. Thus

$$
\zeta+\zeta^{-1}=0,
$$

so $\zeta^2+1=0$, hence $\zeta^4=1$. But $e\neq 0$ implies $2^{e+2}\ge 8$, so a primitive $2^{e+2}$-th root cannot satisfy $\zeta^4=1$. Contradiction. Therefore $2^{e+2}\mid m$.

# D29. `Formalism.FrobeniusOrbits.hostConductor`

The theorem `hostConductor` proves the proposition `HostConductor` from the reference material. Unfolded, it states:

For all natural numbers $e,q,d$ with $\texttt{HostHyp }q\ d$, for every number field $L$ in `Type`, every $\zeta,a,b\in L$ satisfying

$$
\texttt{IsLayer }(e+2)\ q\ d\ \zeta\ a\ b,
$$

and every natural number $m>0$,

$$
\operatorname{Nonempty}\bigl(\texttt{hostE }\zeta\ a\ b \to_{\mathbb Q}\texttt{CyclotomicField }m\ \mathbb Q\bigr)
\iff
\bigl(\text{if }e=0\text{ then }q d\text{ else }2^{e+2}q d\bigr)\mid m.
$$

Equivalently, using `Cyc m` for `CyclotomicField m ℚ`, the left side is the existence of a $\mathbb Q$-algebra homomorphism from `hostE ζ a b` to `Cyc m`.

Proof: let $h_H:\texttt{HostHyp }q\ d$. From $h_H$ we get that $q,d$ are prime, $q\bmod 8=3$, $d\bmod 16=7$, and the Jacobi-symbol condition. In particular $q\bmod 4=3$ and $d\bmod 4=3$, and $q\neq d$, so $q$ and $d$ are coprime.

For the forward direction, suppose there is a $\mathbb Q$-algebra homomorphism

$$
\varphi:\texttt{hostE }\zeta\ a\ b\to\texttt{Cyc }m.
$$

The elements $a,b$ lie in `hostE ζ a b` (via the $E0$ summand). Applying $\varphi$ to $a^2=-q$ and $b^2=-d$ gives square roots of $-q$ and $-d$ in `Cyc m`. By D25 applied to $\varphi(a)$ and $\varphi(b)$, we obtain $q\mid m$ and $d\mid m$. Since $q$ and $d$ are coprime, $qd\mid m$. If $e=0$, this is the desired divisibility. If $e\neq 0$, D28 applied to $h_H$, $e\neq 0$, the `IsLayer` hypothesis, and $\varphi$ gives $2^{e+2}\mid m$. Since $2$ is coprime to $qd$, we combine this with $qd\mid m$ to get

$$
2^{e+2}qd\mid m.
$$

For the reverse direction, assume the stated divisibility of $m$. If $e=0$, then $qd\mid m$, so $q\mid m$ and $d\mid m$. D27, using $q\bmod 4=3$ and $d\bmod 4=3$, gives a $\mathbb Q$-algebra homomorphism `hostE ζ a b → Cyc m`.

If $e\neq 0$, the divisibility $2^{e+2}qd\mid m$ implies

$$
2^{e+2}\mid m,\qquad q\mid m,\qquad d\mid m.
$$

D26 applied to the `IsLayer` hypothesis gives a $\mathbb Q$-algebra homomorphism $L\to\texttt{Cyc }m$. Since `hostE ζ a b` is an intermediate field of $L$, composing with the canonical inclusion `hostE ζ a b → L` yields the required homomorphism `hostE ζ a b → Cyc m`. This proves the equivalence.
