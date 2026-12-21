# Distinct products of three numbers

The triples $2,5,6$ and $3,4,5$ both multiply to 60. The three-factor case of [Erdős problem 425](https://www.erdosproblems.com/425) asks how many integers from 1 to $n$ we can keep if every triple of distinct numbers must give a different product. The primes up to $n$ already work.

## Result

Let $A$ be a subset of the integers from $1$ to $n$ whose three-element subsets all have distinct products. Writing $\pi(n)$ for the number of primes up to $n$, the bound is

$$|A|\le\pi(n)+O\!\left(n^{2/3}(\log n)^{1/3}\right).$$

Erdős’s proposed upper bound is $\pi(n)+O(n^{2/3})$. The bound above still has a factor of $(\log n)^{1/3}$ in the error term.

## Condition on the products

The two triples in the drawing share the factor 5. A test that requires six distinct numbers would miss this collision.

The condition includes pairs of subsets that share an element. The bound holds for sufficiently large $n$, with an absolute implied constant.

[Péter Pál Pach’s work on multiplicative 3-Sidon sets](https://arxiv.org/abs/1801.08733) studies the related condition in which all six elements of a product equality are distinct.

## Approach

The proof represents integers by edges joining two factors. Equal products then correspond to patterns in the graph, so restricting those patterns puts a limit on how many integers the set can contain. Keeping track of the sizes and ordering of prime factors sharpens the count.
