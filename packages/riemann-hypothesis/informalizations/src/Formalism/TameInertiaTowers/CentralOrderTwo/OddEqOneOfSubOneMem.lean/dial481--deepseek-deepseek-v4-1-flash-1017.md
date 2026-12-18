---
module: "src/Formalism/TameInertiaTowers/CentralOrderTwo/OddEqOneOfSubOneMem.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the odd-primary part of the two-adic cyclotomic decomposition for layer fields of the shape
\[
L=\mathbb Q(\zeta_{2^n},\sqrt{-q},\sqrt{-d}),
\]
where \(q,d\) are distinct odd primes. The central results are that the Galois layer condition implies both the tame inertia condition and the Frobenius layer condition: inertia at \(q\) and \(d\) is described by two sign-change subgroups, and Frobenius at an odd prime \(p\neq q,d\) is described by the cyclotomic exponent \(p\bmod 2^n\) together with the Jacobi symbols \(\bigl(\frac{-q}{p}\bigr)\) and \(\bigl(\frac{-d}{p}\bigr)\). The module also proves the kernel-length identity for multiplication by \(u-1\) on \(\mathbb Z/2^N\mathbb Z\).

We use the following notation throughout. For a number field \(L\), let \(O_L\) be its ring of integers. An ideal \(P\) of \(O_L\) lies over a natural number \(p\) when \(P\cap\mathbb Z=p\mathbb Z\). For \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\) and \(x\in L\), define
\[
\operatorname{sgn}(\sigma,x)=
\begin{cases}
1,&\sigma x=x,\\
-1,&\sigma x\neq x,
\end{cases}
\]
viewed as an element of \(\{\pm1\}\). An automorphism \(\sigma\) is an arithmetic Frobenius at a prime ideal \(P\) over \(p\) when \(\sigma y\equiv y^p\pmod P\) for every \(y\in O_L\). The inertia subgroup at \(P\) is
\[
I_P=\{\sigma\in\operatorname{Gal}(L/\mathbb Q):\sigma y-y\in P\text{ for all }y\in O_L\}.
\]
The ramification index of \(P\) over \(p\) is written \(e(P\mid p)\). For \(n\ge0\), set
\[
H_n=(\mathbb Z/2^n\mathbb Z)^\times\times\{\pm1\}\times\{\pm1\}.
\]
We write \(\bigl(\frac{c}{p}\bigr)\) for the Jacobi symbol, \(v_2\) for the \(2\)-adic valuation on integers, and \(|S|\) for the cardinality of a set or group \(S\) (taking the value \(0\) when \(S\) is infinite).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_intCast_mem_iff -->
**Lemma 1 (Integral multiples in an ideal over \(p\)).** Let \(L\) be a number field, let \(p\) be a natural number, and let \(P\) be an ideal of \(O_L\) lying over \(p\). For \(n\in\mathbb Z\) viewed in \(O_L\),
\[
n\in P\quad\Longleftrightarrow\quad p\mid n.
\]

Proof. Since \(P\) lies over \(p\), its contraction to \(\mathbb Z\) is the principal ideal \(p\mathbb Z\). Thus \(n\in P\) is equivalent to \(n\in p\mathbb Z\), i.e., to \(p\mid n\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_card_under -->
**Lemma 2 (Cardinality of the quotient by the contraction).** With the same hypotheses as Lemma 1,
\[
\bigl|\mathbb Z/(P\cap\mathbb Z)\bigr|=p.
\]

Proof. By lying over, \(P\cap\mathbb Z=p\mathbb Z\). Hence the quotient is \(\mathbb Z/p\mathbb Z\). If \(p>0\), its cardinality is \(p\); if \(p=0\), it is infinite and its cardinality is \(0\) by convention. In both cases the displayed equality holds.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_natCast_not_mem -->
**Lemma 3 (Natural numbers not divisible by \(p\) avoid \(P\)).** With the same hypotheses as Lemma 1, if \(m\in\mathbb N\) and \(p\nmid m\), then \(m\notin P\) (where \(m\) is viewed in \(O_L\)).

Proof. If \(m\in P\), then viewing \(m\) as an integer in \(\mathbb Z\), Lemma 1 gives \(p\mid m\), a contradiction.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_two_pow_not_dvd -->
**Lemma 4 (Odd primes do not divide powers of two).** If \(r\) is prime and \(r\neq2\), then \(r\nmid 2^n\) for every \(n\in\mathbb N\).

Proof. If \(r\mid 2^n\), then the prime \(r\) divides the prime \(2\), so \(r=2\), contrary to the hypothesis.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_coe_smul -->
**Lemma 5 (Integral action agrees with field action).** Let \(L\) be a number field, let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\), and let \(X\in O_L\). Then the image in \(L\) of \(\sigma\cdot X\in O_L\) is \(\sigma(X)\).

