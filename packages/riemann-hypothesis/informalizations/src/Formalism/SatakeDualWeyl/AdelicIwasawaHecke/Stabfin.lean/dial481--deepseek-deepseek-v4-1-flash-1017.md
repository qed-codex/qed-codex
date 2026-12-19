---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Stabfin.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves that a natural stabilizer group attached to a totally definite Hermitian form over a number field is finite. The central objects are a Hermitian form
\[
H_\sigma(J;x,y)=\sum_{i,j}\sigma(x_i)J_{ij}y_j
\]
associated with a matrix \(J\) and a ring endomorphism \(\sigma\), the corresponding unitary group, and the stabilizer of a finite \(\mathcal O_E\)-submodule of \(E^n\). The main theorem states that, under total definiteness and a compatibility condition between \(\sigma\) and every complex embedding, the intersection of these two subgroups is finite. The proof reduces integrality and boundedness to two elementary ingredients: a common integral denominator for finite families of algebraic numbers, and an entrywise bound for unitary matrices obtained from a Cauchy–Schwarz identity.

For a commutative ring \(\mathcal R\), a ring endomorphism \(\varsigma\) of \(\mathcal R\), a finite index set \(\mathcal I\), a matrix \(\mathcal Q=(Q_{ij})_{i,j\in\mathcal I}\) over \(\mathcal R\), and vectors \(r,s\in\mathcal R^{\mathcal I}\), write
\[
H_\varsigma(\mathcal Q;r,s)=\sum_{i\in\mathcal I}\sum_{j\in\mathcal I}\varsigma(r_i)Q_{ij}s_j .
\]
When \(\mathcal R=\mathbb C\) and \(\varsigma\) is complex conjugation, write \(H_{\bar{}}\) for \(H_\varsigma\). The \(\varsigma\)-twisted transpose \(\operatorname{ct}_\varsigma(\mathcal Q)\) is defined by
\[
(\operatorname{ct}_\varsigma(\mathcal Q))_{ij}=\varsigma(Q_{ji}).
\]
The matrix \(\mathcal Q\) is Hermitian with respect to \(\varsigma\) when \(\operatorname{ct}_\varsigma(\mathcal Q)=\mathcal Q\), equivalently \(\varsigma(Q_{ji})=Q_{ij}\) for all \(i,j\).

Let \(F_0\) be a field, \(E_0\) an \(F_0\)-algebra, \(\mathcal I_0\) a finite index set, \(\sigma_0:E_0\to E_0\) an \(F_0\)-algebra endomorphism, \(\mathcal Q_0\) an \(\mathcal I_0\times\mathcal I_0\) matrix over \(E_0\), and \(\iota_0:F_0\to\mathbb R\) a ring homomorphism. Say that \(\mathcal Q_0\) is definite at \(\iota_0\) if either for every nonzero \(r_0\in E_0^{\mathcal I_0}\) there is \(a_0\in F_0\) with
\[
H_{\sigma_0}(\mathcal Q_0;r_0,r_0)=\mathbf 1_{E_0}(a_0)
\quad\text{and}\quad
\iota_0(a_0)>0,
\]
or the same holds with \(\iota_0(a_0)<0\) in place of \(\iota_0(a_0)>0\). Here \(\mathbf 1_{E_0}:F_0\to E_0\) is the algebra structure map. The form is totally definite when \(F_0\) is a totally real number field and the form is definite at every ring homomorphism \(F_0\to\mathbb R\).

For a number field \(E\), let \(\mathcal O_E\) denote its ring of integers. For a finite index set \(N\), an endomorphism \(\sigma\) of a commutative ring \(E\), and a matrix \(J\) over \(E\), define the unitary group
\[
U_\sigma(J)=\{g\in \operatorname{GL}_N(E): \operatorname{ct}_\sigma(g)Jg=J\}.
\]
For an \(\mathcal O_E\)-submodule \(\Lambda\subseteq E^N\), define its stabilizer
\[
\operatorname{Stab}(\Lambda)=\{g\in \operatorname{GL}_N(E): \forall x\in E^N,\ x\in\Lambda \iff gx\in\Lambda\}.
\]
The level is the intersection
\[
\operatorname{Lev}_\sigma(J,\Lambda)=U_\sigma(J)\cap \operatorname{Stab}(\Lambda).
\]
The stabilizer finiteness property asserts that, for every number-field extension \(F\subset E\), every finite \(N\), every \(F\)-algebra endomorphism \(\sigma\) of \(E\), and every matrix \(J\) over \(E\) such that

