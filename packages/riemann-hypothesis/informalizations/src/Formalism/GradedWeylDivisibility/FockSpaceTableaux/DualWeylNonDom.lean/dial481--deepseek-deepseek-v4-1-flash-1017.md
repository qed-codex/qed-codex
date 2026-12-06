---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylNonDom.lean"
declarations: ["Formalism.GradedWeylDivisibility.nd_pderiv_none_rename", "Formalism.GradedWeylDivisibility.ndE_eq_zero", "Formalism.GradedWeylDivisibility.dualWeylModuleNonDominant"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4e1438107a04585f4536a43cc971dcd5efb03a2ecd3c2bd1df0bf798875856cd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 7, "verified": 3, "wrong": 0}
---

# Setting

The module is inside the namespace `Formalism.GradedWeylDivisibility`. It opens the `MvPolynomial` namespace and is a `noncomputable section`; in particular, the definitions below are noncomputable. The main section has ambient variables $\{R : \text{Type}^*\}$ with an implicit instance `[CommRing R]`, and $r,n:\mathbb N$. Thus the coefficient ring $R$ ranges over an arbitrary universe; no type in the listed declarations is restricted to `Type` rather than a higher universe.

Write $\mathrm{Fin}(m)$ for `Fin m`. Let $P_{r,n}(R)$ denote the polynomial ring over $R$ in variables indexed by $\mathrm{Fin}(r)\times \mathrm{Fin}(n)$. Let $Q_{r,n}(R)$ denote the polynomial ring over $R$ in variables indexed by $\mathrm{Option}(\mathrm{Fin}(r)\times \mathrm{Fin}(n))$; it has a distinguished variable `none` and variables `some v` for $v\in \mathrm{Fin}(r)\times \mathrm{Fin}(n)$. The map `rename some` is the $R$-algebra map induced by the injection `some` from old variable indices into option indices. The map `colAddGen R l j` is the reference $R$-algebra map from $P_{r,n}(R)$ to $Q_{r,n}(R)$.

---

## D1. `Formalism.GradedWeylDivisibility.ndEv`

This is a definition. Its parameters, in order, are: explicit $R:\text{Type}^*$, implicit `[CommRing R]`, explicit $r:\mathbb N$, explicit $n:\mathbb N$. It defines an $R$-algebra homomorphism

$$
\mathrm{ndEv}_{R,r,n}\colon Q_{r,n}(R)\longrightarrow P_{r,n}(R).
$$

It is the unique $R$-algebra homomorphism determined on variables by

$$
\text{none}\mapsto 0,\qquad \text{some}(v)\mapsto X_v,
$$

where $X_v$ is the variable of $P_{r,n}(R)$ indexed by $v\in \mathrm{Fin}(r)\times\mathrm{Fin}(n)$.

---

## D2. `Formalism.GradedWeylDivisibility.ndEv_colAddGen`

This is a theorem. Besides the implicit section variables $R$ with `[CommRing R]`, and $r,n:\mathbb N$, its parameters are explicit $l,j:\mathrm{Fin}(n)$ and explicit $g\in P_{r,n}(R)$. The statement is

$$
\mathrm{ndEv}_{R,r,n}\bigl(\mathrm{colAddGen}_{R,l,j}(g)\bigr)=g.
$$

Proof: One shows that the composite $R$-algebra map
$\mathrm{ndEv}_{R,r,n}\circ \mathrm{colAddGen}_{R,l,j}$ is the identity map on $P_{r,n}(R)$. By the universal property of polynomial rings, it suffices to check this on each variable $v$. Using the definition of `colAddGen`, the image of $v$ is either $X_{\mathrm{some}(v)}+X_{\mathrm{none}}X_{\mathrm{some}(v_1,l)}$ when $v_2=j$, or $X_{\mathrm{some}(v)}$ otherwise. Applying `ndEv` sends $X_{\mathrm{some}(w)}$ to $X_w$ and $X_{\mathrm{none}}$ to $0$, so both cases give $X_v$. Applying the resulting equality of algebra maps to $g$ gives the claim.

---

## D3. `Formalism.GradedWeylDivisibility.ndEv_pderiv_colAddGen`

This is a theorem. Besides the implicit section variables $R$ with `[CommRing R]`, and $r,n:\mathbb N$, its parameters are explicit $l,j:\mathrm{Fin}(n)$ and explicit $g\in P_{r,n}(R)$. The statement is

