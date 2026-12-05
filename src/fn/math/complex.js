// complex arithmetic and complex interval arithmetic
complex = function complex(re, im, type) {
    var self = this;
    if (!is_instance(self, complex)) return new complex(re, im, type);
    if (is_complex(re))
    {
        self.re = re.re;
        self.im = re.im;
    }
    else
    {
        if (null == im) im = 0;
        if (is_interval(re) && !is_interval(im)) im = new interval(im);
        else if (is_interval(im) && !is_interval(re)) re = new interval(re);
        if ('polar' === type)
        {
            self._rho = scalar_abs(re);
            self.re = scalar_mul(self._rho, fn.cos(im));
            self.im = scalar_mul(self._rho, fn.sin(im));
            if (is_interval(self.re))
            {
                // reset ??
                self.re.$deps = null;
                self.im.$deps = null;
            }
        }
        else
        {
            self.re = re;
            self.im = im;
        }
    }
};
complex.prototype = {
    constructor: complex,
    re: 0,
    im: 0,
    _rho: null,
    _rho2: null,
    _theta: null,
    _sgn: null,
    _m: null,
    _n: null,
    _c: null,
    _i: null,
    _str: null,
    abs: function(sq) {
        var self = this, a, b, c, d;
        if (null == self._rho)
        {
            if (is_interval(self.re))
            {
                a = n_hypot(self.re.lo, self.im.lo);
                b = n_hypot(self.re.hi, self.im.hi);
                c = n_hypot(self.re.lo, self.im.hi);
                d = n_hypot(self.re.hi, self.im.lo);
                self._rho = new interval(min([a,b,c,d]), max([a,b,c,d]));
            }
            else
            {
                self._rho = n_hypot(self.re, self.im);
            }
        }
        return self._rho;

    },
    norm2: function() {
        var self = this;
        if (null == self._rho2)
        {
            self._rho2 = scalar_pow(self.abs(), two);
        }
        return self._rho2;

    },
    angle: function() {
        var self = this, a, b, c, d;
        if (null == self._theta)
        {
            if (is_interval(self.re))
            {
                a = realMath.atan2(self.im.lo, self.re.lo);
                b = realMath.atan2(self.im.hi, self.re.hi);
                c = realMath.atan2(self.im.lo, self.re.hi);
                d = realMath.atan2(self.im.hi, self.re.lo);
                self._theta = new interval(min([a,b,c,d]), max([a,b,c,d]));
            }
            else
            {
                self._theta = /*n_eq(self.re, O) ? __((n_lt(self.im, O) ? -1 : 1)*pi/2) :*/ realMath.atan2(self.im, self.re);
            }
        }
        return self._theta;
    },
    sign: function() {
        var self = this;
        if (null == self._sgn)
        {
            if (is_interval(self.re))
            {
                self._sgn = new complex(self.re.sign(), self.im.sign());
            }
            else
            {
                self._sgn = !n_eq(self.im, O) ? self.div(self.abs())/*new complex(realMath.cos(self.angle()), realMath.sin(self.angle()))*/ : realMath.sign(self.re);
            }
            if (is_complex(self._sgn)) self._sgn._sgn = self._sgn;
        }
        return self._sgn;
    },
    range: function() {
        return new complex(interval_range(this.re), interval_range(this.im));
    },
    mid: function() {
        var self = this;
        if (null == self._m)
        {
            self._m = new complex(interval_mid(self.re), interval_mid(self.im));
        }
        return self._m;
    },
    neg: function() {
        var self = this;
        if (null == self._n)
        {
            self._n = new complex(scalar_neg(self.re), scalar_neg(self.im));
            self._n._n = self;
        }
        return self._n;
    },
    conj: function() {
        var self = this;
        if (null == self._c)
        {
            self._c = new complex(self.re, scalar_neg(self.im));
            self._c._c = self;
        }
        return self._c;
    },
    inv: function() {
        var self = this, m;
        if (null == self._i)
        {
            m = self.norm2();
            self._i = new complex(scalar_div(self.re, m), scalar_neg(scalar_div(self.im, m)));
            self._i._i = self;
        }
        return self._i;
    },
    add: function(other) {
        var self = this;
        if (is_num(other) || is_interval(other))
        {
            return new complex(scalar_add(self.re, other), self.im);
        }
        else
        {
            return new complex(scalar_add(self.re, other.re), scalar_add(self.im, other.im));
        }
    },
    sub: function(other) {
        var self = this;
        if (is_num(other) || is_interval(other))
        {
            return new complex(scalar_sub(self.re, other), self.im);
        }
        else
        {
            return new complex(scalar_sub(self.re, other.re), scalar_sub(self.im, other.im));
        }
    },
    mul: function(other) {
        var self = this;
        if (is_num(other) || is_interval(other))
        {
            return new complex(eq(self.re, O) ? O : scalar_mul(self.re, other), eq(self.im, O) ? O : scalar_mul(self.im, other));
        }
        else
        {
            // fast complex multiplication
            var x1 = self.re, x2 = other.re,
                y1 = self.im, y2 = other.im,
                k1 = scalar_mul(x1, scalar_add(x2, y2)),
                k2 = scalar_mul(y2, scalar_add(x1, y1)),
                k3 = scalar_mul(x2, scalar_sub(y1, x1));
            return new complex(scalar_sub(k1, k2), scalar_add(k1, k3));
        }
    },
    div: function(other) {
        var self = this;
        if (is_num(other) || is_interval(other))
        {
            return new complex(eq(self.re, O) ? O : scalar_div(self.re, other), eq(self.im, O) ? O : scalar_div(self.im, other));
        }
        else
        {
            // fast complex multiplication for inverse
            var m = other.norm2(),
                x1 = self.re,
                x2 = scalar_div(other.re, m),
                y1 = self.im,
                y2 = scalar_neg(scalar_div(other.im, m)),
                k1 = scalar_mul(x1, scalar_add(x2, y2)),
                k2 = scalar_mul(y2, scalar_add(x1, y1)),
                k3 = scalar_mul(x2, scalar_sub(y1, x1));
            return new complex(scalar_sub(k1, k2), scalar_add(k1, k3));
        }
    },
    rdiv: function(other) {
        if (!is_complex(other)) other = new complex(other);
        return other.div(this);
    },
    pow: function(other) {
        var self = this;
        if (is_nan(other))
        {
            return nan;
        }
        if (is_num(other) || is_interval(other))
        {
            return new complex(scalar_pow(self.abs(), other), scalar_mul(self.angle(), other), 'polar');
        }
        if (is_complex(other))
        {
            var rho = self.abs(), theta = self.angle();
            return (new complex(scalar_pow(rho, other.re), scalar_mul(other.im, fn.log(rho)), 'polar')).mul(new complex(fn.exp(scalar_neg(scalar_mul(other.im, theta))), scalar_mul(theta, other.re), 'polar'));
        }
    },
    toString: function() {
        var self = this;
        if (null == self._str)
        {
            if (is_interval(self.re))
            {
                self._str = String(self.re) + ' + ' + String(self.im)+'i';
            }
            else
            {
                self._str = num2str(self.re) + (n_lt(self.im, O) ? ' - ' : ' + ') + num2str(realMath.abs(self.im))+'i';
            }
        }
        return self._str;
    },
    valueOf: function() {
        var re = this.re;
        return is_interval(re) ? re.valueOf() : _(re);
    }
};
i = new complex(O, I);
ze = new complex(constant.e, O);
constant["i"] = i;
constant["j"] = i;