Proof. This is the defining compatibility of the induced action of \(\operatorname{Gal}(L/\mathbb Q)\) on the ring of integers.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_sgn_spec -->
**Lemma 6 (Sign rule for square roots).** Let \(L\) be a field with a \(\mathbb Q\)-algebra structure. Let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\), let \(x\in L\), and let \(c\in\mathbb Z\). If \(x^2=c\) in \(L\), then
\[
\sigma x=\operatorname{sgn}(\sigma,x)\,x.
\]

Proof. If \(\sigma x=x\), the claim is immediate. Otherwise \(\sigma x\neq x\). Since \(\sigma\) fixes \(c\),
\[
(\sigma x)^2=\sigma(x^2)=x^2.
\]
Hence \((\sigma x-x)(\sigma x+x)=0\). Because \(L\) is a field and \(\sigma x-x\neq0\), we get \(\sigma x+x=0\), so \(\sigma x=-x\). This is exactly the assertion that the sign is \(-1\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_lift -->
**Lemma 7 (Lifting square roots to algebraic integers).** Let \(L\) be a number field, let \(x\in L\), and let \(c\in\mathbb Z\). If \(x^2=c\) in \(L\), then there exists \(X\in O_L\) whose image in \(L\) is \(x\) and which satisfies \(X^2=c\) in \(O_L\).

Proof. Since \(x\) is a root of \(T^2-c\), it is integral over \(\mathbb Z\). Hence \(x\) belongs to the ring of integers \(O_L\). Let \(X\) be \(x\) viewed as an element of \(O_L\). The equation \(X^2=c\) in \(O_L\) follows from \(x^2=c\) in \(L\) and injectivity of \(O_L\hookrightarrow L\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_smul_lift -->
**Lemma 8 (Sign rule on an integral lift).** Let \(L\) be a number field, let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\), let \(x\in L\), and let \(c\in\mathbb Z\) with \(x^2=c\) in \(L\). If \(X\in O_L\) maps to \(x\) in \(L\), then
\[
\sigma\cdot X=\operatorname{sgn}(\sigma,x)\,X.
\]

Proof. Compare both sides in \(L\). By Lemma 5, the left side becomes \(\sigma x\). By Lemma 6, \(\sigma x=\operatorname{sgn}(\sigma,x)x\). Since \(X\) maps to \(x\), the equality descends back to \(O_L\) by injectivity of \(O_L\hookrightarrow L\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_eq_one_of_sub_one_mem -->
**Lemma 9 (A root of unity congruent to one modulo an ideal is one).** Let \(S\) be a commutative domain, let \(P\) be an ideal of \(S\), let \(\eta\in S\), and let \(m\in\mathbb N\). If \(\eta^m=1\), \(m\cdot 1_S\notin P\), and \(\eta-1\in P\), then \(\eta=1\).

Proof. Suppose \(\eta\neq1\). Since \(S\) is a domain, \(\eta-1\neq0\), and from
\[
(\eta-1)(1+\eta+\cdots+\eta^{m-1})=\eta^m-1=0
\]
we get
\[
1+\eta+\cdots+\eta^{m-1}=0.
\]
For each \(i\), the element \(\eta^i-1\) is a multiple of \(\eta-1\), hence lies in \(P\). Therefore
\[
\sum_{i=0}^{m-1}(\eta^i-1)\in P.
\]
But this sum equals \(-m\cdot 1_S\), so \(-m\cdot 1_S\in P\), hence \(m\cdot 1_S\in P\), contradicting the hypothesis \(m\cdot 1_S\notin P\). Hence \(\eta=1\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_frob_sgn -->
**Theorem 10 (Frobenius sign is the Jacobi symbol).** Let \(L\) be a number field, let \(p\) be an odd prime, let \(P\) be a prime ideal of \(O_L\) lying over \(p\), and let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\) be an arithmetic Frobenius at \(P\). Let \(x\in L\) and \(c\in\mathbb Z\) satisfy \(x^2=c\) in \(L\) and \(p\nmid c\). Then
\[
\operatorname{sgn}(\sigma,x)=\left(\frac{c}{p}\right),
\]
where the left side is viewed as an integer \(\pm1\).

Proof. By Lemma 7, choose \(A\in O_L\) mapping to \(x\) in \(L\) with \(A^2=c\) in \(O_L\). If \(A\in P\), then \(c=A^2\in P\), and Lemma 1 would give \(p\mid c\), contrary to \(p\nmid c\). Thus \(A\notin P\). Lemma 8 gives
\[
\sigma\cdot A=\varepsilon A,\qquad \varepsilon=\operatorname{sgn}(\sigma,x)\in\{\pm1\}.
\]
Since \(\sigma\) is a Frobenius at \(P\), \(\sigma\cdot A\equiv A^p\pmod P\). Because \(p\) is odd,
\[
A^p=A(A^2)^{(p-1)/2}=A\,c^{(p-1)/2}.
\]
Euler’s criterion gives
\[
c^{(p-1)/2}\equiv \left(\frac{c}{p}\right)\pmod p.
\]
Therefore
\[
\left(\varepsilon-\left(\frac{c}{p}\right)\right)A\in P.
\]
Since \(P\) is prime and \(A\notin P\), we get \(\varepsilon-\bigl(\frac{c}{p}\bigr)\in P\). The difference lies in \(\{0,\pm2\}\). If it were \(\pm2\), Lemma 1 would force the odd prime \(p\) to divide \(2\), impossible. Hence \(\varepsilon=\bigl(\frac{c}{p}\bigr)\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_autToPow_smul -->
**Lemma 11 (Action on the integral primitive root).** Let \(L\) be a number field, let \(n\in\mathbb N\), and let \(\zeta\in L\) be a primitive \(2^n\)-th root of unity. Let \(Z\in O_L\) be the image of \(\zeta\) in the ring of integers. For \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\), let \(\omega_\zeta(\sigma)\in(\mathbb Z/2^n\mathbb Z)^\times\) be the unit with \(\sigma\zeta=\zeta^{\omega_\zeta(\sigma)}\), and let \(\nu_\zeta(\sigma)\) be its natural representative modulo \(2^n\). Then
\[
\sigma\cdot Z=Z^{\nu_\zeta(\sigma)}.
\]

Proof. The equality \(\sigma\zeta=\zeta^{\nu_\zeta(\sigma)}\) holds in \(L\) by the definition of \(\omega_\zeta(\sigma)\). Lemma 5 identifies the action on \(Z\in O_L\) with the action on \(\zeta\in L\), and the natural representative gives the stated power.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_cyc_inertia -->
**Lemma 12 (Inertia at an odd prime fixes the cyclotomic root).** Let \(L\) be a number field, let \(n\in\mathbb N\), and let \(\zeta\in L\) be a primitive \(2^n\)-th root of unity. Let \(r\) be an odd prime, let \(P\) be a prime ideal of \(O_L\) lying over \(r\), and let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\) satisfy \(\sigma x-x\in P\) for all \(x\in O_L\). Then
\[
\omega_\zeta(\sigma)=1.
\]

Proof. Let \(Z\in O_L\) be the image of \(\zeta\), and let \(\nu=\nu_\zeta(\sigma)\) be the natural representative of \(\omega_\zeta(\sigma)\). Lemma 11 gives \(\sigma\cdot Z=Z^\nu\), so the inertia hypothesis gives \(Z^\nu-Z\in P\). Set
\[
\eta=Z^\nu Z^{2^n-1}.
\]
Since \(Z^{2^n}=1\), we have \(\eta^{2^n}=1\), and
\[
\eta-1=(Z^\nu-Z)Z^{2^n-1}\in P.
\]
The prime \(r\) is odd, so \(r\nmid 2^n\) by Lemma 4. Since \(P\) lies over \(r\), Lemma 3 gives \(2^n\notin P\). Lemma 9 applied with \(m=2^n\) yields \(\eta=1\). Thus
\[
Z^{\nu+2^n-1}=1.
\]
Because \(Z\) has exact order \(2^n\), this forces \(\nu\equiv1\pmod{2^n}\). Hence \(\omega_\zeta(\sigma)=1\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_cyc_frob -->
**Lemma 13 (Frobenius acts on the cyclotomic root by \(p\)).** Let \(L\) be a number field, let \(n\in\mathbb N\), and let \(\zeta\in L\) be a primitive \(2^n\)-th root of unity. Let \(p\) be an odd prime, let \(P\) be a prime ideal of \(O_L\) lying over \(p\), and let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\) be an arithmetic Frobenius at \(P\). Then the underlying element of \(\omega_\zeta(\sigma)\) in \(\mathbb Z/2^n\mathbb Z\) equals the class of \(p\), i.e.
\[
\omega_\zeta(\sigma)\equiv p\pmod{2^n}.
\]

Proof. Let \(Z\in O_L\) be the image of \(\zeta\), and let \(\nu=\nu_\zeta(\sigma)\). Lemma 11 gives \(\sigma\cdot Z=Z^\nu\). Since \(Z^{2^n}=1\) and \(2^n\notin P\) by Lemma 4 and Lemma 3, the Frobenius congruence gives
\[
Z^\nu\equiv \sigma\cdot Z\equiv Z^p\pmod P.
\]
The element \(Z\) has exact order \(2^n\). Because \(2^n\notin P\), Lemma 9 shows that a congruence \(Z^a\equiv Z^b\pmod P\) forces \(a\equiv b\pmod{2^n}\). Hence \(\nu\equiv p\pmod{2^n}\), which is the assertion.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_sgn_inertia -->
**Lemma 14 (Inertia at an odd prime fixes square roots of nondivisible integers).** Let \(L\) be a number field, let \(r\) be an odd prime, let \(P\) be a prime ideal of \(O_L\) lying over \(r\), and let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\) satisfy \(\sigma x-x\in P\) for all \(x\in O_L\). Let \(y\in L\) and \(s\in\mathbb N\) satisfy \(y^2=-s\) in \(L\) and \(r\nmid s\). Then
\[
\operatorname{sgn}(\sigma,y)=1.
\]

