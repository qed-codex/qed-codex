---
module: "src/Formalism/LogVandermondeBounds/UpperPlace.lean"
declarations: ["Formalism.LogVandermondeBounds.StandardLattice.UpperPlace"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "24a51009ce5b679326ac2b3ee3b8000bbf4b7985ff0bb00eebefe1ee900d5613", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.LogVandermondeBounds.StandardLattice`, with `open Finset` in effect. No ambient variables or section hypotheses are declared at the top of the module. The single declaration is a definition of a proposition, not a theorem, instance, structure, or class. It has no explicit parameters; all variables are quantified inside its body. The declaration is not marked noncomputable. All quantified real-number variables have type `ℝ`, all natural-number variables have type `ℕ`, and the sequences are functions `ℕ → ℝ`. The result type is `Prop`.

## D1. `Formalism.LogVandermondeBounds.StandardLattice.UpperPlace`

`UpperPlace` is defined to be the following proposition.

For all real numbers $\varepsilon$ and $x$, if

$$
0<\varepsilon \quad\text{and}\quad 1\le x,
$$

then for all natural numbers $k,m$, all real numbers $\Delta,C_3$, and all sequences

$$
u,v,b,w:\mathbb N\to\mathbb R,
$$

if the following hypotheses hold, in order:

1. $2\le m$;
2. $m$ is even;
3. $2\le k$;
4. the real cast of $m$ is at most the real cast of $k$;
5. $1\le \Delta$;
6. $1\le C_3$;
7. the predicate
   

$$
\operatorname{PlaceData}\bigl(x,\Delta,x\exp(x^\varepsilon),\exp(x^\varepsilon),k,m,u,v,b,w\bigr)
$$

   holds;
8. for all natural $i,j$, if $i<j$ and $j<k$, then
   

$$
1\le u_i-u_j;
$$

then the following three assertions hold:

1. 

$$
0<\operatorname{dimVN}(u,k);
$$

2. 

$$
0<\operatorname{dTau}\bigl(k,m,\operatorname{rowPar}(k,v,b)\bigr);
$$

3. the logarithmic inequality

$$
\begin{aligned}
&\log\!\left(
4\,\operatorname{dTau}\bigl(k,m,\operatorname{rowPar}(k,v,b)\bigr)\,
\left(
C_3\cdot (k-1+\lfloor m/2\rfloor)\cdot \lfloor m/2\rfloor
\cdot (k-1+m)\cdot (v_0+b_{m-1})
\right)^{(k-1+\lfloor m/2\rfloor)\lfloor m/2\rfloor}
\right) \\
&\qquad - \log\bigl(\operatorname{dimVN}(u,k)\bigr) \\
&\qquad\le k\,m\left(\log C_3+5\log(2k)+5x^\varepsilon+10\right).
\end{aligned}
$$

In the displayed expression, the occurrences of $k-1$, $m-1$, and $m/2$ are natural-number subtraction and natural-number division as written in the source, then cast to real numbers where they appear as real factors; the exponent is a natural-number product. The symbols $x^\varepsilon$ denote real exponentiation. The terms $\operatorname{dimVN}$, $\operatorname{dTau}$, $\operatorname{rowPar}$, and $\operatorname{PlaceData}$ are the earlier definitions with those full names.
