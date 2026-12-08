---
module: "src/Formalism/SubspaceCounting/StatementC.lean"
declarations: ["Formalism.G0.tailK", "Formalism.G0.VecStep", "Formalism.G0.ShrinkStep", "Formalism.G0.latestDegrees"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "efa5224ded65e19b69e19d06abc9a656948fccf61e73a08a2519c33662330b73", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 2, "verified": 4, "wrong": 2}
---

# Setting

The module is a `noncomputable section` inside the namespace `Formalism.G0`; consequently every definition below is noncomputable. It opens big-operator notation, used for finite sums and products. There are no file-level ambient variables or assumptions; each declaration introduces its own parameters.

The only universe restriction occurs in `Formalism.G0.ManyOrbits`: its types `R` and `X` are declared with `{R X : Type}`, so they lie in `Type` (universe 0), not in arbitrary universes. The other declarations use only concrete types such as `ℕ`, `ℝ`, finite index types, lists, and function types.

Several reference declarations are used by name but not defined in this module: `Formalism.G0.Slot`, `Formalism.G0.vertexLabel`, `Formalism.G0.prodIdealMap`, and `Formalism.G0.AllButLE`.

---

## D1. `Formalism.G0.esymmR`

For an implicit natural number `V`, an explicit function `κ : Fin V → ℝ`, and an explicit natural number `k`, the definition is

$$
\operatorname{esymmR}(\kappa,k)
=
\sum_{\substack{B \subseteq \mathrm{Fin}(V)\\ |B|=k}}
\prod_{v\in B} \kappa(v).
$$

Here the sum is over all finite subsets `B` of `Fin V` of cardinality `k`. The product is over the elements of `B`. The result is a real number. If there is no subset of cardinality `k`, this is the empty sum.

---

## D2. `Formalism.G0.ManyOrbits`

This is a proposition with no top-level parameters. It is defined by the following universally quantified statement.

For every pair of types `R` and `X` in `Type`, with

$$
[\mathrm{CommRing}\ R],\quad
[\mathrm{IsDomain}\ R],\quad
[\mathrm{IsDiscreteValuationRing}\ R],\quad
[\mathrm{AddCommGroup}\ X],\quad
[\mathrm{Module}\ R\ X],
$$

for every natural number `V` and every `π : R`, if `π` is irreducible, then for every

- `L : (Fin V → Slot) → Submodule R X`,
- `y : Fin V → Module.End R X`,
- natural numbers `m, β₀, c₀, S, d`,
- functions `a, b, c, Sv : Fin V → ℕ`,
- function `κ : Fin V → ℝ`,
- function `G : Finset (Fin V) → Finset X`,

the following assumptions are imposed in order.

1. The submodule
   

$$
M := L(\text{constant } \texttt{Slot.base})
$$

   is free and finite as an `R`-module. These are instance hypotheses.
2. $\operatorname{finrank}_R(M)=d$.
3. $1\le m$.
4. For all vertices $v,w$, the endomorphisms $y(v)$ and $y(w)$ commute.
5. For every labeling $\sigma:\mathrm{Fin}(V)\to\texttt{Slot}$ and vertex $v$,
   

$$
L(\sigma[v\mapsto \texttt{Slot.base}])
   \le
   L(\sigma[v\mapsto \texttt{Slot.ball}]).
$$

6. For every $\sigma$ and $v$,
   

$$
L(\sigma[v\mapsto \texttt{Slot.dual}])
   \le
   L(\sigma[v\mapsto \texttt{Slot.base}]).
$$

7. For every $\sigma$, every $v$, and every $x\in L(\sigma[v\mapsto \texttt{Slot.ball}])$,
   

$$
\pi^{a(v)}\bullet x \in L(\sigma[v\mapsto \texttt{Slot.base}]).
$$

8. For every $\sigma$, every $v$, and every $x\in L(\sigma[v\mapsto \texttt{Slot.base}])$,
   

$$
\pi^{b(v)}\bullet x \in L(\sigma[v\mapsto \texttt{Slot.dual}]).
$$

9. For every $\sigma$, every $v$, and every $x\in L(\sigma[v\mapsto \texttt{Slot.ball}])$,
   