$$
\mathrm{ndEv}_{R,r,n}\bigl(\partial_{\mathrm{none}}(\mathrm{colAddGen}_{R,l,j}(g))\bigr)
  =
  \mathrm{ndE}_{R,r,n,l,j}(g),
$$

where $\partial_{\mathrm{none}}$ is the partial derivative with respect to the distinguished variable `none` in $Q_{r,n}(R)$, and $\mathrm{ndE}_{R,r,n,l,j}$ is the reference derivation on $P_{r,n}(R)$.

Proof: The proof is by induction on $g$ using the standard induction principle for polynomials: constants, sums, and multiplication by a variable. The constant case is immediate because both sides vanish on constants. The sum case uses additivity of `colAddGen`, $\partial_{\mathrm{none}}$, `ndEv`, and `ndE`. In the multiplication-by-a-variable case one applies the Leibniz rule to $\partial_{\mathrm{none}}$ and to `ndE`, uses the induction hypothesis for the polynomial part, and uses D2 to simplify $\mathrm{ndEv}$ of `colAddGen` of the polynomial part. The remaining variable case is checked by splitting on whether the second coordinate of the variable equals $j$; in both cases the two sides agree by the definitions of `colAddGen`, `ndEv`, and `ndE`.

---

## D4. `Formalism.GradedWeylDivisibility.nd_pderiv_none_rename`

This is a theorem. Besides the implicit section variables $R$ with `[CommRing R]`, and $r,n:\mathbb N$, its parameter is explicit $g\in P_{r,n}(R)$. The statement is

$$
\partial_{\mathrm{none}}\bigl(\mathrm{rename}_{\mathrm{some}}(g)\bigr)=0.
$$

Here `rename some` is the map induced by the injection `some` from old variables into option-indexed variables.

Proof: Induction on $g$. The constant case is immediate. The sum case follows from additivity and the induction hypothesis. For multiplication by a variable $X_v$, the Leibniz rule and the induction hypothesis reduce the claim to the fact that $\partial_{\mathrm{none}}$ of the renamed variable $X_{\mathrm{some}(v)}$ is $0$. This holds because `some v` is not `none`.

---

## D5. `Formalism.GradedWeylDivisibility.ndE_eq_zero`

This is a theorem. Besides the implicit section variables $R$ with `[CommRing R]`, and $r,n:\mathbb N$, its implicit parameters are $l,j:\mathrm{Fin}(n)$ and $f\in P_{r,n}(R)$. Its explicit assumption is

$$
h:\mathrm{colAddGen}_{R,l,j}(f)=\mathrm{rename}_{\mathrm{some}}(f).
$$

The conclusion is

$$
\mathrm{ndE}_{R,r,n,l,j}(f)=0.
$$

Proof: By D3,

$$
\mathrm{ndE}_{R,r,n,l,j}(f)
  =
  \mathrm{ndEv}_{R,r,n}\bigl(\partial_{\mathrm{none}}(\mathrm{colAddGen}_{R,l,j}(f))\bigr).
$$

Using $h$, replace `colAddGen` by `rename some`. By D4,
$\partial_{\mathrm{none}}(\mathrm{rename}_{\mathrm{some}}(f))=0$. Applying `ndEv` to $0$ gives $0$.

---

## D6. `Formalism.GradedWeylDivisibility.nd_iter_Eul_l`

This is a theorem. Besides the implicit section variables $R$ with `[CommRing R]`, and $r,n:\mathbb N$, its implicit parameters are $l,j:\mathrm{Fin}(n)$, $f\in P_{r,n}(R)$, and $c:R$. Its explicit parameters and assumptions, in order, are: $h_{lj}:l\ne j$, $h_f:\mathrm{ndEul}_{R,r,n,l}(f)=c\cdot f$, and $k:\mathbb N$. The conclusion is

$$
\mathrm{ndEul}_{R,r,n,l}\bigl((\mathrm{ndF}_{R,r,n,l,j})^{[k]}(f)\bigr)
  =
  (c-k)\cdot (\mathrm{ndF}_{R,r,n,l,j})^{[k]}(f),
$$

