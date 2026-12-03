---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/SecBaseChangeAnySt.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.SecBaseChangeAnySt", "ReciprocityTheory.ChartRestriction.G.Out.twistLB", "ReciprocityTheory.ChartRestriction.G.Out.wchart_comp_le", "ReciprocityTheory.ChartRestriction.G.Out.SmoothDenseSt"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4380d59594c2846b8c52fed5e4f37f0410bb80c0e5c71093c9ffbb821590de56", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 5, "verified": 4, "wrong": 0}
---

# Setting

All declarations live in the namespace `ReciprocityTheory.ChartRestriction.G.Out`. The module is a noncomputable section, with `autoImplicit` disabled. It opens categorical and algebraic-geometry namespaces and installs the local Cartesian monoidal structure on `Over S`; hence $T\otimes A$ denotes the product in `Over S`. We write $\operatorname{Spec}R$ for the affine scheme of a commutative ring $R$, and $\Gamma(X,U)$ for the sections of a scheme $X$ over an open $U$; $\Gamma(X,\top)$ is global sections. The abbreviation `LB` means `ReciprocityTheory.ChartRestriction.G.Semi.LB`; `LB.Sec`, `LB.LinComb`, `LB.wchart` are the corresponding reference notions. For a `PolAV` object $P$, the fields $P.A$, $P.L$, and $P.g$ are used.

All scheme parameters below are in `Scheme.{0}`. The parameters named $R$ or $K$ of type `Type` are in universe $0$. All declarations are noncomputable because the whole section is noncomputable.

---

D1. `ReciprocityTheory.ChartRestriction.G.Out.SecBaseChangeAnySt`

This is a proposition with no declaration parameters. It asserts, in order, the following.

For every scheme $S$ in universe $0$, every $P:\mathrm{PolAV}(S)$, every $n:\mathbb N$ with $1\le n$, and every point $p$ of $S$, there exist an open $V$ of $S$ with $p\in V$, and a family

$$
b:\operatorname{Fin}(n^{P.g})\to \mathrm{LB.Sec}\bigl(\mathrm{LPow}(P.A,P.L,n,\mathrm{overRes}(\mathrm{baseOver}(S),V))\bigr).
$$

Then, for every commutative ring $R$ in universe $0$, every morphism

$$
t:\operatorname{Spec}R\to \bigl(\mathrm{overRes}(\mathrm{baseOver}(S),V)\bigr).\mathrm{left},
$$

and every family

$$
b':\operatorname{Fin}(n^{P.g})\to \mathrm{LB.Sec}\bigl(\mathrm{LPow}(P.A,P.L,n,\mathrm{baseAt}(t))\bigr),
$$

if for every $i$,

