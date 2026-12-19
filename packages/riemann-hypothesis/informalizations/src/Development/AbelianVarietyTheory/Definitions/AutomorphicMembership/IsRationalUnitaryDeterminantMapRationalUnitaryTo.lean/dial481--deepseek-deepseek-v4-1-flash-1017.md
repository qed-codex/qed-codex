---
module: "src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/IsRationalUnitaryDeterminantMapRationalUnitaryTo.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module builds the idelic bookkeeping needed for CM fields, Hecke characters, local tameness, determinant lattices, and relative determinant classes. The central objects are the idele group of a number field, the subgroup of finite-unit ideles, the finite projection of an idele, local conjugacy actions induced by field automorphisms, the determinant submodule of a lattice, and the order of a lattice at a finite prime. These are used to construct a quotient of the idele group by a congruence-and-local-unit subgroup, to descend suitable Hecke characters to that quotient, to define rational unitary determinant maps and relative determinant classes, and to package the resulting character data into host frames and determinant packets. The module also verifies the basic functorial properties of these constructions and gives the explicit CM example $\mathbb Q(\sqrt{-2})$.

## 1. Ideles, finite projection, and unit ideles

Let $K$ be a number field, with ring of integers $\mathcal O_K$, adele ring $\mathbb A_K$, and idele group $\mathbb I_K=\mathbb A_K^\times$. We write an idele as a pair $(a_\infty,a_f)$ consisting of its archimedean part and its finite part. For a finite prime $v$ of $K$, let $K_v$ be the completion and let $\operatorname{val}_v:K_v\to \mathbb Z_{\mathrm{mul}}\cup\{0\}$ denote the normalized multiplicative valuation on $K_v$ taking values in the multiplicative copy of $\mathbb Z$ with $0$ adjoined, where we write $\exp(n)$ for the multiplicative image of $n\in\mathbb Z$ (so that $\exp(0)=1$ and a uniformizer at $v$ has valuation $\exp(-1)$).

<!-- lean: GlobalTheory.Mem.Chr.unitIdl -->
The **unit idele subgroup** $\mathcal U_K\subseteq \mathbb I_K$ is

$$
\mathcal U_K=\left\{a\in \mathbb I_K:\ \operatorname{val}_v(a_f(v))=1\ \text{for every finite prime }v\right\}.
$$

It is a subgroup because valuations are multiplicative.

<!-- lean: GlobalTheory.Mem.Chr.mem_unitIdl -->
Membership is characterized exactly by the condition that every finite component has valuation $1$.

<!-- lean: GlobalTheory.Mem.Chr.finPartI -->
The **finite projection** is the endomorphism

$$
\operatorname{fin}_K:\mathbb I_K\longrightarrow \mathbb I_K,\qquad \operatorname{fin}_K(a)=(1,a_f).
$$

It kills the archimedean part and preserves the finite part. Its basic properties are:

<!-- lean: GlobalTheory.Mem.Chr.finPartI_fst -->
- the archimedean part of $\operatorname{fin}_K(a)$ is $1$;
<!-- lean: GlobalTheory.Mem.Chr.finPartI_snd -->
- the finite part of $\operatorname{fin}_K(a)$ equals the finite part of $a$;
<!-- lean: GlobalTheory.Mem.Chr.finPartI_idem -->
- $\operatorname{fin}_K$ is idempotent, that is, $\operatorname{fin}_K^2=\operatorname{fin}_K$;
<!-- lean: GlobalTheory.Mem.Chr.finPartI_eq_self -->
- if the archimedean part of $a$ is already $1$, then $\operatorname{fin}_K(a)=a$;
<!-- lean: GlobalTheory.Mem.Chr.finPartI_mem_unitIdl -->
- $\operatorname{fin}_K(a)\in \mathcal U_K$ if and only if $a\in \mathcal U_K$.

All of these follow immediately from the definition of the finite projection and the fact that membership in $\mathcal U_K$ depends only on the finite part.

## 2. Local ideles and the map $\operatorname{loc}_F$

For a finite prime $v$ of $K$, let

$$
\iota_v:K_v^\times\longrightarrow \mathbb I_K
$$

be the local idele embedding, with component at $v$ equal to the given element and all other finite components equal to $1$, and with archimedean part $1$. For an infinite place $w$, let

$$
\iota_w:K_w^\times\longrightarrow \mathbb I_K
$$

be the analogous archimedean embedding, with component at $w$ and finite part $1$. Let

$$
\Delta_K:K^\times\longrightarrow \mathbb I_K
$$

be the diagonal embedding.

<!-- lean: GlobalTheory.Mem.Chr.locF -->
Now suppose $F\subseteq K$ is an inclusion of number fields. For a finite prime $v$ of $F$, let $P_v$ be the finite set of finite primes $Q$ of $K$ lying above $v$. For $k\in F^\times$, define

