// primitive numeric ops (overloaded)
function n_eq(a, b)
{
    if (is_number(a))
    {
        if (is_number(b)) return a === b;
        else return b.eq(a);
    }
    return a.eq(b);
}
$_.neq = n_eq;
function n_lt(a, b)
{
    if (is_number(a))
    {
        if (is_number(b)) return a < b;
        else return b.gt(a);
    }
    return a.lt(b);
}
$_.nlt = n_lt;
function n_gt(a, b)
{
    if (is_number(a))
    {
        if (is_number(b)) return a > b;
        else return b.lt(a);
    }
    return a.gt(b);
}
$_.ngt = n_gt;
function n_le(a, b)
{
    if (is_number(a))
    {
        if (is_number(b)) return a <= b;
        else return b.gte(a);
    }
    return a.lte(b);
}
$_.nle = n_le;
function n_ge(a, b)
{
    if (is_number(a))
    {
        if (is_number(b)) return a >= b;
        else return b.lte(a);
    }
    return a.gte(b);
}
$_.nge = n_ge;
function n_add(a, b)
{
    if (is_number(a))
    {
        if (is_number(b)) return a+b;
        else return b.add(a);
    }
    return a.add(b);
}
$_.nadd = n_add;
function n_sub(a, b)
{
    if (is_number(a))
    {
        if (is_number(b)) return a-b;
        else return b.neg().add(a);
    }
    return a.sub(b);
}
$_.nsub = n_sub;
function n_mul(a, b)
{
    if (is_number(a))
    {
        if (is_number(b)) return a*b;
        else return b.mul(a);
    }
    return a.mul(b);
}
$_.nmul = n_mul;
function n_div(a, b)
{
    if (is_number(a))
    {
        if (is_number(b)) return a/b;
        else return decimal(a).div(b);
    }
    return a.div(b);
}
$_.ndiv = n_div;
function n_pow(a, b)
{
    if (is_nan(a) || is_nan(b))
    {
        return nan;
    }
    if (is_number(a))
    {
        if (is_number(b))
        {
            return (0 > a) && !is_int(b) ? (realify((new complex(a)).pow(b))) : (stdMath.pow(a, b));
        }
        else
        {
            return (0 > a) && !is_int(b) ? realify((new complex(decimal(a))).pow(b)) : (decimal(a).pow(b));
        }
    }
    return n_gt(O, a) && !is_int(b) ? realify((new complex(a)).pow(decimal(b))) : a.pow(b);
}
$_.npow = n_pow;
function n_mod(a, b)
{
    if (is_number(a))
    {
        if (is_number(b)) return a % b;
        else return decimal(a).mod(b);
    }
    return a.mod(b);
}
$_.nmod = n_mod;
function n_neg(a)
{
    return is_number(a) ? -a : (a.neg());
}
$_.nneg = n_neg;
function n_inv(a)
{
    return is_number(a) ? 1/a : I.div(a);
}
$_.ninv = n_inv;

function arr_eq(a, b)
{
    if (a.length !== b.length) return 0;
    for (var i=0,n=a.length; i<n; ++i)
    {
        if (!eq(a[i], b[i])) return 0;
    }
    return 1;
}

