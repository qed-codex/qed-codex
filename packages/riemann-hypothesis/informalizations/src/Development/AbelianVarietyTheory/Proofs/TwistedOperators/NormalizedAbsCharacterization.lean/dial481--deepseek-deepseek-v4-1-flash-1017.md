---
module: "src/Development/AbelianVarietyTheory/Proofs/TwistedOperators/NormalizedAbsCharacterization.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $k$ be a nonarchimedean local field, with valuation $v$ written multiplicatively, ring of integers $\mathcal O_k$, maximal ideal $\mathfrak m_k$, and finite residue field $\kappa$. Put $q=|\kappa|$. Let $N\colon k^\times\to\mathbb R$ be the normalized absolute value used in the development: it is the real-valued distinguished Haar character on $k^\times$, equivalently the factor by which multiplication by $x$ scales Haar measure when $\mathcal O_k$ has measure $1$. Thus, with such a normalized Haar measure $\mu$, one has $N(x)=\mu(x\mathcal O_k)/\mu(\mathcal O_k)$.

The main result of the module is the characterization theorem for $N$: it is multiplicative and positive, its order relation exactly reflects the valuation order, it equals $1$ precisely on the valuation-one units, it sends any uniformizer to $q^{-1}$, it is locally constant, and $q>1$. The central idea is to compare $N$ with the valuation by using Haar measures of balls $x\mathcal O_k$, and to prove local constancy from the nonarchimedean ultrametric inequality.

<!-- lean: GlobalTheory.SplitWeil.one_lt_resCard -->
**Theorem 1 (Residue cardinality).** For every nonarchimedean local field $k$, the residue field has cardinality $q>1$.

Proof. The residue field is a field, so it has distinct elements $0$ and $1$. It is finite by the local-field hypothesis. Hence its cardinality is at least $2$, so $q>1$.

<!-- lean: GlobalTheory.SplitWeil.nabs_le_of_valuation_le -->
**Lemma 2 (Monotonicity in the valuation).** For units $x,y\in k^\times$, if $v(x)\le v(y)$, then $N(x)\le N(y)$.

Proof. Normalize Haar measure $\mu$ so that $\mu(\mathcal O_k)=1$. For a unit $x$, the set

$$
B_x=\{z\in k:v(z)\le v(x)\}
$$

is $x\mathcal O_k$, and its Haar measure is $N(x)$. If $v(x)\le v(y)$, then $B_x\subseteq B_y$. The set $B_y$ is compact because $k$ is a nonarchimedean local field, so it has finite measure. By monotonicity of measure,

$$
N(x)=\mu(B_x)\le \mu(B_y)=N(y).
$$

This uses the local-field compactness hypothesis to ensure finite measure of $B_y$.

<!-- lean: GlobalTheory.SplitWeil.nabs_lt_of_valuation_lt -->
**Lemma 3 (Strict monotonicity).** For units $x,y\in k^\times$, if $v(x)<v(y)$, then $N(x)<N(y)$.

Proof. Choose a uniformizer $\varpi\in\mathcal O_k$, which exists because $\mathcal O_k$ is a discrete valuation ring. From $v(x)<v(y)$ we get $v(xy^{-1})<1$. Hence $xy^{-1}\in\mathfrak m_k$, and therefore

$$
v(xy^{-1})\le v(\varpi).
$$

Multiplying by the positive quantity $v(y)$ gives $v(x)\le v(\varpi y)$. By Lemma 2,

$$
N(x)\le N(\varpi y)=N(\varpi)N(y).
$$

The uniformizer normalization gives $N(\varpi)=q^{-1}$: indeed, $\varpi\mathcal O_k=\mathfrak m_k$ has index $q$ in $\mathcal O_k$, so with $\mu(\mathcal O_k)=1$ its measure is $q^{-1}$. Thus

$$
N(x)\le q^{-1}N(y)<N(y),
$$

where $q>1$ is Theorem 1 and $N(y)>0$. Therefore $N(x)<N(y)$.

<!-- lean: GlobalTheory.SplitWeil.nabs_le_iff -->
**Theorem 4 (Order reflection).** For units $x,y\in k^\times$,

