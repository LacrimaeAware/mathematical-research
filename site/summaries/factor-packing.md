# A missing product in the 88 × 88 multiplication table

No two positive integers up to 88 multiply to 5,940. Yet four integers at most 88 multiply to its square, and six multiply to its cube.

<h2 id="an-example-with-a-cap-of-88">Checking the missing product</h2>

Take $N=5940$. If two factors at most $88$ multiplied to $N$, the smaller would have to lie between $68$ and $77$. None of those ten integers divides $5940$. The square and cube admit the following factorizations.

$$
\begin{aligned}
N^2 &= 66\cdot75\cdot81\cdot88,\\
N^3 &= 55\cdot75\cdot81^2\cdot88^2.
\end{aligned}
$$

In the associated algebra, this is a test of **seminormality**. If a ring contains an element’s square and cube, must it contain the element itself? The example shows how a missing product can violate that condition.

## A persistent square-and-cube obstruction

For every integer $n\ge19624$, there is an integer $N$ that cannot be expressed as the product of two positive integers at most $n$, while $N^2$ is a product of four and $N^3$ a product of six positive integers at most $n$.

The construction treats prime factors as items to distribute among bounded factors. Exact searches provide initial examples; scaling and [Dusart's explicit prime-interval estimate, Proposition 6.8](https://arxiv.org/abs/1002.0442), extend the coverage indefinitely.

## Larger families of missing elements

A later calculation corrects and extends a three-prime example from [Limbach, Scheidweiler and Triesch's multiplication-table paper](https://arxiv.org/abs/2503.23578). It gives a family of holes whose size satisfies

$$H_n\sim\frac{15}{4}\frac{n^{31/30}}{(\log n)^3}.$$

The corrected construction applies for $n\ge2^{120}$. Using the established algebra of seminormal monoid rings, these missing elements produce independent families in associated Picard-group calculations over every field.

## A separate depth result

The arithmetic repair argument also controls depth, an invariant measuring regularity in a commutative ring. For the graded multiplication-table rings, the asymptotic deficit between dimension and depth is at least about **6.43% of dimension**:

$$\liminf_{n\to\infty}\frac{\operatorname{dim}R_n-\operatorname{depth}R_n}{\operatorname{dim}R_n}\ge0.0643474512866896.$$

This conclusion uses the pattern of ways a missing factorization can be repaired. The translation from that arithmetic pattern to ring depth builds on classical monoid-ring theory, including [Bruns, Li and Römer](https://arxiv.org/abs/math/0506221).

<h2 id="further-question-and-proof-scope">Packing factors into layers</h2>

Prime-exponent vectors also connect the problem to configuration packing. The work gives a correspondence and examples where a fractional plan needs an extra whole layer. Whether one extra layer always suffices is the general round-up question.

<!-- proof-scope:factor-packing -->
The construction gives a family of missing products. A separate argument bounds the difference between the dimension and depth of the associated ring.
<!-- /proof-scope -->
