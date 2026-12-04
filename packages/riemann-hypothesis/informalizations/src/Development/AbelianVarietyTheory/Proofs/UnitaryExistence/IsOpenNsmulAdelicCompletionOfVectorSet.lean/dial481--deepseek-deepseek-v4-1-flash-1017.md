---
module: "src/Development/AbelianVarietyTheory/Proofs/UnitaryExistence/IsOpenNsmulAdelicCompletionOfVectorSet.lean"
declarations: ["GlobalTheory.AdLat.OpenLat.isOpen_integral", "GlobalTheory.AdLat.OpenLat.exists_nsmul_adele", "GlobalTheory.AdLat.OpenLat.nsmul_integral_mem_nhds", "GlobalTheory.AdLat.OpenLat.exists_denom"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e4b92055e75b00b02ee073f5dcb2c32a2202ea6846c8f5d2679adf1a0a8ec261", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 4, "wrong": 1}
---

# Setting

This module is in the namespace `GlobalTheory.AdLat.OpenLat`. It opens `NumberField`, `IsDedekindDomain`, and `GlobalTheory.AdLat`, and uses the scoped notations `TensorProduct`, `Topology`, and `Matrix`.

For D1–D3, the ambient variable is $F : \mathrm{Type}$ with `[Field F]` and `[NumberField F]`. For D4, the ambient variables include `{E : Type}` with `[Field E]`, `[NumberField E]`, `[Algebra F E]`, and `{n : ℕ}`, but D4 explicitly omits `[Algebra F E]`. D5 has its own explicit binders $F,E : \mathrm{Type}$ with `[Field F]`, `[NumberField F]`, `[Field E]`, `[NumberField E]`, and `[Algebra F E]`.

All type variables $F$ and $E$ lie in `Type`, not in a higher universe. The notation $\mathcal O_F$ means `𝓞 F`, the ring of integers of $F$. The finite adele ring is `FiniteAdeleRing (𝓞 F) F`. The abbreviation `RA F E` is $\mathrm{FiniteAdeleRing}(\mathcal O_F,F)\otimes_F E$. The reference definitions `hat F` and `hat1 F` are used in D5. No declaration in this module is marked noncomputable; the proof of D5 uses classical reasoning locally.

# D1. `GlobalTheory.AdLat.OpenLat.isOpen_integral`

Let $F$ be a type in `Type` with `[Field F]` and `[NumberField F]`. The set

$$
\left\{\, a \in \mathrm{FiniteAdeleRing}(\mathcal O_F,F)
\;\middle|\;
\forall v,\ a(v)\in v.\mathrm{adicCompletionIntegers}(F)
\,\right\}
$$

is open, where $v$ ranges over the height-one primes of $\mathcal O_F$.

The proof invokes the reference theorem `GlobalTheory.IntegralOpen.isOpen_integral`. The tactic block only tries several exact/apply forms of that same reference result.

# D2. `GlobalTheory.AdLat.OpenLat.exists_nsmul_adele`

Let $F$ be a type in `Type` with `[Field F]` and `[NumberField F]`. Let $U$ be a subset of $\mathrm{FiniteAdeleRing}(\mathcal O_F,F)$. If $U$ is a neighborhood of $0$, i.e. $U\in \mathcal N(0)$, then there exists $N:\mathbb N$ such that $0<N$ and for every finite adele $a$ satisfying

$$
\forall v,\ a(v)\in v.\mathrm{adicCompletionIntegers}(F),
$$

one has $N\cdot a\in U$, where the scalar multiplication is the natural scalar multiplication on the additive group of finite adeles.

The proof is exactly the reference theorem `GlobalTheory.LocalNormBound.main`, applied to $U$ and the hypothesis that $U$ is a neighborhood of $0$.

# D3. `GlobalTheory.AdLat.OpenLat.nsmul_integral_mem_nhds`

Let $F$ be a type in `Type` with `[Field F]` and `[NumberField F]`. Let $M:\mathbb N$ and assume $0<M$. Then the set

$$
\left\{\, c\in \mathrm{FiniteAdeleRing}(\mathcal O_F,F)
\;\middle|\;
\exists a,\ 
\bigl(\forall v,\ a(v)\in v.\mathrm{adicCompletionIntegers}(F)\bigr)
\land c=M\cdot a
\,\right\}
$$

belongs to the neighborhood filter of $0$.

The proof is exactly the reference theorem `GlobalTheory.IntegralNeighbourhoodZero.nsmul_integral_mem_nhds_zero`, applied to $M$ and $0<M$.

# D4. `GlobalTheory.AdLat.OpenLat.exists_denom`

Let $E$ be a type in `Type` with `[Field E]` and `[NumberField E]`. Let $n:\mathbb N$. Let

$$
L \le E^n
$$

be a submodule over $\mathcal O_E$, i.e. a term of type `Submodule (𝓞 E) (Fin n → E)`. Assume that the $E$-linear span of the underlying set of $L$ is the whole module $E^n$:

$$
\operatorname{span}_E(L)=E^n.
$$

Then for every $x\in E^n$, there exists $d:\mathbb N$ such that $0<d$ and $d\cdot x\in L$, where the scalar multiplication is the natural scalar multiplication on $E^n$.

The proof is exactly the reference theorem `GlobalTheory.NatMulMemUnitaryExistence.target`, applied to $L$, the span hypothesis, and $x$. The omitted `[Algebra F E]` assumption is not used.

# D5. `GlobalTheory.AdLat.OpenLat.isOpen_nsmul_hat`

For all types $F,E$ in `Type` with `[Field F]`, `[NumberField F]`, `[Field E]`, `[NumberField E]`, and `[Algebra F E]`, for every $n:\mathbb N$ and every $\mathcal O_E$-submodule

$$
L \le E^n,
$$

if the $E$-linear span of $L$ is all of $E^n$, then, after equipping

$$
R=\mathrm{RA}(F,E)=\mathrm{FiniteAdeleRing}(\mathcal O_F,F)\otimes_F E
$$

with the module topology over $\mathrm{FiniteAdeleRing}(\mathcal O_F,F)$, the following two statements hold.

1. For every $N:\mathbb N$ with $0<N$, the set

$$
\left\{\, z\in R^n
\;\middle|\;
\exists y\in \mathrm{hat}(F,L),\ z=N\cdot y
\,\right\}
$$

is open in the product topology on $R^n$.

2. For every neighborhood $W$ of $0$ in $R$, there exists $N:\mathbb N$ with $0<N$ such that for every

$$
y\in \mathrm{hat1}\!\left(F,\ \operatorname{im}\bigl(\mathcal O_E\to E\bigr)\right),
$$

one has $N\cdot y\in W$. Here $\operatorname{im}(\mathcal O_E\to E)$ is the range of the algebra map $\mathcal O_E\to E$.

The proof proceeds as follows. It first installs the module topology on $R$ and records that $R$ is a topological additive group with continuous scalar multiplication by the finite adele ring.

For the first assertion, fix $N>0$ and let $S$ be the image of the additive subgroup `hat F L` under multiplication by $N$. The displayed set is exactly $S$. Since $S$ is an additive subgroup, it suffices to show that $S$ is a neighborhood of $0$, because an additive subgroup that is a neighborhood of $0$ is open. Choose a finite $F$-basis $b$ of $E$, and let $B$ be the induced basis of $R$ over the finite adele ring. For each coordinate $i$ and each basis vector $b_k$, apply D4 to obtain a positive natural number $d_{i,k}$ such that

$$
d_{i,k}\cdot (e_i b_k)\in L,
$$

where $e_i b_k$ is the vector with $b_k$ in the $i$-th coordinate and zero elsewhere. By D3, the condition that each $B$-coordinate of $z_i$ is $(N d_{i,k})$ times an integral adele is a neighborhood of $0$ in $R^n$. For $z$ in this neighborhood, choose integral adeles $a_{i,k}$ realizing those coordinates. Then the sum of the generators

$$
a_{i,k}\otimes \bigl(d_{i,k}\cdot e_i b_k\bigr)
$$

lies in `hat F L`, and the resulting vector $y$ satisfies $z=N\cdot y$. Thus $S$ contains a neighborhood of $0$, so $S$ is open.

For the second assertion, let $w$ be a finite $\mathbb Z$-basis of $\mathcal O_E$. Define a continuous map

$$
\varphi(c)=\sum_k c_k\cdot \bigl(1\otimes w_k\bigr)
$$

from families $c$ indexed by this basis into $R$. Since $W$ is a neighborhood of $0$, the preimage $\varphi^{-1}(W)$ is a neighborhood of $0$ in the product of finite adele rings. From the product-neighborhood description, one obtains coordinate neighborhoods $t_k$ of $0$ such that if every $c_k$ lies in $t_k$, then $\varphi(c)\in W$. The basis index is finite, so the intersection of the $t_k$ is again a neighborhood of $0$. Apply D2 to this intersection to obtain $N>0$ such that $N\cdot a\in t_k$ for every integral adele $a$ and every $k$.

Now take $y\in \mathrm{hat1}(F,\operatorname{im}(\mathcal O_E\to E))$. By induction on the additive closure defining `hat1`, one writes $y=\varphi(c)$ where every $c_k$ is an integral adele. This uses the $\mathbb Z$-basis $w$ to expand an algebraic integer as a finite integer combination of the $w_k$. Then

$$
N\cdot y=\varphi(N\cdot c).
$$

Since each $N\cdot c_k$ lies in $t_k$, the product-neighborhood condition gives $N\cdot y\in W$. This proves the second assertion.