$$
\pi^{c(v)}\bullet x \in L(\sigma[v\mapsto \texttt{Slot.dual}]).
$$

10. For every $\sigma$, every $v$, and every $x\in L(\sigma[v\mapsto \texttt{Slot.ball}])$,
    

$$
y(v)(x) \in L(\sigma[v\mapsto \texttt{Slot.dual}]).
$$

11. For every finite set $B\subseteq \mathrm{Fin}(V)$ with $|B|\le \beta_0+2$, the following three conditions hold:
    - $G(B)$, regarded as a subset of $X$, is contained in $L(\operatorname{vertexLabel}(B))$;
    - 

$$
|G(B)| \le 2\left(\prod_{v\in B}\kappa(v)\right)d,
$$

      with the left cardinality and the right side interpreted as real numbers;
    - for every $x\in L(\operatorname{vertexLabel}(B))$,
      

$$
\pi^{c_0}\bullet x
      \in
      \left(\bigsqcup_{v\in B}
        \operatorname{map}_{y(v)}
        \bigl(L(\operatorname{vertexLabel}(B)[v\mapsto \texttt{Slot.ball}])\bigr)
      \right)
      \sqcup
      \operatorname{span}_R(G(B)).
$$

12. For every vertex $v$, $0\le \kappa(v)$.
13. For every vertex $v$, $a(v)+b(v)\le c(v)$.
14. For every vertex $v$, $Sv(v)\le S$.
15. 

$$
m\cdot \sum_{v\in \mathrm{Fin}(V)} \kappa(v) \le \frac12,
$$

    where $m$ is regarded as a real number.

Under these assumptions, define

$$
M := L(\text{constant } \texttt{Slot.base}),
$$

$$
N := \operatorname{prodIdealMap}(\pi,y,m,Sv,M),
$$

and

$$
\tau := \sum_{v\in \mathrm{Fin}(V)} m\cdot(c(v)+c_0).
$$

The conclusion is the conjunction of the following three statements.

1. For every natural number $\beta\le \beta_0+1$, there exists a finite set $C\subseteq X$ such that:
   - $C\subseteq M$;
   - 

$$
|C| \le 2\,m^{\beta+1}\,\operatorname{esymmR}(\kappa,\beta+1)\,d,
$$

     with $|C|$ and $m$ interpreted as real numbers;
   - for every $x\in M$,
     

$$
\pi^{\tau+\beta S}\bullet x
     \in N \sqcup \operatorname{span}_R(C).
$$

2. 

$$
\operatorname{AllButLE}(\pi,M,N,0,\sum_{v} Sv(v)).
$$

3. There exists a natural number $\ell$ such that the module length
   

$$
\operatorname{length}_R\!\left(
     M \big/ \operatorname{comap}_{M\hookrightarrow X}
     \bigl(N\cap (\pi^\tau)M\bigr)
   \right)
$$

   is equal to $\ell$, where $(\pi^\tau)M$ means $(\operatorname{Ideal.span}\{\pi^\tau\})\bullet M$, and moreover
   

$$
\ell
   \le
   d\left(
     \tau
     +4S\left(m\sum_{v}\kappa(v)\right)
     +V S\left(
       \frac{2\left(m\sum_{v}\kappa(v)\right)^{\beta_0+1}}
            {(\beta_0+1)!}
     \right)
   \right),
$$

   with all arithmetic on the right side interpreted in $\mathbb{R}$.

---

## D3. `Formalism.G0.tailK`

For an implicit natural number `K`, an explicit function `α : Fin K → ℕ`, and an explicit natural number `u`, the definition is

$$
\operatorname{tailK}(\alpha,u)
=
\sum_{l\in \mathrm{Fin}(K)}
\begin{cases}
\alpha(l), & \text{if } u\le l,\\
0, & \text{otherwise}.
\end{cases}
$$

Here $l$ is identified with its underlying natural number value. The result is a natural number.

---

## D4. `Formalism.G0.VecStep`

For an implicit natural number `K`, explicit functions `α, α' : Fin K → ℕ`, and an explicit natural number `B`, the proposition `VecStep α α' B` asserts the conjunction of three conditions:

