---
module: "src/Formalism/LatticeLocalGlobal/Statement.lean"
declarations: ["Formalism.LatticeLocalGlobalTheory.locAt", "Formalism.LatticeLocalGlobalTheory.PrincipalDatumIdentity"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "612d02c39810c0ac9a217ac29ebbce8607c31e080748ec0abac0d7ebcd66f105", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 9, "verified": 2, "wrong": 2}
---

# Setting

The module is a `noncomputable section` inside the namespace `Formalism.LatticeLocalGlobalTheory`, and it opens the namespace `IsDedekindDomain`. There are no ambient variables or assumptions outside the individual declarations. Every type variable occurring in the declarations is a Lean type in `Type` (universe 0), including types introduced inside existential quantifiers. The declarations D1–D5, D7–D9, and D11–D13 are definitions of propositions; D6 and D10 are definitions of functions. No theorem or instance declarations occur. The whole section is noncomputable.

---

## D1. `Formalism.LatticeLocalGlobalTheory.UniqueForm`

This declaration has no declaration-level parameters. It defines the proposition asserting the following.

For all types $k,K,E,\iota$, assume $k$ and $K$ are fields, $K$ is a $k$-algebra, $E$ is an abelian group and a $K$-module and a $k$-module, the $k$-scalar action is compatible with the $K$-scalar action via the algebra map $k\to K$, and $E$ is finite-dimensional over $K$.

Let $\psi:\iota\to \operatorname{Hom}_K(E,K)$ be a family of $K$-linear functionals. Assume the nondegeneracy condition: for every $v\in E$, if $\psi_i(v)=0$ for all $i$, then $v=0$.

Then for every $k$-submodule $W\subseteq E$, if

$$
\dim_k W = \dim_K E
$$

and for every $v\in W$ and every $i$,

$$
\psi_i(v)\in \operatorname{range}(\operatorname{algebraMap}:k\to K),
$$

then, as subsets of $E$,

$$
W=\{\,v\in E\mid \forall i,\ \psi_i(v)\in \operatorname{range}(\operatorname{algebraMap}:k\to K)\,\}.
$$

---

## D2. `Formalism.LatticeLocalGlobalTheory.UniqueFormTwo`

This declaration has no declaration-level parameters. It defines the proposition asserting the following.

For all types $k,K,E,\iota$, with the same field, algebra, module, scalar-tower, and finite-dimensionality assumptions as in D1, let $\psi:\iota\to \operatorname{Hom}_K(E,K)$ satisfy the same nondegeneracy condition: for every $v\in E$, if $\psi_i(v)=0$ for all $i$, then $v=0$.

Then for any two $k$-submodules $W_1,W_2\subseteq E$, if

$$
\dim_k W_1=\dim_K E,\qquad \dim_k W_2=\dim_K E,
$$

and if for every $v\in W_1$ and every $i$,

$$
\psi_i(v)\in \operatorname{range}(\operatorname{algebraMap}:k\to K),
$$

and for every $v\in W_2$ and every $i$,

$$
\psi_i(v)\in \operatorname{range}(\operatorname{algebraMap}:k\to K),
$$

then $W_1=W_2$.

---

## D3. `Formalism.LatticeLocalGlobalTheory.OneRationalStructure`

This declaration has no declaration-level parameters. It defines the proposition asserting the following.

For all types $k,K,E,\iota,T$, assume $k$ and $K$ are fields, $K$ is a $k$-algebra, $E$ is an abelian group and a $K$-module and a $k$-module, the scalar actions form a tower $k\to K\to E$, and $E$ is finite-dimensional over $K$.

Let $Z:T\to \text{Type}$ be a family of types such that for every $\mu\in T$, $Z_\mu$ is an abelian group, a $K$-module, and a $k$-module, with scalar tower $k\to K\to Z_\mu$.

Let $\psi:\iota\to \operatorname{Hom}_K(E,K)$ be a family of $K$-linear functionals satisfying: for every $v\in E$, if $\psi_i(v)=0$ for all $i$, then $v=0$.

Now let

- $io_\mu:Z_\mu\to_K E$ be a $K$-linear map for each $\mu$,
- $FinalFormK_\mu\subseteq Z_\mu$ be a $k$-submodule for each $\mu$,
- $c:T\to k$,
- $vv_{\mu}:\iota\to Z_\mu\to K$.

Assume the following hypotheses, in order:

1. For every $\mu$, $io_\mu$ is bijective.
2. For every $\mu$,

