---
module: "src/Formalism/SizeWindowBrackets/RealSlopeBoundsSplit.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module introduces weighted-mean comparison bounds for real-valued functions on a finite index set. The central objects are a weighted mean, a finite maximum, an excess functional comparing a maximum of one shifted family with a weighted mean of another shifted family, and a corrected bound obtained by adding a weighted mean of a decrement-plus-error term. The main assertions are two comparison principles—one for an equality slope relation and one for an inequality slope relation—together with a counterexample proposition stating that nonnegativity of the decrement cannot be dropped, a sharpness statement on a two-point index set, and two global slope bounds, the second a split version using an auxiliary function. This is a statement-only module: it defines these objects and states the assertions as propositions, without proving them.

Let \(I\) be a finite index set; it is assumed nonempty whenever a maximum is used. All functions below are real-valued. For a weight function \(q\) and a function \(x\), put
\[
\operatorname{W}_q(x)=\frac{\sum_{i\in I} q_i x_i}{\sum_{i\in I} q_i}.
\]
In all comparison and bound statements below the weights satisfy \(q_i>0\) for all \(i\), so the denominator is nonzero. For a finite nonempty \(I\) and a function \(y\), put
\[
\operatorname{Max}(y)=\max_{i\in I} y_i.
\]
For functions \(a,b\), define the shift mean
\[
\operatorname{Shift}_q(a,b)=\operatorname{W}_q(a-b).
\]
For functions \(\alpha,\beta,\eta\), define the excess
\[
\operatorname{Exc}_q(\alpha,\beta,\eta)
=\operatorname{Max}(\alpha-\eta)-\operatorname{Shift}_q(\beta,\eta).
\]
For functions \(\gamma,\delta,\zeta,\rho,\epsilon\), define the corrected bound
\[
\operatorname{Corr}_q(\gamma,\delta,\zeta,\rho,\epsilon)
=\operatorname{Max}(\gamma-\zeta)-\operatorname{Shift}_q(\delta,\zeta)
+\operatorname{W}_q(\rho+\epsilon).
\]
Thus the shift mean is the weighted mean of the pointwise difference \(a-b\), the excess compares the maximum of \(\alpha-\eta\) with the weighted mean of \(\beta-\eta\), and the corrected bound adds the weighted mean of \(\rho+\epsilon\).

For an arbitrary index set \(I\), functions \(p,n,P,m,r,e\), and a scalar \(\sigma\), the equality slope relation is
\[
(\forall i,\ p_i\le P_i+\sigma-r_i)
\quad\text{and}\quad
(\forall i,\ n_i=m_i+\sigma-r_i-e_i).
\]
The inequality slope relation has the same first condition, while the second condition is replaced by
\[
(\forall i,\ m_i+\sigma-r_i-e_i\le n_i).
\]
The first inequality is common to both relations.

For a finite nonempty \(I\), the equality-slope comparison principle asserts that for all functions \(q,p,n,P,m,H,r,e\) and scalar \(\sigma\), if \(q_i>0\) and \(r_i\ge0\) for all \(i\), and if the equality slope relation holds, then
\[
\operatorname{Exc}_q(p,n,H)\le \operatorname{Corr}_q(P,m,H,r,e).
\]
The inequality-slope comparison principle has the same hypotheses and conclusion, but with the inequality slope relation in place of the equality slope relation.

The module also states a proposition asserting that the nonnegativity assumption on \(r\) is essential for the equality-slope comparison: namely, that the following universal claim is false—for every one-point index set, every positive weight, and every equality slope relation, without requiring \(r_i\ge0\), the comparison inequality holds. Equivalently, this proposition asserts that there is a one-point configuration with \(q_i>0\) and the equality slope relation for which
\[
\operatorname{Exc}_q(p,n,H) > \operatorname{Corr}_q(P,m,H,r,e).
\]

The sharpness assertion states that equality in the equality-slope comparison can occur on a two-point index set with positive error and some positive decrement. More precisely, there exist a two-point index set \(I\), functions \(q,p,n,P,m,H,r,e\) on \(I\), and a scalar \(\sigma\), such that \(q_i>0\), \(r_i\ge0\), and \(e_i>0\) for all \(i\), some \(r_i>0\), the equality slope relation holds, and
\[
\operatorname{Exc}_q(p,n,H)=\operatorname{Corr}_q(P,m,H,r,e).
\]

For a finite nonempty \(I\), the global slope bound asserts that for all functions \(q,p,n,P,m,H,r,e\) and all scalars \(\sigma,A,A',V\), if \(q_i>0\) and \(r_i\ge0\) for all \(i\), if the inequality slope relation holds, if \(P_i\le A\) for all \(i\), if \(-A'\le m_i\) for all \(i\), and if
\[
|H_i-H_j|\le V
\]
for all \(i,j\), then
\[
\operatorname{Exc}_q(p,n,H)\le A+A'+V+\operatorname{W}_q(r+e).
\]

The split slope bound is the same statement with an auxiliary function \(l\) and scalar \(s\). For a finite nonempty \(I\), for all functions \(q,p,n,P,m,H,r,e,l\) and all scalars \(\sigma,A,A',s,V_1,L\), if \(q_i>0\) and \(r_i\ge0\) for all \(i\), if the inequality slope relation holds, if \(P_i\le A\) and \(-A'\le m_i\) for all \(i\), if
\[
|(H_i+s l_i)-(H_j+s l_j)|\le V_1
\]
for all \(i,j\), and if
\[
|l_i-l_j|\le L
\]
for all \(i,j\), then
\[
\operatorname{Exc}_q(p,n,H)
\le A+A'+(V_1+|s|L)+\operatorname{W}_q(r+e).
\]
Thus the split version controls the oscillation of the adjusted height \(H+s l\) and pays the additional term \(|s|L\) for the oscillation of \(l\).
