"""Finite checks for the worked calculations. No third-party packages needed."""
from itertools import combinations
from math import comb, cos, exp, gcd, isclose, isqrt, log, pi, prod, sin, sqrt


def components_are_cubes(states, bits):
    unseen = set(states)
    while unseen:
        start = unseen.pop()
        todo = [start]
        size = varying = 0
        while todo:
            x = todo.pop()
            varying |= x ^ start
            size += 1
            for bit in bits:
                if x ^ bit in unseen:
                    unseen.remove(x ^ bit)
                    todo.append(x ^ bit)
        # The component lies in the subcube spanned by its varying bits.
        if size != 1 << varying.bit_count():
            return False
    return True


def commutator_rank(states, i, j):
    # Each column has at most one nonzero entry. Count distinct nonzero rows.
    rows = set()
    for x in states:
        destination = x ^ i ^ j
        if destination in states and ((x ^ j in states) != (x ^ i in states)):
            rows.add(destination)
    return len(rows)


def check_cubes():
    masks = pairs = 0
    for d in range(1, 5):
        bits = [1 << i for i in range(d)]
        vertices = range(1 << d)
        faces = {(i, j): [{x, x ^ i, x ^ j, x ^ i ^ j}
                          for x in vertices if not x & (i | j)]
                 for i, j in combinations(bits, 2)}
        for mask in range(1 << len(vertices)):
            states = {x for x in vertices if mask & (1 << x)}
            ranks = []
            for (i, j), squares in faces.items():
                rank = commutator_rank(states, i, j)
                assert rank == 2 * sum(len(face & states) == 3 for face in squares)
                ranks.append(rank)
                pairs += 1
            assert (not any(ranks)) == components_are_cubes(states, bits)
            masks += 1
    print(f"Bit flips: {masks:,} retained subsets and {pairs:,} direction-pair checks")


def check_factorials():
    count = 0
    for p in range(7, 5001, 2):
        if any(p % i == 0 for i in range(3, isqrt(p) + 1, 2)):
            continue
        m = (p - 1) // 2
        products = [1]
        for j in range(1, p):
            keep = (p - 1) % j and (p + 1) % j
            products.append(products[-1] * (j if keep else 1) % p)
        values = [products[m-t] * products[m+t] % p for t in range(m + 1)]
        first_failure = next(t for t, value in enumerate(values) if value not in {1, p-1})
        assert first_failure == m - (p+1)//3 + 1
        if p == 23:
            assert values[:5] == [1, 1, 22, 1, 15]
        count += 1
    print(f"Factorial products: all {count} primes from 7 through 5000")


def check_waiting_times():
    def gap(t, boost):
        a = boost + 1
        # Survival of a sum of two exponentials with rates a, a+1.
        two = (a + 1) * exp(-a*t) - a * exp(-(a+1)*t)
        b_tail = (two + exp(-(a+1)*t)) / 2
        return b_tail - exp(-a*t)

    assert isclose(gap(log(2), 1), 1/16)
    assert isclose(gap(log(1.5), 1), 2/27)
    for q in [0.125, 0.25, 0.5, 1, 2, 4]:
        best_t = log((q + 2)/(q + 1))
        for i in range(1, 401):
            t = i / 80
            assert isclose(gap(t, q), q/2 * exp(-(1+q)*t) * (1 - exp(-t)))
            assert gap(t, q) <= gap(best_t, q) + 1e-13
            assert gap(t, q) <= gap(t, 1/t) + 1e-13
    print("Waiting times: deadline and boost optima checked on 2,400 pairs")


def check_examples():
    assert not any(5940 % i == 0 for i in range(68, 78))
    assert 5940**2 == prod([66, 75, 81, 88])
    assert 5940**3 == prod([55, 75, 81, 81, 88, 88])
    assert [n for n in range(30) if gcd(n*(n+2), 30) == 1] == [11, 17, 29]
    assert {comb(n, 7) % 9 for n in range(27)} == {0, 1, 3, 6, 8}
    assert {comb(n, 7) % 3 for n in range(27)} == {0, 1, 2}
    for k in range(2, 41):
        assert len({4*j + r for j in range(k+1) for r in range(k+1-j)}) == 4*k - 2
    for angle, pos, neg in [(pi/2, 1/4, 1/4), (pi/3, 0.5-1/(3*sqrt(3)), 0.5-2/(3*sqrt(3)))]:
        gamma = 1 - pos - neg
        assert abs(neg - pos + gamma*(1-2*angle/pi)) < 1e-14
        assert isclose(2*gamma*sin(angle)/pi, 1/pi)
        expected = 0 if angle == pi/2 else -1/(2*pi)
        assert isclose(-gamma*sin(2*angle)/pi, expected, abs_tol=1e-14)
    print("Small examples: bounded factors, sieving, residues, multiplication and label noise")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Checks require assertions enabled.")
    check_cubes()
    check_factorials()
    check_waiting_times()
    check_examples()
