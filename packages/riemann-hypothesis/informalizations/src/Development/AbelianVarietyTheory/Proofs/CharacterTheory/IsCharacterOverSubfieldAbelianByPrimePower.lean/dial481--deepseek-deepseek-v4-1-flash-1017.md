---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldAbelianByPrimePower.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

The main result is a subfield realization theorem for characters of finite groups of a special type. Let $K$ be a field of characteristic zero, let $L$ be an algebraically closed field of characteristic zero equipped with a $K$-algebra structure, and let $G$ be a finite group whose elements all satisfy $g^m=1$ for some positive integer $m$. Suppose that $G$ is abelian-by-prime-power: there is a prime $p$ and a normal abelian subgroup $A$ such that every element of $G$ has a $p$-power lying in $A$. If $K$ contains a primitive $m$-th root of unity $\zeta$, then every $L$-valued character of $G$ that is defined over $L$ is already defined over $K$.

The central idea is to reduce to irreducible characters. Over the characteristic-zero algebraically closed field $L$, ordinary character theory applies. For a group with the abelian-by-prime-power property, every irreducible $L$-character is either one-dimensional or induced from a proper subgroup. The one-dimensional case is handled by the primitive $m$-th root in $K$, because all values of such a character are $m$-th roots of unity and hence lie in the image of $K$. The induced case is handled by strong induction on the order of the group, since the inducing subgroup is proper and therefore smaller.

## Definitions

A function $\chi:G\to L$ is a **character over $K$** if there exist a natural number $n$ and a representation $\rho:G\to\operatorname{GL}_K(K^n)$ of $G$ on the finite-dimensional $K$-vector space $K^n$ such that, for every $g\in G$, $\chi(g)=\iota(\operatorname{tr}(\rho(g)))$, where $\iota:K\to L$ is the structure map. Equivalently, $\chi$ is obtained from a finite-dimensional $K$-representation by taking traces and then extending scalars from $K$ to $L$. When $K=L$, this is the usual notion of the character of a finite-dimensional $L$-representation.

A **linear character** is a one-dimensional character, equivalently a homomorphism $G\to L^\times$ when $L$ is the coefficient field.

A finite group $G$ is **abelian-by-prime-power** if there exist a prime $p$ and a normal abelian subgroup $A\le G$ such that for every $g\in G$ there is some $k\ge 0$ with $g^{p^k}\in A$. Equivalently, $G/A$ is a finite $p$-group.

<!-- lean: GlobalTheory.BI.isChar_of_abByP -->
## Main Theorem

Let $K$ and $L$ be fields of characteristic zero, with $L$ algebraically closed and equipped with a $K$-algebra structure. Let $m$ be a positive integer, and let $\zeta\in K$ be a primitive $m$-th root of unity. Let $G$ be a finite group such that $g^m=1$ for every $g\in G$. Assume that $G$ is abelian-by-prime-power. Then for every function $\chi:G\to L$, if $\chi$ is a character over $L$, then $\chi$ is a character over $K$.

In other words, under the stated hypotheses, every $L$-valued character of $G$ that is defined over $L$ is already defined over $K$.

## Proof

We prove the result by strong induction on the order of $G$. More precisely, we show that for every finite group $G$ of order $N$, the assertion holds for all groups of order $N$, assuming it holds for all groups of smaller order.

Fix a finite group $G$ satisfying the hypotheses, and let $\chi:G\to L$ be a character over $L$. Because $L$ has characteristic zero, ordinary character theory applies: every finite-dimensional $L$-representation of $G$ is semisimple, and its character is a nonnegative integer linear combination of irreducible characters. The property of being a character over $K$ is closed under zero and addition: the zero character is represented by the zero-dimensional representation, and the sum of two $K$-characters is represented by the direct sum of the corresponding $K$-representations. Therefore, by the standard induction principle for characters, it suffices to prove that every irreducible $L$-character of $G$ is a character over $K$.

Let $\varphi:G\to L$ be an irreducible $L$-character. Since $L$ is algebraically closed and has characteristic zero, and since $G$ is finite and abelian-by-prime-power, the classification lemma for such groups applies. It says that $\varphi$ is either linear or induced from an $L$-character of a proper subgroup $T\le G$.

First suppose that $\varphi$ is linear. Then $\varphi$ is a homomorphism $G\to L^\times$. Since $g^m=1$ for every $g\in G$, we have $\varphi(g)^m=1$ for every $g$. The element $\zeta\in K$ is a primitive $m$-th root of unity. Its image $\iota(\zeta)$ under the structure map $\iota:K\to L$ is again a primitive $m$-th root of unity, because $\iota$ is injective. Since both fields have characteristic zero, the polynomial $x^m-1$ has distinct roots, and every $m$-th root of unity in $L$ is a power of $\iota(\zeta)$. Hence every value $\varphi(g)$ lies in the image of $K$. Moreover, because $\varphi$ is a homomorphism and $\iota$ is injective, the corresponding $K$-valued function is also a homomorphism $G\to K^\times$. This gives a one-dimensional $K$-representation whose character, after extending scalars to $L$, is exactly $\varphi$. Thus $\varphi$ is a character over $K$. This step uses the positivity of $m$, the primitivity of $\zeta$, the characteristic-zero assumptions, the exponent condition on $G$, and the $K$-algebra structure on $L$.

Now suppose that $\varphi$ is induced from an $L$-character $\psi:T\to L$ of a proper subgroup $T\le G$. Since $G$ is finite and $T$ is proper, we have $|T|<|G|$. Indeed, if $|T|=|G|$, then the subgroup $T$ would have the same finite cardinality as $G$, forcing $T=G$, contrary to properness.

The subgroup $T$ inherits the exponent condition: for every $t\in T$, we have $t^m=1$. It also inherits the abelian-by-prime-power property. To see this, let $A$ be a normal abelian subgroup witnessing the property for $G$. Then $A\cap T$ is normal and abelian in $T$. For each $t\in T$, some $p$-power of $t$ lies in $A$; since that power also lies in $T$, it lies in $A\cap T$. Hence $T$ is abelian-by-prime-power.

By the strong induction hypothesis applied to the smaller group $T$, the character $\psi$ is a character over $K$. Induction of characters from a subgroup preserves being a character over $K$: if $\psi$ is the character of a finite-dimensional $K$-representation of $T$, then the induced $K$-representation of $G$ has character equal to the induced character from $T$ to $G$. Therefore the induced character $\varphi$ is a character over $K$. This step uses finiteness of $G$, properness of $T$, inheritance of the exponent condition, inheritance of the abelian-by-prime-power property, and the induction hypothesis.

We have shown that every irreducible $L$-character of $G$ is a character over $K$. By the reduction to irreducible constituents and closure under addition, the original character $\chi$ is a character over $K$. This completes the strong induction step and proves the theorem for all finite groups satisfying the stated hypotheses.
