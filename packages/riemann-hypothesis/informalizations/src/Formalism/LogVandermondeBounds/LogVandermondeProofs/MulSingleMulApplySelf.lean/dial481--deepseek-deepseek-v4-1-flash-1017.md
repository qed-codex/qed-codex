---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/MulSingleMulApplySelf.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves a dimension formula for a constrained space of \(K\)-valued functions on a finite set \(X\) carrying a free action of a finite product group \(H^\iota\). The central idea is to introduce an “epsilon” function and a family of product functions, use them to establish a vanishing criterion for functions on \(H^\iota\), and then show that a natural restriction map is a linear isomorphism. The main results are the dimension formula for an equivariant product decomposition (Theorem 10) and the free-action dimension formula (Theorem 12).

Throughout, \(\iota\) denotes an index set, \(H\) a group with identity \(1\), and \(K\) a field. For \(v\in\iota\) and \(c\in H\), let \(\eta_{v,c}\) denote the tuple in \(H^\iota\) that equals \(c\) at \(v\) and \(1\) at every other coordinate. Products of tuples are pointwise: \((hh')(w)=h(w)h'(w)\). For \(a:\iota\to H\setminus\{1\}\), write \(\bar a\) for the underlying tuple in \(H^\iota\), so \(\bar a(w)=a(w)\) as an element of \(H\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.eps -->
**Definition 1 (The epsilon function).** Let \(H\) be a group and \(K\) a field. For \(\xi,y\in H\), define \(\varepsilon_{\xi}(y)\in K\) by
\[
\varepsilon_{\xi}(y)=
\begin{cases}
1, & y=\xi,\\
-1, & y\neq \xi \text{ and } y=1,\\
0, & \text{otherwise}.
\end{cases}
\]
The condition \(y=\xi\) is tested before the condition \(y=1\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.bas -->
**Definition 2 (The product function).** Let \(\iota\) be a finite index set, \(H\) a group, and \(K\) a field. For \(a:\iota\to H\setminus\{1\}\) and \(h:\iota\to H\), define
\[
\beta_a(h)=\prod_{w\in\iota}\varepsilon_{a(w)}(h(w))\in K.
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.mulSingle_mul_apply_ne -->
**Lemma 3 (A one-coordinate bump away from its coordinate).** Let \(v,w\in\iota\) with \(w\neq v\), let \(c\in H\), and let \(h:\iota\to H\). Then
\[
(\eta_{v,c}h)(w)=h(w).
\]

Indeed, at \(w\neq v\) the tuple \(\eta_{v,c}\) equals \(1\), so pointwise multiplication gives \(1\cdot h(w)=h(w)\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.mulSingle_mul_apply_self -->
**Lemma 4 (A one-coordinate bump at its coordinate).** Let \(v\in\iota\), \(c\in H\), and \(h:\iota\to H\). Then
\[
(\eta_{v,c}h)(v)=c\,h(v).
\]

Indeed, at \(v\) the tuple \(\eta_{v,c}\) equals \(c\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.sum_eps -->
**Lemma 5 (Sum of epsilon over a translate).** Let \(H\) be a finite group, let \(K\) be a field, and let \(\xi,t\in H\) with \(\xi\neq 1\). Then
\[
\sum_{c\in H}\varepsilon_{\xi}(ct)=0.
\]

Since \(\xi\neq 1\), for every \(y\in H\) one has
\[
\varepsilon_{\xi}(y)=\mathbf{1}_{y=\xi}-\mathbf{1}_{y=1},
\]
where \(\mathbf{1}_{P}\) is \(1\) when \(P\) holds and \(0\) otherwise. Therefore
\[
\sum_{c\in H}\varepsilon_{\xi}(ct)
=
\sum_{c\in H}\mathbf{1}_{ct=\xi}
-
\sum_{c\in H}\mathbf{1}_{ct=1}.
\]
The map \(c\mapsto ct\) is a bijection of \(H\), because right multiplication by \(t\) is invertible. Hence each sum counts exactly one element, so both sums equal \(1\). Their difference is \(0\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.sum_bas -->
**Lemma 6 (Sum of product functions over a one-coordinate variation).** Let \(\iota\) be a finite index set, \(H\) a finite group, \(K\) a field, \(a:\iota\to H\setminus\{1\}\), \(v\in\iota\), and \(h:\iota\to H\). Then
\[
\sum_{c\in H}\beta_a(\eta_{v,c}h)=0.
\]

For each \(c\), factoring the product at coordinate \(v\) gives
\[
\beta_a(\eta_{v,c}h)
=
\varepsilon_{a(v)}(c\,h(v))
\prod_{w\neq v}\varepsilon_{a(w)}(h(w)).
\]
The product over \(w\neq v\) is independent of \(c\). Hence the sum over \(c\) equals
\[
\left(\sum_{c\in H}\varepsilon_{a(v)}(c\,h(v))\right)
\prod_{w\neq v}\varepsilon_{a(w)}(h(w)).
\]
Since \(a(v)\neq 1\), Lemma 5 with \(\xi=a(v)\) and \(t=h(v)\) makes the first factor \(0\). Therefore the whole sum is \(0\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.bas_avoid -->
**Lemma 7 (Orthogonality of the product functions).** Let \(\iota\) be finite, \(H\) finite, and \(K\) a field. For \(a,b:\iota\to H\setminus\{1\}\), one has
\[
\beta_a(\bar b)=
\begin{cases}
1, & a=b,\\
0, & a\neq b.
\end{cases}
\]

If \(a=b\), then for every \(w\) the element \(a(w)=b(w)\) is not \(1\), so \(\varepsilon_{a(w)}(b(w))=1\). The product is therefore \(1\). If \(a\neq b\), choose \(w\) with \(a(w)\neq b(w)\). Since \(b(w)\neq 1\), the value \(b(w)\) is neither \(a(w)\) nor \(1\), so \(\varepsilon_{a(w)}(b(w))=0\). The product is therefore \(0\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.inj_core -->
**Lemma 8 (Vanishing criterion).** Let \(\iota\) be finite, \(H\) finite, and \(K\) a field. Let \(\psi:H^\iota\to K\) be any function. Suppose that:

1. for every \(v\in\iota\) and \(h\in H^\iota\),
\[
\sum_{c\in H}\psi(\eta_{v,c}h)=0;
\]
2. for every \(a:\iota\to H\setminus\{1\}\), \(\psi(\bar a)=0\).

Then \(\psi(h)=0\) for every \(h\in H^\iota\).

We prove the claim by strong induction on the number
\[
n(h)=\bigl|\{w\in\iota:h(w)=1\}\bigr|.
\]
If \(n(h)=0\), then \(h(w)\neq 1\) for every \(w\), so \(h=\bar a\) for the tuple \(a(w)=h(w)\) in \(H\setminus\{1\}\). Condition 2 gives \(\psi(h)=0\).

Suppose \(n(h)>0\). Choose \(v\) with \(h(v)=1\). By condition 1 applied to \(v\) and \(h\),
\[
\sum_{c\in H}\psi(\eta_{v,c}h)=0.
\]
The term with \(c=1\) is \(\psi(h)\), because \(\eta_{v,1}h=h\) when \(h(v)=1\). For \(c\neq 1\), the tuple \(\eta_{v,c}h\) has coordinate \(v\) equal to \(c\cdot 1=c\neq 1\), and all other coordinates are unchanged by Lemma 3. Thus \(\eta_{v,c}h\) has exactly one fewer coordinate equal to \(1\) than \(h\). By the induction hypothesis, \(\psi(\eta_{v,c}h)=0\) for every \(c\neq 1\). Hence the whole sum reduces to \(\psi(h)=0\).

For the remainder, let \(X\) be a set with an action of the product group \(H^\iota\), and let \(K\) be a field. Let \(\mathcal R=\mathrm{ramSub}(\iota,H,X,K)\) be the \(K\)-subspace of all functions \(\varphi:X\to K\) such that
\[
\sum_{c\in H}\varphi(\eta_{v,c}\cdot x)=0
\]
for every \(v\in\iota\) and every \(x\in X\). This condition is linear in \(\varphi\), so \(\mathcal R\) is indeed a subspace.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.restr -->
**Definition 9 (Restriction to a slice).** Let \(\iota\) be an index set, \(H\) a finite group, \(X\) a set with an action of \(H^\iota\), \(K\) a field, \(Q\) a type, and \(e:Q\times H^\iota\to X\) a bijection. Define the \(K\)-linear map
\[
\rho_e:\mathcal R\longrightarrow \bigl(Q\times(\iota\to H\setminus\{1\})\to K\bigr)
\]
by
\[
(\rho_e\varphi)(\omega,a)=\varphi(e(\omega,\bar a)).
\]
Linearity holds because addition and scalar multiplication in the function space are pointwise.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.finrank_core -->
**Theorem 10 (Dimension of the constrained function space).** Let \(\iota\) be a finite index set, \(H\) a finite group, \(X\) a finite set with an action of \(H^\iota\), \(K\) a field, and \(Q\) a finite type. Let \(e:Q\times H^\iota\to X\) be a bijection satisfying
\[
e(\omega,m g)=m\cdot e(\omega,g)
\]
for all \(\omega\in Q\) and all \(m,g\in H^\iota\), where \(m g\) is the pointwise product. Then
\[
\dim_K \mathcal R=|Q|\,(|H|-1)^{|\iota|}.
\]

We show that \(\rho_e\) from Definition 9 is bijective.

For injectivity, suppose \(\varphi\in\mathcal R\) and \(\rho_e\varphi=0\). For each \(\omega\in Q\), define \(\psi_\omega(h)=\varphi(e(\omega,h))\). Fix \(\omega\in Q\). For \(v\in\iota\) and \(h\in H^\iota\), membership of \(\varphi\) in \(\mathcal R\) at \(x=e(\omega,h)\) gives
\[
\sum_{c\in H}\varphi(\eta_{v,c}\cdot e(\omega,h))=0.
\]
By the equivariance hypothesis,
\[
e(\omega,\eta_{v,c}h)=\eta_{v,c}\cdot e(\omega,h),
\]
so
\[
\sum_{c\in H}\psi_\omega(\eta_{v,c}h)=0.
\]
Thus condition 1 of Lemma 8 holds. For condition 2, if \(a:\iota\to H\setminus\{1\}\), then
\[
\psi_\omega(\bar a)=\varphi(e(\omega,\bar a))
=(\rho_e\varphi)(\omega,a)=0.
\]
Lemma 8 therefore gives \(\psi_\omega(h)=0\) for all \(h\in H^\iota\). Since \(\omega\in Q\) was arbitrary, we have \(\varphi(e(\omega,h))=0\) for every \(\omega\in Q\) and every \(h\in H^\iota\). Since \(e\) is surjective, for every \(x\in X\) there exist \(\omega\in Q\) and \(h\in H^\iota\) with \(x=e(\omega,h)\), and hence \(\varphi(x)=0\). Therefore \(\varphi=0\), and \(\rho_e\) is injective.

For surjectivity, take any function
\[
f:Q\times(\iota\to H\setminus\{1\})\to K.
\]
Define \(\varphi_0:X\to K\) as follows. For \(x\in X\), write \(e^{-1}(x)=(\omega,g)\) and set
\[
\varphi_0(x)=\sum_{a:\iota\to H\setminus\{1\}} f(\omega,a)\beta_a(g).
\]
We first check \(\varphi_0\in\mathcal R\). Let \(v\in\iota\) and \(x=e(\omega,g)\). For each \(c\in H\), the equivariance hypothesis gives
\[
e^{-1}(\eta_{v,c}\cdot x)=(\omega,\eta_{v,c}g).
\]
Therefore
\[
\sum_{c\in H}\varphi_0(\eta_{v,c}\cdot x)
=
\sum_{c\in H}\sum_{a} f(\omega,a)\beta_a(\eta_{v,c}g)
=
\sum_{a} f(\omega,a)\sum_{c\in H}\beta_a(\eta_{v,c}g).
\]
The inner sum is zero by Lemma 6, so \(\varphi_0\in\mathcal R\).

Now evaluate \(\rho_e\varphi_0\) at \((\omega,a')\). Since \(e^{-1}(e(\omega,\bar a'))=(\omega,\bar a')\),
\[
(\rho_e\varphi_0)(\omega,a')
=
\sum_{a} f(\omega,a)\beta_a(\bar a').
\]
By Lemma 7, \(\beta_a(\bar a')\) is \(1\) when \(a=a'\) and \(0\) otherwise. Hence the sum equals \(f(\omega,a')\). Thus \(\rho_e\varphi_0=f\), and \(\rho_e\) is surjective.

Since \(\rho_e\) is a bijective \(K\)-linear map, it preserves dimension. The codomain is the space of all \(K\)-valued functions on \(Q\times(\iota\to H\setminus\{1\})\). Its dimension is
\[
|Q|\cdot|\iota\to H\setminus\{1\}|
=
|Q|\cdot(|H|-1)^{|\iota|},
\]
because \(|H\setminus\{1\}|=|H|-1\). Therefore \(\dim_K\mathcal R=|Q|(|H|-1)^{|\iota|}\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.exists_equiv -->
**Theorem 11 (Free actions decompose as a product with the group).** Let \(\iota\) be a finite index set, \(H\) a finite group, and \(X\) a finite set with an action of \(H^\iota\). Suppose the action is free: for every \(g\in H^\iota\) and \(x\in X\), the equality \(g\cdot x=x\) implies \(g=1\). Then there exist a finite type \(Q\) and an equivalence
\[
e:Q\times H^\iota\to X
\]
such that
\[
e(\omega,m g)=m\cdot e(\omega,g)
\]
for all \(\omega\in Q\) and all \(m,g\in H^\iota\).

Take \(Q\) to be the orbit quotient of \(X\) by \(H^\iota\). Since \(X\) is finite, \(Q\) is finite. Choose a representative \(r_\omega\in X\) for each orbit \(\omega\in Q\), and define
\[
e(\omega,g)=g\cdot r_\omega.
\]
This map is surjective: every \(x\in X\) lies in some orbit \(\omega\), so \(x=g\cdot r_\omega=e(\omega,g)\) for some \(g\in H^\iota\).

For injectivity, suppose \(g\cdot r_\omega=g'\cdot r_{\omega'}\). Then \(r_\omega\) and \(r_{\omega'}\) lie in the same orbit, so \(\omega=\omega'\). Thus \(g\cdot r_\omega=g'\cdot r_\omega\). Applying \(g'^{-1}\) to both sides and using associativity gives
\[
(g'^{-1}g)\cdot r_\omega=r_\omega.
\]
By freeness, \(g'^{-1}g=1\), hence \(g=g'\). Therefore \(e\) is bijective.

Finally, for \(m,g\in H^\iota\),
\[
e(\omega,m g)=(m g)\cdot r_\omega
=m\cdot(g\cdot r_\omega)
=m\cdot e(\omega,g),
\]
using associativity of the action.

The proposition \(\mathrm{FinrankFiberSumZero}\) asserts that for every finite index set \(\iota\), finite group \(H\), finite set \(X\) with an action of \(H^\iota\), and field \(K\), if the action is free, then
\[
\dim_K \mathcal R \cdot |H|^{|\iota|}
=
|X|\,(|H|-1)^{|\iota|}.
\]
Here \(\mathcal R=\mathrm{ramSub}(\iota,H,X,K)\) is the constrained subspace defined above.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.finrankFiberSumZero -->
**Theorem 12 (Dimension formula for free product actions).** The proposition \(\mathrm{FinrankFiberSumZero}\) holds.

To prove \(\mathrm{FinrankFiberSumZero}\), let \(\iota\), \(H\), \(X\), \(K\) be as in the proposition, and assume the action is free. By Theorem 11, choose a finite type \(Q\) and an equivalence \(e:Q\times H^\iota\to X\) satisfying the equivariance condition of Theorem 10. Theorem 10 gives
\[
\dim_K \mathcal R=|Q|\,(|H|-1)^{|\iota|}.
\]
Since \(e\) is a bijection, \(|X|=|Q|\,|H^\iota|=|Q|\,|H|^{|\iota|}\). Multiplying the dimension formula by \(|H|^{|\iota|}\) yields
\[
\dim_K\mathcal R\cdot |H|^{|\iota|}
=
|Q|\,(|H|-1)^{|\iota|}\,|H|^{|\iota|}
=
|X|\,(|H|-1)^{|\iota|}.
\]
This proves \(\mathrm{FinrankFiberSumZero}\).
