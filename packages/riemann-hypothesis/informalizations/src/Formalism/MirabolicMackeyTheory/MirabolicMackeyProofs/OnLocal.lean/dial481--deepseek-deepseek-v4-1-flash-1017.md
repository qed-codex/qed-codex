---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/OnLocal.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.onLocal_of", "Formalism.EigenvalueLevelCeiling.mackey_product"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1bc1fcf358c112a7dbc9e4f043bca28848d07aac45868b9147eec91078a876d7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module has no section variables or ambient typeclass assumptions. It opens the namespaces `Module`, `NumberField`, and `IsDedekindDomain`; it declares the namespace `Formalism.EigenvalueLevelCeiling`; and inside that namespace it opens `Formalism.DivisionValues`. Both declarations in the module are theorems, so there is no computability annotation. The module itself introduces no universe restrictions or explicit `Type` parameters; all quantified types and assumptions occur inside the cited propositions `IdxMono`, `IdxCutLe`, `IdxTransport`, `LatInter`, `ThreeForms`, `IdxPsiGood`, `LemmaGG`, `OnLocal`, and `MackeyProd`.

## D1. `Formalism.EigenvalueLevelCeiling.onLocal_of` (theorem)

The theorem has seven explicit hypotheses, in this order:

1. `hMono : IdxMono`
2. `hCut : IdxCutLe`
3. `hTr : IdxTransport`
4. `hInt : LatInter`
5. `h3 : ThreeForms`
6. `hPG : IdxPsiGood`
7. `hGG : LemmaGG`

Its conclusion is `OnLocal`. Thus the statement is: from the seven propositions `IdxMono`, `IdxCutLe`, `IdxTransport`, `LatInter`, `ThreeForms`, `IdxPsiGood`, and `LemmaGG`, in that order, deduce `OnLocal`.

Proof description. The proof begins by unfolding `OnLocal` and introducing all of its universally quantified data and hypotheses. In the introduced situation, let

$$
N = M \cap \operatorname{sc}(a^{-1})(\mathrm{Th}).
$$

The proof first applies the forward direction of the equivalence in `h3 : ThreeForms` to the given hypothesis

$$
(\forall W,\ \mathrm{lix}_w(\operatorname{cut}_W M,\operatorname{cut}_W \mathrm{Th}) \le E\,\dim_K W + r)
$$

and obtains

$$
\mathrm{lix}_w(M,N) \le r.
$$

Using `hInt : LatInter`, with the scalar $a^{-1}$ and the fact $a\neq 0$, it obtains that $N$ is a lattice over the full space: `IsLatIn ⊤ N`. It then checks that $N$ is stable under the action of $P$, using the assumed stability of $M$ and of $\mathrm{Th}$ under every $\rho(g)$.

Next it records that the cardinality of $U$ is nonzero and that the index of $U$ is positive. It applies `hGG : LemmaGG` to $M$ and $N$, using $N\le M$ and the just-proved stability of $N$, to obtain

$$
(U.\mathrm{index}) \cdot \mathrm{lix}_w(\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)}M,
 \operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)}N)
 \le \mathrm{lix}_w(M,N)
 + (\dim_K Z)\cdot v_w((\#U:K)).
$$

It then applies `hPG : IdxPsiGood` with $\delta = U.\mathrm{index}$ and $u=\#U$, using the cardinality and index positivity facts and the preceding inequality. This returns two conclusions: first,

$$
\operatorname{IsLatIn}(\operatorname{eig}(\rho,U,\psi)\cap V_0,\operatorname{cut}_{V_0}\mathrm{Th}_0),
$$

and second a real inequality bounding

$$
\mathrm{lix}_w(\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0}M,
 \operatorname{cut}_{V_0}\mathrm{Th}_0)
$$

by

$$
\bigl(E-v_w(\sigma)+v_w(\#U)\bigr)\dim_K(\operatorname{eig}(\rho,U,\psi)\cap V_0)
+\frac{r+(\dim_K Z)v_w(\#U)}{U.\mathrm{index}}.
$$

The proof then applies `hCut : IdxCutLe` with $W=\top$ and $W'=\operatorname{eig}(\rho,U,\psi)\cap V_0$, obtaining that

$$
\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0}M
$$

is a lattice over that subspace.

Next it proves

$$
\operatorname{cut}_{V_0}\mathrm{Th}_0
\le \mathrm{Th}_0.\mathrm{map}(e).
$$

Indeed, an element of the left side lies in $\mathrm{Th}_0$ and in $V_0=\operatorname{range}(e)$, hence is $e(y)$ for some $y$; idempotence $e\circ e=e$ shows that this element is the image under $e$ of $e(y)$, which already lies in $\mathrm{Th}_0$.

Now the proof applies `hMono : IdxMono` twice. The first application compares $X_3$ and $X_4$, using $X_3\le X_4$, and gives

$$
\mathrm{lix}_w(\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0}M,X_4)
\le
\mathrm{lix}_w(\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0}M,X_3).
$$

The second application compares $\operatorname{cut}_{V_0}\mathrm{Th}_0$ and $\mathrm{Th}_0.\mathrm{map}(e)$, using the inequality just proved, and gives

$$
\mathrm{lix}_w(\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0}M,\mathrm{Th}_0.\mathrm{map}(e))
\le
\mathrm{lix}_w(\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0}M,\operatorname{cut}_{V_0}\mathrm{Th}_0).
$$