Proof. Suppose \(\operatorname{sgn}(\sigma,y)=-1\). By Lemma 7, choose \(Y\in O_L\) mapping to \(y\) in \(L\) with \(Y^2=-s\) in \(O_L\). Lemma 8 gives \(\sigma\cdot Y=-Y\). The inertia hypothesis gives \(\sigma\cdot Y-Y\in P\), hence \(-2Y\in P\), so \(2Y\in P\). Since \(r\) is odd, \(2\notin P\) by Lemma 3. Because \(P\) is prime, it follows that \(Y\in P\). Then \(Y^2=-s\in P\). Lemma 1 gives \(r\mid -s\), hence \(r\mid s\), contradicting \(r\nmid s\). Therefore the sign is \(1\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_card -->
**Theorem 15 (Cardinality of inertia equals ramification index).** Let \(L/\mathbb Q\) be a finite Galois extension, let \(r\) be a prime, and let \(P\) be a prime ideal of \(O_L\) lying over \(r\). Then
\[
|I_P|=e(P\mid r).
\]

Proof. This is the standard Galois-theoretic identity for the inertia subgroup: in a finite Galois extension, the inertia subgroup at a prime \(P\) has cardinality equal to the ramification index of \(P\) over the rational prime below it.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_ram_ne_one -->
**Theorem 16 (A square root of minus a prime forces ramification).** Let \(L\) be a number field, let \(r\) be any prime, let \(P\) be a prime ideal of \(O_L\) lying over \(r\), and let \(x\in L\) satisfy \(x^2=-r\) in \(L\). Then
\[
e(P\mid r)\neq1.
\]

Proof. By Lemma 7, choose \(A\in O_L\) mapping to \(x\) in \(L\) with \(A^2=-r\) in \(O_L\). Since \(P\) lies over \(r\), we have \(r\in P\), hence \(-r\in P\). Thus \(A^2\in P\). Because \(P\) is prime, \(A\in P\). Hence
\[
r=-A^2\in P^2.
\]
If \(e(P\mid r)=1\), then the rational prime \(r\) would occur in the factorization of \(r O_L\) with exponent \(1\), so \(r\notin P^2\). This contradiction gives \(e(P\mid r)\neq1\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_inertia_back -->
**Theorem 17 (Recognizing inertia from a two-valued map).** Let \(L/\mathbb Q\) be finite Galois. Let \(G\) be a set with a distinguished element \(1\in G\), let \(f:\operatorname{Gal}(L/\mathbb Q)\to G\) be injective, and suppose \(f(1)=1\). Let \(t\in G\), let \(r\) be a prime, and let \(P\) be a prime ideal of \(O_L\) lying over \(r\). Assume that every inertia element \(\tau\in I_P\) satisfies \(f(\tau)=1\) or \(f(\tau)=t\). If \(e(P\mid r)\neq1\) and \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\) satisfies \(f(\sigma)=t\), then \(\sigma\in I_P\).

Proof. Suppose \(\sigma\notin I_P\). For any \(\tau\in I_P\), the hypothesis gives \(f(\tau)=1\) or \(f(\tau)=t\). If \(f(\tau)=t=f(\sigma)\), injectivity gives \(\tau=\sigma\), contradicting \(\sigma\notin I_P\). Hence \(f(\tau)=1\). Since \(f(1)=1\), injectivity gives \(\tau=1\). Thus \(I_P=\{1\}\), so \(|I_P|=1\). By Theorem 15, \(e(P\mid r)=1\), contradicting the hypothesis. Therefore \(\sigma\in I_P\).

For \(n\ge0\), let \(J_n\) be the subgroup of \(H_n\) generated by \((1,-1,1)\), and let \(K_n\) be the subgroup generated by \((1,1,-1)\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_mem_Iq -->
**Lemma 18 (The subgroup generated by one sign change).** For every \(n\ge0\) and every \(g\in H_n\),
\[
g\in J_n\quad\Longleftrightarrow\quad g=1\text{ or }g=(1,-1,1).
\]

Proof. The generator \((1,-1,1)\) has order \(2\), so its powers are exactly \(1\) and itself.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.odd_mem_Id -->
**Lemma 19 (The subgroup generated by the other sign change).** For every \(n\ge0\) and every \(g\in H_n\),
\[
g\in K_n\quad\Longleftrightarrow\quad g=1\text{ or }g=(1,1,-1).
\]

Proof. The generator \((1,1,-1)\) has order \(2\), so its powers are exactly \(1\) and itself.

We now define the layer hypotheses. Say that a pair of natural numbers \((q,d)\) is an *odd prime pair* if \(q\) and \(d\) are distinct odd primes. For \(n\ge1\), an odd prime pair \((q,d)\), a number field \(L\), and \(\zeta,a,b\in L\), say that \((L,\zeta,a,b)\) is a *layer* for \((n,q,d)\) if \(\zeta\) is a primitive \(2^n\)-th root of unity, \(a^2=-q\), \(b^2=-d\), and \(L=\mathbb Q(\zeta,a,b)\). For such data and \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\), define
\[
\operatorname{gal}(\sigma)=(\omega_\zeta(\sigma),\operatorname{sgn}(\sigma,a),\operatorname{sgn}(\sigma,b))\in H_n.
\]
The *Galois layer condition* asserts that for every \(n\ge1\), every odd prime pair \((q,d)\), and every layer \((L,\zeta,a,b)\) for \((n,q,d)\), the extension \(L/\mathbb Q\) is Galois, \([L:\mathbb Q]=2^{n+1}\), and \(\operatorname{gal}\) is a bijective group homomorphism onto \(H_n\).

The *tame inertia condition* asserts that for every such layer, for every prime ideal \(P\) of \(O_L\) lying over \(q\) and every \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\),
\[
\sigma\in I_P\quad\Longleftrightarrow\quad \operatorname{gal}(\sigma)\in J_n,
\]
and for every prime ideal \(P\) of \(O_L\) lying over \(d\),
\[
\sigma\in I_P\quad\Longleftrightarrow\quad \operatorname{gal}(\sigma)\in K_n.
\]

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.layerInertiaTame_of -->
**Theorem 20 (Layer Galois data gives tame inertia).** If the Galois layer condition holds, then the tame inertia condition holds.

