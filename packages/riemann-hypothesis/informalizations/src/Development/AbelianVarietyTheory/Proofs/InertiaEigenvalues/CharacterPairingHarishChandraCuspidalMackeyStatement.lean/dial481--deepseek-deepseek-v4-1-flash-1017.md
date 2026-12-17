---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/CharacterPairingHarishChandraCuspidalMackeyStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves a Harish-Chandra/Mackey orthogonality theorem for cuspidal character products on general linear groups over a finite prime field. The central idea is that Harish-Chandra products built from cuspidal data are orthogonal unless the data are permutations, and a squarefree product has normalized self-pairing one.

Fix a prime $q$ and write $G_d=\mathrm{GL}_d(\mathbb F_q)$. A label is a pair $(d,\chi)$ where $\chi:G_d\to\mathbb C$. The total degree of a finite list $L$ of labels is $D(L)=\sum_{(d,\chi)\in L}d$. A function $\chi:G_d\to\mathbb C$ is cuspidal in the source's sense when $d>0$, the imported irreducibility predicate holds for $\chi$, and for every $0<a<d$ the imported operation `res` applied to $a$, $d-a$, and $\chi$ vanishes at $(1,1)$.

For a list $L$ and a natural number $n$, let $H_L^{(n)}:G_n\to\mathbb C$ be the Harish-Chandra cuspidal product attached to $L$. It is defined recursively: for the empty list, $H_\emptyset^{(n)}$ is the constant function $1$; if $L=(d,\chi)::M$, then $H_L^{(n)}$ is obtained by applying the imported Harish-Chandra construction `hc` to $d$, the total degree $D(M)$, $\chi$, and $H_M^{(D(M))}$, and then evaluating the resulting function on $G_n$. The source does not unfold `hc`. For a finite group $K$, the normalized character pairing is
$$ B_K(\alpha,\beta)=\frac{1}{|K|}\sum_{x\in K}\alpha(x)\beta(x^{-1}). $$
This is the source's bilinear pairing, using the inverse and no complex conjugation.

The main theorem states the following. Let $L$ and $L'$ be finite lists of labels, let $n$ be a natural number, and assume $D(L)=D(L')=n$. Assume also that every second component of a label occurring in $L$ or in $L'$ is cuspidal. Then:
1. If $L$ is not a permutation of $L'$, then $B_{G_n}(H_L^{(n)},H_{L'}^{(n)})=0$.
2. If no label occurs twice in $L$, then $B_{G_n}(H_L^{(n)},H_L^{(n)})=1$.

The proof is a direct application of the previously established cuspidal-product pairing lemma. The primality of $q$ is used to form the finite field $\mathbb F_q$ and the finite groups $G_d$. The degree equalities are used to regard both Harish-Chandra products as functions on the same group $G_n$, so that their pairing is defined. The cuspidality hypotheses are exactly the hypotheses of the cuspidal-product pairing calculation. That calculation, via the Harish-Chandra/Mackey orthogonality computation, gives vanishing for non-permutation lists and gives the normalized self-pairing $1$ for a list with no repeated label. The non-permutation condition is used for the vanishing conclusion, and the no-repetition condition is used for the unit self-pairing conclusion.