$$
N(x)\le N(y)\quad\Longleftrightarrow\quad v(x)\le v(y).
$$

Proof. The implication $v(x)\le v(y)\Rightarrow N(x)\le N(y)$ is Lemma 2. Conversely, suppose $N(x)\le N(y)$ but $v(x)\le v(y)$ fails. Since the value group is linearly ordered, this means $v(y)<v(x)$. By Lemma 3 applied to $y$ and $x$, we get $N(y)<N(x)$, contradicting $N(x)\le N(y)$. Hence $v(x)\le v(y)$.

<!-- lean: GlobalTheory.SplitWeil.nabs_eq_iff -->
**Theorem 5 (Equality reflection).** For units $x,y\in k^\times$,

$$
N(x)=N(y)\quad\Longleftrightarrow\quad v(x)=v(y).
$$

Proof. Equality of real numbers is equivalent to the two inequalities $N(x)\le N(y)$ and $N(y)\le N(x)$. By Theorem 4, these are equivalent to $v(x)\le v(y)$ and $v(y)\le v(x)$, which together are equivalent to $v(x)=v(y)$ by antisymmetry of the linear order on the value group.

<!-- lean: GlobalTheory.SplitWeil.nabs_eq_one_iff -->
**Theorem 6 (Unit absolute value).** For $x\in k^\times$,

$$
N(x)=1\quad\Longleftrightarrow\quad v(x)=1.
$$

Proof. The normalized absolute value satisfies $N(1)=1$, and the valuation satisfies $v(1)=1$. Applying Theorem 5 to $x$ and the unit $1$ gives

$$
N(x)=N(1)\quad\Longleftrightarrow\quad v(x)=v(1),
$$

so $N(x)=1$ if and only if $v(x)=1$.

<!-- lean: GlobalTheory.SplitWeil.isLocallyConstant_nabs -->
**Theorem 7 (Local constancy).** The function $N\colon k^\times\to\mathbb R$ is locally constant.

Proof. Fix $x\in k^\times$. By nontriviality of the valuation, choose a nonzero $r$ with $v(r)<1$. Consider the neighborhood

$$
U=\{z\in k^\times: v(z-x)\le v(rx)\}.
$$

This set is open because subtraction is continuous and closed valuation balls are open in the nonarchimedean topology. It contains $x$.

For $z\in U$, we have

$$
v(z-x)\le v(rx)=v(r)v(x)<v(x).
$$

By the nonarchimedean ultrametric inequality, $v(z-x)<v(x)$ implies $v(z)=v(x)$. Theorem 5 then gives $N(z)=N(x)$. Thus $N$ is constant on the neighborhood $U$ of $x$. Since $x$ was arbitrary, $N$ is locally constant. This argument uses the nonarchimedean property and the nontriviality of the valuation.

<!-- lean: GlobalTheory.SplitWeil.nabs_properties -->
**Theorem 8 (Summary properties of the normalized absolute value).** For every nonarchimedean local field $k$, the following hold:

1. $N(xy)=N(x)N(y)$ for all $x,y\in k^\times$.
2. $N(x)>0$ for all $x\in k^\times$.
3. $N(x)\le N(y)\iff v(x)\le v(y)$ for all $x,y\in k^\times$.
4. $N(x)=1\iff v(x)=1$ for all $x\in k^\times$.
5. If $\varpi\in\mathcal O_k$ is irreducible and $x\in k^\times$ is the corresponding element of $k$, then $N(x)=q^{-1}$.
6. $N$ is locally constant.
7. $q>1$.

Proof. Multiplicativity follows from the scaling property of the normalized Haar character: multiplication by $xy$ scales Haar measure by the product of the two scaling factors. Positivity follows because a nonzero scaling factor of a Haar measure is positive. The uniformizer value is $q^{-1}$ as in Lemma 3: $\varpi\mathcal O_k=\mathfrak m_k$ has index $q$ in $\mathcal O_k$, and the Haar measure is normalized so that $\mu(\mathcal O_k)=1$. The order-reflection, unit-value, and local-constancy assertions are Theorems 4, 6, and 7 respectively. Finally $q>1$ is Theorem 1.
