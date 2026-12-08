---
module: "src/Formalism/SuccessiveMinima/StatementNP.lean"
declarations: ["Formalism.FN.ConvOn", "Formalism.FN.evalS"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "fcffacb688eece7cbbdfc3bed82b9c0db0f8b380ec31050758c27aa1d52b7757", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 6, "verified": 2, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.FN`. It is a noncomputable section; all declarations below are noncomputable definitions. The module opens the `Filter` and `Topology` namespaces, so filter/topology notation is available, but no new notation is introduced.

For D1–D4 there is one ambient implicit type variable: a type `K` in `Type*`, i.e. universe-polymorphic, equipped with a `NormedField` structure. The norm on `K` is written `‖·‖`. The parameters `a : ℕ → K`, `r : ℝ`, and `x : K` are explicit where they occur.

D5–D8 are nullary definitions whose values are propositions. Their quantified field types are required to lie in `Type` (Type 0), not in an arbitrary universe. In each such proposition, the field type and typeclass arguments are implicit in the quantifier, while the sequence and real-radius arguments are explicit.

D1. `Formalism.FN.ConvOn`

For implicit `K` with `[NormedField K]`, `ConvOn` takes explicit parameters `a : ℕ → K` and `r : ℝ` and defines `ConvOn a r` to be the proposition that the real sequence

$$
k \mapsto \|a_k\|\, r^k
$$

tends to $0$ as $k \to \infty$ along the at-infinity filter on $\mathbb{N}$, in the usual topology on $\mathbb{R}$. There is no assumption that $r>0$, and no further convergence assumption.

D2. `Formalism.FN.gNorm`

For implicit `K` with `[NormedField K]`, `gNorm` takes explicit parameters `a : ℕ → K` and `r : ℝ` and returns the real number

$$
\operatorname{gNorm}(a,r) = \sup_{k\in\mathbb{N}} \|a_k\|\, r^k,
$$

the indexed supremum over all natural $k$. It is real-valued and has no additional hypotheses.

D3. `Formalism.FN.wdeg`

For implicit `K` with `[NormedField K]`, `wdeg` takes explicit parameters `a : ℕ → K` and `r : ℝ` and returns a natural number. It is the supremum in $\mathbb{N}$ of the set of indices

$$
\{\, k\in\mathbb{N} \mid \|a_k\|\, r^k = \operatorname{gNorm}(a,r) \,\}.
$$

Thus it records the supremum of the natural indices at which the term $\|a_k\| r^k$ attains the supremum `gNorm a r`. No hypotheses are imposed.

D4. `Formalism.FN.evalS`

For implicit `K` with `[NormedField K]`, `evalS` takes explicit parameters `a : ℕ → K` and `x : K` and returns an element of `K`, defined as the topological sum

$$
\operatorname{evalS}(a,x) = \sum_{k=0}^{\infty} a_k x^k
$$

over $k\in\mathbb{N}$, evaluated in `K`. There is no convergence hypothesis built into the definition.

D5. `Formalism.FN.NewtonSlope`

`NewtonSlope` is a definition of a proposition. It asserts: for every type `K` in `Type` with a `NontriviallyNormedField` structure and an `IsUltrametricDist` structure, for every sequence `a : ℕ → K` and every pair of real numbers $r_1,r_2$, if

$$
0<r_1,\qquad r_1<r_2,\qquad \operatorname{ConvOn}(a,r_2),\qquad a\neq 0,
$$

where $a\neq 0$ means the sequence is not identically zero, then

$$
\operatorname{gNorm}(a,r_1)\left(\frac{r_2}{r_1}\right)^{\operatorname{wdeg}(a,r_1)}
\le \operatorname{gNorm}(a,r_2).
$$

The exponent is a natural-number power. There is no completeness hypothesis. This is a definition of a proposition, not a proof of it.

D6. `Formalism.FN.Strassmann`

`Strassmann` is a definition of a proposition. It asserts: for every type `K` in `Type` with a `NontriviallyNormedField` structure, a `CompleteSpace` structure, and an `IsUltrametricDist` structure, for every sequence `a : ℕ → K` and every real $r$, if

$$
0<r,\qquad \operatorname{ConvOn}(a,r),\qquad a\neq 0,
$$

then for every finite set $s$ of elements of `K`, if every $x\in s$ satisfies

$$
\|x\|\le r \quad\text{and}\quad \operatorname{evalS}(a,x)=0,
$$

then

$$
|s| \le \operatorname{wdeg}(a,r).
$$

Here $|s|$ is the cardinality of the finite set. This is a definition of a proposition, not a proof of it.

D7. `Formalism.FN.WeierstrassPrep`

`WeierstrassPrep` is a definition of a proposition. It asserts: for every type `K` in `Type` with a `NontriviallyNormedField` structure, a `CompleteSpace` structure, and an `IsUltrametricDist` structure, for every sequence `a : ℕ → K` and every real $r$, if

$$
0<r,\qquad \operatorname{ConvOn}(a,r),\qquad a\neq 0,
$$

then there exists a univariate polynomial $P$ over `K` such that:
1. $P$ is monic;
2. the natural degree of $P$ equals $\operatorname{wdeg}(a,r)$;
3. for every natural number $j$,

$$
\|P_j\|\, r^j \le r^{\operatorname{wdeg}(a,r)},
$$

where $P_j$ is the coefficient of $X^j$ in $P$.

Moreover, there exists a sequence `b : ℕ → K` such that:
4. $\operatorname{ConvOn}(b,r)$;
5. for every $x\in K$ with $\|x\|\le r$,

$$
\operatorname{evalS}(a,x) = P(x)\,\operatorname{evalS}(b,x)
$$

and

$$
\|\operatorname{evalS}(b,x)\|
=
\frac{\operatorname{gNorm}(a,r)}{r^{\operatorname{wdeg}(a,r)}}.
$$

Here $P(x)$ denotes polynomial evaluation. This is a definition of a proposition, not a proof of it.

D8. `Formalism.FN.ZeroFormula`

`ZeroFormula` is a definition of a proposition. It asserts: for every pair of types `K` and `L`, both in `Type`, with the following assumptions in order:
- `K` has a `NontriviallyNormedField` structure, a `CompleteSpace` structure, and an `IsUltrametricDist` structure;
- `L` has a `NormedField` structure and an `IsUltrametricDist` structure;
- `L` is a `NormedAlgebra` over `K`;
- `L` is algebraically closed, `IsAlgClosed`,

for every sequence `a : ℕ → K` and every real $r$, if

$$
0<r,\qquad \operatorname{ConvOn}(a,r),\qquad a\neq 0,
$$

then there exists a multiset $Z$ of elements of `L` such that:
1. the cardinality of $Z$ equals $\operatorname{wdeg}(a,r)$;
2. every $\zeta\in Z$ satisfies $\|\zeta\|\le r$;
3. for every $x\in K$ with $\|x\|\le r$,

$$
\|\operatorname{evalS}(a,x)\|
=
\frac{\operatorname{gNorm}(a,r)}{r^{\operatorname{wdeg}(a,r)}}
\cdot
\prod_{\zeta\in Z} \|\operatorname{algebraMap}(x)-\zeta\|.
$$

The product is the multiset product, so multiplicities in $Z$ count. The norm on the left is the norm on `K`; on the right, the norms and subtraction are in `L`, and $\operatorname{algebraMap}(x)$ is the image of $x$ in `L`. This is a definition of a proposition, not a proof of it.
