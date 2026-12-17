---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraFrobeniusReciprocityStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The main theorem is Harish-Chandra Frobenius reciprocity for the finite general linear groups \(G_m=\mathrm{GL}_m(\mathbb F_g)\), where \(g\) is prime. For \(n=a+b\), it identifies the normalized pairing of a class function \(\chi\) on \(G_n\) with the Harish-Chandra transform of a function \(\Phi\) on \(G_a\times G_b\) with the normalized pairing of the restriction of \(\chi\) to \(G_a\times G_b\) with \(\Phi\). The central idea is that the Harish-Chandra transform is adjoint to restriction for the normalized bilinear pairing on complex-valued functions.

**Pairings.** For each \(m\), let \(G_m=\mathrm{GL}_m(\mathbb F_g)\). On complex-valued functions on \(G_m\), define
\[
\langle \alpha,\beta\rangle_{G_m}
=|G_m|^{-1}\sum_{x\in G_m}\alpha(x)\beta(x^{-1}).
\]
There is no complex conjugation. On the product \(G_a\times G_b\), define similarly
\[
\langle \Psi,\Xi\rangle_{G_a\times G_b}
=|G_a\times G_b|^{-1}
\sum_{(h_1,h_2)\in G_a\times G_b}
\Psi(h_1,h_2)\Xi(h_1^{-1},h_2^{-1}).
\]
A complex-valued function \(c\) on \(G_n\) is a class function if \(c(yxy^{-1})=c(x)\) for all \(x,y\in G_n\).

**Harish-Chandra transform and restriction.** Write \(\mathrm{Mt}_{g,m}=M_m(\mathbb F_g)\) for the ring of \(m\times m\) matrices over \(\mathbb F_g\). A matrix \(M\in\mathrm{Mt}_{g,n}\) lies in the standard block upper-triangular parabolic condition \(\mathrm{InPar}_a(M)\) if \(M_{i,j}=0\) whenever \(j<a\le i\). For any \(M\in\mathrm{Mt}_{g,n}\), let \(\mathrm{tl}_a(M)\in\mathrm{Mt}_{g,a}\) be its top-left \(a\times a\) block and \(\mathrm{br}_{a,b}(M)\in\mathrm{Mt}_{g,b}\) be its bottom-right \(b\times b\) block (with entries \(M_{a+i,a+j}\)); also let \(\mathrm{toG}:\mathrm{Mt}_{g,m}\to G_m\) send each invertible matrix to the corresponding element of \(G_m\) (and non-invertible matrices to \(1\)). Let
\[
D_{a,n}=\bigl|\{q\in G_n:\ \mathrm{InPar}_a(q)\}\bigr|
\]
be the cardinality of the standard \((a,n-a)\) parabolic subgroup of \(G_n\). For a function \(\Phi:G_a\times G_b\to\mathbb C\), its Harish-Chandra transform \(T_{a,b}(\Phi):G_n\to\mathbb C\) is
\[
T_{a,b}(\Phi)(x)
=D_{a,n}^{-1}\sum_{y\in G_n}
\begin{cases}
\Phi\bigl(
\mathrm{toG}(\mathrm{tl}_a(y^{-1}xy)),\ 
\mathrm{toG}(\mathrm{br}_{a,b}(y^{-1}xy))
\bigr),&
\text{if }\mathrm{InPar}_a(y^{-1}xy),\\
0,&\text{otherwise}.
\end{cases}
\]
For a function \(\chi:G_n\to\mathbb C\), its restriction \(R_{a,b}(\chi):G_a\times G_b\to\mathbb C\) is
\[
R_{a,b}(\chi)(h_1,h_2)
=g^{-ab}\sum_{x\in G_n}
\begin{cases}
\chi(x),&
\begin{array}{l}
\text{if }\mathrm{InPar}_a(x),\ \mathrm{tl}_a(x)=h_1,\ \text{and}\ \mathrm{br}_{a,b}(x)=h_2,
\end{array}\\
0,&\text{otherwise}.
\end{cases}
\]
Here \(g^{-ab}\) denotes the inverse of \(g^{ab}\) in \(\mathbb C\), and elements of \(G_m\) are viewed in \(\mathrm{Mt}_{g,m}\) via the natural inclusion.

**Theorem (Harish-Chandra Frobenius reciprocity).** Let \(g\) be a prime natural number, let \(a,b,n\) be natural numbers with \(n=a+b\), let \(\chi:G_n\to\mathbb C\) be a class function, and let \(\Phi:G_a\times G_b\to\mathbb C\) be arbitrary. Then
\[
\langle \chi, T_{a,b}(\Phi)\rangle_{G_n}
=
\langle R_{a,b}(\chi), \Phi\rangle_{G_a\times G_b}.
\]
Explicitly,
\[
|G_n|^{-1}\sum_{x\in G_n}\chi(x)T_{a,b}(\Phi)(x^{-1})
=
|G_a\times G_b|^{-1}
\sum_{(h_1,h_2)\in G_a\times G_b}
R_{a,b}(\chi)(h_1,h_2)\Phi(h_1^{-1},h_2^{-1}).
\]

**Proof.** Unfolding the definitions turns both sides into finite sums over \(G_n\) and \(G_a\times G_b\). On the left-hand side, substituting \(x = y z y^{-1}\) for each \(y\in G_n\) and using that \(\chi\) is a class function replaces \(\chi(x)\) by \(\chi(z)\), making the inner sum independent of \(y\); the factor \(|G_n|^{-1}\) then cancels the sum over \(y\in G_n\), leaving
\[
D_{a,n}^{-1}\sum_{\substack{z\in G_n\\ \mathrm{InPar}_a(z^{-1})}}\chi(z)\,\Phi\bigl(\mathrm{toG}(\mathrm{tl}_a(z^{-1})),\mathrm{toG}(\mathrm{br}_{a,b}(z^{-1}))\bigr).
\]
Because the parabolic condition \(\mathrm{InPar}_a\) is closed under inversion and the diagonal block projections are multiplicative on parabolic elements, the condition \(\mathrm{InPar}_a(z^{-1})\) is equivalent to \(\mathrm{InPar}_a(z)\), with diagonal blocks \((\mathrm{toG}(\mathrm{tl}_a(z))^{-1},\mathrm{toG}(\mathrm{br}_{a,b}(z))^{-1})\). On the right-hand side, swapping the sums over \((h_1,h_2)\in G_a\times G_b\) and \(z\in G_n\) collapses each fibre over \(z\) to the same summand, with prefactor \((|G_a|\cdot|G_b|\cdot g^{ab})^{-1}\). Since the parabolic subgroup has cardinality \(D_{a,n}=|G_a|\cdot|G_b|\cdot g^{ab}\), the two sides are equal.
