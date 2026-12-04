---
module: "src/Development/AbelianVarietyTheory/Proofs/TwistedOperators/NormalizedAbsCharacterization.lean"
declarations: ["GlobalTheory.SplitWeil.one_lt_resCard", "GlobalTheory.SplitWeil.nabs_le_of_valuation_le", "GlobalTheory.SplitWeil.nabs_lt_of_valuation_lt", "GlobalTheory.SplitWeil.nabs_le_iff", "GlobalTheory.SplitWeil.nabs_eq_iff", "GlobalTheory.SplitWeil.nabs_eq_one_iff", "GlobalTheory.SplitWeil.isLocallyConstant_nabs", "GlobalTheory.SplitWeil.nabs_properties"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bd032036aa83be298a9fad84fbd5e60a14df9beabc96cc30b80c473eb3bf2a8d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 0, "verified": 8, "wrong": 0}
---

# Setting

The module is in the namespace `GlobalTheory.SplitWeil`. It opens `MeasureTheory`, `ValuativeRel`, `Matrix`, `GlobalTheory.SplitWeil`, and `GlobalTheory.RootEx`, and opens the scoped topology notation.

For D1–D7, the ambient variable is a type $k$ in an arbitrary universe (`Type*`), equipped with the typeclass assumptions

$$
[\text{Field }k]\quad [\text{ValuativeRel }k]\quad [\text{TopologicalSpace }k]\quad [\text{IsNonarchimedeanLocalField }k].
$$

I write:
- $k^\times$ for the type of units `kˣ`;
- $v_k$ for `valuation k`;
- $N_k(x)$ for `nabs k x`, a real-valued function on $k^\times$;
- $R_k$ for `resCard k`, the natural number `Nat.card 𝓀[k]`;
- $\mathcal O_k$ for `𝒪[k]`, the valuation integer ring.

In D1 and D7 the ambient $k$ is an explicit parameter. In D2–D6 it is implicit. D8 has its own explicit quantification over $k$ and does not use the ambient section variable; there $k$ is restricted to `Type` (universe 0), not to an arbitrary universe.

All declarations in this module are theorems. There are no definitions, structures, classes, or instances, and hence no noncomputable definitions.

## D1. `GlobalTheory.SplitWeil.one_lt_resCard`

For any $k$ satisfying the ambient assumptions,

$$
1 < R_k.
$$

The proof applies `Finite.one_lt_card` to the residue field.

## D2. `GlobalTheory.SplitWeil.nabs_le_of_valuation_le`

Let $x,y\in k^\times$. If

$$
v_k(x)\le v_k(y),
$$

then

$$
N_k(x)\le N_k(y).
$$

Here $x$ and $y$ are implicit parameters and the valuation inequality is an explicit hypothesis.

Proof: the proof first puts the Borel structure on $k$. It obtains a unit-volume Haar measure $\nu$ from `GlobalTheory.SplitWeil.exists_isUnitVol`. Using `GlobalTheory.SplitWeil.measureReal_cball` for $x$ and $y$, and the fact that $\nu(\mathcal O_k)=1$, it rewrites the real measures of the corresponding balls as $N_k(x)$ and $N_k(y)$. The hypothesis gives the inclusion

$$
\mathrm{cball}(x)\subseteq \mathrm{cball}(y),
$$

so monotonicity of `Measure.real` gives the desired inequality. The proof uses that $\mathrm{cball}(y)$ has finite measure because it is compact, via `GlobalTheory.SplitWeil.isCompact_cball`.

## D3. `GlobalTheory.SplitWeil.nabs_lt_of_valuation_lt`

Let $x,y\in k^\times$. If

$$
v_k(x)<v_k(y),
$$

then

$$
N_k(x)<N_k(y).
$$

Proof: choose an irreducible uniformizer $\varpi$ of $\mathcal O_k$ using `IsDiscreteValuationRing.exists_irreducible`. Since $v_k(y)>0$, the inequality implies

$$
v_k(x/y)<1.
$$

The element $z=x/y$ lies in $\mathcal O_k$ and in the maximal ideal of $\mathcal O_k$. Applying `GlobalTheory.SplitWeil.mem_cball_uniformiser` to the unit $\varpi$ gives

$$
v_k(x/y)\le v_k(\varpi).
$$

Multiplying by $v_k(y)$ yields

$$
v_k(x)\le v_k(\varpi y).
$$

Then D2, `GlobalTheory.SplitWeil.nabs_le_of_valuation_le`, gives

$$
N_k(x)\le N_k(\varpi y).
$$

Using `GlobalTheory.SplitWeil.nabs_mul` and `GlobalTheory.SplitWeil.nabs_uniformiser`, the right-hand side is rewritten as

$$
N_k(\varpi)N_k(y)=R_k^{-1}N_k(y).
$$

