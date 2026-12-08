---
module: "src/Lemmata/GeneralBFactSecondLast/Imports.lean"
declarations: ["Bl.general_b_fact_second_last.goal1"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "050a5c2d7c2e5d25cfa535a9cf31d5b7291cb78cdea640cee540aa88aec5ec7f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `Bl.general_b_fact_second_last`. There are no section variables, global assumptions, or additional notation introduced once for all declarations. The only declaration is a theorem, so there is no noncomputable definition to record.

All objects in the theorem are fixed at universe level $0$: the integer type $\mathbb Z$, the natural number type $\mathbb N$, the finite types $\operatorname{Fin} S$, and all function types involved lie in `Type 0`, not in a higher universe. The notation $|x|$ denotes the integer absolute value, and powers such as $B^{m.\mathrm{val}}$ are integer powers with a natural exponent.

## D1. `Bl.general_b_fact_second_last.goal1`

### Statement

For every integer $B$, every natural number $S$ (an implicit parameter), and every function

$$
c : \operatorname{Fin} S \to \mathbb Z,
$$

assume:

1. For every $m : \operatorname{Fin} S$,
   

$$
|c(m)| < B.
$$

2. The finite sum
   

$$
\sum_{m : \operatorname{Fin} S} c(m)\, B^{m.\mathrm{val}}
$$

   is equal to $0$ in $\mathbb Z$. Here $m.\mathrm{val}$ is the natural-number value of the finite index $m$.

Then the conclusion is:

$$
\forall m : \operatorname{Fin} S,\quad c(m)=0.
$$

Thus, under a strict absolute-value bound $|c(m)|<B$, a polynomial-type sum $\sum c(m)B^m$ vanishing at $B$ forces every coefficient $c(m)$ to vanish.

### Proof

The proof proceeds by induction on $S$.

- **Base case $S=0$.**  
  There is no element $m : \operatorname{Fin} 0$, so the conclusion “for all $m : \operatorname{Fin} 0$, $c(m)=0$” is vacuous. The proof eliminates the impossible index $m$.

- **Inductive step $S=n+1$.**  
  Assume the theorem has been proved for length $n$. Introduce
  

$$
c : \operatorname{Fin}(n+1)\to \mathbb Z,
$$

  the bound hypothesis
  

$$
\forall m : \operatorname{Fin}(n+1),\ |c(m)|<B,
$$

  and the vanishing sum hypothesis.

  First, the proof derives $0<B$. Indeed, $0\le |c(0)|$ by `abs_nonneg`, and $|c(0)|<B$, so $0<B$.

  Next, the sum over $\operatorname{Fin}(n+1)$ is split at the zeroth term using `Fin.sum_univ_succ`:
  

$$
c(0)\,B^0
  +
  \sum_{i:\operatorname{Fin} n} c(i.\mathrm{succ})\,B^{(i.\mathrm{succ}).\mathrm{val}}
  =0.
$$

  The proof then rewrites the tail sum. It shows
  

$$
\sum_{i:\operatorname{Fin} n} c(i.\mathrm{succ})\,B^{(i.\mathrm{succ}).\mathrm{val}}
  =
  B\sum_{i:\operatorname{Fin} n} c(i.\mathrm{succ})\,B^{i.\mathrm{val}}.
$$

  This uses `Finset.mul_sum` to factor $B$ out of the finite sum, then `Finset.sum_congr` to compare summands, and finally `Fin.val_succ`, `pow_succ`, and ring simplification to identify
  

$$
B^{(i.\mathrm{succ}).\mathrm{val}}=B^{i.\mathrm{val}+1}=B^{i.\mathrm{val}}B.
$$

  Using $B^0=1$ and the value of the zero index, the vanishing hypothesis becomes
  

$$
c(0)+B T=0,
  \qquad
  \text{where}\quad
  T=\sum_{i:\operatorname{Fin} n} c(i.\mathrm{succ})\,B^{i.\mathrm{val}}.
$$

  Hence
  

$$
c(0)=B(-T),
$$

  so $B$ divides $c(0)$. Since also $|c(0)|<B$, the integer divisibility lemma `Int.eq_zero_of_abs_lt_dvd` gives
  

$$
c(0)=0.
$$

  Substituting $c(0)=0$ into $c(0)+BT=0$ leaves
  

$$
BT=0.
$$

  Since $0<B$, in particular $B\ne 0$. Using `mul_eq_zero`, the proof concludes $T=0$.

  Now the induction hypothesis is applied to the tail coefficient function
  

$$
i:\operatorname{Fin} n \mapsto c(i.\mathrm{succ}).
$$

  The required bound holds because it is inherited from the bound on $c$, and the required vanishing sum is exactly $T=0$. Therefore
  

$$
\forall i:\operatorname{Fin} n,\quad c(i.\mathrm{succ})=0.
$$

  Finally, an arbitrary index $m:\operatorname{Fin}(n+1)$ is split using `Fin.cases` into the zero case $m=0$ and the successor case $m=i.\mathrm{succ}$. In the first case $c(0)=0$; in the second case $c(i.\mathrm{succ})=0$ by the induction hypothesis. Hence every coefficient $c(m)$ is zero.
