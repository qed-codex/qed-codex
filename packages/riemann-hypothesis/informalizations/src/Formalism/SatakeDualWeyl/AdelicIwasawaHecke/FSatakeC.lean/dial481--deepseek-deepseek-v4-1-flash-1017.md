---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/FSatakeC.lean"
declarations: ["Formalism.UG.P.fSatake_borel_one", "Formalism.UG.P.fSatake_tMat_apply_lt"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "300d5007cab033b9600c548dc842a86936ddbb8a6e24881df1ba394a7c0bff24", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 1, "verified": 2, "wrong": 9}
---

# Setting

The module is opened after `open Formalism.UG`, is inside a `noncomputable section`, and all declarations below live in the namespace `Formalism.UG.P`.

The ambient parameters, implicit throughout unless stated otherwise, are:

- $L$, a type in Lean’s `Type` (not an arbitrary universe), with `[Field L]` and `[Valued L (WithZero (Multiplicative ℤ))]`.
- $\sigma : L \to L$, a ring homomorphism.
- $n : \mathbb N$.

Write $v$ for the valuation $\mathrm{Valued.v}$, $\mathcal O_L$ for the valuation ring `Formalism.UG.intL L`, and $\operatorname{ordL}$ for the associated integer order. Write

$$
G_{\sigma,n}:=\mathrm{GU}(\sigma,n),\qquad K_{\sigma,n}:=\mathrm{KU}(\sigma,n).
$$

For $b\in G_{\sigma,n}$, write $M(b)$ for its underlying matrix in $\mathrm{Mat}_{n\times n}(L)$. In the source this is the local notation `⟪b⟫`. The predicates `IsBorelU`, `IsUnipU`, `IsUnramInv`, `IsSphericalU`, and the propositions `SphericalExistsU`, as well as `tMat`, are used as in the reference material. All powers $\varpi^a$ are integer powers. In D11, $q$ is regarded as a complex number.

The listed declarations are all theorems. The module also contains private proof helpers, but they are not among the declarations to be reproduced.

---

## D1. `Formalism.UG.P.fSatake_borel_of_diag`

Implicit parameters: $d\in G_{\sigma,n}$ and $e:\mathrm{Fin}(n)\to L$. Explicit parameter: the hypothesis

$$
hd : M(d)=\operatorname{diag}(e).
$$

Conclusion: $\mathrm{IsBorelU}(d)$.

Proof: Unfold `IsBorelU`. If $j<i$, then $i\neq j$, so the $(i,j)$-entry of a diagonal matrix is zero. Thus $M(d)_{ij}=0$ for all $j<i$, which is precisely the Borel/upper-triangular condition.

---

## D2. `Formalism.UG.P.fSatake_borel_one`

No explicit parameters. Conclusion:

$$
\mathrm{IsBorelU}(1),
$$

where $1$ is the identity element of $G_{\sigma,n}$.

Proof: Apply D1 with $d=1$ and $e$ the constant function $1$. The matrix of the identity is the diagonal matrix with all diagonal entries $1$.

---

## D3. `Formalism.UG.P.fSatake_ne_zero_of_borel`

Implicit parameter: $b\in G_{\sigma,n}$. Explicit parameters: $hb:\mathrm{IsBorelU}(b)$ and $i:\mathrm{Fin}(n)$.

Conclusion:

$$
M(b)_{ii}\neq 0.
$$

Proof: Suppose $M(b)_{ii}=0$. Since $b$ is Borel, $M(b)$ is upper triangular, so its determinant is the product of its diagonal entries. The determinant is a unit because $M(b)$ is the matrix of an invertible element of $G_{\sigma,n}$. But the product has a zero factor at $i$, hence the determinant is zero, contradiction.

---

## D4. `Formalism.UG.P.fSatake_tMat_apply_lt`

Explicit parameter: $\varpi:L$. Implicit parameter: $m:\mathbb N$. Explicit parameters: $a:\mathrm{Fin}(m)\to\mathbb Z$, $j:\mathrm{Fin}(m)$, and $hj:(j:\mathbb N)<n$.

Conclusion:

$$
\operatorname{tMat}(\varpi,n,m,a)_{\langle j,hj\rangle,\langle j,hj\rangle}
=
\varpi^{a_j}.
$$

Proof: Unfold the definition of `tMat`. Since $j<m$, the first branch of the definition applies at the index $\langle j,hj\rangle$, giving exactly $\varpi^{a_j}$.

---

## D5. `Formalism.UG.P.fSatake_borel_tMat`

Implicit parameters: $\varpi:L$, $m:\mathbb N$, $a:\mathrm{Fin}(m)\to\mathbb Z$, and $t\in G_{\sigma,n}$. Explicit parameter:

$$
ht : M(t)=\operatorname{tMat}(\varpi,n,m,a).
$$

