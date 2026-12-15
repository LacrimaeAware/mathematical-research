# When does the order of two flips matter?

Start at **10**. Flip the left bit and then the right bit. Reverse the order and the result is still **01**. Now discard a path as soon as it visits **11**. The first order passes through **00** and survives. The second stops at **11**.

<!-- operator-demo -->

The timing of the check matters. If we inspect only the final state, both paths pass. Checking after each flip lets the intermediate state decide the outcome.

## Which starting states reveal the difference?

Return to the initial setup, with only **11** excluded. Starting at **01** also distinguishes the two orders. Starting at **00** tells us nothing, since both paths end at the excluded state. Even on this tiny square, the choice of starting point matters.

There is an exact test for any number of bits. Choose two distinct positions to flip and fix all the other bits. This gives a square of four states. **The two orders disagree somewhere on the square exactly when three corners are retained.**

To see why, a surviving two-step path needs three distinct corners. With fewer than three, every path stops. With all four, both routes lead to the same destination. With exactly three, the two opposite retained corners each admit just one route to the other.

## Counting the effect with matrices

Give each retained state $x$ a basis vector $e_x$. The operator $A_i$ sends it to the vector for the state with bit $i$ flipped, or to the zero vector if the new state is excluded. The zero vector represents a discarded path. It is different from the state whose bits are all zero.

The commutator $[A_i,A_j]=A_i A_j-A_j A_i$ subtracts the outcomes in opposite orders. Read each product from right to left. In the initial example, let $i$ be the left position and $j$ the right. Starting at **10**, the right flip first gives zero, while the left flip first gives $e_{01}$ after both steps. Thus $[A_i,A_j]e_{10}=-e_{01}$. Let $b_{ij}$ count the squares with exactly three retained corners for this pair of bit positions. Then

$$
\operatorname{rank}[A_i,A_j]=2b_{ij}.
$$

On each such square, the two opposite retained corners map to each other with opposite signs. The third maps to zero. This gives rank two. All other squares contribute zero. Since fixing the remaining bits partitions the states into disjoint squares, their ranks add.

For example, keep all three-bit states except **111**. For flips of the first two bits, the square ending in **0** is full. The square ending in **1** has three corners, so the rank is two. Of seven possible starting states, only **011** and **101** reveal the difference for these flips.

## When every pair commutes

Join retained states when they differ in one bit. **All the flip operators commute exactly when every connected component is a subcube.** In a subcube some bits stay fixed and the remaining bits vary freely.

Suppose every pair commutes. Along an edge that flips bit $i$, both ends allow the same moves. Indeed, if another bit $j$ can be flipped at one end, those three corners force the fourth to be present too. Otherwise the square would exhibit an order effect.

The available moves are therefore constant along every path in a component. All combinations of those moves are possible, while every other bit is fixed. That is a subcube. Conversely, within a subcube each flip either moves freely or always stops the path, so every pair commutes.

This calculation concerns a rule that discards paths. A rule that keeps the last valid state, or combines several states into one, defines different operators.

## Check the small cubes

The [Python checks](../../scripts/check_examples.py) enumerate every retained subset for one through four bits. Across 65,812 subsets, they compare the rank with twice the count of three-corner squares and check whether every connected component is a subcube. The argument above covers arbitrary dimension.

For a different restriction on operations, see [what shifts and filters can build](operator-rank.md).
