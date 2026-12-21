# Five marks, rank five

Place the integers 0 through 4 on a grid with five rows and seven columns. Each number’s remainder after division by 5 gives its row. Its remainder after division by 7 gives its column.

## Five marks, five directions

The marks run from $(0,0)$ to $(4,4)$. Put a one in each marked cell and zeros everywhere else. The first five columns form an identity matrix, so the matrix has rank five.

The slider sets how many rank-one pieces you can use to rebuild the pattern. A rank-one piece has the form $f(i)g(j)$, so every column is a multiple of the same vector $f$. Two pieces give at most two independent columns. The five marks need five.

Now start the run at 4. Its first three marks are $(4,4)$, $(0,5)$ and $(1,6)$. Even when the pattern wraps around the edges, all five marks land in different rows and different columns.

## What repeated operations can build

I started with a drawing of a diagonal of ones. Moving that diagonal one step represents a shift. What patterns can a sequence of shifts and filters generate?

Choose coprime integers $A,B>1$. The Chinese remainder theorem puts every integer modulo $AB$ in exactly one cell $(i,j)=(n\bmod A,n\bmod B)$ and fills every cell once. A shift by one advances each coordinate cyclically. A local filter can keep particular rows and particular columns, retaining their intersections.

Apply a shift to a pattern $f(i)g(j)$ and it becomes $f(i-1)g(j-1)$, with both indices read cyclically. Apply a row filter $p$ and a column filter $q$ and it becomes $(pf)(i)(qg)(j)$. Either operation preserves the product form. Starting from an all-ones grid, **a single sequence of these operations can only produce rank zero or one**.

The same reasoning describes the operators themselves. Each step acts separately on the two coordinates, with matrices $U_k$ and $V_k$. Their tensor product acts on grid entries. For two steps,

$$
(U_2\otimes V_2)(U_1\otimes V_1)
=(U_2U_1)\otimes(V_2V_1).
$$

The coordinate matrices can depend on order. The factorization still holds. Adding the outputs of several sequences allows more directions. A sum of $R$ products has rank at most $R$.

## Why the error falls in equal steps

Let $K$ mark $L$ consecutive integers with $1\le L\le\min(A,B)$. Two different integers in the run differ by less than either modulus. They cannot share a row or a column. Permuting rows and columns therefore turns the marked cells into an identity block of size $L$ with zeros elsewhere.

All $L$ nonzero singular values equal one. For a rank budget $0\le R\le L$, the smallest possible **relative squared error** is

$$
\min_{\operatorname{rank}(M)\le R}
\frac{\|K-M\|_F^2}{\|K\|_F^2}
=\frac{L-R}{L}.
$$

Here the squared Frobenius norm sums the squares of the entries. It equals $L$ for the target. To see why no fit can beat the formula, let $P$ be orthogonal projection onto the column space of a proposed fit $M$. The closest vectors in that space to the columns of $K$ are their projections. The nonzero columns of $K$ are distinct coordinate vectors. The total squared length of their projections is at most the sum over a complete coordinate basis, which equals $\operatorname{rank}(P)\le R$. At least $L-R$ squared error remains.

Keeping any $R$ of the original marks attains the bound. Other optimal fits can look different, since all the nonzero singular values coincide.

## The 100-mark experiment

Put the integers 10,000 through 10,099 on a grid with 101 rows and 103 columns. Each row and column contains at most one mark. A rank-10 approximation leaves **90% of the original squared norm** as error. To reduce the relative Frobenius norm of the error to 10%, its square has to fall to 1%. That takes rank 99.

This is a constraint on approximating this particular matrix in these coordinates. Checking whether a single integer lies in the interval still takes just two comparisons.

<h2 id="reproduce-the-calculation">Checks on the four grids</h2>

The [Python checks](../../scripts/check_examples.py) test the four displayed grids and the product identity for 150 sequences of 20 shifts and filters. For each interval the script checks that its nonzero columns are distinct coordinate vectors, so their Gram matrix is the identity. It also verifies the squared error for each rank shown.

For a different effect of filtering, see [when the order of two flips matters](operator-order.md).
