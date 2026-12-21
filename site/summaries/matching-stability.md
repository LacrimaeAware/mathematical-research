# When two decision boundaries cancel

Crossing a line flips the model’s answer. Put two lines in the same place and the answer flips twice, leaving it unchanged. In the drawing, the lines meet at a small angle. The shaded wedges show where the two tests disagree.

The question is how close the boundaries must be if their effects almost always cancel. This is an example of **inverse stability**, a problem [Berner, Elbrächter and Grohs](https://arxiv.org/abs/1905.09803) also study for neural networks.

## Result

For Gaussian inputs, suppose an even number of boundary tests usually give the same combined answer. The boundaries can be paired so that the total cost of matching them is at most a constant times the probability of the less common answer. The constant depends on the number of boundaries and their maximum distance from the origin. It stays the same as the input dimension grows.

If the true boundaries are separated and the prediction error is sufficiently small, every true boundary matches a distinct estimated one with error proportional to prediction error.

## The guarantee

Take an even number $k\ge 2$ of boundary tests $h_i(x)=\operatorname{sign}(u_i\cdot x-b_i)$, where $\|u_i\|=1$ and $|b_i|\le T$. Define the departure of their combined output from a constant by

$$\Delta=1-\left|\mathbb E\prod_{i=1}^k h_i(G)\right|,\qquad G\sim N(0,I).$$

The same boundary can be written as $(u,b)$ or $(-u,-b)$. Reversing both signs flips the test away from the boundary but leaves $\Delta$ unchanged. Taking the smaller cost over the two orientations gives

$$d_{ij}=\min_{s=\pm1}\bigl(\arccos(s\,u_i\cdot u_j)+|b_i-s b_j|\bigr).$$

Let $D$ be the smallest sum of these costs over all ways of pairing the $k$ tests. The written proof establishes

$$\sqrt{\pi/2}\,\Delta\le D\le C(k,T)\,\Delta.$$

The global constant is explicit and can be large. A sharper estimate applies when the true boundaries are separated.

## Two lines through the origin

Take two lines in the plane with smaller angle $\alpha\le\pi/2$. Choose the signs of the tests so that their normals make angle $\alpha$. The tests disagree in two wedges of total angle $2\alpha$. A standard Gaussian has uniform direction, so disagreement has probability $\alpha/\pi$. Thus $\Delta=2\alpha/\pi$ and the only matching costs $D=\alpha$. Here the exact relation is $D=(\pi/2)\Delta$.

## Approach

A boundary far from every other boundary creates a region where its sign change is visible. Gaussian probability estimates turn that visible region into a lower bound on prediction disagreement. Repeatedly pairing nearby boundaries gives the global estimate, accounting for how each removal changes the error.

This supports the broader [geometry-recovery study](geometry-recovery.md), especially its treatment of collisions.
