---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/TeichmullerUnitAllPrimes.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves a chain of algebraic and analytic lemmas used to control quadratic coboundaries, unitary characters, power-series logarithms, and a \(2\)-adic model cocycle. Its culminating result is a Teichmüller-unit statement: for every odd prime \(p\), if a Witt vector \(\varepsilon\) over the algebraic closure of \(\mathbb F_p\) satisfies \(\varepsilon^{p^2-1}=-1\), then the Witt-vector Frobenius applied twice sends \(\varepsilon\) to \(-\varepsilon\). The central idea is to compare \(\varepsilon\) with its Frobenius square through the factorization of \(a^{p^2-1}-b^{p^2-1}\), then rule out the geometric-sum factor by reducing modulo \(p\).

Throughout, for a map \(\phi\) from an additive group to an abelian group, write
\[
B_\phi(u,v)=\phi(u+v)-\phi(u)-\phi(v).
\]
This expression is symmetric in \(u,v\). For a star ring, \(x^*\) denotes the involution.

<!-- lean: Formalism.HermitianLattices.ModelCocycles.adjoint_from_norm -->
**Lemma 1 (Adjoint from norm).** Let \(R\) be a commutative ring, let \(S\) be a commutative ring with involution, and suppose \(S\) is an \(R\)-algebra with structure map \(\iota:R\to S\). Let \(M\) be an \(S\)-module and \(Q\) an \(R\)-module. Let \(\varphi:M\to Q\) and \(\nu:S\to R\). Assume
\[
\iota(\nu(\beta))=\beta^*\beta\qquad(\beta\in S),
\]
and that for every \(r\in R\) and \(u,v\in M\),
\[
B_{\varphi}(u,\iota(r)v)=rB_{\varphi}(u,v).
\]
Let \(\alpha\in S^\times\) satisfy
\[
\varphi(\alpha u)=\nu(\alpha)\varphi(u)\qquad(u\in M).
\]
Then for all \(u,v\in M\),
\[
B_{\varphi}(\alpha u,v)=B_{\varphi}(u,\alpha^*v).
\]

*Proof.* For any \(u,v\in M\),
\[
B_{\varphi}(\alpha u,\alpha v)
=\varphi(\alpha(u+v))-\varphi(\alpha u)-\varphi(\alpha v)
=\nu(\alpha)B_{\varphi}(u,v).
\]
Put \(v=\alpha^{-1}w\). Using the \(R\)-linearity of \(B_{\varphi}\) in its second variable and the relation \(\iota(\nu(\alpha))=\alpha^*\alpha\), we obtain
\[
B_{\varphi}(\alpha u,w)
=\nu(\alpha)B_{\varphi}(u,\alpha^{-1}w)
=B_{\varphi}(u,\alpha^*\alpha\alpha^{-1}w)
=B_{\varphi}(u,\alpha^*w).
\]
The unit hypothesis on \(\alpha\) is used exactly to form \(\alpha^{-1}\). \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.adjoint_additive -->
**Lemma 2 (Additivity of the adjoint relation).** Let \(S\) be a commutative ring with involution, let \(M\) be an \(S\)-module, let \(Q\) be an abelian group, and let \(\varphi:M\to Q\). Suppose \(B_{\varphi}\) is additive in its first variable. Let \(\alpha,\beta\in S\). If
\[
B_{\varphi}(\alpha u,v)=B_{\varphi}(u,\alpha^*v),\qquad
B_{\varphi}(\beta u,v)=B_{\varphi}(u,\beta^*v)
\]
for all \(u,v\in M\), then
\[
B_{\varphi}((\alpha+\beta)u,v)
=B_{\varphi}(u,(\alpha+\beta)^*v)
\]
for all \(u,v\in M\).