Conclusion: $\mathrm{IsBorelU}(t)$.

Proof: The matrix `tMat` is diagonal by definition. Rewriting $M(t)$ as this diagonal matrix and applying D1 gives the Borel property.

---

## D6. `Formalism.UG.P.fSatake_tMat_exists`

Implicit parameters: $\varpi:L$ and $q,m:\mathbb N$. Explicit parameters: $hU:\mathrm{IsUnramInv}(\varpi,\sigma,q)$, $hm:2m\le n$, and $a:\mathrm{Fin}(m)\to\mathbb Z$.

Conclusion:

$$
\exists t\in G_{\sigma,n},\quad M(t)=\operatorname{tMat}(\varpi,n,m,a).
$$

Proof: From $hU$, extract

$$
v(\varpi)=\mathrm{ofAdd}(-1),\qquad \sigma(\varpi)=\varpi.
$$

In particular $\varpi\neq 0$. For every index $i$, pair $i$ with $j=n-1-i$. Whenever $(i:\mathbb N)+j+1=n$, the construction of `tMat` gives

$$
\operatorname{tMat}(\varpi,n,m,a)_{ii}\operatorname{tMat}(\varpi,n,m,a)_{jj}=1.
$$

Hence every diagonal entry of `tMat` is nonzero. Also $\sigma$ fixes every diagonal entry because it fixes $\varpi$. Thus `tMat` is diagonal and invertible, with inverse the diagonal matrix of reciprocal diagonal entries. This gives an element $t\in GL_n(L)$. Its diagonal entries satisfy the anti-diagonal relation, so the GU condition

$$
cT_\sigma(\operatorname{tMat})\,\mathrm{antiJ}\, \operatorname{tMat}=\mathrm{antiJ}
$$

holds. Therefore $t\in G_{\sigma,n}$, and its matrix is `tMat`.

---

## D7. `Formalism.UG.P.fSatake_diag_mem_K`

Implicit parameters: $d\in G_{\sigma,n}$ and $e:\mathrm{Fin}(n)\to L$. Explicit parameters:

$$
hd:M(d)=\operatorname{diag}(e),\qquad
hd':M(d^{-1})=\operatorname{diag}(i\mapsto e_i^{-1}),
$$

and

$$
hv:\forall i,\ v(e_i)=1.
$$

Conclusion:

$$
d\in K_{\sigma,n}.
$$

Proof: The condition $v(e_i)=1$ implies $e_i\neq 0$, and both $e_i$ and $e_i^{-1}$ lie in $\mathcal O_L$. Form the diagonal matrices

$$
D=\operatorname{diag}(e_i),\qquad D'=\operatorname{diag}(e_i^{-1})
$$

over $\mathcal O_L$. They are mutual inverses. The hypotheses $hd,hd'$ identify the image of this unit matrix under the map induced by $\mathcal O_L\subseteq L$ with the matrix of $d$. Hence $d$ lies in `intPts`, and since $K_{\sigma,n}$ is the subgroup of $G_{\sigma,n}$ cut out by `intPts`, we get $d\in K_{\sigma,n}$.

---

## D8. `Formalism.UG.P.fSatake_K_int`

Implicit parameter: $k\in G_{\sigma,n}$. Explicit parameters: $hk:k\in K_{\sigma,n}$ and $i,j:\mathrm{Fin}(n)$.

Conclusion:

$$
M(k)_{ij}\in \mathcal O_L.
$$

Proof: Unpack $k\in K_{\sigma,n}$. This gives $k\in G_{\sigma,n}$ and $k\in\mathrm{intPts}$. By definition, `intPts` is the intersection of $G_{\sigma,n}$ with the range of the map on $GL_n$ induced by $\mathcal O_L\subseteq L$. Thus there is a matrix over $\mathcal O_L$ whose image is $M(k)$. Each entry of that matrix lies in $\mathcal O_L$, so each entry of $M(k)$ lies in $\mathcal O_L$.

---

## D9. `Formalism.UG.P.fSatake_cell_exists`

Implicit parameters: $\varpi:L$ and $q,m:\mathbb N$. Explicit parameters: $hU:\mathrm{IsUnramInv}(\varpi,\sigma,q)$, $hm:2m\le n$, $hm':n\le 2m+1$, $hb:\mathrm{IsBorelU}(b)$, and $hk:k\in K_{\sigma,n}$, where $b,k\in G_{\sigma,n}$ are implicit.

Conclusion:

