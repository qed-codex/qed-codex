---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Fcompose.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes two structural properties of the Satake transform for the general unitary group over a complete valued field: the Hecke action on spherical functions is scalar multiplication by the Satake character, and the Satake transform is multiplicative with respect to Hecke convolution. Both properties are obtained from previously established inertness and multiplicativity statements for the Satake transform, together with the existence of spherical functions of the prescribed unitary type.

Let \(L\) be a complete field equipped with a discrete multiplicative valuation
\[
v:L\to \Gamma\cup\{0\},
\]
where \(\Gamma\cong\mathbb Z\) is written multiplicatively with generator \(\gamma<1\) (corresponding to \(-1\in\mathbb Z\)). Write
\[
\mathcal O_L=\{x\in L:v(x)\le 1\},
\qquad
\mathfrak m_L=\{x\in L:v(x)<1\}
\]
for the valuation ring of \(v\) and its maximal ideal. Let \(\operatorname{ord}_L:L\to\mathbb Z\) be the additive valuation: it sends \(0\) to \(0\), and for \(x\ne 0\) it sends \(x\) to the unique integer \(k\) with \(v(x)=\gamma^k\).

For \(\varpi\in L\), a ring homomorphism \(\sigma:L\to L\), and a natural number \(q\), we say that \((\varpi,\sigma,q)\) is unramified-involution data if all of the following hold:

1. \(\sigma(\sigma(x))=x\) for every \(x\in L\).
2. \(v(\sigma(x))=v(x)\) for every \(x\in L\).
3. \(\sigma(\varpi)=\varpi\).
4. \(v(\varpi)=\gamma\), equivalently \(\operatorname{ord}_L(\varpi)=1\).
5. There exists \(x\in\mathcal O_L\) such that \(v(\sigma(x)-x)=1\).
6. \(2\le q\).
7. The residue field \(\mathcal O_L/\mathfrak m_L\) has cardinality \(q^2\).

For each natural number \(n\), let \(J_n\) be the \(n\times n\) anti-identity matrix over \(L\), whose \((i,j)\)-entry for \(0\le i,j<n\) is
\[
(J_n)_{ij}=
\begin{cases}
1, & i+j+1=n,\\
0, & \text{otherwise}.
\end{cases}
\]
For \(g\in\mathrm{GL}_n(L)\), let \(g^{\sigma,\top}\) be the transpose of the matrix obtained by applying \(\sigma\) entrywise to \(g\). Define the unitary group
\[
\mathrm{GU}(\sigma,n)=\left\{g\in\mathrm{GL}_n(L): (g^{\sigma,\top}J_n)g=J_n\right\}.
\]
Put \(G=\mathrm{GU}(\sigma,n)\), and define the maximal compact subgroup of integral points
\[
K = G\cap \mathrm{GL}_n(\mathcal O_L),
\]
where \(\mathrm{GL}_n(\mathcal O_L)\) is identified with its image in \(\mathrm{GL}_n(L)\) under the inclusion \(\mathcal O_L\hookrightarrow L\).

For a group \(\Gamma\) and a subgroup \(\Lambda\le\Gamma\), let \(H(\Gamma,\Lambda)\) be the complex vector space of functions \(f:\Gamma\to\mathbb C\) such that:

1. \(f(a g b)=f(g)\) for all \(a,b\in\Lambda\) and all \(g\in\Gamma\).
2. There is a finite set \(S\subseteq\Gamma\) such that \(f(g)\ne0\) implies \(g=a s b\) for some \(s\in S\) and some \(a,b\in\Lambda\).

Fix a representative \(x_{\mathrm{rep}}\in\Gamma\) for each left coset \(x\in\Gamma/\Lambda\). For \(f_1,f_2\in H(\Gamma,\Lambda)\), their convolution is
\[
(f_1\star f_2)(g)
=
\sum_{x\in\Gamma/\Lambda}^{\mathrm{fin}}
f_1(x_{\mathrm{rep}})\,f_2(x_{\mathrm{rep}}^{-1}g),
\]
where the sum is the finite-support sum over left cosets. For \(f\in H(\Gamma,\Lambda)\) and a function \(\psi:\Gamma\to\mathbb C\), the Hecke action is
\[
(f\cdot\psi)(g)
=
\sum_{x\in\Gamma/\Lambda}^{\mathrm{fin}}
f(x_{\mathrm{rep}})\,\psi(g x_{\mathrm{rep}}).
\]
Here \(\sum^{\mathrm{fin}}\) denotes the finite-support sum: the sum over all terms with nonzero value when finitely many terms are nonzero, and \(0\) otherwise.