It then applies `hTr : IdxTransport` to the injective linear map $\varphi$, the lattices $M_j,T_j$, and uses the given identifications

$$
M_j.\mathrm{map}(\varphi)= \operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0}M,
\qquad
T_j.\mathrm{map}(\varphi)=X_4.
$$

This identifies

$$
\mathrm{lix}_w(\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0}M,X_4)
$$

with $\mathrm{idx}_w(M_j,T_j)$. Since $\varphi$ is injective and has range $\operatorname{eig}(\rho,U,\psi)\cap V_0$, the proof also computes

$$
\dim_K(\operatorname{eig}(\rho,U,\psi)\cap V_0)=d.
$$

The bound obtained from `hPG` is rewritten using this dimension.

Finally, the proof casts the two inequalities from `hMono` to real numbers and combines them with the assumed real inequality involving $\varepsilon$, the bound from `hPG`, and the identification from `hTr`. The chain is

$$
\mathrm{idx}_w(M_j,T_j)
=\mathrm{lix}_w(\cdots,X_4)
\le \mathrm{lix}_w(\cdots,X_3)
\le \mathrm{lix}_w(\cdots,\mathrm{Th}_0.\mathrm{map}(e))+\varepsilon
\le \mathrm{lix}_w(\cdots,\operatorname{cut}_{V_0}\mathrm{Th}_0)+\varepsilon
\le \text{the required bound}+\varepsilon.
$$

This is finished by linear arithmetic.

## D2. `Formalism.EigenvalueLevelCeiling.mackey_product` (theorem)

The theorem has no explicit hypotheses. Its conclusion is `MackeyProd`.

Proof description. The proof unfolds `MackeyProd` and then introduces a finite index type $\iota$, a commutative monoid $A$, a family of groups $P_v$ for $v:\iota$, subgroups $U_v\le P_v$, functions $\psi_v:P_v\to A$, and the hypothesis that each pair $(U_v,\psi_v)$ is Mackey. It must prove that the product subgroup

$$
\prod_v U_v \le \prod_v P_v
$$

with the product function

$$
h\longmapsto \prod_v \psi_v(h_v)
$$

is Mackey.

It verifies the three defining conditions in order.

First, the identity condition: for the identity element of the product group, the product over $v$ is $\prod_v \psi_v(1)$. Each $\psi_v(1)=1$ by the first Mackey condition for $(U_v,\psi_v)$, so the finite product is $1$.

Second, multiplicativity on the product subgroup: if $u,u'$ lie in $\prod_v U_v$, then for each $v$,

$$
\psi_v((u u')_v)=\psi_v(u_v u'_v)=\psi_v(u_v)\psi_v(u'_v)
$$

by the second Mackey condition for $(U_v,\psi_v)$. Taking the product over $v$ and using distributivity of finite products, the product function is multiplicative on $\prod_v U_v$.

Third, the separation condition: suppose $h\in \prod_v P_v$ is not in $\prod_v U_v$. Then there exists some coordinate $v_0$ with $h_{v_0}\notin U_{v_0}$. Applying the third Mackey condition for $(U_{v_0},\psi_{v_0})$ to $h_{v_0}$, the proof obtains $u_0\in U_{v_0}$ such that

$$
h_{v_0}^{-1}u_0h_{v_0}\in U_{v_0}
$$

and

$$
\psi_{v_0}(h_{v_0}^{-1}u_0h_{v_0})\ne \psi_{v_0}(u_0).
$$

It then defines $u$ to be the product-group element that is $u_0$ in coordinate $v_0$ and $1$ in every other coordinate. This $u$ lies in $\prod_v U_v$. Its conjugate $h^{-1}uh$ also lies in $\prod_v U_v$: in coordinate $v_0$ this is the conjugate above, and in every other coordinate it is $1$. Finally, for every $v\ne v_0$, both $u_v$ and $(h^{-1}uh)_v$ are $1$, and $\psi_v(1)=1$. Hence both product values reduce to their $v_0$-coordinates:

$$
\prod_v \psi_v((h^{-1}uh)_v)
=
\psi_{v_0}(h_{v_0}^{-1}u_0h_{v_0}),
\qquad
\prod_v \psi_v(u_v)
=
\psi_{v_0}(u_0).
$$

The inequality at $v_0$ therefore gives the required inequality for the product function. This completes the proof of `MackeyProd`.
