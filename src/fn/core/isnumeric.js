fn.isnumeric = function isnumeric(x) {
    if (is_array(x)) return x.length === x.filter(isnumeric).length ? 1 : 0;
    return is_scalar(x) ? 1 : 0;
};
fn.isinterval = function isinterval(x) {
    if (is_array(x)) return x.length === x.filter(isinterval).length ? 1 : 0;
    return is_interval(x) ? 1 : 0;
};