$$
\dim_k(FinalFormK_\mu)=\dim_K(Z_\mu).
$$

3. For every $\mu$, $c_\mu\neq 0$.
4. For every $\mu$, every $F\in FinalFormK_\mu$, and every $i$,

$$
vv_{\mu,i}(F)\in \operatorname{range}(\operatorname{algebraMap}:k\to K).
$$

5. For every $\mu$, every $F\in FinalFormK_\mu$, and every $i$,

$$
\psi_i(io_\mu(F))
=
(\operatorname{algebraMap}(c_\mu))^{-1}\cdot vv_{\mu,i}(F),
$$

where the inverse is taken in $K$.

Then for all $\mu,\mu'\in T$, the images of the $k$-submodules $FinalFormK_\mu$ and $FinalFormK_{\mu'}$ under the $k$-linear maps obtained by restricting $io_\mu$ and $io_{\mu'}$ to $k$-scalars are equal as $k$-submodules of $E$:

$$
(FinalFormK_\mu).\mathrm{map}(io_\mu|_k)
=
(FinalFormK_{\mu'}).\mathrm{map}(io_{\mu'}|_k).
$$

---

## D4. `Formalism.LatticeLocalGlobalTheory.IntegralOfLocalUnits`

This declaration has no declaration-level parameters. It defines the proposition asserting the following.

Let $R$ be a commutative ring and a Dedekind domain, let $L$ be a field, let $L$ be an $R$-algebra, and let $L$ be the fraction field of $R$. Let $x\in L$, and let

$$
\zeta,y:\operatorname{HeightOneSpectrum}(R)\to L
$$

be functions on the height-one spectrum of $R$.

Assume:

1. For every height-one prime $w$,

$$
w.\mathrm{valuation}_L(\zeta_w)=1.
$$

2. For every height-one prime $w$,

$$
w.\mathrm{valuation}_L(y_w)\le 1.
$$

3. For every height-one prime $w$,

$$
\zeta_w\cdot x=y_w.
$$

Then $x$ lies in the image of the algebra map $R\to L$:

$$
x\in \operatorname{range}(\operatorname{algebraMap}:R\to L).
$$

---

## D5. `Formalism.LatticeLocalGlobalTheory.OneMapIntegral`

This declaration has no declaration-level parameters. It defines the proposition asserting the following.

Let $R$ be a commutative ring and a Dedekind domain, let $L$ be a field, let $L$ be an $R$-algebra, and let $L$ be the fraction field of $R$. Let $V$ and $EE$ each be an abelian group, an $L$-module, and an $R$-module, with scalar tower $R\to L\to V$ and $R\to L\to EE$.

Let $N\subseteq V$ and $RR\subseteq EE$ be $R$-submodules. Let

$$
B:V\times EE\to L
$$

be an $L$-bilinear form, equivalently an $L$-linear map $V\to \operatorname{Hom}_L(EE,L)$. Let

$$
\zeta:\operatorname{HeightOneSpectrum}(R)\to L
$$

and

$$
P:\operatorname{HeightOneSpectrum}(R)\to V\to EE\to L.
$$

Assume:

1. For every height-one prime $w$,

$$
w.\mathrm{valuation}_L(\zeta_w)=1.
$$

2. For every height-one prime $w$, every $\varphi\in N$, and every $F\in RR$,

$$
w.\mathrm{valuation}_L(P_w(\varphi,F))\le 1.
$$

3. For every height-one prime $w$, every $\varphi$, and every $F$,

$$
\zeta_w\cdot B(\varphi,F)=P_w(\varphi,F).
$$

Then there exists an $R$-linear map

$$
\beta:N\to \operatorname{Hom}_R(RR,R),
$$

equivalently an $R$-bilinear map $N\times RR\to R$, such that for every $\varphi\in N$ and $F\in RR$,

$$
\operatorname{algebraMap}_{R\to L}(\beta(\varphi,F))
=
B(\varphi,F),
$$

where $\varphi$ and $F$ are coerced to $V$ and $EE$, respectively.

---

## D6. `Formalism.LatticeLocalGlobalTheory.locAt`

The implicit parameters are $R$ and $EE$, both in `Type`, with assumptions that $R$ is a commutative ring, $R$ is a Dedekind domain, $EE$ is an abelian group, and $EE$ is an $R$-module. The explicit parameters are a height-one prime $w$ of $R$ and an $R$-submodule $M\subseteq EE$.

The definition returns the subset of $EE$

$$
\operatorname{locAt}(w,M)
=
\{\,x\in EE\mid \exists s\in R,\ s\notin w.\mathrm{asIdeal}\ \text{and}\ s\cdot x\in M\,\}.
$$

Here $s\cdot x$ is the $R$-scalar action on $EE$.

---

## D7. `Formalism.LatticeLocalGlobalTheory.LatticeLocalGlobal`

This declaration has no declaration-level parameters. It defines the proposition asserting the following.

Let $R$ be a commutative ring and a Dedekind domain, let $L$ be a field, let $L$ be an $R$-algebra, and let $L$ be the fraction field of $R$. Let $EE$ be an abelian group, an $L$-module, and an $R$-module, with scalar tower $R\to L\to EE$.

Let $\Lambda_0\subseteq EE$ be an $R$-submodule, let

$$
\Lambda:\operatorname{HeightOneSpectrum}(R)\to \operatorname{Submodule}_R(EE),
$$

and let $S$ be a finite set of height-one primes of $R$.

Assume:

1. $\Lambda_0$ is finitely generated.
2. The $L$-span of $\Lambda_0$ is all of $EE$:

$$
\operatorname{span}_L(\Lambda_0)=EE.
$$

3. For every height-one prime $w$, every $s\in R$ with $s\notin w.\mathrm{asIdeal}$, and every $x\in EE$, if $s\cdot x\in \Lambda_w$, then $x\in \Lambda_w$.
4. For every height-one prime $w\notin S$,

$$
\Lambda_w=\operatorname{locAt}(w,\Lambda_0)
$$

as subsets of $EE$.
5. For every $w\in S$, there exists $a\in R$ with $a\neq 0$ such that

$$
a\cdot \operatorname{locAt}(w,\Lambda_0)\subseteq \Lambda_w
$$

and

$$
a\cdot \Lambda_w\subseteq \operatorname{locAt}(w,\Lambda_0).
$$

Then the intersection

$$
\Lambda_\infty=\bigcap_{w}\Lambda_w
$$

is finitely generated, its $L$-span is all of $EE$, and for every height-one prime $w$,

$$
\operatorname{locAt}(w,\Lambda_\infty)=\Lambda_w
$$

as subsets of $EE$.

---

## D8. `Formalism.LatticeLocalGlobalTheory.GaussSumUnit`

This declaration has no declaration-level parameters. It defines the proposition asserting the following.

Let $R$ be a commutative ring and a Dedekind domain, let $L$ be a field, let $L$ be an $R$-algebra, and let $L$ be the fraction field of $R$. Let $\mathbb F$ be a finite field. Let

$$
\chi:\mathbb F\to L
$$

be a multiplicative character and let

$$
\psi:\mathbb F\to L
$$

be an additive character. Assume:

1. $\chi\neq 1$, where $1$ is the trivial multiplicative character.
2. $\psi$ is primitive.
3. For every height-one prime $w$ of $R$,

$$
\operatorname{card}(\mathbb F)\notin w.\mathrm{asIdeal}.
$$

Then for every height-one prime $w$,

$$
w.\mathrm{valuation}_L(\operatorname{gaussSum}(\chi,\psi))=1.
$$

---

## D9. `Formalism.LatticeLocalGlobalTheory.UnitProduct`

This declaration has no declaration-level parameters. It defines the proposition asserting the following.

Let $R$ be a commutative ring and a Dedekind domain, let $L$ be a field, let $L$ be an $R$-algebra, and let $L$ be the fraction field of $R$. Let $w$ be a height-one prime of $R$. Let

$$
\text{roots},\ \text{gs},\ \text{others}
$$

be lists of elements of $L$, and let

$$
\text{qs}:\operatorname{List}(R\times\mathbb Z)
$$

be a list of pairs consisting of an element of $R$ and an integer.

Assume:

1. Every $z\in \text{roots}$ is a root of unity: there exists $n\in\mathbb N$ with $0<n$ and $z^n=1$.
2. Every $g\in \text{gs}$ is a Gauss sum: there exist a finite field $\mathbb F$, a multiplicative character $\chi:\mathbb F\to L$, and an additive character $\psi:\mathbb F\to L$ such that $\chi\neq 1$, $\psi$ is primitive,

$$
\operatorname{card}(\mathbb F)\notin w.\mathrm{asIdeal},
$$

and

$$
g=\operatorname{gaussSum}(\chi,\psi).
$$

3. For every pair $p=(r,n)\in \text{qs}$, the first component satisfies

$$
r\notin w.\mathrm{asIdeal}.
$$

4. For every $c\in \text{others}$,

$$
w.\mathrm{valuation}_L(c)=1.
$$

Then

$$
w.\mathrm{valuation}_L\left(
\prod \text{roots}\cdot \prod \text{gs}\cdot
\prod_{(r,n)\in \text{qs}} \operatorname{algebraMap}(r)^n\cdot
\prod \text{others}
\right)=1.
$$

Here the products are taken over the corresponding lists, and $n\in\mathbb Z$ is the integer exponent in the pair.

---

## D10. `Formalism.LatticeLocalGlobalTheory.gram`

The implicit parameters are $K,M,n$, all in `Type`, with assumptions that $K$ is a commutative ring with a star structure, $M$ is an abelian group, and $M$ is a $K$-module. The explicit parameters are a map

$$
B:M\to \operatorname{Hom}_K(M,K)
$$

which is star-linear in the first variable and linear in the second, and a family $v:n\to M$.

The definition returns the $n\times n$ matrix over $K$ whose $(i,j)$-entry is

$$
B(v_i)(v_j).
$$

Thus

$$
\operatorname{gram}(B,v)_{i,j}=B(v_i,v_j).
$$

No finiteness of $n$ is assumed.

---

## D11. `Formalism.LatticeLocalGlobalTheory.GramChange`

This declaration has no declaration-level parameters. It defines the proposition asserting the following.

Let $K$ be a commutative ring with a star structure, let $M$ be a $K$-module, and let $n$ be a finite type with decidable equality. Let

$$
B:M\to \operatorname{Hom}_K(M,K)
$$

be star-linear in the first variable and linear in the second. Let $v:n\to M$ be a family and let $g$ be an $n\times n$ matrix over $K$.

Define the new family

$$
v'_j=\sum_i g_{i,j} v_i.
$$

Then

$$
\operatorname{gram}(B,v')
=
g^{\dagger}\operatorname{gram}(B,v)g,
$$

where $g^{\dagger}$ is the conjugate transpose of $g$, and

$$
\det(\operatorname{gram}(B,v'))
=
\operatorname{star}(\det g)\cdot \det g\cdot \det(\operatorname{gram}(B,v)).
$$

---

## D12. `Formalism.LatticeLocalGlobalTheory.DualGram`

This declaration has no declaration-level parameters. It defines the proposition asserting the following.

Let $K$ be a field with a star structure, let $M$ be a $K$-vector space, and let $n$ be a finite type with decidable equality. Let

$$
B:M\to \operatorname{Hom}_K(M,K)
$$

be star-linear in the first variable and linear in the second. Assume $B$ is Hermitian:

$$
\operatorname{star}(B(x,y))=B(y,x)
$$

for all $x,y\in M$.

Let $v$ be a $K$-basis of $M$ indexed by $n$, and let $w:n\to M$ be another family. Assume that for all $i,j$,

$$
B(w_i,v_j)=
\begin{cases}
1,& i=j,\\
0,& i\neq j.
\end{cases}
$$

Then

$$
\operatorname{gram}(B,w)=\operatorname{gram}(B,v)^{-1},
$$

and

$$
\det(\operatorname{gram}(B,w))\cdot \det(\operatorname{gram}(B,v))=1.
$$

---

## D13. `Formalism.LatticeLocalGlobalTheory.PrincipalDatumIdentity`

This declaration has no declaration-level parameters. It defines the proposition asserting the following.

Let $\Gamma$ be a commutative group and let $J$ be a finite type. Let

$$
ww,wwb,ll:J\to \Gamma,\qquad e:J\to\mathbb Z,
$$

and let

$$
c,cb,Nc,sd,ddEK,A0,A0b,ddE,xi0\in \Gamma.
$$

Assume, in order:

1. For every $j\in J$,

$$
ll_j=ww_j\cdot wwb_j.
$$

2.

$$
ddEK=\prod_{j\in J} ll_j^{e_j}.
$$

3.

$$
A0=\prod_{j\in J} ww_j^{-e_j}.
$$

4.

$$
A0b=\prod_{j\in J} wwb_j^{-e_j}.
$$

5.

$$
c\cdot cb=Nc.
$$

6.

$$
ddE=ddEK\cdot sd.
$$

7.

$$
xi0=Nc^{-1}\cdot sd^{-1}.
$$

Then

$$
xi0\cdot (c\cdot A0)\cdot (cb\cdot A0b)\cdot ddE=1.
$$

All powers are integer powers in the commutative group $\Gamma$, and the products are finite products over $J$.
