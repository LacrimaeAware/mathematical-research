# Remainders in Pascal’s triangle

Follow column 7 down Pascal’s triangle. Divide each entry by 3 and all three remainders appear. Divide by 9 and the only remainders are $0,1,3,6,8$.

In column $k$, the entries are $\binom{n}{k}$ for $n\ge k$. The question is which columns reach every possible remainder when the divisor is a prime power.

The list modulo $9$ can be checked in just $27$ rows. For $1\le j\le7$, each $\binom{27}{j}$ is divisible by $9$, since $j\binom{27}{j}=27\binom{26}{j-1}$ and $j$ contains at most one factor of $3$. Expanding $\binom{n+27}{7}$ by how many entries come from the last $27$ gives the same remainder as $\binom{n}{7}$. Thus the first $27$ rows suffice, with entries above the triangle taken as zero.

## How common are columns that reach every remainder?

Fix any prime $p$. Among the first $X$ columns, the proportion that attain every remainder modulo every power of $p$ tends to one as $X$ grows. The same column works at every precision, though different entries can supply different remainders.

Sun and Zhang established this property for explicit families of columns and asked which columns have it for a given prime. The density theorem shows how common the property is. A full classification of the exceptional columns remains open in general. [Sun and Zhang, *Binomial coefficients and the ring of p-adic integers*](https://arxiv.org/abs/0812.3089)

## Several primes at once

Choose a fixed $b$ with $0<b<1/25$. For a proportion tending to one of the columns $k\le X$, the conclusion holds simultaneously for every prime $p\le(\log X)^b$. Those columns attain every remainder modulo every integer whose prime factors lie in that range, with arbitrary exponents. Sun and Zhang’s conjecture about columns satisfying the condition at *every* prime up to $k$ remains open.