Proof. Fix a layer, and let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\).

First let \(P\) be a prime over \(q\). If \(\sigma\in I_P\), Lemma 12 with \(r=q\) gives \(\omega_\zeta(\sigma)=1\). Lemma 14 with \(r=q\), \(y=b\), and \(s=d\) gives \(\operatorname{sgn}(\sigma,b)=1\), since \(q\nmid d\). Thus
\[
\operatorname{gal}(\sigma)=(1,\pm1,1),
\]
which by Lemma 18 lies in \(J_n\). Conversely, if \(\operatorname{gal}(\sigma)\in J_n\), then Lemma 18 gives \(\operatorname{gal}(\sigma)=1\) or \((1,-1,1)\). In the first case, injectivity of \(\operatorname{gal}\) and \(\operatorname{gal}(1)=1\) give \(\sigma=1\), so \(\sigma\in I_P\). In the second case, apply Theorem 17 with \(G=H_n\), \(f=\operatorname{gal}\), \(t=(1,-1,1)\), and \(r=q\). The map \(\operatorname{gal}\) is injective and \(\operatorname{gal}(1)=1\) by the Galois layer condition. The forward direction just proved says every inertia element maps to \(1\) or \(t\). The ramification index \(e(P\mid q)\neq1\) by Theorem 16 applied to \(a\), since \(a^2=-q\). Hence Theorem 17 gives \(\sigma\in I_P\).