1. For every $l\in \mathrm{Fin}(K)$,
   

$$
\alpha(l)\le \alpha'(l).
$$

2. For every $l\in \mathrm{Fin}(K)$ and every proof $h$ that $l+1<K$,
   

$$
\alpha'(\langle l+1,h\rangle)\le \alpha(l),
$$

   where $\langle l+1,h\rangle$ is the element of `Fin K` with value $l+1$.
3. 

$$
\sum_{l\in \mathrm{Fin}(K)} \alpha'(l)
   \le
   \sum_{l\in \mathrm{Fin}(K)} \alpha(l) + B.
$$

---

## D5. `Formalism.G0.ShrinkStep`

For an implicit natural number `K` and explicit functions `α, α' : Fin K → ℕ`, the proposition `ShrinkStep α α'` asserts

$$
\forall l\in \mathrm{Fin}(K),\quad \alpha'(l)\le \alpha(l).
$$

That is, $\alpha'$ is pointwise at most $\alpha$.

---

## D6. `Formalism.G0.IsPath`

For an implicit natural number `K`, an explicit list `steps : List (Option ℕ)`, and an explicit function `what₂ : ℕ → Fin K → ℕ`, the proposition `IsPath steps what₂` asserts:

1. The initial function is zero:
   

$$
what₂(0)=0.
$$

2. For every natural number $i$ with $i<\operatorname{length}(steps)$, the $i$-th entry of `steps` determines the transition from $what₂(i)$ to $what₂(i+1)$:
   - if the $i$-th entry is `some B`, then
     

$$
\operatorname{VecStep}(what₂(i), what₂(i+1), B);
$$

   - if the $i$-th entry is `none`, then
     

$$
\operatorname{ShrinkStep}(what₂(i), what₂(i+1)).
$$

Indexing is zero-based. There is no condition imposed on `what₂(i)` for $i>\operatorname{length}(steps)$.

---

## D7. `Formalism.G0.latestDegrees`

For explicit parameters `steps : List (Option ℕ)` and `i : ℕ`, the definition is

$$
\operatorname{latestDegrees}(steps,i)
=
\operatorname{reverse}
\bigl(
  \operatorname{filterSome}
  (\operatorname{take}(i, steps))
\bigr).
$$

Precisely: take the first `i` entries of `steps`; discard all entries equal to `none`; collect the natural numbers `B` appearing as `some B`; then reverse the resulting list. The result is a list of natural numbers. If `i` exceeds the length of `steps`, the whole list is taken before filtering and reversing.

---

## D8. `Formalism.G0.TailSums`

This is a proposition with no top-level parameters. It asserts that for every implicit natural number `K`, every explicit list `steps : List (Option ℕ)`, and every explicit function `what₂ : ℕ → Fin K → ℕ`, if

$$
\operatorname{IsPath}(steps, what₂),
$$

then the following two statements hold.

1. For every natural number $i$ with $i\le \operatorname{length}(steps)$ and every natural number $u$,
   

$$
\operatorname{tailK}(what₂(i),u)
   \le
   \sum \bigl(\operatorname{drop}(u, \operatorname{latestDegrees}(steps,i))\bigr),
$$

   where `drop(u, list)` removes the first $u$ entries of the list and sums the remaining entries.

2. For all natural numbers $i,j,u,X$, if
   

$$
i\le j,\qquad j\le \operatorname{length}(steps),
$$

   and
   

$$
\operatorname{tailK}(what₂(i),u)+X
   \le
   \sum \bigl(\operatorname{drop}(u, \operatorname{latestDegrees}(steps,i))\bigr),
$$

   then, defining
   

$$
n
   :=
   \operatorname{length}\!\left(
     \operatorname{filterSome}
     \left(
       \operatorname{take}\left(j-i,\operatorname{drop}(i,steps)\right)
     \right)
   \right),
$$

   which is the number of `some` entries in the segment of `steps` from index $i$ through index $j-1$, one has
   

$$
\operatorname{tailK}(what₂(j),u+n)+X
   \le
   \sum \bigl(\operatorname{drop}(u+n, \operatorname{latestDegrees}(steps,j))\bigr).
$$
