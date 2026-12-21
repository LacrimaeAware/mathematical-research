# Recovering two boundaries from noisy labels

In one model, two lines meet at a right angle. In the other, they meet at $60^\circ$. Each model gives a point a positive label when its two linear tests agree and a negative label when they disagree. Sometimes it flips the label by mistake.

## Result

With Gaussian inputs and the error rates in the [example below](#two-models-that-agree-through-degree-three), the two models have identical **label-weighted moments through degree three**. A single fourth-degree moment tells them apart.

To calculate one of these moments, multiply the reported label by a polynomial in the point’s coordinates and take the average over the population. The degree refers to the polynomial.

| Measurements under the Gaussian model | What they determine |
|---|---|
| Label-weighted moments through degree three | Different boundaries and error rates can give the same values |
| Selected fourth-degree moments together with lower-degree moments | Both boundaries and both error rates, up to the model’s symmetries |

[Scott, Blanchard and Handy](https://proceedings.mlr.press/v30/Scott13.html) study the broader problem of recovery when the two classes have different unknown error rates.

## The model

Inputs are standard Gaussian. The clean response is $\operatorname{sign}((a\cdot X)(b\cdot X))$, for two distinct boundaries through the origin. Each clean class has a constant flip rate, with $\eta_++\eta_-<1$. Recovery respects the symmetries of the unordered boundary pair. These are guarantees from population moments; the proof also gives perturbation bounds for estimated moments.

## Two models that agree through degree three

In the plane, take the normals at angles $\pm\theta/2$ from the horizontal. Compare these two models.

| Model | Angle $\theta$ | Flip a positive label | Flip a negative label |
|---|---|---|---|
| A | $90^\circ$ | $1/4$ | $1/4$ |
| B | $60^\circ$ | $1/2-1/(3\sqrt3)$ | $1/2-2/(3\sqrt3)$ |

Write $\phi$ for the input angle, $Y$ for the observed sign, $\delta=\eta_- - \eta_+$ and $\gamma=1-\eta_+-\eta_-$. The clean sign is positive precisely when $\cos(2\phi)>-\cos\theta$, apart from the boundaries. Integrating over the uniform angle gives

$$
\begin{aligned}
\mathbb E Y &= \delta+\gamma(1-2\theta/\pi),\\
s=\mathbb E[Y\cos(2\phi)] &= 2\gamma\sin\theta/\pi,\\
\mathbb E[Y\cos(4\phi)] &= -s\cos\theta.
\end{aligned}
$$

Use radians in these formulas. Both models give mean zero and $s=1/\pi$. Reflection symmetry removes the sine terms. The radius is independent of angle, so these values determine all moments through degree two. Odd moments vanish under a half-turn.

The fourth harmonic is zero in A and $-1/(2\pi)$ in B. Multiplying $\cos(4\phi)$ by the fourth power of the radius gives the polynomial $x^4-6x^2y^2+y^4$. Its label-weighted expectation therefore separates the two models.

## Approach

Second-degree measurements identify the relevant plane but mix together the boundary angle and noise strength. Fourth-degree measurements separate those quantities. A bounded angular implementation uses the same geometric information and is unchanged by positive rescaling of individual inputs.

Recovery becomes less stable as the angle between the boundaries narrows. [Recovery from corrupted Gaussian observations](geometry-recovery.md) treats a different source of error, where entire inputs and labels can be replaced.
