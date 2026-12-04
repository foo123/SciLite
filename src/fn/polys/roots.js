function roots(p)
{
    // adapted from https://github.com/foo123/Abacus
    if (1 >= p.length) return [];
    var d = p.length-1, tc, lo, hi,
        roots, found, i, j, m,
        ri, ratio, offset, iter,
        epsilon = __(1e-10),
        epsilonz = new complex(epsilon, O),
        zero = new complex(O, O),
        one = new complex(I, O),
        p_x, dp_x, px, dpx, reset;

    p = /*complexify*/(p.map(__));
    p_x = function(x) {
        return horner(p, x);
    };
    dp_x = function(x) {
        return scalar_div(scalar_sub(p_x(scalar_add(x, epsilonz)), p_x(x)), epsilonz);
    };
    reset = function reset(x) {
        if (is_complex(x))
        {
            reset(x.re);
            reset(x.im);
        }
        else if (is_interval(x))
        {
            x.$deps = null;
        }
    };

    // init
    tc = p.map(function(ci) {return interval_sup(complex(ci).abs());});
    i = tc.length-1; while ((0 < i) && eq(tc[i], O)) --i;
    hi = scalar_add(scalar_div((max(tc.slice(0, i)) || O), max([tc[i], I])), I);
    lo = scalar_div(tc[0], max([scalar_add(tc[0], max(tc.slice(1))), I]));
    roots = array(d, function() {
        return new complex(scalar_add(lo, scalar_mul(scalar_sub(hi, lo), stdMath.random())), __(stdMath.random()*pi/2), 'polar');
    });

    // root finding
    for (iter=1; iter<=5000; ++iter)
    {
        found = 0;
        roots.forEach(reset); // else slow for intervals
        for (i=0; i<d; ++i)
        {
            ri = roots[i];
            px = p_x(ri);
            dpx = dp_x(ri);
            if (eq(dpx.re, O) && eq(dpx.im, O))
            {
                if (n_le(interval_sup(scalar_abs(px.re)), epsilon) && n_le(interval_sup(scalar_abs(px.im)), epsilon))
                {
                    ++found;
                    continue;
                }
                ratio = new complex(hi, O);
            }
            else
            {
                ratio = px.div(dpx);
            }
            offset = ratio.div(one.sub(ratio.mul(roots.reduce(function(s, rj, j) {
                if ((j !== i) && !(eq(ri.re, rj.re) && eq(ri.im, rj.im))) s = s.add((ri.sub(rj)).inv());
                return s;
            }, zero))));
            if (is_interval(offset.re))
            {
                if (iter > d) ++found; // better check ??
            }
            else if (n_le(scalar_abs(offset.re), epsilon) && n_le(scalar_abs(offset.im), epsilon))
            {
                ++found;
            }
            roots[i] = ri.sub(offset);
        }
        if (found === d) break;
    }
    return roots;
}
fn.roots = function(p) {
    p = vec(p);
    if (!is_vector(p)) not_supported("roots");
    return realify(roots(p).sort(function(a, b) {
        return n_lt(interval_inf(real(a)), interval_inf(real(b))) ? -1 : (n_gt(interval_inf(real(a)), interval_inf(real(b))) ? 1 : 0);
    }));
};
