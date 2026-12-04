function roots(p)
{
    // adapted from https://github.com/foo123/Abacus
    if (1 >= p.length) return [];
    if (p.filter(function(p) {return is_interval(p) || (is_complex(p) && is_interval(p.re));}).length)
    {
        // interval array, compute bounds instead
        var inf_roots = roots(fn.intinf(p)),
            sup_roots = roots(fn.intsup(p));
        return array(p.length-1, function(i) {
            var lo = inf_roots[i], hi = sup_roots[i],
                lo_cmplx = is_complex(lo), hi_cmplx = is_complex(lo);
            return lo_cmplx || hi_cmplx ? new complex(
                fn.interval(lo_cmplx ? lo.re : lo, hi_cmplx ? hi.re : hi),
                fn.interval(lo_cmplx ? lo.im : lo, hi_cmplx ? hi.im : hi)
            ) : fn.interval(lo, hi);
        });
    }
    var d = p.length-1, tc, lo, hi,
        rts, found, i, j, m,
        ri, ratio, offset, iter,
        epsilon = __(1e-10),
        epsilonz = new complex(epsilon, O),
        zero = new complex(O, O),
        one = new complex(I, O),
        p_x, dp_x, px, dpx;

    p = /*complexify*/(p.map(__));
    p_x = function(x) {
        return horner(p, x);
    };
    dp_x = function(x) {
        return scalar_div(scalar_sub(p_x(scalar_add(x, epsilonz)), p_x(x)), epsilonz);
    };

    // init
    tc = p.map(function(ci) {return complex(ci).abs();});
    i = tc.length-1; while ((0 < i) && eq(tc[i], O)) --i;
    hi = scalar_add(scalar_div((max(tc.slice(0, i)) || O), max([tc[i], I])), I);
    lo = scalar_div(tc[0], max([scalar_add(tc[0], max(tc.slice(1))), I]));
    rts = array(d, function() {
        return new complex(scalar_add(lo, scalar_mul(scalar_sub(hi, lo), stdMath.random())), __(stdMath.random()*pi/2), 'polar');
    });

    // root finding
    for (iter=1; iter<=10000; ++iter)
    {
        found = 0;
        for (i=0; i<d; ++i)
        {
            ri = rts[i];
            px = p_x(ri);
            dpx = dp_x(ri);
            if (n_eq(dpx.re, O) && n_eq(dpx.im, O))
            {
                if (n_le(scalar_abs(px.re), epsilon) && n_le(scalar_abs(px.im), epsilon))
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
            offset = ratio.div(one.sub(ratio.mul(rts.reduce(function(s, rj, j) {
                if ((j !== i) && !(n_eq(ri.re, rj.re) && n_eq(ri.im, rj.im))) s = s.add((ri.sub(rj)).inv());
                return s;
            }, zero))));
            if (n_le(scalar_abs(offset.re), epsilon) && n_le(scalar_abs(offset.im), epsilon)) ++found;
            rts[i] = ri.sub(offset);
        }
        if (found === d) break;
    }
    return rts;
}
fn.roots = function(p) {
    p = vec(p);
    if (!is_vector(p)) not_supported("roots");
    return realify(roots(p).sort(function(a, b) {
        return n_lt(interval_inf(real(a)), interval_inf(real(b))) ? -1 : (n_gt(interval_inf(real(a)), interval_inf(real(b))) ? 1 : 0);
    }));
};