// numeric ops (overloaded)
function eq(a, b)
{
    if (is_string(a))
    {
        if (is_string(b)) return a === b ? 1 : 0;
        else if (is_scalar_or_interval(b)) return a === String(b) ? 1 : 0;
        else if (is_vector(b)) return b.map(function(bi) {return eq(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return eq(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return eq(a, bi);});
    }
    else if (is_num(a))
    {
        if (is_string(b)) return String(a) === b ? 1 : 0;
        else if (is_num(b)) return n_eq(a, b) ? 1 : 0;
        else if (is_interval(b)) return n_eq(b.lo, a) && n_eq(b.hi, a) ? 1 : 0;
        else if (is_complex(b)) return eq(b.re, a) && eq(b.im, O) ? 1 : 0;
        else if (is_vector(b)) return b.map(function(bi) {return eq(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return eq(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return eq(a, bi);});
    }
    else if (is_interval(a))
    {
        if (is_string(b)) return String(a) === b ? 1 : 0;
        else if (is_num(b)) return n_eq(a.lo, b) && n_eq(a.hi, b) ? 1 : 0;
        else if (is_interval(b)) return n_eq(a.lo, b.lo) && n_eq(a.hi, b.hi) ? 1 : 0;
        else if (is_complex(b)) return eq(b.re, a) && eq(b.im, O) ? 1 : 0;
        else if (is_vector(b)) return b.map(function(bi) {return eq(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return eq(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return eq(a, bi);});
    }
    else if (is_complex(a))
    {
        if (is_string(b)) return String(a) === b ? 1 : 0;
        else if (is_num(b)) return eq(a.re, b) && eq(a.im, O) ? 1 : 0;
        else if (is_interval(b)) return eq(a.re, b) && eq(a.im, O) ? 1 : 0;
        else if (is_complex(b)) return eq(a.re, b.re) && eq(a.im, b.im) ? 1 : 0;
        else if (is_vector(b)) return b.map(function(bi) {return eq(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return eq(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return eq(a, bi);});
    }
    else if (is_vector(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return a.map(function(ai) {return eq(ai, b);});
        }
        else if (is_vector(b))
        {
            if (a.length !== b.length) throw "eq: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return eq(ai, b[i]);});
        }
        else if (is_matrix(b))
        {
            if (a.length !== COLS(b)) throw "eq: inputs have incompatible dimensions";
            return matrix(ROWS(b), COLS(b), function(i, j) {return eq(a[j], b[i][j]);});
        }
        else if (is_nd(b))
        {
            if (a.length !== b.length) throw "eq: inputs have incompatible dimensions";
            return b.map(function(bi, i) {return eq(a[i], bi);});
        }
    }
    else if (is_matrix(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return matrix(ROWS(a), COLS(a), function(i, j) {return eq(a[i][j], b);});
        }
        else if (is_vector(b))
        {
            if (COLS(a) !== b.length) throw "eq: inputs have incompatible dimensions";
            return matrix(ROWS(a), COLS(a), function(i, j) {return eq(a[i][j], b[j]);});
        }
        else if (is_matrix(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "eq: inputs have incompatible dimensions";
            return matrix(ROWS(a), COLS(a), function(i, j) {return eq(a[i][j], b[i][j]);});
        }
        else if (is_nd(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "eq: inputs have incompatible dimensions";
            return b.map(function(bi, i) {return eq(a[i], bi);});
        }
    }
    else if (is_nd(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return a.map(function(ai) {return eq(ai, b);});
        }
        else if (is_vector(b))
        {
            if (a.length !== b.length) throw "eq: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return eq(ai, b[i]);});
        }
        else if (is_matrix(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "eq: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return eq(ai, b[i]);});
        }
        else if (is_nd(b))
        {
            if (!arr_eq(size(a), size(b))) throw "eq: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return eq(ai, b[i]);});
        }
    }
    return 0;
}
$_.eq = eq;
function ne(a, b)
{
    if (is_string(a))
    {
        if (is_string(b)) return a === b ? 0 : 1;
        else if (is_scalar_or_interval(b)) return a === String(b) ? 0 : 1;
        else if (is_vector(b)) return b.map(function(bi) {return ne(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return ne(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return ne(a, bi);});
    }
    else if (is_num(a))
    {
        if (is_string(b)) return String(a) === b ? 0 : 1;
        else if (is_num(b)) return n_eq(a, b) ? 0 : 1;
        else if (is_interval(b)) return n_eq(b.lo, a) && n_eq(b.hi, a) ? 0 : 1;
        else if (is_complex(b)) return eq(b.re, a) && eq(b.im, O) ? 0 : 1;
        else if (is_vector(b)) return b.map(function(bi) {return ne(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return ne(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return ne(a, bi);});
    }
    else if (is_interval(a))
    {
        if (is_string(b)) return String(a) === b ? 0 : 1;
        else if (is_num(b)) return n_eq(a.lo, b) && n_eq(a.hi, b) ? 0 : 1;
        else if (is_interval(b)) return n_eq(a.lo, b.lo) && n_eq(a.hi, b.hi) ? 0 : 1;
        else if (is_complex(b)) return eq(b.re, a) && eq(b.im, O) ? 0 : 1;
        else if (is_vector(b)) return b.map(function(bi) {return ne(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return ne(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return ne(a, bi);});
    }
    else if (is_complex(a))
    {
        if (is_string(b)) return String(a) === b ? 0 : 1;
        else if (is_num(b)) return eq(a.re, b) && eq(a.im, O) ? 0 : 1;
        else if (is_interval(b)) return eq(a.re, b) && eq(a.im, O) ? 0 : 1;
        else if (is_complex(b)) return eq(a.re, b.re) && eq(a.im, b.im) ? 0 : 1;
        else if (is_vector(b)) return b.map(function(bi) {return ne(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return ne(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return ne(a, bi);});
    }
    else if (is_vector(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return a.map(function(ai) {return ne(ai, b);});
        }
        else if (is_vector(b))
        {
            if (a.length !== b.length) throw "ne: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return ne(ai, b[i]);});
        }
        else if (is_matrix(b))
        {
            if (a.length !== COLS(b)) throw "ne: inputs have incompatible dimensions";
            return matrix(ROWS(b), COLS(b), function(i, j) {return ne(a[j], b[i][j]);});
        }
        else if (is_nd(b))
        {
            if (a.length !== b.length) throw "ne: inputs have incompatible dimensions";
            return b.map(function(bi, i) {return ne(a[i], bi);});
        }
    }
    else if (is_matrix(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return matrix(ROWS(a), COLS(a), function(i, j) {return ne(a[i][j], b);});
        }
        else if (is_vector(b))
        {
            if (COLS(a) !== b.length) throw "ne: inputs have incompatible dimensions";
            return matrix(ROWS(a), COLS(a), function(i, j) {return ne(a[i][j], b[j]);});
        }
        else if (is_matrix(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "ne: inputs have incompatible dimensions";
            return matrix(ROWS(a), COLS(a), function(i, j) {return ne(a[i][j], b[i][j]);});
        }
        else if (is_nd(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "ne: inputs have incompatible dimensions";
            return b.map(function(bi, i) {return ne(a[i], bi);});
        }
    }
    else if (is_nd(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return a.map(function(ai) {return ne(ai, b);});
        }
        else if (is_vector(b))
        {
            if (a.length !== b.length) throw "ne: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return ne(ai, b[i]);});
        }
        else if (is_matrix(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "ne: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return ne(ai, b[i]);});
        }
        else if (is_nd(b))
        {
            if (!arr_eq(size(a), size(b))) throw "ne: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return ne(ai, b[i]);});
        }
    }
    return 0;
}
$_.ne = ne;
function lt(a, b)
{
    if (is_string(a))
    {
        if (is_string(b)) return a < b ? 1 : 0;
        else if (is_scalar_or_interval(b)) return a < String(b) ? 1 : 0;
        else if (is_vector(b)) return b.map(function(bi) {return lt(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return lt(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return lt(a, bi);});
    }
    else if (is_num(a))
    {
        if (is_string(b)) return String(a) < b ? 1 : 0;
        else if (is_num(b)) return n_lt(a, b) ? 1 : 0;
        else if (is_complex(b)) return lt(b.re, a) && eq(b.im, O) ? 1 : 0;
        else if (is_vector(b)) return b.map(function(bi) {return lt(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return lt(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return lt(a, bi);});
    }
    else if (is_complex(a))
    {
        if (is_string(b)) return String(a) < b ? 1 : 0;
        else if (is_num(b)) return lt(a.re, b) && eq(a.im, O) ? 1 : 0;
        else if (is_complex(b)) return (lt(a.re, b.re) && eq(a.im, O) && eq(b.im, O)) || (lt(a.im, b.im) && eq(a.re, O) && eq(b.re, O)) ? 1 : 0;
        else if (is_vector(b)) return b.map(function(bi) {return lt(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return lt(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return lt(a, bi);});
    }
    else if (is_vector(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return a.map(function(ai) {return lt(ai, b);});
        }
        else if (is_vector(b))
        {
            if (a.length !== b.length) throw "lt: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return lt(ai, b[i]);});
        }
        else if (is_matrix(b))
        {
            if (a.length !== COLS(b)) throw "lt: inputs have incompatible dimensions";
            return matrix(ROWS(b), COLS(b), function(i, j) {return lt(a[j], b[i][j]);});
        }
        else if (is_nd(b))
        {
            if (a.length !== b.length) throw "lt: inputs have incompatible dimensions";
            return b.map(function(bi, i) {return lt(a[i], bi);});
        }
    }
    else if (is_matrix(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return matrix(ROWS(a), COLS(a), function(i, j) {return lt(a[i][j], b);});
        }
        else if (is_vector(b))
        {
            if (COLS(a) !== b.length) throw "lt: inputs have incompatible dimensions";
            return matrix(ROWS(a), COLS(a), function(i, j) {return lt(a[i][j], b[j]);});
        }
        else if (is_matrix(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "lt: inputs have incompatible dimensions";
            return matrix(ROWS(a), COLS(a), function(i, j) {return lt(a[i][j], b[i][j]);});
        }
        else if (is_nd(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "lt: inputs have incompatible dimensions";
            return b.map(function(bi, i) {return lt(a[i], bi);});
        }
    }
    else if (is_nd(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return a.map(function(ai) {return lt(ai, b);});
        }
        else if (is_vector(b))
        {
            if (a.length !== b.length) throw "lt: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return lt(ai, b[i]);});
        }
        else if (is_matrix(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "lt: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return lt(ai, b[i]);});
        }
        else if (is_nd(b))
        {
            if (!arr_eq(size(a), size(b))) throw "lt: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return lt(ai, b[i]);});
        }
    }
    return 0;
}
$_.lt = lt;
function gt(a, b)
{
    if (is_string(a))
    {
        if (is_string(b)) return a > b ? 1 : 0;
        else if (is_scalar_or_interval(b)) return a > String(b) ? 1 : 0;
        else if (is_vector(b)) return b.map(function(bi) {return gt(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return gt(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return gt(a, bi);});
    }
    else if (is_num(a))
    {
        if (is_string(b)) return String(a) > b ? 1 : 0;
        else if (is_num(b)) return n_gt(a, b) ? 1 : 0;
        else if (is_complex(b)) return gt(b.re, a) && eq(b.im, O) ? 1 : 0;
        else if (is_vector(b)) return b.map(function(bi) {return gt(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return gt(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return gt(a, bi);});
    }
    else if (is_complex(a))
    {
        if (is_string(b)) return String(a) > b ? 1 : 0;
        else if (is_num(b)) return gt(a.re, b) && eq(a.im, O) ? 1 : 0;
        else if (is_complex(b)) return (gt(a.re, b.re) && eq(a.im, O) && eq(b.im, O)) || (gt(a.im, b.im) && eq(a.re, O) && eq(b.re, O)) ? 1 : 0;
        else if (is_vector(b)) return b.map(function(bi) {return gt(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return gt(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return gt(a, bi);});
    }
    else if (is_vector(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return a.map(function(ai) {return gt(ai, b);});
        }
        else if (is_vector(b))
        {
            if (a.length !== b.length) throw "gt: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return gt(ai, b[i]);});
        }
        else if (is_matrix(b))
        {
            if (a.length !== COLS(b)) throw "gt: inputs have incompatible dimensions";
            return matrix(ROWS(b), COLS(b), function(i, j) {return gt(a[j], b[i][j]);});
        }
        else if (is_nd(b))
        {
            if (a.length !== b.length) throw "gt: inputs have incompatible dimensions";
            return b.map(function(bi, i) {return gt(a[i], bi);});
        }
    }
    else if (is_matrix(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return matrix(ROWS(a), COLS(a), function(i, j) {return gt(a[i][j], b);});
        }
        else if (is_vector(b))
        {
            if (COLS(a) !== b.length) throw "gt: inputs have incompatible dimensions";
            return matrix(ROWS(a), COLS(a), function(i, j) {return gt(a[i][j], b[j]);});
        }
        else if (is_matrix(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "gt: inputs have incompatible dimensions";
            return matrix(ROWS(a), COLS(a), function(i, j) {return gt(a[i][j], b[i][j]);});
        }
        else if (is_nd(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "gt: inputs have incompatible dimensions";
            return b.map(function(bi, i) {return gt(a[i], bi);});
        }
    }
    else if (is_nd(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return a.map(function(ai) {return gt(ai, b);});
        }
        else if (is_vector(b))
        {
            if (a.length !== b.length) throw "gt: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return gt(ai, b[i]);});
        }
        else if (is_matrix(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "gt: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return gt(ai, b[i]);});
        }
        else if (is_nd(b))
        {
            if (!arr_eq(size(a), size(b))) throw "gt: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return gt(ai, b[i]);});
        }
    }
    return 0;
}
$_.gt = gt;
function le(a, b)
{
    if (is_string(a))
    {
        if (is_string(b)) return a <= b ? 1 : 0;
        else if (is_scalar_or_interval(b)) return a <= String(b) ? 1 : 0;
        else if (is_vector(b)) return b.map(function(bi) {return le(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return le(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return le(a, bi);});
    }
    else if (is_num(a))
    {
        if (is_string(b)) return String(a) <= b ? 1 : 0;
        else if (is_num(b)) return n_le(a, b) ? 1 : 0;
        else if (is_complex(b)) return le(b.re, a) && eq(b.im, O) ? 1 : 0;
        else if (is_vector(b)) return b.map(function(bi) {return le(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return le(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return le(a, bi);});
    }
    else if (is_complex(a))
    {
        if (is_string(b)) return String(a) <= b ? 1 : 0;
        else if (is_num(b)) return le(a.re, b) && eq(a.im, O) ? 1 : 0;
        else if (is_complex(b)) return (le(a.re, b.re) && eq(a.im, O) && eq(b.im, O)) || (le(a.im, b.im) && eq(a.re, O) && eq(b.re, O)) ? 1 : 0;
        else if (is_vector(b)) return b.map(function(bi) {return le(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return le(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return le(a, bi);});
    }
    else if (is_vector(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return a.map(function(ai) {return le(ai, b);});
        }
        else if (is_vector(b))
        {
            if (a.length !== b.length) throw "le: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return le(ai, b[i]);});
        }
        else if (is_matrix(b))
        {
            if (a.length !== COLS(b)) throw "le: inputs have incompatible dimensions";
            return matrix(ROWS(b), COLS(b), function(i, j) {return le(a[j], b[i][j]);});
        }
        else if (is_nd(b))
        {
            if (a.length !== b.length) throw "le: inputs have incompatible dimensions";
            return b.map(function(bi, i) {return le(a[i], bi);});
        }
    }
    else if (is_matrix(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return matrix(ROWS(a), COLS(a), function(i, j) {return le(a[i][j], b);});
        }
        else if (is_vector(b))
        {
            if (COLS(a) !== b.length) throw "le: inputs have incompatible dimensions";
            return matrix(ROWS(a), COLS(a), function(i, j) {return le(a[i][j], b[j]);});
        }
        else if (is_matrix(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "le: inputs have incompatible dimensions";
            return matrix(ROWS(a), COLS(a), function(i, j) {return le(a[i][j], b[i][j]);});
        }
        else if (is_nd(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "le: inputs have incompatible dimensions";
            return b.map(function(bi, i) {return le(a[i], bi);});
        }
    }
    else if (is_nd(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return a.map(function(ai) {return le(ai, b);});
        }
        else if (is_vector(b))
        {
            if (a.length !== b.length) throw "le: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return le(ai, b[i]);});
        }
        else if (is_matrix(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "le: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return le(ai, b[i]);});
        }
        else if (is_nd(b))
        {
            if (!arr_eq(size(a), size(b))) throw "le: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return le(ai, b[i]);});
        }
    }
    return 0;
}
$_.le = le;
function ge(a, b)
{
    if (is_string(a))
    {
        if (is_string(b)) return a >= b ? 1 : 0;
        else if (is_scalar_or_interval(b)) return a >= String(b) ? 1 : 0;
        else if (is_vector(b)) return b.map(function(bi) {return ge(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return ge(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return ge(a, bi);});
    }
    else if (is_num(a))
    {
        if (is_string(b)) return String(a) >= b ? 1 : 0;
        else if (is_num(b)) return n_ge(a, b) ? 1 : 0;
        else if (is_complex(b)) return ge(b.re, a) && eq(b.im, O) ? 1 : 0;
        else if (is_vector(b)) return b.map(function(bi) {return ge(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return ge(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return ge(a, bi);});
    }
    else if (is_complex(a))
    {
        if (is_string(b)) return String(a) >= b ? 1 : 0;
        else if (is_num(b)) return ge(a.re, b) && eq(a.im, O) ? 1 : 0;
        else if (is_complex(b)) return (ge(a.re, b.re) && eq(a.im, O) && eq(b.im, O)) || (ge(a.im, b.im) && eq(a.re, O) && eq(b.re, O)) ? 1 : 0;
        else if (is_vector(b)) return b.map(function(bi) {return ge(a, bi);});
        else if (is_matrix(b)) return matrix(ROWS(b), COLS(b), function(i, j) {return ge(a, b[i][j]);});
        else if (is_nd(b)) return b.map(function(bi) {return ge(a, bi);});
    }
    else if (is_vector(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return a.map(function(ai) {return ge(ai, b);});
        }
        else if (is_vector(b))
        {
            if (a.length !== b.length) throw "ge: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return ge(ai, b[i]);});
        }
        else if (is_matrix(b))
        {
            if (a.length !== COLS(b)) throw "ge: inputs have incompatible dimensions";
            return matrix(ROWS(b), COLS(b), function(i, j) {return ge(a[j], b[i][j]);});
        }
        else if (is_nd(b))
        {
            if (a.length !== b.length) throw "ge: inputs have incompatible dimensions";
            return b.map(function(bi, i) {return ge(a[i], bi);});
        }
    }
    else if (is_matrix(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return matrix(ROWS(a), COLS(a), function(i, j) {return ge(a[i][j], b);});
        }
        else if (is_vector(b))
        {
            if (COLS(a) !== b.length) throw "ge: inputs have incompatible dimensions";
            return matrix(ROWS(a), COLS(a), function(i, j) {return ge(a[i][j], b[j]);});
        }
        else if (is_matrix(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "ge: inputs have incompatible dimensions";
            return matrix(ROWS(a), COLS(a), function(i, j) {return ge(a[i][j], b[i][j]);});
        }
        else if (is_nd(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "ge: inputs have incompatible dimensions";
            return b.map(function(bi, i) {return ge(a[i], bi);});
        }
    }
    else if (is_nd(a))
    {
        if (is_string(b) || is_scalar_or_interval(b))
        {
            return a.map(function(ai) {return ge(ai, b);});
        }
        else if (is_vector(b))
        {
            if (a.length !== b.length) throw "ge: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return ge(ai, b[i]);});
        }
        else if (is_matrix(b))
        {
            if ((ROWS(a) !== ROWS(b)) || (COLS(a) !== COLS(b))) throw "ge: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return ge(ai, b[i]);});
        }
        else if (is_nd(b))
        {
            if (!arr_eq(size(a), size(b))) throw "ge: inputs have incompatible dimensions";
            return a.map(function(ai, i) {return ge(ai, b[i]);});
        }
    }
    return 0;
}
$_.ge = ge;
function scalar_sign(x)
{
    return is_complex(x) || is_interval(x) ? x.sign() : realMath.sign(x);
}
$_.ssign = scalar_sign;
function scalar_add(a, b)
{
    if (is_num(a) && is_num(b)) return n_add(a, b);
    else if (is_complex(a) && is_scalar_or_interval(b)) return a.add(b);
    else if (is_complex(b) && is_scalar_or_interval(a)) return b.add(a);
    else if (is_interval(a) && is_scalar_or_interval(b)) return a.add(b);
    else if (is_interval(b) && is_scalar_or_interval(a)) return b.add(a);
    return nan;
}
$_.sadd = scalar_add;
function scalar_sub(a, b)
{
    if (is_num(a) && is_num(b)) return n_sub(a, b);
    else if (is_complex(a) && is_scalar_or_interval(b)) return a.sub(b);
    else if (is_complex(b) && is_scalar_or_interval(a)) return b.neg().add(a);
    else if (is_interval(a) && is_scalar_or_interval(b)) return a.sub(b);
    else if (is_interval(b) && is_scalar_or_interval(a)) return b.neg().add(a);
    return nan;
}
$_.ssub = scalar_sub;
function scalar_mul(a, b)
{
    if (is_num(a) && is_num(b)) return n_mul(a, b);
    else if (is_complex(a) && is_scalar_or_interval(b)) return a.mul(b);
    else if (is_complex(b) && is_scalar_or_interval(a)) return b.mul(a);
    else if (is_interval(a) && is_scalar_or_interval(b)) return a.mul(b);
    else if (is_interval(b) && is_scalar_or_interval(a)) return b.mul(a);
    return nan;
}
$_.smul = scalar_mul;
function scalar_div(a, b)
{
    if (is_num(a) && is_num(b)) return n_div(a, b);
    else if (is_complex(a) && is_scalar_or_interval(b)) return a.div(b);
    else if (is_complex(b) && is_scalar_or_interval(a)) return b.rdiv(a);
    else if (is_interval(a) && is_scalar_or_interval(b)) return a.div(b);
    else if (is_interval(b) && is_scalar_or_interval(a)) return b.rdiv(a);
    return nan;
}
$_.sdiv = scalar_div;
function scalar_pow(a, b)
{
    if (is_num(a) && is_num(b)) return n_pow(a, b);
    else if (is_complex(a) && is_scalar_or_interval(b)) return a.pow(b);
    else if (is_complex(b) && is_scalar_or_interval(a)) return (new complex(a, O)).pow(b);
    else if (is_interval(a) && is_scalar_or_interval(b)) return a.pow(b);
    else if (is_interval(b) && is_scalar_or_interval(a)) return (new interval(a, a)).pow(b);
    return nan;
}
$_.spow = scalar_pow;
function scalar_neg(a)
{
    if (is_num(a)) return n_neg(a);
    else if (is_interval(a) || is_complex(a)) return a.neg();
    return nan;
}
$_.sneg = scalar_neg;
function scalar_conj(a)
{
    if (is_num(a) || is_interval(a)) return a;
    else if (is_complex(a)) return a.conj();
    return nan;
}
$_.sconj = scalar_conj;
function scalar_inv(a)
{
    if (is_num(a)) return n_eq(a, O) ? inf : n_inv(a);
    else if (is_interval(a)) return a.inv();
    else if (is_complex(a)) return eq(a.abs(), O) ? new complex(inf, lt(a.im, O) ? inf : -inf) : a.inv();
    return nan;
}
$_.sinv = scalar_inv;
function scalar_abs(a)
{
    if (is_num(a)) return realMath.abs(a);
    else if (is_complex(a) || is_interval(a)) return a.abs();
    return nan;
}
$_.sabs = scalar_abs;
function scalar_angle(a)
{
    if (is_num(a)) return (n_lt(a, O) ? constant.pi : O);
    else if (is_complex(a) || is_interval(a)) return a.angle();
    return nan;
}
$_.sangle = scalar_angle;
function interval_inf(a)
{
    if (is_complex(a)) return new complex(interval_inf(a.re), interval_inf(a.im));
    else if (is_interval(a)) return a.lo;
    else if (is_scalar(a)) return a;
    return nan;
}
$_.intinf = interval_inf;
fn.intinf = function(x) {return apply(interval_inf, x, true);};
function interval_mid(a)
{
    if (is_interval(a) || is_complex(a)) return a.mid();
    else if (is_scalar(a)) return a;
    return nan;
}
$_.intmid = interval_mid;
fn.intmid = function(x) {return apply(interval_mid, x, true);};
function interval_sup(a)
{
    if (is_complex(a)) return new complex(interval_sup(a.re), interval_sup(a.im));
    else if (is_interval(a)) return a.hi;
    else if (is_scalar(a)) return a;
    return nan;
}
$_.intsup = interval_sup;
fn.intsup = function(x) {return apply(interval_sup, x, true);};
function interval_range(a)
{
    if (is_interval(a) || is_complex(a)) return a.range();
    else if (is_scalar(a)) return O;
    return nan;
}
$_.intrange = interval_range;

function add(a, b)
{
    if (is_string(a) && is_string(b))
    {
        // concat
        return a+b;
    }
    else if (is_scalar_or_interval(a) && is_scalar_or_interval(b))
    {
        // scalar-scalar/interval-scalar/interval-interval
        return scalar_add(a, b);
    }
    else if (is_nd(a) && is_nd(b))
    {
        // ndarray-ndarray
        if (arr_eq(size(a), size(b)))
        {
            return a.map(function(ai, i) {
                return add(ai, b[i]);
            });
        }
        else
        {
            throw "add: array dimensions do not match";
        }
    }
    else if (is_matrix(a) && is_matrix(b))
    {
        // matrix-matrix
        if ((ROWS(a) === ROWS(b)) && (COLS(a) === COLS(b)))
        {
            return a.map(function(ai, i) {
                var bi = b[i];
                return ai.map(function(aij, j) {
                    return add(aij, bi[j]);
                });
            });
        }
        else
        {
            throw "add: matrix dimensions do not match";
        }
    }
    else if (is_vector(a) && is_vector(b))
    {
        // vector-vector
        if (a.length === b.length)
        {
            return a.map(function(ai, i) {
                return add(ai, b[i]);
            });
        }
        else
        {
            throw "add: vector dimensions do not match";
        }
    }
    else if (is_array(a))
    {
        // array-scalar
        return a.map(function(ai) {return add(ai, b);});
    }
    else if (is_array(b))
    {
        // scalar-array
        return b.map(function(bi) {return add(a, bi);});
    }
    not_supported("add");
}
$_.add = add;
function sub(a, b)
{
    if (is_scalar_or_interval(a) && is_scalar_or_interval(b))
    {
        // scalar-scalar/interval-scalar/interval-interval
        return scalar_sub(a, b);
    }
    else if (is_nd(a) && is_nd(b))
    {
        // ndarray-ndarray
        if (arr_eq(size(a), size(b)))
        {
            return a.map(function(ai, i) {
                return sub(ai, b[i]);
            });
        }
        else
        {
            throw "sub: array dimensions do not match";
        }
    }
    else if (is_matrix(a) && is_matrix(b))
    {
        // matrix-matrix
        if ((ROWS(a) === ROWS(b)) && (COLS(a) === COLS(b)))
        {
            return a.map(function(ai, i) {
                var bi = b[i];
                return ai.map(function(aij, j) {
                    return sub(aij, bi[j]);
                });
            });
        }
        else
        {
            throw "sub: matrix dimensions do not match";
        }
    }
    else if (is_vector(a) && is_vector(b))
    {
        // vector-vector
        if (a.length === b.length)
        {
            return a.map(function(ai, i) {
                return sub(ai, b[i]);
            });
        }
        else
        {
            throw "sub: vector dimensions do not match";
        }
    }
    else if (is_array(a))
    {
        // array-scalar
        return a.map(function(ai) {return sub(ai, b);});
    }
    else if (is_array(b))
    {
        // scalar-array
        return b.map(function(bi) {return sub(a, bi);});
    }
    not_supported("sub");
}
$_.sub = sub;
function dotmul(a, b)
{
    if (is_scalar_or_interval(a) && is_scalar_or_interval(b))
    {
        // scalar-scalar/interval-scalar/interval-interval
        return scalar_mul(a, b);
    }
    else if (is_nd(a) && is_nd(b))
    {
        // ndarray-ndarray
        if (arr_eq(size(a), size(b)))
        {
            return a.map(function(ai, i) {
                return dotmul(ai, b[i]);
            });
        }
        else
        {
            throw "dotmul: array dimensions do not match";
        }
    }
    else if (is_matrix(a) && is_matrix(b))
    {
        // matrix-matrix
        if ((ROWS(a) === ROWS(b)) && (COLS(a) === COLS(b)))
        {
            return a.map(function(ai, i) {
                var bi = b[i];
                return ai.map(function(aij, j) {
                    return dotmul(aij, bi[j]);
                });
            });
        }
        else
        {
            throw "dotmul: matrix dimensions do not match";
        }
    }
    else if (is_vector(a) && is_vector(b))
    {
        // vector-vector
        if (a.length === b.length)
        {
            return a.map(function(ai, i) {
                return dotmul(ai, b[i]);
            });
        }
        else
        {
            throw "dotmul: vector dimensions do not match";
        }
    }
    else if (is_array(a))
    {
        // array-scalar
        return a.map(function(ai) {return dotmul(ai, b);});
    }
    else if (is_array(b))
    {
        // scalar-array
        return b.map(function(bi) {return dotmul(a, bi);});
    }
    not_supported("dotmul");
}
$_.dotmul = dotmul;
fn.times = dotmul;
function dotdiv(a, b)
{
    if (is_scalar_or_interval(a) && is_scalar_or_interval(b))
    {
        // scalar-scalar/interval-scalar/interval-interval
        return scalar_div(a, b);
    }
    else if (is_nd(a) && is_nd(b))
    {
        // ndarray-ndarray
        if (arr_eq(size(a), size(b)))
        {
            return a.map(function(ai, i) {
                return dotdiv(ai, b[i]);
            });
        }
        else
        {
            throw "dotdiv: array dimensions do not match";
        }
    }
    else if (is_matrix(a) && is_matrix(b))
    {
        // matrix-matrix
        if ((ROWS(a) === ROWS(b)) && (COLS(a) === COLS(b)))
        {
            return a.map(function(ai, i) {
                var bi = b[i];
                return ai.map(function(aij, j) {
                    return dotdiv(aij, bi[j]);
                });
            });
        }
        else
        {
            throw "dotdiv: matrix dimensions do not match";
        }
    }
    else if (is_vector(a) && is_vector(b))
    {
        // vector-vector
        if (a.length === b.length)
        {
            return a.map(function(ai, i) {
                return dotdiv(ai, b[i]);
            });
        }
        else
        {
            throw "dotdiv: vector dimensions do not match";
        }
    }
    else if (is_array(a))
    {
        // array-scalar
        return a.map(function(ai) {return dotdiv(ai, b);});
    }
    else if (is_array(b))
    {
        // scalar-array
        return b.map(function(bi) {return dotdiv(a, bi);});
    }
    not_supported("dotdiv");
}
$_.dotdiv = dotdiv;
function dotpow(a, b)
{
    if (is_scalar_or_interval(a) && is_scalar_or_interval(b))
    {
        // scalar-scalar/interval-scalar/interval-interval
        return scalar_pow(a, b);
    }
    else if (is_nd(a) && is_nd(b))
    {
        // ndarray-ndarray
        if (arr_eq(size(a), size(b)))
        {
            return a.map(function(ai, i) {
                return dotpow(ai, b[i]);
            });
        }
        else
        {
            throw "dotpow: array dimensions do not match";
        }
    }
    else if (is_matrix(a) && is_matrix(b))
    {
        // matrix-matrix
        if ((ROWS(a) === ROWS(b)) && (COLS(a) === COLS(b)))
        {
            return a.map(function(ai, i) {
                var bi = b[i];
                return ai.map(function(aij, j) {
                    return dotpow(aij, bi[j]);
                });
            });
        }
        else
        {
            throw "dotpow: matrix dimensions do not match";
        }
    }
    else if (is_vector(a) && is_vector(b))
    {
        // vector-vector
        if (a.length === b.length)
        {
            return a.map(function(ai, i) {
                return dotpow(ai, b[i]);
            });
        }
        else
        {
            throw "dotpow: vector dimensions do not match";
        }
    }
    else if (is_array(a))
    {
        // array-scalar
        return a.map(function(ai) {return dotpow(ai, b);});
    }
    else if (is_array(b))
    {
        // scalar-array
        return b.map(function(bi) {return dotpow(a, bi);});
    }
    not_supported("dotpow");
}
$_.dotpow = dotpow;
fn.power = dotpow;
function mul_tri(A, B, type)
{
    // faster matrix-matrix mul for A,B nxn triangular
    if (COLS(A) === ROWS(B))
    {
        if ("lower" === type)
        {
            // lower triangular
            return matrix(ROWS(A), COLS(B), function(i, j) {
                if (j > i) return O; // lower triangular
                for (var cij=O,k=j,kmax=i; k<=kmax; ++k)
                {
                    // j <= i
                    // A[i][:]  = x(1) .. x(i) .. 0
                    // B[:][j]' =   0  .. x(j) .. x(n)
                    cij = scalar_add(cij, scalar_mul(A[i][k], B[k][j]));
                }
                return cij;
            });
        }
        else
        {
            // upper triangular
            return matrix(ROWS(A), COLS(B), function(i, j) {
                if (j < i) return O; // upper triangular
                for (var cij=O,k=i,kmax=j; k<=kmax; ++k)
                {
                    // j >= i
                    // A[i][:]  =  0   .. x(i) .. x(n)
                    // B[:][j]' = x(1) .. x(j) .. 0
                    cij = scalar_add(cij, scalar_mul(A[i][k], B[k][j]));
                }
                return cij;
            });
        }
    }
    throw "mul: matrix-matrix dimensions do not match";
}
$_.mult = mul_tri;
function mul(a, b)
{
    if (is_scalar_or_interval(a) && is_scalar_or_interval(b))
    {
        // scalar-scalar/interval-scalar/interval-interval
        return scalar_mul(a, b);
    }
    else if (is_matrix(a) && is_matrix(b))
    {
        // matrix-matrix
        if (COLS(a) === ROWS(b))
        {
            // TODO maybe optimize matrix-matrix multiplication (eg use Strassen algorithm)
            var rows = ROWS(a), cols = COLS(b), rc = ROWS(b);
            return matrix(rows, cols, function(i, j) {
                for (var cij=O,k=0; k<rc; ++k)
                {
                    cij = scalar_add(cij, scalar_mul(a[i][k], b[k][j]));
                }
                return cij;
            });
        }
        else
        {
            throw "mul: matrix-matrix dimensions do not match";
        }
    }
    else if (is_vector(a) && is_matrix(b))
    {
        // vector-matrix
        if (a.length === ROWS(b))
        {
            var rows = 1, cols = COLS(b), rc = a.length;
            return /*array(cols, */matrix(rows, cols, function(i, j) {
                for (var cij=O,k=0; k<rc; ++k)
                {
                    cij = scalar_add(cij, scalar_mul(a[k], b[k][j]));
                }
                return cij;
            });
        }
        else
        {
            throw "mul: vector-matrix dimensions do not match";
        }
    }
    else if (is_matrix(a) && is_vector(b))
    {
        // matrix-vector
        if (COLS(a) === b.length)
        {
            var rows = ROWS(a), cols = 1, rc = b.length;
            return /*array(rows, */matrix(rows, cols, function(i, j) {
                for (var cij=O,k=0; k<rc; ++k)
                {
                    cij = scalar_add(cij, scalar_mul(a[i][k], b[k]));
                }
                return cij;
            });
        }
        else
        {
            throw "mul: matrix-vector dimensions do not match";
        }
    }
    else if (is_vector(a) && is_vector(b))
    {
        // vector-vector outer
        var rows = a.length, cols = b.length;
        return matrix(rows, cols, function(i, j) {
            return scalar_mul(a[i], b[j]);
        });
    }
    else if (is_array(a))
    {
        // array-scalar
        return a.map(function(ai) {return mul(ai, b);});
    }
    else if (is_array(b))
    {
        // scalar-array
        return b.map(function(bi) {return mul(a, bi);});
    }
    not_supported("mul");
}
$_.mul = mul;
function pow(a, b)
{
    if (is_scalar_or_interval(a) && is_scalar_or_interval(b))
    {
        // scalar-scalar/interval-scalar/interval-interval
        return scalar_pow(a, b);
    }
    else if (is_matrix(a) && (ROWS(a) === COLS(a)) && is_int(b))
    {
        // matrix pow
        b = _(b);
        if (0 > b)
        {
            b = -b;
            a = inv(a);
            if (!a || !a.length) throw "pow: no inverse";
        }
        if (0 === b)
        {
            return eye(ROWS(a));
        }
        else if (1 === b)
        {
            return a;
        }
        else if (2 === b)
        {
            return mul(a, a);
        }
        else
        {
            // exponentiation by squaring
            var pow = eye(ROWS(a));
            while (0 !== b)
            {
                if (b & 1) pow = mul(pow, a);
                b >>= 1;
                if (0 < b) a = mul(a, a);
            }
            return pow;
        }
    }
    not_supported("pow");
}
$_.pow = pow;
fn.mpower = pow;

function neg(a)
{
    if (is_scalar_or_interval(a)) return scalar_neg(a);
    if (is_array(a)) return a.map(neg);
    return a;
}
$_.neg = neg;

function get(mat /*, ..slices*/)
{
    // indices start from 1 to end
    // B=A(:,[5 6]); B=get(A,':','4,5');
    var is_var = variable && is_instance(mat, variable);
    if (is_var) mat = mat.get(true);
    if (!is_array(mat)) return mat;
    var has_b = '()' === arguments[1] || '{}' === arguments[1],
        b = has_b ? arguments[1] : '()', iscell = is_cell(mat),
        slices = [].slice.call(arguments, has_b ? 2 : 1),
        sz = is_1d(mat) ? [mat.length] : size(mat), sz2, tot, ret;
    if (1 === slices.length)
    {
        tot = 0;
        if (is_array(slices[0]) && arr_eq(sz, size(slices[0])) && all(slices[0], function(v) {
            tot += 1 === _(v) ? 1 : 0;
            return 0 === _(v) || 1 === _(v);
        }))
        {
            ret = tensorview(mat, {shape:sz, ndarray:sz}).select(tonumber(slices[0])).permute(array(sz.length, function(i) {return sz.length-1-i;}));
            if (is_var)
            {
                if ((1 === tot) && ('{}' === b || !iscell)) ret = ret.get(array(ret.dimension, 0));
            }
            else
            {
                ret = ret.toArray();
                if ((1 === ret.length) && ('{}' === b || !iscell)) ret = ret[0];
                else if (iscell) ret = cellarray(ret, [ret.length]);
            }
        }
        else
        {
            slices = slices.map(function(slice) {return is_array(slice) ? vec(slice) : slice;});
            tot = _(prod(sz));
            if (':' === slices[0])
            {
                // colon op
                sz2 = [tot, 1];
            }
            else
            {
                sz2 = [tot];
            }
            ret = tensorview(mat, {shape:sz, ndarray:sz}).permute(array(sz.length, function(i) {return sz.length-1-i;})).reshape(sz2);
            if (':' !== slices[0])
            {
                ret = ret.slice(slices.map(function(slice, dim) {
                    if (is_string(slice))
                    {
                        return slice;
                    }
                    else if (is_int(slice))
                    {
                        var index = _(slice);
                        if (1 <= index && index <= tot) return index-1;
                        throw "get: index out of bounds";
                    }
                    else if (is_vector(slice))
                    {
                        return slice.map(function(index) {
                            index = _(index);
                            if (1 <= index && index <= tot) return index-1;
                            throw "get: index out of bounds";
                        });
                    }
                    else
                    {
                        throw "get: invalid range";
                    }
                }));
            }
            if (is_var)
            {
                if ((':' !== slices[0]) && (1 === ret.length) && ('{}' === b || !iscell)) ret = ret.get(array(ret.dimension, 0));
            }
            else
            {
                ret = ':' === slices[0] ? ret.toNDArray() : ret.toArray();
                if ((':' !== slices[0]) && (1 === ret.length) && ('{}' === b || !iscell)) ret = ret[0];
                else if (iscell) ret = cellarray(ret, ':' === slices[0] ? sz2.slice() : [ret.length]);
            }
        }
    }
    else if ((1 < slices.length) && (slices.length < sz.length))
    {
        slices = slices.map(function(slice) {return is_array(slice) ? vec(slice) : slice;});
        tot = _(prod(sz));
        sz2 = array(slices.length, function(dim) {
            if (dim+1 === slices.length) return tot;
            tot /= sz[dim];
            return sz[dim];
        });
        ret = tensorview(mat, {shape:sz,ndarray:sz}).permute(array(sz.length, function(i) {return sz.length-1-i;})).reshape(sz2.reverse()).permute(array(sz2.length, function(i) {return sz2.length-1-i;})).slice(slices.map(function(slice, dim) {
            dim = sz2.length-1-dim;
            if (is_string(slice))
            {
                return slice;
            }
            else if (is_int(slice))
            {
                var index = _(slice);
                if (1 <= index && index <= sz2[dim]) return index-1;
                throw "get: index out of bounds";
            }
            else if (is_vector(slice))
            {
                return slice.map(function(index) {
                    index = _(index);
                    if (1 <= index && index <= sz2[dim]) return index-1;
                    throw "get: index out of bounds";
                });
            }
            else
            {
                throw "get: invalid range";
            }
        }));
        if (1 === ret.length)
        {
            ret = ret.get(array(ret.dimension, 0));
            if (iscell && ('()' === b)) ret = cellarray([ret], [1]);
        }
        else if (0 === ret.length)
        {
            ret = [];
            if (iscell && ('()' === b)) ret = cellarray([ret], [1]);
        }
        else if (is_var)
        {
            // pass
        }
        else
        {
            if (iscell && ('()' === b)) ret = cellarray(ret.toNDArray(), ret.shape());
            else ret = ret.toNDArray();
        }
    }
    else
    {
        slices = slices.map(function(slice) {return is_array(slice) ? vec(slice) : slice;});
        ret = tensorview(mat, {shape:sz, ndarray:sz}).slice(slices.reduce(function(slices, slice, dim) {
            var szdim = dim >= sz.length ? 1 : (sz[dim]), index;
            if (is_string(slice))
            {
                if (dim < sz.length) slices.push(slice);
                else if ('0' !== slice) throw "get: index out of bounds";
            }
            else if (is_int(slice))
            {
                index = _(slice);
                if (1 <= index && index <= szdim)
                {
                    if (dim < sz.length) slices.push(index-1);
                }
                else
                {
                    throw "get: index out of bounds";
                }
            }
            else if (is_vector(slice))
            {
                slice = slice.map(function(index) {
                    index = _(index);
                    if (1 <= index && index <= szdim) return index-1;
                    throw "get: index out of bounds";
                });
                if (dim < sz.length) slices.push(slice);
            }
            else
            {
                throw "get: invalid range";
            }
            return slices;
        }, [])).squeeze(2); // remove trivial dimensions after 2d
        if (1 === ret.length)
        {
            ret = ret.get(array(ret.dimension, 0));
            if (iscell && ('()' === b)) ret = cellarray([ret], [1]);
        }
        else if (0 === ret.length)
        {
            ret = [];
            if (iscell && ('()' === b)) ret = cellarray([ret], [1]);
        }
        else if (is_var)
        {
            // pass
        }
        else
        {
            if (iscell && ('()' === b)) ret = cellarray(ret.toNDArray(), ret.shape());
            else ret = ret.toNDArray();
        }
    }
    return ret;
}
$_.get = get;
function set(mat /*, ..slices, val*/)
{
    // indices start from 1 to end
    // B(:,[2 3])=A; set(B,':','1,2', A);
    var val = arguments[arguments.length-1], is_view = is_instance(val, tensorview),
        has_b = 3 <= arguments.length && ('()' === arguments[1] || '{}' === arguments[1]),
        b = has_b ? arguments[1] : '()';
    if (!is_array(mat)) return is_view ? copy(val.data) : val;
    if ('{}' === b)
    {
        val = is_view ? [val.data] : [val];
        is_view = false;
    }
    var slices = [].slice.call(arguments, has_b ? 2 : 1, -1),
        iscell = is_cell(mat), iscellv = is_cell(is_view ? val.data : val),
        sz = is_1d(mat) ? [mat.length] : size(mat), sz2,
        szv = '{}' === b ? [1] : (is_view ? val.shape() : (is_1d(val) ? [val.length] : size(val))),
        tot, concat_dim = [-1, -1];
    if (!mat.length && slices.length)
    {
        slices = slices.map(function(slice) {return is_array(slice) ? vec(slice) : slice;});
        slices.forEach(function(slice, dim) {
            if (!(((dim < szv.length) && (':' === slice)) || ((dim >= szv.length) && (1 === _(slice)))))
            {
                throw "set: invalid range";
            }
        });
        mat = is_view ? val.reshape(szv.concat(array(slices.length-szv.length, 1))) : tensorview(val, {shape:szv.concat(array(slices.length-szv.length, 1))});
        if (iscell || iscellv)
        {
            mat = cellarray(mat.toNDArray(), mat.shape());
        }
        else
        {
            mat = mat.toNDArray();
        }
    }
    else if (sz.length < slices.length)
    {
        slices = slices.map(function(slice) {return is_array(slice) ? vec(slice) : slice;});
        slices.forEach(function(slice, dim) {
            if (!(((dim < sz/*v*/.length) && (':' === slice)) || ((dim === slices.length-1) && (2 === _(slice))) || ((dim >= sz/*v*/.length) && (dim < slices.length-1) && (1 === _(slice)))))
            {
                throw "set: invalid range";
            }
        });
        mat = tensorview(mat, {shape: sz.concat(array(slices.length-sz.length, 1))}).concat(is_view ? val.reshape(sz/*v*/.concat(array(slices.length-sz/*v*/.length, 1))) : tensorview(val, {shape: sz/*v*/.concat(array(slices.length-sz/*v*/.length, 1))}), slices.length-1);
        if (iscell)
        {
            mat = cellarray(mat.toNDArray(), mat.shape());
        }
        else
        {
            mat = mat.toNDArray();
        }
    }
    else if ((1 < slices.length) && (slices.length < sz.length))
    {
        slices = slices.map(function(slice) {return is_array(slice) ? vec(slice) : slice;});
        tot = _(prod(sz));
        sz2 = array(slices.length, function(dim) {
            if (dim+1 === slices.length) return tot;
            tot /= sz[dim];
            return sz[dim];
        });
        tensorview(mat, {shape:sz,ndarray:sz}).permute(array(sz.length, function(i) {return sz.length-1-i;})).reshape(sz2.reverse()).permute(array(sz2.length, function(i) {return sz2.length-1-i;})).slice(slices.map(function(slice, dim) {
            dim = sz2.length-1-dim;
            if (is_string(slice))
            {
                return slice;
            }
            else if (is_int(slice))
            {
                var index = _(slice);
                if (1 <= index && index <= sz2[dim]) return index-1;
                throw "set: index out of bounds";
            }
            else if (is_vector(slice))
            {
                return slice.map(function(index) {
                    index = _(index);
                    if (1 <= index && index <= sz2[dim]) return index-1;
                    throw "set: index out of bounds";
                });
            }
            else
            {
                throw "set: invalid range";
            }
        })).setFrom(is_view ? val : tensorview(val, {shape:is_array(val) ? szv : null, ndarray:is_array(val) ? szv : null}), copy);
    }
    else if (is_int(slices[slices.length-1]) && (sz[sz.length-1]+1 === _(slices[slices.length-1])))
    {
        mat = tensorview(mat, {shape: sz}).concat(is_view ? val.reshape(szv.concat(array(slices.length-szv.length, 1))) : tensorview(val, {shape: !is_array(val) ? (sz.slice(0, -1).concat(1)) : (szv.concat(array(slices.length-szv.length, 1)))}), slices.length-1);
        if (iscell)
        {
            mat = cellarray(mat.toNDArray(), mat.shape());
        }
        else
        {
            mat = mat.toNDArray();
        }
    }
    else if (1 === slices.length)
    {
        if (is_array(slices[0]) && arr_eq(sz, size(slices[0])) && all(slices[0], function(v) {return 0 === _(v) || 1 === _(v);}))
        {
            tensorview(mat, {shape:sz, ndarray:sz}).select(tonumber(slices[0])).setFrom(is_view ? val : tensorview(val, {shape:is_array(val) ? szv : null, ndarray:is_array(val) ? szv : null}), copy);
        }
        else
        {
            slices = slices.map(function(slice) {return is_array(slice) ? vec(slice) : slice;});
            tot = _(prod(sz));
            concat_dim[0] = sz.indexOf(tot);
            slices = slices.map(function(slice, dim) {
                if (is_string(slice))
                {
                    return slice;
                }
                else if (is_int(slice))
                {
                    var index = _(slice);
                    if (1 <= index && index <= tot)
                    {
                        return index-1;
                    }
                    else if (-1 < concat_dim[0] && index === tot+1)
                    {
                        concat_dim[1] = concat_dim[0];
                        return index-1;
                    }
                    throw "set: index out of bounds";
                }
                else if (is_vector(slice))
                {
                    return slice.map(function(index) {
                        index = _(index);
                        if (1 <= index && index <= tot)
                        {
                            return index-1;
                        }
                        else if (-1 < concat_dim[0] && index === tot+1)
                        {
                            concat_dim[1] = concat_dim[0];
                            return index-1;
                        }
                        throw "set: index out of bounds";
                    });
                }
                else
                {
                    throw "set: invalid range";
                }
            });
            if (-1 < concat_dim[1])
            {
                mat = tensorview(mat, {shape: sz}).concat(is_view ? val.reshape(szv.concat(array(slices.length-szv.length, 1))) : tensorview(val, {shape: !is_array(val) ? (sz.slice(0, concat_dim[1]).concat(1).concat(sz.slice(concat_dim[1]+1))) : (szv.concat(array(slices.length-szv.length, 1)))}), concat_dim[1]);
                if (iscell)
                {
                    mat = cellarray(mat.toNDArray(), mat.shape());
                }
                else
                {
                    mat = mat.toNDArray();
                }
            }
            else
            {
                tensorview(mat, {shape:sz, ndarray:sz}).permute(array(sz.length, function(i) {return sz.length-1-i;})).reshape([tot]).slice(slices).setFrom(is_view ? val : tensorview(val, {shape:is_array(val) ? szv : null, ndarray:is_array(val) ? szv : null}), copy);
            }
        }
    }
    else
    {
        slices = slices.map(function(slice) {return is_array(slice) ? vec(slice) : slice;});
        slices = slices.map(function(slice, dim) {
            if (is_string(slice))
            {
                return slice;
            }
            else if (is_int(slice))
            {
                var index = _(slice);
                if (1 <= index && index <= sz[dim])
                {
                    return index-1;
                }
                else if (index === sz[dim]+1)
                {
                    concat_dim[0] = dim;
                    return index-1;
                }
                throw "set: index out of bounds";
            }
            else if (is_vector(slice))
            {
                return slice.map(function(index) {
                    index = _(index);
                    if (1 <= index && index <= sz[dim])
                    {
                        return index-1;
                    }
                    else if (index === sz[dim]+1)
                    {
                        concat_dim[0] = dim;
                        return index-1;
                    }
                    throw "set: index out of bounds";
                });
            }
            else
            {
                throw "set: invalid range";
            }
        });
        if (-1 < concat_dim[0])
        {
            mat = tensorview(mat, {shape: sz}).concat(is_view ? val.reshape(szv.concat(array(slices.length-szv.length, 1))) : tensorview(val, {shape: !is_array(val) ? (sz.slice(0, concat_dim[0]).concat(1).concat(sz.slice(concat_dim[0]+1))) : (szv.concat(array(slices.length-szv.length, 1)))}), concat_dim[0]);
            if (iscell)
            {
                mat = cellarray(mat.toNDArray(), mat.shape());
            }
            else
            {
                mat = mat.toNDArray();
            }
        }
        else
        {
            tensorview(mat, {shape:sz, ndarray:sz}).slice(slices).setFrom(is_view ? val : tensorview(val, {shape:is_array(val) ? szv : null, ndarray:is_array(val) ? szv : null}), copy);
        }
    }
    return mat;
}
$_.set = set;
