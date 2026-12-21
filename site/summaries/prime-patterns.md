# Gaps between candidates for prime patterns

Start with the pair $n,n+2$. Cross out $n$ if either number is divisible by 2, 3 or 5. This leaves a stretch of eleven consecutive starting positions with no surviving pair.

A pair that passes these tests is a **sieve candidate**. Either number might still be composite. The two constructions below give lower bounds on the longest gap between candidates as more primes enter the sieve.

[Ziller and Morack's paired Jacobsthal function](https://arxiv.org/abs/1706.00317) gives one connection to prime-pair questions.

## A small sieve by hand

The longest empty stretch runs from $18$ through $28$, so its length is $11$. A larger sieve can remove more of those survivors.

## The object being measured

Fix an admissible set $H$ of $k\ge2$ integer offsets: modulo each prime, at least one starting residue avoids all forbidden offsets. Let $G_H(x)$ be the longest interval containing no $n$ for which every $n+h$, $h\in H$, has no prime divisor at most $x$.

The following are lower bounds for this same quantity, with positive constants depending on $H$, for sufficiently large $x$.

| Construction | Guaranteed gap scale |
|---|---|
| Elementary covering | $x(\log x)^{k-1}$ |
| Matching-based argument | $x(\log x)^k/\log\log x$ |
| Rankin-style adaptation | $x(\log x)^{2k-1}(\log\log\log x)^k/(\log\log x)^{2k}$ |

The matching argument improves the elementary construction by a growing logarithmic factor. The Rankin-style adaptation gives a still larger lower bound for every fixed $k\ge2$, using the structure of the fixed shifts.

For $H=\{0,2\}$, the Rankin-style bound is

$$G_H(x)\gg_H x(\log x)^3\frac{(\log\log\log x)^2}{(\log\log x)^4}.$$

## How the constructions fit the literature

The matching proof combines sieve estimates with a hypergraph matching argument to cover a long interval of starting positions.

The second construction adapts the classical Rankin strategy to fixed patterns, using a Selberg sieve and estimates for smooth-number exceptions. It builds on methods in [Ford, Green, Konyagin and Tao, *Large gaps between consecutive prime numbers*](https://arxiv.org/abs/1408.4505).

[Ford, Konyagin, Maynard, Pomerance and Tao, *Long gaps in sieved sets*](https://arxiv.org/abs/1802.07604) discusses limitations of its method for higher-dimensional sieves. That broader setting does not have all the fixed-shift structure used in this comparison.

<h2 id="formal-proof-scope">What Lean checked</h2>

<!-- proof-scope:prime-patterns -->
Lean checked the step from two assumed results to the matching bound. The assumptions were the quantitative Selberg estimate and the labelled Bennett–Frieze matching theorem. The stronger Rankin-style bound has a separate written proof.
<!-- /proof-scope -->

## A related probability calculation

Knowing how often two sieve conditions hold separately leaves their joint frequency undetermined. A [two-event calculation](limits-of-evidence.md) gives the exact change from independence required to eliminate a joint event while preserving both individual frequencies.
