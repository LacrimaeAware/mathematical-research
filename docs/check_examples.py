"""Finite checks for the worked calculations. No third-party packages needed."""
from itertools import combinations
from math import comb, cos, exp, gcd, isclose, isqrt, log, pi, prod, sin, sqrt
from random import Random


def check_interval_rank():
    # Each nonzero column is a coordinate vector. Its dot product with
    # another such column is one exactly when the row indices coincide.
    for a,b,start,length in [(5,7,0,5), (7,11,13,6), (8,9,69,7),
                             (101,103,10000,100)]:
        target = [(n%a,n%b) for n in range(start,start+length)]
        columns = {j:i for i,j in target}
        assert len(columns) == length
        assert all((columns[j]==columns[k]) == (j==k)
                   for j in columns for k in columns)
        for r in range(length+1):
            retained = set(target[:r])
            squared_error = sum((1-int(cell in retained))**2 for cell in target)
            assert squared_error == length-r
            if (length,r) == (100,10):
                assert squared_error/length == 0.9
    print("Intervals: four identity Gram matrices and all rank budgets checked")


def check_products():
    # Compare one-dimensional shifts and local gates against applying
    # the same operations separately to the two residue coordinates.
    rng = Random(20260904)
    a,b = 5,7
    excluded = (0,a-2), (0,b-2)

    def factor(x,m,removed,word):
        for step in word:
            if step == 0 and x in removed:
                return None
            x = (x+step)%m
        return x

    for _ in range(150):
        word = rng.choices([-1,0,1], k=20)
        for initial in range(a*b):
            n = initial
            x = factor(n%a,a,excluded[0],word)
            y = factor(n%b,b,excluded[1],word)
            expected = None if x is None or y is None else (x,y)
            for step in word:
                if step == 0 and (n%a in excluded[0] or n%b in excluded[1]):
                    observed = None
                    break
                n = (n+step)%(a*b)
            else:
                observed = (n%a,n%b)
            assert observed == expected
    print("Composition: 150 sequences of 20 operations at all 35 starting points")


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
    # Independent conditional repeats have covariance equal to the
    # variance of the two type-specific means.
    assert ((0.5-1)**2 + (1.5-1)**2)/2 == 0.25
    assert isclose((1/3 + (1/2+1/3))/2, 7/12)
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
    print("Waiting times: matched covariance, deadline and boost optima checked on 2,400 pairs")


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
    check_interval_rank()
    check_products()
    check_cubes()
    check_factorials()
    check_waiting_times()
    check_examples()
