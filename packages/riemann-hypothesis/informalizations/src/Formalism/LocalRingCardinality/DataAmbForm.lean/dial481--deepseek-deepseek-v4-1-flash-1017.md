---
module: "src/Formalism/LocalRingCardinality/DataAmbForm.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We introduce the notion of a used tuple relative to an arithmetic datum and define ambient forms, which pair a family of Hermitian lattice data over a number field with semilinear maps into complex inner product spaces.

Fix a datum \(D\). Its row data provides a number field \(K\), a complex embedding \(e:K\to\mathbb C\), a type \(\mathcal T\) of tuples, elements \(\mu_0,\mu_*,\mu'_*\in\mathcal T\), a type \(P\) of places, and a map \(w\mapsto\mu_w\) from \(P\) to \(\mathcal T\). Let \(O_K\) be the ring of integers of \(K\).

<!-- lean: Formalism.BasicNotions.DV.Used -->
**Definition 1 (Used tuples).** A tuple \(\mu\in\mathcal T\) is called used if
\[
\mu=\mu_0 \quad\text{or}\quad \mu=\mu_* \quad\text{or}\quad \mu=\mu'_* \quad\text{or}\quad \mu=\mu_w \text{ for some } w\in P.
\]
The predicate is denoted \(\operatorname{Used}_D(\mu)\).

Let \(E\) be a finite-dimensional complex inner product space, and let \(S\) be a row side for \(D\) on \(E\). For each \(\mu\in\mathcal T\), let \(A_\mu\) denote the finite-dimensional complex inner product space given by \(S\) at \(\mu\), and let \(G_\mu\subseteq A_\mu\) denote the finite subset given by \(S\) at \(\mu\) whose complex span is all of \(A_\mu\).

A lattice datum over \(K\) consists of a finite-dimensional \(K\)-vector space \(V\) with an \(O_K\)-module structure whose scalars agree with the \(K\)-module structure through \(O_K\subseteq K\), a finite \(K\)-basis \(b=(b_i)_{i\in I}\) of \(V\), square complex matrices \(X(\nu)\), indexed by \(I\), for each infinite place \(\nu\) of \(K\), and an \(O_K\)-submodule \(L\subseteq V\). Such a datum is good if every matrix \(X(\nu)\) has nonzero determinant and if \(L\) is finitely generated with \(K\)-span equal to \(V\).

For a lattice datum \(H=(V,b,X,L)\), an infinite place \(\nu\) of \(K\), and \(x\in V\), write \(x=\sum_{i\in I} a_i b_i\). Let \(\operatorname{emb}_\nu:K\to\mathbb C\) be the complex embedding of the infinite place \(\nu\), and define
\[
\xi_\nu(x)=(\operatorname{emb}_\nu(a_i))_{i\in I}.
\]
The coordinate norm of \(H\) at \((\nu,x)\) is
\[
\operatorname{normAt}_H(\nu,x)
=
\left(\sum_{i\in I} \left|(X(\nu)^{-1}\xi_\nu(x))_i\right|^2\right)^{1/2},
\]
where \(X(\nu)^{-1}\) is the inverse matrix.

<!-- lean: Formalism.BasicNotions.AmbForm -->
**Definition 2 (Ambient forms).** An ambient form for \(D\) relative to \(S\) consists of the following data and properties.

1. For every \(\mu\in\mathcal T\), a lattice datum
\[
H_\mu=(V_\mu,b_\mu,X_\mu,L_\mu)
\]
over \(K\), with basis \(b_\mu=(b_{\mu,i})_{i\in I_\mu}\).

2. For every \(\mu\in\mathcal T\), a semilinear map
\[
j_\mu:V_\mu\to A_\mu
\]
relative to \(e\), meaning that \(j_\mu\) is additive and \(j_\mu(a x)=e(a)j_\mu(x)\) for all \(a\in K\) and \(x\in V_\mu\).

3. For every used \(\mu\), the lattice datum \(H_\mu\) is good.

4. For every used \(\mu\), the family \((j_\mu(b_{\mu,i}))_{i\in I_\mu}\) is a \(\mathbb C\)-basis of \(A_\mu\); equivalently, it is complex-linearly independent and its complex span is all of \(A_\mu\).

5. For every used \(\mu\) and every \(x\in V_\mu\), one has \(x\in L_\mu\) if and only if there exists a function \(c:A_\mu\to O_K\) such that
\[
j_\mu(x)=\sum_{g\in G_\mu} e(c(g))\, g.
\]

6. For every used \(\mu\), every element \(y\in G_\mu\) lies in the image of \(j_\mu\).

7. Let \(v_0\) be the infinite place of \(K\) induced by the complex embedding \(e:K\to\mathbb C\). For every used \(\mu\) and every \(x\in V_\mu\),
\[
\operatorname{normAt}_{H_\mu}(v_0,x)
=
\lVert j_\mu(x)\rVert_{A_\mu},
\]
where the norm on the right is the norm of \(A_\mu\).

An ambient form for \(D\) relative to \(S\) is a tuple consisting of the family \(H_\mu\) and the semilinear maps \(j_\mu\) satisfying conditions 1–7.
