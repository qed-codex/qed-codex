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

Fix a prime $q$ and write $G_d=\mathrm{GL}_d(\mathbb F_q)$. A label is a pair $(d,\chi)$ where $\chi:G_d\to\mathbb C$. The total degree of a finite list $L$ of labels is $D(L)=\sum_{(d,\chi)\in L}d$. For $0\le a\le n$, let $P_{a,n-a}\le G_n$ be the standard block upper-triangular parabolic subgroup of matrices whose lower-left $(n-a)\times a$ block vanishes, and for $x\in P_{a,n-a}$ let $\operatorname{tl}_a(x)\in G_a$ and $\operatorname{br}_{a,n-a}(x)\in G_{n-a}$ denote its upper-left $a\times a$ and lower-right $(n-a)\times(n-a)$ diagonal blocks. The Harish-Chandra (parabolic) restriction of $\chi:G_n\to\mathbb C$ to $G_a\times G_{n-a}$ is
$$ \operatorname{res}_{a,n-a}(\chi)(h_1,h_2) = q^{-a(n-a)}\sum_{\substack{x\in P_{a,n-a}\\ \operatorname{tl}_a(x)=h_1,\,\operatorname{br}_{a,n-a}(x)=h_2}}\chi(x). $$
A function $\chi:G_d\to\mathbb C$ is cuspidal when $d>0$, $\chi$ is the character of a simple finite-dimensional complex representation of $G_d$, and $\operatorname{res}_{a,d-a}(\chi)(1,1)=0$ for every $0<a<d$.

Given $\alpha:G_a\to\mathbb C$ and $\beta:G_b\to\mathbb C$, their Harish-Chandra product $\operatorname{hc}_{a,b}(\alpha,\beta):G_n\to\mathbb C$ is
$$ \operatorname{hc}_{a,b}(\alpha,\beta)(x) = \frac{1}{|P_{a,n-a}|}\sum_{\substack{y\in G_n\\ y^{-1}xy\in P_{a,n-a}}}\alpha\bigl(\operatorname{tl}_a(y^{-1}xy)\bigr)\,\beta\bigl(\operatorname{br}_{a,b}(y^{-1}xy)\bigr), $$
where $\operatorname{br}_{a,b}$ extracts the $b\times b$ block starting at index $a$ (extended by zero outside $n$ and mapped to $G_b$ via unit-part extraction). For a list $L$ and a natural number $n$, the iterated Harish-Chandra product $H_L^{(n)}:G_n\to\mathbb C$ is defined recursively: for the empty list, $H_\emptyset^{(n)}$ is the constant function $1$; if $L=(d,\chi)::M$, then $H_L^{(n)}=\operatorname{hc}_{d,D(M)}\bigl(\chi,H_M^{(D(M))}\bigr)$ on $G_n$. For a finite group $K$, the normalized bilinear character pairing (using inversion rather than complex conjugation) is
$$ B_K(\alpha,\beta)=\frac{1}{|K|}\sum_{x\in K}\alpha(x)\beta(x^{-1}). $$

The main theorem states the following. Let $L$ and $L'$ be finite lists of labels, let $n$ be a natural number, and assume $D(L)=D(L')=n$. Assume also that every second component of a label occurring in $L$ or in $L'$ is cuspidal. Then:
1. If $L$ is not a permutation of $L'$, then $B_{G_n}(H_L^{(n)},H_{L'}^{(n)})=0$.
2. If no label occurs twice in $L$, then $B_{G_n}(H_L^{(n)},H_L^{(n)})=1$.

The proof is a direct application of the previously established cuspidal-product pairing lemma. The primality of $q$ is used to form the finite field $\mathbb F_q$ and the finite groups $G_d$. The degree equalities are used to regard both Harish-Chandra products as functions on the same group $G_n$, so that their pairing is defined. The cuspidality hypotheses are exactly the hypotheses of the cuspidal-product pairing calculation. That calculation, via the Harish-Chandra/Mackey orthogonality computation, gives vanishing for non-permutation lists and gives the normalized self-pairing $1$ for a list with no repeated label. The non-permutation condition is used for the vanishing conclusion, and the no-repetition condition is used for the unit self-pairing conclusion.
