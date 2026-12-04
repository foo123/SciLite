fn.isfinite = function isfinite(x) {
    if (is_array(x)) return x.map(isfinite);
    if (is_num(x)) return !is_inf(x) ? 1 : 0;
    if (is_interval(x)) return !is_inf(x.lo) && !is_inf(x.hi) ? 1 : 0;
    if (is_complex(x)) return isfinite(x.re) && isfinite(x.im) ? 1 : 0;
    return 0;
};
fn.allfinite = function allfinite(x) {
    if (is_array(x)) return x.length === x.filter(allfinite).length ? 1 : 0;
    if (is_num(x)) return !is_inf(x) ? 1 : 0;
    if (is_interval(x)) return !is_inf(x.lo) && !is_inf(x.hi) ? 1 : 0;
    if (is_complex(x)) return allfinite(x.re) && allfinite(x.im) ? 1 : 0;
    return 0;
};