---
module: "src/Development/AbelianVarietyTheory/Proofs/UnitaryExistence/ImportsTer.lean"
declarations: ["GlobalTheory.LocalNormBound.main"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "18901312f57c34377246722f094bebca5b8a86be352998da0370900891664859", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 1, "verified": 1, "wrong": 0}
---

# Setting

The module declares the namespace `GlobalTheory.LocalNormBound` and opens `IsDedekindDomain`, `NumberField`, `Filter`, and `Topology`. There are no global variables or section variables; every type parameter is introduced in the statements below. Both declarations are theorems, not definitions, structures, classes, or instances. The proof of the second theorem uses classical logic locally, but no noncomputable definition is introduced.

For a number field $F$, let $\mathcal O_F$ denote its ring of integers. For a height-one prime $v$ of $\mathcal O_F$, write

$$
F_v=\texttt{v.adicCompletion F},\qquad
\mathcal O_{F,v}=\texttt{v.adicCompletionIntegers F}\subseteq F_v .
$$

Thus $\mathcal O_{F,v}$ is the set of elements of the $v$-adic completion lying in the corresponding completion integers. Also write

$$
A_F=\texttt{FiniteAdeleRing}(\mathcal O_F,F)
$$

for the finite adele ring of $F$, with its restricted-product topology. For $a\in A_F$, let $a_v\in F_v$ denote its $v$-th component. Throughout, $N\cdot x$ denotes natural additive scalar multiplication, i.e. repeated addition in the relevant additive group.

The type $F$ in both declarations lies in `Type`, i.e. in Type 0, not in an arbitrary universe.

## D1. `GlobalTheory.LocalNormBound.local_bound`

The theorem has explicit parameters, in order,

$$
F,\quad v,\quad W,\quad hW,
$$

where:

- $F$ is a type in `Type` with implicit instance assumptions `Field F` and `NumberField F`.
- $v$ is a height-one prime of $\mathcal O_F$, i.e. $v:\operatorname{HeightOneSpectrum}(\mathcal O_F)$.
- $W$ is a subset of $F_v$.
- $hW$ is the assumption that $W\in \mathcal N(0)$ in the topology on $F_v$, i.e. $W$ is a neighbourhood of $0$ in the $v$-adic completion.

The conclusion is: there exists a natural number $N$ such that

$$
0<N
$$

and for every $x\in \mathcal O_{F,v}$,

$$
N\cdot x\in W.
$$

Here $N\cdot x$ is the natural additive scalar action on $F_v$.

In the proof, one first uses the characterization `Valued.mem_nhds_zero` of neighbourhoods of zero for a valued field: from $hW$ one obtains a threshold $\gamma$ such that every $y\in F_v$ satisfying $v(y)<\gamma$ lies in $W$, where $v$ denotes the valuation on the completion.

Next set

$$
p=\operatorname{absNorm}(v.\mathrm{asIdeal})\in\mathbb N .
$$

This $p$ is positive. Indeed, $v.\mathrm{asIdeal}$ is nonzero because $v$ is a height-one prime; using `Ideal.absNorm_eq_zero_iff`, its absolute norm cannot be zero. Thus $p>0$ by `Nat.pos_of_ne_zero`.

One then proves

$$
v(p)<1
$$

for $p$ viewed as an element of $F_v$. The natural number $p$, mapped into $F_v$, agrees with the image of the element $p\in \mathcal O_F$ under the canonical maps $\mathcal O_F\to F\to F_v$. The result `HeightOneSpectrum.valuedAdicCompletion_eq_valuation'` identifies the completed valuation of this image with the valuation of the corresponding element of $F$. Since $p$ is the absolute norm of $v.\mathrm{asIdeal}$, the element $p$ lies in the ideal $v.\mathrm{asIdeal}$ by `Ideal.absNorm_mem`. The criterion `HeightOneSpectrum.valuation_lt_one_iff_mem` then gives $v(p)<1$.

From $v(p)<1$, the theorem `Valued.tendsto_zero_pow_of_v_lt_one` shows that the sequence $p^n$ tends to $0$ in $F_v$. The threshold set $\{y:v(y)<\gamma\}$ is a neighbourhood of zero by the same `Valued.mem_nhds_zero` characterization, so for some $n$ one has

$$
v(p^n)<\gamma .
$$

The proof takes

$$
N=p^n,
$$

which is positive because $p>0$.

Finally, let $x\in \mathcal O_{F,v}$. By definition of the completion integers, $v(x)\le 1$. Using multiplicativity of the valuation and the fact that $N=p^n$,

$$
v(N\cdot x)=v(p^n\cdot x)=v(p^n)v(x)\le v(p^n)<\gamma .
$$