1. \(\tau(\sigma(z))=\overline{\tau(z)}\) for every ring homomorphism \(\tau:E\to\mathbb C\) and every \(z\in E\);
2. \(J\) is Hermitian with respect to \(\sigma\);
3. \(\det J\) is a unit of \(E\);
4. the form \(H_\sigma(J;\cdot,\cdot)\) is totally definite;

and for every finite \(\mathcal O_E\)-submodule \(\Lambda\subseteq E^N\) whose \(E\)-linear span is all of \(E^N\), the level \(\operatorname{Lev}_\sigma(J,\Lambda)\) is finite.

<!-- lean: Formalism.UG.P.sf_den -->
**Theorem 1 (Common integral denominator).** Let \(K\) be a number field and \(I\) a finite set. For every family \((a_i)_{i\in I}\) in \(K\), there exists \(d\in K\setminus\{0\}\), integral over \(\mathbb Z\), such that \(d a_i\) is integral over \(\mathbb Z\) for every \(i\in I\).

*Proof.* For each \(i\), since \(a_i\) is algebraic over \(\mathbb Q\), there is a nonzero integer \(m_i\) such that \(m_i a_i\) is integral over \(\mathbb Z\). Let \(d=\prod_{i\in I}m_i\). This product is nonzero because \(I\) is finite, and it is integral over \(\mathbb Z\). For fixed \(i\),
\[
d a_i=\Bigl(\prod_{j\ne i}m_j\Bigr)(m_i a_i),
\]
a product of integral elements, hence integral over \(\mathbb Z\). \(\square\)

<!-- lean: Formalism.UG.P.sf_expand -->
**Theorem 2 (Expansion of the complex form).** Let \(N\) be finite, let \(C\) be an \(N\times N\) complex matrix, let \(\alpha,\beta\in\mathbb C\), and let \(p,q\in\mathbb C^N\). Then
\[
\begin{aligned}
H_{\bar{}}(C;\alpha q+\beta p,\alpha q+\beta p)
&=\overline{\alpha}\alpha\,H_{\bar{}}(C;q,q)
+\overline{\alpha}\beta\,H_{\bar{}}(C;q,p)\\
&\quad+\overline{\beta}\alpha\,H_{\bar{}}(C;p,q)
+\overline{\beta}\beta\,H_{\bar{}}(C;p,p).
\end{aligned}
\]

*Proof.* Expand the definition of \(H_{\bar{}}\) and use additivity and multiplicativity of complex conjugation together with distributivity of multiplication over addition in \(\mathbb C\). \(\square\)

<!-- lean: Formalism.UG.P.sf_conj -->
**Theorem 3 (Conjugate symmetry).** Let \(N\) be finite and let \(C\) be a complex \(N\times N\) matrix satisfying \(\overline{C_{ji}}=C_{ij}\) for all \(i,j\in N\). Then for all \(r,s\in\mathbb C^N\),
\[
\overline{H_{\bar{}}(C;r,s)}=H_{\bar{}}(C;s,r).
\]

*Proof.* Expanding the left-hand side gives
\[
\sum_{i,j}\overline{\overline{r_i}C_{ij}s_j}
=\sum_{i,j}r_i\overline{C_{ij}}\,\overline{s_j}.
\]
Using \(\overline{C_{ij}}=C_{ji}\) and interchanging the summation indices \(i\) and \(j\), this becomes
\[
\sum_{i,j}\overline{s_i}C_{ij}r_j=H_{\bar{}}(C;s,r).
\]
The interchange is justified by finiteness of \(N\). \(\square\)