$$
\exists a:\mathrm{Fin}(m)\to\mathbb Z,\ \exists u\in G_{\sigma,n},\ 
\mathrm{IsUnipU}(u)\land
\exists k'\in K_{\sigma,n},\quad
M(bk)=\operatorname{tMat}(\varpi,n,m,a)\,M(u)\,M(k').
$$

Proof: From $hU$, obtain the uniformizer condition on $\varpi$ and $\sigma(\varpi)=\varpi$. Choose

$$
a_i=\operatorname{ordL}\bigl(M(b)_{ii}\bigr)\qquad (i<m),
$$

which is meaningful because $2m\le n$ gives $m\le n$. By D6 choose $t\in G_{\sigma,n}$ with

$$
M(t)=\operatorname{tMat}(\varpi,n,m,a).
$$

By D5, $t$ is Borel. Define

$$
e_i=M(b)_{ii}\,M(t)_{ii}^{-1}.
$$

Using the GU condition for $b$ and the anti-diagonal relation for `tMat`, one proves

$$
\sigma(e_i)e_j=1\qquad\text{whenever }(i:\mathbb N)+j+1=n.
$$

Therefore the diagonal matrix $D=\operatorname{diag}(e)$ satisfies the GU condition. The valuations of the $e_i$ are all $1$: for $i<m$ this follows by cancellation from the choice of $a_i$ and the power relation for `tMat`; for $i\ge m$, pair $i$ with $j=n-1-i$. If $j<m$, the known value $v(e_j)=1$ gives $v(e_i)=1$. If also $j\ge m$, then the anti-diagonal relation gives $e_i e_i=1$ in the value group, whose only solution is $1$. Hence $D\in K_{\sigma,n}$ by D7.

Now set

$$
u=t^{-1}bD^{-1}.
$$

Using closure of the Borel condition under multiplication and inversion, $u$ is Borel. Its diagonal entries are $1$ by construction, so $\mathrm{IsUnipU}(u)$. Set

$$
k'=Dk\in K_{\sigma,n}.
$$

Then, as group elements,

$$
bk=t\,u\,Dk=t\,u\,k',
$$

and taking matrices gives the required equality. The proof uses D3 for nonvanishing of diagonal entries of $b$, D4 for diagonal entries of `tMat`, D5, D6, D7, and the Borel closure properties.

---

## D10. `Formalism.UG.P.fSatake_cell_unique`

Implicit parameters: $\varpi:L$, $q,m:\mathbb N$, $a,a':\mathrm{Fin}(m)\to\mathbb Z$, and $u,u',k,k'\in G_{\sigma,n}$. Explicit parameters:

$$
hU:\mathrm{IsUnramInv}(\varpi,\sigma,q),\qquad hm:2m\le n,
$$

$$
hu:\mathrm{IsUnipU}(u),\quad hu':\mathrm{IsUnipU}(u'),\quad
hk:k\in K_{\sigma,n},\quad hk':k'\in K_{\sigma,n},
$$

and the matrix equality