The argument over \(d\) is symmetric. If \(\sigma\in I_P\), Lemma 12 with \(r=d\) gives \(\omega_\zeta(\sigma)=1\), and Lemma 14 with \(r=d\), \(y=a\), and \(s=q\) gives \(\operatorname{sgn}(\sigma,a)=1\), since \(d\nmid q\). Thus \(\operatorname{gal}(\sigma)=(1,1,\pm1)\), which lies in \(K_n\) by Lemma 19. Conversely, if \(\operatorname{gal}(\sigma)\in K_n\), then either \(\sigma=1\) or \(\operatorname{gal}(\sigma)=(1,1,-1)\). In the latter case, apply Theorem 17 with \(t=(1,1,-1)\) and \(r=d\). The ramification index \(e(P\mid d)\neq1\) by Theorem 16 applied to \(b\), since \(b^2=-d\). Hence \(\sigma\in I_P\).

The *Frobenius layer condition* asserts that for every such layer, every odd prime \(p\neq q,d\), and every prime ideal \(P\) of \(O_L\) lying over \(p\), an arithmetic Frobenius at \(P\) exists, and for every \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\), \(\sigma\) is an arithmetic Frobenius at \(P\) if and only if
\[
\omega_\zeta(\sigma)\equiv p\pmod{2^n},\qquad
\operatorname{sgn}(\sigma,a)=\left(\frac{-q}{p}\right),\qquad
\operatorname{sgn}(\sigma,b)=\left(\frac{-d}{p}\right).
\]

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.layerFrob_of -->
**Theorem 21 (Layer Galois data gives Frobenius description).** If the Galois layer condition holds, then the Frobenius layer condition holds.