where $(\mathrm{ndF}_{R,r,n,l,j})^{[k]}$ denotes the $k$-fold iterate of `ndF`, and $k$ in $c-k$ is interpreted in $R$ via the natural cast.

Proof: Induction on $k$. For $k=0$, the iterate is $f$, so the claim is exactly $h_f$. In the successor step, write the $(k+1)$-fold iterate as one more application of `ndF`, use the commutation relation `nd_comm_EulF_l` from the reference material to move `ndEul` past `ndF`, apply the induction hypothesis, use linearity of `ndF`, and finally the arithmetic identity

$$
c-(k+1)=(c-k)-1
$$

together with the scalar multiplication rules.

---

## D7. `Formalism.GradedWeylDivisibility.nd_iter_Eul_j`

This is a theorem. Besides the implicit section variables $R$ with `[CommRing R]`, and $r,n:\mathbb N$, its implicit parameters are $l,j:\mathrm{Fin}(n)$, $f\in P_{r,n}(R)$, and $c:R$. Its explicit parameters and assumptions, in order, are: $h_{lj}:l\ne j$, $h_f:\mathrm{ndEul}_{R,r,n,j}(f)=c\cdot f$, and $k:\mathbb N$. The conclusion is

$$
\mathrm{ndEul}_{R,r,n,j}\bigl((\mathrm{ndF}_{R,r,n,l,j})^{[k]}(f)\bigr)
  =
  (c+k)\cdot (\mathrm{ndF}_{R,r,n,l,j})^{[k]}(f).
$$

Proof: Induction on $k$. The base case is $h_f$. In the successor step, use the commutation relation `nd_comm_EulF_j` from the reference material to move `ndEul` past `ndF`, apply the induction hypothesis, use linearity of `ndF`, and the arithmetic identity

$$
c+(k+1)=(c+k)+1
$$

together with the scalar multiplication rules.

---

## D8. `Formalism.GradedWeylDivisibility.nd_iter_E`

This is a theorem. Besides the implicit section variables $R$ with `[CommRing R]`, and $r,n:\mathbb N$, its implicit parameters are $l,j:\mathrm{Fin}(n)$, $f\in P_{r,n}(R)$, and $c_l,c_j:R$. Its explicit parameters and assumptions, in order, are: $h_{lj}:l\ne j$, $h_l:\mathrm{ndEul}_{R,r,n,l}(f)=c_l\cdot f$, $h_j:\mathrm{ndEul}_{R,r,n,j}(f)=c_j\cdot f$, $h_E:\mathrm{ndE}_{R,r,n,l,j}(f)=0$, and $k:\mathbb N$. The conclusion is

$$
\mathrm{ndE}_{R,r,n,l,j}\bigl((\mathrm{ndF}_{R,r,n,l,j})^{[k+1]}(f)\bigr)
  =
  \bigl(((k)_R+1)\,(c_l-c_j-(k)_R)\bigr)\cdot
  (\mathrm{ndF}_{R,r,n,l,j})^{[k]}(f),
$$

where $(k)_R$ denotes the natural cast of $k$ to $R$.

Proof: Induction on $k$. For $k=0$, the left side is $\mathrm{ndE}$ applied to $\mathrm{ndF}(f)$. The reference commutation relation `nd_comm_EF` expresses this as

$$
\mathrm{ndF}(\mathrm{ndE}(f))+\mathrm{ndEul}_l(f)-\mathrm{ndEul}_j(f).
$$

Using $h_E=0$, $h_l$, and $h_j$, this becomes $(c_l-c_j)\cdot f$, which matches the right side for $k=0$. In the successor step, write the $(k+2)$-fold iterate as one more application of `ndF`, apply `nd_comm_EF` to the $(k+1)$-fold iterate, use the induction hypothesis for the $\mathrm{ndE}$ term, use D6 and D7 to evaluate the two Euler derivations on the $(k+1)$-fold iterate, and collect coefficients using linearity and ring arithmetic.

---

## D9. `Formalism.GradedWeylDivisibility.nd_main`

This is a theorem. Besides the implicit section variables $R$ with `[CommRing R]`, and $r,n:\mathbb N$, it has implicit instances `[IsDomain R]` and `[CharZero R]`. Its explicit parameter is $\nu:\mathrm{Fin}(n)\to\mathbb N$. Its implicit parameters are $l,j:\mathrm{Fin}(n)$. Its explicit parameters and assumptions, in order, are: $h_{lj}:l<j$, $h_\nu:\nu(l)<\nu(j)$, $f\in P_{r,n}(R)$, $h_{\hom}:$ “$f$ is weighted homogeneous for the weight function `colW r n` with degree vector $\nu$,” and