The proof uses `Valuation.restrict_le_iff`, `nsmul_eq_mul`, `map_mul`, `Nat.cast_pow`, and `mul_le_of_le_one_right'` for this inequality. Therefore $N\cdot x\in W$ by the choice of $\gamma$.

## D2. `GlobalTheory.LocalNormBound.main`

The theorem is a closed statement. It states: for every type $F$ in `Type` with implicit instance assumptions `Field F` and `NumberField F`, for every subset

$$
U\subseteq A_F
$$

such that $U\in \mathcal N(0)$ in the finite adele ring $A_F$, there exists a natural number $N$ such that

$$
0<N
$$

and for every $a\in A_F$, if

$$
a_v\in \mathcal O_{F,v}
\qquad\text{for every height-one prime }v\text{ of }\mathcal O_F,
$$

then

$$
N\cdot a\in U.
$$

The set $U$ is assumed only to be a neighbourhood of $0$, not necessarily open. The scalar action $N\cdot a$ is the natural additive scalar action in the finite adele ring.

In the statement, $F$ is explicitly quantified; the `Field F` and `NumberField F` assumptions are implicit instance arguments. The set $U$ and its neighbourhood hypothesis are explicitly quantified, and $a$ together with the hypothesis that all its local components lie in the corresponding completion integers is explicitly quantified.

The proof proceeds as follows. Work classically. Let

$$
\Phi:\prod_{v}\mathcal O_{F,v}\longrightarrow A_F
$$

be the canonical structure map from the product of the local integer rings into the finite adele ring, obtained from the restricted-product construction. This map is continuous, indeed it is the continuous map underlying `RestrictedProduct.isEmbedding_structureMap`.

Let $z\in \prod_v\mathcal O_{F,v}$ be the zero section, so $z_v=0$ for every $v$. Then $\Phi(z)=0$ in $A_F$, by extensionality of finite adeles, `FiniteAdeleRing.ext`. Since $U$ is a neighbourhood of $0$, its preimage $\Phi^{-1}(U)$ is a neighbourhood of $z$, by continuity of $\Phi$.

Using the product topology on $\prod_v\mathcal O_{F,v}$, via `nhds_pi` and `Filter.mem_pi`, one obtains a finite set $I$ of height-one primes and, for each $v$, a neighbourhood $t_v$ of $0$ in the subtype $\mathcal O_{F,v}$, such that any point whose $v$-coordinate lies in $t_v$ for all $v\in I$ belongs to $\Phi^{-1}(U)$. Coordinates outside $I$ impose no restriction.

For each $v$, the neighbourhood $t_v$ of $0$ in the subtype $\mathcal O_{F,v}$ gives, by the definition of the subspace topology (`mem_nhds_subtype`), a set $W_v\subseteq F_v$ with

$$
W_v\in \mathcal N(0)
$$

and

$$
W_v\cap \mathcal O_{F,v}\subseteq t_v .
$$

Apply the previous theorem `GlobalTheory.LocalNormBound.local_bound` to $v$ and $W_v$. This gives a positive natural number $n_v$ such that

$$
n_v\cdot x\in W_v
$$

for every $x\in \mathcal O_{F,v}$. Hence the corresponding element of the subtype $\mathcal O_{F,v}$ lies in $t_v$. Choosing such $n_v$ for every $v$, one now defines

$$
N=\prod_{v\in I} n_v .
$$

This is positive because it is a product of positive natural numbers.

Now let $a\in A_F$ satisfy $a_v\in \mathcal O_{F,v}$ for every $v$. Define an element $y\in \prod_v\mathcal O_{F,v}$ by

$$
y_v=N\cdot a_v .
$$

Each $y_v$ indeed lies in $\mathcal O_{F,v}$ because the completion integers are closed under natural scalar multiplication. By finite-adele extensionality, `FiniteAdeleRing.ext`, one has

$$
\Phi(y)=N\cdot a.
$$

It remains to show $\Phi(y)\in U$. For $v\in I$, the integer $n_v$ divides $N$, because $N$ is the product of the $n_v$ over the finite set $I$ (using `Finset.dvd_prod_of_mem`). Write $N=n_v\cdot k$. Then

$$
y_v=N\cdot a_v=n_v\cdot(k\cdot a_v).
$$

Since $k\cdot a_v\in \mathcal O_{F,v}$, the defining property of $n_v$ gives

$$
y_v\in t_v.
$$

Thus for every $v\in I$, the coordinate $y_v$ lies in $t_v$. By the choice of the sets $t_v$, it follows that $\Phi(y)\in U$. Since $\Phi(y)=N\cdot a$, we conclude $N\cdot a\in U$.
