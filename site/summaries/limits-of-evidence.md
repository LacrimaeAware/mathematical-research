# Two events that never coincide

Each event occurs 10% of the time. If they are independent, they coincide 1% of the time. To eliminate that overlap while keeping both rates at 10%, we have to move **2% of the probability mass**.

One percentage point comes from “both” and one from “neither.” The two middle rows each gain a point.

| Outcome | Independent | Never coincide |
|---|---|---|
| Both | 1% | 0% |
| First only | 9% | 10% |
| Second only | 9% | 10% |
| Neither | 81% | 80% |

The probability of **exactly one** event rises from 18% to 20%. This two-point change is the total variation distance between the two distributions.

## Unequal event rates

Let the individual probabilities be $\alpha$ and $\beta$, with $\alpha+\beta\le1$. These rates and the requirement that the events never coincide determine the joint distribution of their two indicators. Its total variation distance from independence is $2\alpha\beta$. Total variation is the largest difference in probability that two distributions assign to the same event.

The mutual information of the two indicators under this distribution is asymptotic to $\alpha\beta$ as both rates tend to zero, using natural logarithms.

## Why joint estimates matter

A dependence estimate that allows an error of $2\alpha\beta$ in total variation can be consistent with a joint probability of zero. The distinction between individual and simultaneous conditions also arises in sieve problems involving prime pairs. [Terence Tao’s sieve-theory notes](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/)
