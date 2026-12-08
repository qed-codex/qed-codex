---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/SeriesEqProdOfParabolicInductionChain.lean"
declarations: ["GlobalTheory.SerSys.has_prod_of_inInd"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2729a0d380a1fe91aaf380c6db1a1396792bc23838310c6b55e5ff8924d52b5a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is in the namespace `GlobalTheory.SerSys`. It opens `Polynomial`, `GlobalTheory.GLq`, `GlobalTheory.GLp`, `GlobalTheory.GLp.Supp`, `GlobalTheory.SerSys`, `GlobalTheory.TypeLeaf`, `Formalism.BasicNotions`, `Formalism.MainNotions.N`, and `Formalism.MainNotions.ArithmeticCylinders`, and it opens the `Classical` scope. No noncomputable definitions are introduced.

The only declaration is a theorem. There are no module-level ambient variables; the theorem introduces all of its variables. Throughout, $g$ is a natural number with an instance hypothesis `Fact (Nat.Prime g)`, i.e. a packaged proof that $g$ is prime. The type `GLRep g` is the sigma type of a natural number $n$ and a representation of $GL_n(\mathbb Q_g)$ on a complex vector space; it lies in `Type 1`. For $x : GLRep g$, $x.1$ is the dimension and $x.2.\rho$ is the representation. Polynomials are written as $(ZMod g)[X]$, and `List.prod` denotes the product of a list of polynomials.

## D1. `GlobalTheory.SerSys.has_prod_of_inInd`

For every natural number $g$, every instance hypothesis `Fact (Nat.Prime g)`, every $S : \operatorname{Sys} g$, every $\pi : \operatorname{GLRep} g$, and every list $L : \operatorname{List}(\operatorname{GLRep} g)$, the following holds:

if $\operatorname{InInd} \pi L$, then for every polynomial $F \in (ZMod g)[X]$, if

$$
\operatorname{Has} S \,\pi.2.\rho\, F,
$$

then there exists a list $fs$ of polynomials in $(ZMod g)[X]$ such that

$$
\operatorname{List.Forall_2}\bigl((\rho,f)\mapsto \operatorname{Has} S \,\rho.2.\rho\, f\bigr)(L, fs)
$$

and

$$
F = fs.\operatorname{prod}.
$$

In this statement, $g$, $S$, $\pi$, and $L$ are explicit arguments; the `Fact (Nat.Prime g)` assumption is an instance argument. The proof of $\operatorname{InInd} \pi L$, the polynomial $F$, and the proof of $\operatorname{Has} S \,\pi.2.\rho\, F$ are explicit arguments in that order. The existential witness $fs$ is explicit. The relation `List.Forall₂` pairs the entries of $L$ with the entries of $fs$ in order and requires the corresponding `Has` statement; in particular the two lists have the same length. The empty list product is $1$.

Proof sketch. The theorem is proved by induction on the given proof of $\operatorname{InInd} \pi L$.

In the `InInd.nil` case, $L$ is empty and the constructor gives $\pi.1 = 0$. One must prove the existential statement for an arbitrary $F$ satisfying $\operatorname{Has} S \,\pi.2.\rho\, F$. The witness list is chosen to be the empty list. From the hypothesis $\operatorname{Has} S \,\pi.2.\rho\, F$, one obtains a vector $v$ such that the action of $\operatorname{actK} \pi.2.\rho\, (S.e\,0\,F)$ on $v$ is nonzero. If $S.e\,0\,F$ were zero, then this action would be the zero linear map, a contradiction. Hence $S.e\,0\,F \neq 0$. Applying the `label` field of the `Sys` structure at $n=0$ gives that $F$ is monic and has natural degree $0$. Therefore $F=1$ by `Polynomial.eq_one_of_monic_natDegree_zero`. Since the product of the empty list is $1$, the empty list satisfies both required conclusions.

In the `InInd.cons` case, the list has the form $r :: L'$, and the constructor supplies an intermediate representation $\sigma$ with

$$
\operatorname{InInd} \sigma L'
$$

and

$$
\operatorname{MapsToProd} \pi.2.\rho\, \sigma.2.\rho\, r.2.\rho,
$$

together with irreducibility of $\pi.2.\rho$ and $r.2.\rho$. Given $F$ with $\operatorname{Has} S \,\pi.2.\rho\, F$, the proof applies
`GlobalTheory.T.seriesIdempotent_mul_of_maps_to_parabolicInduction`
to the `Sys` object $S$, the dimensions of $\pi,\sigma,r$, the representations $\pi.2.\rho,\sigma.2.\rho,r.2.\rho$, the irreducibility hypothesis for $\pi.2.\rho$, and the given `MapsToProd` hypothesis. This yields polynomials $f$ and $f'$ such that

$$
\operatorname{Has} S \,\sigma.2.\rho\, f,
\qquad
\operatorname{Has} S \,r.2.\rho\, f',
\qquad
F = f \cdot f'.
$$

The induction hypothesis for the tail $\operatorname{InInd} \sigma L'$, applied to $f$, gives a list $fs$ with

$$
\operatorname{List.Forall_2}\bigl((\rho,f)\mapsto \operatorname{Has} S \,\rho.2.\rho\, f\bigr)(L', fs)
$$

and $f = fs.\operatorname{prod}$. The witness list chosen for $r :: L'$ is $f' :: fs$. Its pairwise condition follows from the cons constructor of `List.Forall₂`, using $\operatorname{Has} S \,r.2.\rho\, f'$ and the pairwise condition for $fs$. Its product is $f' \cdot fs.\operatorname{prod}$. Since $F = f \cdot f' = (fs.\operatorname{prod}) \cdot f'$, commutativity of multiplication in $(ZMod g)[X]$ gives $F = f' \cdot fs.\operatorname{prod}$, as required.
