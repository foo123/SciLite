function sqrtm_tri(T, stat)
{
    /*
    "Computing matrix functions",
    Nicholas J. Higham, Awad H. Al-Mohy,
    Acta Numerica (2010), pp. 159–208,
    Algorithm 4.6 based on Schur method due to Bjorck and Hammarling (1983)
    */
    // sqrtm of upper triangular matrix
    var n = ROWS(T),
        U = matrix(n, n, O),
        i, j, k, kl, UU, p, q,
        stat_ = {err:0};
    for (j=0; j<n; ++j)
    {
        U[j][j] = fn.sqrt(T[j][j]);
        kl = j-1;
        for (i=j-1; i>=0; --i)
        {
            for (UU=O,k=i+1; k<=kl; ++k)
            {
                UU = scalar_add(UU, scalar_mul(U[i][k], U[k][j]));
            }
            p = scalar_sub(T[i][j], UU);
            q = scalar_add(U[i][i], U[j][j]);
            if (eq(p, O))
            {
                U[i][j] = O;
            }
            else if (eq(q, O))
            {
                stat_.err = 1;
                U[i][j] = scalar_div(p, q);
            }
            else
            {
                U[i][j] = scalar_div(p, q);
            }
        }
    }
    if (stat && (null != stat.err)) stat.err = stat_.err;
    return U;
}
function sqrtm(A, stat)
{
    /*
    "A new stable and avoiding inversion iteration for computing matrix square root",
    Li ZHU, Keqi YE, Yuelin ZHAO, Feng WU, Jiqiang HU, Wanxie ZHONG, 2022
    https://arxiv.org/abs/2206.10346
    */
    /*
    var max_iter = 100;
    var n = ROWS(A),
        X, Xnext,
        Y, Ynext,
        In, I34,
        one_fourth = __(0.25),
        three_fourths = __(0.75),
        m, a, iter, tol = __(1e-10);
    // estimate of 2-norm of A for convergence test
    m = realMath.sqrt(n_mul(norm(A, I), norm(A, inf)));
    tol = n_mul(tol, m);
    In = eye(n);
    I34 = eye(n, three_fourths);
    a = half;
    m = scalar_div(a, m);
    X = dotmul(A, fn.sqrt(m));
    Y = sub(In, dotmul(A, m));
    for (iter=1; iter<=max_iter; ++iter)
    {
        Xnext = mul(X, add(In, dotmul(half, Y)));
        if (n_le(max(max(abs(sub(Xnext, X)))), tol)) break;
        Ynext = mul(mul(Y, Y), add(I34, dotmul(one_fourth, Y)));
        X = Xnext; Y = Ynext;
    }
    return realify(X); // -> A^(1/2)
    */

    if (any(A, function(A) {return is_interval(A) || (is_complex(A) && is_interval(A.re));}))
    {
        // interval matrix, compute bounds instead
        var inf_sqrtA = sqrtm(fn.intinf(A), stat),
            sup_sqrtA = sqrtm(fn.intsup(A), stat),
            r = ROWS(A), c = COLS(A);
        return matrix(r, c, function(i, j) {
            var lo = inf_sqrtA[i][j], hi = sup_sqrtA[i][j],
                lo_cmplx = is_complex(lo), hi_cmplx = is_complex(lo);
            return lo_cmplx || hi_cmplx ? new complex(
                fn.interval(lo_cmplx ? lo.re : lo, hi_cmplx ? hi.re : hi),
                fn.interval(lo_cmplx ? lo.im : lo, hi_cmplx ? hi.im : hi)
            ) : fn.interval(lo, hi);
        });
    }
    /*
    "Computing matrix functions",
    Nicholas J. Higham, Awad H. Al-Mohy,
    Acta Numerica (2010), pp. 159–208,
    Algorithm 4.6 based on Schur method due to Bjorck and Hammarling (1983)
    */
    var QT = schur(A, true, "complex"),
        Q = QT[0], T = QT[1];
    return mul(mul(Q, sqrtm_tri(T, stat)), ctranspose(Q));
}
fn.sqrtm = varargout(function(nargout, A) {
    if (2 < nargout) throw "sqrtm: output not supported";
    if (is_scalar_or_interval(A)) return 1 < nargout ? [fn.sqrt(A), O] : fn.sqrt(A);
    if (!is_matrix(A) || (ROWS(A) !== COLS(A))) not_supported("sqrtm");
    if (1 === ROWS(A)) return 1 < nargout ? [[[fn.sqrt(A[0][0])]], O] : [[fn.sqrt(A[0][0])]];
    var sqrtA = sqrtm(A);
    return 1 < nargout ? [sqrtA, scalar_div(norm(sub(A, mul(sqrtA, sqrtA)), I), norm(A, I))] : sqrtA;
});
