---
module: "src/Formalism/CorankShare/CorankShareProofs/LayerCakeFormula.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the layer-cake inequality (Theorem 4). The central idea is to express the counting function $\#\{j:x_j<a-\tau\}$ as a sum of step indicators, integrate this sum, and compare it pointwise with $D\min(1,w(\tau))$. Three elementary lemmas about the step indicators are established first.

For each real number $r$, define the step indicator $\varphi_r:\mathbb R\to\mathbb R$ by

$$
\varphi_r(\tau)=
\begin{cases}
1, & \tau<r,\\
0, & \tau\ge r.
\end{cases}
$$

Thus $\varphi_r$ is the indicator of the interval $(-\infty,r)$.

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfran.ind_anti -->
**Lemma 1 (Nonincreasing step indicators).** For every real number $c$, the function $\varphi_c$ is nonincreasing.

*Proof.* Let $u\le v$. If $v<c$, then also $u<c$, so $\varphi_c(v)=1=\varphi_c(u)$. If $v\ge c$, then $\varphi_c(v)=0\le \varphi_c(u)$. Hence $\varphi_c(v)\le \varphi_c(u)$. ∎

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfran.ind_int -->
**Lemma 2 (Integral of a step indicator).** Let $s$ and $L$ be real numbers with $0\le s\le L$. Then

$$
\int_0^L \varphi_s(\tau)\,d\tau=s.
$$

*Proof.* Since $0\le s\le L$, split the interval integral at $s$. On $(0,s)$, the integrand equals $1$, except possibly at the endpoint $s$, which has measure zero; hence the integral over $[0,s]$ is $s$. On $[s,L]$, the integrand is $0$, so the integral there is $0$. The endpoint contributes nothing. The monotonicity from Lemma 1 supplies interval integrability of the step function. Therefore the total integral is $s$. ∎

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfran.ind_lb -->
**Lemma 3 (Lower bound for one summand).** Let $b,y,K$ be real numbers with $b-K\le y$ and $K\ge0$. Then

$$
b-y\le \int_0^K \varphi_{b-y}(\tau)\,d\tau.
$$

*Proof.* Put $d=b-y$. The hypothesis $b-K\le y$ gives $d\le K$. If $d\le0$, then the integrand $\varphi_d$ is nonnegative, and $K\ge0$ implies the interval integral is nonnegative; hence it is at least $d$. If $d\ge0$, then $0\le d\le K$, so Lemma 2 applied with threshold $d$ and upper endpoint $K$ gives equality between the integral and $d$. In both cases the desired inequality follows. ∎

<!-- lean: Formalism.CorankShareLayerCake.FR.layer_cake_formula -->
**Theorem 4 (Layer-cake inequality).** Let $D$ be a positive natural number, let $x_1,\dots,x_D$ be real numbers, let $a$ and $H$ be real numbers, and let $w:\mathbb R\to\mathbb R$. Assume:

- $H\ge0$;
- $a-H\le x_j$ for every $j=1,\dots,D$;
- the function $\tau\mapsto\min(1,w(\tau))$ is interval integrable on $[0,H]$;
- for every $\tau\in[0,H]$,

$$
\#\{j:x_j<a-\tau\}\le w(\tau)D,
$$

where the cardinality is viewed as a real number.

Then

$$
a-\int_0^H \min(1,w(\tau))\,d\tau
\le
\frac{\sum_{j=1}^D x_j}{D}.
$$

*Proof.* For $\tau\in\mathbb R$, define

$$
N(\tau)=\#\{j:x_j<a-\tau\},
\qquad
F(\tau)=\sum_{j=1}^D \varphi_{a-x_j}(\tau).
$$

For each $j$, the condition $\tau<a-x_j$ is equivalent to $x_j<a-\tau$. Therefore

$$
F(\tau)=N(\tau)
$$

for every $\tau$.

By Lemma 1, each summand $\varphi_{a-x_j}$ is nonincreasing, so $F$ is nonincreasing as a finite sum of nonincreasing functions. Hence $F$ is interval integrable on $[0,H]$, using $H\ge0$. Linearity of the interval integral gives

$$
\int_0^H F(\tau)\,d\tau
=
\sum_{j=1}^D \int_0^H \varphi_{a-x_j}(\tau)\,d\tau.
$$

For each $j$, the hypothesis $a-H\le x_j$ together with $H\ge0$ allows Lemma 3 with $b=a$, $y=x_j$, and $K=H$. Thus

$$
a-x_j\le \int_0^H \varphi_{a-x_j}(\tau)\,d\tau.
$$

Summing over $j$ yields

$$
D a-\sum_{j=1}^D x_j
=
\sum_{j=1}^D(a-x_j)
\le
\int_0^H F(\tau)\,d\tau.
$$

Next fix $\tau\in[0,H]$. The counting hypothesis gives $N(\tau)\le w(\tau)D$, while $N(\tau)\le D$ because there are only $D$ indices. If $w(\tau)\ge1$, then $\min(1,w(\tau))=1$, so

$$
F(\tau)=N(\tau)\le D=D\min(1,w(\tau)).
$$

If $w(\tau)\le1$, then $\min(1,w(\tau))=w(\tau)$, so

$$
F(\tau)=N(\tau)\le w(\tau)D=D\min(1,w(\tau)).
$$

Thus $F(\tau)\le D\min(1,w(\tau))$ for every $\tau\in[0,H]$. Since $\min(1,w)$ is interval integrable on $[0,H]$ by hypothesis and $F$ is nonincreasing hence integrable, monotonicity of the integral on the interval $[0,H]$, where $H\ge0$, gives

$$
\int_0^H F(\tau)\,d\tau
\le
D\int_0^H \min(1,w(\tau))\,d\tau.
$$

Combining the inequalities,

$$
D a-\sum_{j=1}^D x_j
\le
D\int_0^H \min(1,w(\tau))\,d\tau.
$$

Therefore

$$
D\left(a-\int_0^H \min(1,w(\tau))\,d\tau\right)
\le
\sum_{j=1}^D x_j.
$$

Since $D>0$, dividing by $D$ yields

$$
a-\int_0^H \min(1,w(\tau))\,d\tau
\le
\frac{\sum_{j=1}^D x_j}{D}.
$$

This proves the layer-cake inequality. ∎
