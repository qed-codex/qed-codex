---
module: "src/Formalism/TameInertiaTowers/CentralOrderTwo/TwoAdic.lean"
declarations: ["Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.vEq", "Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.vNat", "Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.pow_sub_one_ne", "Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.sq_split", "Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.val_even", "Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.val_odd", "Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.powEq", "Formalism.TwoAdicCyclotomicDecomposition.twoAdicVal", "Formalism.TwoAdicCyclotomicDecomposition.twoAdicOrder"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "27ad8f63b368fd55da7714a91035887cc193de908093c2e99cfdc5a57813c46d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 0, "verified": 9, "wrong": 1}
---

# Setting

This module introduces no new definitions, structures, classes, or notation. The first eight lemmas are in the namespace `Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation`; the last two theorems are in the parent namespace `Formalism.TwoAdicCyclotomicDecomposition` and use the earlier lemmas by their short names.

There are no ambient section variables or global hypotheses. Every declaration explicitly quantifies its parameters. All quantified types lie in `Type`; there are no universe parameters. In several proofs the primality of $2$ is installed as a local instance, but this is not an assumption in any statement.

For readability, write

$$
v_2^{\mathrm{int}}(z)=\operatorname{padicValInt}(2,z)\in\mathbb N
\quad (z\in\mathbb Z),
\qquad
v_2^{\mathrm{nat}}(e)=\operatorname{padicValNat}(2,e)\in\mathbb N
\quad (e\in\mathbb N).
$$

Also write $\operatorname{ord}(x)$ for the multiplicative order of $x$, and $[a]_{2^N}$ for the class of an integer $a$ in $\mathbb Z/2^N\mathbb Z$.

---

## D1. `Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.vEq`

For every integer $z$ and every hypothesis $z\neq 0$,

$$
\bigl(v_2^{\mathrm{int}}(z):\mathbb N_\infty\bigr)
=
\operatorname{emultiplicity}_{\mathbb Z}(2,z),
$$

where the $2$ on the right is regarded as an integer. The parameters $z$ and the nonzero hypothesis are explicit.

Proof: the proof installs primality of $2$. It rewrites the integer valuation as the natural valuation of $|z|$, applies the standard identity relating natural valuation and extended multiplicity, and then uses the compatibility of extended multiplicity with absolute value on integers. The final equality is definitional.

---

## D2. `Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.vNat`

For every natural number $e$ and every hypothesis $e\neq 0$,

$$
\bigl(v_2^{\mathrm{nat}}(e):\mathbb N_\infty\bigr)
=
\operatorname{emultiplicity}_{\mathbb Z}(2,(e:\mathbb Z)).
$$

The parameters $e$ and the nonzero hypothesis are explicit.

Proof: the proof installs primality of $2$, applies the standard identity relating natural valuation and extended multiplicity for nonzero natural numbers, and then rewrites the extended multiplicity of the coerced natural number as the extended multiplicity of the corresponding integer. The final equality is definitional.

---

## D3. `Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.pow_sub_one_ne`

For every integer $a$, every hypothesis $a^2\neq 1$, every natural number $e$, and every hypothesis $0<e$,

$$
a^e-1\neq 0.
$$

All parameters $a$, the hypothesis $a^2\neq 1$, the exponent $e$, and the positivity hypothesis are explicit.

Proof: assume $a^e-1=0$, so $a^e=1$. Taking absolute values gives $|a|^e=1$. Since $|a|\ge 0$ and $e>0$, it follows that $|a|=1$. Hence $a^2=|a|^2=1$, contradicting the hypothesis $a^2\neq 1$.

---

## D4. `Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.geom_odd`

For every integer $a$, every hypothesis that $a$ is odd, and every natural number $n$,

$$
\operatorname{Odd}\!\left(\sum_{i=0}^{n-1} a^i\right)
\longleftrightarrow
\operatorname{Odd}(n).
$$

The parameters $a$, the oddness hypothesis on $a$, and $n$ are explicit. The sum is the finite sum over $i=0,\dots,n-1$, with the empty sum interpreted as $0$.

Proof: induction on $n$. The case $n=0$ is immediate. In the successor step, write

$$
\sum_{i=0}^{n} a^i
=
\left(\sum_{i=0}^{n-1} a^i\right)+a^n.
$$

Since $a$ is odd, $a^n$ is odd, hence not even. The proof combines the induction hypothesis with the parity rule for adding an odd number and the parity rule for adding one to a natural number.

---

## D5. `Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.sq_split`

For every integer $a$ and every hypothesis $a^2\neq 1$,

$$
v_2^{\mathrm{int}}(a^2-1)
=
v_2^{\mathrm{int}}(a-1)+v_2^{\mathrm{int}}(a+1).
$$

Both parameters $a$ and the hypothesis $a^2\neq 1$ are explicit.

Proof: the hypothesis $a^2\neq 1$ implies $a-1\neq 0$ and $a+1\neq 0$. The proof factors

$$
a^2-1=(a-1)(a+1)
$$

and applies the additivity of the integer $2$-adic valuation on a product of two nonzero integers. Primality of $2$ is installed locally but is not part of the statement.

---

## D6. `Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.val_even`

For every integer $a$, every hypothesis that $a$ is odd, every hypothesis $a^2\neq 1$, every natural number $e$, every hypothesis $0<e$, and every hypothesis that $e$ is even,

$$
v_2^{\mathrm{int}}(a^e-1)+1
=
v_2^{\mathrm{int}}(a^2-1)+v_2^{\mathrm{nat}}(e).
$$

All parameters $a$, oddness of $a$, $a^2\neq 1$, $e$, positivity of $e$, and evenness of $e$ are explicit.

Proof: the proof installs primality of $2$. It first uses D3 to obtain $a^e-1\neq 0$, and directly proves $a-1\neq 0$ and $a+1\neq 0$. Since $a$ is odd, $2$ divides $a-1$ but $2$ does not divide $a$. With these divisibility facts and evenness of $e$, the proof applies the standard integer $2$-adic LTE formula for $a^e-1^e$. It rewrites the resulting extended-multiplicity terms as integer and natural valuations using D1 and D2, and then replaces the valuation of $a^2-1$ by the sum of the valuations of $a-1$ and $a+1$ using D5. The final step is arithmetic.

---

## D7. `Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.val_odd`

For every integer $a$, every hypothesis that $a$ is odd, every hypothesis $a^2\neq 1$, every natural number $e$, and every hypothesis that $e$ is odd,

$$
v_2^{\mathrm{int}}(a^e-1)
=
v_2^{\mathrm{int}}(a-1).
$$

All parameters $a$, oddness of $a$, $a^2\neq 1$, $e$, and oddness of $e$ are explicit.

Proof: the proof installs primality of $2$ and shows $a-1\neq 0$. It applies D4 to $a$ and the odd exponent $e$, obtaining that the geometric sum

$$
S=\sum_{i=0}^{e-1}a^i
$$

is odd. Hence $S\neq 0$ and $2$ does not divide $S$. The proof rewrites

$$
a^e-1=(a-1)S
$$

and applies additivity of the $2$-adic valuation on the product $(a-1)S$. Since $S$ is odd, its valuation is zero, so the valuation of $a^e-1$ equals the valuation of $a-1$.

---

## D8. `Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.powEq`

For every natural numbers $N$ and $m$, every integer $a$, and every hypothesis $a^m-1\neq 0$,

$$
([a]_{2^N})^m=1
\longleftrightarrow
N\le v_2^{\mathrm{int}}(a^m-1).
$$

All parameters $N$, $m$, $a$, and the nonzero hypothesis are explicit.

Proof: the proof installs primality of $2$. It translates the equality $([a]_{2^N})^m=1$ into the statement that the integer $a^m-1$ maps to zero in $\mathbb Z/2^N\mathbb Z$. By the standard integer congruence criterion in `ZMod`, this is equivalent to $2^N\mid a^m-1$. Finally, the standard valuation-divisibility criterion for $2$-adic valuations gives the equivalence with $N\le v_2^{\mathrm{int}}(a^m-1)$, using the nonzero hypothesis to exclude the zero case. No earlier declaration from this module is used.

---

## D9. `Formalism.TwoAdicCyclotomicDecomposition.twoAdicVal`

The theorem has no explicit parameters. Its conclusion is the proposition `Formalism.TwoAdicCyclotomicDecomposition.TwoAdicVal`. Concretely, it states the following.

For every integer $a$, if $a$ is odd and $a^2\neq 1$, then for every natural number $e$ with $0<e$,

$$
v_2^{\mathrm{int}}(a^e-1)
=
\begin{cases}
v_2^{\mathrm{int}}(a^2-1)+v_2^{\mathrm{nat}}(e)-1,
& \text{if }e\text{ is even},\\[2mm]
v_2^{\mathrm{int}}(a-1),
& \text{if }e\text{ is odd},
\end{cases}
$$

and also

$$
v_2^{\mathrm{int}}(a^e-1)
\le
v_2^{\mathrm{int}}(a^2-1)+\lfloor \log_2 e\rfloor.
$$

Here $\lfloor \log_2 e\rfloor$ is the natural logarithm base $2$.

Proof: the proof introduces $a$, the oddness hypothesis, the hypothesis $a^2\neq 1$, $e$, and the positivity hypothesis, and splits on whether $e$ is even.

If $e$ is even, D6 gives

$$
v_2^{\mathrm{int}}(a^e-1)+1
=
v_2^{\mathrm{int}}(a^2-1)+v_2^{\mathrm{nat}}(e).
$$

Rearranging gives the displayed equality in the even case. The standard bound $v_2^{\mathrm{nat}}(e)\le \lfloor \log_2 e\rfloor$ then yields the required inequality.

If $e$ is odd, D7 gives

$$
v_2^{\mathrm{int}}(a^e-1)
=
v_2^{\mathrm{int}}(a-1),
$$

which is the displayed equality in the odd case. D5 gives

$$
v_2^{\mathrm{int}}(a^2-1)
=
v_2^{\mathrm{int}}(a-1)+v_2^{\mathrm{int}}(a+1).
$$

Since all valuations are natural numbers, this implies the required inequality

$$
v_2^{\mathrm{int}}(a^e-1)
\le
v_2^{\mathrm{int}}(a^2-1)+\lfloor \log_2 e\rfloor.
$$

The proof finishes by arithmetic.

---

## D10. `Formalism.TwoAdicCyclotomicDecomposition.twoAdicOrder`

The theorem has no explicit parameters. Its conclusion is the proposition `Formalism.TwoAdicCyclotomicDecomposition.TwoAdicOrder`. Concretely, it states the following.

For every natural number $N$ and every integer $a$, if $a$ is odd and $a^2\neq 1$, then

$$
\operatorname{ord}\bigl([a]_{2^N}\bigr)
=
\begin{cases}
1, & \text{if }[a]_{2^N}=1,\\[2mm]
2^{\max\left(1,\;N+1-v_2^{\mathrm{int}}(a^2-1)\right)},
& \text{otherwise},
\end{cases}
$$

where the subtraction $N+1-v_2^{\mathrm{int}}(a^2-1)$ is natural-number subtraction and $\operatorname{ord}$ is taken in the multiplicative monoid $\mathbb Z/2^N\mathbb Z$.

Proof: the proof introduces $N$, $a$, the oddness hypothesis, and the hypothesis $a^2\neq 1$, and installs primality of $2$. It splits on whether $[a]_{2^N}=1$.

If $[a]_{2^N}=1$, then its multiplicative order is $1$, matching the first branch.

Otherwise, put

$$
V=v_2^{\mathrm{int}}(a^2-1),
\qquad
K=\max(1,N+1-V).
$$

For every $j\ge 1$, D6 with exponent $2^j$ gives

$$
v_2^{\mathrm{int}}(a^{2^j}-1)+1=V+j,
$$

because $v_2^{\mathrm{nat}}(2^j)=j$. Also, D8 together with D3 gives, for every $j$,

$$
([a]_{2^N})^{2^j}=1
\longleftrightarrow
N\le v_2^{\mathrm{int}}(a^{2^j}-1).
$$

Since $K\ge 1$, write $K=n+1$. The proof applies the standard criterion for an element to have order a prime power, with prime $2$, to show that the order is $2^{n+1}=2^K$. It checks the two required power conditions as follows.

- For the exponent $2^n$: if $n=0$, then the class is not $1$ by the branch assumption. If $n>0$, then $K>1$, so $K=N+1-V$. The valuation identity for $j=n$ gives
  

$$
v_2^{\mathrm{int}}(a^{2^n}-1)=N-1,
$$

  so the power is not $1$.
- For the exponent $2^{n+1}$: since $K\ge N+1-V$, the valuation identity for $j=n+1$ gives
  

$$
v_2^{\mathrm{int}}(a^{2^{n+1}}-1)\ge N,
$$

  so the corresponding power is $1$.

Thus the order is $2^K=2^{\max(1,N+1-V)}$, matching the second branch.