Now fix natural numbers \(n,m\) with \(2m\le n\le 2m+1\). Let \(\alpha=(\alpha_0,\dots,\alpha_{m-1})\in\mathbb C^m\). For an upper triangular element \(b\in G\), meaning
\[
b_{ij}=0 \quad\text{whenever } j<i,
\]
define
\[
\chi(q,\alpha,b)
=
\prod_{i=0}^{m-1}
\begin{cases}
\alpha_i^{\operatorname{ord}_L(b_{ii})}
q^{-\operatorname{ord}_L(b_{ii})(n-1-2i)},
& i<n,\\
1,
& \text{otherwise}.
\end{cases}
\]
Here \(q\) also denotes its image in \(\mathbb C\). A function \(\varphi:G\to\mathbb C\) is spherical of type \((q,\alpha)\) if for every upper triangular \(b\in G\), every \(g\in G\), and every \(k\in K\),
\[
\varphi(b g k)=\chi(q,\alpha,b)\,\varphi(g).
\]

Let \(U\) be the subgroup of \(G\) consisting of upper unitriangular matrices:
\[
U=\{u\in G: u_{ij}=0 \text{ for } j<i,\ \text{and } u_{ii}=1 \text{ for all } 0\le i<n\}.
\]
For \(a=(a_0,\dots,a_{m-1})\in\mathbb Z^m\), define the diagonal matrix \(T_a\) as follows. If \(n=2m\), set
\[
T_a=\operatorname{diag}
(\varpi^{a_0},\ldots,\varpi^{a_{m-1}},
\varpi^{-a_{m-1}},\ldots,\varpi^{-a_0}).
\]
If \(n=2m+1\), set
\[
T_a=\operatorname{diag}
(\varpi^{a_0},\ldots,\varpi^{a_{m-1}},
1,
\varpi^{-a_{m-1}},\ldots,\varpi^{-a_0}).
\]
For \(h\in H(G,K)\), define the Satake transform
\[
\widehat h(\alpha)
=
\sum_{a\in\mathbb Z^m}^{\mathrm{fin}}
\left(
\prod_{i=0}^{m-1}
\alpha_i^{a_i}
q^{-a_i(n-1-2i)}
\right)
\sum_{\substack{x\in G/K\\ x_{\mathrm{rep}}\in T_a U K}}^{\mathrm{fin}}
h(x_{\mathrm{rep}}),
\]
where the outer and inner sums are finite-support sums, and \(T_a U K=\{T_a u k:u\in U,\ k\in K\}\). The value \(h(x_{\mathrm{rep}})\) is independent of the chosen representative of the left coset \(x\) because \(h\) is right \(K\)-invariant.

<!-- lean: Formalism.UG.P.satake_inert -->
**Theorem 1 (Inertness of the Hecke action on spherical functions).**  
Let \(L\) be a complete discretely valued field as above. Let \(\varpi\in L\), let \(\sigma:L\to L\) be a ring homomorphism, and let \(q,n,m\) be natural numbers. Suppose that \((\varpi,\sigma,q)\) is unramified-involution data and that \(2m\le n\le 2m+1\). Let \(\alpha=(\alpha_0,\dots,\alpha_{m-1})\in(\mathbb C^\times)^m\). Put \(G=\mathrm{GU}(\sigma,n)\) and \(K=G\cap\mathrm{GL}_n(\mathcal O_L)\). For every \(h\in H(G,K)\) and every function \(\varphi:G\to\mathbb C\), if \(\varphi\) is spherical of type \((q,\alpha)\), then
\[
h\cdot\varphi=\widehat h(\alpha)\,\varphi.
\]
Equivalently, for every \(g\in G\),
\[
(h\cdot\varphi)(g)=\widehat h(\alpha)\,\varphi(g).
\]

Proof. The proof applies the previously established inertness theorem for the Satake transform to the previously established existence theorem for spherical functions of the given unitary type. The complete valued field, the unramified data \((\varpi,\sigma,q)\), the inequalities \(2m\le n\le 2m+1\), the nonzero tuple \(\alpha\), the Hecke element \(h\), and the spherical function \(\varphi\) are the inputs to that imported inertness theorem.

<!-- lean: Formalism.UG.P.satake_mul -->
**Theorem 2 (Multiplicativity of the Satake transform under convolution).**  
Let \(L\) be a complete discretely valued field as above. Let \(\varpi\in L\), let \(\sigma:L\to L\) be a ring homomorphism, and let \(q,n,m\) be natural numbers. Suppose that \((\varpi,\sigma,q)\) is unramified-involution data and that \(2m\le n\le 2m+1\). Let \(\alpha=(\alpha_0,\dots,\alpha_{m-1})\in(\mathbb C^\times)^m\). Put \(G=\mathrm{GU}(\sigma,n)\) and \(K=G\cap\mathrm{GL}_n(\mathcal O_L)\). For all \(h_1,h_2\in H(G,K)\),
\[
\widehat{h_1\star h_2}(\alpha)
=
\widehat{h_1}(\alpha)\,\widehat{h_2}(\alpha).
\]

Proof. The proof applies the previously established multiplicativity theorem for the Satake transform, using the previously established existence theorem for spherical functions of the given unitary type. The same complete valued field, unramified data, range inequalities, and nonzero Satake parameter \(\alpha\) are passed to that imported multiplicativity theorem, after which multiplicativity is applied to the two Hecke elements \(h_1,h_2\).