Proof. Fix a layer, an odd prime \(p\neq q,d\), and a prime ideal \(P\) over \(p\). The residue field \(O_L/P\) is finite because \(P\) lies over the nonzero prime \(p\). Since \(L/\mathbb Q\) is Galois, an arithmetic Frobenius at \(P\) exists. Choose one, say \(\tau\).

If \(\sigma\) is an arithmetic Frobenius at \(P\), Lemma 13 gives \(\omega_\zeta(\sigma)\equiv p\pmod{2^n}\). Theorem 10 applied to \(a\) and \(c=-q\) gives
\[
\operatorname{sgn}(\sigma,a)=\left(\frac{-q}{p}\right),
\]
because \(p\nmid q\). Similarly, applying Theorem 10 to \(b\) and \(c=-d\) gives
\[
\operatorname{sgn}(\sigma,b)=\left(\frac{-d}{p}\right),
\]
because \(p\nmid d\).

Conversely, suppose \(\sigma\) satisfies these three equalities. By the forward direction, the Frobenius element \(\tau\) has the same three components. Hence \(\operatorname{gal}(\sigma)=\operatorname{gal}(\tau)\). Since \(\operatorname{gal}\) is injective by the Galois layer condition, we get \(\sigma=\tau\). Therefore \(\sigma\) is an arithmetic Frobenius at \(P\).

The *kernel-length identity* asserts that for every \(N\in\mathbb N\) and every integer \(u\neq1\),
\[
\bigl|\{x\in\mathbb Z/2^N\mathbb Z:(u-1)x=0\}\bigr|
=
2^{\min\left(N,v_2(u-1)\right)}.
\]

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.invLength -->
**Theorem 22 (Kernel length modulo powers of two).** The kernel-length identity holds.

Proof. Let \(c\) be the class of \(u-1\) in \(\mathbb Z/2^N\mathbb Z\), and let \(f(x)=cx\). The set in the statement is \(\ker f\). Put \(k=|u-1|\), which is positive because \(u\neq1\). Since \(c\equiv\pm k\pmod{2^N}\), the additive order of \(c\) is
\[
\frac{2^N}{\gcd(2^N,k)}.
\]
The image of \(f\) is the cyclic subgroup generated by \(c\), so its cardinality is this same order. By the first isomorphism theorem for additive groups,
\[
|\ker f|\cdot|\operatorname{im}f|=2^N.
\]
Hence
\[
|\ker f|=\gcd(2^N,k)=2^{\min(N,v_2(u-1))}.
\]
This is exactly the asserted formula.