$$
\operatorname{loc}_F(v,k)=\prod_{Q\in P_v}\iota_Q\bigl(\operatorname{atFin}_Q(k)\bigr),
$$

where $\operatorname{atFin}_Q(k)$ is the image of $k$ under the natural map $F^\times\to K_Q^\times$ (and similarly for $k\in K^\times$, write $\operatorname{atFin}_v(k)\in K_v^\times$ and $\operatorname{atInf}_w(k)\in K_w^\times$ for the images of $k$ under the canonical embeddings $K^\times\to K_v^\times$ and $K^\times\to K_w^\times$). Thus $\operatorname{loc}_F(v,k)$ is the idele supported at the primes of $K$ above $v$, with local value coming from $k$.

## 3. Conjugacy of finite primes and idele conjugacy actions

<!-- lean: GlobalTheory.Mem.Chr.ConjPl -->
Let $c$ be a ring automorphism of $K$. For finite primes $v,v'$ of $K$, say that $v$ and $v'$ are **$c$-conjugate**, written $\operatorname{ConjPl}(c,v,v')$, if

$$
\operatorname{val}_{v'}(c(x))=\operatorname{val}_v(x)
$$

for every $x\in K$.

<!-- lean: GlobalTheory.Mem.Chr.conjPl_refl_iff -->
For the identity automorphism, this relation holds exactly when $v=v'$.

<!-- lean: GlobalTheory.Mem.Chr.IsConjI -->
An idele endomorphism $C:\mathbb I_K\to\mathbb I_K$ is a **conjugacy action** for $c$ if it satisfies the following conditions:

<!-- lean: GlobalTheory.Mem.Chr.IsConjI.cont -->
- $C$ is continuous;
<!-- lean: GlobalTheory.Mem.Chr.IsConjI.diag -->
- on diagonal ideles, $C(\Delta_K(k))=\Delta_K(c(k))$ for every $k\in K^\times$;
<!-- lean: GlobalTheory.Mem.Chr.IsConjI.inf -->
- on archimedean local ideles, for every infinite place $w$ and $k\in K^\times$,
  

$$
C\bigl(\iota_w(\operatorname{atInf}_w(k))\bigr)
  =
  \iota_{w'}\bigl(\operatorname{atInf}_{w'}(c(k))\bigr),
$$

  where $w'=w\circ c^{-1}$ is the infinite place obtained by first applying $c^{-1}$ and then the embedding corresponding to $w$;
<!-- lean: GlobalTheory.Mem.Chr.IsConjI.infRange -->
- every archimedean local idele is mapped into an archimedean local factor: for every $w$ and every $y\in (K_w)^\times$, there exists $y'$ such that
  

$$
C(\iota_w(y))=\iota_{w'}(y'),
$$

  with $w'=w\circ c^{-1}$ as above;
<!-- lean: GlobalTheory.Mem.Chr.IsConjI.loc -->
- on finite local ideles, if $v,v'$ are $c$-conjugate, then for every $k\in K^\times$,
  

$$
C\bigl(\iota_v(\operatorname{atFin}_v(k))\bigr)
  =
  \iota_{v'}\bigl(\operatorname{atFin}_{v'}(c(k))\bigr);
$$

<!-- lean: GlobalTheory.Mem.Chr.IsConjI.locRange -->
- the analogous finite local range condition holds: if $v,v'$ are $c$-conjugate and $x\in K_v^\times$, then there exists $x'$ such that
  

$$
C(\iota_v(x))=\iota_{v'}(x');
$$

<!-- lean: GlobalTheory.Mem.Chr.IsConjI.val -->
- the finite valuations are preserved: if $v,v'$ are $c$-conjugate, then for every idele $a$,
  

$$
\operatorname{val}_{v'}\bigl((C(a))_f(v')\bigr)=\operatorname{val}_v(a_f(v))
$$

  and
  

$$
\operatorname{val}_{v'}\bigl((C(a))_f(v')-1\bigr)=\operatorname{val}_v(a_f(v)-1).
$$

These are exactly the fields of the conjugacy-action structure. In particular, the structure records continuity, the diagonal formula, the archimedean formula, the finite local formula, the corresponding range conditions, and the valuation-preservation formulas.

<!-- lean: GlobalTheory.Mem.Chr.isConjI_refl -->
The identity idele map is a conjugacy action for the identity automorphism; this follows from the identity case of the conjugacy relation on finite primes and the definitions of the local and diagonal embeddings.

## 4. Local tameness

<!-- lean: GlobalTheory.Mem.Chr.TameLoc -->
Let $v$ be a finite prime of $K$, and let