*Proof.* Using additivity in the first variable, symmetry of \(B_{\varphi}\), additivity in the first variable again, and symmetry once more,
\[
\begin{aligned}
B_{\varphi}((\alpha+\beta)u,v)
&=B_{\varphi}(\alpha u,v)+B_{\varphi}(\beta u,v)\\
&=B_{\varphi}(u,\alpha^*v)+B_{\varphi}(u,\beta^*v)\\
&=B_{\varphi}(\alpha^*v,u)+B_{\varphi}(\beta^*v,u)\\
&=B_{\varphi}((\alpha^*+\beta^*)v,u)\\
&=B_{\varphi}(u,(\alpha+\beta)^*v).
\end{aligned}
\]
\(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.cross_terms_vanish -->
**Lemma 3 (Cross terms are two-torsion).** Let \(M,N,Q\) be abelian groups and let \(\Phi:M\times N\to Q\). Suppose \(B_{\Phi}\) is additive in its first variable and that
\[
\Phi(-x,y)=\Phi(x,y)
\]
for all \(x\in M\), \(y\in N\). Then for all such \(x,y\),
\[
2B_{\Phi}((x,0),(0,y))=0.
\]

*Proof.* Additivity in the first variable applied to \((0,0)+(0,0)=(0,0)\) gives
\[
B_{\Phi}((0,0),(0,y))=0.
\]
Then
\[
B_{\Phi}((x,0),(0,y))+B_{\Phi}((-x,0),(0,y))
=B_{\Phi}((0,0),(0,y))=0.
\]
The evenness hypothesis gives
\[
B_{\Phi}((-x,0),(0,y))=B_{\Phi}((x,0),(0,y)),
\]
so the displayed sum is \(2B_{\Phi}((x,0),(0,y))\), which therefore vanishes. \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.genus_one_character -->
**Lemma 4 (Genus-one character identity).** For every \(x=(x_1,x_2)\in(\mathbb Z/2)^2\),
\[
\eta(x)(-1)^{\rho(x_1+x_2)}
=(-1)^{\rho(x_1x_2)},
\]
where \(\eta(x)=1\) if \(x=0\) and \(\eta(x)=-1\) otherwise, and \(\rho\) denotes the representative in \(\{0,1\}\) of an element of \(\mathbb Z/2\).

*Proof.* There are four cases. At \((0,0)\) both sides are \(1\). At \((1,0)\) and \((0,1)\), the left side is \((-1)(-1)=1\) and the right side is \(1\). At \((1,1)\), the left side is \((-1)\cdot 1=-1\) and the right side is \(-1\). \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.split_component_vanishes -->
**Lemma 5 (A split component vanishes).** Let \(R\) be a commutative ring, let \(M,Q\) be \(R\)-modules, let \(\varphi:M\to Q\), and let \(a,\tilde a\in R\). Assume:
1. \(B_{\varphi}\) is additive in its first variable;
2. \(B_{\varphi}(ru,v)=rB_{\varphi}(u,v)\) for all \(r\in R\), \(u,v\in M\);
3. \(B_{\varphi}(au,v)=B_{\varphi}(u,\tilde av)\) for all \(u,v\in M\);
4. \(a-\tilde a\) is a unit of \(R\);
5. \(\varphi(-u)=\varphi(u)\) for all \(u\in M\);
6. \(\varphi(0)=0\);
7. \(Q\) has no nonzero two-torsion: \(q+q=0\) implies \(q=0\).

Then \(B_{\varphi}\) vanishes identically and \(\varphi\) vanishes identically.

*Proof.* For arbitrary \(u,v\in M\), using first-variable linearity, the adjunction relation, symmetry of \(B_{\varphi}\), first-variable linearity again, and symmetry,
\[
aB_{\varphi}(u,v)
=B_{\varphi}(au,v)
=B_{\varphi}(u,\tilde av)
=B_{\varphi}(\tilde av,u)
=\tilde aB_{\varphi}(v,u)
=\tilde aB_{\varphi}(u,v).
\]
Thus \((a-\tilde a)B_{\varphi}(u,v)=0\). Since \(a-\tilde a\) is a unit, \(B_{\varphi}(u,v)=0\). Next,
\[
0=B_{\varphi}(u,-u)
=\varphi(0)-\varphi(u)-\varphi(-u)
=-2\varphi(u),
\]
where we used \(\varphi(0)=0\) and evenness. The absence of nonzero two-torsion in \(Q\) gives \(\varphi(u)=0\). \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.equal_powers_formula -->
**Lemma 6 (Equal positive powers of unit power series).** Let \(R\) be a commutative integral domain of characteristic zero, let \(\Sigma\) be a set of variables, let \(N>0\), and let \(F,G\) be formal power series over \(R\) in the variables \(\Sigma\). If both \(F\) and \(G\) have constant term \(1\) and
\[
F^{N}=G^{N},
\]
then \(F=G\).

*Proof.* Factor
\[
F^{N}-G^{N}
=(F-G)\sum_{j=0}^{N-1}F^jG^{N-1-j}.
\]
The left side is zero. The multivariate power-series ring over an integral domain is an integral domain, so either \(F-G=0\), or the geometric sum factor is zero. If the sum factor were zero, applying the constant-term map would give
\[
\sum_{j=0}^{N-1}1=N=0,
\]
because both series have constant term \(1\). This contradicts characteristic zero and \(N>0\). Hence the sum factor is nonzero, and therefore \(F-G=0\). \(\square\)

Let \(\mathbb T=\{w\in\mathbb C:\lVert w\rVert_{\mathbb C}=1\}\) be the circle group, and let \(\mathcal U(E)\) denote the unitary subgroup of the units of a star field \(E\).

<!-- lean: Formalism.HermitianLattices.ModelCocycles.character_power_formula -->
**Lemma 7 (Powers of a character).** Let \(E\) be a field with involution, let \(\Psi\) be a finite set of ring homomorphisms \(E\to\mathbb C\), let \(A\) be a commutative group, let \(\iota:\mathcal U(E)\to A\) be a homomorphism, let \(K\le A\) be a subgroup, and let \(\chi:A\to\mathbb T\) be a character. Assume that \(\chi\) is trivial on \(K\), and that for every unitary \(z\in\mathcal U(E)\),
\[
\chi(\iota(z))=\prod_{\tau\in\Psi}\tau(z)^{-1}
\]
as complex numbers. Then for all \(t\in A\), \(h\in\mathbb N\), \(z\in\mathcal U(E)\), and \(k\in K\), if
\[
t^{h}=\iota(z)k,
\]
then
\[
\chi(t)^{h}=\prod_{\tau\in\Psi}\tau(z)^{-1}.
\]

*Proof.* Using multiplicativity and triviality on \(K\),
\[
\chi(t)^{h}
=\chi(t^{h})
=\chi(\iota(z)k)
=\chi(\iota(z))\chi(k)
=\chi(\iota(z)).
\]
The stated formula for \(\chi(\iota(z))\) completes the proof. \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.character_modulus_all -->
**Lemma 8 (Modulus of the character after arbitrary complex endomorphisms).** Let \(E\) be a field with involution, let \(\Psi\) be a finite set of ring homomorphisms \(E\to\mathbb C\), let \(A\) be a commutative group, let \(\iota:\mathcal U(E)\to A\) be a homomorphism, let \(K\le A\) be a subgroup, and let \(\chi:A\to\mathbb T\) be a character. Assume that every ring homomorphism \(\tau:E\to\mathbb C\) satisfies
\[
\tau(x^*)=\overline{\tau(x)}\qquad(x\in E).
\]
Assume also that \(\chi\) is trivial on \(K\), and that for every unitary \(z\in\mathcal U(E)\),
\[
\chi(\iota(z))=\prod_{\tau\in\Psi}\tau(z)^{-1}.
\]
Let \(t\in A\), \(h>0\), \(z\in\mathcal U(E)\), and \(k\in K\). If
\[
t^{h}=\iota(z)k,
\]
then for every ring endomorphism \(s:\mathbb C\to\mathbb C\),
\[
\lVert s(\chi(t))\rVert_{\mathbb C}=1.
\]

*Proof.* By Lemma 7,
\[
\chi(t)^{h}=\prod_{\tau\in\Psi}\tau(z)^{-1}.
\]
Apply \(s\) and take complex norms. For each \(\tau\in\Psi\), the unitary condition \(z^*z=1\) and the conjugation-compatibility hypothesis applied to \(s\circ\tau\) give
\[
\overline{s(\tau(z))}\,s(\tau(z))=1,
\]
hence \(\lVert s(\tau(z))\rVert_{\mathbb C}=1\). Therefore
\[
\lVert s(\chi(t))\rVert_{\mathbb C}^{h}=1.
\]
Since \(h>0\) and the norm is nonnegative, \(\lVert s(\chi(t))\rVert_{\mathbb C}=1\). \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.model_cocycle_exponent -->
**Lemma 9 (The model cocycle exponent identity).** Let \(E\) be a field of characteristic zero with involution, let \(V\) be an additive group, let \(h:V\times V\to E\), and let \(s\in E\). Assume \(h\) is additive in its first variable,
\[
h(u,v)=h(v,u)^*\qquad(u,v\in V),
\]
and \(s^*=-s\). Let \(x,y\in V\), and let \(a,b\in E\) be fixed by the involution. If
\[
h(x,y)=\frac{a+bs}{2},
\]
then
\[
\frac{b}{2}
-\frac{h(x+y,x+y)-h(x,x)-h(y,y)}{2}
=\frac{b-a}{2}.
\]

*Proof.* The Hermitian property together with additivity in the first variable gives additivity in the second variable. Hence
\[
h(x+y,x+y)
=h(x,x)+h(x,y)+h(y,x)+h(y,y).
\]
Also
\[
h(y,x)=h(x,y)^*
=\left(\frac{a+bs}{2}\right)^*
=\frac{a-bs}{2},
\]
because \(a,b\) are fixed and \(s^*=-s\). Thus the two cross terms add to \(a\), and
\[
\frac{b}{2}-\frac{a}{2}=\frac{b-a}{2}.
\]
\(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.isotropic_vector_zero -->
**Lemma 10 (Isotropic vectors give zero).** Let \(R\) be a commutative ring, let \(S\) be a commutative ring with involution which is an \(R\)-algebra via an injective structure map \(\iota:R\to S\). Let \(M\) be an \(S\)-module and \(Q\) an \(R\)-module. Let \(\varphi:M\to Q\) and \(\nu:S\to R\). Assume:
1. \(\iota(\nu(\alpha))=\alpha^*\alpha\) for all \(\alpha\in S\);
2. \(B_{\varphi}\) is additive in its first variable;
3. \(B_{\varphi}(\alpha u,v)=B_{\varphi}(u,\alpha^*v)\) for all \(\alpha\in S\), \(u,v\in M\);
4. \(\varphi(\alpha u)=\nu(\alpha)\varphi(u)\) for all \(\alpha\in S\), \(u\in M\).

Let \(I,J\) be finite sets, let \(c_{e i}\in S\) for \(e\in I\), \(i\in J\), and let \(t_e\in M\). If for all \(e,e'\in I\),
\[
\sum_{i\in J}c_{e i}^*c_{e' i}=0,
\]
then
\[
\sum_{i\in J}\varphi\left(\sum_{e\in I}c_{e i}t_e\right)=0.
\]

*Proof.* First, injectivity of \(\iota\) and the relation \(\iota(\nu(\alpha))=\alpha^*\alpha\) give \(\nu(0)=0\). Then \(\varphi(0)=\varphi(0\cdot0)=\nu(0)\varphi(0)=0\).

We prove by induction on finite subsets \(L\subseteq I\) that
\[
\sum_{i\in J}\varphi\left(\sum_{e\in L}c_{e i}t_e\right)=0.
\]
The empty set is handled by \(\varphi(0)=0\). For the induction step, fix \(a\in I\setminus L\) and put
\[
w_i=\sum_{e\in L}c_{e i}t_e.
\]
Then
\[
\varphi(c_{a i}t_a+w_i)
=\varphi(c_{a i}t_a)+\varphi(w_i)+B_{\varphi}(c_{a i}t_a,w_i).
\]
The sum of the middle terms is zero by the induction hypothesis. For the first terms,
\[
\varphi(c_{a i}t_a)=\nu(c_{a i})\varphi(t_a),
\]
and orthogonality with \(e=e'=a\), together with injectivity of \(\iota\), gives \(\sum_i\nu(c_{a i})=0\); hence the sum of these first terms is zero. Finally, using the adjunction relation and additivity of \(B_{\varphi}\) in its second variable,
\[
\sum_i B_{\varphi}(c_{a i}t_a,w_i)
=\sum_{e\in L}\sum_i B_{\varphi}\bigl(t_a,c_{a i}^*c_{e i}t_e\bigr)
=\sum_{e\in L}B_{\varphi}\left(t_a,\left(\sum_i c_{a i}^*c_{e i}\right)t_e\right)=0,
\]
where the last equality is orthogonality for the pair \(a,e\). Thus the induction step holds. Taking \(L=I\) gives the desired identity. \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.model_cocycle_order_two -->
**Lemma 11 (The \(2\)-adic model cocycle of order two).** Let \(d\in\mathbb N\) satisfy \(d\equiv7\pmod 8\). Let \(\mathbb Q_2\) be the field of \(2\)-adic numbers and \(\mathbb Z_2\) its ring of \(2\)-adic integers, with \(2\)-adic norm \(\lVert\cdot\rVert_2\). Then:
1. There exists \(\delta\in\mathbb Q_2\) with \(\delta^2=-d\).
2. For every such \(\delta\), the elements
\[
\lambda=\frac{1-\delta}{2\delta},\qquad
\mu=-\frac{1+\delta}{2\delta}
\]
satisfy \(\lVert\lambda\rVert_2\le1\), \(\lVert\mu\rVert_2\le1\), and for all \(a,b\in\mathbb Q_2\),
\[
\lambda\frac{a+b\delta}2
+\mu\frac{a-b\delta}2
=\frac{b-a}2.
\]

*Proof.* Write \(d+1=8m\). We use Hensel's lemma for \(\mathbb Z_2\): if \(F\in\mathbb Z_2[X]\), \(x_0\in\mathbb Z_2\), and \(\lVert F(x_0)\rVert_2<\lVert F'(x_0)\rVert_2^2\), then \(F\) has a root in \(\mathbb Z_2\). Apply this to \(F(X)=X^2+d\) and \(x_0=1\). Then
\[
F(1)=1+d=8m,\qquad F'(1)=2.
\]
Thus
\[
\lVert F(1)\rVert_2=\lVert8m\rVert_2\le 2^{-3}<2^{-2}=\lVert2\rVert_2^2=\lVert F'(1)\rVert_2^2,
\]
so Hensel gives \(z\in\mathbb Z_2\) with \(z^2+d=0\). Taking \(\delta=z\) gives the first assertion.

Now let \(\delta\in\mathbb Q_2\) satisfy \(\delta^2=-d\). Since \(d\equiv7\pmod8\), \(d\) is odd, so \(\lVert d\rVert_2=1\). Hence \(\lVert\delta\rVert_2^2=1\), so \(\lVert\delta\rVert_2=1\); in particular \(\delta\in\mathbb Z_2\) and \(\delta\ne0\). In \(\mathbb Z_2\),
\[
(1-\delta)(1+\delta)=1-\delta^2=1+d=8m=2(4m).
\]
Since \(2\) is prime in \(\mathbb Z_2\), it divides one of \(1-\delta\) or \(1+\delta\). If it divides one, it also divides the other because their sum is \(2\). Thus both factors are divisible by \(2\), so
\[
\lVert1-\delta\rVert_2\le\frac12,\qquad
\lVert1+\delta\rVert_2\le\frac12.
\]
Therefore
\[
\lVert\lambda\rVert_2\le\frac{1/2}{\lVert2\rVert_2\lVert\delta\rVert_2}=1,
\qquad
\lVert\mu\rVert_2\le1.
\]
For the identity, direct expansion gives
\[
(1-\delta)(a+b\delta)
-(1+\delta)(a-b\delta)
=2\delta(b-a).
\]
Dividing by \(4\delta\) and using \(\delta\ne0\) yields the claimed formula. \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.jets_of_log_unit -->
**Lemma 12 (Jets of a logarithm of a unit).** Let \(K\) be a field of characteristic zero, let \(R\subseteq K\) be a subring, and let \(U,f\in K[[X]]\) be formal power series. Suppose every coefficient of \(U\) lies in \(R\), the constant term of \(U\) is \(1\), and
\[
f'\,U=U'.
\]
Then for every \(n\ge1\),
\[
n!\,[X^{n}]f\in R.
\]

*Proof.* Write \(U=\sum_{j\ge0}u_jX^j\) and \(f'=\sum_{j\ge0}v_jX^j\). We first show \(v_j\in R\) for all \(j\), by strong induction on \(j\). Comparing the coefficient of \(X^j\) in \(f'U=U'\) gives
\[
v_j+\sum_{r=0}^{j-1}v_r u_{j-r}=(j+1)u_{j+1},
\]
where we used \(u_0=1\). Hence
\[
v_j=(j+1)u_{j+1}-\sum_{r=0}^{j-1}v_r u_{j-r}.
\]
All terms on the right lie in \(R\): the coefficients \(u_i\) do by hypothesis, the integers \((j+1)\) lie in \(R\), and the \(v_r\) for \(r<j\) lie in \(R\) by induction. Thus \(v_j\in R\).

Now let \(n\ge1\) and write \(n=k+1\). Since \(v_k=(k+1)[X^{k+1}]f\),
\[
n!\,[X^{n}]f
=(k+1)!\,[X^{k+1}]f
=k!\,v_k.
\]
Both \(k!\) and \(v_k\) lie in \(R\), so the product lies in \(R\). \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.teichmuller_unit_all_primes -->
**Theorem 13 (Teichmüller units for all odd primes).** Let \(p\) be an odd prime, let \(k=\overline{\mathbb F}_{p}\), and let \(W_{p}(k)\) be the ring of \(p\)-typical Witt vectors over \(k\). Let \(F\) denote the Witt-vector Frobenius. If \(\varepsilon\in W_{p}(k)\) satisfies
\[
\varepsilon^{p^2-1}=-1,
\]
then
\[
F^2(\varepsilon)=-\varepsilon.
\]

*Proof.* Set \(N=p^2-1\), \(a=F^2(\varepsilon)\), and \(b=-\varepsilon\). Since \(p\) is odd, \(p^2\) is odd and \(N\) is even. Also \(N+1=p^2\). Because \(F\) is a ring endomorphism,
\[
a^{N}
=F^2(\varepsilon^{N})
=F^2(-1)=-1,
\]
and, using that \(N\) is even,
\[
b^{N}
=(-\varepsilon)^{N}
=(-1)^{N}\varepsilon^{N}
=-1.
\]
Thus \(a^{N}=b^{N}\), so
\[
0=a^{N}-b^{N}
=(a-b)\sum_{i=0}^{N-1}a^i b^{N-1-i}.
\]
The ring \(W_{p}(k)\) is an integral domain, so either \(a=b\), which is the desired conclusion, or the sum factor is zero.

We rule out the second possibility. Let \(c:W_{p}(k)\to k\) be the constant-coefficient reduction modulo \(p\). It satisfies
\[
c(F(x))=c(x)^{p}.
\]
Put \(e=c(\varepsilon)\). From \(\varepsilon^{N}=-1\) we get \(e^{N}=-1\), hence
\[
c(a)=e^{p^2}=e^{N+1}=-e=c(b).
\]
If the sum factor were zero, applying \(c\) would give
\[
0=\sum_{i=0}^{N-1}c(a)^i c(b)^{N-1-i}
=Nc(b)^{N-1}.
\]
In \(k\) one has \(N=p^2-1\equiv-1\pmod{p}\), so
\[
Nc(b)^{N-1}
=-c(b)^{N-1}.
\]
But \(c(b)^{N}=-1\), so \(c(b)\ne0\), and therefore \(-c(b)^{N-1}\ne0\), a contradiction. Hence the sum factor is nonzero, and the integral-domain factorization forces \(a-b=0\). Therefore \(F^2(\varepsilon)=-\varepsilon\). \(\square\)
