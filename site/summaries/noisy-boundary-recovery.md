# Recovering two boundaries and their noise rates

Suppose a device reports whether two hidden linear tests agree, but sometimes flips its answer. The two output classes may have different, unknown error rates. Can the measurements identify both the hidden tests and the errors?

Recovery with unknown asymmetric label noise has an established theory, including [Scott, Blanchard and Handy’s work](https://proceedings.mlr.press/v30/Scott13.html). This study asks which low-order measurements contain enough information for a specific two-boundary model.

## Result

**Two different pairs of boundaries and noise rates can have identical label-weighted population moments through degree three.** Under the Gaussian model below, adding selected fourth-degree moments identifies both the boundaries and the rates. The ambiguity concerns what these moments reveal. A method using the full observations can access other information.

A label-weighted moment averages the observed label multiplied by a polynomial of the input coordinates. The degree tells us which polynomial measurements are available.

| Available measurements | What they determine |
|---|---|
| Label-weighted moments through degree three | Can leave two different geometries and noise channels indistinguishable |
| Selected fourth-degree moments, together with lower-degree measurements | Recover both boundaries and both flip rates under the model |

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
