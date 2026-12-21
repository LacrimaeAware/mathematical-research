# Different stages, same waiting-time distribution

In group A, everyone finishes a task in one stage. In group B, half the people need two stages. The two groups have the same distribution of finishing times on a single run. Select **+1** to see what happens when every stage speeds up.

## Two populations with the same single-run distribution

Write $\operatorname{Exp}(\lambda)$ for an exponential waiting time with rate $\lambda$ and mean $1/\lambda$.

- **Population A.** Everyone has one stage with waiting time $\operatorname{Exp}(1)$.
- **Population B.** Half have one stage with rate $2$. The other half have two independent stages with rates $1$ and $2$. Each individual keeps the same type across runs.

For a single run, the two-stage type in B has density $2(e^{-t}-e^{-2t})$ for $t\ge 0$. The calculation integrates over the time $u$ spent in the first stage.

$$
\begin{aligned}
&\int_0^t e^{-u}\,2e^{-2(t-u)}\,du\\
&\quad=2 e^{-2t}\int_0^t e^u\,du\\
&\quad=2(e^{-t}-e^{-2t}).
\end{aligned}
$$

Averaging this with the one-stage density $2e^{-2t}$ gives $e^{-t}$, exactly the density in A.

**Why pairing helps.** Time the same person twice. In B, people who take longer on the first run tend to take longer again because they are more likely to belong to the two-stage group. The individual mean waiting times are $1/2$ and $3/2$, equally likely. Two runs from the same individual are independent given the type. Their covariance therefore equals the variance of the individual means. Each mean differs from $1$ by $1/2$, so the covariance is $1/4$. In A everyone has the same mean, so the covariance is zero.

**Why the distinction matters.** Add $1$ to each stage rate. The new mean in A is $1/2$. In B the two types now have means $1/3$ and $1/2+1/3$, so the population mean is $7/12$. Even perfect knowledge of the original single-run density would leave the choice between these two predictions open.

The deadline predictions differ too. After the increase, the two-stage density is $6(e^{-2t}-e^{-3t})$. Averaging it with $3e^{-3t}$ and integrating from $t$ to infinity gives the probability that B is still waiting at time $t$. It exceeds A’s probability $e^{-2t}$ by $(e^{-2t}-e^{-3t})/2$, which is positive for every $t>0$. At $t=\log 2$, A has a $3/4$ chance of finishing by the deadline and B has an $11/16$ chance.

This calculation illustrates why one run can be insufficient. The general theorem concerns what the full joint distribution of matched runs determines.

## An exact observation threshold

Suppose each individual has **at most $m$ independent exponential stages**, where the bound $m\ge2$ is known. In a matched group, the runs are independent conditional on the individual’s stage count and rates, which stay fixed across runs. The population joint distribution of $m$ matched totals uniquely determines the population distribution of stage counts and unordered rates.

With $m-1$ runs per individual, two populations can have exactly the same distribution of observations. After the same positive increase in every stage rate, they can give different probabilities of finishing by any given positive deadline.

For a population with at most two stages, this means measuring each individual twice and keeping the pairing. The threshold concerns the full population distribution. A single pair of observed times cannot identify an entire population.

## Which deadline best separates the populations?

In this example, suppose a single observation records whether a run finishes by a deadline. Choose the deadline to maximize the absolute difference in completion probabilities. Write $\theta>0$ for the amount added to every rate.

Set $a=1+\theta$. The two-stage type now has rates $a$ and $a+1$. The same integral as above gives its density $a(a+1)(e^{-at}-e^{-(a+1)t})$. Average with the one-stage density and integrate. The probability of finishing by $t$ in A exceeds the probability in B by

$$
D(t,\theta)=\frac{\theta}{2}e^{-(1+\theta)t}(1-e^{-t}).
$$

For a fixed increase, the derivative in $t$ has the sign of $(a+1)e^{-t}-a$. The best deadline is therefore $\log((a+1)/a)$. For an increase of $1$, this gives **$\log(3/2)$**, with a probability difference of $2/27$. Waiting until $\log 2$ reduces that difference to $1/16$.

If the deadline is fixed instead, only the factor $\theta e^{-\theta t}$ varies. It peaks at $\theta=1/t$. Increasing the rates further makes both populations likely to finish before the deadline.

These choices maximize the probability gap for this particular pair of populations and a single yes-or-no observation. A different pair, observation cost or measurement rule can change the optimum.

## Estimating the response directly

The intervention adds a known rate $\theta$ to each stage. An explicit unbiased statistic uses matched totals to estimate the resulting completion probability, with a uniform guarantee when the hidden rates have a positive lower bound.

For two stages with rates at least $\ell$, a sample of $O((1+\theta/\ell)\varepsilon^{-2})$ independent matched pairs suffices to estimate the completion probability to error $\varepsilon$ at fixed confidence. For a boost $\theta\ge 2\ell$ and deadline $1/\theta$, this sample size is also necessary up to a constant factor for sufficiently small $\varepsilon$ and success probability $3/4$.

## Connection to existing work

[Vandermeulen and Scott](https://arxiv.org/abs/1607.00071) study mixture identification from grouped observations, with thresholds controlled by the number of mixture components. [Wei and Nguyen](https://arxiv.org/abs/2004.05542) study identification and estimation from repeated observations of latent types.

Here the controlling quantity is the **number of exponential stages within each type**. The population may mix arbitrarily many types, the number of stages can be unknown, and repeated rates are allowed. The proof uses the special transform structure of exponential sums to obtain the stage-count threshold.

## Related result: what a checkpoint changes

A separate discrete-time model uses independent geometric stages and multiplies their success probabilities by a known factor. Its exact total-time distribution identifies the accelerated law. An intermediate checkpoint can also reduce the observation cost: in explicit examples, one checkpoint removes the growth in episode count caused by a long known block of stages.

<h2 id="proof-scope">The role of the stage limit</h2>

<!-- proof-scope:hidden-stages -->
With at most m exponential stages, the joint distribution of m runs per person identifies the population distribution of stage counts and unordered rates. One fewer run can leave ambiguity. Uniform estimates require a positive lower bound on rates.
<!-- /proof-scope -->
