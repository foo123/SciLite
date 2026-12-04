fn.isinterval = function isinterval(x) {
    if (is_array(x)) return x.length === x.filter(isinterval).length ? 1 : 0;
    return is_interval(x) || (is_complex(x) && is_interval(x.re)) ? 1 : 0;
};