$$
h:\quad
\operatorname{tMat}(\varpi,n,m,a)M(u)M(k)
=
\operatorname{tMat}(\varpi,n,m,a')M(u')M(k').
$$

Conclusion:

$$
a=a'.
$$

Proof: Use D6 to choose $t,t'\in G_{\sigma,n}$ with

$$
M(t)=\operatorname{tMat}(\varpi,n,m,a),\qquad
M(t')=\operatorname{tMat}(\varpi,n,m,a').
$$

From the given matrix equality, obtain the group identity

$$
(t'u')^{-1}(tu)=k'k^{-1}.
$$

The right-hand side lies in $K_{\sigma,n}$, so

$$
w:=(t'u')^{-1}(tu)\in K_{\sigma,n}.
$$

Fix $j:\mathrm{Fin}(m)$. Since $2m\le n$, the index $i=\langle j,hj\rangle\in\mathrm{Fin}(n)$ is valid. Compare the $(i,i)$-entries in the identity $tu=t'u'w$. Because $u,u'$ are unipotent and $t,t'$ are diagonal, this gives

$$
M(w)_{ii}=\varpi^{a_j-a'_j}.
$$

Since $w\in K_{\sigma,n}$, D8 gives $M(w)_{ii}\in\mathcal O_L$, hence

$$
\operatorname{ordL}(M(w)_{ii})\ge 0.
$$

Also `fSatake_unit_diag` applied to the Borel element $w$ gives

$$
\sigma(M(w)_{ii})\,M(w)_{i^{\mathrm{rev}},i^{\mathrm{rev}}}=1.
$$

The involution $\sigma$ preserves valuation by $hU$, so taking `ordL` yields

$$
\operatorname{ordL}(M(w)_{ii})
+
\operatorname{ordL}(M(w)_{i^{\mathrm{rev}},i^{\mathrm{rev}}})=0.
$$

Both terms are nonnegative by D8. Hence both are zero, and in particular

$$
\operatorname{ordL}(M(w)_{ii})=0.
$$

Therefore $a_j-a'_j=0$. Since $j<m$ was arbitrary, $a=a'$. The proof uses D3, D6, D8, and the reference order/Borel-diagonal results.

---

## D11. `Formalism.UG.P.fSatake_phi_cell`

Implicit parameters: $\varpi:L$, $q,m:\mathbb N$, $\alpha:\mathrm{Fin}(m)\to\mathbb C$, $\phi:G_{\sigma,n}\to\mathbb C$, $x,u,k\in G_{\sigma,n}$, and $a:\mathrm{Fin}(m)\to\mathbb Z$. Explicit parameters:

$$
hU:\mathrm{IsUnramInv}(\varpi,\sigma,q),\qquad hm:2m\le n,
$$

$$
h\phi:\mathrm{IsSphericalU}(q,\alpha,\phi),\qquad
hu:\mathrm{IsUnipU}(u),\qquad hk:k\in K_{\sigma,n},
$$

and

$$
hx:M(x)=\operatorname{tMat}(\varpi,n,m,a)M(u)M(k).
$$

Conclusion:

$$
\phi(x)
=
\left(
\prod_{i:\mathrm{Fin}(m)}
\alpha_i^{a_i}\,
q^{-a_i\,(n-1-2i)}
\right)\phi(1).
$$

Proof: Use D6 to choose $t\in G_{\sigma,n}$ with

$$
M(t)=\operatorname{tMat}(\varpi,n,m,a).
$$

By D5, $t$ is Borel. The hypothesis $hu$ gives that $u$ is Borel, so $tu$ is Borel. From $hx$, the matrices of $x$ and $tuk$ agree; since both are units, $x=tuk$ in $G_{\sigma,n}$. Apply the spherical property $h\phi$ with $b=tu$, $g=1$, and the given $k$. This gives

$$
\phi(x)=\chi\Delta(tu)\phi(1).
$$

It remains to compute $\chi\Delta(tu)$. For $i<m$, the diagonal entry of $tu$ is $M(t)_{ii}M(u)_{ii}=\varpi^{a_i}$, because $u$ is unipotent. From $hU$, $\varpi$ is a uniformizer, so

$$
\operatorname{ordL}(\varpi^{a_i})=a_i.
$$

Substituting these orders into the defining product for `chiDeltaU` yields the displayed product.

---

## D12. `Formalism.UG.P.fSatake_vanish`

Explicit parameter: $hSph:\mathrm{SphericalExistsU}$. Instance assumption: `[CompleteSpace L]`. Implicit parameters: $\varpi:L$, $q,m:\mathbb N$, $\alpha:\mathrm{Fin}(m)\to\mathbb C$, and $\phi:G_{\sigma,n}\to\mathbb C$. Explicit parameters:

$$
hU:\mathrm{IsUnramInv}(\varpi,\sigma,q),\qquad hm:2m\le n,\qquad hm':n\le 2m+1,
$$

$$
h\alpha:\forall i,\ \alpha_i\neq 0,\qquad
h\phi:\mathrm{IsSphericalU}(q,\alpha,\phi),
$$

and $x:G_{\sigma,n}$, together with

$$
hx:\neg\exists b,k\in G_{\sigma,n},\ 
\mathrm{IsBorelU}(b)\land k\in K_{\sigma,n}\land x=bk.
$$

Conclusion:

$$
\phi(x)=0.
$$

Proof: Since $L$ is complete, apply $hSph$ to the current data. This gives a spherical function $\phi_0$ with $\phi_0(1)=1$ and the uniqueness property that every spherical function $\psi$ satisfies

$$
\psi(g)=\psi(1)\phi_0(g)
$$

for all $g\in G_{\sigma,n}$.

Let $BK$ denote the set of elements of the form $bk$ with $b\in G_{\sigma,n}$ Borel and $k\in K_{\sigma,n}$. Define

$$
\psi(g)=
\begin{cases}
\phi(g),& g\in BK,\\
0,& g\notin BK.
\end{cases}
$$

The set $BK$ is stable under left multiplication by Borel elements and right multiplication by elements of $K_{\sigma,n}$. Consequently, for Borel $b$ and $k\in K_{\sigma,n}$,

$$
bgk\in BK \iff g\in BK.
$$

Using this equivalence and the spherical property of $\phi$, one checks that $\psi$ is spherical: if $g\in BK$, the equality is exactly the spherical identity for $\phi$; if $g\notin BK$, then $bgk\notin BK$, so both sides are zero.

Also $1\in BK$ because the identity is Borel by D2 and lies in $K_{\sigma,n}$. Hence

$$
\psi(1)=\phi(1).
$$

The hypothesis $hx$ says exactly that $x\notin BK$, so

$$
\psi(x)=0.
$$

By the uniqueness property for $hSph$, applied to $\psi$ and to $\phi$,

$$
\psi(x)=\psi(1)\phi_0(x),\qquad
\phi(x)=\phi(1)\phi_0(x).
$$

Since $\psi(1)=\phi(1)$, we get $\phi(x)=\psi(x)=0$.