/*function zsin(side, hypotenuse)
{
    return scalar_div(imag(scalar_mul(side, scalar_conj(hypotenuse))), scalar_mul(abs(side), abs(hypotenuse)));
}
function zcos(side, hypotenuse)
{
    return scalar_div(real(scalar_mul(side, scalar_conj(hypotenuse))), scalar_mul(abs(side), abs(hypotenuse)));
}*/

complexMath = {
    floor: function(z) {
        return new complex(fn.floor(z.re), fn.floor(z.im));
    },
    ceil: function(z) {
        return new complex(fn.ceil(z.re), fn.ceil(z.im));
    },
    round: function(z) {
        return new complex(fn.round(z.re), fn.round(z.im));
    },
    fix: function(z) {
        return new complex(fn.fix(z.re), fn.fix(z.im));
    },
    sign: function(z) {
        return z.sign();
    },
    sqrt: function(z) {
        return new complex(fn.sqrt(z.abs()), scalar_div(z.angle(), two), 'polar');
    },
    exp: function(z) {
        return ze.pow(z);
    },
    log: function(z) {
        return new complex(fn.log(z.abs()), z.angle());
    },
    log10: function(z) {
        return complexMath.log(z).div(log_10);
    },
    log2: function(z) {
        return complexMath.log(z).div(log_2);
    },
    sin: function(z) {
      return new complex(scalar_mul(fn.sin(z.re), fn.cosh(z.im)), scalar_mul(fn.cos(z.re), fn.sinh(z.im)));
    },
    cos: function(z) {
      return new complex(scalar_mul(fn.cos(z.re), fn.cosh(z.im)), scalar_neg(scalar_mul(fn.sin(z.re), fn.sinh(z.im))));
    },
    tan: function(z) {
        return complexMath.sin(z).div(complexMath.cos(z));
    },
    sinh: function(z) {
      return new complex(scalar_mul(fn.sinh(z.re), fn.cos(z.im)), scalar_mul(fn.cosh(z.re), fn.sin(z.im)));
    },
    cosh: function(z) {
      return new complex(scalar_mul(fn.cosh(z.re), fn.cos(z.im)), scalar_mul(fn.sinh(z.re), fn.sin(z.im)));
    },
    tanh: function(z) {
        return complexMath.sinh(z).div(complexMath.cosh(z));
    },
    asin: function(z) {
        return i.neg().mul(complexMath.log(i.mul(z).add(complexMath.sqrt(complex(I, O).sub(z.pow(two))))));
    },
    acos: function(z) {
        return i.neg().mul(complexMath.log(z.add(i.mul(complexMath.sqrt(complex(I, O).sub(z.pow(two)))))));
    },
    atan: function(z) {
        return i.div(two).mul(complexMath.log(i.add(z).div(i.sub(z))));
    },
    asinh: function(z) {
        return complexMath.log(z.add(complexMath.sqrt(z.pow(two).add(I))));
    },
    acosh: function(z) {
        return complexMath.log(z.add(complexMath.sqrt(z.pow(two).sub(I))));
    },
    atanh: function(z) {
        return complexMath.log(z.add(I).div(z.neg().add(I))).div(two);
    }
};
$_.complexMath = complexMath;
$_.complex = complex;
fn.complex = function(re, im, type) {
    if (is_complex(re)) return new complex(re);
    if (null == re) re = 0;
    if (null == im) im = 0;
    if (!((is_num(re) || is_interval(re)) && (is_num(im) || is_interval(im)))) not_supported("complex");
    return new complex(re, im, type);
};

(['floor','ceil','round','fix','sign','exp','log','log10','log2','sin','cos','tan','sinh','cosh','tanh','asin','acos','atan','asinh','acosh','atanh','sqrt']).forEach(function(f) {
    if (complexMath[f])
    {
        fn[f] = (function(fn_f) {
            return 'sqrt' === f ? function(x) {
                return apply(function(x) {
                    if (is_complex(x)) return complexMath.sqrt(x);
                    if (is_interval(x)) return n_lt(x.lo, O) ? complexMath.sqrt(new complex(x)) : fn_f(x);
                    return n_gt(O, x) ? new complex(O, fn_f(n_neg(x))) : fn_f(x);
                }, x, true);
            } : function(x) {
                return apply(function(x) {
                    return is_complex(x) ? complexMath[f](x) : fn_f(x);
                }, x, true);
            };
        })(fn[f] || realMath[f]);
    }
});