Since $N_k(y)>0$ by `GlobalTheory.SplitWeil.nabs_pos` and $R_k>1$ by D1, the last quantity is strictly less than $N_k(y)$. Hence $N_k(x)<N_k(y)$.

## D4. `GlobalTheory.SplitWeil.nabs_le_iff`

For $x,y\in k^\times$,

$$
N_k(x)\le N_k(y)
\quad\Longleftrightarrow\quad
v_k(x)\le v_k(y).
$$

The reverse implication is D2, `GlobalTheory.SplitWeil.nabs_le_of_valuation_le`. For the forward implication, suppose $v_k(x)\not\le v_k(y)$. Then $v_k(y)<v_k(x)$, so D3, `GlobalTheory.SplitWeil.nabs_lt_of_valuation_lt`, gives $N_k(y)<N_k(x)$, contradicting $N_k(x)\le N_k(y)$.

## D5. `GlobalTheory.SplitWeil.nabs_eq_iff`

For $x,y\in k^\times$,

$$
N_k(x)=N_k(y)
\quad\Longleftrightarrow\quad
v_k(x)=v_k(y).
$$

Proof: rewrite both equalities as two inequalities using antisymmetry. Then apply D4, `GlobalTheory.SplitWeil.nabs_le_iff`, in each direction.

## D6. `GlobalTheory.SplitWeil.nabs_eq_one_iff`

For $x\in k^\times$,

$$
N_k(x)=1
\quad\Longleftrightarrow\quad
v_k(x)=1.
$$

Proof: rewrite $1$ as $N_k(1)$ using `GlobalTheory.SplitWeil.nabs_one`, then apply D5, `GlobalTheory.SplitWeil.nabs_eq_iff`, with $y=1$. Finally rewrite the valuation of the unit $1$ as $1$.

## D7. `GlobalTheory.SplitWeil.isLocallyConstant_nabs`

The function

$$
N_k:k^\times\to\mathbb R
$$

is locally constant.

Proof: use the characterization of local constancy by eventual equality near each point. Fix $x\in k^\times$. Choose a nonzero $r$ with $v_k(r)<1$, using nontriviality of the valuation. Consider the neighborhood of $x$ consisting of units $z$ such that

$$
z-x\in \mathrm{cball}(r x).
$$

This neighborhood is open by `GlobalTheory.SplitWeil.isOpen_cball` and continuity of subtraction and the unit coercion. For $z$ in this neighborhood,

$$
v_k(z-x)\le v_k(r x)=v_k(r)v_k(x)<v_k(x).
$$

The standard valuation lemma for elements whose difference has smaller valuation gives $v_k(z)=v_k(x)$. By D5, `GlobalTheory.SplitWeil.nabs_eq_iff`, this gives $N_k(z)=N_k(x)$. Hence $N_k$ is eventually equal to $N_k(x)$ near $x$, so it is locally constant.

## D8. `GlobalTheory.SplitWeil.nabs_properties`

For every type $k$ in `Type` (universe 0), equipped with field, valuative, topological, and nonarchimedean-local-field structures, the following seven assertions hold simultaneously:

1. For all $x,y\in k^\times$,
   

$$
N_k(xy)=N_k(x)N_k(y).
$$

2. For every $x\in k^\times$,
   

$$
0<N_k(x).
$$

3. For all $x,y\in k^\times$,
   

$$
N_k(x)\le N_k(y)
   \quad\Longleftrightarrow\quad
   v_k(x)\le v_k(y).
$$

4. For every $x\in k^\times$,
   

$$
N_k(x)=1
   \quad\Longleftrightarrow\quad
   v_k(x)=1.
$$

5. For every $\varpi\in\mathcal O_k$ and every $x\in k^\times$, if $\varpi$ is irreducible in $\mathcal O_k$ and the underlying element of $x$ in $k$ equals the underlying element of $\varpi$ in $k$, then
   

$$
N_k(x)=(R_k)^{-1},
$$

   where $R_k$ is regarded as a real number.

6. The function $N_k:k^\times\to\mathbb R$ is locally constant.

7. $1<R_k$.

Proof: the theorem is a function taking $k$ and its four typeclass assumptions and returning the seven-tuple of the above assertions. The components are supplied, in order, by:
- `GlobalTheory.SplitWeil.nabs_mul` for multiplicativity;
- `GlobalTheory.SplitWeil.nabs_pos` for positivity;
- D4, `GlobalTheory.SplitWeil.nabs_le_iff`, for the order equivalence;
- D6, `GlobalTheory.SplitWeil.nabs_eq_one_iff`, for the value-one equivalence;
- `GlobalTheory.SplitWeil.nabs_uniformiser`, applied to the irreducibility hypothesis and the equality of underlying elements, for the uniformizer formula;
- D7, `GlobalTheory.SplitWeil.isLocallyConstant_nabs`, for local constancy;
- D1, `GlobalTheory.SplitWeil.one_lt_resCard`, for $1<R_k$.
