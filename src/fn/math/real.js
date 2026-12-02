// real arithmetic
(['floor','ceil','round','sign','abs','exp','log','log10','log2','sqrt','sin','cos','tan','sinh','cosh','tanh','asin','acos','atan','asinh','acosh','atanh']).forEach(function(f) {
    if ('log' === f)
    {
        realMath[f] = function(x) {
            return is_number(x) ? stdMath.log(x) : x.ln();
        };
    }
    else if ('log10' === f)
    {
        realMath[f] = function(x) {
            return is_number(x) ? stdMath.log10(x) : x.log(ten);
        };
    }
    else if ('log2' === f)
    {
        realMath[f] = function(x) {
            return is_number(x) ? stdMath.log2(x) : x.log(two);
        };
    }
    else
    {
        realMath[f] = function(x) {
            return is_number(x) ? stdMath[f](x) : x[f]();
        };
    }
});
realMath.fix = function(x) {
    return n_lt(x, O) ? realMath.ceil(x) : realMath.floor(x);
};
realMath.atan2 = function(y, x) {
    return n_eq(O, x) && n_eq(O, y) ? O : (is_number(y) && is_number(x) ? stdMath.atan2(y, x) : decimal.atan2(y, x));
};
$_.realMath = realMath;

(['floor','ceil','round','fix','sign','exp','log','log10','log2','sin','cos','tan','sinh','cosh','tanh','asin','acos','atan','asinh','acosh','atanh','sqrt']).forEach(function(f) {
    fn[f] = function(x) {
        return apply(function(x) {
            if (is_complex(x)) x = x.re;
            if (is_interval(x)) x = x.lo;
            return realMath[f](x);
        }, x, true);
    };
});
(['sqrt',/*'pow',*/'log']).forEach(function(f) {
    fn['real'+f] = function(x) {
        return apply(function(x) {
            if (is_complex(x)) x = x.re;
            if (is_interval(x)) x = x.lo;
            var y = realMath[f](x);
            return is_nan(y) || !is_real(y) ? not_supported("real"+f) : y;
        }, x, true);
    };
});
fn.intinf = function(x) {
    return apply(interval_inf, x, true);
};
fn.intmid = function(x) {
    return apply(interval_mid, x, true);
};
fn.intsup = function(x) {
    return apply(interval_sup, x, true);
};
fn.atan2 = function(y, x) {
    return apply2(function(y, x) {
        return realMath.atan2(y, x);
    }, y, x, false);
};
