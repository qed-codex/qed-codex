---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraSeriesCentralIdempotentLawsStatement.lean"
declarations: ["GlobalTheory.T.harishChandraSeriesCentralIdempotent_laws"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a22a12fec041173620dcc8bb8e8186caca71c811aefc995d429a4af94eee532b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module introduces no new definitions, structures, or ambient variables. It contains one theorem in the root namespace `GlobalTheory.T`, with full name `GlobalTheory.T.harishChandraSeriesCentralIdempotent_laws`. The file opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and opens scoped `Classical`. The theorem itself is not marked noncomputable.

For a natural number $g$, the statement uses an implicit typeclass assumption `Fact (Nat.Prime g)`, meaning that $g$ is prime. It also uses:

- `GlobalTheory.GLq.LabelDatum g`, an ordinary type;
- `GlobalTheory.GLq.Green`, a proposition;
- `GlobalTheory.GLq.Gn g n`, an ordinary type;
- polynomials over $\mathbb Z/g\mathbb Z$, i.e. `Polynomial (ZMod g)`;
- the monoid algebra $\mathbb C[\mathrm{Gn}_{g,n}]$, i.e. `MonoidAlgebra ℂ (Gn g n)`, with its multiplication, zero, and identity.

All concrete types appearing in the statement are ordinary types in `Type`.

## D1. `GlobalTheory.T.harishChandraSeriesCentralIdempotent_laws`

For every natural number $g$, with an implicit instance of `Fact (Nat.Prime g)`, for every label datum

$$
L : \texttt{GlobalTheory.GLq.LabelDatum } g,
$$

if $5 \le g$ and `GlobalTheory.GLq.Green` holds, then for every natural number $n$, the following five statements hold, in this order.

Let $e(L,n,f)$ abbreviate `GlobalTheory.GLq.eSerC L n f`, an element of the monoid algebra $\mathbb C[\mathrm{Gn}_{g,n}]$.

1. For every polynomial $f \in (\mathbb Z/g\mathbb Z)[X]$,
   

$$
e(L,n,f)\, e(L,n,f) = e(L,n,f).
$$

2. For every polynomial $f \in (\mathbb Z/g\mathbb Z)[X]$ and every element
   

$$
a \in \mathbb C[\mathrm{Gn}_{g,n}],
$$

   one has
   

$$
e(L,n,f)\, a = a\, e(L,n,f).
$$

3. For every pair of polynomials $f,f' \in (\mathbb Z/g\mathbb Z)[X]$, if $f \ne f'$, then
   

$$
e(L,n,f)\, e(L,n,f') = 0.
$$

4. For every polynomial $f \in (\mathbb Z/g\mathbb Z)[X]$, if it is not the case that $f$ is monic, has natural degree $n$, and has nonzero constant coefficient, then
   

$$
e(L,n,f) = 0.
$$

   Equivalently, the failure of
   

$$
f.\mathrm{Monic} \land f.\mathrm{natDegree} = n \land f.\mathrm{coeff}(0) \ne 0
$$

   forces $e(L,n,f)=0$.

5. There exists a finite set $S$ of polynomials over $\mathbb Z/g\mathbb Z$ such that:
   - for every polynomial $f \in (\mathbb Z/g\mathbb Z)[X]$,
     

$$
f \in S \iff f \text{ is monic},\quad f.\mathrm{natDegree}=n,\quad f.\mathrm{coeff}(0)\ne 0;
$$

   - and
     

$$
\sum_{f \in S} e(L,n,f) = 1,
$$

     where the sum is the finite sum over the `Finset` $S$ and $1$ is the identity of $\mathbb C[\mathrm{Gn}_{g,n}]$.

### Proof

The proof is a direct application of the earlier theorem `GlobalTheory.GLq.eSerC_laws`. That theorem has exactly the same quantified parameters, the same hypotheses $5 \le g$ and `Green`, and the same five-part conclusion for every $n$. The proof attempts an exact application of `eSerC_laws` with explicit arguments, then an exact application with implicit arguments, and finally introduces the quantified variables and applies `eSerC_laws`, discharging the hypotheses $5 \le g$ and `Green` by assumption. No other earlier results are used.
