---
module: "src/Development/AbelianVarietyTheory/Proofs/UnitaryExistence/ExistsNsmulIntegersMem.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central result is an elementary membership fact for adic completions of number fields: for a nonzero prime ideal $\mathfrak p$ of the ring of integers, the positive integer equal to the absolute norm of $\mathfrak p$ maps into the $\mathfrak p$-adic completion with absolute value strictly less than $1$. The idea is that this integer lies in $\mathfrak p$, hence already has $\mathfrak p$-adic absolute value less than $1$, and the completion valuation restricts to the $\mathfrak p$-adic valuation on the original number field.

Let $K$ be a number field, with ring of integers $\mathcal O_K$. A height-one point of $\mathcal O_K$ corresponds to a nonzero prime ideal $\mathfrak p$ of $\mathcal O_K$. Let $K_{\mathfrak p}$ be the $\mathfrak p$-adic completion of $K$, let $i_{\mathfrak p}\colon K\to K_{\mathfrak p}$ be the canonical embedding, and let $w_{\mathfrak p}$ be the multiplicative absolute value on $K_{\mathfrak p}$. Let $u_{\mathfrak p}$ be the $\mathfrak p$-adic absolute value on $K$. For $x\in\mathcal O_K$, the standard characterization of the $\mathfrak p$-adic absolute value gives

$$
u_{\mathfrak p}(x)<1 \quad\Longleftrightarrow\quad x\in\mathfrak p.
$$

Also, for every $x\in K$, the completion absolute value satisfies

$$
w_{\mathfrak p}\bigl(i_{\mathfrak p}(x)\bigr)=u_{\mathfrak p}(x).
$$

<!-- lean: GlobalTheory.NsmulIntegersMembership.valued_absNorm_lt_one -->
**Theorem 1.** Let $K$ be a number field and let $\mathfrak p$ be a nonzero prime ideal of $\mathcal O_K$. Put

$$
q=\#(\mathcal O_K/\mathfrak p),
$$

the absolute norm of $\mathfrak p$. In the $\mathfrak p$-adic completion $K_{\mathfrak p}$, the image of the natural number $q$ under the canonical map $\mathbb N\to K_{\mathfrak p}$ has absolute value less than $1$:

$$
w_{\mathfrak p}(i_{\mathfrak p}(q))<1.
$$

**Proof.** Since $K$ is a number field, $\mathcal O_K$ is a Dedekind domain and the residue field $\mathcal O_K/\mathfrak p$ is finite, so $q=\#(\mathcal O_K/\mathfrak p)$ is a positive integer. The class of $q$ in $\mathcal O_K/\mathfrak p$ is zero, because the additive group of that quotient has order $q$. Equivalently, the integer $q$, viewed as an element of $\mathcal O_K$, belongs to $\mathfrak p$. By the characterization of the $\mathfrak p$-adic absolute value on integral elements, this gives

$$
u_{\mathfrak p}(q)<1.
$$

The completion absolute value extends the $\mathfrak p$-adic absolute value along $i_{\mathfrak p}$, so

$$
w_{\mathfrak p}\bigl(i_{\mathfrak p}(q)\bigr)=u_{\mathfrak p}(q)<1.
$$

Finally, the image of the natural number $q$ in $K_{\mathfrak p}$ is exactly $i_{\mathfrak p}(q)$, because the canonical maps preserve natural numbers. Hence the desired inequality holds.
