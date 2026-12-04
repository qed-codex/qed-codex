---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/ExistsSmulMemOfFinrankEq.lean"
declarations: ["Formalism.HN.exists_smul_mem_of_finrank_eq", "Formalism.HN.real_saturation_property"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b88516e14b69929ceee7e347b4bb319e3339c74c29d59d80b0eb21386b4fe869", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 1, "verified": 2, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.HN`, with `Module` and `Submodule` opened, and it lies in a noncomputable section. There are no ambient variables or hypotheses shared by all declarations; each declaration introduces its own parameters. All type parameters are written with `Type*`, i.e. they may lie in arbitrary universes; none of the types in this module is required to lie specifically in `Type`. The module contains only three theorems. The reference notation `zl`, `Formalism.F.satur`, `Formalism.F.saturProps`, and `Formalism.F.discreteTopology_of_le` is used as in the reference material.

## D1. `Formalism.HN.exists_smul_mem_of_finrank_eq` (theorem)

Let `E` be an arbitrary type with an additive commutative group structure. Let `S` and `N` be submodules of `E` over `ℤ`. Assume that `S`, viewed as a `ℤ`-module, is finite, that `N ≤ S`, and that

$$
\operatorname{finrank}_{\mathbb Z}(S)=\operatorname{finrank}_{\mathbb Z}(N).
$$

Then for every $x\in S$, there exists a nonzero integer $a$ such that $a\cdot x\in N$.

The explicit parameters are `S`, `N`, the containment hypothesis `N ≤ S`, and the rank equality; the finiteness of `S` is an instance assumption. The conclusion introduces the point $x$.

Proof: Let $P$ be the preimage of $N$ under the inclusion $S\hookrightarrow E$. Using `Submodule.comapSubtypeEquivOfLe` with $N\le S$, one obtains $\operatorname{finrank}_{\mathbb Z}(P)=\operatorname{finrank}_{\mathbb Z}(N)$. The rank formula for quotients gives

$$
\operatorname{finrank}_{\mathbb Z}(S/P)+\operatorname{finrank}_{\mathbb Z}(P)
=
\operatorname{finrank}_{\mathbb Z}(S).
$$

Together with the assumed equality of ranks, this forces $\operatorname{finrank}_{\mathbb Z}(S/P)=0$. For $x\in S$, the class of $x$ in $S/P$ is therefore torsion: there is a nonzero integer $a$ with $a\cdot[x]=0$. Translating this back through the quotient says $a\cdot x\in P$, and by definition of $P$ this means $a\cdot x\in N$.

## D2. `Formalism.HN.satR_mem_zl` (theorem)

Let `R` be a ring, let `V` be an additive commutative group with an `R`-module structure, and let `E` be a normed additive commutative group with a real inner product space structure. No finite-dimensionality of `E` is assumed. Let $\rho:V\to E$ be an additive homomorphism, let $N$ be an `R`-submodule of `V`, and let $y\in E$. Then

$$
y\in \operatorname{zl}\rho N
\quad\Longleftrightarrow\quad
\exists x\in N,\ \rho(x)=y.
$$

The proof is definitional: membership in $\operatorname{zl}\rho N$ is exactly membership in the image of the underlying additive subgroup of $N$ under $\rho$, converted to an integer submodule. No earlier result is used.

## D3. `Formalism.HN.real_saturation_property` (theorem)

The declaration has type `SatR`. Unfolding it, the statement is as follows.

Let `R`, `V`, and `E` be arbitrary universe-polymorphic types, with `R` a ring, `V` an additive commutative group and an `R`-module, `E` a normed additive commutative group, a real inner product space, and finite-dimensional over `ℝ`. Let $\rho:V\to E$ be an additive homomorphism, and let $L,N$ be `R`-submodules of `V`. Assume `IsLat ρ L`, meaning that $\rho$ is injective on $L$ and `zl ρ L` has the discrete topology, and assume $N\le L$. Then there exists an `R`-submodule $N'$ of $V$ such that

$$
N\le N',\qquad N'\le L,\qquad
\operatorname{zl}\rho N'=\texttt{Formalism.F.satur}(\operatorname{zl}\rho L)(\operatorname{zl}\rho N).
$$

The theorem has no explicit arguments; all of the above is quantified inside `SatR`.

Proof: Unfold `SatR` and introduce the data and hypotheses. From `IsLat ρ L`, obtain injectivity of $\rho$ on $L$ and discreteness of `zl ρ L`. First show `zl ρ N ≤ zl ρ L`: if $y\in \operatorname{zl}\rho N$, then by D2 there is $x\in N$ with $\rho(x)=y$; since $N\le L$, also $x\in L$, hence $y\in\operatorname{zl}\rho L$.

Apply `Formalism.F.saturProps` to the integer submodules `zl ρ L` and `zl ρ N`, using the discreteness of `zl ρ L` and the containment just proved. Let

$$
S=\texttt{Formalism.F.satur}(\operatorname{zl}\rho L)(\operatorname{zl}\rho N).
$$

The relevant consequences used are that `zl ρ N ≤ S` and that

$$
\operatorname{finrank}_{\mathbb Z}(S)=\operatorname{finrank}_{\mathbb Z}(\operatorname{zl}\rho N).
$$

Since $S\le \operatorname{zl}\rho L$ by definition of `Formalism.F.satur`, apply `Formalism.F.discreteTopology_of_le` to obtain that $S$ is discrete. Then apply D1 to the integer submodules $S$ and `zl ρ N`, using the containment `zl ρ N ≤ S` and the rank equality above. Thus, for every $y\in S$, there is a nonzero integer $a$ with $a\cdot y\in \operatorname{zl}\rho N$.

Now define

$$
N'=\{x\in V\mid x\in L\ \text{and}\ \rho(x)\in S\}.
$$

This is an `R`-submodule of $V$: closure under addition and zero follows from the submodule structures of $L$ and $S$ and additivity of $\rho$. For closure under an `R`-scalar $c$, take $x\in L$ with $\rho(x)\in S$. Then $c x\in L$, so $\rho(c x)\in \operatorname{zl}\rho L$. To see $\rho(c x)\in S$, use the description of $S$ as the intersection of `zl ρ L` with the real span of `zl ρ N` restricted to `ℤ`. Since $\rho(x)\in S$, D1 gives a nonzero integer $a$ with $a\cdot \rho(x)\in \operatorname{zl}\rho N$. By D2, choose $n\in N$ with $\rho(n)=a\cdot \rho(x)$. Since $n\in L$ and $a\cdot x\in L$, injectivity of $\rho$ on $L$ gives $n=a\cdot x$, hence $a\cdot x\in N$. Therefore $a\cdot(c x)=c\cdot(a x)\in N$. Applying $\rho$ and D2 shows $a\cdot \rho(c x)\in \operatorname{zl}\rho N$. Hence $(a:\mathbb R)\cdot \rho(c x)$ lies in the real span of `zl ρ N`; multiplying by the nonzero scalar $a^{-1}$ shows $\rho(c x)$ lies in that span. Together with $\rho(c x)\in \operatorname{zl}\rho L$, this gives $\rho(c x)\in S$. Thus $N'$ is an `R`-submodule.

The containments are immediate: if $x\in N$, then $x\in L$ and $\rho(x)\in \operatorname{zl}\rho N\le S$, so $x\in N'$; and by definition every element of $N'$ lies in $L$.

Finally prove

$$
\operatorname{zl}\rho N'=S.
$$

If $y\in \operatorname{zl}\rho N'$, D2 gives $x\in N'$ with $\rho(x)=y$. Since $x\in N'$, we have $\rho(x)\in S$, so $y\in S$. Conversely, if $y\in S$, then $y\in \operatorname{zl}\rho L$ because $S\le \operatorname{zl}\rho L$. By D2, choose $x\in L$ with $\rho(x)=y$. Since $y\in S$, the defining condition for $N'$ gives $x\in N'$, hence $y=\rho(x)\in \operatorname{zl}\rho N'$. Thus the desired equality holds, completing the proof of `SatR`.
