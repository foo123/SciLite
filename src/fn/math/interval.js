// real interval arithmetic with simple dependency tracking
interval = function interval(lo, hi, $deps) {
    var self = this;
    if (!is_instance(self, interval)) return new interval(lo, hi, $deps);
    if (is_instance(lo, interval))
    {
        self.lo = lo.lo;
        self.hi = lo.hi;
    }
    else
    {
        if (null == lo) lo = 0;
        if (null == hi) hi = lo;
        self.lo = lo;
        self.hi = hi;
        self.$deps = $deps || null;
    }
};
interval.prototype = {
    constructor: interval,
    lo: 0,
    hi: 0,
    $deps: null,
    _abs: null,
    _sgn: null,
    _m: null,
    _n: null,
    _i: null,
    _str: null,
    angle: function() {
        var lo = scalar_angle(this.lo), hi = scalar_angle(this.hi)
        return n_gt(lo, hi) ? new interval(hi, lo) : new interval(lo, hi);
    },
    abs: function() {
        var self = this, lo, hi;
        if (null == self._abs)
        {
            lo = realMath.abs(self.lo);
            hi = realMath.abs(self.hi);
            if (n_le(self.lo, O) && n_ge(self.hi, O))
            {
                hi = max([lo, hi])
                lo = O;
            }
            self._abs = n_gt(lo, hi) ? new interval(hi, lo) : new interval(lo, hi);
        }
        return self._abs;
    },
    sign: function() {
        var self = this;
        if (null == self._sgn)
        {
            self._sgn = new interval(realMath.sign(self.lo), realMath.sign(self.hi));
        }
        return self._sgn;
    },
    range: function() {
        return n_sub(this.hi, this.lo);
    },
    mid: function() {
        var self = this;
        if (null == self._m)
        {
            self._m = n_div(n_add(self.lo, self.hi), constant['2']);
        }
        return self._m;
    },
    neg: function() {
        var self = this;
        if (null == self._n)
        {
            self._n = new interval(n_neg(self.hi), n_neg(self.lo), [{i:self,o:-1}]);
            self._n._n = self;
        }
        return self._n;
    },
    inv: function() {
        var self = this;
        if (null == self._i)
        {
            if (n_le(self.lo, O) && n_ge(self.hi, O))
            {
                self._i = new interval(-inf, inf, [{i:self,o:1}]);
                //self._i._i = new interval(O, O);
            }
            else
            {
                self._i = new interval(n_inv(self.hi), n_inv(self.lo), [{i:self,o:-1}]);
                self._i._i = self;
            }
        }
        return self._i;
    },
    add: function(other) {
        var self = this, dep, lo, hi;
        if (is_num(other))
        {
            return new interval(n_add(self.lo, other), n_add(self.hi, other), [{i:self,o:1}]);
        }
        else
        {
            if (dep = interval_common_dependency(self, other))
            {
                if (0 > dep)
                {
                    lo = n_add(self.lo, other.hi);
                    hi = n_add(self.hi, other.lo);
                }
                else
                {
                    lo = n_add(self.lo, other.lo);
                    hi = n_add(self.hi, other.hi);
                }
                return n_gt(lo, hi) ? new interval(hi, lo, self === other ? [{i:self,o:1}] : [{i:self,o:-1},{i:other,o:1}]) : new interval(lo, hi, self === other ? [{i:self,o:1}] : [{i:self,o:1},{i:other,o:dep}]);
            }
            return new interval(n_add(self.lo, other.lo), n_add(self.hi, other.hi), [{i:self,o:1},{i:other,o:1}]);
        }
    },
    sub: function(other) {
        var self = this;
        if (is_num(other))
        {
            return new interval(n_sub(self.lo, other), n_sub(self.hi, other), [{i:self,o:1}]);
        }
        else
        {
            return self.add(other.neg());
        }
    },
    mul: function(other) {
        var self = this, dep, lo, hi, a, b, c, d;
        if (is_num(other))
        {
            return n_eq(other, O) ? new interval(O, O) : (n_lt(other, O) ? new interval(n_mul(self.hi, other), n_mul(self.lo, other), [{i:self,o:-1}]) : new interval(n_mul(self.lo, other), n_mul(self.hi, other), [{i:self,o:1}]));
        }
        else
        {
            if (self === other)
            {
                // self^2
                lo = n_mul(self.lo, other.lo);
                hi = n_mul(self.hi, other.hi);
                if (n_le(self.lo, O) && n_ge(self.hi, O))
                {
                    if (n_gt(lo, hi))
                    {
                        a = lo;
                        lo = hi;
                        hi = a;
                    }
                    lo = n_lt(O, lo) ? O : lo;
                    hi = n_gt(O, hi) ? O : hi;
                }
                return n_gt(lo, hi) ? new interval(hi, lo, [{i:self,o:-1}]) : new interval(lo, hi, [{i:self,o:1}]);
            }
            if (dep = interval_common_dependency(self, other))
            {
                if (0 > dep)
                {
                    lo = n_mul(self.lo, other.hi);
                    hi = n_mul(self.hi, other.lo);
                }
                else
                {
                    lo = n_mul(self.lo, other.lo);
                    hi = n_mul(self.hi, other.hi);
                }
                return n_gt(lo, hi) ? new interval(hi, lo, [{i:self,o:-1},{i:other,o:1}]) : new interval(lo, hi, [{i:self,o:1},{i:other,o:dep}]);
            }
            if (eq(self, O))
            {
                return self;
            }
            if (eq(other, O))
            {
                return other;
            }
            if (n_ge(self.lo, O))
            {
                if (n_ge(other.lo, O))
                {
                    return new interval(n_mul(self.lo, other.lo), n_mul(self.hi, other.hi), [{i:self,o:1},{i:other,o:1}]);
                }
                else if (n_le(other.hi, O))
                {
                    return new interval(n_mul(self.hi, other.lo), n_mul(self.lo, other.hi), [{i:self,o:-1},{i:other,o:1}]);
                }
                return new interval(n_mul(self.hi, other.hi), n_mul(self.hi, other.lo), [{i:other,o:-1}]);
            }
            if (n_le(self.hi, O))
            {
                if (n_ge(other.lo, O))
                {
                    return new interval(n_mul(self.lo, other.hi), n_mul(self.hi, other.lo), [{i:self,o:1},{i:other,o:-1}]);
                }
                else if (n_le(other.hi, O))
                {
                    return new interval(n_mul(self.hi, other.hio), n_mul(self.lo, other.lo), [{i:self,o:-1},{i:other,o:-1}]);
                }
                return new interval(n_mul(self.lo, other.hi), n_mul(self.lo, other.lo), [{i:other,o:-1}]);
            }
            if (n_ge(other.lo, O))
            {
                return new interval(n_mul(self.lo, other.hi), n_mul(self.hi, other.hi), [{i:self,o:1}]);
            }
            else if (n_le(other.hi, O))
            {
                return new interval(n_mul(self.hi, other.lo), n_mul(self.lo, other.lo), [{i:self,o:-1}]);
            }
            a = n_mul(self.lo, other.hi);
            b = n_mul(self.hi, other.lo);
            c = n_mul(self.lo, other.lo);
            d = n_mul(self.hi, other.hi);
            lo = min([a, b]);
            hi = max([c, d]);
            dep = [];
            if (n_eq(lo, a) && n_eq(hi, d)) dep.push({i:self,o:1});
            else if (n_eq(hi, c) && n_eq(lo, b)) dep.push({i:self,o:-1});
            if (n_eq(lo, b) && n_eq(hi, d)) dep.push({i:other,o:1});
            else if (n_eq(hi, c) && n_eq(lo, a)) dep.push({i:other,o:-1});
            return new interval(lo, hi, dep.length ? dep : null);
        }
    },
    div: function(other) {
        var self = this, dep, lo, hi;
        if (is_num(other))
        {
            return n_lt(other, O) ? new interval(n_div(self.hi, other), n_div(self.lo, other), [{i:self,o:-1}]) : new interval(n_div(self.lo, other), n_div(self.hi, other), [{i:self,o:1}]);
        }
        else
        {
            //return self.mul(other.inv()); // inv() can introduce unnecessary inaccuracies
            if (eq(other, O))
            {
                return new interval(nan, nan);
            }
            if (eq(self, O))
            {
                return self;
            }
            if (self === other)
            {
                // self/self
                return new interval(I, I);
            }
            if (dep = interval_common_dependency(self, other))
            {
                if (0 > dep)
                {
                    lo = n_div(self.lo, other.hi);
                    hi = n_div(self.hi, other.lo);
                }
                else
                {
                    lo = n_div(self.lo, other.lo);
                    hi = n_div(self.hi, other.hi);
                }
                return n_gt(lo, hi) ? new interval(hi, lo, [{i:self,o:-1},{i:other,o:1}]) : new interval(lo, hi, [{i:self,o:1},{i:other,o:dep}]);
            }
            if (n_ge(other.lo, O))
            {
                if (n_ge(self.lo, O))
                {
                    return new interval(n_div(self.lo, other.hi), n_div(self.hi, other.lo), [{i:self,o:1},{i:other,o:-1}]);
                }
                else if (n_le(self.hi, O))
                {
                    return new interval(n_div(self.lo, other.lo), n_div(self.hi, other.hi), [{i:self,o:1},{i:other,o:1}]);
                }
                else
                {
                    return new interval(n_div(self.lo, other.lo), n_div(self.hi, other.lo), [{i:self,o:1}]);
                }
            }
            if (n_le(other.hi, O))
            {
                if (n_ge(self.lo, O))
                {
                    return new interval(n_div(self.hi, other.hi), n_div(self.lo, other.lo), [{i:self,o:-1},{i:other,o:-1}]);
                }
                else if (n_le(self.hi, O))
                {
                    return new interval(n_div(self.hi, other.lo), n_div(self.lo, other.hi), [{i:self,o:-1},{i:other,o:1}]);
                }
                else
                {
                    return new interval(n_div(self.hi, other.hi), n_div(self.lo, other.hi), [{i:self,o:-1}]);
                }
            }
            return new interval(-inf, inf);
        }
    },
    rdiv: function(other) {
        if (is_num(other)) other = new interval(other);
        return other.div(this);
    },
    pow: function(other) {
        var self = this, dep, lo, hi, a, b, c, d, z;
        if (is_num(other))
        {
            if ((null != complex) && !is_int(other) && n_lt(self.lo, O))
            {
                // complex values in general
                return (new complex(self)).pow(other);
            }
            lo = n_pow(self.lo, other);
            hi = n_pow(self.hi, other);
            if (n_le(self.lo, O) && n_ge(self.hi, O))
            {
                if (n_gt(lo, hi))
                {
                    z = lo;
                    lo = hi;
                    hi = z;
                }
                z = n_pow(O, other);
                lo = n_lt(z, lo) ? z : lo;
                hi = n_gt(z, hi) ? z : hi;
            }
            return n_gt(lo, hi) ? new interval(hi, lo, [{i:self,o:-1}]) : new interval(lo, hi, [{i:self,o:1}]);
        }
        else
        {
            if ((null != complex) && n_lt(self.lo, O))
            {
                // complex values in general
                return (new complex(self)).pow(other);
            }
            if (dep = interval_common_dependency(self, other))
            {
                if (0 > dep)
                {
                    lo = n_pow(self.lo, other.hi);
                    hi = n_pow(self.hi, other.lo);
                }
                else
                {
                    lo = n_pow(self.lo, other.lo);
                    hi = n_pow(self.hi, other.hi);
                }
                return n_gt(lo, hi) ? new interval(hi, lo, self === other ? [{i:self,o:1}] : [{i:self,o:-1},{i:other,o:1}]) : new interval(lo, hi, self === other ? [{i:self,o:1}] : [{i:self,o:1},{i:other,o:dep}]);
            }
            a = n_pow(self.lo, other.lo);
            b = n_pow(self.hi, other.hi);
            c = n_pow(self.lo, other.hi);
            d = n_pow(self.hi, other.lo);
            lo = min([a,b,c,d]);
            hi = max([a,b,c,d]);
            dep = [];
            if ((n_eq(lo, a) || n_eq(lo, c)) && (n_eq(hi, b) || n_eq(hi, d))) dep.push({i:self,o:1});
            else if ((n_eq(hi, a) || n_eq(hi, c)) && (n_eq(lo, b) || n_eq(lo, d))) dep.push({i:self,o:-1});
            if ((n_eq(lo, a) || n_eq(lo, d)) && (n_eq(hi, b) || n_eq(hi, c))) dep.push({i:other,o:1});
            else if ((n_eq(hi, a) || n_eq(hi, d)) && (n_eq(lo, b) || n_eq(lo, c))) dep.push({i:other,o:-1});
            /*if (n_le(self.lo, O) && n_ge(self.hi, O))
            {
                if (n_lt(other.lo, O))
                {
                    lo = nan;
                    hi = nan;
                    dep = [];
                }
                else
                {
                    a = n_pow(O, other.lo);
                    b = n_pow(O, other.hi);
                    c = min([a, b]);
                    d = max([a, b]);
                    lo = n_lt(c, lo) ? c : lo;
                    hi = n_gt(d, hi) ? d : hi;
                }
            }*/
            return new interval(lo, hi, dep.length ? dep : null);
        }
    },
    toString: function() {
        var self = this;
        if (null == self._str)
        {
            self._str = '[' + num2str(self.lo) + ', ' + num2str(self.hi) + ']';
        }
        return self._str;
    },
    valueOf: function() {
        return _(this.lo);
    }
};
function interval_common_dependency(i1, i2, o, expand1, expand2, depth)
{
    //depth = depth || 0;
    //if (depth > 10) return; // make it faster but less sharp
    expand2 = false !== expand2;
    expand1 = false !== expand1;
    o = o || 1;
    var j1, j2, n1, n2, d1, d2, m;
    if (i1 === i2)
    {
        return o;
    }
    //++depth;
    // checks same multiple times..??
    if (expand2 && i2.$deps)
    {
        for (j2=0,n2=i2.$deps.length; j2<n2; ++j2)
        {
            d2 = i2.$deps[j2];
            if (m = interval_common_dependency(i1, d2.i, o*d2.o, false, expand2/*, depth*/)) return m;
        }
    }
    if (expand1 && i1.$deps)
    {
        for (j1=0,n1=i1.$deps.length; j1<n1; ++j1)
        {
            d1 = i1.$deps[j1];
            if (m = interval_common_dependency(d1.i, i2, o*d1.o, expand1, false/*, depth*/)) return m;
        }
    }
    if (expand1 && expand2 && i1.$deps && i2.$deps)
    {
        for (j2=0,n2=i2.$deps.length; j2<n2; ++j2)
        {
            d2 = i2.$deps[j2];
            for (j1=0,n1=i1.$deps.length; j1<n1; ++j1)
            {
                d1 = i1.$deps[j1];
                if (m = interval_common_dependency(d1.i, d2.i, o*d1.o*d2.o, expand1, expand2/*, depth*/)) return m;
            }
        }
    }
}

