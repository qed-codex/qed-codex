---
module: "src/Formalism/RealPlaceAnalysis/StatementD.lean"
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

The module defines a shift vector $\rho_n$ on the index set $\{0,\ldots,n-1\}$ and states two universal inequalities. The first is an operator-matrix norm-square bound: it controls a parameter $p$ by the dimension, an ellipticity constant $A$, a scale $t$, and a family of continuous linear operators acting on a complex inner product space. The second is a dominance-order inequality: if an antitone real vector $\lambda$ exceeds an antitone real vector $\mu$ by a nonnegative combination of positive-root vectors $e_a-e_b$ with $a<b$, then after shifting both vectors by $\rho_n$, the squared Euclidean norm of $\mu+\rho_n$ is at most that of $\lambda+\rho_n$. The module states these two propositions but does not prove them.

## The shift vector

For a natural number $n$, write $[n]=\{0,1,\ldots,n-1\}$.

<!-- lean: Formalism.REAL.rhoS -->
**Definition 1 (The shift vector).** The vector $\rho_n\in\mathbb R^{[n]}$ is defined by
\[
\rho_n(i)=\frac{n-1}{2}-i \qquad (i\in[n]).
\]
Equivalently, its entries are $\frac{n-1}{2},\frac{n-3}{2},\ldots,-\frac{n-1}{2}$.

## Operator matrix norm-square bound

Let $H$ be a complex inner product space, with norm induced by the inner product. For a natural number $m$, let $[m]=\{0,\ldots,m-1\}$. Let $A,p,t$ be real numbers, let $w\in H$, let $x=(x_j)_{j\in[m]}$ and $z=(z_i)_{i\in[m]}$ be families of vectors in $H$, and let $R_{ij}:H\to H$ be continuous complex-linear operators for $i,j\in[m]$. The operator norm of $R_{ij}$ is denoted $\lVert R_{ij}\rVert$.

<!-- lean: Formalism.REAL.OperatorMatrixNormSqBound -->
**Definition 2 (Operator matrix norm-square bound proposition).** The proposition is the following universal assertion: whenever
\[
0<A,\qquad 0\le p,\qquad 0\le t,\qquad p\le \lVert w\rVert,
\]
whenever
\[
z_i=\sum_{j\in[m]} R_{ij}(x_j)\qquad (i\in[m]),
\]
whenever
\[
\lVert R_{ij}\rVert\le 2m \qquad (i,j\in[m]),
\]
and whenever
\[
\frac A2\,\lVert w\rVert^2\le \sum_{i\in[m]}\lVert z_i\rVert^2,
\qquad
\sum_{j\in[m]}\lVert x_j\rVert^2\le t p,
\]
then
\[
p\le \frac{8m^4 t}{A}.
\]
This proposition is stated, not proved, in the module.

## Dominance-order norm inequality

For a natural number $n$, let $e_i\in\mathbb R^{[n]}$ denote the standard basis vector with a $1$ in position $i$ and $0$ elsewhere. For $a,b\in[n]$, write
\[
r_{a,b}=e_a-e_b.
\]
A vector $v\in\mathbb R^{[n]}$ is antitone if $a\le b$ implies $v_b\le v_a$. For $v\in\mathbb R^{[n]}$, its squared Euclidean norm is
\[
\sum_{i\in[n]} v_i^2.
\]

<!-- lean: Formalism.REAL.DomCas -->
**Definition 3 (Dominance-order norm inequality proposition).** The proposition is the following universal assertion: for every natural number $n$, every antitone vectors $\lambda,\mu\in\mathbb R^{[n]}$, and every real $n\times n$ matrix $c=(c_{ab})$ with $c_{ab}\ge0$ for all $a,b\in[n]$, if
\[
\lambda-\mu
=
\sum_{\substack{a,b\in[n]\\ a<b}} c_{ab}\,(e_a-e_b),
\]
then
\[
\sum_{i\in[n]}\bigl(\mu_i+\rho_n(i)\bigr)^2
\le
\sum_{i\in[n]}\bigl(\lambda_i+\rho_n(i)\bigr)^2.
\]
Thus, when $\lambda-\mu$ is a nonnegative combination of the positive-root vectors $e_a-e_b$ with $a<b$, shifting both antitone vectors by $\rho_n$ makes the squared Euclidean norm of $\mu+\rho_n$ no larger than that of $\lambda+\rho_n$. This proposition is also stated, not proved, in the module.