$$
\theta:K_v^\times\longrightarrow \mathbb C^\times
$$

be a local multiplicative character. We say that $\theta$ is **tame at $v$** if:

- $\theta$ is unitary, meaning $\lVert \theta(x)\rVert=1$ for every $x\in K_v^\times$;
- $\theta$ is trivial on the principal $1$-units: whenever $x\in K_v^\times$ is a local unit ($\operatorname{val}_v(x)=1$) satisfying
  

$$
\operatorname{val}_v(x-1)\le \exp(-1)
$$

  in the multiplicative value group $\mathbb Z_{\mathrm{mul}}\cup\{0\}$ (where $\exp(-1)$ is the valuation of a uniformizer, so the inequality means that $x-1$ lies in the maximal ideal of the valuation ring), one has $\theta(x)=1$.

<!-- lean: GlobalTheory.Mem.Chr.tameLoc_one -->
The trivial character is tame at every finite prime.

<!-- lean: GlobalTheory.Mem.Chr.tameLoc_loc -->
A **Hecke character** on $K$ is a continuous group homomorphism $\chi:\mathbb I_K\to\mathbb C^\times$ that is trivial on principal ideles $\Delta_K(K^\times)$. Its local component at a finite prime $v$ is $\chi_v=\chi\circ\iota_v:K_v^\times\to\mathbb C^\times$ (and on global units, $\chi_{\mathrm{loc},v}(k)=\chi_v(\operatorname{atFin}_v(k))$), its local component at an infinite place $w$ is $\chi_w=\chi\circ\iota_w:K_w^\times\to\mathbb C^\times$, and its archimedean diagonal restriction is $\chi_\infty(k)=\chi(\prod_w\iota_w(\operatorname{atInf}_w(k)))$ for $k\in K^\times$. We say that $\chi$ is **unitary** if $|\chi(a)|=1$ for all $a\in\mathbb I_K$, **unramified at $v$** if $\chi_v(x)=1$ for all $x\in K_v^\times$ with $\operatorname{val}_v(x)=1$, and **tame at $v$** if $\chi_v(x)=1$ for all $x\in K_v^\times$ with $\operatorname{val}_v(x)=1$ and $\operatorname{val}_v(x-1)\le\exp(-1)$. For a subfield $F\subseteq K$, define the finite and infinite restrictions of $\chi$ to $F^\times$ by
$$
\operatorname{resFin}_v(\chi)(k)=\prod_{Q\mid v}\chi_{\mathrm{loc},Q}(k),\qquad
\operatorname{resInf}_w(\chi)(k)=\prod_{w'\mid w}\chi_{w'}(\operatorname{atInf}_{w'}(k))
$$
for $k\in F^\times$; $\chi$ is **trivial on $F$** if $\operatorname{resFin}_v(\chi)=1$ for all finite primes $v$ of $F$ and $\operatorname{resInf}_w(\chi)=1$ for all infinite places $w$ of $F$.

If a global Hecke character $\chi$ is unitary and tame at $v$, then its local component $\chi_v$ is tame in this local sense. The latter statement is exactly the passage from the global tameness condition at $v$ to the explicit unit-triviality condition above.

## 5. Determinant submodules and orders

<!-- lean: GlobalTheory.Mem.Chr.detSub -->
Let $K$ be a number field and let $N\in\mathbb N$. For an $\mathcal O_K$-submodule

$$
M\subseteq K^N,
$$

define the **determinant submodule** $\det(M)\subseteq K$ to be the $\mathcal O_K$-span of all determinants of $N\times N$ matrices over $K$ whose rows all lie in $M$. Thus

$$
\det(M)
=
\operatorname{span}_{\mathcal O_K}
\left\{
\det(x_{ij}):\ x_i\in M\ \text{for all }i
\right\}.
$$

<!-- lean: GlobalTheory.Mem.Chr.det_mem_detSub -->
If every row of a matrix $x$ lies in $M$, then $\det(x)\in \det(M)$ by definition.

<!-- lean: GlobalTheory.Mem.Chr.detSub_mono -->
Moreover, if $M\subseteq M'$, then $\det(M)\subseteq \det(M')$, because the generating determinants for $M$ are among those for $M'$.

<!-- lean: GlobalTheory.Mem.Chr.ordSub -->
For a finite prime $w$ of $K$ and an $\mathcal O_K$-submodule $A\subseteq K$, define the **order of $A$ at $w$** by

$$
\operatorname{ord}_w(A)
=
\inf\left\{
n\in\mathbb Z:\ \exists u\in K^\times,\ u\in A,\ \operatorname{ord}_w(u)=n
\right\},
$$

where $\operatorname{ord}_w(u)$ is the normalized additive order of $u$ at $w$. Thus a uniformizer at $w$ has order $1$.

<!-- lean: GlobalTheory.Mem.Chr.ordF_unif_self -->
Let $\operatorname{unif}_w$ be a chosen uniformizer at $w$, so that

$$
\operatorname{ord}_w(\operatorname{unif}_w)=1.
$$

<!-- lean: GlobalTheory.Mem.Chr.ordSub_span_singleton -->
For any $u\in K^\times$, the order of the principal submodule generated by $u$ is

$$
\operatorname{ord}_w(\mathcal O_K u)=\operatorname{ord}_w(u).
$$

Indeed, every nonzero element of $\mathcal O_K u$ has the form $a u$ with $a\in\mathcal O_K$, and since $\operatorname{val}_w(a)\le 1$, one has $\operatorname{val}_w(a u)\le \operatorname{val}_w(u)$; hence the additive order of $a u$ is at least that of $u$. The element $u$ itself occurs, so the infimum is exactly $\operatorname{ord}_w(u)$.

## 6. Complete splitting

<!-- lean: GlobalTheory.Mem.Chr.SplitsC -->
For a number field $K$ and a natural number $p$, let

$$
\operatorname{SplitsC}(K,p)
$$

mean that the number of finite primes $v$ of $K$ with $p\in v$ equals the degree $[K:\mathbb Q]$. (When $p$ is prime, this says that $p$ splits completely in $K$.)

## 7. CM data

<!-- lean: GlobalTheory.Mem.Chr.CMData -->
Let $F\subseteq K$ be a finite extension of number fields, and let $c$ be an $F$-algebra automorphism of $K$. Let $I$ be an index set and let $\varphi_i:K\to\mathbb C$ be embeddings indexed by $i\in I$. The tuple $(F,K,c,\varphi)$ is **CM data** if:

- $F$ is totally real;
- $K$ is totally complex;
- $[K:F]=2$;
- $c\ne 1$;
- the map $i\mapsto$ the infinite place induced by $\varphi_i$ is a bijection from $I$ to the set of infinite places of $K$.

From this definition one immediately obtains:

<!-- lean: GlobalTheory.Mem.Chr.CMData.real -->
- $F$ is totally real;
<!-- lean: GlobalTheory.Mem.Chr.CMData.cplx -->
- $K$ is totally complex;
<!-- lean: GlobalTheory.Mem.Chr.CMData.rank -->
- $[K:F]=2$;
<!-- lean: GlobalTheory.Mem.Chr.CMData.ne -->
- $c\ne 1$;
<!-- lean: GlobalTheory.Mem.Chr.CMData.bij -->
- the induced map from the index set to the infinite places is bijective.

These are the five projection lemmas for CM data.

## 8. Hosts, congruence subgroups, and the determinant quotient

Let $R$ be a rank datum. It carries in particular a natural number $m$ and a finite subgroup $\Psi$ of an ambient finite group. A host $H$ over $R$ carries a CM number field $E$, its maximal real subfield $F$, the CM conjugation on $E$, two natural numbers $g_0,g_1$ indexed by $\operatorname{Fin}(2)$, two prescribed moduli $d,d'$, a base subfield $K$, a complex embedding of $E$, and embeddings

$$
\operatorname{emb}_\tau:E\longrightarrow \mathbb C
$$

for $\tau\in\Psi$. The star structure on $E$ is the CM star structure.

<!-- lean: GlobalTheory.Mem.Chr.framePsiFintype -->
For any frame, the subgroup $\Psi$ is finite. This is the finiteness instance for $\Psi$.

For a natural number $p$ and a finite prime $v$ of $E$, write $p\in v$ to mean that $p$ lies in the prime ideal $v$. This is the “lies over $p$” relation.

<!-- lean: GlobalTheory.Mem.Chr.congG -->
The **congruence set** $\operatorname{cong}(H)\subseteq \mathbb I_E$ consists of those ideles $a$ such that:

- $a$ is a unit idele, so every finite component has valuation $1$;
- for each $k\in\{0,1\}$ and each finite prime $v$ of $E$ with $g_k\in v$, one has
  

$$
\operatorname{val}_v(a_f(v)-1)<1.
$$

<!-- lean: GlobalTheory.Mem.Chr.KD -->
Let

$$
KD(H)\subseteq \mathbb I_E
$$

be the subgroup generated by $\operatorname{cong}(H)$ together with all elements of the form $\operatorname{loc}_F(v,k)$, where $v$ is a finite prime of $F$ and $k\in F^\times$.

<!-- lean: GlobalTheory.Mem.Chr.mem_KD_of_congG -->
Then $\operatorname{cong}(H)\subseteq KD(H)$,

<!-- lean: GlobalTheory.Mem.Chr.locF_mem_KD -->
and every such $\operatorname{loc}_F(v,k)$ lies in $KD(H)$, simply because they are among the generators.

<!-- lean: GlobalTheory.Mem.Chr.DtT -->
Define the quotient group

$$
\mathcal D_H=\mathbb I_E/KD(H).
$$

It is the idele quotient used for determinant characters.

<!-- lean: GlobalTheory.Mem.Chr.tildeD -->
For a Hecke character $\chi$ on $E$, define a homomorphism

$$
\widetilde\chi:\mathcal D_H\longrightarrow \mathbb C^\times
$$

as follows. If $KD(H)$ is contained in the kernel of the composite obtained by first applying $\operatorname{fin}_E$ and then $\chi$, then $\widetilde\chi$ is the quotient lift of that composite; otherwise $\widetilde\chi$ is the trivial homomorphism.

<!-- lean: GlobalTheory.Mem.Chr.tildeD_mk -->
In the first case, for every idele $a$,

$$
\widetilde\chi([a])=\chi(\operatorname{fin}_E(a)).
$$

This is the quotient-lift formula.

<!-- lean: GlobalTheory.Mem.Chr.muTilT -->
Given a family of Hecke characters $\mu=(\mu_j)_{j\in \operatorname{Fin}(m)}$ and a natural number $j$, define

$$
\mu^\sharp_j:\mathcal D_H\longrightarrow \mathbb C^\times
$$

by

$$
\mu^\sharp_j=
\begin{cases}
\widetilde{\mu}_{j-1}, & 1\le j\le m,\\
1, & \text{otherwise}.
\end{cases}
$$

<!-- lean: GlobalTheory.Mem.Chr.muTilT_succ -->
Consequently, for every $j\in \operatorname{Fin}(m)$,

$$
\mu^\sharp_{j+1}=\widetilde{\mu_j}.
$$

<!-- lean: GlobalTheory.Mem.Chr.UOT -->
Let

$$
\mathcal U_{OT}(H)\subseteq \mathcal D_H
$$

be the image of the unit idele subgroup $\mathcal U_E$ under the quotient map $\mathbb I_E\to\mathcal D_H$.

<!-- lean: GlobalTheory.Mem.Chr.mem_UOT -->
Thus an element $x\in\mathcal D_H$ lies in $\mathcal U_{OT}(H)$ exactly when $x$ is represented by some unit idele $a\in\mathcal U_E$.

## 9. Rational unitary determinant maps

<!-- lean: GlobalTheory.Mem.Chr.IsRationalUnitaryDeterminantMap -->
Let $E$ have its CM star structure and let $E^1$ denote its unitary group. A homomorphism

$$
f:E^1\longrightarrow \mathcal D_H
$$

is a **rational unitary determinant map** if for every $k\in E^\times$ and every unitary $z\in E^1$ satisfying

$$
z\cdot \overline{k}=k
$$

one has

$$
f(z)=[\Delta_E(k)],
$$

where $\Delta_E(k)$ is the diagonal idele of $k$ and the bracket denotes its class in $\mathcal D_H$.

<!-- lean: GlobalTheory.Mem.Chr.e1T -->
If at least one rational unitary determinant map exists, let

$$
e_1:E^1\longrightarrow \mathcal D_H
$$

be a chosen such map; if none exists, let $e_1$ be the trivial homomorphism.

<!-- lean: GlobalTheory.Mem.Chr.isRationalUnitaryDeterminantMap_rationalUnitaryToDeterminants -->
Then, whenever a rational unitary determinant map exists, the chosen map $e_1$ is itself a rational unitary determinant map.

## 10. Relative determinant classes

<!-- lean: GlobalTheory.Mem.Chr.relDetT -->
Let $N\in\mathbb N$ and let $M,M'$ be $\mathcal O_E$-submodules of $E^N$. Define

$$
\operatorname{relDet}_H(N;M,M')\in \mathcal D_H/\mathcal U_{OT}(H)
$$

as the class of the finite-support product idele

$$
\prod^{\mathrm{fin}}_{w}\iota_w\bigl(\operatorname{atFin}_w(\operatorname{unif}_w)\bigr)^{m_w},
$$

where the product is over the finite primes $w$ of $E$ (taking the value $1$ if infinitely many factors are nontrivial) and

$$
m_w=\max\bigl(0,\operatorname{ord}_w(\det(M'))-\operatorname{ord}_w(\det(M))\bigr).
$$

Here $\operatorname{ord}_w$ is the order defined in Section 5, and the exponent is the natural-number part of the integer difference.

<!-- lean: GlobalTheory.Mem.Chr.relDetT_self -->
If $M=M'$, every exponent is zero, so

$$
\operatorname{relDet}_H(N;M,M)=1.
$$

## 11. Twists

<!-- lean: GlobalTheory.Mem.Chr.IsTwist -->
Let $S\subseteq \mathbb N$ and let $\xi$ be a Hecke character on $E$. Say that $\xi$ is an **$S$-twist** if:

- $\xi$ has finite order;
- $\xi$ is trivial on $F$;
- $\xi$ is tame at every finite prime;
- for every finite prime $v$ at which $\xi$ is ramified, the following four conditions hold:
  1. $v$ is split in the sense that there exists $x\in \mathcal O_E$ with $x\in v$ such that no integral conjugate $\overline{x}$ lies in $v$;
  2. the absolute norm of $v$ is prime;
  3. the absolute norm of $v$ is not contained in $v^2$;
  4. the absolute norm of $v$ is not in $S$.

<!-- lean: GlobalTheory.Mem.Chr.isTwist_one -->
The trivial character is an $S$-twist for every $S$: it has order $1$, is trivial on $F$, is tame everywhere, and is unramified everywhere, so the ramification condition is vacuous.

## 12. Host frames

<!-- lean: GlobalTheory.Mem.Chr.HFrame -->
Let $e:\operatorname{Fin}(m)\to \Psi\to \mathbb Q$ be a rational-valued function. An **$H$-frame** over $H$ and $e$ consists of:

<!-- lean: GlobalTheory.Mem.Chr.HFrame.P -->
- a choice $P$ of two finite primes of the base subfield $K$ carried by $H$ lying over the prescribed integers $g_0,g_1$;
<!-- lean: GlobalTheory.Mem.Chr.HFrame.W -->
- a pair $W$ of injective multiplicative characters
  

$$
(\mathbb Z/g_k\mathbb Z)^\times\longrightarrow \mathbb C^\times;
$$

<!-- lean: GlobalTheory.Mem.Chr.HFrame.mu0 -->
- Hecke characters $\mu_0(j)$ for $j\in \operatorname{Fin}(m)$;
<!-- lean: GlobalTheory.Mem.Chr.HFrame.eta -->
- a Hecke character $\eta$;
<!-- lean: GlobalTheory.Mem.Chr.HFrame.chiPsi -->
- a Hecke character $\chi_\Psi$;
<!-- lean: GlobalTheory.Mem.Chr.HFrame.del -->
- a Hecke character $\delta$;
<!-- lean: GlobalTheory.Mem.Chr.HFrame.del' -->
- a Hecke character $\delta'$;
- the conditions that each $\mu_0(j)$ satisfies the imported character condition
  

$$
\operatorname{IsMu0}(P,W,e(j),j_{\mathbb N},\mu_0(j)),
$$

  where $j_{\mathbb N}$ is the underlying natural number of $j$, that $\eta$ satisfies the eta condition, that $\chi_\Psi$ satisfies the chi-psi condition, that $\delta$ is a delta-character for the modulus $d$, and that $\delta'$ is a delta-character for the modulus $d'$.

The character conditions have the following meaning. For a function $n:\Psi\to\mathbb Z$, a Hecke character $\chi$ on $E$ has archimedean weight $n$ if
$$
\chi_\infty(k)=\prod_{\tau\in\Psi}\left(\frac{\operatorname{emb}_\tau(k)}{|\operatorname{emb}_\tau(k)|}\right)^{n(\tau)}
$$
for all $k\in E^\times$; for $a:\Psi\to\mathbb Q$, it has rational archimedean weight $a$ if there exists $n:\Psi\to\mathbb Z$ with $n(\tau)=2a(\tau)$ for all $\tau\in\Psi$ such that $\chi$ has archimedean weight $n$. The condition for $\mu_0(j)$ says that $\mu_0(j)$ is unitary, is trivial on $F$, has rational archimedean weight $\tau\mapsto -e(j)(\tau)$ on $\Psi$, is unramified at every finite prime that lies over neither $g_0$ nor $g_1$, and is tame at every finite prime. In addition, for each $k\in\{0,1\}$, each finite prime $w$ of $E$ dividing the $k$-th chosen prime of $P$ over $g_k$, each natural number $a$ coprime to $g_k$, and each global unit $x\in E^\times$ whose underlying field element equals the image of $a$ in $E$, the local character at $w$ satisfies

$$
\mu_0(j)_{\mathrm{loc},w}(x)
=
\left(W_k\bigl([a]_{g_k}\bigr)^{2(j_{\mathbb N}+1)}\right)^{-1},
$$

where $j_{\mathbb N}$ is the natural-number value of $j$, $[a]_{g_k}$ is the unit class of $a$ in $(\mathbb Z/g_k\mathbb Z)^\times$, and $W_k$ is the $k$-th character of $W$. Tameness separately makes the local character trivial on principal units; the displayed congruence records its values on the images of rational integers coprime to $g_k$ (which exhaust the residue-field units when $w$ has inertia degree $1$ over $g_k$).

The eta condition says that $\eta$ is unitary, unramified everywhere, has archimedean weight $1$ on $\Psi$, and satisfies the quadratic restriction law on $F$: for every finite prime $v$ of $F$ and $k\in F^\times$, $\operatorname{resFin}_v(\eta)(k)=(-1)^{\operatorname{ord}_v(k)}$ if $v$ has a unique prime of $E$ above it and $1$ otherwise (where $\operatorname{ord}_v(k)\in\mathbb Z$ is the additive $v$-adic valuation of $k$, characterized by $\operatorname{val}_v(\operatorname{atFin}_v(k))=\exp(-\operatorname{ord}_v(k))$), and for every infinite place $w$ of $F$ and $k\in F^\times$, $\operatorname{resInf}_w(\eta)(k)=-1$ if $\Re(\operatorname{emb}_w(k))<0$ and $1$ otherwise (where $\operatorname{emb}_w:F\hookrightarrow\mathbb C$ is the complex embedding representing $w$). The chi-psi condition says that $\chi_\Psi$ is unitary, unramified everywhere, trivial on $F$, and has archimedean weight $2$ on $\Psi$.

The delta condition for a modulus $d$ says that $\delta$ has finite order, is trivial on $F$, is tame at every finite prime, and is unramified at every finite prime not lying over $d$. At every finite prime $v$ over $d$, the full group of local units $x\in E_v^\times$ with $\operatorname{val}_v(x)=1$ has the following exact-order property: for every natural number $n$,

$$
\delta_v(x)^n=1\ \text{for all such }x
\quad\Longleftrightarrow\quad
15\mid n.
$$

Thus the local character has exact order $15$ on the full local unit group, equivalently on the residue-field units after the principal units are killed. The tameness hypothesis makes the local character trivial on principal units, so its order on principal units is $1$.

From an $H$-frame one obtains the fields $P$, $W$, $\mu_0$, $\eta$, $\chi_\Psi$, $\delta$, and $\delta'$. The corresponding lemmas state exactly that these fields satisfy the conditions just described:

<!-- lean: GlobalTheory.Mem.Chr.HFrame.isMu0 -->
- each $\mu_0(j)$ is of type $\operatorname{IsMu0}$,
<!-- lean: GlobalTheory.Mem.Chr.HFrame.isEta -->
- $\eta$ is of eta type,
<!-- lean: GlobalTheory.Mem.Chr.HFrame.isChi -->
- $\chi_\Psi$ is of chi-psi type,
<!-- lean: GlobalTheory.Mem.Chr.HFrame.isDel -->
- $\delta$ is a delta-character for $d$,
<!-- lean: GlobalTheory.Mem.Chr.HFrame.isDel' -->
- and $\delta'$ is a delta-character for $d'$.

## 13. Determinant packets

<!-- lean: GlobalTheory.Mem.Chr.DtPack -->
Let $E$ have its CM star structure. A **determinant packet** over $H$ consists of:

<!-- lean: GlobalTheory.Mem.Chr.DtPack.Dt -->
- a type $D$
<!-- lean: GlobalTheory.Mem.Chr.DtPack.instDt -->
- equipped with a commutative group structure;
<!-- lean: GlobalTheory.Mem.Chr.DtPack.muTil -->
- a sequence of homomorphisms
  

$$
\mu_j:D\longrightarrow \mathbb C^\times,\qquad j\in\mathbb N;
$$

<!-- lean: GlobalTheory.Mem.Chr.DtPack.chiD -->
- a character
  

$$
\chi_D:D\longrightarrow \mathbb C^\times;
$$

<!-- lean: GlobalTheory.Mem.Chr.DtPack.UO -->
- a subgroup $U_O\subseteq D$ on which $\chi_D$ is trivial;
<!-- lean: GlobalTheory.Mem.Chr.DtPack.e1Dt -->
- a homomorphism
  

$$
e_1:E^1\longrightarrow D;
$$

- the restriction formula
  

$$
\chi_D(e_1(z))=\prod_{\tau\in\Psi}\operatorname{emb}_\tau(z)^{-1}
$$

  for every unitary $z\in E^1$;
<!-- lean: GlobalTheory.Mem.Chr.DtPack.relDet -->
- relative determinant maps
  

$$
\operatorname{relDet}_N:\operatorname{SDLat}(E,N)\times \operatorname{SDLat}(E,N)\longrightarrow D/U_O
$$

  for every $N$, where $\operatorname{SDLat}(E,N)$ denotes the set of self-dual $\mathcal O_E$-lattices in $E^N$;
- the identities
  

$$
\operatorname{relDet}_N(L,L)=1,
$$

  

$$
\operatorname{relDet}_N(L,L')\operatorname{relDet}_N(L',L'')
  =
  \operatorname{relDet}_N(L,L''),
$$

  and, for a unitary matrix $\gamma$ with $L'=\gamma L$,
  

$$
\operatorname{relDet}_N(L,L')=[e_1(\det\gamma)].
$$

Here a self-dual lattice is a finitely generated $\mathcal O_E$-submodule of $E^N$ which spans $E^N$ over $E$ and is self-dual for the standard Hermitian form: an element $y$ lies in the lattice exactly when its Hermitian pairing with every lattice element lies in $\mathcal O_E$.

From a determinant packet one obtains the underlying group $D$, its commutative group structure, the sequence $\mu_j$, the character $\chi_D$, the subgroup $U_O$, the map $e_1$, and the relative determinant maps $\operatorname{relDet}_N$. The packet axioms give:

<!-- lean: GlobalTheory.Mem.Chr.DtPack.chiD_UO -->
- $\chi_D$ is trivial on $U_O$;
<!-- lean: GlobalTheory.Mem.Chr.DtPack.rest_detCharacter_on_unitary_eq -->
- the restriction formula on unitary elements;
<!-- lean: GlobalTheory.Mem.Chr.DtPack.relDet_self -->
- $\operatorname{relDet}_N(L,L)=1$;
<!-- lean: GlobalTheory.Mem.Chr.DtPack.relDet_mul -->
- the cocycle identity
  

$$
\operatorname{relDet}_N(L,L')\operatorname{relDet}_N(L',L'')
  =
  \operatorname{relDet}_N(L,L'');
$$

<!-- lean: GlobalTheory.Mem.Chr.DtPack.relDet_smul -->
- if $L'=\gamma L$ for a unitary matrix $\gamma$, then
  

$$
\operatorname{relDet}_N(L,L')
  =
  [e_1(\det\gamma)].
$$

## 14. The example $\mathbb Q(\sqrt{-2})$

<!-- lean: GlobalTheory.Mem.Chr.NegTwoField -->
Let $K=\mathbb Q(\omega)$ with $\omega^2=-2$.

<!-- lean: GlobalTheory.Mem.Chr.negTwoFact -->
The rational number $-2$ is not a square in $\mathbb Q$: if $r^2=-2$ with $r\in\mathbb Q$, then $r^2\ge 0$, contradiction.

<!-- lean: GlobalTheory.Mem.Chr.negTwoNumberField -->
Thus the quadratic algebra $\mathbb Q(\sqrt{-2})$ is a number field.

<!-- lean: GlobalTheory.Mem.Chr.negTwoConj -->
Let $c$ be the nontrivial conjugation, sending $\omega$ to $-\omega$. It is an automorphism over $\mathbb Q$.

<!-- lean: GlobalTheory.Mem.Chr.negTwo_roots -->
Every root of unity in $K$ is equal to $1$ or $-1$. Indeed, suppose $x^m=1$ with $m>0$. Write $x=a+b\omega$. Then $x$ is integral over $\mathbb Z$, and so is its conjugate $\overline{x}$. Hence the trace $t=x+\overline{x}=2a$ is an integer. The norm is $N(x)=x\overline{x}=a^2+2b^2\ge 0$. Since $x^m=1$ with $m>0$, one has $N(x)^m=1$, and nonnegativity of $N(x)$ forces $N(x)=1$. Writing $a=t/2$, the norm equation becomes

$$
t^2+8b^2=4.
$$

Thus $t\in\{-2,-1,0,1,2\}$. The cases $t=0$ and $t=\pm1$ would force $b^2=1/2$ or $3/8$, impossible in $\mathbb Q$; equivalently, they would make $2$ or $6$ a rational square. Therefore $t=\pm2$, which gives $b=0$ and $x=\pm1$.

<!-- lean: GlobalTheory.Mem.Chr.cmData_negTwo -->
The field $K$ is totally complex: an embedding $K\to\mathbb R$ would send $\omega$ to a real number $r$ with $r^2=-2$, impossible. The extension $K/\mathbb Q$ has degree $2$, the conjugation $c$ is nontrivial, and the infinite places of $K$ are in bijection with the embeddings used in the CM data. Hence

$$
(\mathbb Q,K,c,\ w\mapsto \operatorname{emb}_w)
$$

(where $w$ ranges over the infinite places of $K$ and $\operatorname{emb}_w:K\hookrightarrow\mathbb C$ is the chosen complex embedding representing $w$) is CM data over $\mathbb Q$. This gives the explicit CM example $\mathbb Q(\sqrt{-2})$ with its conjugation and its archimedean embeddings.