<!-- lean: Formalism.UG.P.sf_cs -->
**Theorem 4 (Cauchy–Schwarz identity).** Let \(D\) be a Hermitian complex \(N\times N\) matrix. For all \(r,s\in\mathbb C^N\),
\[
\begin{aligned}
&H_{\bar{}}\!\left(D;\ H_{\bar{}}(D;r,r)s-H_{\bar{}}(D;r,s)r,\ 
H_{\bar{}}(D;r,r)s-H_{\bar{}}(D;r,s)r\right)\\
&=H_{\bar{}}(D;r,r)\left(
H_{\bar{}}(D;r,r)H_{\bar{}}(D;s,s)
-\overline{H_{\bar{}}(D;r,s)}H_{\bar{}}(D;r,s)
\right).
\end{aligned}
\]

*Proof.* Apply Theorem 2 with scalars \(a=H_{\bar{}}(D;r,r)\) and \(b=-H_{\bar{}}(D;r,s)\), and with vectors \(s\) and \(r\). By Theorem 3, \(\overline{H_{\bar{}}(D;r,r)}=H_{\bar{}}(D;r,r)\) and \(H_{\bar{}}(D;s,r)=\overline{H_{\bar{}}(D;r,s)}\). Substitution and simplification yield the displayed identity. \(\square\)

<!-- lean: Formalism.UG.P.sf_map -->
**Theorem 5 (Transport of the form through a ring homomorphism).** Let \(R\) be a commutative ring, let \(N\) be finite, let \(\sigma:R\to R\) be a ring endomorphism, and let \(\tau:R\to\mathbb C\) be a ring homomorphism such that
\[
\tau(\sigma(z))=\overline{\tau(z)}
\]
for all \(z\in R\). Then for every \(N\times N\) matrix \(L\) over \(R\) and all \(x,y\in R^N\),
\[
\tau(H_\sigma(L;x,y))
=H_{\bar{}}(\tau(L);\tau(x),\tau(y)),
\]
where \(\tau(L)_{ij}=\tau(L_{ij})\) and \(\tau(x)_i=\tau(x_i)\).

*Proof.* Expand \(H_\sigma(L;x,y)\). Since \(\tau\) is a ring homomorphism, it commutes with finite sums and products. The only extra input is the identity \(\tau(\sigma(x_i))=\overline{\tau(x_i)}\), which gives the conjugation in the transported form. \(\square\)

<!-- lean: Formalism.UG.P.sf_gram -->
**Theorem 6 (Gram matrix identity).** Let \(S\) be a commutative ring, let \(N\) be finite, let \(\rho:S\to S\) be a ring endomorphism, and let \(J,M\) be \(N\times N\) matrices over \(S\). For all \(a,b\in N\),
\[
(\operatorname{ct}_\rho(M)JM)_{ab}
=H_\rho(J;\operatorname{col}_a(M),\operatorname{col}_b(M)),
\]
where \(\operatorname{col}_a(M)_k=M_{ka}\).

*Proof.* Expanding the matrix product gives
\[
(\operatorname{ct}_\rho(M)JM)_{ab}
=\sum_{i,j}\rho(M_{ia})J_{ij}M_{jb}.
\]
This is exactly the defining sum for \(H_\rho(J;\operatorname{col}_a(M),\operatorname{col}_b(M))\). \(\square\)

<!-- lean: Formalism.UG.P.sf_single -->
**Theorem 7 (Standard basis vector).** Let \(T\) be a commutative ring, let \(N\) be finite, let \(\theta:T\to T\) be a ring endomorphism, let \(W\) be an \(N\times N\) matrix over \(T\), let \(i\in N\), and let \(z\in T^N\). If \(e_i\) is the standard basis vector with \(1\) in the \(i\)-th position and \(0\) elsewhere, then
\[
H_\theta(W;e_i,z)=(Wz)_i.
\]

*Proof.* In the defining double sum, the first coordinate must be \(i\), since all other standard basis entries vanish. Thus only
\[
\sum_{j}\theta(1)W_{ij}z_j=\sum_j W_{ij}z_j=(Wz)_i
\]
remains. \(\square\)

