fn.isnan = function isnan(x) {
    if (is_array(x)) return x.map(isnan);
    if (is_interval(x)) return is_nan(x.lo) || is_nan(x.hi) ? 1 : 0;
    if (is_complex(x)) return isnan(x.re) || isnan(x.im) ? 1 : 0;
    return is_nan(x) ? 1 : 0;
};
fn.anynan = function anynan(x) {
    if (is_array(x)) return 0 < x.filter(anynan).length ? 1 : 0;
    if (is_interval(x)) return is_nan(x.lo) || is_nan(x.hi) ? 1 : 0;
    if (is_complex(x)) return anynan(x.re) || anynan(x.im) ? 1 : 0;
    return is_nan(x) ? 1 : 0;
};