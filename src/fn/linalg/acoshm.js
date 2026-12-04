function acoshm(A)
{
    if (any(A, function(A) {return is_interval(A) || (is_complex(A) && is_interval(A.re));}))
    {
        // interval matrix, compute bounds instead
        var inf_acoshA = acoshm(fn.intinf(A)),
            sup_acoshA = acoshm(fn.intsup(A)),
            r = ROWS(A), c = COLS(A);
        return matrix(r, c, function(i, j) {
            var lo = inf_acoshA[i][j], hi = sup_acoshA[i][j],
                lo_cmplx = is_complex(lo), hi_cmplx = is_complex(lo);
            return lo_cmplx || hi_cmplx ? new complex(
                fn.interval(lo_cmplx ? lo.re : lo, hi_cmplx ? hi.re : hi),
                fn.interval(lo_cmplx ? lo.im : lo, hi_cmplx ? hi.im : hi)
            ) : fn.interval(lo, hi);
        });
    }
    // adapted from https://github.com/higham/matrix-inv-trig-hyp/blob/master/acoshm.m
    var n = ROWS(A),
        QT = schur(A, true, "complex"),
        Q = QT[0],
        T = QT[1],
        d = diag(T),
        In = eye(n);
    if (any(d, function(d) {return n_eq(imag(d), O) && n_lt(O, real(d)) && n_le(real(d), I);}))
    {
        return mul(mul(Q, logm_tri(add(T, mul_tri(sqrtm_tri(sub(T, In)), sqrtm_tri(add(T, In)))))), ctranspose(Q));
    }
    else
    {
        // let acosm issue errors for eigenvals 1 or -1.
        return dotmul(mul(mul(Q, mul_tri(signm_tri(dotmul(T, scalar_mul(J, i))), acosm(T))), ctranspose(Q)), i);
    }
}
fn.acoshm = function(A) {
    if (is_scalar_or_interval(A)) return fn.acosh(A);
    if (!is_matrix(A) || (ROWS(A) !== COLS(A))) not_supported("acoshm");
    if (1 === ROWS(A)) return [[fn.acosh(A[0][0])]];
    return acoshm(A);
};
