# Recovering hidden boundaries from accurate predictions

Consider a classifier whose label changes each time an input crosses one of several straight boundaries. If a polynomial predictor almost always gives the same label, how closely must it reproduce those boundaries?

Suppose the inputs are standard Gaussian and the target has $r$ separated boundaries with bounded offsets. For a normalized polynomial predictor of degree at most $r$, sufficiently small prediction error bounds the **error in the polynomial coefficients** by a constant times the prediction error. That constant is independent of the surrounding dimension. Normalization matters because doubling every coefficient leaves all predictions unchanged.

## A reconstruction example

Low-degree label moments summarize how the labels correlate with polynomial features.

For $X\sim N(0,1)$, let the label be $\operatorname{sign}(X^2-1)$. The true boundaries are $-1$ and $1$. Using the label moments through degree two directly as coefficients in the orthonormal Hermite basis puts the boundaries near $\pm1.32477$ and misclassifies about 13.2% of the Gaussian population. Convex reconstruction recovers the target from the same exact moments. In this symmetric one-dimensional example, knowing in advance that the boundaries are at $-a$ and $a$ also lets one recover $a$ from the mean label alone.

## The coefficient guarantee

Let $P$ be the product of $r\ge 2$ factors $u_i\cdot x-b_i$, rescaled to have Gaussian $L^2$ norm one. Each normal has unit length and each threshold satisfies $|b_i|\le T$. Require every pair of boundaries to be at least $\eta>0$ apart in the [angle-and-threshold distance](matching-stability.md), which treats $(u,b)$ and $(-u,-b)$ as the same boundary.

For any polynomial $Q$ of degree at most $r$ with $\|Q\|_2=1$, let $\varepsilon$ be the probability that $Q$ and $P$ have different signs on a standard Gaussian input. For sufficiently small $\varepsilon$,

$$\|Q-P\|_2\le C(r,T,\eta)\,\varepsilon.$$

The norm is Gaussian $L^2$, equivalently the Euclidean distance between coefficients in an orthonormal Hermite basis. A predictor may use extra coordinates and need not already have the correct factorized form. The constant is uniform in the ambient dimension when $r$, $T$ and $\eta$ are fixed.

## From measurements to boundaries

Suppose the vector of label moments through degree $r$ is known to Euclidean error $\delta$. At requested accuracy $\tau$, the convex reconstruction has root-mean-square coefficient error $O_{r,T,\eta}(\delta+\tau)$. For sufficiently small $\delta+\tau$, the individual boundaries can also be matched to that accuracy with constant success probability.

An adversary may also replace a fraction $\xi$ of whole observations, including inputs and labels. For sufficiently small $\xi+\tau$, a refinement recovers the coefficients and individual boundaries with error $O_{r,T,\eta}(\xi+\tau)$ and constant success probability. On the same success event, the clean prediction error satisfies the same bound. This uses the Gaussian learning algorithms of Diakonikolas, Kane and Stewart. [Learning Geometric Concepts with Nasty Noise](https://arxiv.org/abs/1707.01242)

## Direct fitting and moment measurements

The manuscript also compares recovering from moments with fitting the observations directly. In dimension $n$, a polynomial of degree at most $r$ has $M=\binom{n+r}{r}$ coefficients. If $m$ of $N$ observations are replaced, an empirical sign-error minimizer satisfies a coefficient bound of order

$$O_{r,T,\eta}\!\left(\frac{m}{N}+\frac{M\log N+\log(1/\beta)}{N}\right)$$

with probability at least $1-\beta$ in the small-error regime.

A two-boundary example gives a raw-sample lower bound of order $(m+1)/N$. A separate conditioning calculation quantifies how moment inversion becomes less stable as two boundaries approach one another. Together these results distinguish the cost of limited measurements from the cost of noisy observations.

## Proof and related work

Near a true boundary, the label switches sides. The proof turns the probability of missed sign changes into coefficient estimates, then separates the relevant coordinates from the surrounding ones. Convex reconstruction uses the curvature of a Gaussian absolute-value objective.

<!-- proof-scope:geometry-recovery -->
Written coefficient stability, convex moment reconstruction and sample-recovery bounds for fixed complexity and separated, bounded boundaries.
<!-- /proof-scope -->

[Matching stability](matching-stability.md) handles boundaries that collide or cancel. [Recovery with unknown label noise](noisy-boundary-recovery.md) gives a measurement threshold for recovering two boundaries together with their error rates.