<!-- lean: Formalism.UG.P.sf_sign -->
**Theorem 8 (Uniform real sign).** Let \(F,E\) be fields with \(E\) an \(F\)-algebra, let \(N\) be finite, let \(\sigma:E\to E\) be an \(F\)-algebra endomorphism, let \(J\) be an \(N\times N\) matrix over \(E\), and let \(\tau:E\to\mathbb C\) be a ring homomorphism such that
\[
\tau(\sigma(z))=\overline{\tau(z)}
\]
for all \(z\in E\). Assume that \(H_\sigma(J;\cdot,\cdot)\) is definite at every ring homomorphism \(\iota:F\to\mathbb R\). Then there exists \(s\in\mathbb R\) with \(s^2>0\) such that for every \(x\in E^N\) there is \(t_x\in\mathbb R\) satisfying
\[
\tau(H_\sigma(J;x,x))=t_x
\]
as a complex number, and
\[
x\ne0\implies 0<s\,t_x,
\qquad
0\le s\,t_x.
\]

*Proof.* For \(a\in F\), the endomorphism \(\sigma\) fixes the image of \(a\) because it is an \(F\)-algebra endomorphism. The compatibility \(\tau(\sigma(z))=\overline{\tau(z)}\) therefore gives \(\tau(a)=\overline{\tau(a)}\), so \(\tau(a)\) is real. Define \(\iota:F\to\mathbb R\) by \(\iota(a)=\operatorname{Re}\tau(a)\). The real-valuedness of \(\tau(a)\) makes \(\iota\) a ring homomorphism, and \(\tau(a)=\iota(a)\) for all \(a\in F\).

Apply definiteness to this embedding \(\iota\). In the positive case set \(s=1\); in the negative case set \(s=-1\). If \(x=0\), then \(H_\sigma(J;x,x)=0\), so take \(t_x=0\). If \(x\ne0\), definiteness supplies \(a\in F\) with \(H_\sigma(J;x,x)=a\) and with \(\iota(a)>0\) or \(\iota(a)<0\) according to the chosen case. Since \(\tau(a)=\iota(a)\) is real, take \(t_x=\iota(a)\). The sign condition \(0<s\,t_x\) follows directly from the choice of \(s\), and \(0\le s\,t_x\) follows as well. In all cases \(s^2=1>0\). \(\square\)

<!-- lean: Formalism.UG.P.sf_bound -->
**Theorem 9 (Entrywise bound for unitary matrices).** Let \(F',E'\) be fields with \(E'\) an \(F'\)-algebra, let \(N'\) be finite, let \(\sigma':E'\to E'\) be an \(F'\)-algebra endomorphism, let \(J'\) be an \(N'\times N'\) matrix over \(E'\), and let \(\tau':E'\to\mathbb C\) be a ring homomorphism such that
\[
\tau'(\sigma'(z))=\overline{\tau'(z)}
\]
for all \(z\in E'\). Assume that \(J'\) is Hermitian with respect to \(\sigma'\) and that \(H_{\sigma'}(J';\cdot,\cdot)\) is definite at every ring homomorphism \(F'\to\mathbb R\). If \(g'\) is an \(N'\times N'\) matrix over \(E'\) satisfying
\[
\operatorname{ct}_{\sigma'}(g')J'g'=J',
\]
then for all \(i',j'\in N'\),
\[
\lVert \tau'((J'g')_{i'j'})\rVert
\le
\lVert \tau'(J'_{i'i'})\rVert
+
\lVert \tau'(J'_{j'j'})\rVert.
\]

