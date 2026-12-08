---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraProductListIsCharacterAndPermInvari.lean"
declarations: ["GlobalTheory.GLqPerm.isChar_one", "GlobalTheory.GLqPerm.isClass_of_isChar", "GlobalTheory.GLqPerm.isChar_hcL", "GlobalTheory.GLqPerm.degL_perm", "GlobalTheory.GLqPerm.hcL_perm", "GlobalTheory.gl_list_product_perm_char"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d5b5db8343383a24ea37fa389d3a99ea95a87a0a38a23e552ef7b6cb8f3408dc", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 2, "verified": 6, "wrong": 0}
---

# Setting

The module works with complex-valued functions and lists of such functions on the groups $G_g(n)=\mathrm{GL}_n(\mathbb Z/g\mathbb Z)$ denoted in the reference material by `Gn g n`. The relevant function-space predicates `IsChar`, `IsClass`, and the Harish-Chandra induction operations `hc`, `hcL`, `degL` are those of the reference material. Lists occurring below are lists of elements of `Pc g`; for an element $p$, write its first component as $d_p\in\mathbb N$ and its second component as the complex-valued function $\chi_p$.

The module opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and opens the scoped namespace `Classical`. The first two declarations are in the namespace `GlobalTheory.GLqPerm` and concern an arbitrary group $G$. After D2 the module fixes an implicit natural number $g$ together with the instance assumption `[Fact g.Prime]`; this ambient assumption applies to D3–D7. D8 is stated outside the `GlobalTheory.GLqPerm` namespace, with the prime assumption and all arguments explicit. The generic group in D1 and D2 is a type in `Type` with a group structure, not an arbitrary universe. All listed declarations are theorems; no new noncomputable definitions are introduced.

---

## D1. `GlobalTheory.GLqPerm.isChar_one`

For any type $G$ in `Type` with a group structure, the constant function on $G$ with value $1\in\mathbb C$ satisfies `IsChar`:

$$
\operatorname{IsChar}\bigl(G\to\mathbb C,\ x\mapsto 1\bigr).
$$

Proof: choose the finite-dimensional complex representation of $G$ obtained from the trivial representation of $G$ on $\mathbb C$. Its character at any $x\in G$ is the trace of the identity linear map on the one-dimensional complex space $\mathbb C$, which is $1$. Thus the trivial representation witnesses the required `IsChar` statement.

---

## D2. `GlobalTheory.GLqPerm.isClass_of_isChar`

Let $G$ be a type in `Type` with a group structure, let $\chi:G\to\mathbb C$, and assume $h:\operatorname{IsChar}(\chi)$. Then

$$
\operatorname{IsClass}(\chi),
$$

i.e.

$$
\forall x\,y:G,\quad \chi(yxy^{-1})=\chi(x).
$$

Proof: from $h$, obtain a finite-dimensional complex representation $V$ whose character equals $\chi$. For arbitrary $x,y:G$, rewrite both sides using the equality between the character of $V$ and $\chi$. The desired identity becomes invariance of the character of $V$ under conjugation by $y$, which is supplied by `FDRep.char_conj`.

---

## D3. `GlobalTheory.GLqPerm.isChar_hcL`

Let $g$ be a natural number with `[Fact g.Prime]`. Let $L$ be a list of elements of `Pc g`. Assume

$$
\forall p\in L,\quad \operatorname{IsChar}(\chi_p),
$$

where $\chi_p$ is the second component of $p$. Then

$$
\operatorname{IsChar}\bigl(\operatorname{hcL}(L,\operatorname{degL} L)\bigr).
$$

Here `hcL L (degL L)` is the Harish-Chandra product associated to the list $L$ at degree `degL L`.

Proof: proceed by induction on the list $L$.

- For the empty list, `hcL [] (degL [])` is the constant function $1$, and D1, `isChar_one`, shows that it is a character.

- For a cons $p::L$, let $d_p$ be the first component of $p$ and $\chi_p$ its second component. The definitional recursion for `hcL` gives
  

$$
\operatorname{hcL}(p::L,\operatorname{degL}(p::L))
  =
  \operatorname{hc}\bigl(d_p,\operatorname{degL}L,\chi_p,
  \operatorname{hcL}(L,\operatorname{degL}L),\operatorname{degL}(p::L)\bigr).
$$

  Also $\operatorname{degL}(p::L)=d_p+\operatorname{degL}L$. The induction hypothesis applied to the tail $L$, using the restriction of the hypothesis on all entries of $p::L$, shows that `hcL L (degL L)` is a character. The hypothesis on $p$ shows that $\chi_p$ is a character. The first conjunct of
  `GlobalTheory.T.harishChandra_induction_character_restriction_decomp`
  with $a=d_p$, $b=\operatorname{degL}L$, and $n=\operatorname{degL}(p::L)$, together with the equality $n=a+b$, then gives that the Harish-Chandra induction of these two characters is again a character.

---

## D4. `GlobalTheory.GLqPerm.degL_perm`

Let $g$ be as in the ambient prime assumption, and let $L,L'$ be lists of elements of `Pc g`. If $h:L$ is a permutation of $L'$, then

$$
\operatorname{degL} L=\operatorname{degL} L'.
$$

Proof: by definition, `degL` maps each entry $p$ to its first component $d_p$ and sums the resulting natural numbers. The permutation $h$ maps to a permutation of the corresponding lists of natural numbers. The sum of a list of natural numbers is unchanged under permutation, giving the equality.

---

## D5. `GlobalTheory.GLqPerm.hc_congr_mid`

Let $g$ be as in the ambient prime assumption. For natural numbers $a,n,m,m'$, a function $\alpha:\mathrm{Gn g a} \to\mathbb C$, and a family $F$ assigning to every natural number $m$ a function `Gn g m` $\to\mathbb C$, if $m=m'$, then

$$
\operatorname{hc}(a,m,\alpha,F_m,n)
=
\operatorname{hc}(a,m',\alpha,F_{m'},n).
$$