$$
h_{\mathrm{inv}}:\mathrm{colAddGen}_{R,l,j}(f)=\mathrm{rename}_{\mathrm{some}}(f).
$$

The conclusion is

$$
f=0.
$$

Proof: Since $l<j$, in particular $l\ne j$. By the reference theorem `ndEul_homog`, weighted homogeneity gives

$$
\mathrm{ndEul}_{R,r,n,l}(f)=(\nu(l))_R\cdot f,\qquad
  \mathrm{ndEul}_{R,r,n,j}(f)=(\nu(j))_R\cdot f.
$$

By D5 applied to $h_{\mathrm{inv}}$, one gets

$$
\mathrm{ndE}_{R,r,n,l,j}(f)=0.
$$

Define $G_k=(\mathrm{ndF}_{R,r,n,l,j})^{[k]}(f)$.

First, D6 applied with $k=\nu(l)+1$ gives

$$
\mathrm{ndEul}_{R,r,n,l}(G_{\nu(l)+1})
  =
  ((\nu(l))_R-(\nu(l)+1)_R)\cdot G_{\nu(l)+1}
  =
  -G_{\nu(l)+1}.
$$

The reference theorem `ndEul_neg_eq_zero` then yields $G_{\nu(l)+1}=0$.

Second, one proves the step implication $G_{k+1}=0\Rightarrow G_k=0$. Apply D8 with the above $h_l,h_j,h_E$. It gives

$$
\mathrm{ndE}_{R,r,n,l,j}(G_{k+1})
  =
  \bigl(((k)_R+1)\,((\nu(l))_R-(\nu(j))_R-(k)_R)\bigr)\cdot G_k.
$$

If $G_{k+1}=0$, the left side is $0$. The coefficient is nonzero: the first factor is nonzero by characteristic zero, and the second factor is nonzero because $\nu(l)<\nu(j)$, so $(\nu(l))_R-(\nu(j))_R-(k)_R$ is the cast of a negative integer and is nonzero in characteristic zero. Since the polynomial ring over a domain has no zero scalar multiplication, $G_k=0$.

Finally, by downward induction using the step, from $G_{\nu(l)+1}=0$ one obtains $G_0=0$. But $G_0=f$. Hence $f=0$.

---

## D10. `Formalism.GradedWeylDivisibility.dualWeylModuleNonDominant`

This is a theorem with no explicit or implicit parameters. Its statement is the closed proposition

$$
\texttt{DualWeylNonDom}.
$$

Equivalently, as stated in the reference material, for every commutative ring $R$ that is a domain of characteristic zero, every $r,n:\mathbb N$, and every $\nu:\mathrm{Fin}(n)\to\mathbb N$, if there exist $l<j$ in $\mathrm{Fin}(n)$ with $\nu(l)<\nu(j)$, then

$$
\mathrm{dualWeyl}_{R,r,n,\nu}=\bot.
$$

Proof: Unfold the definition of `DualWeylNonDom`. Let $R$ be a commutative ring with `[IsDomain R]` and `[CharZero R]`, let $r,n:\mathbb N$, let $\nu:\mathrm{Fin}(n)\to\mathbb N$, and suppose there are $l,j:\mathrm{Fin}(n)$ with $l<j$ and $\nu(l)<\nu(j)$. To show $\mathrm{dualWeyl}_{R,r,n,\nu}=\bot$, use the criterion that a submodule is bottom iff every element in it is zero. Take $f$ in $\mathrm{dualWeyl}_{R,r,n,\nu}$. By the defining intersection in `dualWeyl`, membership gives both weighted homogeneity of $f$ for `colW r n` with degree $\nu$, and, since $l<j$, the kernel condition for the pair $(l,j)$. The latter says

$$
\mathrm{colAddGen}_{R,l,j}(f)=\mathrm{rename}_{\mathrm{some}}(f).
$$

Thus the hypotheses of D9 are satisfied, and D9 gives $f=0$. Hence every element of the submodule is zero, so the submodule is $\bot$. This proves `DualWeylNonDom`.
