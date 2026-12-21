# Factorial products after deleting divisors

Start with $11+11$ and move one unit at a time from the first number to the second. Multiply their factorials, skipping every factor that divides 22 or 24. The first four products are all $1$ or $-1$ modulo 23. At $7+15$ the remainder jumps to 15.

For any prime $p\ge7$, split $p-1$ into nonnegative integers $a,b$. Before any deletions, Wilson’s theorem gives $a!b!\equiv(-1)^{a+1}\pmod p$. To see this, replace each factor in $(a+1)\cdots(p-1)$ by its negative complement modulo $p$.

Now delete the divisors of $p-1$ and $p+1$ from each factorial. The calculation below tracks the first step away from the balanced split where the reduced product leaves $\{1,-1\}$ modulo $p$.

## The first failed split for the prime 23

For $p=23$, delete the divisors of $22$ or $24$. In particular, the reduced product up to $11$ is $5\cdot7\cdot9\cdot10$, which is $-1$ modulo $23$. Squaring gives $1$ at the center.

| Split | Factor leaving / entering | Product mod 23 |
|---|---|---|
| 11 + 11 | Start | 1 |
| 10 + 12 | Both 11 and 12 deleted | 1 |
| 9 + 13 | Both 10 and 13 kept | 22 |
| 8 + 14 | Both 9 and 14 kept | 1 |
| 7 + 15 | 8 deleted, 15 kept | 15 |

The first asymmetry is the step that removes $8$ and introduces $15$. The first factor was absent already. The second multiplies the product by $15$.

## The general count

Put $m=(p-1)/2$. Let $L$ be whichever of $(p-1)/3$ and $(p+1)/3$ is an integer. **Exactly $m-L+1$ consecutive splits work** when we start at the center and decrease $a$ by one at each step.

**Why the center works.** Let $D$ be the set of deleted factors up to $m$. Inversion modulo $p$, followed by choosing the sign that puts the result in $1,\ldots,m$, permutes $D$. Indeed, $1$ maps to itself. A divisor $j\ge2$ of $p-1$ maps to $(p-1)/j$. A remaining divisor of $p+1$ is at least $3$ and maps to $(p+1)/j$. Each partner is in range and applying the rule twice returns the original factor.

Consequently the product of the deleted factors equals its own inverse up to sign. Its square is $\pm1$ modulo $p$. Deleting that product from each copy of $m!$ therefore preserves the property of having residue $\pm1$.

**Why it first fails at $L$.** Moving from $(a,b)$ to $(a-1,b+1)$ exchanges $a$ for $p-a$. If both factors are kept, the product changes sign. If both are deleted, it stays the same.

The first exchange uses $m$ and $m+1$, both deleted. Below $m$, the largest deleted factor is $L$. To see this, the number among $p-1,p+1$ divisible by three contributes its third. Every other divisor below $m$ is at most $(p+1)/4$, which is at most $L$ for $p\ge7$. Above $m+1$ and below $p-1$ there are no deleted factors.

Thus the first unmatched exchange removes $L$ and adds $p-L$. The multiplier $p-L$ is neither $1$ nor $-1$ modulo $p$. The valid splits before this step have $a=m,m-1,\ldots,L$, giving the count.

The calculation assumes $p$ is prime and uses this particular deletion rule. Later splits may return to $\pm1$.
