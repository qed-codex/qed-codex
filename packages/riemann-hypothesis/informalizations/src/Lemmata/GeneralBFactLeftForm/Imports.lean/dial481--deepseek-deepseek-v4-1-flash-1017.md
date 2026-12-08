---
module: "src/Lemmata/GeneralBFactLeftForm/Imports.lean"
declarations: ["Bl.general_b_fact_left_form.goal1"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "fd1bf2cfef6dddbe07aab4a290e97ae0a443bca3741c0ae7629d48f4e91c09ac", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module has no ambient assumptions or variables beyond those appearing in the single theorem below. It declares three universes, named $u$, $v$, and $w$, but they are not used by the theorem. It opens the namespaces `Module` and `Submodule`, and all declarations are placed in the namespace `Bl.general_b_fact_left_form`. No definition in the module is marked noncomputable.

## D1. `Bl.general_b_fact_left_form.goal1`

Let $n$ be a natural number. Let $f : \mathrm{Fin}(n) \to \mathbb{R}$ be a real-valued function on the finite type of natural numbers less than $n$, and assume that $f$ is antitone: whenever $a \le b$ in $\mathrm{Fin}(n)$, one has $f(b) \le f(a)$. Let $\theta$ be a real number and let $j \in \mathrm{Fin}(n)$. Then the theorem states

$$
\theta \le f(j)
\quad\Longleftrightarrow\quad
(j : \mathbb{N}) <
\#\{ i \in \mathrm{Fin}(n) \mid \theta \le f(i) \}.
$$

Here $(j : \mathbb{N})$ is the underlying natural-number value of $j$, and the cardinality is taken of the finite set of all indices $i \in \mathrm{Fin}(n)$ satisfying $\theta \le f(i)$.

Proof. For the forward implication, assume $\theta \le f(j)$. Consider any $i \in \mathrm{Fin}(n)$ with $i \le j$. By antitonicity, $f(j) \le f(i)$, hence $\theta \le f(i)$. Therefore the initial segment $\{i \in \mathrm{Fin}(n) \mid i \le j\}$ is contained in the filtered set $\{i \in \mathrm{Fin}(n) \mid \theta \le f(i)\}$. By monotonicity of finite cardinalities under inclusion, the cardinality of that initial segment is at most the cardinality of the filtered set. The cardinality of the initial segment is $(j : \mathbb{N}) + 1$. Therefore $(j : \mathbb{N}) + 1$ is at most the cardinality of the filtered set, which gives $(j : \mathbb{N}) < \#\{i \mid \theta \le f(i)\}$.

For the reverse implication, assume $(j : \mathbb{N}) < \#\{i \in \mathrm{Fin}(n) \mid \theta \le f(i)\}$. Suppose for contradiction that $\theta \le f(j)$ is false, so $f(j) < \theta$. We claim that every $i \in \mathrm{Fin}(n)$ with $\theta \le f(i)$ satisfies $i < j$. Indeed, if not $i < j$, then $j \le i$, and antitonicity gives $f(i) \le f(j)$. Together with $f(j) < \theta$, this yields $f(i) < \theta$, contradicting $\theta \le f(i)$. Thus the filtered set $\{i \in \mathrm{Fin}(n) \mid \theta \le f(i)\}$ is contained in the strict initial segment $\{i \in \mathrm{Fin}(n) \mid i < j\}$. Hence its cardinality is at most the cardinality of that strict initial segment, which is $(j : \mathbb{N})$. This contradicts $(j : \mathbb{N}) < \#\{i \mid \theta \le f(i)\}$. Therefore $\theta \le f(j)$.