Proof: substituting the equality $m=m'$ makes both sides syntactically the same, so the result is reflexivity. No earlier module theorem is used.

---

## D6. `GlobalTheory.GLqPerm.hc_congr_left`

Let $g$ be as in the ambient prime assumption. For natural numbers $c,n,m,m'$, a function $\gamma:\mathrm{Gn g c} \to\mathbb C$, and a family $F$ assigning to every natural number $m$ a function `Gn g m` $\to\mathbb C$, if $m=m'$, then

$$
\operatorname{hc}(m,c,F_m,\gamma,n)
=
\operatorname{hc}(m',c,F_{m'},\gamma,n).
$$

Proof: substituting the equality $m=m'$ makes both sides identical, so the result is reflexivity. No earlier module theorem is used.

---

## D7. `GlobalTheory.GLqPerm.hcL_perm`

Let $g$ be as in the ambient prime assumption. Let $L,L'$ be lists of elements of `Pc g`, and assume $h:L$ is a permutation of $L'$. Assume also that every second component occurring in $L$ is a character:

$$
\forall p\in L,\quad \operatorname{IsChar}(\chi_p).
$$

Then for every natural number $n$ with $n=\operatorname{degL}L$,

$$
\operatorname{hcL}(L,n)=\operatorname{hcL}(L',n).
$$

No character assumption on $L'$ is required.

Proof: proceed by induction on the permutation $h$.

- Identity case: $L=L'$, and the two sides are identical.

- Cons case: suppose the permutation is obtained by prefixing the same entry $p$ to a permutation between tails $L_1$ and $L_2$. Rewrite both sides using the recursion `hcL_cons`. Apply the induction hypothesis to the tails, with the character hypothesis restricted to the tail. This reduces the desired equality to a comparison of two `hc` expressions with the same left factor and with middle degrees $\operatorname{degL}L_1$ and $\operatorname{degL}L_2$. D4 gives $\operatorname{degL}L_1=\operatorname{degL}L_2$, and D5, `hc_congr_mid`, then finishes the comparison.

- Swap case: suppose the permutation swaps two adjacent entries $x$ and $y$ in front of a tail $T$. Write $x=(a,\alpha)$, $y=(b,\beta)$, put $c=\operatorname{degL}T$, and put $\gamma=\operatorname{hcL}(T,c)$. The character hypothesis gives that $\alpha$ and $\beta$ are characters, so D2 shows they are class functions. D3 applied to the tail, followed by D2, shows that $\gamma$ is a class function. Rewrite both sides using `hcL_cons`, so that the two sides are nested `hc` expressions involving $\alpha,\beta,\gamma$. Use D5 to adjust the middle degrees so that the outer factors have the needed degrees. Then apply
  `GlobalTheory.T.harishChandraInductionExteriorProduct_assoc_comm`
  to the triples $(b,a,c)$ with characters $(\beta,\alpha,\gamma)$ and $(a,b,c)$ with characters $(\alpha,\beta,\gamma)$. Its associativity clause reassociates both sides, and its commutativity clause swaps the two adjacent Harish-Chandra inductions. Finally D6, `hc_congr_left`, together with commutativity of addition, reconciles the remaining middle-degree parameters.

- Transitivity case: suppose $L$ is a permutation of an intermediate list $M$, and $M$ is a permutation of $L'$. Apply the induction hypothesis for the first permutation to obtain
  

$$
\operatorname{hcL}(L,n)=\operatorname{hcL}(M,n),
$$

  using the given character hypothesis on $L$. Membership in $M$ follows from membership in $L$ via the first permutation. The degree equality needed for the second permutation follows from D4, `degL_perm`, applied to the first permutation. Then apply the induction hypothesis for the second permutation to obtain
  

$$
\operatorname{hcL}(M,n)=\operatorname{hcL}(L',n),
$$

  and combine the two equalities.

---

## D8. `GlobalTheory.gl_list_product_perm_char`

For every natural number $g$ with `[Fact g.Prime]`, every pair of lists $L,L'$ of elements of `Pc g`, and every natural number $n$, if

$$
n=\operatorname{degL}L
$$

and

$$
\forall p\in L,\quad \operatorname{IsChar}(\chi_p),
$$

then the following conjunction holds:

$$
\operatorname{IsChar}\bigl(\operatorname{hcL}(L,n)\bigr)
$$

and

$$
L\text{ is a permutation of }L'
\;\Longrightarrow\;
\operatorname{hcL}(L,n)=\operatorname{hcL}(L',n).
$$

Proof: first substitute the equality $n=\operatorname{degL}L$. The first component of the conclusion is then exactly D3, `isChar_hcL`, applied to $L$ and the given character hypothesis. For the second component, if $L$ is a permutation of $L'$, apply D7, `hcL_perm`, with the same character hypothesis, the natural number $\operatorname{degL}L$, and the reflexive equality $\operatorname{degL}L=\operatorname{degL}L$. This gives the required equality after the substitution.