$$
\mathrm{IsPullSec}\bigl(P.A,P.L,n,\ \mathrm{homAt}(t)\triangleright P.A,\ 
\mathrm{whiskerRight\_snd}(\mathrm{homAt}(t),P.A),\ b_i,\ b'_i\bigr)
$$

holds, then the following two statements hold over the ring $\Gamma((\mathrm{baseAt}(t)).\mathrm{left},\top)$:

1. the family $i\mapsto \mathrm{SecM.ofSec}(P.A,b'_i)$, viewed as elements of
   $\mathrm{SecM}(P.A,P.L,n,\mathrm{baseAt}(t))$, is linearly independent;
2. the span of the range of this family is the whole module
   $\mathrm{SecM}(P.A,P.L,n,\mathrm{baseAt}(t))$.

---

D2. `ReciprocityTheory.ChartRestriction.G.Out.twistLB`

Parameters of the declaration: implicit $S:\mathrm{Scheme}_0$; explicit $A:\mathrm{Over}(S)$; instance implicit $[\mathrm{GrpObj}(A)]$; explicit $L:\mathrm{LB}(A.\mathrm{left})$; explicit $q:\mathbb N$; implicit $T:\mathrm{Over}(S)$; explicit $c:T\to A$.

It defines an `LB` on $(T\otimes A).\mathrm{left}$ by the two-term linear combination

$$
\mathrm{LB.LinComb}\Bigl(L;\ K=\operatorname{Fin}2;\ 
\phi_0=(\mathrm{snd}_{T,A}).\mathrm{left},\ 
\phi_1=(\mathrm{translPt}_A(c)).\mathrm{left};\ 
\varepsilon_0=(q:\mathbb Z)-1,\ \varepsilon_1=1\Bigr).
$$

Here $\mathrm{snd}_{T,A}:T\otimes A\to A$ is the second projection, and $\mathrm{translPt}_A(c):T\otimes A\to A$ is the translation morphism determined by $c$.

---

D3. `ReciprocityTheory.ChartRestriction.G.Out.IsSecBasis`

Parameters of the declaration: implicit $S:\mathrm{Scheme}_0$; implicit $A:\mathrm{Over}(S)$; implicit $T:\mathrm{Over}(S)$; explicit $N:\mathrm{LB}((T\otimes A).\mathrm{left})$; implicit $m:\mathbb N$; explicit $b:\operatorname{Fin}m\to \mathrm{LB.Sec}(N)$.

It defines a predicate on the family $b$. It says that for every section $s$ of $N$, there exists a unique family

$$
r:\operatorname{Fin}m\to \Gamma(T.\mathrm{left},\top)
$$

such that for every index $j$ of $N$ (that is, $j:N.\iota$),

$$
s.f_j
=
\sum_{i\in \operatorname{Fin}m}
\rho_j\bigl((\mathrm{fst}_{T,A}).\mathrm{left}.\mathrm{appTop}(r_i)\bigr)\,(b_i).f_j .
$$

Here $\rho_j$ is the restriction map from global sections on $(T\otimes A).\mathrm{left}$ to sections on the open $N.U_j$, and $(\mathrm{fst}_{T,A}).\mathrm{left}.\mathrm{appTop}$ is the map on global sections induced by the first projection $T\otimes A\to T$. The equality is in $\Gamma((T\otimes A).\mathrm{left},N.U_j)$.

---

D4. `ReciprocityTheory.ChartRestriction.G.Out.wchart_comp_le`

This is a theorem. Its parameters are: implicit $X,Y,Y':\mathrm{Scheme}_0$; explicit $L:\mathrm{LB}(X)$; implicit $K:\mathrm{Type}$ (universe $0$); instance implicit $[\mathrm{Fintype}(K)]$; explicit $\varphi:K\to (Y\to X)$; explicit $h:Y'\to Y$; explicit $j:K\to L.\iota$.

The conclusion is the inequality of opens of $Y'$:

$$
\mathrm{LB.wchart}\bigl(L,\ k\mapsto h\mathbin{\gg}\varphi_k,\ j\bigr)
\le
h^{-1}\bigl(\mathrm{LB.wchart}(L,\varphi,j)\bigr).
$$

Equivalently, the chart for the composed family $h\mathbin{\gg}\varphi$ is contained in the preimage under $h$ of the chart for $\varphi$.

For the proof, one proves the inclusion pointwise. Let $y$ lie in the left-hand chart. Unfolding `LB.wchart` as a finite intersection, for every $k$ one has $(h\mathbin{\gg}\varphi_k)(y)\in L.U_{j_k}$. The identity for base maps of a composition, `Scheme.Hom.comp_base`, gives $(h\mathbin{\gg}\varphi_k)(y)=\varphi_k(h(y))$. Hence $h(y)$ lies in every preimage $\varphi_k^{-1}(L.U_{j_k})$, which is precisely membership in the right-hand chart. The proof uses only the definition of `LB.wchart` and `Scheme.Hom.comp_base`; it does not use earlier declarations of this module.

---

D5. `ReciprocityTheory.ChartRestriction.G.Out.IsPullSecLC`

Parameters of the declaration: implicit $X,Y,Y':\mathrm{Scheme}_0$; explicit $L:\mathrm{LB}(X)$; implicit $K:\mathrm{Type}$ (universe $0$); instance implicit $[\mathrm{Fintype}(K)]$; explicit $\varphi:K\to (Y\to X)$; explicit $\varepsilon:K\to\mathbb Z$; explicit $h:Y'\to Y$; explicit $s:\mathrm{LB.Sec}(\mathrm{LB.LinComb}(L,\varphi,\varepsilon))$; explicit $s':\mathrm{LB.Sec}(\mathrm{LB.LinComb}(L,\ k\mapsto h\mathbin{\gg}\varphi_k,\varepsilon))$.

It defines a proposition: for every index $j:K\to L.\iota$,

$$
s'.f_j
=
\operatorname{res}_{w_j}
\Bigl(h.\mathrm{app}_{W_j}(s.f_j)\Bigr),
$$

where $W_j=\mathrm{LB.wchart}(L,\varphi,j)$, the open $w_j=\mathrm{LB.wchart}(L,k\mapsto h\mathbin{\gg}\varphi_k,j)$ is contained in $h^{-1}(W_j)$ by D4, and $\operatorname{res}_{w_j}$ is restriction along the inclusion

$$
w_j\le h^{-1}(W_j).
$$

Thus $s'$ is obtained by pulling back the linear-combination section $s$ along $h$, followed by restriction to the smaller chart.

---

D6. `ReciprocityTheory.ChartRestriction.G.Out.SecTwistSt`

This is a proposition with no declaration parameters. It asserts the following.

For every $S:\mathrm{Scheme}_0$, every $P:\mathrm{PolAV}(S)$, every $q:\mathbb N$ with $1\le q$, every commutative local ring $R$ in universe $0$, every morphism

$$
t:\operatorname{Spec}R\to S,
$$

and every morphism $c:\mathrm{Over.mk}(t)\to P.A$, the following conjunction holds.

First, there exists a family

$$
b:\operatorname{Fin}(q^{P.g})\to
\mathrm{LB.Sec}\bigl(\mathrm{twistLB}(P.A,P.L,q,c)\bigr)
$$

such that $\mathrm{IsSecBasis}$ holds for $b$ with $N=\mathrm{twistLB}(P.A,P.L,q,c)$ and $m=q^{P.g}$.

Second, let $\rho_R:\mathrm{Over.mk}(\operatorname{Spec}(\mathrm{ResField}(R))\xrightarrow{\mathrm{residue}}\operatorname{Spec}R\xrightarrow{t}S)\to \mathrm{Over.mk}(t)$ be the over-morphism induced by the residue map of $R$, and let

$$
h_R=(\rho_R\triangleright P.A).\mathrm{left}.
$$

Let

$$
\varphi_c=\bigl((\mathrm{snd}_{\mathrm{Over.mk}(t),P.A}).\mathrm{left},
\ (\mathrm{translPt}_{P.A}(c)).\mathrm{left}\bigr)
$$

be the two maps from $(\mathrm{Over.mk}(t)\otimes P.A).\mathrm{left}$ to $P.A.\mathrm{left}$, and let

$$
\varepsilon_q=((q:\mathbb Z)-1,1).
$$

Then for every section

$$
\bar s:\mathrm{LB.Sec}\bigl(\mathrm{LB.LinComb}(P.L,\ k\mapsto h_R\mathbin{\gg}\varphi_c(k),\ \varepsilon_q)\bigr),
$$

there exists a section

$$
s:\mathrm{LB.Sec}\bigl(\mathrm{twistLB}(P.A,P.L,q,c)\bigr)
$$

such that

$$
\mathrm{IsPullSecLC}(P.L,\varphi_c,\varepsilon_q,h_R,s,\bar s)
$$

holds.

---

D7. `ReciprocityTheory.ChartRestriction.G.Out.CharPairSt`

This is a proposition with no declaration parameters. It asserts the following.

For every algebraically closed field $K$ in universe $0$, every $P:\mathrm{PolAV}(\operatorname{Spec}K)$, and every $N:\mathbb N$ such that the image of $N$ in $K$ is nonzero, let

$$
\chi:\{x:\mathrm{baseOver}(\operatorname{Spec}K)\to P.A\mid x^N=1\}\to
\Gamma((\mathrm{baseOver}(\operatorname{Spec}K)).\mathrm{left},\top)^\times
$$

be a character. Suppose that for all $N$-torsion points $x,y$,

$$
\chi(xy)=\chi(x)\chi(y).
$$

Then there exists a unique morphism

$$
b:\mathrm{baseOver}(\operatorname{Spec}K)\to P.A
$$

such that $b^N=1$ and, for every $N$-torsion point $x$,

$$
\mathrm{WeilIs}(P.A,P.L,N,x,b,\chi(x))
$$

holds. Here the integer parameter of `WeilIs` is $N$.

---

D8. `ReciprocityTheory.ChartRestriction.G.Out.SmoothDenseSt`

This is a proposition with no declaration parameters. It asserts the following.

For every algebraically closed field $K$ in universe $0$, every scheme $X$ in universe $0$, and every morphism

$$
f:X\to\operatorname{Spec}K,
$$

if $X$ is reduced and $f$ is locally of finite type, then the set

$$
\{\,x\in X\mid \exists U:X.\mathrm{Opens},\ x\in U\ \text{and}\ U.\iota\mathbin{\gg}f\ \text{is smooth}\,\}
$$

is dense in $X$. Here $U.\iota:U\to X$ is the open immersion.

---

D9. `ReciprocityTheory.ChartRestriction.G.Out.Laws2`

This is a structure in `Prop` with no parameters. Its fields, in order, are:

1. `secBaseChangeAny` of type `SecBaseChangeAnySt`, i.e. D1;
2. `secTwist` of type `SecTwistSt`, i.e. D6;
3. `charPair` of type `CharPairSt`, i.e. D7;
4. `smoothDense` of type `SmoothDenseSt`, i.e. D8.

Thus `Laws2` is the conjunction of the four propositions D1, D6, D7, and D8, packaged as a structure in `Prop`.