*Proof.* Apply Theorem 8 to obtain \(s\in\mathbb R\) with \(s^2>0\) and with the sign condition for every vector over \(E'\). Put \(A'_{ij}=\tau'(J'_{ij})\). The Hermitian property of \(J'\) and the compatibility of \(\tau'\) with \(\sigma'\) give
\[
\overline{A'_{ba}}=\overline{\tau'(J'_{ba})}
=\tau'(\sigma'(J'_{ba}))
=\tau'(J'_{ab})=A'_{ab},
\]
so \(A'\) is Hermitian.

Let \(e_{i'}\) be the standard basis vector and let \(v_{j'}\) be the \(j'\)-th column of \(g'\). By Theorems 6 and 7,
\[
\tau'((J'g')_{i'j'})=H_{\bar{}}(A';\tau'(e_{i'}),\tau'(v_{j'})),
\]
and similarly
\[
\tau'(J'_{i'i'})=H_{\bar{}}(A';\tau'(e_{i'}),\tau'(e_{i'})),
\qquad
\tau'(J'_{j'j'})=H_{\bar{}}(A';\tau'(v_{j'}),\tau'(v_{j'})).
\]
Set
\[
a'=\tau'(J'_{i'i'}),\qquad b'=\tau'(J'_{j'j'}),\qquad c'=\tau'((J'g')_{i'j'}).
\]
Consider the vector \(w'=J'_{i'i'}v_{j'}-(J'g')_{i'j'}e_{i'}\) over \(E'\). Applying Theorem 8 to \(w'\) gives a real number \(t_{w'}\) with \(0\le s\,t_{w'}\) and
\[
\tau'(H_{\sigma'}(J';w',w'))=t_{w'}.
\]
Using Theorem 2, the Hermitian property of \(A'\), and Theorem 4, the left-hand side equals
\[
a'(a'b'-|c'|^2).
\]
Since \(e_{i'}\ne0\), Theorem 8 applied to \(e_{i'}\) gives \(0<s\,a'\). Combining \(0\le s\,t_{w'}\) with \(t_{w'}=a'(a'b'-|c'|^2)\) yields
\[
|c'|^2\le a'b'.
\]
In particular \(a'b'\ge0\), and therefore
\[
|c'|\le |a'|+|b'|.
\]
Finally \(\lVert\tau'((J'g')_{i'j'})\rVert=|c'|\), \(\lVert\tau'(J'_{i'i'})\rVert=|a'|\), and \(\lVert\tau'(J'_{j'j'})\rVert=|b'|\), giving the claimed inequality. \(\square\)

<!-- lean: Formalism.UG.P.UG_stabilizer_finite -->
**Theorem 10 (Stabilizer finiteness).** Let \(F'',E''\) be number fields with \(E''\) an \(F''\)-algebra, let \(N''\) be finite, let \(\sigma'':E''\to E''\) be an \(F''\)-algebra endomorphism, and let \(J''\) be an \(N''\times N''\) matrix over \(E''\). Assume:

1. for every ring homomorphism \(\tau'':E''\to\mathbb C\), one has \(\tau''(\sigma''(z))=\overline{\tau''(z)}\) for all \(z\in E''\);
2. \(J''\) is Hermitian with respect to \(\sigma''\);
3. \(\det J''\) is a unit of \(E''\);
4. \(H_{\sigma''}(J'';\cdot,\cdot)\) is totally definite;
5. \(\Lambda''\) is a finite \(\mathcal O_{E''}\)-submodule of \((E'')^{N''}\) whose \(E''\)-linear span is all of \((E'')^{N''}\).

Then \(\operatorname{Lev}_{\sigma''}(J'',\Lambda'')\) is finite.

*Proof.* By Theorem 1 applied to the entries \(J''_{ik}\), choose \(d_{J''}\in E''\setminus\{0\}\), integral over \(\mathbb Z\), such that \(d_{J''}J''_{ik}\) is integral over \(\mathbb Z\) for all \(i,k\). Since \(\Lambda''\) is finite as an \(\mathcal O_{E''}\)-module, it is finitely generated; choose a finite generating set \(S''\subset\Lambda''\) over \(\mathcal O_{E''}\). Applying Theorem 1 to all coordinates of all elements of \(S''\), choose \(d_{\Lambda''}\in E''\setminus\{0\}\), integral over \(\mathbb Z\), such that \(d_{\Lambda''}s_k\) is integral over \(\mathbb Z\) for all \(s\in S''\) and all coordinates \(k\). Then for every \(v\in\Lambda''\) and every \(k\), the element \(d_{\Lambda''}v_k\) is integral over \(\mathbb Z\): indeed, \(v\) is an \(\mathcal O_{E''}\)-linear combination of elements of \(S''\), and integrality is preserved by sums, products, and multiplication by elements of \(\mathcal O_{E''}\).

For each \(j\in N''\), the standard basis vector \(e_j\) lies in the \(E''\)-span of \(\Lambda''\). Write \(e_j=\sum_{\ell}f_\ell v_\ell\) with \(f_\ell\in E''\) and \(v_\ell\in\Lambda''\). By Theorem 1 applied to the finite family \((f_\ell)\), choose \(c''_j\in E''\setminus\{0\}\), integral over \(\mathbb Z\), such that \(c''_j f_\ell\) is integral over \(\mathbb Z\) for every \(\ell\). Since \(\mathcal O_{E''}\) is the integral closure of \(\mathbb Z\) in \(E''\), each \(c''_j f_\ell\) lies in \(\mathcal O_{E''}\). Hence
\[
c''_j e_j=\sum_\ell (c''_j f_\ell)v_\ell\in\Lambda''.
\]
Thus \(c''_j\ne0\) and \(c''_j e_j\in\Lambda''\).

There are finitely many embeddings \(E''\to\mathbb C\), so the function
\[
\beta''(\phi,i,j)
=
\lVert\phi(d_{J''}d_{\Lambda''}c''_j)\rVert
\bigl(
\lVert\phi(J''_{ii})\rVert+\lVert\phi(J''_{jj})\rVert
\bigr)
\]
is bounded above; choose \(B''\in\mathbb R\) with \(\beta''(\phi,i,j)\le B''\) for all \(\phi,i,j\). Let
\[
T''=\{x\in E'': x\text{ is integral over }\mathbb Z
\text{ and }\lVert\phi(x)\rVert\le B''
\text{ for every }\phi:E''\to\mathbb C\}.
\]
By the standard finiteness theorem for algebraic integers with bounded complex embeddings, \(T''\) is finite.

Now take \(g\in\operatorname{Lev}_{\sigma''}(J'',\Lambda'')\) and indices \(i,j\in N''\). Put
\[
x_{ij}=d_{J''}d_{\Lambda''}c''_j (J''g)_{ij}.
\]
We claim \(x_{ij}\in T''\). First, since \(g\in\operatorname{Stab}(\Lambda'')\), the vector \(g(c''_j e_j)\) lies in \(\Lambda''\). Its \(k\)-th coordinate is \(c''_j g_{kj}\). Therefore
\[
x_{ij}
=d_{J''}d_{\Lambda''}c''_j\sum_k J''_{ik}g_{kj}
=\sum_k (d_{J''}J''_{ik})(d_{\Lambda''}c''_j g_{kj}).
\]
Each \(d_{J''}J''_{ik}\) is integral by the choice of \(d_{J''}\), and each \(d_{\Lambda''}c''_j g_{kj}\) is integral because it is a coordinate of an element of \(\Lambda''\) multiplied by \(d_{\Lambda''}\). Hence \(x_{ij}\) is integral over \(\mathbb Z\).

For any \(\phi:E''\to\mathbb C\),
\[
\lVert\phi(x_{ij})\rVert
=
\lVert\phi(d_{J''}d_{\Lambda''}c''_j)\rVert
\lVert\phi((J''g)_{ij})\rVert.
\]
Since \(g\in U_{\sigma''}(J'')\), Theorem 9 applied to \(F'',E'',\sigma'',J'',\phi,g\) gives
\[
\lVert\phi((J''g)_{ij})\rVert
\le
\lVert\phi(J''_{ii})\rVert+\lVert\phi(J''_{jj})\rVert.
\]
Thus \(\lVert\phi(x_{ij})\rVert\le\beta''(\phi,i,j)\le B''\). Hence \(x_{ij}\in T''\).

The map
\[
g\longmapsto (x_{ij})_{i,j\in N''}
\]
sends \(\operatorname{Lev}_{\sigma''}(J'',\Lambda'')\) into the finite set \((T'')^{N''\times N''}\). It is injective: if two elements \(g,g'\) have the same image, then for all \(i,j\),
\[
d_{J''}d_{\Lambda''}c''_j (J''g)_{ij}
=
d_{J''}d_{\Lambda''}c''_j (J''g')_{ij}.
\]
Since \(d_{J''}\), \(d_{\Lambda''}\), and every \(c''_j\) are nonzero, it follows that \(J''g=J''g'\). By condition 3, \(J''\) is invertible, so \(g=g'\). Therefore the level embeds into a finite set and is finite. \(\square\)
