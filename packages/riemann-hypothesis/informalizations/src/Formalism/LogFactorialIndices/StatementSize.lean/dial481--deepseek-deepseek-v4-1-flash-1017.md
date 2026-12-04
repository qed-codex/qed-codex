---
module: "src/Formalism/LogFactorialIndices/StatementSize.lean"
declarations: ["Formalism.LatticeIndexTer.ph", "Formalism.LatticeIndexTer.PhIncr", "Formalism.LatticeIndexTer.PhIncrFalse", "Formalism.LatticeIndexTer.PhIncrNat", "Formalism.LatticeIndexTer.Interlaced", "Formalism.LatticeIndexTer.Interlace", "Formalism.LatticeIndexTer.InterlaceFalse", "Formalism.LatticeIndexTer.InterlaceNat"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "580acca5ecd80b13f78f1ff942923b2264b324047538c2dedbb2ac85c14b9d6a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 0, "verified": 8, "wrong": 3}
---

# Setting

The module is a `noncomputable` section in the namespace `Formalism.LatticeIndexTer`. There are no ambient variables or hypotheses declared once for all declarations; each declaration binds its own variables. All types occurring in the declarations, including $\mathbb R$, $\mathbb N$, $\operatorname{Fin} n$, and `YoungDiagram`, lie in `Type`; there is no universe polymorphism.

The notation used is standard: $|x|$ is real absolute value, $\sum$ and $\prod$ are finite sums and products, $\operatorname{Real.log}$ is the real logarithm, and factorial is natural-number factorial. For a natural number $m$, `Finset.range m` is $\{0,1,\dots,m-1\}$. Natural-number subtraction is truncated subtraction.

The declarations D2–D4, D6–D8, D10, and D11 are parameterless definitions whose values are propositions. D5 is a predicate with explicit parameters. D9 is a definition returning a natural number. No proofs are attached to these declarations.

---

## D1. `Formalism.LatticeIndexTer.ph`

This defines, with explicit parameter $u:\mathbb R$, a real-valued function

$$
\operatorname{ph}(u)=u\log u-u,
$$

where $\log$ is the real logarithm. The result type is $\mathbb R$. This definition is noncomputable.

---

## D2. `Formalism.LatticeIndexTer.PhIncr`

This is a parameterless definition of the proposition

$$
\forall u,v:\mathbb R,\quad
0\le u \to 0\le v \to (1\le u \lor 1\le v) \to
|\operatorname{ph}(u+v)-\operatorname{ph}(u)|
\le v\log(u+v+2).
$$

It uses the definition `Formalism.LatticeIndexTer.ph`.

---

## D3. `Formalism.LatticeIndexTer.PhIncrFalse`

This is a parameterless definition of the proposition

$$
\neg\left(
\forall u,v:\mathbb R,\quad
0\le u \to 0\le v \to
|\operatorname{ph}(u+v)-\operatorname{ph}(u)|
\le v\log(u+v+2)
\right).
$$

In contrast with D2, there is no disjunction $1\le u \lor 1\le v$. It uses `Formalism.LatticeIndexTer.ph`.

---

## D4. `Formalism.LatticeIndexTer.PhIncrNat`

This is a parameterless definition of the proposition

$$
\forall u,v:\mathbb N,\quad
\left|
\operatorname{ph}\bigl((u:\mathbb R)+(v:\mathbb R)\bigr)
-\operatorname{ph}(u:\mathbb R)
\right|
\le
(v:\mathbb R)\,
\log\bigl((u:\mathbb R)+(v:\mathbb R)+2\bigr).
$$

All natural-number arguments are coerced to $\mathbb R$ where they appear inside `ph` and the logarithm. It uses `Formalism.LatticeIndexTer.ph`.

---

## D5. `Formalism.LatticeIndexTer.Interlaced`

This defines a predicate with explicit parameters

$$
k:\mathbb N,\qquad c:\operatorname{Fin}(k+1)\to\mathbb R,\qquad
c':\operatorname{Fin}k\to\mathbb R,\qquad S:\mathbb R.
$$

The proposition $\operatorname{Interlaced}(k,c,c',S)$ is the conjunction of:

1. For every $i:\operatorname{Fin}(k+1)$,
   

$$
0\le c(i)\quad\text{and}\quad c(i)\le S.
$$

2. For every $i:\operatorname{Fin}k$,
   

$$
c'(i)\le c(i.\mathrm{castSucc})
   \quad\text{and}\quad
   c(i.\mathrm{succ})\le c'(i),
$$

   where $i.\mathrm{castSucc}$ is the element of $\operatorname{Fin}(k+1)$ with the same underlying natural number as $i$, and $i.\mathrm{succ}$ is the element of $\operatorname{Fin}(k+1)$ with underlying natural number one larger than that of $i$.

---

## D6. `Formalism.LatticeIndexTer.Interlace`

This is a parameterless definition of the proposition

$$
\forall k:\mathbb N,\ \forall c:\operatorname{Fin}(k+1)\to\mathbb R,\ 
\forall c':\operatorname{Fin}k\to\mathbb R,\ 
\forall S,w:\mathbb R,
$$

$$
\operatorname{Interlaced}(k,c,c',S)\to 1\le w\to
$$

$$
\left|
\sum_{i:\operatorname{Fin}(k+1)}\operatorname{ph}(w+c(i))
-
\sum_{i:\operatorname{Fin}k}\operatorname{ph}(w+c'(i))
\right|
\le
(w+2S)\log(w+S+2).
$$

It uses `Formalism.LatticeIndexTer.ph` and `Formalism.LatticeIndexTer.Interlaced`.

---

## D7. `Formalism.LatticeIndexTer.InterlaceFalse`

This is a parameterless definition of the negation of the proposition

$$
\forall k:\mathbb N,\ \forall c:\operatorname{Fin}(k+1)\to\mathbb R,\ 
\forall c':\operatorname{Fin}k\to\mathbb R,\ 
\forall S,w:\mathbb R,
$$

$$
\operatorname{Interlaced}(k,c,c',S)\to 0\le w\to
$$

$$
\left|
\sum_{i:\operatorname{Fin}(k+1)}\operatorname{ph}(w+c(i))
-
\sum_{i:\operatorname{Fin}k}\operatorname{ph}(w+c'(i))
\right|
\le
(w+2S)\log(w+S+2).
$$

Thus it is the negation of the same quantified inequality as in D6, except that the assumption on $w$ is $0\le w$ rather than $1\le w$. It uses `Formalism.LatticeIndexTer.ph` and `Formalism.LatticeIndexTer.Interlaced`.

---

## D8. `Formalism.LatticeIndexTer.InterlaceNat`

This is a parameterless definition of the proposition

$$
\forall k:\mathbb N,\ 
\forall c:\operatorname{Fin}(k+1)\to\mathbb N,\ 
\forall c':\operatorname{Fin}k\to\mathbb N,\ 
\forall S,w:\mathbb N,
$$

$$
\operatorname{Interlaced}\bigl(k,\ \lambda i.(c(i):\mathbb R),\ 
\lambda i.(c'(i):\mathbb R),\ (S:\mathbb R)\bigr)\to
$$

$$
\left|
\sum_{i:\operatorname{Fin}(k+1)}
\operatorname{ph}\bigl((w:\mathbb R)+(c(i):\mathbb R)\bigr)
-
\sum_{i:\operatorname{Fin}k}
\operatorname{ph}\bigl((w:\mathbb R)+(c'(i):\mathbb R)\bigr)
\right|
\le
$$

$$
\bigl((w:\mathbb R)+2(S:\mathbb R)\bigr)
\log\bigl((w:\mathbb R)+(S:\mathbb R)+2\bigr).
$$

All natural-number inputs are coerced to $\mathbb R$ in the real expressions. It uses `Formalism.LatticeIndexTer.ph` and `Formalism.LatticeIndexTer.Interlaced`.

---

## D9. `Formalism.LatticeIndexTer.hookProd`

This defines, with explicit parameter $\mu:\operatorname{YoungDiagram}$, a natural number

$$
\operatorname{hookProd}(\mu)
=
\prod_{x\in \mu.\mathrm{cells}}
\left(
\bigl(\mu.\mathrm{rowLen}(x_1)-x_2\bigr)
+
\bigl(\mu.\mathrm{colLen}(x_2)-x_1\bigr)
-1
\right),
$$

where $x=(x_1,x_2)$ ranges over the finite set of cells $\mu.\mathrm{cells}$. All arithmetic, including subtraction, is in $\mathbb N$, so subtraction is truncated subtraction. The result type is $\mathbb N$.

---

## D10. `Formalism.LatticeIndexTer.HookFact`

This is a parameterless definition of the proposition

$$
\forall \mu:\operatorname{YoungDiagram},\quad
\prod_{i\in \operatorname{range}(\mu.\mathrm{colLen}(0))}
\bigl(\mu.\mathrm{rowLen}(i)\bigr)!
\le
\operatorname{hookProd}(\mu).
$$

The product and inequality are in $\mathbb N$, and $\operatorname{range}(\mu.\mathrm{colLen}(0))$ is the finite set $\{0,\dots,\mu.\mathrm{colLen}(0)-1\}$. It uses `Formalism.LatticeIndexTer.hookProd`.

---

## D11. `Formalism.LatticeIndexTer.HookLog`

This is a parameterless definition of the proposition

$$
\forall \mu:\operatorname{YoungDiagram},
$$

$$
\left(
\sum_{i\in \operatorname{range}(\mu.\mathrm{colLen}(0))}
\log\bigl((\mu.\mathrm{rowLen}(i))!:\mathbb R\bigr)
\right)
-
\bigl((\mu.\mathrm{colLen}(0):\mathbb R)\bigr)^2
\log\bigl((\mu.\mathrm{rowLen}(0):\mathbb R)
+(\mu.\mathrm{colLen}(0):\mathbb R)\bigr)
\le
$$

$$
\log\bigl(\operatorname{hookProd}(\mu):\mathbb R\bigr).
$$

All logarithms are real logarithms, and the factorial is first formed in $\mathbb N$ and then coerced to $\mathbb R$. It uses `Formalism.LatticeIndexTer.hookProd`.