intervalMath = {
    floor: function(i) {
        var lo = realMath.floor(i.lo), hi = realMath.floor(i.hi);
        return n_gt(lo, hi) ? new interval(hi, lo) : new interval(lo, hi);
    },
    ceil: function(i) {
        var lo = realMath.ceil(i.lo), hi = realMath.ceil(i.hi);
        return n_gt(lo, hi) ? new interval(hi, lo) : new interval(lo, hi);
    },
    round: function(i) {
        var lo = realMath.round(i.lo), hi = realMath.round(i.hi);
        return n_gt(lo, hi) ? new interval(hi, lo) : new interval(lo, hi);
    },
    fix: function(i) {
        var lo = realMath.fix(i.lo), hi = realMath.fix(i.hi);
        return n_gt(lo, hi) ? new interval(hi, lo) : new interval(lo, hi);
    },
    sign: function(i) {
        return i.sign();
    },
    sqrt: function(i) {
        var lo = realMath.sqrt(i.lo), hi = realMath.sqrt(i.hi);
        return n_gt(lo, hi) ? new interval(hi, lo, [{i:i,o:-1}]) : new interval(lo, hi, [{i:i,o:1}]);
    },
    exp: function(i) {
        var lo = realMath.exp(i.lo), hi = realMath.exp(i.hi);
        return n_gt(lo, hi) ? new interval(hi, lo, [{i:i,o:-1}]) : new interval(lo, hi, [{i:i,o:1}]);
    },
    log: function(i) {
        var lo = realMath.log(i.lo), hi = realMath.log(i.hi);
        return n_gt(lo, hi) ? new interval(hi, lo, [{i:i,o:-1}]) : new interval(lo, hi, [{i:i,o:1}]);
    },
    log10: function(i) {
        return intervalMath.log(i).div(log_10);
    },
    log2: function(i) {
        return intervalMath.log(i).div(log_2);
    },
    sin: function(i) {
        var lo = realMath.sin(i.lo),
            hi = realMath.sin(i.hi),
            a = n_sub(n_div(i.lo, constant.pi), constant['1/2']),
            b = n_sub(n_div(i.hi, constant.pi), constant['1/2']),
            m = realMath.floor(a),
            n = realMath.ceil(b),
            nm = n_sub(n, m);
        if (n_lt(nm, 2))
        {
            return n_gt(lo, hi) ? new interval(hi, lo, [{i:i,o:-1}]) : new interval(lo, hi, [{i:i,o:1}]);
        }
        else if (n_eq(nm, 2))
        {
            return n_eq(O, n_mod(m, 2)) ? new interval(J, max([lo, hi])) : new interval(min([lo, hi]), I);
        }
        return new interval(J, I);
    },
    cos: function(i) {
        var lo = realMath.cos(i.lo),
            hi = realMath.cos(i.hi),
            a = n_div(i.lo, constant.pi),
            b = n_div(i.hi, constant.pi),
            m = realMath.floor(a),
            n = realMath.ceil(b),
            nm = n_sub(n, m);
        if (n_lt(nm, 2))
        {
            return n_gt(lo, hi) ? new interval(hi, lo, [{i:i,o:-1}]) : new interval(lo, hi, [{i:i,o:1}]);
        }
        else if (n_eq(nm, 2))
        {
            return n_eq(O, n_mod(m, 2)) ? new interval(J, max([lo, hi])) : new interval(min([lo, hi]), I);
        }
        return new interval(J, I);
    },
    tan: function(i) {
        return intervalMath.sin(i).div(intervalMath.cos(i));
    },
    sinh: function(i) {
        var lo = realMath.sinh(i.lo), hi = realMath.sinh(i.hi);
        return n_gt(lo, hi) ? new interval(hi, lo, [{i:i,o:-1}]) : new interval(lo, hi, [{i:i,o:1}]);
    },
    cosh: function(i) {
        var lo = realMath.cosh(i.lo), hi = realMath.cosh(i.hi);
        return n_le(i.lo, O) && n_ge(i.hi, O) ? new interval(I, n_gt(lo, hi) ? lo : hi) : (n_gt(lo, hi) ? new interval(hi, lo, [{i:i,o:-1}]) : new interval(lo, hi, [{i:i,o:1}]));
    },
    tanh: function(i) {
        //return intervalMath.sinh(i).div(intervalMath.cosh(i));
        var lo = realMath.tanh(i.lo), hi = realMath.tanh(i.hi);
        return n_gt(lo, hi) ? new interval(hi, lo, [{i:i,o:-1}]) : new interval(lo, hi, [{i:i,o:1}]);
    },
    asin: function(i) {
        return new interval(n_neg(n_div(constant.pi, two)), n_div(constant.pi, two)); // todo make it sharp
    },
    acos: function(i) {
        return new interval(O, constant.pi); // todo make it sharp
    },
    atan: function(i) {
        return new interval(n_neg(n_div(constant.pi, two)), n_div(constant.pi, two)); // todo refine
    },
    asinh: function(i) {
        return intervalMath.log(i.add(intervalMath.sqrt(i.pow(two).add(I))));
    },
    acosh: function(i) {
        return intervalMath.log(i.add(intervalMath.sqrt(i.pow(two).sub(I))));
    },
    atanh: function(i) {
        return intervalMath.log(i.add(I).div(i.neg().add(I))).div(two);
    }
};
$_.intervalMath = intervalMath;
$_.interval = interval;
fn.interval = function(lo, hi) {
    if (is_interval(lo)) return new interval(lo);
    if (null == lo) lo = 0;
    if (null == hi) hi = lo;
    if (!(is_num(lo) && is_num(hi))) not_supported("interval");
    return n_gt(lo, hi) ? new interval(hi, lo) : new interval(lo, hi);
};

(['floor','ceil','round','fix','sign','exp','log','log10','log2','sin','cos','tan','sinh','cosh','tanh','asin','acos','atan','asinh','acosh','atanh','sqrt']).forEach(function(f) {
    if (intervalMath[f])
    {
        fn[f] = (function(fn_f) {
            return function(x) {
                return apply(function(x) {
                    if (is_complex(x)) x = x.re;
                    return is_interval(x) ? intervalMath[f](x) : fn_f(x);
                }, x, true);
            };
        })(fn[f] || realMath[f]);
    }
});
