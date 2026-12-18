---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/CapelliIdentities/CasimirCommutation.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a commutation identity for a Casimir-type element defined from a two-valued labelling and a family of ring elements satisfying a general-linear relation. It states that if two indices have the same label, then the Casimir-type sum commutes with the corresponding entry of the family. The proof is purely algebraic: expand the commutator, apply the general-linear relation to two products, and use the equal labels to cancel four finite sums.

Let $R$ be a (not necessarily commutative) ring with identity, let $I=\{0,\ldots,n-1\}$ be a finite index set, and let $\varepsilon:I\to\{\mathrm{false},\mathrm{true}\}$ be a two-valued labelling. Let $E=(E_{ij})_{i,j\in I}$ be a family of elements of $R$.

The family $E$ is said to satisfy the general-linear relation if, for all $i,j,k,l\in I$,

$$
E_{ij}E_{kl}-E_{kl}E_{ij}
=
\begin{cases}
E_{il}, & j=k,\\
0, & j\ne k,
\end{cases}
-
\begin{cases}
E_{kj}, & l=i,\\
0, & l\ne i.
\end{cases}
$$

For such a labelling and family, define the Casimir-type sum

$$
K_{\varepsilon}(E)
=
\sum_{a\in I}\sum_{b\in I}
\begin{cases}
E_{ab}E_{ba}, & \varepsilon(a)=\varepsilon(b),\\
0, & \varepsilon(a)\ne \varepsilon(b).
\end{cases}
$$

<!-- lean: UpperTheory.Reformulated.B.CasimirCommutation.casComm_casK_comm -->
**Theorem 1 (Casimir commutation).** Let $E$ satisfy the general-linear relation. If $c,d\in I$ satisfy $\varepsilon(c)=\varepsilon(d)$, then

$$
K_{\varepsilon}(E)E_{cd}=E_{cd}K_{\varepsilon}(E).
$$

**Proof.** We show that the difference

$$
K_{\varepsilon}(E)E_{cd}-E_{cd}K_{\varepsilon}(E)
$$

is zero. By the definition of $K_{\varepsilon}(E)$ and distributivity,

$$
K_{\varepsilon}(E)E_{cd}-E_{cd}K_{\varepsilon}(E)
=
\sum_{\substack{a,b\in I\\ \varepsilon(a)=\varepsilon(b)}}
\bigl(E_{ab}E_{ba}E_{cd}-E_{cd}E_{ab}E_{ba}\bigr).
$$

Fix $a,b\in I$. Apply the general-linear relation with $(i,j,k,l)=(b,a,c,d)$. This gives

$$
E_{ba}E_{cd}-E_{cd}E_{ba}
=
\begin{cases}
E_{bd}, & a=c,\\
0, & a\ne c,
\end{cases}
-
\begin{cases}
E_{ca}, & d=b,\\
0, & d\ne b.
\end{cases}
$$

Left multiplying by $E_{ab}$ yields

$$
E_{ab}E_{ba}E_{cd}-E_{ab}E_{cd}E_{ba}
=
E_{ab}
\begin{cases}
E_{bd}, & a=c,\\
0, & a\ne c,
\end{cases}
-
E_{ab}
\begin{cases}
E_{ca}, & d=b,\\
0, & d\ne b.
\end{cases}
$$

Now apply the general-linear relation with $(i,j,k,l)=(a,b,c,d)$:

$$
E_{ab}E_{cd}-E_{cd}E_{ab}
=
\begin{cases}
E_{ad}, & b=c,\\
0, & b\ne c,
\end{cases}
-
\begin{cases}
E_{cb}, & d=a,\\
0, & d\ne a.
\end{cases}
$$

Right multiplying by $E_{ba}$ gives

$$
E_{ab}E_{cd}E_{ba}-E_{cd}E_{ab}E_{ba}
=
\begin{cases}
E_{ad}, & b=c,\\
0, & b\ne c,
\end{cases}
E_{ba}
-
\begin{cases}
E_{cb}, & d=a,\\
0, & d\ne a,
\end{cases}
E_{ba}.
$$

Adding the two displayed identities cancels the mixed terms $E_{ab}E_{cd}E_{ba}$ and gives

$$
\begin{aligned}
E_{ab}E_{ba}E_{cd}-E_{cd}E_{ab}E_{ba}
={}&
E_{ab}
\begin{cases}
E_{bd}, & a=c,\\
0, & a\ne c,
\end{cases}
-
E_{ab}
\begin{cases}
E_{ca}, & d=b,\\
0, & d\ne b,
\end{cases}\\
&+
\begin{cases}
E_{ad}, & b=c,\\
0, & b\ne c,
\end{cases}
E_{ba}
-
\begin{cases}
E_{cb}, & d=a,\\
0, & d\ne a,
\end{cases}
E_{ba}.
\end{aligned}
$$

Substituting this expression into the double sum and splitting the four terms, the commutator becomes

$$
S_1-S_2+S_3-S_4,
$$

where

$$
\begin{aligned}
S_1&=
\sum_{\substack{a,b\in I\\ \varepsilon(a)=\varepsilon(b)}}
E_{ab}
\begin{cases}
E_{bd}, & a=c,\\
0, & a\ne c,
\end{cases},\\
S_2&=
\sum_{\substack{a,b\in I\\ \varepsilon(a)=\varepsilon(b)}}
E_{ab}
\begin{cases}
E_{ca}, & d=b,\\
0, & d\ne b,
\end{cases},\\
S_3&=
\sum_{\substack{a,b\in I\\ \varepsilon(a)=\varepsilon(b)}}
\begin{cases}
E_{ad}, & b=c,\\
0, & b\ne c,
\end{cases}
E_{ba},\\
S_4&=
\sum_{\substack{a,b\in I\\ \varepsilon(a)=\varepsilon(b)}}
\begin{cases}
E_{cb}, & d=a,\\
0, & d\ne a,
\end{cases}
E_{ba}.
\end{aligned}
$$

In $S_1$, only the term with $a=c$ contributes, so

$$
S_1=\sum_{\substack{b\in I\\ \varepsilon(c)=\varepsilon(b)}} E_{cb}E_{bd}.
$$

In $S_2$, only the term with $b=d$ contributes, so

$$
S_2=\sum_{\substack{a\in I\\ \varepsilon(a)=\varepsilon(d)}} E_{ad}E_{ca}.
$$

In $S_3$, only the term with $b=c$ contributes, so

$$
S_3=\sum_{\substack{a\in I\\ \varepsilon(a)=\varepsilon(c)}} E_{ad}E_{ca}.
$$

In $S_4$, only the term with $a=d$ contributes, so

$$
S_4=\sum_{\substack{b\in I\\ \varepsilon(d)=\varepsilon(b)}} E_{cb}E_{bd}.
$$

Since $\varepsilon(c)=\varepsilon(d)$, the summation conditions in $S_1$ and $S_4$ agree, hence $S_1=S_4$. Likewise, the summation conditions in $S_2$ and $S_3$ agree, hence $S_2=S_3$. Therefore

$$
S_1-S_2+S_3-S_4=0.
$$

Thus $K_{\varepsilon}(E)E_{cd}-E_{cd}K_{\varepsilon}(E)=0$, so

$$
K_{\varepsilon}(E)E_{cd}=E_{cd}K_{\varepsilon}(E).
$$

This proves the theorem.
