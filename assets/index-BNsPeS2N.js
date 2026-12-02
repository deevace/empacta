function Yd(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const i in r)
        if (i !== "default" && !(i in e)) {
          const l = Object.getOwnPropertyDescriptor(r, i);
          l &&
            Object.defineProperty(
              e,
              i,
              l.get ? l : { enumerable: !0, get: () => r[i] }
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" })
  );
}
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const i of document.querySelectorAll('link[rel="modulepreload"]')) r(i);
  new MutationObserver((i) => {
    for (const l of i)
      if (l.type === "childList")
        for (const s of l.addedNodes)
          s.tagName === "LINK" && s.rel === "modulepreload" && r(s);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(i) {
    const l = {};
    return (
      i.integrity && (l.integrity = i.integrity),
      i.referrerPolicy && (l.referrerPolicy = i.referrerPolicy),
      i.crossOrigin === "use-credentials"
        ? (l.credentials = "include")
        : i.crossOrigin === "anonymous"
        ? (l.credentials = "omit")
        : (l.credentials = "same-origin"),
      l
    );
  }
  function r(i) {
    if (i.ep) return;
    i.ep = !0;
    const l = n(i);
    fetch(i.href, l);
  }
})();
function bd(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var ou = { exports: {} },
  Di = {},
  au = { exports: {} },
  R = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var xr = Symbol.for("react.element"),
  Qd = Symbol.for("react.portal"),
  Xd = Symbol.for("react.fragment"),
  Kd = Symbol.for("react.strict_mode"),
  qd = Symbol.for("react.profiler"),
  Jd = Symbol.for("react.provider"),
  Zd = Symbol.for("react.context"),
  $d = Symbol.for("react.forward_ref"),
  ef = Symbol.for("react.suspense"),
  tf = Symbol.for("react.memo"),
  nf = Symbol.for("react.lazy"),
  Oo = Symbol.iterator;
function rf(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Oo && e[Oo]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var uu = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  cu = Object.assign,
  du = {};
function Nn(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = du),
    (this.updater = n || uu);
}
Nn.prototype.isReactComponent = {};
Nn.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
Nn.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function fu() {}
fu.prototype = Nn.prototype;
function zs(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = du),
    (this.updater = n || uu);
}
var Os = (zs.prototype = new fu());
Os.constructor = zs;
cu(Os, Nn.prototype);
Os.isPureReactComponent = !0;
var Do = Array.isArray,
  pu = Object.prototype.hasOwnProperty,
  Ds = { current: null },
  mu = { key: !0, ref: !0, __self: !0, __source: !0 };
function hu(e, t, n) {
  var r,
    i = {},
    l = null,
    s = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (s = t.ref),
    t.key !== void 0 && (l = "" + t.key),
    t))
      pu.call(t, r) && !mu.hasOwnProperty(r) && (i[r] = t[r]);
  var a = arguments.length - 2;
  if (a === 1) i.children = n;
  else if (1 < a) {
    for (var o = Array(a), u = 0; u < a; u++) o[u] = arguments[u + 2];
    i.children = o;
  }
  if (e && e.defaultProps)
    for (r in ((a = e.defaultProps), a)) i[r] === void 0 && (i[r] = a[r]);
  return {
    $$typeof: xr,
    type: e,
    key: l,
    ref: s,
    props: i,
    _owner: Ds.current,
  };
}
function lf(e, t) {
  return {
    $$typeof: xr,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function Rs(e) {
  return typeof e == "object" && e !== null && e.$$typeof === xr;
}
function sf(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var Ro = /\/+/g;
function tl(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? sf("" + e.key)
    : t.toString(36);
}
function Qr(e, t, n, r, i) {
  var l = typeof e;
  (l === "undefined" || l === "boolean") && (e = null);
  var s = !1;
  if (e === null) s = !0;
  else
    switch (l) {
      case "string":
      case "number":
        s = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case xr:
          case Qd:
            s = !0;
        }
    }
  if (s)
    return (
      (s = e),
      (i = i(s)),
      (e = r === "" ? "." + tl(s, 0) : r),
      Do(i)
        ? ((n = ""),
          e != null && (n = e.replace(Ro, "$&/") + "/"),
          Qr(i, t, n, "", function (u) {
            return u;
          }))
        : i != null &&
          (Rs(i) &&
            (i = lf(
              i,
              n +
                (!i.key || (s && s.key === i.key)
                  ? ""
                  : ("" + i.key).replace(Ro, "$&/") + "/") +
                e
            )),
          t.push(i)),
      1
    );
  if (((s = 0), (r = r === "" ? "." : r + ":"), Do(e)))
    for (var a = 0; a < e.length; a++) {
      l = e[a];
      var o = r + tl(l, a);
      s += Qr(l, t, n, o, i);
    }
  else if (((o = rf(e)), typeof o == "function"))
    for (e = o.call(e), a = 0; !(l = e.next()).done; )
      (l = l.value), (o = r + tl(l, a++)), (s += Qr(l, t, n, o, i));
  else if (l === "object")
    throw (
      ((t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead."
      ))
    );
  return s;
}
function jr(e, t, n) {
  if (e == null) return e;
  var r = [],
    i = 0;
  return (
    Qr(e, r, "", "", function (l) {
      return t.call(n, l, i++);
    }),
    r
  );
}
function of(e) {
  if (e._status === -1) {
    var t = e._result;
    (t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        }
      ),
      e._status === -1 && ((e._status = 0), (e._result = t));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var he = { current: null },
  Xr = { transition: null },
  af = {
    ReactCurrentDispatcher: he,
    ReactCurrentBatchConfig: Xr,
    ReactCurrentOwner: Ds,
  };
function vu() {
  throw Error("act(...) is not supported in production builds of React.");
}
R.Children = {
  map: jr,
  forEach: function (e, t, n) {
    jr(
      e,
      function () {
        t.apply(this, arguments);
      },
      n
    );
  },
  count: function (e) {
    var t = 0;
    return (
      jr(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      jr(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!Rs(e))
      throw Error(
        "React.Children.only expected to receive a single React element child."
      );
    return e;
  },
};
R.Component = Nn;
R.Fragment = Xd;
R.Profiler = qd;
R.PureComponent = zs;
R.StrictMode = Kd;
R.Suspense = ef;
R.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = af;
R.act = vu;
R.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        "."
    );
  var r = cu({}, e.props),
    i = e.key,
    l = e.ref,
    s = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((l = t.ref), (s = Ds.current)),
      t.key !== void 0 && (i = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var a = e.type.defaultProps;
    for (o in t)
      pu.call(t, o) &&
        !mu.hasOwnProperty(o) &&
        (r[o] = t[o] === void 0 && a !== void 0 ? a[o] : t[o]);
  }
  var o = arguments.length - 2;
  if (o === 1) r.children = n;
  else if (1 < o) {
    a = Array(o);
    for (var u = 0; u < o; u++) a[u] = arguments[u + 2];
    r.children = a;
  }
  return { $$typeof: xr, type: e.type, key: i, ref: l, props: r, _owner: s };
};
R.createContext = function (e) {
  return (
    (e = {
      $$typeof: Zd,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: Jd, _context: e }),
    (e.Consumer = e)
  );
};
R.createElement = hu;
R.createFactory = function (e) {
  var t = hu.bind(null, e);
  return (t.type = e), t;
};
R.createRef = function () {
  return { current: null };
};
R.forwardRef = function (e) {
  return { $$typeof: $d, render: e };
};
R.isValidElement = Rs;
R.lazy = function (e) {
  return { $$typeof: nf, _payload: { _status: -1, _result: e }, _init: of };
};
R.memo = function (e, t) {
  return { $$typeof: tf, type: e, compare: t === void 0 ? null : t };
};
R.startTransition = function (e) {
  var t = Xr.transition;
  Xr.transition = {};
  try {
    e();
  } finally {
    Xr.transition = t;
  }
};
R.unstable_act = vu;
R.useCallback = function (e, t) {
  return he.current.useCallback(e, t);
};
R.useContext = function (e) {
  return he.current.useContext(e);
};
R.useDebugValue = function () {};
R.useDeferredValue = function (e) {
  return he.current.useDeferredValue(e);
};
R.useEffect = function (e, t) {
  return he.current.useEffect(e, t);
};
R.useId = function () {
  return he.current.useId();
};
R.useImperativeHandle = function (e, t, n) {
  return he.current.useImperativeHandle(e, t, n);
};
R.useInsertionEffect = function (e, t) {
  return he.current.useInsertionEffect(e, t);
};
R.useLayoutEffect = function (e, t) {
  return he.current.useLayoutEffect(e, t);
};
R.useMemo = function (e, t) {
  return he.current.useMemo(e, t);
};
R.useReducer = function (e, t, n) {
  return he.current.useReducer(e, t, n);
};
R.useRef = function (e) {
  return he.current.useRef(e);
};
R.useState = function (e) {
  return he.current.useState(e);
};
R.useSyncExternalStore = function (e, t, n) {
  return he.current.useSyncExternalStore(e, t, n);
};
R.useTransition = function () {
  return he.current.useTransition();
};
R.version = "18.3.1";
au.exports = R;
var C = au.exports;
const Z = bd(C),
  uf = Yd({ __proto__: null, default: Z }, [C]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var cf = C,
  df = Symbol.for("react.element"),
  ff = Symbol.for("react.fragment"),
  pf = Object.prototype.hasOwnProperty,
  mf = cf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  hf = { key: !0, ref: !0, __self: !0, __source: !0 };
function gu(e, t, n) {
  var r,
    i = {},
    l = null,
    s = null;
  n !== void 0 && (l = "" + n),
    t.key !== void 0 && (l = "" + t.key),
    t.ref !== void 0 && (s = t.ref);
  for (r in t) pf.call(t, r) && !hf.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps)
    for (r in ((t = e.defaultProps), t)) i[r] === void 0 && (i[r] = t[r]);
  return {
    $$typeof: df,
    type: e,
    key: l,
    ref: s,
    props: i,
    _owner: mf.current,
  };
}
Di.Fragment = ff;
Di.jsx = gu;
Di.jsxs = gu;
ou.exports = Di;
var c = ou.exports,
  yu = { exports: {} },
  Ae = {},
  wu = { exports: {} },
  xu = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(A, _) {
    var O = A.length;
    A.push(_);
    e: for (; 0 < O; ) {
      var Y = (O - 1) >>> 1,
        J = A[Y];
      if (0 < i(J, _)) (A[Y] = _), (A[O] = J), (O = Y);
      else break e;
    }
  }
  function n(A) {
    return A.length === 0 ? null : A[0];
  }
  function r(A) {
    if (A.length === 0) return null;
    var _ = A[0],
      O = A.pop();
    if (O !== _) {
      A[0] = O;
      e: for (var Y = 0, J = A.length, Nr = J >>> 1; Y < Nr; ) {
        var _t = 2 * (Y + 1) - 1,
          el = A[_t],
          zt = _t + 1,
          kr = A[zt];
        if (0 > i(el, O))
          zt < J && 0 > i(kr, el)
            ? ((A[Y] = kr), (A[zt] = O), (Y = zt))
            : ((A[Y] = el), (A[_t] = O), (Y = _t));
        else if (zt < J && 0 > i(kr, O)) (A[Y] = kr), (A[zt] = O), (Y = zt);
        else break e;
      }
    }
    return _;
  }
  function i(A, _) {
    var O = A.sortIndex - _.sortIndex;
    return O !== 0 ? O : A.id - _.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var l = performance;
    e.unstable_now = function () {
      return l.now();
    };
  } else {
    var s = Date,
      a = s.now();
    e.unstable_now = function () {
      return s.now() - a;
    };
  }
  var o = [],
    u = [],
    d = 1,
    f = null,
    m = 3,
    g = !1,
    y = !1,
    w = !1,
    E = typeof setTimeout == "function" ? setTimeout : null,
    p = typeof clearTimeout == "function" ? clearTimeout : null,
    h = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function v(A) {
    for (var _ = n(u); _ !== null; ) {
      if (_.callback === null) r(u);
      else if (_.startTime <= A)
        r(u), (_.sortIndex = _.expirationTime), t(o, _);
      else break;
      _ = n(u);
    }
  }
  function x(A) {
    if (((w = !1), v(A), !y))
      if (n(o) !== null) (y = !0), ge(S);
      else {
        var _ = n(u);
        _ !== null && It(x, _.startTime - A);
      }
  }
  function S(A, _) {
    (y = !1), w && ((w = !1), p(k), (k = -1)), (g = !0);
    var O = m;
    try {
      for (
        v(_), f = n(o);
        f !== null && (!(f.expirationTime > _) || (A && !I()));

      ) {
        var Y = f.callback;
        if (typeof Y == "function") {
          (f.callback = null), (m = f.priorityLevel);
          var J = Y(f.expirationTime <= _);
          (_ = e.unstable_now()),
            typeof J == "function" ? (f.callback = J) : f === n(o) && r(o),
            v(_);
        } else r(o);
        f = n(o);
      }
      if (f !== null) var Nr = !0;
      else {
        var _t = n(u);
        _t !== null && It(x, _t.startTime - _), (Nr = !1);
      }
      return Nr;
    } finally {
      (f = null), (m = O), (g = !1);
    }
  }
  var T = !1,
    j = null,
    k = -1,
    L = 5,
    P = -1;
  function I() {
    return !(e.unstable_now() - P < L);
  }
  function D() {
    if (j !== null) {
      var A = e.unstable_now();
      P = A;
      var _ = !0;
      try {
        _ = j(!0, A);
      } finally {
        _ ? z() : ((T = !1), (j = null));
      }
    } else T = !1;
  }
  var z;
  if (typeof h == "function")
    z = function () {
      h(D);
    };
  else if (typeof MessageChannel < "u") {
    var V = new MessageChannel(),
      te = V.port2;
    (V.port1.onmessage = D),
      (z = function () {
        te.postMessage(null);
      });
  } else
    z = function () {
      E(D, 0);
    };
  function ge(A) {
    (j = A), T || ((T = !0), z());
  }
  function It(A, _) {
    k = E(function () {
      A(e.unstable_now());
    }, _);
  }
  (e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (A) {
      A.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      y || g || ((y = !0), ge(S));
    }),
    (e.unstable_forceFrameRate = function (A) {
      0 > A || 125 < A
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
          )
        : (L = 0 < A ? Math.floor(1e3 / A) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return m;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(o);
    }),
    (e.unstable_next = function (A) {
      switch (m) {
        case 1:
        case 2:
        case 3:
          var _ = 3;
          break;
        default:
          _ = m;
      }
      var O = m;
      m = _;
      try {
        return A();
      } finally {
        m = O;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (A, _) {
      switch (A) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          A = 3;
      }
      var O = m;
      m = A;
      try {
        return _();
      } finally {
        m = O;
      }
    }),
    (e.unstable_scheduleCallback = function (A, _, O) {
      var Y = e.unstable_now();
      switch (
        (typeof O == "object" && O !== null
          ? ((O = O.delay), (O = typeof O == "number" && 0 < O ? Y + O : Y))
          : (O = Y),
        A)
      ) {
        case 1:
          var J = -1;
          break;
        case 2:
          J = 250;
          break;
        case 5:
          J = 1073741823;
          break;
        case 4:
          J = 1e4;
          break;
        default:
          J = 5e3;
      }
      return (
        (J = O + J),
        (A = {
          id: d++,
          callback: _,
          priorityLevel: A,
          startTime: O,
          expirationTime: J,
          sortIndex: -1,
        }),
        O > Y
          ? ((A.sortIndex = O),
            t(u, A),
            n(o) === null &&
              A === n(u) &&
              (w ? (p(k), (k = -1)) : (w = !0), It(x, O - Y)))
          : ((A.sortIndex = J), t(o, A), y || g || ((y = !0), ge(S))),
        A
      );
    }),
    (e.unstable_shouldYield = I),
    (e.unstable_wrapCallback = function (A) {
      var _ = m;
      return function () {
        var O = m;
        m = _;
        try {
          return A.apply(this, arguments);
        } finally {
          m = O;
        }
      };
    });
})(xu);
wu.exports = xu;
var vf = wu.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var gf = C,
  je = vf;
function N(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var Su = new Set(),
  tr = {};
function Xt(e, t) {
  wn(e, t), wn(e + "Capture", t);
}
function wn(e, t) {
  for (tr[e] = t, e = 0; e < t.length; e++) Su.add(t[e]);
}
var rt = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  Ol = Object.prototype.hasOwnProperty,
  yf =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  Bo = {},
  Fo = {};
function wf(e) {
  return Ol.call(Fo, e)
    ? !0
    : Ol.call(Bo, e)
    ? !1
    : yf.test(e)
    ? (Fo[e] = !0)
    : ((Bo[e] = !0), !1);
}
function xf(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
        ? !n.acceptsBooleans
        : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function Sf(e, t, n, r) {
  if (t === null || typeof t > "u" || xf(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function ve(e, t, n, r, i, l, s) {
  (this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = i),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = l),
    (this.removeEmptyString = s);
}
var ae = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    ae[e] = new ve(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  ae[t] = new ve(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  ae[e] = new ve(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  ae[e] = new ve(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    ae[e] = new ve(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  ae[e] = new ve(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  ae[e] = new ve(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  ae[e] = new ve(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  ae[e] = new ve(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Bs = /[\-:]([a-z])/g;
function Fs(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Bs, Fs);
    ae[t] = new ve(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Bs, Fs);
    ae[t] = new ve(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(Bs, Fs);
  ae[t] = new ve(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  ae[e] = new ve(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ae.xlinkHref = new ve(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1
);
["src", "href", "action", "formAction"].forEach(function (e) {
  ae[e] = new ve(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Vs(e, t, n, r) {
  var i = ae.hasOwnProperty(t) ? ae[t] : null;
  (i !== null
    ? i.type !== 0
    : r ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (Sf(t, n, i, r) && (n = null),
    r || i === null
      ? wf(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : i.mustUseProperty
      ? (e[i.propertyName] = n === null ? (i.type === 3 ? !1 : "") : n)
      : ((t = i.attributeName),
        (r = i.attributeNamespace),
        n === null
          ? e.removeAttribute(t)
          : ((i = i.type),
            (n = i === 3 || (i === 4 && n === !0) ? "" : "" + n),
            r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var ot = gf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  Ar = Symbol.for("react.element"),
  $t = Symbol.for("react.portal"),
  en = Symbol.for("react.fragment"),
  Hs = Symbol.for("react.strict_mode"),
  Dl = Symbol.for("react.profiler"),
  Eu = Symbol.for("react.provider"),
  Cu = Symbol.for("react.context"),
  Gs = Symbol.for("react.forward_ref"),
  Rl = Symbol.for("react.suspense"),
  Bl = Symbol.for("react.suspense_list"),
  Us = Symbol.for("react.memo"),
  ct = Symbol.for("react.lazy"),
  Tu = Symbol.for("react.offscreen"),
  Vo = Symbol.iterator;
function _n(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Vo && e[Vo]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var X = Object.assign,
  nl;
function Hn(e) {
  if (nl === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      nl = (t && t[1]) || "";
    }
  return (
    `
` +
    nl +
    e
  );
}
var rl = !1;
function il(e, t) {
  if (!e || rl) return "";
  rl = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (u) {
          var r = u;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (u) {
          r = u;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      e();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (
        var i = u.stack.split(`
`),
          l = r.stack.split(`
`),
          s = i.length - 1,
          a = l.length - 1;
        1 <= s && 0 <= a && i[s] !== l[a];

      )
        a--;
      for (; 1 <= s && 0 <= a; s--, a--)
        if (i[s] !== l[a]) {
          if (s !== 1 || a !== 1)
            do
              if ((s--, a--, 0 > a || i[s] !== l[a])) {
                var o =
                  `
` + i[s].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    o.includes("<anonymous>") &&
                    (o = o.replace("<anonymous>", e.displayName)),
                  o
                );
              }
            while (1 <= s && 0 <= a);
          break;
        }
    }
  } finally {
    (rl = !1), (Error.prepareStackTrace = n);
  }
  return (e = e ? e.displayName || e.name : "") ? Hn(e) : "";
}
function Ef(e) {
  switch (e.tag) {
    case 5:
      return Hn(e.type);
    case 16:
      return Hn("Lazy");
    case 13:
      return Hn("Suspense");
    case 19:
      return Hn("SuspenseList");
    case 0:
    case 2:
    case 15:
      return (e = il(e.type, !1)), e;
    case 11:
      return (e = il(e.type.render, !1)), e;
    case 1:
      return (e = il(e.type, !0)), e;
    default:
      return "";
  }
}
function Fl(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case en:
      return "Fragment";
    case $t:
      return "Portal";
    case Dl:
      return "Profiler";
    case Hs:
      return "StrictMode";
    case Rl:
      return "Suspense";
    case Bl:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case Cu:
        return (e.displayName || "Context") + ".Consumer";
      case Eu:
        return (e._context.displayName || "Context") + ".Provider";
      case Gs:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case Us:
        return (
          (t = e.displayName || null), t !== null ? t : Fl(e.type) || "Memo"
        );
      case ct:
        (t = e._payload), (e = e._init);
        try {
          return Fl(e(t));
        } catch {}
    }
  return null;
}
function Cf(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Fl(t);
    case 8:
      return t === Hs ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function kt(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function Pu(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function Tf(e) {
  var t = Pu(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var i = n.get,
      l = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return i.call(this);
        },
        set: function (s) {
          (r = "" + s), l.call(this, s);
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (s) {
          r = "" + s;
        },
        stopTracking: function () {
          (e._valueTracker = null), delete e[t];
        },
      }
    );
  }
}
function Lr(e) {
  e._valueTracker || (e._valueTracker = Tf(e));
}
function Nu(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = "";
  return (
    e && (r = Pu(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function oi(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Vl(e, t) {
  var n = t.checked;
  return X({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function Ho(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  (n = kt(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    });
}
function ku(e, t) {
  (t = t.checked), t != null && Vs(e, "checked", t, !1);
}
function Hl(e, t) {
  ku(e, t);
  var n = kt(t.value),
    r = t.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value")
    ? Gl(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && Gl(e, t.type, kt(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked);
}
function Go(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (
      !(
        (r !== "submit" && r !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    (t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t);
  }
  (n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n);
}
function Gl(e, t, n) {
  (t !== "number" || oi(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Gn = Array.isArray;
function fn(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
    for (n = 0; n < e.length; n++)
      (i = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== i && (e[n].selected = i),
        i && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + kt(n), t = null, i = 0; i < e.length; i++) {
      if (e[i].value === n) {
        (e[i].selected = !0), r && (e[i].defaultSelected = !0);
        return;
      }
      t !== null || e[i].disabled || (t = e[i]);
    }
    t !== null && (t.selected = !0);
  }
}
function Ul(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(N(91));
  return X({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function Uo(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(N(92));
      if (Gn(n)) {
        if (1 < n.length) throw Error(N(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), (n = t);
  }
  e._wrapperState = { initialValue: kt(n) };
}
function ju(e, t) {
  var n = kt(t.value),
    r = kt(t.defaultValue);
  n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r);
}
function Wo(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Au(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Wl(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? Au(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
    ? "http://www.w3.org/1999/xhtml"
    : e;
}
var Mr,
  Lu = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, i) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, i);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        Mr = Mr || document.createElement("div"),
          Mr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = Mr.firstChild;
        e.firstChild;

      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function nr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Yn = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  Pf = ["Webkit", "ms", "Moz", "O"];
Object.keys(Yn).forEach(function (e) {
  Pf.forEach(function (t) {
    (t = t + e.charAt(0).toUpperCase() + e.substring(1)), (Yn[t] = Yn[e]);
  });
});
function Mu(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (Yn.hasOwnProperty(e) && Yn[e])
    ? ("" + t).trim()
    : t + "px";
}
function Iu(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        i = Mu(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : (e[n] = i);
    }
}
var Nf = X(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  }
);
function Yl(e, t) {
  if (t) {
    if (Nf[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(N(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(N(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(N(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(N(62));
  }
}
function bl(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var Ql = null;
function Ws(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var Xl = null,
  pn = null,
  mn = null;
function Yo(e) {
  if ((e = Cr(e))) {
    if (typeof Xl != "function") throw Error(N(280));
    var t = e.stateNode;
    t && ((t = Hi(t)), Xl(e.stateNode, e.type, t));
  }
}
function _u(e) {
  pn ? (mn ? mn.push(e) : (mn = [e])) : (pn = e);
}
function zu() {
  if (pn) {
    var e = pn,
      t = mn;
    if (((mn = pn = null), Yo(e), t)) for (e = 0; e < t.length; e++) Yo(t[e]);
  }
}
function Ou(e, t) {
  return e(t);
}
function Du() {}
var ll = !1;
function Ru(e, t, n) {
  if (ll) return e(t, n);
  ll = !0;
  try {
    return Ou(e, t, n);
  } finally {
    (ll = !1), (pn !== null || mn !== null) && (Du(), zu());
  }
}
function rr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Hi(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (r = !r.disabled) ||
        ((e = e.type),
        (r = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !r);
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(N(231, t, typeof n));
  return n;
}
var Kl = !1;
if (rt)
  try {
    var zn = {};
    Object.defineProperty(zn, "passive", {
      get: function () {
        Kl = !0;
      },
    }),
      window.addEventListener("test", zn, zn),
      window.removeEventListener("test", zn, zn);
  } catch {
    Kl = !1;
  }
function kf(e, t, n, r, i, l, s, a, o) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (d) {
    this.onError(d);
  }
}
var bn = !1,
  ai = null,
  ui = !1,
  ql = null,
  jf = {
    onError: function (e) {
      (bn = !0), (ai = e);
    },
  };
function Af(e, t, n, r, i, l, s, a, o) {
  (bn = !1), (ai = null), kf.apply(jf, arguments);
}
function Lf(e, t, n, r, i, l, s, a, o) {
  if ((Af.apply(this, arguments), bn)) {
    if (bn) {
      var u = ai;
      (bn = !1), (ai = null);
    } else throw Error(N(198));
    ui || ((ui = !0), (ql = u));
  }
}
function Kt(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do (t = e), t.flags & 4098 && (n = t.return), (e = t.return);
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function Bu(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function bo(e) {
  if (Kt(e) !== e) throw Error(N(188));
}
function Mf(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = Kt(e)), t === null)) throw Error(N(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var i = n.return;
    if (i === null) break;
    var l = i.alternate;
    if (l === null) {
      if (((r = i.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (i.child === l.child) {
      for (l = i.child; l; ) {
        if (l === n) return bo(i), e;
        if (l === r) return bo(i), t;
        l = l.sibling;
      }
      throw Error(N(188));
    }
    if (n.return !== r.return) (n = i), (r = l);
    else {
      for (var s = !1, a = i.child; a; ) {
        if (a === n) {
          (s = !0), (n = i), (r = l);
          break;
        }
        if (a === r) {
          (s = !0), (r = i), (n = l);
          break;
        }
        a = a.sibling;
      }
      if (!s) {
        for (a = l.child; a; ) {
          if (a === n) {
            (s = !0), (n = l), (r = i);
            break;
          }
          if (a === r) {
            (s = !0), (r = l), (n = i);
            break;
          }
          a = a.sibling;
        }
        if (!s) throw Error(N(189));
      }
    }
    if (n.alternate !== r) throw Error(N(190));
  }
  if (n.tag !== 3) throw Error(N(188));
  return n.stateNode.current === n ? e : t;
}
function Fu(e) {
  return (e = Mf(e)), e !== null ? Vu(e) : null;
}
function Vu(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Vu(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Hu = je.unstable_scheduleCallback,
  Qo = je.unstable_cancelCallback,
  If = je.unstable_shouldYield,
  _f = je.unstable_requestPaint,
  q = je.unstable_now,
  zf = je.unstable_getCurrentPriorityLevel,
  Ys = je.unstable_ImmediatePriority,
  Gu = je.unstable_UserBlockingPriority,
  ci = je.unstable_NormalPriority,
  Of = je.unstable_LowPriority,
  Uu = je.unstable_IdlePriority,
  Ri = null,
  Xe = null;
function Df(e) {
  if (Xe && typeof Xe.onCommitFiberRoot == "function")
    try {
      Xe.onCommitFiberRoot(Ri, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var Ge = Math.clz32 ? Math.clz32 : Ff,
  Rf = Math.log,
  Bf = Math.LN2;
function Ff(e) {
  return (e >>>= 0), e === 0 ? 32 : (31 - ((Rf(e) / Bf) | 0)) | 0;
}
var Ir = 64,
  _r = 4194304;
function Un(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function di(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    i = e.suspendedLanes,
    l = e.pingedLanes,
    s = n & 268435455;
  if (s !== 0) {
    var a = s & ~i;
    a !== 0 ? (r = Un(a)) : ((l &= s), l !== 0 && (r = Un(l)));
  } else (s = n & ~i), s !== 0 ? (r = Un(s)) : l !== 0 && (r = Un(l));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & i) &&
    ((i = r & -r), (l = t & -t), i >= l || (i === 16 && (l & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t; )
      (n = 31 - Ge(t)), (i = 1 << n), (r |= e[n]), (t &= ~i);
  return r;
}
function Vf(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function Hf(e, t) {
  for (
    var n = e.suspendedLanes,
      r = e.pingedLanes,
      i = e.expirationTimes,
      l = e.pendingLanes;
    0 < l;

  ) {
    var s = 31 - Ge(l),
      a = 1 << s,
      o = i[s];
    o === -1
      ? (!(a & n) || a & r) && (i[s] = Vf(a, t))
      : o <= t && (e.expiredLanes |= a),
      (l &= ~a);
  }
}
function Jl(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function Wu() {
  var e = Ir;
  return (Ir <<= 1), !(Ir & 4194240) && (Ir = 64), e;
}
function sl(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Sr(e, t, n) {
  (e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - Ge(t)),
    (e[t] = n);
}
function Gf(e, t) {
  var n = e.pendingLanes & ~t;
  (e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements);
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var i = 31 - Ge(n),
      l = 1 << i;
    (t[i] = 0), (r[i] = -1), (e[i] = -1), (n &= ~l);
  }
}
function bs(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var r = 31 - Ge(n),
      i = 1 << r;
    (i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i);
  }
}
var F = 0;
function Yu(e) {
  return (e &= -e), 1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1;
}
var bu,
  Qs,
  Qu,
  Xu,
  Ku,
  Zl = !1,
  zr = [],
  yt = null,
  wt = null,
  xt = null,
  ir = new Map(),
  lr = new Map(),
  ft = [],
  Uf =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " "
    );
function Xo(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      yt = null;
      break;
    case "dragenter":
    case "dragleave":
      wt = null;
      break;
    case "mouseover":
    case "mouseout":
      xt = null;
      break;
    case "pointerover":
    case "pointerout":
      ir.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      lr.delete(t.pointerId);
  }
}
function On(e, t, n, r, i, l) {
  return e === null || e.nativeEvent !== l
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: l,
        targetContainers: [i],
      }),
      t !== null && ((t = Cr(t)), t !== null && Qs(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      i !== null && t.indexOf(i) === -1 && t.push(i),
      e);
}
function Wf(e, t, n, r, i) {
  switch (t) {
    case "focusin":
      return (yt = On(yt, e, t, n, r, i)), !0;
    case "dragenter":
      return (wt = On(wt, e, t, n, r, i)), !0;
    case "mouseover":
      return (xt = On(xt, e, t, n, r, i)), !0;
    case "pointerover":
      var l = i.pointerId;
      return ir.set(l, On(ir.get(l) || null, e, t, n, r, i)), !0;
    case "gotpointercapture":
      return (
        (l = i.pointerId), lr.set(l, On(lr.get(l) || null, e, t, n, r, i)), !0
      );
  }
  return !1;
}
function qu(e) {
  var t = Rt(e.target);
  if (t !== null) {
    var n = Kt(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = Bu(n)), t !== null)) {
          (e.blockedOn = t),
            Ku(e.priority, function () {
              Qu(n);
            });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Kr(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = $l(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      (Ql = r), n.target.dispatchEvent(r), (Ql = null);
    } else return (t = Cr(n)), t !== null && Qs(t), (e.blockedOn = n), !1;
    t.shift();
  }
  return !0;
}
function Ko(e, t, n) {
  Kr(e) && n.delete(t);
}
function Yf() {
  (Zl = !1),
    yt !== null && Kr(yt) && (yt = null),
    wt !== null && Kr(wt) && (wt = null),
    xt !== null && Kr(xt) && (xt = null),
    ir.forEach(Ko),
    lr.forEach(Ko);
}
function Dn(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    Zl ||
      ((Zl = !0),
      je.unstable_scheduleCallback(je.unstable_NormalPriority, Yf)));
}
function sr(e) {
  function t(i) {
    return Dn(i, e);
  }
  if (0 < zr.length) {
    Dn(zr[0], e);
    for (var n = 1; n < zr.length; n++) {
      var r = zr[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    yt !== null && Dn(yt, e),
      wt !== null && Dn(wt, e),
      xt !== null && Dn(xt, e),
      ir.forEach(t),
      lr.forEach(t),
      n = 0;
    n < ft.length;
    n++
  )
    (r = ft[n]), r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < ft.length && ((n = ft[0]), n.blockedOn === null); )
    qu(n), n.blockedOn === null && ft.shift();
}
var hn = ot.ReactCurrentBatchConfig,
  fi = !0;
function bf(e, t, n, r) {
  var i = F,
    l = hn.transition;
  hn.transition = null;
  try {
    (F = 1), Xs(e, t, n, r);
  } finally {
    (F = i), (hn.transition = l);
  }
}
function Qf(e, t, n, r) {
  var i = F,
    l = hn.transition;
  hn.transition = null;
  try {
    (F = 4), Xs(e, t, n, r);
  } finally {
    (F = i), (hn.transition = l);
  }
}
function Xs(e, t, n, r) {
  if (fi) {
    var i = $l(e, t, n, r);
    if (i === null) vl(e, t, r, pi, n), Xo(e, r);
    else if (Wf(i, e, t, n, r)) r.stopPropagation();
    else if ((Xo(e, r), t & 4 && -1 < Uf.indexOf(e))) {
      for (; i !== null; ) {
        var l = Cr(i);
        if (
          (l !== null && bu(l),
          (l = $l(e, t, n, r)),
          l === null && vl(e, t, r, pi, n),
          l === i)
        )
          break;
        i = l;
      }
      i !== null && r.stopPropagation();
    } else vl(e, t, r, null, n);
  }
}
var pi = null;
function $l(e, t, n, r) {
  if (((pi = null), (e = Ws(r)), (e = Rt(e)), e !== null))
    if (((t = Kt(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = Bu(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return (pi = e), null;
}
function Ju(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (zf()) {
        case Ys:
          return 1;
        case Gu:
          return 4;
        case ci:
        case Of:
          return 16;
        case Uu:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var mt = null,
  Ks = null,
  qr = null;
function Zu() {
  if (qr) return qr;
  var e,
    t = Ks,
    n = t.length,
    r,
    i = "value" in mt ? mt.value : mt.textContent,
    l = i.length;
  for (e = 0; e < n && t[e] === i[e]; e++);
  var s = n - e;
  for (r = 1; r <= s && t[n - r] === i[l - r]; r++);
  return (qr = i.slice(e, 1 < r ? 1 - r : void 0));
}
function Jr(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function Or() {
  return !0;
}
function qo() {
  return !1;
}
function Le(e) {
  function t(n, r, i, l, s) {
    (this._reactName = n),
      (this._targetInst = i),
      (this.type = r),
      (this.nativeEvent = l),
      (this.target = s),
      (this.currentTarget = null);
    for (var a in e)
      e.hasOwnProperty(a) && ((n = e[a]), (this[a] = n ? n(l) : l[a]));
    return (
      (this.isDefaultPrevented = (
        l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1
      )
        ? Or
        : qo),
      (this.isPropagationStopped = qo),
      this
    );
  }
  return (
    X(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = Or));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = Or));
      },
      persist: function () {},
      isPersistent: Or,
    }),
    t
  );
}
var kn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  qs = Le(kn),
  Er = X({}, kn, { view: 0, detail: 0 }),
  Xf = Le(Er),
  ol,
  al,
  Rn,
  Bi = X({}, Er, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Js,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== Rn &&
            (Rn && e.type === "mousemove"
              ? ((ol = e.screenX - Rn.screenX), (al = e.screenY - Rn.screenY))
              : (al = ol = 0),
            (Rn = e)),
          ol);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : al;
    },
  }),
  Jo = Le(Bi),
  Kf = X({}, Bi, { dataTransfer: 0 }),
  qf = Le(Kf),
  Jf = X({}, Er, { relatedTarget: 0 }),
  ul = Le(Jf),
  Zf = X({}, kn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  $f = Le(Zf),
  ep = X({}, kn, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  tp = Le(ep),
  np = X({}, kn, { data: 0 }),
  Zo = Le(np),
  rp = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified",
  },
  ip = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta",
  },
  lp = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function sp(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = lp[e]) ? !!t[e] : !1;
}
function Js() {
  return sp;
}
var op = X({}, Er, {
    key: function (e) {
      if (e.key) {
        var t = rp[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = Jr(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
        ? ip[e.keyCode] || "Unidentified"
        : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Js,
    charCode: function (e) {
      return e.type === "keypress" ? Jr(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? Jr(e)
        : e.type === "keydown" || e.type === "keyup"
        ? e.keyCode
        : 0;
    },
  }),
  ap = Le(op),
  up = X({}, Bi, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  $o = Le(up),
  cp = X({}, Er, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Js,
  }),
  dp = Le(cp),
  fp = X({}, kn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  pp = Le(fp),
  mp = X({}, Bi, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
        ? -e.wheelDeltaY
        : "wheelDelta" in e
        ? -e.wheelDelta
        : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  hp = Le(mp),
  vp = [9, 13, 27, 32],
  Zs = rt && "CompositionEvent" in window,
  Qn = null;
rt && "documentMode" in document && (Qn = document.documentMode);
var gp = rt && "TextEvent" in window && !Qn,
  $u = rt && (!Zs || (Qn && 8 < Qn && 11 >= Qn)),
  ea = " ",
  ta = !1;
function ec(e, t) {
  switch (e) {
    case "keyup":
      return vp.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function tc(e) {
  return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
}
var tn = !1;
function yp(e, t) {
  switch (e) {
    case "compositionend":
      return tc(t);
    case "keypress":
      return t.which !== 32 ? null : ((ta = !0), ea);
    case "textInput":
      return (e = t.data), e === ea && ta ? null : e;
    default:
      return null;
  }
}
function wp(e, t) {
  if (tn)
    return e === "compositionend" || (!Zs && ec(e, t))
      ? ((e = Zu()), (qr = Ks = mt = null), (tn = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return $u && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var xp = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function na(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!xp[e.type] : t === "textarea";
}
function nc(e, t, n, r) {
  _u(r),
    (t = mi(t, "onChange")),
    0 < t.length &&
      ((n = new qs("onChange", "change", null, n, r)),
      e.push({ event: n, listeners: t }));
}
var Xn = null,
  or = null;
function Sp(e) {
  pc(e, 0);
}
function Fi(e) {
  var t = ln(e);
  if (Nu(t)) return e;
}
function Ep(e, t) {
  if (e === "change") return t;
}
var rc = !1;
if (rt) {
  var cl;
  if (rt) {
    var dl = "oninput" in document;
    if (!dl) {
      var ra = document.createElement("div");
      ra.setAttribute("oninput", "return;"),
        (dl = typeof ra.oninput == "function");
    }
    cl = dl;
  } else cl = !1;
  rc = cl && (!document.documentMode || 9 < document.documentMode);
}
function ia() {
  Xn && (Xn.detachEvent("onpropertychange", ic), (or = Xn = null));
}
function ic(e) {
  if (e.propertyName === "value" && Fi(or)) {
    var t = [];
    nc(t, or, e, Ws(e)), Ru(Sp, t);
  }
}
function Cp(e, t, n) {
  e === "focusin"
    ? (ia(), (Xn = t), (or = n), Xn.attachEvent("onpropertychange", ic))
    : e === "focusout" && ia();
}
function Tp(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return Fi(or);
}
function Pp(e, t) {
  if (e === "click") return Fi(t);
}
function Np(e, t) {
  if (e === "input" || e === "change") return Fi(t);
}
function kp(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var We = typeof Object.is == "function" ? Object.is : kp;
function ar(e, t) {
  if (We(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!Ol.call(t, i) || !We(e[i], t[i])) return !1;
  }
  return !0;
}
function la(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function sa(e, t) {
  var n = la(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t))
        return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = la(n);
  }
}
function lc(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
      ? !1
      : t && t.nodeType === 3
      ? lc(e, t.parentNode)
      : "contains" in e
      ? e.contains(t)
      : e.compareDocumentPosition
      ? !!(e.compareDocumentPosition(t) & 16)
      : !1
    : !1;
}
function sc() {
  for (var e = window, t = oi(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = oi(e.document);
  }
  return t;
}
function $s(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function jp(e) {
  var t = sc(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    lc(n.ownerDocument.documentElement, n)
  ) {
    if (r !== null && $s(n)) {
      if (
        ((t = r.start),
        (e = r.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        (n.selectionStart = t), (n.selectionEnd = Math.min(e, n.value.length));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var i = n.textContent.length,
          l = Math.min(r.start, i);
        (r = r.end === void 0 ? l : Math.min(r.end, i)),
          !e.extend && l > r && ((i = r), (r = l), (l = i)),
          (i = sa(n, l));
        var s = sa(n, r);
        i &&
          s &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== i.node ||
            e.anchorOffset !== i.offset ||
            e.focusNode !== s.node ||
            e.focusOffset !== s.offset) &&
          ((t = t.createRange()),
          t.setStart(i.node, i.offset),
          e.removeAllRanges(),
          l > r
            ? (e.addRange(t), e.extend(s.node, s.offset))
            : (t.setEnd(s.node, s.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      (e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top);
  }
}
var Ap = rt && "documentMode" in document && 11 >= document.documentMode,
  nn = null,
  es = null,
  Kn = null,
  ts = !1;
function oa(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  ts ||
    nn == null ||
    nn !== oi(r) ||
    ((r = nn),
    "selectionStart" in r && $s(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    (Kn && ar(Kn, r)) ||
      ((Kn = r),
      (r = mi(es, "onSelect")),
      0 < r.length &&
        ((t = new qs("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: r }),
        (t.target = nn))));
}
function Dr(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var rn = {
    animationend: Dr("Animation", "AnimationEnd"),
    animationiteration: Dr("Animation", "AnimationIteration"),
    animationstart: Dr("Animation", "AnimationStart"),
    transitionend: Dr("Transition", "TransitionEnd"),
  },
  fl = {},
  oc = {};
rt &&
  ((oc = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete rn.animationend.animation,
    delete rn.animationiteration.animation,
    delete rn.animationstart.animation),
  "TransitionEvent" in window || delete rn.transitionend.transition);
function Vi(e) {
  if (fl[e]) return fl[e];
  if (!rn[e]) return e;
  var t = rn[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in oc) return (fl[e] = t[n]);
  return e;
}
var ac = Vi("animationend"),
  uc = Vi("animationiteration"),
  cc = Vi("animationstart"),
  dc = Vi("transitionend"),
  fc = new Map(),
  aa =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
function At(e, t) {
  fc.set(e, t), Xt(t, [e]);
}
for (var pl = 0; pl < aa.length; pl++) {
  var ml = aa[pl],
    Lp = ml.toLowerCase(),
    Mp = ml[0].toUpperCase() + ml.slice(1);
  At(Lp, "on" + Mp);
}
At(ac, "onAnimationEnd");
At(uc, "onAnimationIteration");
At(cc, "onAnimationStart");
At("dblclick", "onDoubleClick");
At("focusin", "onFocus");
At("focusout", "onBlur");
At(dc, "onTransitionEnd");
wn("onMouseEnter", ["mouseout", "mouseover"]);
wn("onMouseLeave", ["mouseout", "mouseover"]);
wn("onPointerEnter", ["pointerout", "pointerover"]);
wn("onPointerLeave", ["pointerout", "pointerover"]);
Xt(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(" ")
);
Xt(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " "
  )
);
Xt("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Xt(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" ")
);
Xt(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" ")
);
Xt(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
);
var Wn =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ),
  Ip = new Set("cancel close invalid load scroll toggle".split(" ").concat(Wn));
function ua(e, t, n) {
  var r = e.type || "unknown-event";
  (e.currentTarget = n), Lf(r, t, void 0, e), (e.currentTarget = null);
}
function pc(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      i = r.event;
    r = r.listeners;
    e: {
      var l = void 0;
      if (t)
        for (var s = r.length - 1; 0 <= s; s--) {
          var a = r[s],
            o = a.instance,
            u = a.currentTarget;
          if (((a = a.listener), o !== l && i.isPropagationStopped())) break e;
          ua(i, a, u), (l = o);
        }
      else
        for (s = 0; s < r.length; s++) {
          if (
            ((a = r[s]),
            (o = a.instance),
            (u = a.currentTarget),
            (a = a.listener),
            o !== l && i.isPropagationStopped())
          )
            break e;
          ua(i, a, u), (l = o);
        }
    }
  }
  if (ui) throw ((e = ql), (ui = !1), (ql = null), e);
}
function G(e, t) {
  var n = t[ss];
  n === void 0 && (n = t[ss] = new Set());
  var r = e + "__bubble";
  n.has(r) || (mc(t, e, 2, !1), n.add(r));
}
function hl(e, t, n) {
  var r = 0;
  t && (r |= 4), mc(n, e, r, t);
}
var Rr = "_reactListening" + Math.random().toString(36).slice(2);
function ur(e) {
  if (!e[Rr]) {
    (e[Rr] = !0),
      Su.forEach(function (n) {
        n !== "selectionchange" && (Ip.has(n) || hl(n, !1, e), hl(n, !0, e));
      });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Rr] || ((t[Rr] = !0), hl("selectionchange", !1, t));
  }
}
function mc(e, t, n, r) {
  switch (Ju(t)) {
    case 1:
      var i = bf;
      break;
    case 4:
      i = Qf;
      break;
    default:
      i = Xs;
  }
  (n = i.bind(null, t, n, e)),
    (i = void 0),
    !Kl ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (i = !0),
    r
      ? i !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: i })
        : e.addEventListener(t, n, !0)
      : i !== void 0
      ? e.addEventListener(t, n, { passive: i })
      : e.addEventListener(t, n, !1);
}
function vl(e, t, n, r, i) {
  var l = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var s = r.tag;
      if (s === 3 || s === 4) {
        var a = r.stateNode.containerInfo;
        if (a === i || (a.nodeType === 8 && a.parentNode === i)) break;
        if (s === 4)
          for (s = r.return; s !== null; ) {
            var o = s.tag;
            if (
              (o === 3 || o === 4) &&
              ((o = s.stateNode.containerInfo),
              o === i || (o.nodeType === 8 && o.parentNode === i))
            )
              return;
            s = s.return;
          }
        for (; a !== null; ) {
          if (((s = Rt(a)), s === null)) return;
          if (((o = s.tag), o === 5 || o === 6)) {
            r = l = s;
            continue e;
          }
          a = a.parentNode;
        }
      }
      r = r.return;
    }
  Ru(function () {
    var u = l,
      d = Ws(n),
      f = [];
    e: {
      var m = fc.get(e);
      if (m !== void 0) {
        var g = qs,
          y = e;
        switch (e) {
          case "keypress":
            if (Jr(n) === 0) break e;
          case "keydown":
          case "keyup":
            g = ap;
            break;
          case "focusin":
            (y = "focus"), (g = ul);
            break;
          case "focusout":
            (y = "blur"), (g = ul);
            break;
          case "beforeblur":
          case "afterblur":
            g = ul;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            g = Jo;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            g = qf;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            g = dp;
            break;
          case ac:
          case uc:
          case cc:
            g = $f;
            break;
          case dc:
            g = pp;
            break;
          case "scroll":
            g = Xf;
            break;
          case "wheel":
            g = hp;
            break;
          case "copy":
          case "cut":
          case "paste":
            g = tp;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            g = $o;
        }
        var w = (t & 4) !== 0,
          E = !w && e === "scroll",
          p = w ? (m !== null ? m + "Capture" : null) : m;
        w = [];
        for (var h = u, v; h !== null; ) {
          v = h;
          var x = v.stateNode;
          if (
            (v.tag === 5 &&
              x !== null &&
              ((v = x),
              p !== null && ((x = rr(h, p)), x != null && w.push(cr(h, x, v)))),
            E)
          )
            break;
          h = h.return;
        }
        0 < w.length &&
          ((m = new g(m, y, null, n, d)), f.push({ event: m, listeners: w }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((m = e === "mouseover" || e === "pointerover"),
          (g = e === "mouseout" || e === "pointerout"),
          m &&
            n !== Ql &&
            (y = n.relatedTarget || n.fromElement) &&
            (Rt(y) || y[it]))
        )
          break e;
        if (
          (g || m) &&
          ((m =
            d.window === d
              ? d
              : (m = d.ownerDocument)
              ? m.defaultView || m.parentWindow
              : window),
          g
            ? ((y = n.relatedTarget || n.toElement),
              (g = u),
              (y = y ? Rt(y) : null),
              y !== null &&
                ((E = Kt(y)), y !== E || (y.tag !== 5 && y.tag !== 6)) &&
                (y = null))
            : ((g = null), (y = u)),
          g !== y)
        ) {
          if (
            ((w = Jo),
            (x = "onMouseLeave"),
            (p = "onMouseEnter"),
            (h = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((w = $o),
              (x = "onPointerLeave"),
              (p = "onPointerEnter"),
              (h = "pointer")),
            (E = g == null ? m : ln(g)),
            (v = y == null ? m : ln(y)),
            (m = new w(x, h + "leave", g, n, d)),
            (m.target = E),
            (m.relatedTarget = v),
            (x = null),
            Rt(d) === u &&
              ((w = new w(p, h + "enter", y, n, d)),
              (w.target = v),
              (w.relatedTarget = E),
              (x = w)),
            (E = x),
            g && y)
          )
            t: {
              for (w = g, p = y, h = 0, v = w; v; v = Zt(v)) h++;
              for (v = 0, x = p; x; x = Zt(x)) v++;
              for (; 0 < h - v; ) (w = Zt(w)), h--;
              for (; 0 < v - h; ) (p = Zt(p)), v--;
              for (; h--; ) {
                if (w === p || (p !== null && w === p.alternate)) break t;
                (w = Zt(w)), (p = Zt(p));
              }
              w = null;
            }
          else w = null;
          g !== null && ca(f, m, g, w, !1),
            y !== null && E !== null && ca(f, E, y, w, !0);
        }
      }
      e: {
        if (
          ((m = u ? ln(u) : window),
          (g = m.nodeName && m.nodeName.toLowerCase()),
          g === "select" || (g === "input" && m.type === "file"))
        )
          var S = Ep;
        else if (na(m))
          if (rc) S = Np;
          else {
            S = Tp;
            var T = Cp;
          }
        else
          (g = m.nodeName) &&
            g.toLowerCase() === "input" &&
            (m.type === "checkbox" || m.type === "radio") &&
            (S = Pp);
        if (S && (S = S(e, u))) {
          nc(f, S, n, d);
          break e;
        }
        T && T(e, m, u),
          e === "focusout" &&
            (T = m._wrapperState) &&
            T.controlled &&
            m.type === "number" &&
            Gl(m, "number", m.value);
      }
      switch (((T = u ? ln(u) : window), e)) {
        case "focusin":
          (na(T) || T.contentEditable === "true") &&
            ((nn = T), (es = u), (Kn = null));
          break;
        case "focusout":
          Kn = es = nn = null;
          break;
        case "mousedown":
          ts = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          (ts = !1), oa(f, n, d);
          break;
        case "selectionchange":
          if (Ap) break;
        case "keydown":
        case "keyup":
          oa(f, n, d);
      }
      var j;
      if (Zs)
        e: {
          switch (e) {
            case "compositionstart":
              var k = "onCompositionStart";
              break e;
            case "compositionend":
              k = "onCompositionEnd";
              break e;
            case "compositionupdate":
              k = "onCompositionUpdate";
              break e;
          }
          k = void 0;
        }
      else
        tn
          ? ec(e, n) && (k = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (k = "onCompositionStart");
      k &&
        ($u &&
          n.locale !== "ko" &&
          (tn || k !== "onCompositionStart"
            ? k === "onCompositionEnd" && tn && (j = Zu())
            : ((mt = d),
              (Ks = "value" in mt ? mt.value : mt.textContent),
              (tn = !0))),
        (T = mi(u, k)),
        0 < T.length &&
          ((k = new Zo(k, e, null, n, d)),
          f.push({ event: k, listeners: T }),
          j ? (k.data = j) : ((j = tc(n)), j !== null && (k.data = j)))),
        (j = gp ? yp(e, n) : wp(e, n)) &&
          ((u = mi(u, "onBeforeInput")),
          0 < u.length &&
            ((d = new Zo("onBeforeInput", "beforeinput", null, n, d)),
            f.push({ event: d, listeners: u }),
            (d.data = j)));
    }
    pc(f, t);
  });
}
function cr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function mi(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var i = e,
      l = i.stateNode;
    i.tag === 5 &&
      l !== null &&
      ((i = l),
      (l = rr(e, n)),
      l != null && r.unshift(cr(e, l, i)),
      (l = rr(e, t)),
      l != null && r.push(cr(e, l, i))),
      (e = e.return);
  }
  return r;
}
function Zt(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function ca(e, t, n, r, i) {
  for (var l = t._reactName, s = []; n !== null && n !== r; ) {
    var a = n,
      o = a.alternate,
      u = a.stateNode;
    if (o !== null && o === r) break;
    a.tag === 5 &&
      u !== null &&
      ((a = u),
      i
        ? ((o = rr(n, l)), o != null && s.unshift(cr(n, o, a)))
        : i || ((o = rr(n, l)), o != null && s.push(cr(n, o, a)))),
      (n = n.return);
  }
  s.length !== 0 && e.push({ event: t, listeners: s });
}
var _p = /\r\n?/g,
  zp = /\u0000|\uFFFD/g;
function da(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      _p,
      `
`
    )
    .replace(zp, "");
}
function Br(e, t, n) {
  if (((t = da(t)), da(e) !== t && n)) throw Error(N(425));
}
function hi() {}
var ns = null,
  rs = null;
function is(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var ls = typeof setTimeout == "function" ? setTimeout : void 0,
  Op = typeof clearTimeout == "function" ? clearTimeout : void 0,
  fa = typeof Promise == "function" ? Promise : void 0,
  Dp =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof fa < "u"
      ? function (e) {
          return fa.resolve(null).then(e).catch(Rp);
        }
      : ls;
function Rp(e) {
  setTimeout(function () {
    throw e;
  });
}
function gl(e, t) {
  var n = t,
    r = 0;
  do {
    var i = n.nextSibling;
    if ((e.removeChild(n), i && i.nodeType === 8))
      if (((n = i.data), n === "/$")) {
        if (r === 0) {
          e.removeChild(i), sr(t);
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = i;
  } while (n);
  sr(t);
}
function St(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function pa(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var jn = Math.random().toString(36).slice(2),
  Qe = "__reactFiber$" + jn,
  dr = "__reactProps$" + jn,
  it = "__reactContainer$" + jn,
  ss = "__reactEvents$" + jn,
  Bp = "__reactListeners$" + jn,
  Fp = "__reactHandles$" + jn;
function Rt(e) {
  var t = e[Qe];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[it] || n[Qe])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = pa(e); e !== null; ) {
          if ((n = e[Qe])) return n;
          e = pa(e);
        }
      return t;
    }
    (e = n), (n = e.parentNode);
  }
  return null;
}
function Cr(e) {
  return (
    (e = e[Qe] || e[it]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function ln(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(N(33));
}
function Hi(e) {
  return e[dr] || null;
}
var os = [],
  sn = -1;
function Lt(e) {
  return { current: e };
}
function U(e) {
  0 > sn || ((e.current = os[sn]), (os[sn] = null), sn--);
}
function H(e, t) {
  sn++, (os[sn] = e.current), (e.current = t);
}
var jt = {},
  fe = Lt(jt),
  xe = Lt(!1),
  Gt = jt;
function xn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return jt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var i = {},
    l;
  for (l in n) i[l] = t[l];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = i)),
    i
  );
}
function Se(e) {
  return (e = e.childContextTypes), e != null;
}
function vi() {
  U(xe), U(fe);
}
function ma(e, t, n) {
  if (fe.current !== jt) throw Error(N(168));
  H(fe, t), H(xe, n);
}
function hc(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
    return n;
  r = r.getChildContext();
  for (var i in r) if (!(i in t)) throw Error(N(108, Cf(e) || "Unknown", i));
  return X({}, n, r);
}
function gi(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || jt),
    (Gt = fe.current),
    H(fe, e),
    H(xe, xe.current),
    !0
  );
}
function ha(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(N(169));
  n
    ? ((e = hc(e, t, Gt)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      U(xe),
      U(fe),
      H(fe, e))
    : U(xe),
    H(xe, n);
}
var Ze = null,
  Gi = !1,
  yl = !1;
function vc(e) {
  Ze === null ? (Ze = [e]) : Ze.push(e);
}
function Vp(e) {
  (Gi = !0), vc(e);
}
function Mt() {
  if (!yl && Ze !== null) {
    yl = !0;
    var e = 0,
      t = F;
    try {
      var n = Ze;
      for (F = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      (Ze = null), (Gi = !1);
    } catch (i) {
      throw (Ze !== null && (Ze = Ze.slice(e + 1)), Hu(Ys, Mt), i);
    } finally {
      (F = t), (yl = !1);
    }
  }
  return null;
}
var on = [],
  an = 0,
  yi = null,
  wi = 0,
  Ie = [],
  _e = 0,
  Ut = null,
  $e = 1,
  et = "";
function Ot(e, t) {
  (on[an++] = wi), (on[an++] = yi), (yi = e), (wi = t);
}
function gc(e, t, n) {
  (Ie[_e++] = $e), (Ie[_e++] = et), (Ie[_e++] = Ut), (Ut = e);
  var r = $e;
  e = et;
  var i = 32 - Ge(r) - 1;
  (r &= ~(1 << i)), (n += 1);
  var l = 32 - Ge(t) + i;
  if (30 < l) {
    var s = i - (i % 5);
    (l = (r & ((1 << s) - 1)).toString(32)),
      (r >>= s),
      (i -= s),
      ($e = (1 << (32 - Ge(t) + i)) | (n << i) | r),
      (et = l + e);
  } else ($e = (1 << l) | (n << i) | r), (et = e);
}
function eo(e) {
  e.return !== null && (Ot(e, 1), gc(e, 1, 0));
}
function to(e) {
  for (; e === yi; )
    (yi = on[--an]), (on[an] = null), (wi = on[--an]), (on[an] = null);
  for (; e === Ut; )
    (Ut = Ie[--_e]),
      (Ie[_e] = null),
      (et = Ie[--_e]),
      (Ie[_e] = null),
      ($e = Ie[--_e]),
      (Ie[_e] = null);
}
var ke = null,
  Ne = null,
  W = !1,
  He = null;
function yc(e, t) {
  var n = ze(5, null, null, 0);
  (n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n);
}
function va(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (ke = e), (Ne = St(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (ke = e), (Ne = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = Ut !== null ? { id: $e, overflow: et } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = ze(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (ke = e),
            (Ne = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function as(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function us(e) {
  if (W) {
    var t = Ne;
    if (t) {
      var n = t;
      if (!va(e, t)) {
        if (as(e)) throw Error(N(418));
        t = St(n.nextSibling);
        var r = ke;
        t && va(e, t)
          ? yc(r, n)
          : ((e.flags = (e.flags & -4097) | 2), (W = !1), (ke = e));
      }
    } else {
      if (as(e)) throw Error(N(418));
      (e.flags = (e.flags & -4097) | 2), (W = !1), (ke = e);
    }
  }
}
function ga(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  ke = e;
}
function Fr(e) {
  if (e !== ke) return !1;
  if (!W) return ga(e), (W = !0), !1;
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !is(e.type, e.memoizedProps))),
    t && (t = Ne))
  ) {
    if (as(e)) throw (wc(), Error(N(418)));
    for (; t; ) yc(e, t), (t = St(t.nextSibling));
  }
  if ((ga(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(N(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Ne = St(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      Ne = null;
    }
  } else Ne = ke ? St(e.stateNode.nextSibling) : null;
  return !0;
}
function wc() {
  for (var e = Ne; e; ) e = St(e.nextSibling);
}
function Sn() {
  (Ne = ke = null), (W = !1);
}
function no(e) {
  He === null ? (He = [e]) : He.push(e);
}
var Hp = ot.ReactCurrentBatchConfig;
function Bn(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(N(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(N(147, e));
      var i = r,
        l = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === l
        ? t.ref
        : ((t = function (s) {
            var a = i.refs;
            s === null ? delete a[l] : (a[l] = s);
          }),
          (t._stringRef = l),
          t);
    }
    if (typeof e != "string") throw Error(N(284));
    if (!n._owner) throw Error(N(290, e));
  }
  return e;
}
function Vr(e, t) {
  throw (
    ((e = Object.prototype.toString.call(t)),
    Error(
      N(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e
      )
    ))
  );
}
function ya(e) {
  var t = e._init;
  return t(e._payload);
}
function xc(e) {
  function t(p, h) {
    if (e) {
      var v = p.deletions;
      v === null ? ((p.deletions = [h]), (p.flags |= 16)) : v.push(h);
    }
  }
  function n(p, h) {
    if (!e) return null;
    for (; h !== null; ) t(p, h), (h = h.sibling);
    return null;
  }
  function r(p, h) {
    for (p = new Map(); h !== null; )
      h.key !== null ? p.set(h.key, h) : p.set(h.index, h), (h = h.sibling);
    return p;
  }
  function i(p, h) {
    return (p = Pt(p, h)), (p.index = 0), (p.sibling = null), p;
  }
  function l(p, h, v) {
    return (
      (p.index = v),
      e
        ? ((v = p.alternate),
          v !== null
            ? ((v = v.index), v < h ? ((p.flags |= 2), h) : v)
            : ((p.flags |= 2), h))
        : ((p.flags |= 1048576), h)
    );
  }
  function s(p) {
    return e && p.alternate === null && (p.flags |= 2), p;
  }
  function a(p, h, v, x) {
    return h === null || h.tag !== 6
      ? ((h = Pl(v, p.mode, x)), (h.return = p), h)
      : ((h = i(h, v)), (h.return = p), h);
  }
  function o(p, h, v, x) {
    var S = v.type;
    return S === en
      ? d(p, h, v.props.children, x, v.key)
      : h !== null &&
        (h.elementType === S ||
          (typeof S == "object" &&
            S !== null &&
            S.$$typeof === ct &&
            ya(S) === h.type))
      ? ((x = i(h, v.props)), (x.ref = Bn(p, h, v)), (x.return = p), x)
      : ((x = ii(v.type, v.key, v.props, null, p.mode, x)),
        (x.ref = Bn(p, h, v)),
        (x.return = p),
        x);
  }
  function u(p, h, v, x) {
    return h === null ||
      h.tag !== 4 ||
      h.stateNode.containerInfo !== v.containerInfo ||
      h.stateNode.implementation !== v.implementation
      ? ((h = Nl(v, p.mode, x)), (h.return = p), h)
      : ((h = i(h, v.children || [])), (h.return = p), h);
  }
  function d(p, h, v, x, S) {
    return h === null || h.tag !== 7
      ? ((h = Ht(v, p.mode, x, S)), (h.return = p), h)
      : ((h = i(h, v)), (h.return = p), h);
  }
  function f(p, h, v) {
    if ((typeof h == "string" && h !== "") || typeof h == "number")
      return (h = Pl("" + h, p.mode, v)), (h.return = p), h;
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case Ar:
          return (
            (v = ii(h.type, h.key, h.props, null, p.mode, v)),
            (v.ref = Bn(p, null, h)),
            (v.return = p),
            v
          );
        case $t:
          return (h = Nl(h, p.mode, v)), (h.return = p), h;
        case ct:
          var x = h._init;
          return f(p, x(h._payload), v);
      }
      if (Gn(h) || _n(h))
        return (h = Ht(h, p.mode, v, null)), (h.return = p), h;
      Vr(p, h);
    }
    return null;
  }
  function m(p, h, v, x) {
    var S = h !== null ? h.key : null;
    if ((typeof v == "string" && v !== "") || typeof v == "number")
      return S !== null ? null : a(p, h, "" + v, x);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case Ar:
          return v.key === S ? o(p, h, v, x) : null;
        case $t:
          return v.key === S ? u(p, h, v, x) : null;
        case ct:
          return (S = v._init), m(p, h, S(v._payload), x);
      }
      if (Gn(v) || _n(v)) return S !== null ? null : d(p, h, v, x, null);
      Vr(p, v);
    }
    return null;
  }
  function g(p, h, v, x, S) {
    if ((typeof x == "string" && x !== "") || typeof x == "number")
      return (p = p.get(v) || null), a(h, p, "" + x, S);
    if (typeof x == "object" && x !== null) {
      switch (x.$$typeof) {
        case Ar:
          return (p = p.get(x.key === null ? v : x.key) || null), o(h, p, x, S);
        case $t:
          return (p = p.get(x.key === null ? v : x.key) || null), u(h, p, x, S);
        case ct:
          var T = x._init;
          return g(p, h, v, T(x._payload), S);
      }
      if (Gn(x) || _n(x)) return (p = p.get(v) || null), d(h, p, x, S, null);
      Vr(h, x);
    }
    return null;
  }
  function y(p, h, v, x) {
    for (
      var S = null, T = null, j = h, k = (h = 0), L = null;
      j !== null && k < v.length;
      k++
    ) {
      j.index > k ? ((L = j), (j = null)) : (L = j.sibling);
      var P = m(p, j, v[k], x);
      if (P === null) {
        j === null && (j = L);
        break;
      }
      e && j && P.alternate === null && t(p, j),
        (h = l(P, h, k)),
        T === null ? (S = P) : (T.sibling = P),
        (T = P),
        (j = L);
    }
    if (k === v.length) return n(p, j), W && Ot(p, k), S;
    if (j === null) {
      for (; k < v.length; k++)
        (j = f(p, v[k], x)),
          j !== null &&
            ((h = l(j, h, k)), T === null ? (S = j) : (T.sibling = j), (T = j));
      return W && Ot(p, k), S;
    }
    for (j = r(p, j); k < v.length; k++)
      (L = g(j, p, k, v[k], x)),
        L !== null &&
          (e && L.alternate !== null && j.delete(L.key === null ? k : L.key),
          (h = l(L, h, k)),
          T === null ? (S = L) : (T.sibling = L),
          (T = L));
    return (
      e &&
        j.forEach(function (I) {
          return t(p, I);
        }),
      W && Ot(p, k),
      S
    );
  }
  function w(p, h, v, x) {
    var S = _n(v);
    if (typeof S != "function") throw Error(N(150));
    if (((v = S.call(v)), v == null)) throw Error(N(151));
    for (
      var T = (S = null), j = h, k = (h = 0), L = null, P = v.next();
      j !== null && !P.done;
      k++, P = v.next()
    ) {
      j.index > k ? ((L = j), (j = null)) : (L = j.sibling);
      var I = m(p, j, P.value, x);
      if (I === null) {
        j === null && (j = L);
        break;
      }
      e && j && I.alternate === null && t(p, j),
        (h = l(I, h, k)),
        T === null ? (S = I) : (T.sibling = I),
        (T = I),
        (j = L);
    }
    if (P.done) return n(p, j), W && Ot(p, k), S;
    if (j === null) {
      for (; !P.done; k++, P = v.next())
        (P = f(p, P.value, x)),
          P !== null &&
            ((h = l(P, h, k)), T === null ? (S = P) : (T.sibling = P), (T = P));
      return W && Ot(p, k), S;
    }
    for (j = r(p, j); !P.done; k++, P = v.next())
      (P = g(j, p, k, P.value, x)),
        P !== null &&
          (e && P.alternate !== null && j.delete(P.key === null ? k : P.key),
          (h = l(P, h, k)),
          T === null ? (S = P) : (T.sibling = P),
          (T = P));
    return (
      e &&
        j.forEach(function (D) {
          return t(p, D);
        }),
      W && Ot(p, k),
      S
    );
  }
  function E(p, h, v, x) {
    if (
      (typeof v == "object" &&
        v !== null &&
        v.type === en &&
        v.key === null &&
        (v = v.props.children),
      typeof v == "object" && v !== null)
    ) {
      switch (v.$$typeof) {
        case Ar:
          e: {
            for (var S = v.key, T = h; T !== null; ) {
              if (T.key === S) {
                if (((S = v.type), S === en)) {
                  if (T.tag === 7) {
                    n(p, T.sibling),
                      (h = i(T, v.props.children)),
                      (h.return = p),
                      (p = h);
                    break e;
                  }
                } else if (
                  T.elementType === S ||
                  (typeof S == "object" &&
                    S !== null &&
                    S.$$typeof === ct &&
                    ya(S) === T.type)
                ) {
                  n(p, T.sibling),
                    (h = i(T, v.props)),
                    (h.ref = Bn(p, T, v)),
                    (h.return = p),
                    (p = h);
                  break e;
                }
                n(p, T);
                break;
              } else t(p, T);
              T = T.sibling;
            }
            v.type === en
              ? ((h = Ht(v.props.children, p.mode, x, v.key)),
                (h.return = p),
                (p = h))
              : ((x = ii(v.type, v.key, v.props, null, p.mode, x)),
                (x.ref = Bn(p, h, v)),
                (x.return = p),
                (p = x));
          }
          return s(p);
        case $t:
          e: {
            for (T = v.key; h !== null; ) {
              if (h.key === T)
                if (
                  h.tag === 4 &&
                  h.stateNode.containerInfo === v.containerInfo &&
                  h.stateNode.implementation === v.implementation
                ) {
                  n(p, h.sibling),
                    (h = i(h, v.children || [])),
                    (h.return = p),
                    (p = h);
                  break e;
                } else {
                  n(p, h);
                  break;
                }
              else t(p, h);
              h = h.sibling;
            }
            (h = Nl(v, p.mode, x)), (h.return = p), (p = h);
          }
          return s(p);
        case ct:
          return (T = v._init), E(p, h, T(v._payload), x);
      }
      if (Gn(v)) return y(p, h, v, x);
      if (_n(v)) return w(p, h, v, x);
      Vr(p, v);
    }
    return (typeof v == "string" && v !== "") || typeof v == "number"
      ? ((v = "" + v),
        h !== null && h.tag === 6
          ? (n(p, h.sibling), (h = i(h, v)), (h.return = p), (p = h))
          : (n(p, h), (h = Pl(v, p.mode, x)), (h.return = p), (p = h)),
        s(p))
      : n(p, h);
  }
  return E;
}
var En = xc(!0),
  Sc = xc(!1),
  xi = Lt(null),
  Si = null,
  un = null,
  ro = null;
function io() {
  ro = un = Si = null;
}
function lo(e) {
  var t = xi.current;
  U(xi), (e._currentValue = t);
}
function cs(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function vn(e, t) {
  (Si = e),
    (ro = un = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (we = !0), (e.firstContext = null));
}
function De(e) {
  var t = e._currentValue;
  if (ro !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), un === null)) {
      if (Si === null) throw Error(N(308));
      (un = e), (Si.dependencies = { lanes: 0, firstContext: e });
    } else un = un.next = e;
  return t;
}
var Bt = null;
function so(e) {
  Bt === null ? (Bt = [e]) : Bt.push(e);
}
function Ec(e, t, n, r) {
  var i = t.interleaved;
  return (
    i === null ? ((n.next = n), so(t)) : ((n.next = i.next), (i.next = n)),
    (t.interleaved = n),
    lt(e, r)
  );
}
function lt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    (e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return);
  return n.tag === 3 ? n.stateNode : null;
}
var dt = !1;
function oo(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function Cc(e, t) {
  (e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      });
}
function nt(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function Et(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), B & 2)) {
    var i = r.pending;
    return (
      i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
      (r.pending = t),
      lt(e, n)
    );
  }
  return (
    (i = r.interleaved),
    i === null ? ((t.next = t), so(r)) : ((t.next = i.next), (i.next = t)),
    (r.interleaved = t),
    lt(e, n)
  );
}
function Zr(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var r = t.lanes;
    (r &= e.pendingLanes), (n |= r), (t.lanes = n), bs(e, n);
  }
}
function wa(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var i = null,
      l = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var s = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        l === null ? (i = l = s) : (l = l.next = s), (n = n.next);
      } while (n !== null);
      l === null ? (i = l = t) : (l = l.next = t);
    } else i = l = t;
    (n = {
      baseState: r.baseState,
      firstBaseUpdate: i,
      lastBaseUpdate: l,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n);
    return;
  }
  (e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t);
}
function Ei(e, t, n, r) {
  var i = e.updateQueue;
  dt = !1;
  var l = i.firstBaseUpdate,
    s = i.lastBaseUpdate,
    a = i.shared.pending;
  if (a !== null) {
    i.shared.pending = null;
    var o = a,
      u = o.next;
    (o.next = null), s === null ? (l = u) : (s.next = u), (s = o);
    var d = e.alternate;
    d !== null &&
      ((d = d.updateQueue),
      (a = d.lastBaseUpdate),
      a !== s &&
        (a === null ? (d.firstBaseUpdate = u) : (a.next = u),
        (d.lastBaseUpdate = o)));
  }
  if (l !== null) {
    var f = i.baseState;
    (s = 0), (d = u = o = null), (a = l);
    do {
      var m = a.lane,
        g = a.eventTime;
      if ((r & m) === m) {
        d !== null &&
          (d = d.next =
            {
              eventTime: g,
              lane: 0,
              tag: a.tag,
              payload: a.payload,
              callback: a.callback,
              next: null,
            });
        e: {
          var y = e,
            w = a;
          switch (((m = t), (g = n), w.tag)) {
            case 1:
              if (((y = w.payload), typeof y == "function")) {
                f = y.call(g, f, m);
                break e;
              }
              f = y;
              break e;
            case 3:
              y.flags = (y.flags & -65537) | 128;
            case 0:
              if (
                ((y = w.payload),
                (m = typeof y == "function" ? y.call(g, f, m) : y),
                m == null)
              )
                break e;
              f = X({}, f, m);
              break e;
            case 2:
              dt = !0;
          }
        }
        a.callback !== null &&
          a.lane !== 0 &&
          ((e.flags |= 64),
          (m = i.effects),
          m === null ? (i.effects = [a]) : m.push(a));
      } else
        (g = {
          eventTime: g,
          lane: m,
          tag: a.tag,
          payload: a.payload,
          callback: a.callback,
          next: null,
        }),
          d === null ? ((u = d = g), (o = f)) : (d = d.next = g),
          (s |= m);
      if (((a = a.next), a === null)) {
        if (((a = i.shared.pending), a === null)) break;
        (m = a),
          (a = m.next),
          (m.next = null),
          (i.lastBaseUpdate = m),
          (i.shared.pending = null);
      }
    } while (!0);
    if (
      (d === null && (o = f),
      (i.baseState = o),
      (i.firstBaseUpdate = u),
      (i.lastBaseUpdate = d),
      (t = i.shared.interleaved),
      t !== null)
    ) {
      i = t;
      do (s |= i.lane), (i = i.next);
      while (i !== t);
    } else l === null && (i.shared.lanes = 0);
    (Yt |= s), (e.lanes = s), (e.memoizedState = f);
  }
}
function xa(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        i = r.callback;
      if (i !== null) {
        if (((r.callback = null), (r = n), typeof i != "function"))
          throw Error(N(191, i));
        i.call(r);
      }
    }
}
var Tr = {},
  Ke = Lt(Tr),
  fr = Lt(Tr),
  pr = Lt(Tr);
function Ft(e) {
  if (e === Tr) throw Error(N(174));
  return e;
}
function ao(e, t) {
  switch ((H(pr, t), H(fr, e), H(Ke, Tr), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Wl(null, "");
      break;
    default:
      (e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = Wl(t, e));
  }
  U(Ke), H(Ke, t);
}
function Cn() {
  U(Ke), U(fr), U(pr);
}
function Tc(e) {
  Ft(pr.current);
  var t = Ft(Ke.current),
    n = Wl(t, e.type);
  t !== n && (H(fr, e), H(Ke, n));
}
function uo(e) {
  fr.current === e && (U(Ke), U(fr));
}
var b = Lt(0);
function Ci(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      (t.child.return = t), (t = t.child);
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    (t.sibling.return = t.return), (t = t.sibling);
  }
  return null;
}
var wl = [];
function co() {
  for (var e = 0; e < wl.length; e++)
    wl[e]._workInProgressVersionPrimary = null;
  wl.length = 0;
}
var $r = ot.ReactCurrentDispatcher,
  xl = ot.ReactCurrentBatchConfig,
  Wt = 0,
  Q = null,
  ne = null,
  ie = null,
  Ti = !1,
  qn = !1,
  mr = 0,
  Gp = 0;
function ue() {
  throw Error(N(321));
}
function fo(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!We(e[n], t[n])) return !1;
  return !0;
}
function po(e, t, n, r, i, l) {
  if (
    ((Wt = l),
    (Q = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    ($r.current = e === null || e.memoizedState === null ? bp : Qp),
    (e = n(r, i)),
    qn)
  ) {
    l = 0;
    do {
      if (((qn = !1), (mr = 0), 25 <= l)) throw Error(N(301));
      (l += 1),
        (ie = ne = null),
        (t.updateQueue = null),
        ($r.current = Xp),
        (e = n(r, i));
    } while (qn);
  }
  if (
    (($r.current = Pi),
    (t = ne !== null && ne.next !== null),
    (Wt = 0),
    (ie = ne = Q = null),
    (Ti = !1),
    t)
  )
    throw Error(N(300));
  return e;
}
function mo() {
  var e = mr !== 0;
  return (mr = 0), e;
}
function be() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return ie === null ? (Q.memoizedState = ie = e) : (ie = ie.next = e), ie;
}
function Re() {
  if (ne === null) {
    var e = Q.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = ne.next;
  var t = ie === null ? Q.memoizedState : ie.next;
  if (t !== null) (ie = t), (ne = e);
  else {
    if (e === null) throw Error(N(310));
    (ne = e),
      (e = {
        memoizedState: ne.memoizedState,
        baseState: ne.baseState,
        baseQueue: ne.baseQueue,
        queue: ne.queue,
        next: null,
      }),
      ie === null ? (Q.memoizedState = ie = e) : (ie = ie.next = e);
  }
  return ie;
}
function hr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Sl(e) {
  var t = Re(),
    n = t.queue;
  if (n === null) throw Error(N(311));
  n.lastRenderedReducer = e;
  var r = ne,
    i = r.baseQueue,
    l = n.pending;
  if (l !== null) {
    if (i !== null) {
      var s = i.next;
      (i.next = l.next), (l.next = s);
    }
    (r.baseQueue = i = l), (n.pending = null);
  }
  if (i !== null) {
    (l = i.next), (r = r.baseState);
    var a = (s = null),
      o = null,
      u = l;
    do {
      var d = u.lane;
      if ((Wt & d) === d)
        o !== null &&
          (o = o.next =
            {
              lane: 0,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
          (r = u.hasEagerState ? u.eagerState : e(r, u.action));
      else {
        var f = {
          lane: d,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null,
        };
        o === null ? ((a = o = f), (s = r)) : (o = o.next = f),
          (Q.lanes |= d),
          (Yt |= d);
      }
      u = u.next;
    } while (u !== null && u !== l);
    o === null ? (s = r) : (o.next = a),
      We(r, t.memoizedState) || (we = !0),
      (t.memoizedState = r),
      (t.baseState = s),
      (t.baseQueue = o),
      (n.lastRenderedState = r);
  }
  if (((e = n.interleaved), e !== null)) {
    i = e;
    do (l = i.lane), (Q.lanes |= l), (Yt |= l), (i = i.next);
    while (i !== e);
  } else i === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function El(e) {
  var t = Re(),
    n = t.queue;
  if (n === null) throw Error(N(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    i = n.pending,
    l = t.memoizedState;
  if (i !== null) {
    n.pending = null;
    var s = (i = i.next);
    do (l = e(l, s.action)), (s = s.next);
    while (s !== i);
    We(l, t.memoizedState) || (we = !0),
      (t.memoizedState = l),
      t.baseQueue === null && (t.baseState = l),
      (n.lastRenderedState = l);
  }
  return [l, r];
}
function Pc() {}
function Nc(e, t) {
  var n = Q,
    r = Re(),
    i = t(),
    l = !We(r.memoizedState, i);
  if (
    (l && ((r.memoizedState = i), (we = !0)),
    (r = r.queue),
    ho(Ac.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || l || (ie !== null && ie.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      vr(9, jc.bind(null, n, r, i, t), void 0, null),
      le === null)
    )
      throw Error(N(349));
    Wt & 30 || kc(n, t, i);
  }
  return i;
}
function kc(e, t, n) {
  (e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = Q.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (Q.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
}
function jc(e, t, n, r) {
  (t.value = n), (t.getSnapshot = r), Lc(t) && Mc(e);
}
function Ac(e, t, n) {
  return n(function () {
    Lc(t) && Mc(e);
  });
}
function Lc(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !We(e, n);
  } catch {
    return !0;
  }
}
function Mc(e) {
  var t = lt(e, 1);
  t !== null && Ue(t, e, 1, -1);
}
function Sa(e) {
  var t = be();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: hr,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = Yp.bind(null, Q, e)),
    [t.memoizedState, e]
  );
}
function vr(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = Q.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (Q.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function Ic() {
  return Re().memoizedState;
}
function ei(e, t, n, r) {
  var i = be();
  (Q.flags |= e),
    (i.memoizedState = vr(1 | t, n, void 0, r === void 0 ? null : r));
}
function Ui(e, t, n, r) {
  var i = Re();
  r = r === void 0 ? null : r;
  var l = void 0;
  if (ne !== null) {
    var s = ne.memoizedState;
    if (((l = s.destroy), r !== null && fo(r, s.deps))) {
      i.memoizedState = vr(t, n, l, r);
      return;
    }
  }
  (Q.flags |= e), (i.memoizedState = vr(1 | t, n, l, r));
}
function Ea(e, t) {
  return ei(8390656, 8, e, t);
}
function ho(e, t) {
  return Ui(2048, 8, e, t);
}
function _c(e, t) {
  return Ui(4, 2, e, t);
}
function zc(e, t) {
  return Ui(4, 4, e, t);
}
function Oc(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function Dc(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null), Ui(4, 4, Oc.bind(null, t, e), n)
  );
}
function vo() {}
function Rc(e, t) {
  var n = Re();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && fo(t, r[1])
    ? r[0]
    : ((n.memoizedState = [e, t]), e);
}
function Bc(e, t) {
  var n = Re();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && fo(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function Fc(e, t, n) {
  return Wt & 21
    ? (We(n, t) || ((n = Wu()), (Q.lanes |= n), (Yt |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (we = !0)), (e.memoizedState = n));
}
function Up(e, t) {
  var n = F;
  (F = n !== 0 && 4 > n ? n : 4), e(!0);
  var r = xl.transition;
  xl.transition = {};
  try {
    e(!1), t();
  } finally {
    (F = n), (xl.transition = r);
  }
}
function Vc() {
  return Re().memoizedState;
}
function Wp(e, t, n) {
  var r = Tt(e);
  if (
    ((n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    Hc(e))
  )
    Gc(t, n);
  else if (((n = Ec(e, t, n, r)), n !== null)) {
    var i = me();
    Ue(n, e, r, i), Uc(n, t, r);
  }
}
function Yp(e, t, n) {
  var r = Tt(e),
    i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Hc(e)) Gc(t, i);
  else {
    var l = e.alternate;
    if (
      e.lanes === 0 &&
      (l === null || l.lanes === 0) &&
      ((l = t.lastRenderedReducer), l !== null)
    )
      try {
        var s = t.lastRenderedState,
          a = l(s, n);
        if (((i.hasEagerState = !0), (i.eagerState = a), We(a, s))) {
          var o = t.interleaved;
          o === null
            ? ((i.next = i), so(t))
            : ((i.next = o.next), (o.next = i)),
            (t.interleaved = i);
          return;
        }
      } catch {
      } finally {
      }
    (n = Ec(e, t, i, r)),
      n !== null && ((i = me()), Ue(n, e, r, i), Uc(n, t, r));
  }
}
function Hc(e) {
  var t = e.alternate;
  return e === Q || (t !== null && t === Q);
}
function Gc(e, t) {
  qn = Ti = !0;
  var n = e.pending;
  n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t);
}
function Uc(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    (r &= e.pendingLanes), (n |= r), (t.lanes = n), bs(e, n);
  }
}
var Pi = {
    readContext: De,
    useCallback: ue,
    useContext: ue,
    useEffect: ue,
    useImperativeHandle: ue,
    useInsertionEffect: ue,
    useLayoutEffect: ue,
    useMemo: ue,
    useReducer: ue,
    useRef: ue,
    useState: ue,
    useDebugValue: ue,
    useDeferredValue: ue,
    useTransition: ue,
    useMutableSource: ue,
    useSyncExternalStore: ue,
    useId: ue,
    unstable_isNewReconciler: !1,
  },
  bp = {
    readContext: De,
    useCallback: function (e, t) {
      return (be().memoizedState = [e, t === void 0 ? null : t]), e;
    },
    useContext: De,
    useEffect: Ea,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        ei(4194308, 4, Oc.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return ei(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return ei(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = be();
      return (
        (t = t === void 0 ? null : t), (e = e()), (n.memoizedState = [e, t]), e
      );
    },
    useReducer: function (e, t, n) {
      var r = be();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = Wp.bind(null, Q, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = be();
      return (e = { current: e }), (t.memoizedState = e);
    },
    useState: Sa,
    useDebugValue: vo,
    useDeferredValue: function (e) {
      return (be().memoizedState = e);
    },
    useTransition: function () {
      var e = Sa(!1),
        t = e[0];
      return (e = Up.bind(null, e[1])), (be().memoizedState = e), [t, e];
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = Q,
        i = be();
      if (W) {
        if (n === void 0) throw Error(N(407));
        n = n();
      } else {
        if (((n = t()), le === null)) throw Error(N(349));
        Wt & 30 || kc(r, t, n);
      }
      i.memoizedState = n;
      var l = { value: n, getSnapshot: t };
      return (
        (i.queue = l),
        Ea(Ac.bind(null, r, l, e), [e]),
        (r.flags |= 2048),
        vr(9, jc.bind(null, r, l, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = be(),
        t = le.identifierPrefix;
      if (W) {
        var n = et,
          r = $e;
        (n = (r & ~(1 << (32 - Ge(r) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = mr++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":");
      } else (n = Gp++), (t = ":" + t + "r" + n.toString(32) + ":");
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  Qp = {
    readContext: De,
    useCallback: Rc,
    useContext: De,
    useEffect: ho,
    useImperativeHandle: Dc,
    useInsertionEffect: _c,
    useLayoutEffect: zc,
    useMemo: Bc,
    useReducer: Sl,
    useRef: Ic,
    useState: function () {
      return Sl(hr);
    },
    useDebugValue: vo,
    useDeferredValue: function (e) {
      var t = Re();
      return Fc(t, ne.memoizedState, e);
    },
    useTransition: function () {
      var e = Sl(hr)[0],
        t = Re().memoizedState;
      return [e, t];
    },
    useMutableSource: Pc,
    useSyncExternalStore: Nc,
    useId: Vc,
    unstable_isNewReconciler: !1,
  },
  Xp = {
    readContext: De,
    useCallback: Rc,
    useContext: De,
    useEffect: ho,
    useImperativeHandle: Dc,
    useInsertionEffect: _c,
    useLayoutEffect: zc,
    useMemo: Bc,
    useReducer: El,
    useRef: Ic,
    useState: function () {
      return El(hr);
    },
    useDebugValue: vo,
    useDeferredValue: function (e) {
      var t = Re();
      return ne === null ? (t.memoizedState = e) : Fc(t, ne.memoizedState, e);
    },
    useTransition: function () {
      var e = El(hr)[0],
        t = Re().memoizedState;
      return [e, t];
    },
    useMutableSource: Pc,
    useSyncExternalStore: Nc,
    useId: Vc,
    unstable_isNewReconciler: !1,
  };
function Fe(e, t) {
  if (e && e.defaultProps) {
    (t = X({}, t)), (e = e.defaultProps);
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function ds(e, t, n, r) {
  (t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : X({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n);
}
var Wi = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? Kt(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = me(),
      i = Tt(e),
      l = nt(r, i);
    (l.payload = t),
      n != null && (l.callback = n),
      (t = Et(e, l, i)),
      t !== null && (Ue(t, e, i, r), Zr(t, e, i));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = me(),
      i = Tt(e),
      l = nt(r, i);
    (l.tag = 1),
      (l.payload = t),
      n != null && (l.callback = n),
      (t = Et(e, l, i)),
      t !== null && (Ue(t, e, i, r), Zr(t, e, i));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = me(),
      r = Tt(e),
      i = nt(n, r);
    (i.tag = 2),
      t != null && (i.callback = t),
      (t = Et(e, i, r)),
      t !== null && (Ue(t, e, r, n), Zr(t, e, r));
  },
};
function Ca(e, t, n, r, i, l, s) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, l, s)
      : t.prototype && t.prototype.isPureReactComponent
      ? !ar(n, r) || !ar(i, l)
      : !0
  );
}
function Wc(e, t, n) {
  var r = !1,
    i = jt,
    l = t.contextType;
  return (
    typeof l == "object" && l !== null
      ? (l = De(l))
      : ((i = Se(t) ? Gt : fe.current),
        (r = t.contextTypes),
        (l = (r = r != null) ? xn(e, i) : jt)),
    (t = new t(n, l)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = Wi),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = i),
      (e.__reactInternalMemoizedMaskedChildContext = l)),
    t
  );
}
function Ta(e, t, n, r) {
  (e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && Wi.enqueueReplaceState(t, t.state, null);
}
function fs(e, t, n, r) {
  var i = e.stateNode;
  (i.props = n), (i.state = e.memoizedState), (i.refs = {}), oo(e);
  var l = t.contextType;
  typeof l == "object" && l !== null
    ? (i.context = De(l))
    : ((l = Se(t) ? Gt : fe.current), (i.context = xn(e, l))),
    (i.state = e.memoizedState),
    (l = t.getDerivedStateFromProps),
    typeof l == "function" && (ds(e, t, l, n), (i.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof i.getSnapshotBeforeUpdate == "function" ||
      (typeof i.UNSAFE_componentWillMount != "function" &&
        typeof i.componentWillMount != "function") ||
      ((t = i.state),
      typeof i.componentWillMount == "function" && i.componentWillMount(),
      typeof i.UNSAFE_componentWillMount == "function" &&
        i.UNSAFE_componentWillMount(),
      t !== i.state && Wi.enqueueReplaceState(i, i.state, null),
      Ei(e, n, i, r),
      (i.state = e.memoizedState)),
    typeof i.componentDidMount == "function" && (e.flags |= 4194308);
}
function Tn(e, t) {
  try {
    var n = "",
      r = t;
    do (n += Ef(r)), (r = r.return);
    while (r);
    var i = n;
  } catch (l) {
    i =
      `
Error generating stack: ` +
      l.message +
      `
` +
      l.stack;
  }
  return { value: e, source: t, stack: i, digest: null };
}
function Cl(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function ps(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var Kp = typeof WeakMap == "function" ? WeakMap : Map;
function Yc(e, t, n) {
  (n = nt(-1, n)), (n.tag = 3), (n.payload = { element: null });
  var r = t.value;
  return (
    (n.callback = function () {
      ki || ((ki = !0), (Cs = r)), ps(e, t);
    }),
    n
  );
}
function bc(e, t, n) {
  (n = nt(-1, n)), (n.tag = 3);
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var i = t.value;
    (n.payload = function () {
      return r(i);
    }),
      (n.callback = function () {
        ps(e, t);
      });
  }
  var l = e.stateNode;
  return (
    l !== null &&
      typeof l.componentDidCatch == "function" &&
      (n.callback = function () {
        ps(e, t),
          typeof r != "function" &&
            (Ct === null ? (Ct = new Set([this])) : Ct.add(this));
        var s = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: s !== null ? s : "",
        });
      }),
    n
  );
}
function Pa(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Kp();
    var i = new Set();
    r.set(t, i);
  } else (i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i));
  i.has(n) || (i.add(n), (e = um.bind(null, e, t, n)), t.then(e, e));
}
function Na(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function ka(e, t, n, r, i) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = i), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = nt(-1, 1)), (t.tag = 2), Et(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var qp = ot.ReactCurrentOwner,
  we = !1;
function pe(e, t, n, r) {
  t.child = e === null ? Sc(t, null, n, r) : En(t, e.child, n, r);
}
function ja(e, t, n, r, i) {
  n = n.render;
  var l = t.ref;
  return (
    vn(t, i),
    (r = po(e, t, n, r, l, i)),
    (n = mo()),
    e !== null && !we
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~i),
        st(e, t, i))
      : (W && n && eo(t), (t.flags |= 1), pe(e, t, r, i), t.child)
  );
}
function Aa(e, t, n, r, i) {
  if (e === null) {
    var l = n.type;
    return typeof l == "function" &&
      !To(l) &&
      l.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = l), Qc(e, t, l, r, i))
      : ((e = ii(n.type, null, r, t, t.mode, i)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((l = e.child), !(e.lanes & i))) {
    var s = l.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : ar), n(s, r) && e.ref === t.ref)
    )
      return st(e, t, i);
  }
  return (
    (t.flags |= 1),
    (e = Pt(l, r)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function Qc(e, t, n, r, i) {
  if (e !== null) {
    var l = e.memoizedProps;
    if (ar(l, r) && e.ref === t.ref)
      if (((we = !1), (t.pendingProps = r = l), (e.lanes & i) !== 0))
        e.flags & 131072 && (we = !0);
      else return (t.lanes = e.lanes), st(e, t, i);
  }
  return ms(e, t, n, r, i);
}
function Xc(e, t, n) {
  var r = t.pendingProps,
    i = r.children,
    l = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        H(dn, Ce),
        (Ce |= n);
    else {
      if (!(n & 1073741824))
        return (
          (e = l !== null ? l.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          H(dn, Ce),
          (Ce |= e),
          null
        );
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = l !== null ? l.baseLanes : n),
        H(dn, Ce),
        (Ce |= r);
    }
  else
    l !== null ? ((r = l.baseLanes | n), (t.memoizedState = null)) : (r = n),
      H(dn, Ce),
      (Ce |= r);
  return pe(e, t, i, n), t.child;
}
function Kc(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function ms(e, t, n, r, i) {
  var l = Se(n) ? Gt : fe.current;
  return (
    (l = xn(t, l)),
    vn(t, i),
    (n = po(e, t, n, r, l, i)),
    (r = mo()),
    e !== null && !we
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~i),
        st(e, t, i))
      : (W && r && eo(t), (t.flags |= 1), pe(e, t, n, i), t.child)
  );
}
function La(e, t, n, r, i) {
  if (Se(n)) {
    var l = !0;
    gi(t);
  } else l = !1;
  if ((vn(t, i), t.stateNode === null))
    ti(e, t), Wc(t, n, r), fs(t, n, r, i), (r = !0);
  else if (e === null) {
    var s = t.stateNode,
      a = t.memoizedProps;
    s.props = a;
    var o = s.context,
      u = n.contextType;
    typeof u == "object" && u !== null
      ? (u = De(u))
      : ((u = Se(n) ? Gt : fe.current), (u = xn(t, u)));
    var d = n.getDerivedStateFromProps,
      f =
        typeof d == "function" ||
        typeof s.getSnapshotBeforeUpdate == "function";
    f ||
      (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
        typeof s.componentWillReceiveProps != "function") ||
      ((a !== r || o !== u) && Ta(t, s, r, u)),
      (dt = !1);
    var m = t.memoizedState;
    (s.state = m),
      Ei(t, r, s, i),
      (o = t.memoizedState),
      a !== r || m !== o || xe.current || dt
        ? (typeof d == "function" && (ds(t, n, d, r), (o = t.memoizedState)),
          (a = dt || Ca(t, n, a, r, m, o, u))
            ? (f ||
                (typeof s.UNSAFE_componentWillMount != "function" &&
                  typeof s.componentWillMount != "function") ||
                (typeof s.componentWillMount == "function" &&
                  s.componentWillMount(),
                typeof s.UNSAFE_componentWillMount == "function" &&
                  s.UNSAFE_componentWillMount()),
              typeof s.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = o)),
          (s.props = r),
          (s.state = o),
          (s.context = u),
          (r = a))
        : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
          (r = !1));
  } else {
    (s = t.stateNode),
      Cc(e, t),
      (a = t.memoizedProps),
      (u = t.type === t.elementType ? a : Fe(t.type, a)),
      (s.props = u),
      (f = t.pendingProps),
      (m = s.context),
      (o = n.contextType),
      typeof o == "object" && o !== null
        ? (o = De(o))
        : ((o = Se(n) ? Gt : fe.current), (o = xn(t, o)));
    var g = n.getDerivedStateFromProps;
    (d =
      typeof g == "function" ||
      typeof s.getSnapshotBeforeUpdate == "function") ||
      (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
        typeof s.componentWillReceiveProps != "function") ||
      ((a !== f || m !== o) && Ta(t, s, r, o)),
      (dt = !1),
      (m = t.memoizedState),
      (s.state = m),
      Ei(t, r, s, i);
    var y = t.memoizedState;
    a !== f || m !== y || xe.current || dt
      ? (typeof g == "function" && (ds(t, n, g, r), (y = t.memoizedState)),
        (u = dt || Ca(t, n, u, r, m, y, o) || !1)
          ? (d ||
              (typeof s.UNSAFE_componentWillUpdate != "function" &&
                typeof s.componentWillUpdate != "function") ||
              (typeof s.componentWillUpdate == "function" &&
                s.componentWillUpdate(r, y, o),
              typeof s.UNSAFE_componentWillUpdate == "function" &&
                s.UNSAFE_componentWillUpdate(r, y, o)),
            typeof s.componentDidUpdate == "function" && (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof s.componentDidUpdate != "function" ||
              (a === e.memoizedProps && m === e.memoizedState) ||
              (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate != "function" ||
              (a === e.memoizedProps && m === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = y)),
        (s.props = r),
        (s.state = y),
        (s.context = o),
        (r = u))
      : (typeof s.componentDidUpdate != "function" ||
          (a === e.memoizedProps && m === e.memoizedState) ||
          (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" ||
          (a === e.memoizedProps && m === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return hs(e, t, n, r, l, i);
}
function hs(e, t, n, r, i, l) {
  Kc(e, t);
  var s = (t.flags & 128) !== 0;
  if (!r && !s) return i && ha(t, n, !1), st(e, t, l);
  (r = t.stateNode), (qp.current = t);
  var a =
    s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && s
      ? ((t.child = En(t, e.child, null, l)), (t.child = En(t, null, a, l)))
      : pe(e, t, a, l),
    (t.memoizedState = r.state),
    i && ha(t, n, !0),
    t.child
  );
}
function qc(e) {
  var t = e.stateNode;
  t.pendingContext
    ? ma(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && ma(e, t.context, !1),
    ao(e, t.containerInfo);
}
function Ma(e, t, n, r, i) {
  return Sn(), no(i), (t.flags |= 256), pe(e, t, n, r), t.child;
}
var vs = { dehydrated: null, treeContext: null, retryLane: 0 };
function gs(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Jc(e, t, n) {
  var r = t.pendingProps,
    i = b.current,
    l = !1,
    s = (t.flags & 128) !== 0,
    a;
  if (
    ((a = s) ||
      (a = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0),
    a
      ? ((l = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (i |= 1),
    H(b, i & 1),
    e === null)
  )
    return (
      us(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((s = r.children),
          (e = r.fallback),
          l
            ? ((r = t.mode),
              (l = t.child),
              (s = { mode: "hidden", children: s }),
              !(r & 1) && l !== null
                ? ((l.childLanes = 0), (l.pendingProps = s))
                : (l = Qi(s, r, 0, null)),
              (e = Ht(e, r, n, null)),
              (l.return = t),
              (e.return = t),
              (l.sibling = e),
              (t.child = l),
              (t.child.memoizedState = gs(n)),
              (t.memoizedState = vs),
              e)
            : go(t, s))
    );
  if (((i = e.memoizedState), i !== null && ((a = i.dehydrated), a !== null)))
    return Jp(e, t, s, r, a, i, n);
  if (l) {
    (l = r.fallback), (s = t.mode), (i = e.child), (a = i.sibling);
    var o = { mode: "hidden", children: r.children };
    return (
      !(s & 1) && t.child !== i
        ? ((r = t.child),
          (r.childLanes = 0),
          (r.pendingProps = o),
          (t.deletions = null))
        : ((r = Pt(i, o)), (r.subtreeFlags = i.subtreeFlags & 14680064)),
      a !== null ? (l = Pt(a, l)) : ((l = Ht(l, s, n, null)), (l.flags |= 2)),
      (l.return = t),
      (r.return = t),
      (r.sibling = l),
      (t.child = r),
      (r = l),
      (l = t.child),
      (s = e.child.memoizedState),
      (s =
        s === null
          ? gs(n)
          : {
              baseLanes: s.baseLanes | n,
              cachePool: null,
              transitions: s.transitions,
            }),
      (l.memoizedState = s),
      (l.childLanes = e.childLanes & ~n),
      (t.memoizedState = vs),
      r
    );
  }
  return (
    (l = e.child),
    (e = l.sibling),
    (r = Pt(l, { mode: "visible", children: r.children })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function go(e, t) {
  return (
    (t = Qi({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function Hr(e, t, n, r) {
  return (
    r !== null && no(r),
    En(t, e.child, null, n),
    (e = go(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function Jp(e, t, n, r, i, l, s) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = Cl(Error(N(422)))), Hr(e, t, s, r))
      : t.memoizedState !== null
      ? ((t.child = e.child), (t.flags |= 128), null)
      : ((l = r.fallback),
        (i = t.mode),
        (r = Qi({ mode: "visible", children: r.children }, i, 0, null)),
        (l = Ht(l, i, s, null)),
        (l.flags |= 2),
        (r.return = t),
        (l.return = t),
        (r.sibling = l),
        (t.child = r),
        t.mode & 1 && En(t, e.child, null, s),
        (t.child.memoizedState = gs(s)),
        (t.memoizedState = vs),
        l);
  if (!(t.mode & 1)) return Hr(e, t, s, null);
  if (i.data === "$!") {
    if (((r = i.nextSibling && i.nextSibling.dataset), r)) var a = r.dgst;
    return (r = a), (l = Error(N(419))), (r = Cl(l, r, void 0)), Hr(e, t, s, r);
  }
  if (((a = (s & e.childLanes) !== 0), we || a)) {
    if (((r = le), r !== null)) {
      switch (s & -s) {
        case 4:
          i = 2;
          break;
        case 16:
          i = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          i = 32;
          break;
        case 536870912:
          i = 268435456;
          break;
        default:
          i = 0;
      }
      (i = i & (r.suspendedLanes | s) ? 0 : i),
        i !== 0 &&
          i !== l.retryLane &&
          ((l.retryLane = i), lt(e, i), Ue(r, e, i, -1));
    }
    return Co(), (r = Cl(Error(N(421)))), Hr(e, t, s, r);
  }
  return i.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = cm.bind(null, e)),
      (i._reactRetry = t),
      null)
    : ((e = l.treeContext),
      (Ne = St(i.nextSibling)),
      (ke = t),
      (W = !0),
      (He = null),
      e !== null &&
        ((Ie[_e++] = $e),
        (Ie[_e++] = et),
        (Ie[_e++] = Ut),
        ($e = e.id),
        (et = e.overflow),
        (Ut = t)),
      (t = go(t, r.children)),
      (t.flags |= 4096),
      t);
}
function Ia(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), cs(e.return, t, n);
}
function Tl(e, t, n, r, i) {
  var l = e.memoizedState;
  l === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: i,
      })
    : ((l.isBackwards = t),
      (l.rendering = null),
      (l.renderingStartTime = 0),
      (l.last = r),
      (l.tail = n),
      (l.tailMode = i));
}
function Zc(e, t, n) {
  var r = t.pendingProps,
    i = r.revealOrder,
    l = r.tail;
  if ((pe(e, t, r.children, n), (r = b.current), r & 2))
    (r = (r & 1) | 2), (t.flags |= 128);
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Ia(e, n, t);
        else if (e.tag === 19) Ia(e, n, t);
        else if (e.child !== null) {
          (e.child.return = e), (e = e.child);
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    r &= 1;
  }
  if ((H(b, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (i) {
      case "forwards":
        for (n = t.child, i = null; n !== null; )
          (e = n.alternate),
            e !== null && Ci(e) === null && (i = n),
            (n = n.sibling);
        (n = i),
          n === null
            ? ((i = t.child), (t.child = null))
            : ((i = n.sibling), (n.sibling = null)),
          Tl(t, !1, i, n, l);
        break;
      case "backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (((e = i.alternate), e !== null && Ci(e) === null)) {
            t.child = i;
            break;
          }
          (e = i.sibling), (i.sibling = n), (n = i), (i = e);
        }
        Tl(t, !0, n, null, l);
        break;
      case "together":
        Tl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function ti(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function st(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (Yt |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(N(153));
  if (t.child !== null) {
    for (
      e = t.child, n = Pt(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;

    )
      (e = e.sibling), (n = n.sibling = Pt(e, e.pendingProps)), (n.return = t);
    n.sibling = null;
  }
  return t.child;
}
function Zp(e, t, n) {
  switch (t.tag) {
    case 3:
      qc(t), Sn();
      break;
    case 5:
      Tc(t);
      break;
    case 1:
      Se(t.type) && gi(t);
      break;
    case 4:
      ao(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        i = t.memoizedProps.value;
      H(xi, r._currentValue), (r._currentValue = i);
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (H(b, b.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
          ? Jc(e, t, n)
          : (H(b, b.current & 1),
            (e = st(e, t, n)),
            e !== null ? e.sibling : null);
      H(b, b.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return Zc(e, t, n);
        t.flags |= 128;
      }
      if (
        ((i = t.memoizedState),
        i !== null &&
          ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
        H(b, b.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return (t.lanes = 0), Xc(e, t, n);
  }
  return st(e, t, n);
}
var $c, ys, ed, td;
$c = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      (n.child.return = n), (n = n.child);
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    (n.sibling.return = n.return), (n = n.sibling);
  }
};
ys = function () {};
ed = function (e, t, n, r) {
  var i = e.memoizedProps;
  if (i !== r) {
    (e = t.stateNode), Ft(Ke.current);
    var l = null;
    switch (n) {
      case "input":
        (i = Vl(e, i)), (r = Vl(e, r)), (l = []);
        break;
      case "select":
        (i = X({}, i, { value: void 0 })),
          (r = X({}, r, { value: void 0 })),
          (l = []);
        break;
      case "textarea":
        (i = Ul(e, i)), (r = Ul(e, r)), (l = []);
        break;
      default:
        typeof i.onClick != "function" &&
          typeof r.onClick == "function" &&
          (e.onclick = hi);
    }
    Yl(n, r);
    var s;
    n = null;
    for (u in i)
      if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
        if (u === "style") {
          var a = i[u];
          for (s in a) a.hasOwnProperty(s) && (n || (n = {}), (n[s] = ""));
        } else
          u !== "dangerouslySetInnerHTML" &&
            u !== "children" &&
            u !== "suppressContentEditableWarning" &&
            u !== "suppressHydrationWarning" &&
            u !== "autoFocus" &&
            (tr.hasOwnProperty(u)
              ? l || (l = [])
              : (l = l || []).push(u, null));
    for (u in r) {
      var o = r[u];
      if (
        ((a = i != null ? i[u] : void 0),
        r.hasOwnProperty(u) && o !== a && (o != null || a != null))
      )
        if (u === "style")
          if (a) {
            for (s in a)
              !a.hasOwnProperty(s) ||
                (o && o.hasOwnProperty(s)) ||
                (n || (n = {}), (n[s] = ""));
            for (s in o)
              o.hasOwnProperty(s) &&
                a[s] !== o[s] &&
                (n || (n = {}), (n[s] = o[s]));
          } else n || (l || (l = []), l.push(u, n)), (n = o);
        else
          u === "dangerouslySetInnerHTML"
            ? ((o = o ? o.__html : void 0),
              (a = a ? a.__html : void 0),
              o != null && a !== o && (l = l || []).push(u, o))
            : u === "children"
            ? (typeof o != "string" && typeof o != "number") ||
              (l = l || []).push(u, "" + o)
            : u !== "suppressContentEditableWarning" &&
              u !== "suppressHydrationWarning" &&
              (tr.hasOwnProperty(u)
                ? (o != null && u === "onScroll" && G("scroll", e),
                  l || a === o || (l = []))
                : (l = l || []).push(u, o));
    }
    n && (l = l || []).push("style", n);
    var u = l;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
td = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Fn(e, t) {
  if (!W)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          t.alternate !== null && (n = t), (t = t.sibling);
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          n.alternate !== null && (r = n), (n = n.sibling);
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function ce(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var i = e.child; i !== null; )
      (n |= i.lanes | i.childLanes),
        (r |= i.subtreeFlags & 14680064),
        (r |= i.flags & 14680064),
        (i.return = e),
        (i = i.sibling);
  else
    for (i = e.child; i !== null; )
      (n |= i.lanes | i.childLanes),
        (r |= i.subtreeFlags),
        (r |= i.flags),
        (i.return = e),
        (i = i.sibling);
  return (e.subtreeFlags |= r), (e.childLanes = n), t;
}
function $p(e, t, n) {
  var r = t.pendingProps;
  switch ((to(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return ce(t), null;
    case 1:
      return Se(t.type) && vi(), ce(t), null;
    case 3:
      return (
        (r = t.stateNode),
        Cn(),
        U(xe),
        U(fe),
        co(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (Fr(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), He !== null && (Ns(He), (He = null)))),
        ys(e, t),
        ce(t),
        null
      );
    case 5:
      uo(t);
      var i = Ft(pr.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        ed(e, t, n, r, i),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(N(166));
          return ce(t), null;
        }
        if (((e = Ft(Ke.current)), Fr(t))) {
          (r = t.stateNode), (n = t.type);
          var l = t.memoizedProps;
          switch (((r[Qe] = t), (r[dr] = l), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              G("cancel", r), G("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              G("load", r);
              break;
            case "video":
            case "audio":
              for (i = 0; i < Wn.length; i++) G(Wn[i], r);
              break;
            case "source":
              G("error", r);
              break;
            case "img":
            case "image":
            case "link":
              G("error", r), G("load", r);
              break;
            case "details":
              G("toggle", r);
              break;
            case "input":
              Ho(r, l), G("invalid", r);
              break;
            case "select":
              (r._wrapperState = { wasMultiple: !!l.multiple }),
                G("invalid", r);
              break;
            case "textarea":
              Uo(r, l), G("invalid", r);
          }
          Yl(n, l), (i = null);
          for (var s in l)
            if (l.hasOwnProperty(s)) {
              var a = l[s];
              s === "children"
                ? typeof a == "string"
                  ? r.textContent !== a &&
                    (l.suppressHydrationWarning !== !0 &&
                      Br(r.textContent, a, e),
                    (i = ["children", a]))
                  : typeof a == "number" &&
                    r.textContent !== "" + a &&
                    (l.suppressHydrationWarning !== !0 &&
                      Br(r.textContent, a, e),
                    (i = ["children", "" + a]))
                : tr.hasOwnProperty(s) &&
                  a != null &&
                  s === "onScroll" &&
                  G("scroll", r);
            }
          switch (n) {
            case "input":
              Lr(r), Go(r, l, !0);
              break;
            case "textarea":
              Lr(r), Wo(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof l.onClick == "function" && (r.onclick = hi);
          }
          (r = i), (t.updateQueue = r), r !== null && (t.flags |= 4);
        } else {
          (s = i.nodeType === 9 ? i : i.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = Au(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = s.createElement("div")),
                  (e.innerHTML = "<script></script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                ? (e = s.createElement(n, { is: r.is }))
                : ((e = s.createElement(n)),
                  n === "select" &&
                    ((s = e),
                    r.multiple
                      ? (s.multiple = !0)
                      : r.size && (s.size = r.size)))
              : (e = s.createElementNS(e, n)),
            (e[Qe] = t),
            (e[dr] = r),
            $c(e, t, !1, !1),
            (t.stateNode = e);
          e: {
            switch (((s = bl(n, r)), n)) {
              case "dialog":
                G("cancel", e), G("close", e), (i = r);
                break;
              case "iframe":
              case "object":
              case "embed":
                G("load", e), (i = r);
                break;
              case "video":
              case "audio":
                for (i = 0; i < Wn.length; i++) G(Wn[i], e);
                i = r;
                break;
              case "source":
                G("error", e), (i = r);
                break;
              case "img":
              case "image":
              case "link":
                G("error", e), G("load", e), (i = r);
                break;
              case "details":
                G("toggle", e), (i = r);
                break;
              case "input":
                Ho(e, r), (i = Vl(e, r)), G("invalid", e);
                break;
              case "option":
                i = r;
                break;
              case "select":
                (e._wrapperState = { wasMultiple: !!r.multiple }),
                  (i = X({}, r, { value: void 0 })),
                  G("invalid", e);
                break;
              case "textarea":
                Uo(e, r), (i = Ul(e, r)), G("invalid", e);
                break;
              default:
                i = r;
            }
            Yl(n, i), (a = i);
            for (l in a)
              if (a.hasOwnProperty(l)) {
                var o = a[l];
                l === "style"
                  ? Iu(e, o)
                  : l === "dangerouslySetInnerHTML"
                  ? ((o = o ? o.__html : void 0), o != null && Lu(e, o))
                  : l === "children"
                  ? typeof o == "string"
                    ? (n !== "textarea" || o !== "") && nr(e, o)
                    : typeof o == "number" && nr(e, "" + o)
                  : l !== "suppressContentEditableWarning" &&
                    l !== "suppressHydrationWarning" &&
                    l !== "autoFocus" &&
                    (tr.hasOwnProperty(l)
                      ? o != null && l === "onScroll" && G("scroll", e)
                      : o != null && Vs(e, l, o, s));
              }
            switch (n) {
              case "input":
                Lr(e), Go(e, r, !1);
                break;
              case "textarea":
                Lr(e), Wo(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + kt(r.value));
                break;
              case "select":
                (e.multiple = !!r.multiple),
                  (l = r.value),
                  l != null
                    ? fn(e, !!r.multiple, l, !1)
                    : r.defaultValue != null &&
                      fn(e, !!r.multiple, r.defaultValue, !0);
                break;
              default:
                typeof i.onClick == "function" && (e.onclick = hi);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return ce(t), null;
    case 6:
      if (e && t.stateNode != null) td(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(N(166));
        if (((n = Ft(pr.current)), Ft(Ke.current), Fr(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[Qe] = t),
            (l = r.nodeValue !== n) && ((e = ke), e !== null))
          )
            switch (e.tag) {
              case 3:
                Br(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  Br(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          l && (t.flags |= 4);
        } else
          (r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[Qe] = t),
            (t.stateNode = r);
      }
      return ce(t), null;
    case 13:
      if (
        (U(b),
        (r = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (W && Ne !== null && t.mode & 1 && !(t.flags & 128))
          wc(), Sn(), (t.flags |= 98560), (l = !1);
        else if (((l = Fr(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!l) throw Error(N(318));
            if (
              ((l = t.memoizedState),
              (l = l !== null ? l.dehydrated : null),
              !l)
            )
              throw Error(N(317));
            l[Qe] = t;
          } else
            Sn(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4);
          ce(t), (l = !1);
        } else He !== null && (Ns(He), (He = null)), (l = !0);
        if (!l) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || b.current & 1 ? re === 0 && (re = 3) : Co())),
          t.updateQueue !== null && (t.flags |= 4),
          ce(t),
          null);
    case 4:
      return (
        Cn(), ys(e, t), e === null && ur(t.stateNode.containerInfo), ce(t), null
      );
    case 10:
      return lo(t.type._context), ce(t), null;
    case 17:
      return Se(t.type) && vi(), ce(t), null;
    case 19:
      if ((U(b), (l = t.memoizedState), l === null)) return ce(t), null;
      if (((r = (t.flags & 128) !== 0), (s = l.rendering), s === null))
        if (r) Fn(l, !1);
        else {
          if (re !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((s = Ci(e)), s !== null)) {
                for (
                  t.flags |= 128,
                    Fn(l, !1),
                    r = s.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;

                )
                  (l = n),
                    (e = r),
                    (l.flags &= 14680066),
                    (s = l.alternate),
                    s === null
                      ? ((l.childLanes = 0),
                        (l.lanes = e),
                        (l.child = null),
                        (l.subtreeFlags = 0),
                        (l.memoizedProps = null),
                        (l.memoizedState = null),
                        (l.updateQueue = null),
                        (l.dependencies = null),
                        (l.stateNode = null))
                      : ((l.childLanes = s.childLanes),
                        (l.lanes = s.lanes),
                        (l.child = s.child),
                        (l.subtreeFlags = 0),
                        (l.deletions = null),
                        (l.memoizedProps = s.memoizedProps),
                        (l.memoizedState = s.memoizedState),
                        (l.updateQueue = s.updateQueue),
                        (l.type = s.type),
                        (e = s.dependencies),
                        (l.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling);
                return H(b, (b.current & 1) | 2), t.child;
              }
              e = e.sibling;
            }
          l.tail !== null &&
            q() > Pn &&
            ((t.flags |= 128), (r = !0), Fn(l, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = Ci(s)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              Fn(l, !0),
              l.tail === null && l.tailMode === "hidden" && !s.alternate && !W)
            )
              return ce(t), null;
          } else
            2 * q() - l.renderingStartTime > Pn &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), Fn(l, !1), (t.lanes = 4194304));
        l.isBackwards
          ? ((s.sibling = t.child), (t.child = s))
          : ((n = l.last),
            n !== null ? (n.sibling = s) : (t.child = s),
            (l.last = s));
      }
      return l.tail !== null
        ? ((t = l.tail),
          (l.rendering = t),
          (l.tail = t.sibling),
          (l.renderingStartTime = q()),
          (t.sibling = null),
          (n = b.current),
          H(b, r ? (n & 1) | 2 : n & 1),
          t)
        : (ce(t), null);
    case 22:
    case 23:
      return (
        Eo(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? Ce & 1073741824 && (ce(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : ce(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(N(156, t.tag));
}
function em(e, t) {
  switch ((to(t), t.tag)) {
    case 1:
      return (
        Se(t.type) && vi(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        Cn(),
        U(xe),
        U(fe),
        co(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return uo(t), null;
    case 13:
      if ((U(b), (e = t.memoizedState), e !== null && e.dehydrated !== null)) {
        if (t.alternate === null) throw Error(N(340));
        Sn();
      }
      return (
        (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return U(b), null;
    case 4:
      return Cn(), null;
    case 10:
      return lo(t.type._context), null;
    case 22:
    case 23:
      return Eo(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Gr = !1,
  de = !1,
  tm = typeof WeakSet == "function" ? WeakSet : Set,
  M = null;
function cn(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        K(e, t, r);
      }
    else n.current = null;
}
function ws(e, t, n) {
  try {
    n();
  } catch (r) {
    K(e, t, r);
  }
}
var _a = !1;
function nm(e, t) {
  if (((ns = fi), (e = sc()), $s(e))) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var i = r.anchorOffset,
            l = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, l.nodeType;
          } catch {
            n = null;
            break e;
          }
          var s = 0,
            a = -1,
            o = -1,
            u = 0,
            d = 0,
            f = e,
            m = null;
          t: for (;;) {
            for (
              var g;
              f !== n || (i !== 0 && f.nodeType !== 3) || (a = s + i),
                f !== l || (r !== 0 && f.nodeType !== 3) || (o = s + r),
                f.nodeType === 3 && (s += f.nodeValue.length),
                (g = f.firstChild) !== null;

            )
              (m = f), (f = g);
            for (;;) {
              if (f === e) break t;
              if (
                (m === n && ++u === i && (a = s),
                m === l && ++d === r && (o = s),
                (g = f.nextSibling) !== null)
              )
                break;
              (f = m), (m = f.parentNode);
            }
            f = g;
          }
          n = a === -1 || o === -1 ? null : { start: a, end: o };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (rs = { focusedElem: e, selectionRange: n }, fi = !1, M = t; M !== null; )
    if (((t = M), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      (e.return = t), (M = e);
    else
      for (; M !== null; ) {
        t = M;
        try {
          var y = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (y !== null) {
                  var w = y.memoizedProps,
                    E = y.memoizedState,
                    p = t.stateNode,
                    h = p.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? w : Fe(t.type, w),
                      E
                    );
                  p.__reactInternalSnapshotBeforeUpdate = h;
                }
                break;
              case 3:
                var v = t.stateNode.containerInfo;
                v.nodeType === 1
                  ? (v.textContent = "")
                  : v.nodeType === 9 &&
                    v.documentElement &&
                    v.removeChild(v.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(N(163));
            }
        } catch (x) {
          K(t, t.return, x);
        }
        if (((e = t.sibling), e !== null)) {
          (e.return = t.return), (M = e);
          break;
        }
        M = t.return;
      }
  return (y = _a), (_a = !1), y;
}
function Jn(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var i = (r = r.next);
    do {
      if ((i.tag & e) === e) {
        var l = i.destroy;
        (i.destroy = void 0), l !== void 0 && ws(t, n, l);
      }
      i = i.next;
    } while (i !== r);
  }
}
function Yi(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function xs(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function nd(e) {
  var t = e.alternate;
  t !== null && ((e.alternate = null), nd(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[Qe], delete t[dr], delete t[ss], delete t[Bp], delete t[Fp])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null);
}
function rd(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function za(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || rd(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      (e.child.return = e), (e = e.child);
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Ss(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    (e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = hi));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (Ss(e, t, n), e = e.sibling; e !== null; ) Ss(e, t, n), (e = e.sibling);
}
function Es(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && ((e = e.child), e !== null))
    for (Es(e, t, n), e = e.sibling; e !== null; ) Es(e, t, n), (e = e.sibling);
}
var se = null,
  Ve = !1;
function at(e, t, n) {
  for (n = n.child; n !== null; ) id(e, t, n), (n = n.sibling);
}
function id(e, t, n) {
  if (Xe && typeof Xe.onCommitFiberUnmount == "function")
    try {
      Xe.onCommitFiberUnmount(Ri, n);
    } catch {}
  switch (n.tag) {
    case 5:
      de || cn(n, t);
    case 6:
      var r = se,
        i = Ve;
      (se = null),
        at(e, t, n),
        (se = r),
        (Ve = i),
        se !== null &&
          (Ve
            ? ((e = se),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : se.removeChild(n.stateNode));
      break;
    case 18:
      se !== null &&
        (Ve
          ? ((e = se),
            (n = n.stateNode),
            e.nodeType === 8
              ? gl(e.parentNode, n)
              : e.nodeType === 1 && gl(e, n),
            sr(e))
          : gl(se, n.stateNode));
      break;
    case 4:
      (r = se),
        (i = Ve),
        (se = n.stateNode.containerInfo),
        (Ve = !0),
        at(e, t, n),
        (se = r),
        (Ve = i);
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !de &&
        ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        i = r = r.next;
        do {
          var l = i,
            s = l.destroy;
          (l = l.tag),
            s !== void 0 && (l & 2 || l & 4) && ws(n, t, s),
            (i = i.next);
        } while (i !== r);
      }
      at(e, t, n);
      break;
    case 1:
      if (
        !de &&
        (cn(n, t),
        (r = n.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          (r.props = n.memoizedProps),
            (r.state = n.memoizedState),
            r.componentWillUnmount();
        } catch (a) {
          K(n, t, a);
        }
      at(e, t, n);
      break;
    case 21:
      at(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((de = (r = de) || n.memoizedState !== null), at(e, t, n), (de = r))
        : at(e, t, n);
      break;
    default:
      at(e, t, n);
  }
}
function Oa(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new tm()),
      t.forEach(function (r) {
        var i = dm.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(i, i));
      });
  }
}
function Be(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var i = n[r];
      try {
        var l = e,
          s = t,
          a = s;
        e: for (; a !== null; ) {
          switch (a.tag) {
            case 5:
              (se = a.stateNode), (Ve = !1);
              break e;
            case 3:
              (se = a.stateNode.containerInfo), (Ve = !0);
              break e;
            case 4:
              (se = a.stateNode.containerInfo), (Ve = !0);
              break e;
          }
          a = a.return;
        }
        if (se === null) throw Error(N(160));
        id(l, s, i), (se = null), (Ve = !1);
        var o = i.alternate;
        o !== null && (o.return = null), (i.return = null);
      } catch (u) {
        K(i, t, u);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) ld(t, e), (t = t.sibling);
}
function ld(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((Be(t, e), Ye(e), r & 4)) {
        try {
          Jn(3, e, e.return), Yi(3, e);
        } catch (w) {
          K(e, e.return, w);
        }
        try {
          Jn(5, e, e.return);
        } catch (w) {
          K(e, e.return, w);
        }
      }
      break;
    case 1:
      Be(t, e), Ye(e), r & 512 && n !== null && cn(n, n.return);
      break;
    case 5:
      if (
        (Be(t, e),
        Ye(e),
        r & 512 && n !== null && cn(n, n.return),
        e.flags & 32)
      ) {
        var i = e.stateNode;
        try {
          nr(i, "");
        } catch (w) {
          K(e, e.return, w);
        }
      }
      if (r & 4 && ((i = e.stateNode), i != null)) {
        var l = e.memoizedProps,
          s = n !== null ? n.memoizedProps : l,
          a = e.type,
          o = e.updateQueue;
        if (((e.updateQueue = null), o !== null))
          try {
            a === "input" && l.type === "radio" && l.name != null && ku(i, l),
              bl(a, s);
            var u = bl(a, l);
            for (s = 0; s < o.length; s += 2) {
              var d = o[s],
                f = o[s + 1];
              d === "style"
                ? Iu(i, f)
                : d === "dangerouslySetInnerHTML"
                ? Lu(i, f)
                : d === "children"
                ? nr(i, f)
                : Vs(i, d, f, u);
            }
            switch (a) {
              case "input":
                Hl(i, l);
                break;
              case "textarea":
                ju(i, l);
                break;
              case "select":
                var m = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!l.multiple;
                var g = l.value;
                g != null
                  ? fn(i, !!l.multiple, g, !1)
                  : m !== !!l.multiple &&
                    (l.defaultValue != null
                      ? fn(i, !!l.multiple, l.defaultValue, !0)
                      : fn(i, !!l.multiple, l.multiple ? [] : "", !1));
            }
            i[dr] = l;
          } catch (w) {
            K(e, e.return, w);
          }
      }
      break;
    case 6:
      if ((Be(t, e), Ye(e), r & 4)) {
        if (e.stateNode === null) throw Error(N(162));
        (i = e.stateNode), (l = e.memoizedProps);
        try {
          i.nodeValue = l;
        } catch (w) {
          K(e, e.return, w);
        }
      }
      break;
    case 3:
      if (
        (Be(t, e), Ye(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          sr(t.containerInfo);
        } catch (w) {
          K(e, e.return, w);
        }
      break;
    case 4:
      Be(t, e), Ye(e);
      break;
    case 13:
      Be(t, e),
        Ye(e),
        (i = e.child),
        i.flags & 8192 &&
          ((l = i.memoizedState !== null),
          (i.stateNode.isHidden = l),
          !l ||
            (i.alternate !== null && i.alternate.memoizedState !== null) ||
            (xo = q())),
        r & 4 && Oa(e);
      break;
    case 22:
      if (
        ((d = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((de = (u = de) || d), Be(t, e), (de = u)) : Be(t, e),
        Ye(e),
        r & 8192)
      ) {
        if (
          ((u = e.memoizedState !== null),
          (e.stateNode.isHidden = u) && !d && e.mode & 1)
        )
          for (M = e, d = e.child; d !== null; ) {
            for (f = M = d; M !== null; ) {
              switch (((m = M), (g = m.child), m.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Jn(4, m, m.return);
                  break;
                case 1:
                  cn(m, m.return);
                  var y = m.stateNode;
                  if (typeof y.componentWillUnmount == "function") {
                    (r = m), (n = m.return);
                    try {
                      (t = r),
                        (y.props = t.memoizedProps),
                        (y.state = t.memoizedState),
                        y.componentWillUnmount();
                    } catch (w) {
                      K(r, n, w);
                    }
                  }
                  break;
                case 5:
                  cn(m, m.return);
                  break;
                case 22:
                  if (m.memoizedState !== null) {
                    Ra(f);
                    continue;
                  }
              }
              g !== null ? ((g.return = m), (M = g)) : Ra(f);
            }
            d = d.sibling;
          }
        e: for (d = null, f = e; ; ) {
          if (f.tag === 5) {
            if (d === null) {
              d = f;
              try {
                (i = f.stateNode),
                  u
                    ? ((l = i.style),
                      typeof l.setProperty == "function"
                        ? l.setProperty("display", "none", "important")
                        : (l.display = "none"))
                    : ((a = f.stateNode),
                      (o = f.memoizedProps.style),
                      (s =
                        o != null && o.hasOwnProperty("display")
                          ? o.display
                          : null),
                      (a.style.display = Mu("display", s)));
              } catch (w) {
                K(e, e.return, w);
              }
            }
          } else if (f.tag === 6) {
            if (d === null)
              try {
                f.stateNode.nodeValue = u ? "" : f.memoizedProps;
              } catch (w) {
                K(e, e.return, w);
              }
          } else if (
            ((f.tag !== 22 && f.tag !== 23) ||
              f.memoizedState === null ||
              f === e) &&
            f.child !== null
          ) {
            (f.child.return = f), (f = f.child);
            continue;
          }
          if (f === e) break e;
          for (; f.sibling === null; ) {
            if (f.return === null || f.return === e) break e;
            d === f && (d = null), (f = f.return);
          }
          d === f && (d = null), (f.sibling.return = f.return), (f = f.sibling);
        }
      }
      break;
    case 19:
      Be(t, e), Ye(e), r & 4 && Oa(e);
      break;
    case 21:
      break;
    default:
      Be(t, e), Ye(e);
  }
}
function Ye(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (rd(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(N(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          r.flags & 32 && (nr(i, ""), (r.flags &= -33));
          var l = za(e);
          Es(e, l, i);
          break;
        case 3:
        case 4:
          var s = r.stateNode.containerInfo,
            a = za(e);
          Ss(e, a, s);
          break;
        default:
          throw Error(N(161));
      }
    } catch (o) {
      K(e, e.return, o);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function rm(e, t, n) {
  (M = e), sd(e);
}
function sd(e, t, n) {
  for (var r = (e.mode & 1) !== 0; M !== null; ) {
    var i = M,
      l = i.child;
    if (i.tag === 22 && r) {
      var s = i.memoizedState !== null || Gr;
      if (!s) {
        var a = i.alternate,
          o = (a !== null && a.memoizedState !== null) || de;
        a = Gr;
        var u = de;
        if (((Gr = s), (de = o) && !u))
          for (M = i; M !== null; )
            (s = M),
              (o = s.child),
              s.tag === 22 && s.memoizedState !== null
                ? Ba(i)
                : o !== null
                ? ((o.return = s), (M = o))
                : Ba(i);
        for (; l !== null; ) (M = l), sd(l), (l = l.sibling);
        (M = i), (Gr = a), (de = u);
      }
      Da(e);
    } else
      i.subtreeFlags & 8772 && l !== null ? ((l.return = i), (M = l)) : Da(e);
  }
}
function Da(e) {
  for (; M !== null; ) {
    var t = M;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              de || Yi(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !de)
                if (n === null) r.componentDidMount();
                else {
                  var i =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : Fe(t.type, n.memoizedProps);
                  r.componentDidUpdate(
                    i,
                    n.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate
                  );
                }
              var l = t.updateQueue;
              l !== null && xa(t, l, r);
              break;
            case 3:
              var s = t.updateQueue;
              if (s !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                xa(t, s, n);
              }
              break;
            case 5:
              var a = t.stateNode;
              if (n === null && t.flags & 4) {
                n = a;
                var o = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    o.autoFocus && n.focus();
                    break;
                  case "img":
                    o.src && (n.src = o.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var u = t.alternate;
                if (u !== null) {
                  var d = u.memoizedState;
                  if (d !== null) {
                    var f = d.dehydrated;
                    f !== null && sr(f);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(N(163));
          }
        de || (t.flags & 512 && xs(t));
      } catch (m) {
        K(t, t.return, m);
      }
    }
    if (t === e) {
      M = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      (n.return = t.return), (M = n);
      break;
    }
    M = t.return;
  }
}
function Ra(e) {
  for (; M !== null; ) {
    var t = M;
    if (t === e) {
      M = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      (n.return = t.return), (M = n);
      break;
    }
    M = t.return;
  }
}
function Ba(e) {
  for (; M !== null; ) {
    var t = M;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Yi(4, t);
          } catch (o) {
            K(t, n, o);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var i = t.return;
            try {
              r.componentDidMount();
            } catch (o) {
              K(t, i, o);
            }
          }
          var l = t.return;
          try {
            xs(t);
          } catch (o) {
            K(t, l, o);
          }
          break;
        case 5:
          var s = t.return;
          try {
            xs(t);
          } catch (o) {
            K(t, s, o);
          }
      }
    } catch (o) {
      K(t, t.return, o);
    }
    if (t === e) {
      M = null;
      break;
    }
    var a = t.sibling;
    if (a !== null) {
      (a.return = t.return), (M = a);
      break;
    }
    M = t.return;
  }
}
var im = Math.ceil,
  Ni = ot.ReactCurrentDispatcher,
  yo = ot.ReactCurrentOwner,
  Oe = ot.ReactCurrentBatchConfig,
  B = 0,
  le = null,
  $ = null,
  oe = 0,
  Ce = 0,
  dn = Lt(0),
  re = 0,
  gr = null,
  Yt = 0,
  bi = 0,
  wo = 0,
  Zn = null,
  ye = null,
  xo = 0,
  Pn = 1 / 0,
  Je = null,
  ki = !1,
  Cs = null,
  Ct = null,
  Ur = !1,
  ht = null,
  ji = 0,
  $n = 0,
  Ts = null,
  ni = -1,
  ri = 0;
function me() {
  return B & 6 ? q() : ni !== -1 ? ni : (ni = q());
}
function Tt(e) {
  return e.mode & 1
    ? B & 2 && oe !== 0
      ? oe & -oe
      : Hp.transition !== null
      ? (ri === 0 && (ri = Wu()), ri)
      : ((e = F),
        e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : Ju(e.type))),
        e)
    : 1;
}
function Ue(e, t, n, r) {
  if (50 < $n) throw (($n = 0), (Ts = null), Error(N(185)));
  Sr(e, n, r),
    (!(B & 2) || e !== le) &&
      (e === le && (!(B & 2) && (bi |= n), re === 4 && pt(e, oe)),
      Ee(e, r),
      n === 1 && B === 0 && !(t.mode & 1) && ((Pn = q() + 500), Gi && Mt()));
}
function Ee(e, t) {
  var n = e.callbackNode;
  Hf(e, t);
  var r = di(e, e === le ? oe : 0);
  if (r === 0)
    n !== null && Qo(n), (e.callbackNode = null), (e.callbackPriority = 0);
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && Qo(n), t === 1))
      e.tag === 0 ? Vp(Fa.bind(null, e)) : vc(Fa.bind(null, e)),
        Dp(function () {
          !(B & 6) && Mt();
        }),
        (n = null);
    else {
      switch (Yu(r)) {
        case 1:
          n = Ys;
          break;
        case 4:
          n = Gu;
          break;
        case 16:
          n = ci;
          break;
        case 536870912:
          n = Uu;
          break;
        default:
          n = ci;
      }
      n = md(n, od.bind(null, e));
    }
    (e.callbackPriority = t), (e.callbackNode = n);
  }
}
function od(e, t) {
  if (((ni = -1), (ri = 0), B & 6)) throw Error(N(327));
  var n = e.callbackNode;
  if (gn() && e.callbackNode !== n) return null;
  var r = di(e, e === le ? oe : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Ai(e, r);
  else {
    t = r;
    var i = B;
    B |= 2;
    var l = ud();
    (le !== e || oe !== t) && ((Je = null), (Pn = q() + 500), Vt(e, t));
    do
      try {
        om();
        break;
      } catch (a) {
        ad(e, a);
      }
    while (!0);
    io(),
      (Ni.current = l),
      (B = i),
      $ !== null ? (t = 0) : ((le = null), (oe = 0), (t = re));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((i = Jl(e)), i !== 0 && ((r = i), (t = Ps(e, i)))), t === 1)
    )
      throw ((n = gr), Vt(e, 0), pt(e, r), Ee(e, q()), n);
    if (t === 6) pt(e, r);
    else {
      if (
        ((i = e.current.alternate),
        !(r & 30) &&
          !lm(i) &&
          ((t = Ai(e, r)),
          t === 2 && ((l = Jl(e)), l !== 0 && ((r = l), (t = Ps(e, l)))),
          t === 1))
      )
        throw ((n = gr), Vt(e, 0), pt(e, r), Ee(e, q()), n);
      switch (((e.finishedWork = i), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(N(345));
        case 2:
          Dt(e, ye, Je);
          break;
        case 3:
          if (
            (pt(e, r), (r & 130023424) === r && ((t = xo + 500 - q()), 10 < t))
          ) {
            if (di(e, 0) !== 0) break;
            if (((i = e.suspendedLanes), (i & r) !== r)) {
              me(), (e.pingedLanes |= e.suspendedLanes & i);
              break;
            }
            e.timeoutHandle = ls(Dt.bind(null, e, ye, Je), t);
            break;
          }
          Dt(e, ye, Je);
          break;
        case 4:
          if ((pt(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, i = -1; 0 < r; ) {
            var s = 31 - Ge(r);
            (l = 1 << s), (s = t[s]), s > i && (i = s), (r &= ~l);
          }
          if (
            ((r = i),
            (r = q() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                ? 480
                : 1080 > r
                ? 1080
                : 1920 > r
                ? 1920
                : 3e3 > r
                ? 3e3
                : 4320 > r
                ? 4320
                : 1960 * im(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = ls(Dt.bind(null, e, ye, Je), r);
            break;
          }
          Dt(e, ye, Je);
          break;
        case 5:
          Dt(e, ye, Je);
          break;
        default:
          throw Error(N(329));
      }
    }
  }
  return Ee(e, q()), e.callbackNode === n ? od.bind(null, e) : null;
}
function Ps(e, t) {
  var n = Zn;
  return (
    e.current.memoizedState.isDehydrated && (Vt(e, t).flags |= 256),
    (e = Ai(e, t)),
    e !== 2 && ((t = ye), (ye = n), t !== null && Ns(t)),
    e
  );
}
function Ns(e) {
  ye === null ? (ye = e) : ye.push.apply(ye, e);
}
function lm(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var i = n[r],
            l = i.getSnapshot;
          i = i.value;
          try {
            if (!We(l(), i)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
      (n.return = t), (t = n);
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
  }
  return !0;
}
function pt(e, t) {
  for (
    t &= ~wo,
      t &= ~bi,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;

  ) {
    var n = 31 - Ge(t),
      r = 1 << n;
    (e[n] = -1), (t &= ~r);
  }
}
function Fa(e) {
  if (B & 6) throw Error(N(327));
  gn();
  var t = di(e, 0);
  if (!(t & 1)) return Ee(e, q()), null;
  var n = Ai(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Jl(e);
    r !== 0 && ((t = r), (n = Ps(e, r)));
  }
  if (n === 1) throw ((n = gr), Vt(e, 0), pt(e, t), Ee(e, q()), n);
  if (n === 6) throw Error(N(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    Dt(e, ye, Je),
    Ee(e, q()),
    null
  );
}
function So(e, t) {
  var n = B;
  B |= 1;
  try {
    return e(t);
  } finally {
    (B = n), B === 0 && ((Pn = q() + 500), Gi && Mt());
  }
}
function bt(e) {
  ht !== null && ht.tag === 0 && !(B & 6) && gn();
  var t = B;
  B |= 1;
  var n = Oe.transition,
    r = F;
  try {
    if (((Oe.transition = null), (F = 1), e)) return e();
  } finally {
    (F = r), (Oe.transition = n), (B = t), !(B & 6) && Mt();
  }
}
function Eo() {
  (Ce = dn.current), U(dn);
}
function Vt(e, t) {
  (e.finishedWork = null), (e.finishedLanes = 0);
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), Op(n)), $ !== null))
    for (n = $.return; n !== null; ) {
      var r = n;
      switch ((to(r), r.tag)) {
        case 1:
          (r = r.type.childContextTypes), r != null && vi();
          break;
        case 3:
          Cn(), U(xe), U(fe), co();
          break;
        case 5:
          uo(r);
          break;
        case 4:
          Cn();
          break;
        case 13:
          U(b);
          break;
        case 19:
          U(b);
          break;
        case 10:
          lo(r.type._context);
          break;
        case 22:
        case 23:
          Eo();
      }
      n = n.return;
    }
  if (
    ((le = e),
    ($ = e = Pt(e.current, null)),
    (oe = Ce = t),
    (re = 0),
    (gr = null),
    (wo = bi = Yt = 0),
    (ye = Zn = null),
    Bt !== null)
  ) {
    for (t = 0; t < Bt.length; t++)
      if (((n = Bt[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var i = r.next,
          l = n.pending;
        if (l !== null) {
          var s = l.next;
          (l.next = i), (r.next = s);
        }
        n.pending = r;
      }
    Bt = null;
  }
  return e;
}
function ad(e, t) {
  do {
    var n = $;
    try {
      if ((io(), ($r.current = Pi), Ti)) {
        for (var r = Q.memoizedState; r !== null; ) {
          var i = r.queue;
          i !== null && (i.pending = null), (r = r.next);
        }
        Ti = !1;
      }
      if (
        ((Wt = 0),
        (ie = ne = Q = null),
        (qn = !1),
        (mr = 0),
        (yo.current = null),
        n === null || n.return === null)
      ) {
        (re = 1), (gr = t), ($ = null);
        break;
      }
      e: {
        var l = e,
          s = n.return,
          a = n,
          o = t;
        if (
          ((t = oe),
          (a.flags |= 32768),
          o !== null && typeof o == "object" && typeof o.then == "function")
        ) {
          var u = o,
            d = a,
            f = d.tag;
          if (!(d.mode & 1) && (f === 0 || f === 11 || f === 15)) {
            var m = d.alternate;
            m
              ? ((d.updateQueue = m.updateQueue),
                (d.memoizedState = m.memoizedState),
                (d.lanes = m.lanes))
              : ((d.updateQueue = null), (d.memoizedState = null));
          }
          var g = Na(s);
          if (g !== null) {
            (g.flags &= -257),
              ka(g, s, a, l, t),
              g.mode & 1 && Pa(l, u, t),
              (t = g),
              (o = u);
            var y = t.updateQueue;
            if (y === null) {
              var w = new Set();
              w.add(o), (t.updateQueue = w);
            } else y.add(o);
            break e;
          } else {
            if (!(t & 1)) {
              Pa(l, u, t), Co();
              break e;
            }
            o = Error(N(426));
          }
        } else if (W && a.mode & 1) {
          var E = Na(s);
          if (E !== null) {
            !(E.flags & 65536) && (E.flags |= 256),
              ka(E, s, a, l, t),
              no(Tn(o, a));
            break e;
          }
        }
        (l = o = Tn(o, a)),
          re !== 4 && (re = 2),
          Zn === null ? (Zn = [l]) : Zn.push(l),
          (l = s);
        do {
          switch (l.tag) {
            case 3:
              (l.flags |= 65536), (t &= -t), (l.lanes |= t);
              var p = Yc(l, o, t);
              wa(l, p);
              break e;
            case 1:
              a = o;
              var h = l.type,
                v = l.stateNode;
              if (
                !(l.flags & 128) &&
                (typeof h.getDerivedStateFromError == "function" ||
                  (v !== null &&
                    typeof v.componentDidCatch == "function" &&
                    (Ct === null || !Ct.has(v))))
              ) {
                (l.flags |= 65536), (t &= -t), (l.lanes |= t);
                var x = bc(l, a, t);
                wa(l, x);
                break e;
              }
          }
          l = l.return;
        } while (l !== null);
      }
      dd(n);
    } catch (S) {
      (t = S), $ === n && n !== null && ($ = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function ud() {
  var e = Ni.current;
  return (Ni.current = Pi), e === null ? Pi : e;
}
function Co() {
  (re === 0 || re === 3 || re === 2) && (re = 4),
    le === null || (!(Yt & 268435455) && !(bi & 268435455)) || pt(le, oe);
}
function Ai(e, t) {
  var n = B;
  B |= 2;
  var r = ud();
  (le !== e || oe !== t) && ((Je = null), Vt(e, t));
  do
    try {
      sm();
      break;
    } catch (i) {
      ad(e, i);
    }
  while (!0);
  if ((io(), (B = n), (Ni.current = r), $ !== null)) throw Error(N(261));
  return (le = null), (oe = 0), re;
}
function sm() {
  for (; $ !== null; ) cd($);
}
function om() {
  for (; $ !== null && !If(); ) cd($);
}
function cd(e) {
  var t = pd(e.alternate, e, Ce);
  (e.memoizedProps = e.pendingProps),
    t === null ? dd(e) : ($ = t),
    (yo.current = null);
}
function dd(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = em(n, t)), n !== null)) {
        (n.flags &= 32767), ($ = n);
        return;
      }
      if (e !== null)
        (e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null);
      else {
        (re = 6), ($ = null);
        return;
      }
    } else if (((n = $p(n, t, Ce)), n !== null)) {
      $ = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      $ = t;
      return;
    }
    $ = t = e;
  } while (t !== null);
  re === 0 && (re = 5);
}
function Dt(e, t, n) {
  var r = F,
    i = Oe.transition;
  try {
    (Oe.transition = null), (F = 1), am(e, t, n, r);
  } finally {
    (Oe.transition = i), (F = r);
  }
  return null;
}
function am(e, t, n, r) {
  do gn();
  while (ht !== null);
  if (B & 6) throw Error(N(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(N(177));
  (e.callbackNode = null), (e.callbackPriority = 0);
  var l = n.lanes | n.childLanes;
  if (
    (Gf(e, l),
    e === le && (($ = le = null), (oe = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      Ur ||
      ((Ur = !0),
      md(ci, function () {
        return gn(), null;
      })),
    (l = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || l)
  ) {
    (l = Oe.transition), (Oe.transition = null);
    var s = F;
    F = 1;
    var a = B;
    (B |= 4),
      (yo.current = null),
      nm(e, n),
      ld(n, e),
      jp(rs),
      (fi = !!ns),
      (rs = ns = null),
      (e.current = n),
      rm(n),
      _f(),
      (B = a),
      (F = s),
      (Oe.transition = l);
  } else e.current = n;
  if (
    (Ur && ((Ur = !1), (ht = e), (ji = i)),
    (l = e.pendingLanes),
    l === 0 && (Ct = null),
    Df(n.stateNode),
    Ee(e, q()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      (i = t[n]), r(i.value, { componentStack: i.stack, digest: i.digest });
  if (ki) throw ((ki = !1), (e = Cs), (Cs = null), e);
  return (
    ji & 1 && e.tag !== 0 && gn(),
    (l = e.pendingLanes),
    l & 1 ? (e === Ts ? $n++ : (($n = 0), (Ts = e))) : ($n = 0),
    Mt(),
    null
  );
}
function gn() {
  if (ht !== null) {
    var e = Yu(ji),
      t = Oe.transition,
      n = F;
    try {
      if (((Oe.transition = null), (F = 16 > e ? 16 : e), ht === null))
        var r = !1;
      else {
        if (((e = ht), (ht = null), (ji = 0), B & 6)) throw Error(N(331));
        var i = B;
        for (B |= 4, M = e.current; M !== null; ) {
          var l = M,
            s = l.child;
          if (M.flags & 16) {
            var a = l.deletions;
            if (a !== null) {
              for (var o = 0; o < a.length; o++) {
                var u = a[o];
                for (M = u; M !== null; ) {
                  var d = M;
                  switch (d.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Jn(8, d, l);
                  }
                  var f = d.child;
                  if (f !== null) (f.return = d), (M = f);
                  else
                    for (; M !== null; ) {
                      d = M;
                      var m = d.sibling,
                        g = d.return;
                      if ((nd(d), d === u)) {
                        M = null;
                        break;
                      }
                      if (m !== null) {
                        (m.return = g), (M = m);
                        break;
                      }
                      M = g;
                    }
                }
              }
              var y = l.alternate;
              if (y !== null) {
                var w = y.child;
                if (w !== null) {
                  y.child = null;
                  do {
                    var E = w.sibling;
                    (w.sibling = null), (w = E);
                  } while (w !== null);
                }
              }
              M = l;
            }
          }
          if (l.subtreeFlags & 2064 && s !== null) (s.return = l), (M = s);
          else
            e: for (; M !== null; ) {
              if (((l = M), l.flags & 2048))
                switch (l.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Jn(9, l, l.return);
                }
              var p = l.sibling;
              if (p !== null) {
                (p.return = l.return), (M = p);
                break e;
              }
              M = l.return;
            }
        }
        var h = e.current;
        for (M = h; M !== null; ) {
          s = M;
          var v = s.child;
          if (s.subtreeFlags & 2064 && v !== null) (v.return = s), (M = v);
          else
            e: for (s = h; M !== null; ) {
              if (((a = M), a.flags & 2048))
                try {
                  switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Yi(9, a);
                  }
                } catch (S) {
                  K(a, a.return, S);
                }
              if (a === s) {
                M = null;
                break e;
              }
              var x = a.sibling;
              if (x !== null) {
                (x.return = a.return), (M = x);
                break e;
              }
              M = a.return;
            }
        }
        if (
          ((B = i), Mt(), Xe && typeof Xe.onPostCommitFiberRoot == "function")
        )
          try {
            Xe.onPostCommitFiberRoot(Ri, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      (F = n), (Oe.transition = t);
    }
  }
  return !1;
}
function Va(e, t, n) {
  (t = Tn(n, t)),
    (t = Yc(e, t, 1)),
    (e = Et(e, t, 1)),
    (t = me()),
    e !== null && (Sr(e, 1, t), Ee(e, t));
}
function K(e, t, n) {
  if (e.tag === 3) Va(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        Va(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (Ct === null || !Ct.has(r)))
        ) {
          (e = Tn(n, e)),
            (e = bc(t, e, 1)),
            (t = Et(t, e, 1)),
            (e = me()),
            t !== null && (Sr(t, 1, e), Ee(t, e));
          break;
        }
      }
      t = t.return;
    }
}
function um(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t),
    (t = me()),
    (e.pingedLanes |= e.suspendedLanes & n),
    le === e &&
      (oe & n) === n &&
      (re === 4 || (re === 3 && (oe & 130023424) === oe && 500 > q() - xo)
        ? Vt(e, 0)
        : (wo |= n)),
    Ee(e, t);
}
function fd(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = _r), (_r <<= 1), !(_r & 130023424) && (_r = 4194304))
      : (t = 1));
  var n = me();
  (e = lt(e, t)), e !== null && (Sr(e, t, n), Ee(e, n));
}
function cm(e) {
  var t = e.memoizedState,
    n = 0;
  t !== null && (n = t.retryLane), fd(e, n);
}
function dm(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        i = e.memoizedState;
      i !== null && (n = i.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(N(314));
  }
  r !== null && r.delete(t), fd(e, n);
}
var pd;
pd = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || xe.current) we = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return (we = !1), Zp(e, t, n);
      we = !!(e.flags & 131072);
    }
  else (we = !1), W && t.flags & 1048576 && gc(t, wi, t.index);
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      ti(e, t), (e = t.pendingProps);
      var i = xn(t, fe.current);
      vn(t, n), (i = po(null, t, r, e, i, n));
      var l = mo();
      return (
        (t.flags |= 1),
        typeof i == "object" &&
        i !== null &&
        typeof i.render == "function" &&
        i.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            Se(r) ? ((l = !0), gi(t)) : (l = !1),
            (t.memoizedState =
              i.state !== null && i.state !== void 0 ? i.state : null),
            oo(t),
            (i.updater = Wi),
            (t.stateNode = i),
            (i._reactInternals = t),
            fs(t, r, e, n),
            (t = hs(null, t, r, !0, l, n)))
          : ((t.tag = 0), W && l && eo(t), pe(null, t, i, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (ti(e, t),
          (e = t.pendingProps),
          (i = r._init),
          (r = i(r._payload)),
          (t.type = r),
          (i = t.tag = pm(r)),
          (e = Fe(r, e)),
          i)
        ) {
          case 0:
            t = ms(null, t, r, e, n);
            break e;
          case 1:
            t = La(null, t, r, e, n);
            break e;
          case 11:
            t = ja(null, t, r, e, n);
            break e;
          case 14:
            t = Aa(null, t, r, Fe(r.type, e), n);
            break e;
        }
        throw Error(N(306, r, ""));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : Fe(r, i)),
        ms(e, t, r, i, n)
      );
    case 1:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : Fe(r, i)),
        La(e, t, r, i, n)
      );
    case 3:
      e: {
        if ((qc(t), e === null)) throw Error(N(387));
        (r = t.pendingProps),
          (l = t.memoizedState),
          (i = l.element),
          Cc(e, t),
          Ei(t, r, null, n);
        var s = t.memoizedState;
        if (((r = s.element), l.isDehydrated))
          if (
            ((l = {
              element: r,
              isDehydrated: !1,
              cache: s.cache,
              pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
              transitions: s.transitions,
            }),
            (t.updateQueue.baseState = l),
            (t.memoizedState = l),
            t.flags & 256)
          ) {
            (i = Tn(Error(N(423)), t)), (t = Ma(e, t, r, n, i));
            break e;
          } else if (r !== i) {
            (i = Tn(Error(N(424)), t)), (t = Ma(e, t, r, n, i));
            break e;
          } else
            for (
              Ne = St(t.stateNode.containerInfo.firstChild),
                ke = t,
                W = !0,
                He = null,
                n = Sc(t, null, r, n),
                t.child = n;
              n;

            )
              (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
        else {
          if ((Sn(), r === i)) {
            t = st(e, t, n);
            break e;
          }
          pe(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        Tc(t),
        e === null && us(t),
        (r = t.type),
        (i = t.pendingProps),
        (l = e !== null ? e.memoizedProps : null),
        (s = i.children),
        is(r, i) ? (s = null) : l !== null && is(r, l) && (t.flags |= 32),
        Kc(e, t),
        pe(e, t, s, n),
        t.child
      );
    case 6:
      return e === null && us(t), null;
    case 13:
      return Jc(e, t, n);
    case 4:
      return (
        ao(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = En(t, null, r, n)) : pe(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : Fe(r, i)),
        ja(e, t, r, i, n)
      );
    case 7:
      return pe(e, t, t.pendingProps, n), t.child;
    case 8:
      return pe(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return pe(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (i = t.pendingProps),
          (l = t.memoizedProps),
          (s = i.value),
          H(xi, r._currentValue),
          (r._currentValue = s),
          l !== null)
        )
          if (We(l.value, s)) {
            if (l.children === i.children && !xe.current) {
              t = st(e, t, n);
              break e;
            }
          } else
            for (l = t.child, l !== null && (l.return = t); l !== null; ) {
              var a = l.dependencies;
              if (a !== null) {
                s = l.child;
                for (var o = a.firstContext; o !== null; ) {
                  if (o.context === r) {
                    if (l.tag === 1) {
                      (o = nt(-1, n & -n)), (o.tag = 2);
                      var u = l.updateQueue;
                      if (u !== null) {
                        u = u.shared;
                        var d = u.pending;
                        d === null
                          ? (o.next = o)
                          : ((o.next = d.next), (d.next = o)),
                          (u.pending = o);
                      }
                    }
                    (l.lanes |= n),
                      (o = l.alternate),
                      o !== null && (o.lanes |= n),
                      cs(l.return, n, t),
                      (a.lanes |= n);
                    break;
                  }
                  o = o.next;
                }
              } else if (l.tag === 10) s = l.type === t.type ? null : l.child;
              else if (l.tag === 18) {
                if (((s = l.return), s === null)) throw Error(N(341));
                (s.lanes |= n),
                  (a = s.alternate),
                  a !== null && (a.lanes |= n),
                  cs(s, n, t),
                  (s = l.sibling);
              } else s = l.child;
              if (s !== null) s.return = l;
              else
                for (s = l; s !== null; ) {
                  if (s === t) {
                    s = null;
                    break;
                  }
                  if (((l = s.sibling), l !== null)) {
                    (l.return = s.return), (s = l);
                    break;
                  }
                  s = s.return;
                }
              l = s;
            }
        pe(e, t, i.children, n), (t = t.child);
      }
      return t;
    case 9:
      return (
        (i = t.type),
        (r = t.pendingProps.children),
        vn(t, n),
        (i = De(i)),
        (r = r(i)),
        (t.flags |= 1),
        pe(e, t, r, n),
        t.child
      );
    case 14:
      return (
        (r = t.type),
        (i = Fe(r, t.pendingProps)),
        (i = Fe(r.type, i)),
        Aa(e, t, r, i, n)
      );
    case 15:
      return Qc(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : Fe(r, i)),
        ti(e, t),
        (t.tag = 1),
        Se(r) ? ((e = !0), gi(t)) : (e = !1),
        vn(t, n),
        Wc(t, r, i),
        fs(t, r, i, n),
        hs(null, t, r, !0, e, n)
      );
    case 19:
      return Zc(e, t, n);
    case 22:
      return Xc(e, t, n);
  }
  throw Error(N(156, t.tag));
};
function md(e, t) {
  return Hu(e, t);
}
function fm(e, t, n, r) {
  (this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null);
}
function ze(e, t, n, r) {
  return new fm(e, t, n, r);
}
function To(e) {
  return (e = e.prototype), !(!e || !e.isReactComponent);
}
function pm(e) {
  if (typeof e == "function") return To(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === Gs)) return 11;
    if (e === Us) return 14;
  }
  return 2;
}
function Pt(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = ze(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function ii(e, t, n, r, i, l) {
  var s = 2;
  if (((r = e), typeof e == "function")) To(e) && (s = 1);
  else if (typeof e == "string") s = 5;
  else
    e: switch (e) {
      case en:
        return Ht(n.children, i, l, t);
      case Hs:
        (s = 8), (i |= 8);
        break;
      case Dl:
        return (
          (e = ze(12, n, t, i | 2)), (e.elementType = Dl), (e.lanes = l), e
        );
      case Rl:
        return (e = ze(13, n, t, i)), (e.elementType = Rl), (e.lanes = l), e;
      case Bl:
        return (e = ze(19, n, t, i)), (e.elementType = Bl), (e.lanes = l), e;
      case Tu:
        return Qi(n, i, l, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case Eu:
              s = 10;
              break e;
            case Cu:
              s = 9;
              break e;
            case Gs:
              s = 11;
              break e;
            case Us:
              s = 14;
              break e;
            case ct:
              (s = 16), (r = null);
              break e;
          }
        throw Error(N(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = ze(s, n, t, i)), (t.elementType = e), (t.type = r), (t.lanes = l), t
  );
}
function Ht(e, t, n, r) {
  return (e = ze(7, e, r, t)), (e.lanes = n), e;
}
function Qi(e, t, n, r) {
  return (
    (e = ze(22, e, r, t)),
    (e.elementType = Tu),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function Pl(e, t, n) {
  return (e = ze(6, e, null, t)), (e.lanes = n), e;
}
function Nl(e, t, n) {
  return (
    (t = ze(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function mm(e, t, n, r, i) {
  (this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = sl(0)),
    (this.expirationTimes = sl(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = sl(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = i),
    (this.mutableSourceEagerHydrationData = null);
}
function Po(e, t, n, r, i, l, s, a, o) {
  return (
    (e = new mm(e, t, n, a, o)),
    t === 1 ? ((t = 1), l === !0 && (t |= 8)) : (t = 0),
    (l = ze(3, null, null, t)),
    (e.current = l),
    (l.stateNode = e),
    (l.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    oo(l),
    e
  );
}
function hm(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: $t,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function hd(e) {
  if (!e) return jt;
  e = e._reactInternals;
  e: {
    if (Kt(e) !== e || e.tag !== 1) throw Error(N(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Se(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(N(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Se(n)) return hc(e, n, t);
  }
  return t;
}
function vd(e, t, n, r, i, l, s, a, o) {
  return (
    (e = Po(n, r, !0, e, i, l, s, a, o)),
    (e.context = hd(null)),
    (n = e.current),
    (r = me()),
    (i = Tt(n)),
    (l = nt(r, i)),
    (l.callback = t ?? null),
    Et(n, l, i),
    (e.current.lanes = i),
    Sr(e, i, r),
    Ee(e, r),
    e
  );
}
function Xi(e, t, n, r) {
  var i = t.current,
    l = me(),
    s = Tt(i);
  return (
    (n = hd(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = nt(l, s)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = Et(i, t, s)),
    e !== null && (Ue(e, i, s, l), Zr(e, i, s)),
    s
  );
}
function Li(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Ha(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function No(e, t) {
  Ha(e, t), (e = e.alternate) && Ha(e, t);
}
function vm() {
  return null;
}
var gd =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function ko(e) {
  this._internalRoot = e;
}
Ki.prototype.render = ko.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(N(409));
  Xi(e, t, null, null);
};
Ki.prototype.unmount = ko.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    bt(function () {
      Xi(null, e, null, null);
    }),
      (t[it] = null);
  }
};
function Ki(e) {
  this._internalRoot = e;
}
Ki.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = Xu();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < ft.length && t !== 0 && t < ft[n].priority; n++);
    ft.splice(n, 0, e), n === 0 && qu(e);
  }
};
function jo(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function qi(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function Ga() {}
function gm(e, t, n, r, i) {
  if (i) {
    if (typeof r == "function") {
      var l = r;
      r = function () {
        var u = Li(s);
        l.call(u);
      };
    }
    var s = vd(t, r, e, 0, null, !1, !1, "", Ga);
    return (
      (e._reactRootContainer = s),
      (e[it] = s.current),
      ur(e.nodeType === 8 ? e.parentNode : e),
      bt(),
      s
    );
  }
  for (; (i = e.lastChild); ) e.removeChild(i);
  if (typeof r == "function") {
    var a = r;
    r = function () {
      var u = Li(o);
      a.call(u);
    };
  }
  var o = Po(e, 0, !1, null, null, !1, !1, "", Ga);
  return (
    (e._reactRootContainer = o),
    (e[it] = o.current),
    ur(e.nodeType === 8 ? e.parentNode : e),
    bt(function () {
      Xi(t, o, n, r);
    }),
    o
  );
}
function Ji(e, t, n, r, i) {
  var l = n._reactRootContainer;
  if (l) {
    var s = l;
    if (typeof i == "function") {
      var a = i;
      i = function () {
        var o = Li(s);
        a.call(o);
      };
    }
    Xi(t, s, e, i);
  } else s = gm(n, t, e, i, r);
  return Li(s);
}
bu = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Un(t.pendingLanes);
        n !== 0 &&
          (bs(t, n | 1), Ee(t, q()), !(B & 6) && ((Pn = q() + 500), Mt()));
      }
      break;
    case 13:
      bt(function () {
        var r = lt(e, 1);
        if (r !== null) {
          var i = me();
          Ue(r, e, 1, i);
        }
      }),
        No(e, 1);
  }
};
Qs = function (e) {
  if (e.tag === 13) {
    var t = lt(e, 134217728);
    if (t !== null) {
      var n = me();
      Ue(t, e, 134217728, n);
    }
    No(e, 134217728);
  }
};
Qu = function (e) {
  if (e.tag === 13) {
    var t = Tt(e),
      n = lt(e, t);
    if (n !== null) {
      var r = me();
      Ue(n, e, t, r);
    }
    No(e, t);
  }
};
Xu = function () {
  return F;
};
Ku = function (e, t) {
  var n = F;
  try {
    return (F = e), t();
  } finally {
    F = n;
  }
};
Xl = function (e, t, n) {
  switch (t) {
    case "input":
      if ((Hl(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]'
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var i = Hi(r);
            if (!i) throw Error(N(90));
            Nu(r), Hl(r, i);
          }
        }
      }
      break;
    case "textarea":
      ju(e, n);
      break;
    case "select":
      (t = n.value), t != null && fn(e, !!n.multiple, t, !1);
  }
};
Ou = So;
Du = bt;
var ym = { usingClientEntryPoint: !1, Events: [Cr, ln, Hi, _u, zu, So] },
  Vn = {
    findFiberByHostInstance: Rt,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  wm = {
    bundleType: Vn.bundleType,
    version: Vn.version,
    rendererPackageName: Vn.rendererPackageName,
    rendererConfig: Vn.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: ot.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return (e = Fu(e)), e === null ? null : e.stateNode;
    },
    findFiberByHostInstance: Vn.findFiberByHostInstance || vm,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Wr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Wr.isDisabled && Wr.supportsFiber)
    try {
      (Ri = Wr.inject(wm)), (Xe = Wr);
    } catch {}
}
Ae.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ym;
Ae.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!jo(t)) throw Error(N(200));
  return hm(e, t, null, n);
};
Ae.createRoot = function (e, t) {
  if (!jo(e)) throw Error(N(299));
  var n = !1,
    r = "",
    i = gd;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
    (t = Po(e, 1, !1, null, null, n, !1, r, i)),
    (e[it] = t.current),
    ur(e.nodeType === 8 ? e.parentNode : e),
    new ko(t)
  );
};
Ae.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(N(188))
      : ((e = Object.keys(e).join(",")), Error(N(268, e)));
  return (e = Fu(t)), (e = e === null ? null : e.stateNode), e;
};
Ae.flushSync = function (e) {
  return bt(e);
};
Ae.hydrate = function (e, t, n) {
  if (!qi(t)) throw Error(N(200));
  return Ji(null, e, t, !0, n);
};
Ae.hydrateRoot = function (e, t, n) {
  if (!jo(e)) throw Error(N(405));
  var r = (n != null && n.hydratedSources) || null,
    i = !1,
    l = "",
    s = gd;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (i = !0),
      n.identifierPrefix !== void 0 && (l = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (s = n.onRecoverableError)),
    (t = vd(t, null, e, 1, n ?? null, i, !1, l, s)),
    (e[it] = t.current),
    ur(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      (n = r[e]),
        (i = n._getVersion),
        (i = i(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, i])
          : t.mutableSourceEagerHydrationData.push(n, i);
  return new Ki(t);
};
Ae.render = function (e, t, n) {
  if (!qi(t)) throw Error(N(200));
  return Ji(null, e, t, !1, n);
};
Ae.unmountComponentAtNode = function (e) {
  if (!qi(e)) throw Error(N(40));
  return e._reactRootContainer
    ? (bt(function () {
        Ji(null, null, e, !1, function () {
          (e._reactRootContainer = null), (e[it] = null);
        });
      }),
      !0)
    : !1;
};
Ae.unstable_batchedUpdates = So;
Ae.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!qi(n)) throw Error(N(200));
  if (e == null || e._reactInternals === void 0) throw Error(N(38));
  return Ji(e, t, n, !1, r);
};
Ae.version = "18.3.1-next-f1338f8080-20240426";
function yd() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(yd);
    } catch (e) {
      console.error(e);
    }
}
yd(), (yu.exports = Ae);
var xm = yu.exports,
  wd,
  Ua = xm;
(wd = Ua.createRoot), Ua.hydrateRoot;
/**
 * @remix-run/router v1.19.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function yr() {
  return (
    (yr = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    yr.apply(this, arguments)
  );
}
var vt;
(function (e) {
  (e.Pop = "POP"), (e.Push = "PUSH"), (e.Replace = "REPLACE");
})(vt || (vt = {}));
const Wa = "popstate";
function Sm(e) {
  e === void 0 && (e = {});
  function t(r, i) {
    let { pathname: l, search: s, hash: a } = r.location;
    return ks(
      "",
      { pathname: l, search: s, hash: a },
      (i.state && i.state.usr) || null,
      (i.state && i.state.key) || "default"
    );
  }
  function n(r, i) {
    return typeof i == "string" ? i : Mi(i);
  }
  return Cm(t, n, null, e);
}
function ee(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function xd(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {}
  }
}
function Em() {
  return Math.random().toString(36).substr(2, 8);
}
function Ya(e, t) {
  return { usr: e.state, key: e.key, idx: t };
}
function ks(e, t, n, r) {
  return (
    n === void 0 && (n = null),
    yr(
      { pathname: typeof e == "string" ? e : e.pathname, search: "", hash: "" },
      typeof t == "string" ? An(t) : t,
      { state: n, key: (t && t.key) || r || Em() }
    )
  );
}
function Mi(e) {
  let { pathname: t = "/", search: n = "", hash: r = "" } = e;
  return (
    n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
  );
}
function An(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && ((t.hash = e.substr(n)), (e = e.substr(0, n)));
    let r = e.indexOf("?");
    r >= 0 && ((t.search = e.substr(r)), (e = e.substr(0, r))),
      e && (t.pathname = e);
  }
  return t;
}
function Cm(e, t, n, r) {
  r === void 0 && (r = {});
  let { window: i = document.defaultView, v5Compat: l = !1 } = r,
    s = i.history,
    a = vt.Pop,
    o = null,
    u = d();
  u == null && ((u = 0), s.replaceState(yr({}, s.state, { idx: u }), ""));
  function d() {
    return (s.state || { idx: null }).idx;
  }
  function f() {
    a = vt.Pop;
    let E = d(),
      p = E == null ? null : E - u;
    (u = E), o && o({ action: a, location: w.location, delta: p });
  }
  function m(E, p) {
    a = vt.Push;
    let h = ks(w.location, E, p);
    u = d() + 1;
    let v = Ya(h, u),
      x = w.createHref(h);
    try {
      s.pushState(v, "", x);
    } catch (S) {
      if (S instanceof DOMException && S.name === "DataCloneError") throw S;
      i.location.assign(x);
    }
    l && o && o({ action: a, location: w.location, delta: 1 });
  }
  function g(E, p) {
    a = vt.Replace;
    let h = ks(w.location, E, p);
    u = d();
    let v = Ya(h, u),
      x = w.createHref(h);
    s.replaceState(v, "", x),
      l && o && o({ action: a, location: w.location, delta: 0 });
  }
  function y(E) {
    let p = i.location.origin !== "null" ? i.location.origin : i.location.href,
      h = typeof E == "string" ? E : Mi(E);
    return (
      (h = h.replace(/ $/, "%20")),
      ee(
        p,
        "No window.location.(origin|href) available to create URL for href: " +
          h
      ),
      new URL(h, p)
    );
  }
  let w = {
    get action() {
      return a;
    },
    get location() {
      return e(i, s);
    },
    listen(E) {
      if (o) throw new Error("A history only accepts one active listener");
      return (
        i.addEventListener(Wa, f),
        (o = E),
        () => {
          i.removeEventListener(Wa, f), (o = null);
        }
      );
    },
    createHref(E) {
      return t(i, E);
    },
    createURL: y,
    encodeLocation(E) {
      let p = y(E);
      return { pathname: p.pathname, search: p.search, hash: p.hash };
    },
    push: m,
    replace: g,
    go(E) {
      return s.go(E);
    },
  };
  return w;
}
var ba;
(function (e) {
  (e.data = "data"),
    (e.deferred = "deferred"),
    (e.redirect = "redirect"),
    (e.error = "error");
})(ba || (ba = {}));
function Tm(e, t, n) {
  return n === void 0 && (n = "/"), Pm(e, t, n, !1);
}
function Pm(e, t, n, r) {
  let i = typeof t == "string" ? An(t) : t,
    l = Ao(i.pathname || "/", n);
  if (l == null) return null;
  let s = Sd(e);
  Nm(s);
  let a = null;
  for (let o = 0; a == null && o < s.length; ++o) {
    let u = Rm(l);
    a = Om(s[o], u, r);
  }
  return a;
}
function Sd(e, t, n, r) {
  t === void 0 && (t = []), n === void 0 && (n = []), r === void 0 && (r = "");
  let i = (l, s, a) => {
    let o = {
      relativePath: a === void 0 ? l.path || "" : a,
      caseSensitive: l.caseSensitive === !0,
      childrenIndex: s,
      route: l,
    };
    o.relativePath.startsWith("/") &&
      (ee(
        o.relativePath.startsWith(r),
        'Absolute route path "' +
          o.relativePath +
          '" nested under path ' +
          ('"' + r + '" is not valid. An absolute child route path ') +
          "must start with the combined path of all its parent routes."
      ),
      (o.relativePath = o.relativePath.slice(r.length)));
    let u = Nt([r, o.relativePath]),
      d = n.concat(o);
    l.children &&
      l.children.length > 0 &&
      (ee(
        l.index !== !0,
        "Index routes must not have child routes. Please remove " +
          ('all child routes from route path "' + u + '".')
      ),
      Sd(l.children, t, d, u)),
      !(l.path == null && !l.index) &&
        t.push({ path: u, score: _m(u, l.index), routesMeta: d });
  };
  return (
    e.forEach((l, s) => {
      var a;
      if (l.path === "" || !((a = l.path) != null && a.includes("?"))) i(l, s);
      else for (let o of Ed(l.path)) i(l, s, o);
    }),
    t
  );
}
function Ed(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [n, ...r] = t,
    i = n.endsWith("?"),
    l = n.replace(/\?$/, "");
  if (r.length === 0) return i ? [l, ""] : [l];
  let s = Ed(r.join("/")),
    a = [];
  return (
    a.push(...s.map((o) => (o === "" ? l : [l, o].join("/")))),
    i && a.push(...s),
    a.map((o) => (e.startsWith("/") && o === "" ? "/" : o))
  );
}
function Nm(e) {
  e.sort((t, n) =>
    t.score !== n.score
      ? n.score - t.score
      : zm(
          t.routesMeta.map((r) => r.childrenIndex),
          n.routesMeta.map((r) => r.childrenIndex)
        )
  );
}
const km = /^:[\w-]+$/,
  jm = 3,
  Am = 2,
  Lm = 1,
  Mm = 10,
  Im = -2,
  Qa = (e) => e === "*";
function _m(e, t) {
  let n = e.split("/"),
    r = n.length;
  return (
    n.some(Qa) && (r += Im),
    t && (r += Am),
    n
      .filter((i) => !Qa(i))
      .reduce((i, l) => i + (km.test(l) ? jm : l === "" ? Lm : Mm), r)
  );
}
function zm(e, t) {
  return e.length === t.length && e.slice(0, -1).every((r, i) => r === t[i])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function Om(e, t, n) {
  let { routesMeta: r } = e,
    i = {},
    l = "/",
    s = [];
  for (let a = 0; a < r.length; ++a) {
    let o = r[a],
      u = a === r.length - 1,
      d = l === "/" ? t : t.slice(l.length) || "/",
      f = Xa(
        { path: o.relativePath, caseSensitive: o.caseSensitive, end: u },
        d
      ),
      m = o.route;
    if (
      (!f &&
        u &&
        n &&
        !r[r.length - 1].route.index &&
        (f = Xa(
          { path: o.relativePath, caseSensitive: o.caseSensitive, end: !1 },
          d
        )),
      !f)
    )
      return null;
    Object.assign(i, f.params),
      s.push({
        params: i,
        pathname: Nt([l, f.pathname]),
        pathnameBase: Hm(Nt([l, f.pathnameBase])),
        route: m,
      }),
      f.pathnameBase !== "/" && (l = Nt([l, f.pathnameBase]));
  }
  return s;
}
function Xa(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = Dm(e.path, e.caseSensitive, e.end),
    i = t.match(n);
  if (!i) return null;
  let l = i[0],
    s = l.replace(/(.)\/+$/, "$1"),
    a = i.slice(1);
  return {
    params: r.reduce((u, d, f) => {
      let { paramName: m, isOptional: g } = d;
      if (m === "*") {
        let w = a[f] || "";
        s = l.slice(0, l.length - w.length).replace(/(.)\/+$/, "$1");
      }
      const y = a[f];
      return (
        g && !y ? (u[m] = void 0) : (u[m] = (y || "").replace(/%2F/g, "/")), u
      );
    }, {}),
    pathname: l,
    pathnameBase: s,
    pattern: e,
  };
}
function Dm(e, t, n) {
  t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    xd(
      e === "*" || !e.endsWith("*") || e.endsWith("/*"),
      'Route path "' +
        e +
        '" will be treated as if it were ' +
        ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') +
        "always follow a `/` in the pattern. To get rid of this warning, " +
        ('please change the route path to "' + e.replace(/\*$/, "/*") + '".')
    );
  let r = [],
    i =
      "^" +
      e
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (s, a, o) => (
            r.push({ paramName: a, isOptional: o != null }),
            o ? "/?([^\\/]+)?" : "/([^\\/]+)"
          )
        );
  return (
    e.endsWith("*")
      ? (r.push({ paramName: "*" }),
        (i += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : n
      ? (i += "\\/*$")
      : e !== "" && e !== "/" && (i += "(?:(?=\\/|$))"),
    [new RegExp(i, t ? void 0 : "i"), r]
  );
}
function Rm(e) {
  try {
    return e
      .split("/")
      .map((t) => decodeURIComponent(t).replace(/\//g, "%2F"))
      .join("/");
  } catch (t) {
    return (
      xd(
        !1,
        'The URL path "' +
          e +
          '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
          ("encoding (" + t + ").")
      ),
      e
    );
  }
}
function Ao(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== "/" ? null : e.slice(n) || "/";
}
function Bm(e, t) {
  t === void 0 && (t = "/");
  let {
    pathname: n,
    search: r = "",
    hash: i = "",
  } = typeof e == "string" ? An(e) : e;
  return {
    pathname: n ? (n.startsWith("/") ? n : Fm(n, t)) : t,
    search: Gm(r),
    hash: Um(i),
  };
}
function Fm(e, t) {
  let n = t.replace(/\/+$/, "").split("/");
  return (
    e.split("/").forEach((i) => {
      i === ".." ? n.length > 1 && n.pop() : i !== "." && n.push(i);
    }),
    n.length > 1 ? n.join("/") : "/"
  );
}
function kl(e, t, n, r) {
  return (
    "Cannot include a '" +
    e +
    "' character in a manually specified " +
    ("`to." +
      t +
      "` field [" +
      JSON.stringify(r) +
      "].  Please separate it out to the ") +
    ("`to." + n + "` field. Alternatively you may provide the full path as ") +
    'a string in <Link to="..."> and the router will parse it for you.'
  );
}
function Vm(e) {
  return e.filter(
    (t, n) => n === 0 || (t.route.path && t.route.path.length > 0)
  );
}
function Cd(e, t) {
  let n = Vm(e);
  return t
    ? n.map((r, i) => (i === n.length - 1 ? r.pathname : r.pathnameBase))
    : n.map((r) => r.pathnameBase);
}
function Td(e, t, n, r) {
  r === void 0 && (r = !1);
  let i;
  typeof e == "string"
    ? (i = An(e))
    : ((i = yr({}, e)),
      ee(
        !i.pathname || !i.pathname.includes("?"),
        kl("?", "pathname", "search", i)
      ),
      ee(
        !i.pathname || !i.pathname.includes("#"),
        kl("#", "pathname", "hash", i)
      ),
      ee(!i.search || !i.search.includes("#"), kl("#", "search", "hash", i)));
  let l = e === "" || i.pathname === "",
    s = l ? "/" : i.pathname,
    a;
  if (s == null) a = n;
  else {
    let f = t.length - 1;
    if (!r && s.startsWith("..")) {
      let m = s.split("/");
      for (; m[0] === ".."; ) m.shift(), (f -= 1);
      i.pathname = m.join("/");
    }
    a = f >= 0 ? t[f] : "/";
  }
  let o = Bm(i, a),
    u = s && s !== "/" && s.endsWith("/"),
    d = (l || s === ".") && n.endsWith("/");
  return !o.pathname.endsWith("/") && (u || d) && (o.pathname += "/"), o;
}
const Nt = (e) => e.join("/").replace(/\/\/+/g, "/"),
  Hm = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
  Gm = (e) => (!e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e),
  Um = (e) => (!e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e);
function Wm(e) {
  return (
    e != null &&
    typeof e.status == "number" &&
    typeof e.statusText == "string" &&
    typeof e.internal == "boolean" &&
    "data" in e
  );
}
const Pd = ["post", "put", "patch", "delete"];
new Set(Pd);
const Ym = ["get", ...Pd];
new Set(Ym);
/**
 * React Router v6.26.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function wr() {
  return (
    (wr = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    wr.apply(this, arguments)
  );
}
const Lo = C.createContext(null),
  bm = C.createContext(null),
  qt = C.createContext(null),
  Zi = C.createContext(null),
  Jt = C.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
  Nd = C.createContext(null);
function Qm(e, t) {
  let { relative: n } = t === void 0 ? {} : t;
  Pr() || ee(!1);
  let { basename: r, navigator: i } = C.useContext(qt),
    { hash: l, pathname: s, search: a } = jd(e, { relative: n }),
    o = s;
  return (
    r !== "/" && (o = s === "/" ? r : Nt([r, s])),
    i.createHref({ pathname: o, search: a, hash: l })
  );
}
function Pr() {
  return C.useContext(Zi) != null;
}
function $i() {
  return Pr() || ee(!1), C.useContext(Zi).location;
}
function kd(e) {
  C.useContext(qt).static || C.useLayoutEffect(e);
}
function Mo() {
  let { isDataRoute: e } = C.useContext(Jt);
  return e ? sh() : Xm();
}
function Xm() {
  Pr() || ee(!1);
  let e = C.useContext(Lo),
    { basename: t, future: n, navigator: r } = C.useContext(qt),
    { matches: i } = C.useContext(Jt),
    { pathname: l } = $i(),
    s = JSON.stringify(Cd(i, n.v7_relativeSplatPath)),
    a = C.useRef(!1);
  return (
    kd(() => {
      a.current = !0;
    }),
    C.useCallback(
      function (u, d) {
        if ((d === void 0 && (d = {}), !a.current)) return;
        if (typeof u == "number") {
          r.go(u);
          return;
        }
        let f = Td(u, JSON.parse(s), l, d.relative === "path");
        e == null &&
          t !== "/" &&
          (f.pathname = f.pathname === "/" ? t : Nt([t, f.pathname])),
          (d.replace ? r.replace : r.push)(f, d.state, d);
      },
      [t, r, s, l, e]
    )
  );
}
function jd(e, t) {
  let { relative: n } = t === void 0 ? {} : t,
    { future: r } = C.useContext(qt),
    { matches: i } = C.useContext(Jt),
    { pathname: l } = $i(),
    s = JSON.stringify(Cd(i, r.v7_relativeSplatPath));
  return C.useMemo(() => Td(e, JSON.parse(s), l, n === "path"), [e, s, l, n]);
}
function Km(e, t) {
  return qm(e, t);
}
function qm(e, t, n, r) {
  Pr() || ee(!1);
  let { navigator: i } = C.useContext(qt),
    { matches: l } = C.useContext(Jt),
    s = l[l.length - 1],
    a = s ? s.params : {};
  s && s.pathname;
  let o = s ? s.pathnameBase : "/";
  s && s.route;
  let u = $i(),
    d;
  if (t) {
    var f;
    let E = typeof t == "string" ? An(t) : t;
    o === "/" || ((f = E.pathname) != null && f.startsWith(o)) || ee(!1),
      (d = E);
  } else d = u;
  let m = d.pathname || "/",
    g = m;
  if (o !== "/") {
    let E = o.replace(/^\//, "").split("/");
    g = "/" + m.replace(/^\//, "").split("/").slice(E.length).join("/");
  }
  let y = Tm(e, { pathname: g }),
    w = th(
      y &&
        y.map((E) =>
          Object.assign({}, E, {
            params: Object.assign({}, a, E.params),
            pathname: Nt([
              o,
              i.encodeLocation
                ? i.encodeLocation(E.pathname).pathname
                : E.pathname,
            ]),
            pathnameBase:
              E.pathnameBase === "/"
                ? o
                : Nt([
                    o,
                    i.encodeLocation
                      ? i.encodeLocation(E.pathnameBase).pathname
                      : E.pathnameBase,
                  ]),
          })
        ),
      l,
      n,
      r
    );
  return t && w
    ? C.createElement(
        Zi.Provider,
        {
          value: {
            location: wr(
              {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
              },
              d
            ),
            navigationType: vt.Pop,
          },
        },
        w
      )
    : w;
}
function Jm() {
  let e = lh(),
    t = Wm(e)
      ? e.status + " " + e.statusText
      : e instanceof Error
      ? e.message
      : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null,
    i = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" };
  return C.createElement(
    C.Fragment,
    null,
    C.createElement("h2", null, "Unexpected Application Error!"),
    C.createElement("h3", { style: { fontStyle: "italic" } }, t),
    n ? C.createElement("pre", { style: i }, n) : null,
    null
  );
}
const Zm = C.createElement(Jm, null);
class $m extends C.Component {
  constructor(t) {
    super(t),
      (this.state = {
        location: t.location,
        revalidation: t.revalidation,
        error: t.error,
      });
  }
  static getDerivedStateFromError(t) {
    return { error: t };
  }
  static getDerivedStateFromProps(t, n) {
    return n.location !== t.location ||
      (n.revalidation !== "idle" && t.revalidation === "idle")
      ? { error: t.error, location: t.location, revalidation: t.revalidation }
      : {
          error: t.error !== void 0 ? t.error : n.error,
          location: n.location,
          revalidation: t.revalidation || n.revalidation,
        };
  }
  componentDidCatch(t, n) {
    console.error(
      "React Router caught the following error during render",
      t,
      n
    );
  }
  render() {
    return this.state.error !== void 0
      ? C.createElement(
          Jt.Provider,
          { value: this.props.routeContext },
          C.createElement(Nd.Provider, {
            value: this.state.error,
            children: this.props.component,
          })
        )
      : this.props.children;
  }
}
function eh(e) {
  let { routeContext: t, match: n, children: r } = e,
    i = C.useContext(Lo);
  return (
    i &&
      i.static &&
      i.staticContext &&
      (n.route.errorElement || n.route.ErrorBoundary) &&
      (i.staticContext._deepestRenderedBoundaryId = n.route.id),
    C.createElement(Jt.Provider, { value: t }, r)
  );
}
function th(e, t, n, r) {
  var i;
  if (
    (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null)
  ) {
    var l;
    if (!n) return null;
    if (n.errors) e = n.matches;
    else if (
      (l = r) != null &&
      l.v7_partialHydration &&
      t.length === 0 &&
      !n.initialized &&
      n.matches.length > 0
    )
      e = n.matches;
    else return null;
  }
  let s = e,
    a = (i = n) == null ? void 0 : i.errors;
  if (a != null) {
    let d = s.findIndex(
      (f) => f.route.id && (a == null ? void 0 : a[f.route.id]) !== void 0
    );
    d >= 0 || ee(!1), (s = s.slice(0, Math.min(s.length, d + 1)));
  }
  let o = !1,
    u = -1;
  if (n && r && r.v7_partialHydration)
    for (let d = 0; d < s.length; d++) {
      let f = s[d];
      if (
        ((f.route.HydrateFallback || f.route.hydrateFallbackElement) && (u = d),
        f.route.id)
      ) {
        let { loaderData: m, errors: g } = n,
          y =
            f.route.loader &&
            m[f.route.id] === void 0 &&
            (!g || g[f.route.id] === void 0);
        if (f.route.lazy || y) {
          (o = !0), u >= 0 ? (s = s.slice(0, u + 1)) : (s = [s[0]]);
          break;
        }
      }
    }
  return s.reduceRight((d, f, m) => {
    let g,
      y = !1,
      w = null,
      E = null;
    n &&
      ((g = a && f.route.id ? a[f.route.id] : void 0),
      (w = f.route.errorElement || Zm),
      o &&
        (u < 0 && m === 0
          ? ((y = !0), (E = null))
          : u === m &&
            ((y = !0), (E = f.route.hydrateFallbackElement || null))));
    let p = t.concat(s.slice(0, m + 1)),
      h = () => {
        let v;
        return (
          g
            ? (v = w)
            : y
            ? (v = E)
            : f.route.Component
            ? (v = C.createElement(f.route.Component, null))
            : f.route.element
            ? (v = f.route.element)
            : (v = d),
          C.createElement(eh, {
            match: f,
            routeContext: { outlet: d, matches: p, isDataRoute: n != null },
            children: v,
          })
        );
      };
    return n && (f.route.ErrorBoundary || f.route.errorElement || m === 0)
      ? C.createElement($m, {
          location: n.location,
          revalidation: n.revalidation,
          component: w,
          error: g,
          children: h(),
          routeContext: { outlet: null, matches: p, isDataRoute: !0 },
        })
      : h();
  }, null);
}
var Ad = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      e
    );
  })(Ad || {}),
  Ii = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseLoaderData = "useLoaderData"),
      (e.UseActionData = "useActionData"),
      (e.UseRouteError = "useRouteError"),
      (e.UseNavigation = "useNavigation"),
      (e.UseRouteLoaderData = "useRouteLoaderData"),
      (e.UseMatches = "useMatches"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      (e.UseRouteId = "useRouteId"),
      e
    );
  })(Ii || {});
function nh(e) {
  let t = C.useContext(Lo);
  return t || ee(!1), t;
}
function rh(e) {
  let t = C.useContext(bm);
  return t || ee(!1), t;
}
function ih(e) {
  let t = C.useContext(Jt);
  return t || ee(!1), t;
}
function Ld(e) {
  let t = ih(),
    n = t.matches[t.matches.length - 1];
  return n.route.id || ee(!1), n.route.id;
}
function lh() {
  var e;
  let t = C.useContext(Nd),
    n = rh(Ii.UseRouteError),
    r = Ld(Ii.UseRouteError);
  return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r];
}
function sh() {
  let { router: e } = nh(Ad.UseNavigateStable),
    t = Ld(Ii.UseNavigateStable),
    n = C.useRef(!1);
  return (
    kd(() => {
      n.current = !0;
    }),
    C.useCallback(
      function (i, l) {
        l === void 0 && (l = {}),
          n.current &&
            (typeof i == "number"
              ? e.navigate(i)
              : e.navigate(i, wr({ fromRouteId: t }, l)));
      },
      [e, t]
    )
  );
}
function ut(e) {
  ee(!1);
}
function oh(e) {
  let {
    basename: t = "/",
    children: n = null,
    location: r,
    navigationType: i = vt.Pop,
    navigator: l,
    static: s = !1,
    future: a,
  } = e;
  Pr() && ee(!1);
  let o = t.replace(/^\/*/, "/"),
    u = C.useMemo(
      () => ({
        basename: o,
        navigator: l,
        static: s,
        future: wr({ v7_relativeSplatPath: !1 }, a),
      }),
      [o, a, l, s]
    );
  typeof r == "string" && (r = An(r));
  let {
      pathname: d = "/",
      search: f = "",
      hash: m = "",
      state: g = null,
      key: y = "default",
    } = r,
    w = C.useMemo(() => {
      let E = Ao(d, o);
      return E == null
        ? null
        : {
            location: { pathname: E, search: f, hash: m, state: g, key: y },
            navigationType: i,
          };
    }, [o, d, f, m, g, y, i]);
  return w == null
    ? null
    : C.createElement(
        qt.Provider,
        { value: u },
        C.createElement(Zi.Provider, { children: n, value: w })
      );
}
function ah(e) {
  let { children: t, location: n } = e;
  return Km(js(t), n);
}
new Promise(() => {});
function js(e, t) {
  t === void 0 && (t = []);
  let n = [];
  return (
    C.Children.forEach(e, (r, i) => {
      if (!C.isValidElement(r)) return;
      let l = [...t, i];
      if (r.type === C.Fragment) {
        n.push.apply(n, js(r.props.children, l));
        return;
      }
      r.type !== ut && ee(!1), !r.props.index || !r.props.children || ee(!1);
      let s = {
        id: r.props.id || l.join("-"),
        caseSensitive: r.props.caseSensitive,
        element: r.props.element,
        Component: r.props.Component,
        index: r.props.index,
        path: r.props.path,
        loader: r.props.loader,
        action: r.props.action,
        errorElement: r.props.errorElement,
        ErrorBoundary: r.props.ErrorBoundary,
        hasErrorBoundary:
          r.props.ErrorBoundary != null || r.props.errorElement != null,
        shouldRevalidate: r.props.shouldRevalidate,
        handle: r.props.handle,
        lazy: r.props.lazy,
      };
      r.props.children && (s.children = js(r.props.children, l)), n.push(s);
    }),
    n
  );
}
/**
 * React Router DOM v6.26.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function As() {
  return (
    (As = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    As.apply(this, arguments)
  );
}
function uh(e, t) {
  if (e == null) return {};
  var n = {},
    r = Object.keys(e),
    i,
    l;
  for (l = 0; l < r.length; l++)
    (i = r[l]), !(t.indexOf(i) >= 0) && (n[i] = e[i]);
  return n;
}
function ch(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function dh(e, t) {
  return e.button === 0 && (!t || t === "_self") && !ch(e);
}
const fh = [
    "onClick",
    "relative",
    "reloadDocument",
    "replace",
    "state",
    "target",
    "to",
    "preventScrollReset",
    "unstable_viewTransition",
  ],
  ph = "6";
try {
  window.__reactRouterVersion = ph;
} catch {}
const mh = "startTransition",
  Ka = uf[mh];
function hh(e) {
  let { basename: t, children: n, future: r, window: i } = e,
    l = C.useRef();
  l.current == null && (l.current = Sm({ window: i, v5Compat: !0 }));
  let s = l.current,
    [a, o] = C.useState({ action: s.action, location: s.location }),
    { v7_startTransition: u } = r || {},
    d = C.useCallback(
      (f) => {
        u && Ka ? Ka(() => o(f)) : o(f);
      },
      [o, u]
    );
  return (
    C.useLayoutEffect(() => s.listen(d), [s, d]),
    C.createElement(oh, {
      basename: t,
      children: n,
      location: a.location,
      navigationType: a.action,
      navigator: s,
      future: r,
    })
  );
}
const vh =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  gh = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  Pe = C.forwardRef(function (t, n) {
    let {
        onClick: r,
        relative: i,
        reloadDocument: l,
        replace: s,
        state: a,
        target: o,
        to: u,
        preventScrollReset: d,
        unstable_viewTransition: f,
      } = t,
      m = uh(t, fh),
      { basename: g } = C.useContext(qt),
      y,
      w = !1;
    if (typeof u == "string" && gh.test(u) && ((y = u), vh))
      try {
        let v = new URL(window.location.href),
          x = u.startsWith("//") ? new URL(v.protocol + u) : new URL(u),
          S = Ao(x.pathname, g);
        x.origin === v.origin && S != null
          ? (u = S + x.search + x.hash)
          : (w = !0);
      } catch {}
    let E = Qm(u, { relative: i }),
      p = yh(u, {
        replace: s,
        state: a,
        target: o,
        preventScrollReset: d,
        relative: i,
        unstable_viewTransition: f,
      });
    function h(v) {
      r && r(v), v.defaultPrevented || p(v);
    }
    return C.createElement(
      "a",
      As({}, m, { href: y || E, onClick: w || l ? r : h, ref: n, target: o })
    );
  });
var qa;
(function (e) {
  (e.UseScrollRestoration = "useScrollRestoration"),
    (e.UseSubmit = "useSubmit"),
    (e.UseSubmitFetcher = "useSubmitFetcher"),
    (e.UseFetcher = "useFetcher"),
    (e.useViewTransitionState = "useViewTransitionState");
})(qa || (qa = {}));
var Ja;
(function (e) {
  (e.UseFetcher = "useFetcher"),
    (e.UseFetchers = "useFetchers"),
    (e.UseScrollRestoration = "useScrollRestoration");
})(Ja || (Ja = {}));
function yh(e, t) {
  let {
      target: n,
      replace: r,
      state: i,
      preventScrollReset: l,
      relative: s,
      unstable_viewTransition: a,
    } = t === void 0 ? {} : t,
    o = Mo(),
    u = $i(),
    d = jd(e, { relative: s });
  return C.useCallback(
    (f) => {
      if (dh(f, n)) {
        f.preventDefault();
        let m = r !== void 0 ? r : Mi(u) === Mi(d);
        o(e, {
          replace: m,
          state: i,
          preventScrollReset: l,
          relative: s,
          unstable_viewTransition: a,
        });
      }
    },
    [u, o, d, r, i, n, e, l, s, a]
  );
}
const wh = (e) =>
    C.createElement(
      "svg",
      {
        width: 41,
        height: 41,
        viewBox: "0 0 41 41",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
      },
      C.createElement(
        "g",
        { clipPath: "url(#clip0_140_29)" },
        C.createElement("rect", {
          y: 0.375,
          width: 40.2536,
          height: 40.25,
          rx: 20.125,
          fill: "white",
        }),
        C.createElement("path", {
          d: "M18.25 24.875C17.0139 24.875 15.8055 24.5084 14.7777 23.8217C13.7499 23.1349 12.9488 22.1588 12.4758 21.0168C12.0027 19.8747 11.8789 18.6181 12.1201 17.4057C12.3613 16.1933 12.9565 15.0797 13.8306 14.2056C14.7047 13.3315 15.8183 12.7363 17.0307 12.4951C18.2431 12.2539 19.4997 12.3777 20.6418 12.8508C21.7838 13.3238 22.7599 14.1249 23.4467 15.1527C24.1334 16.1805 24.5 17.3889 24.5 18.625C24.5 19.4458 24.3383 20.2585 24.0243 21.0168C23.7102 21.7751 23.2498 22.4641 22.6694 23.0444C22.0891 23.6248 21.4001 24.0852 20.6418 24.3993C19.8835 24.7133 19.0708 24.875 18.25 24.875ZM18.25 13.625C17.2611 13.625 16.2944 13.9182 15.4722 14.4677C14.6499 15.0171 14.009 15.798 13.6306 16.7116C13.2522 17.6252 13.1532 18.6305 13.3461 19.6005C13.539 20.5704 14.0152 21.4613 14.7145 22.1605C15.4137 22.8598 16.3046 23.336 17.2746 23.5289C18.2445 23.7219 19.2498 23.6228 20.1634 23.2444C21.0771 22.866 21.8579 22.2251 22.4074 21.4029C22.9568 20.5806 23.25 19.6139 23.25 18.625C23.25 17.2989 22.7232 16.0272 21.7855 15.0895C20.8479 14.1518 19.5761 13.625 18.25 13.625Z",
          fill: "black",
        }),
        C.createElement("path", {
          d: "M27.6256 28.6251C27.5433 28.6256 27.4618 28.6098 27.3857 28.5787C27.3095 28.5476 27.2403 28.5018 27.1819 28.4439L22.1819 23.4439C22.1236 23.3856 22.0774 23.3164 22.0458 23.2403C22.0143 23.1641 21.998 23.0825 21.998 23.0001C21.998 22.9177 22.0143 22.8361 22.0458 22.76C22.0774 22.6838 22.1236 22.6146 22.1819 22.5564C22.2401 22.4981 22.3093 22.4519 22.3854 22.4203C22.4616 22.3888 22.5432 22.3726 22.6256 22.3726C22.708 22.3726 22.7896 22.3888 22.8658 22.4203C22.9419 22.4519 23.0111 22.4981 23.0694 22.5564L28.0694 27.5564C28.1279 27.6145 28.1744 27.6836 28.2062 27.7598C28.2379 27.8359 28.2542 27.9176 28.2542 28.0001C28.2542 28.0826 28.2379 28.1643 28.2062 28.2405C28.1744 28.3166 28.1279 28.3858 28.0694 28.4439C28.011 28.5018 27.9417 28.5476 27.8655 28.5787C27.7894 28.6098 27.7079 28.6256 27.6256 28.6251Z",
          fill: "black",
        })
      ),
      C.createElement(
        "defs",
        null,
        C.createElement(
          "clipPath",
          { id: "clip0_140_29" },
          C.createElement("rect", {
            y: 0.375,
            width: 40.2536,
            height: 40.25,
            rx: 20.125,
            fill: "white",
          })
        )
      )
    ),
  xh = (e) =>
    C.createElement(
      "svg",
      {
        width: 349,
        height: 56,
        viewBox: "0 0 349 56",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        xmlnsXlink: "http://www.w3.org/1999/xlink",
        ...e,
      },
      C.createElement("rect", {
        width: 245,
        height: 56,
        rx: 25,
        fill: "#FAFAFA",
      }),
      C.createElement("rect", {
        x: 10,
        y: 8.5,
        width: 225,
        height: 44,
        fill: "url(#pattern0_157_11)",
      }),
      C.createElement("path", {
        d: "M271.891 36.2088V33.8821H272.764C273.156 33.8821 273.48 33.8249 273.733 33.7106C273.987 33.5962 274.19 33.4322 274.345 33.2184C274.504 33.0046 274.635 32.756 274.74 32.4727L274.941 31.9581L269.482 20.7273H272.376L276.179 28.9006L279.468 20.7273H282.317L277.052 33.1811C276.808 33.718 276.527 34.2177 276.209 34.68C275.891 35.1374 275.476 35.5078 274.964 35.7912C274.456 36.0696 273.795 36.2088 272.98 36.2088H271.891ZM283.327 36V24.5455H286.027V29.169H287.011L290.456 24.5455H293.708L289.464 30.1683L293.752 36H290.486L287.347 31.6822H286.027V36H283.327ZM295.283 40.2955V24.5455H297.938V26.4396H298.095C298.234 26.1612 298.43 25.8654 298.684 25.5522C298.937 25.234 299.28 24.9631 299.713 24.7393C300.145 24.5107 300.697 24.3963 301.368 24.3963C302.253 24.3963 303.051 24.6225 303.762 25.0749C304.478 25.5224 305.045 26.1861 305.462 27.0661C305.885 27.9411 306.096 29.0149 306.096 30.2876C306.096 31.5455 305.89 32.6143 305.477 33.4943C305.065 34.3743 304.503 35.0455 303.792 35.5078C303.081 35.9702 302.276 36.2013 301.376 36.2013C300.72 36.2013 300.175 36.092 299.743 35.8732C299.31 35.6545 298.962 35.391 298.699 35.0827C298.44 34.7695 298.239 34.4737 298.095 34.1953H297.983V40.2955H295.283ZM297.93 30.2727C297.93 31.0135 298.035 31.6623 298.244 32.2191C298.457 32.7759 298.763 33.2109 299.161 33.5241C299.564 33.8324 300.051 33.9865 300.623 33.9865C301.219 33.9865 301.719 33.8274 302.121 33.5092C302.524 33.1861 302.827 32.7461 303.031 32.1893C303.24 31.6275 303.345 30.9886 303.345 30.2727C303.345 29.5618 303.243 28.9304 303.039 28.3786C302.835 27.8267 302.532 27.3942 302.129 27.081C301.726 26.7678 301.224 26.6112 300.623 26.6112C300.046 26.6112 299.556 26.7628 299.153 27.0661C298.751 27.3693 298.445 27.7944 298.236 28.3413C298.032 28.8881 297.93 29.532 297.93 30.2727ZM311.704 36.2312C310.978 36.2312 310.325 36.1019 309.743 35.8434C309.166 35.5799 308.709 35.1921 308.371 34.68C308.038 34.168 307.871 33.5366 307.871 32.7859C307.871 32.1396 307.99 31.6051 308.229 31.1825C308.468 30.7599 308.793 30.4219 309.206 30.1683C309.619 29.9148 310.083 29.7234 310.601 29.5941C311.123 29.4599 311.662 29.3629 312.219 29.3033C312.89 29.2337 313.434 29.1715 313.852 29.1168C314.27 29.0572 314.573 28.9677 314.762 28.8484C314.956 28.7241 315.053 28.5327 315.053 28.2741V28.2294C315.053 27.6676 314.886 27.2326 314.553 26.9244C314.22 26.6161 313.74 26.462 313.114 26.462C312.452 26.462 311.928 26.6062 311.54 26.8945C311.157 27.1829 310.899 27.5234 310.765 27.9162L308.244 27.5582C308.443 26.8622 308.771 26.2805 309.228 25.8132C309.686 25.3409 310.245 24.9879 310.906 24.7543C311.568 24.5156 312.298 24.3963 313.099 24.3963C313.651 24.3963 314.2 24.4609 314.747 24.5902C315.294 24.7195 315.793 24.9332 316.246 25.2315C316.698 25.5249 317.061 25.9251 317.335 26.4322C317.613 26.9393 317.752 27.5732 317.752 28.3338V36H315.157V34.4265H315.068C314.903 34.7447 314.672 35.043 314.374 35.3214C314.081 35.5948 313.71 35.8161 313.263 35.9851C312.82 36.1491 312.301 36.2312 311.704 36.2312ZM312.405 34.2475C312.947 34.2475 313.417 34.1406 313.815 33.9268C314.212 33.7081 314.518 33.4197 314.732 33.0618C314.951 32.7038 315.06 32.3136 315.06 31.891V30.5412C314.976 30.6108 314.831 30.6754 314.628 30.7351C314.429 30.7947 314.205 30.8469 313.956 30.8917C313.708 30.9364 313.462 30.9762 313.218 31.011C312.974 31.0458 312.763 31.0756 312.584 31.1005C312.182 31.1552 311.821 31.2447 311.503 31.369C311.185 31.4933 310.934 31.6673 310.75 31.891C310.566 32.1097 310.474 32.3931 310.474 32.7411C310.474 33.2383 310.655 33.6136 311.018 33.8672C311.381 34.1207 311.843 34.2475 312.405 34.2475ZM320.467 36V24.5455H323.166V36H320.467ZM319.594 22.8601C319.201 22.8601 318.863 22.7209 318.58 22.4425C318.292 22.1641 318.147 21.8359 318.147 21.4581C318.147 21.0604 318.292 20.7273 318.58 20.4588C318.863 20.1854 319.201 20.0487 319.594 20.0487C319.997 20.0487 320.335 20.1854 320.608 20.4588C320.887 20.7273 321.026 21.0604 321.026 21.4581C321.026 21.8359 320.887 22.1641 320.608 22.4425C320.335 22.7209 319.997 22.8601 319.594 22.8601ZM324.069 22.8601C323.676 22.8601 323.335 22.7209 323.047 22.4425C322.764 22.1641 322.622 21.8359 322.622 21.4581C322.622 21.0604 322.764 20.7273 323.047 20.4588C323.335 20.1854 323.676 20.0487 324.069 20.0487C324.471 20.0487 324.809 20.1854 325.083 20.4588C325.361 20.7273 325.5 21.0604 325.5 21.4581C325.5 21.8359 325.361 22.1641 325.083 22.4425C324.809 22.7209 324.471 22.8601 324.069 22.8601ZM333.81 29.1541V31.369H327.71V29.1541H333.81ZM328.545 24.5455V36H325.942V24.5455H328.545ZM335.577 24.5455V36H332.982V24.5455H335.577ZM341.605 36.2312C340.879 36.2312 340.225 36.1019 339.643 35.8434C339.067 35.5799 338.609 35.1921 338.271 34.68C337.938 34.168 337.772 33.5366 337.772 32.7859C337.772 32.1396 337.891 31.6051 338.129 31.1825C338.368 30.7599 338.694 30.4219 339.106 30.1683C339.519 29.9148 339.984 29.7234 340.501 29.5941C341.023 29.4599 341.562 29.3629 342.119 29.3033C342.79 29.2337 343.335 29.1715 343.752 29.1168C344.17 29.0572 344.473 28.9677 344.662 28.8484C344.856 28.7241 344.953 28.5327 344.953 28.2741V28.2294C344.953 27.6676 344.786 27.2326 344.453 26.9244C344.12 26.6161 343.64 26.462 343.014 26.462C342.353 26.462 341.828 26.6062 341.441 26.8945C341.058 27.1829 340.799 27.5234 340.665 27.9162L338.144 27.5582C338.343 26.8622 338.671 26.2805 339.129 25.8132C339.586 25.3409 340.145 24.9879 340.807 24.7543C341.468 24.5156 342.199 24.3963 342.999 24.3963C343.551 24.3963 344.1 24.4609 344.647 24.5902C345.194 24.7195 345.694 24.9332 346.146 25.2315C346.599 25.5249 346.962 25.9251 347.235 26.4322C347.513 26.9393 347.653 27.5732 347.653 28.3338V36H345.057V34.4265H344.968C344.804 34.7447 344.573 35.043 344.274 35.3214C343.981 35.5948 343.611 35.8161 343.163 35.9851C342.721 36.1491 342.201 36.2312 341.605 36.2312ZM342.306 34.2475C342.848 34.2475 343.317 34.1406 343.715 33.9268C344.113 33.7081 344.419 33.4197 344.632 33.0618C344.851 32.7038 344.96 32.3136 344.96 31.891V30.5412C344.876 30.6108 344.732 30.6754 344.528 30.7351C344.329 30.7947 344.105 30.8469 343.857 30.8917C343.608 30.9364 343.362 30.9762 343.118 31.011C342.875 31.0458 342.664 31.0756 342.485 31.1005C342.082 31.1552 341.721 31.2447 341.403 31.369C341.085 31.4933 340.834 31.6673 340.65 31.891C340.466 32.1097 340.374 32.3931 340.374 32.7411C340.374 33.2383 340.556 33.6136 340.919 33.8672C341.281 34.1207 341.744 34.2475 342.306 34.2475Z",
        fill: "black",
      }),
      C.createElement(
        "defs",
        null,
        C.createElement(
          "pattern",
          {
            id: "pattern0_157_11",
            patternContentUnits: "objectBoundingBox",
            width: 1,
            height: 1,
          },
          C.createElement("use", {
            xlinkHref: "#image0_157_11",
            transform: "scale(0.0018018 0.00934579)",
          })
        ),
        C.createElement("image", {
          id: "image0_157_11",
          width: 555,
          height: 125,
          xlinkHref:
            "data:image/png;base64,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",
        })
      )
    ),
  Ln = () => {
    const [e, t] = C.useState(!0),
      [n, r] = C.useState(!0),
      [i, l] = C.useState(""),
      [s, a] = C.useState([]),
      o = Mo(),
      u = () => {
        r(!n), t(!e);
      },
      d = [
        "Партнери",
        "Консалтинг",
        "Контакти",
        "Про нас",
        "Про компанію",
        "Аудит",
        "Головна",
      ],
      f = new Map([
        ["Партнери", "/partners"],
        ["Консалтинг", "/consulting"],
        ["Про нас", "/about"],
        ["Про компанію", "/about"],
        ["Аудит", "/audit"],
        ["Головна", "/"],
        ["Контакти", "/contacts"],
      ]),
      m = (g) => {
        const y = g.target.value;
        l(y);
        const w = d.filter((E) => E.toLowerCase().includes(y.toLowerCase()));
        a(w);
      };
    return c.jsx(c.Fragment, {
      children: c.jsxs("div", {
        className: "header",
        children: [
          c.jsx("div", {
            className: "header-logo",
            children: c.jsx("div", {
              className: "header-logo_image",
              children: c.jsx(Pe, { to: "/", children: c.jsx(xh, {}) }),
            }),
          }),
          c.jsxs("div", {
            className: "header-nav",
            children: [
              c.jsxs("ul", {
                className: "header-nav_list",
                children: [
                  c.jsx("li", {
                    className: "header-nav_item nav-btn1",
                    children: c.jsx(Pe, {
                      className: "header-nav_item__link",
                      to: "/about",
                      children: "Про нас",
                    }),
                  }),
                  c.jsx("li", {
                    className: "header-nav_item nav-btn2",
                    children: c.jsx(Pe, {
                      className: "header-nav_item__link",
                      to: "/audit",
                      children: "Аудит",
                    }),
                  }),
                  c.jsx("li", {
                    className: "header-nav_item nav-btn3",
                    children: c.jsx(Pe, {
                      className: "header-nav_item__link",
                      to: "/consulting",
                      children: "Консалтинг",
                    }),
                  }),
                  c.jsx("li", {
                    className: "header-nav_item nav-btn4",
                    children: c.jsx(Pe, {
                      className: "header-nav_item__link",
                      to: "/contacts",
                      children: "Контакти",
                    }),
                  }),
                  c.jsxs("div", {
                    className: `header-nav_input ${e ? "fade-out" : ""}`,
                    children: [
                      c.jsx("input", {
                        className: "header-nav_input__input",
                        type: "text",
                        value: i,
                        onChange: m,
                        placeholder: "Пошук",
                      }),
                      c.jsx("button", {
                        className: "header-nav_input__close",
                        onClick: u,
                        children: c.jsx("img", {
                          src: "/images/all/close.svg",
                          alt: "close",
                          className: "header-nav__close-img",
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              c.jsx("div", {
                className: "header-nav_search",
                children: c.jsx("button", {
                  className: "header-nav_search__btn",
                  onClick: u,
                  children: c.jsx(wh, {}),
                }),
              }),
              s.length > 0 &&
                !e &&
                c.jsx("div", {
                  className: "header-nav__options",
                  children: s.map((g, y) =>
                    c.jsx(
                      "div",
                      {
                        className: "header-nav__options-item",
                        children: c.jsx("button", {
                          className: "header-nav__options-item_text",
                          onClick: () => o(f.get(g)),
                          children: g,
                        }),
                      },
                      y
                    )
                  ),
                }),
            ],
          }),
        ],
      }),
    });
  },
  Mn = () =>
    c.jsx(c.Fragment, {
      children: c.jsx("div", {
        className: "footer",
        children: c.jsxs("div", {
          className: "footer-content",
          children: [
            c.jsxs("ul", {
              className: "footer-content_list",
              children: [
                c.jsx("li", {
                  className: "footer-content_list__item footer-label",
                  children: "Послуги та засновники",
                }),
                c.jsx("li", {
                  className: "footer-content_list__item",
                  children: c.jsx(Pe, { to: "/audit", children: "Аудит" }),
                }),
                c.jsx("li", {
                  className: "footer-content_list__item",
                  children: c.jsx(Pe, {
                    to: "/consulting",
                    children: "Консалтинг",
                  }),
                }),
                c.jsx("li", {
                  className: "footer-content_list__item",
                  children: c.jsx(Pe, {
                    to: "/partners",
                    children: "Партнери",
                  }),
                }),
                c.jsx("li", {
                  className: "footer-content_list__item footer-copyrighing",
                  children: "© 2024 empacta",
                }),
              ],
            }),
            c.jsxs("ul", {
              className: "footer-content_list",
              children: [
                c.jsx("li", {
                  className: "footer-content_list__item footer-label",
                  children: "Про нас",
                }),
                c.jsx("li", {
                  className: "footer-content_list__item",
                  children: c.jsx(Pe, {
                    to: "/about",
                    children: "Про компанію",
                  }),
                }),
              ],
            }),
            c.jsxs("ul", {
              className: "footer-content_list",
              children: [
                c.jsx("li", {
                  className: "footer-content_list__item footer-label",
                  children: "Соціальні мережі",
                }),
                c.jsx("li", {
                  className: "footer-content_list__item",
                  children: "Instagram",
                }),
                c.jsx("li", {
                  className: "footer-content_list__item",
                  children: "Facebook",
                }),
                c.jsx("li", {
                  className: "footer-content_list__item",
                  children: "Telegram",
                }),
                c.jsx("li", {
                  className: "footer-content_list__item",
                  children: "YouTube",
                }),
              ],
            }),
            c.jsxs("ul", {
              className: "footer-content_list",
              children: [
                c.jsx("li", {
                  className: "footer-content_list__item footer-label",
                  children: "Контакти",
                }),
                c.jsx("li", {
                  className: "footer-content_list__item footer-address",
                  children:
                    "03035 Київ, Україна вул. Георгія Кірпи, 2-А, офіс 409",
                }),
                c.jsx("li", {
                  className: "footer-content_list__item",
                  children: "empacta@ukr.net",
                }),
                c.jsx("li", {
                  className: "footer-content_list__item",
                  children: "+38 096 748 64 35",
                }),
              ],
            }),
          ],
        }),
      }),
    });
function Za(e) {
  return (
    e !== null &&
    typeof e == "object" &&
    "constructor" in e &&
    e.constructor === Object
  );
}
function Io(e, t) {
  e === void 0 && (e = {}),
    t === void 0 && (t = {}),
    Object.keys(t).forEach((n) => {
      typeof e[n] > "u"
        ? (e[n] = t[n])
        : Za(t[n]) &&
          Za(e[n]) &&
          Object.keys(t[n]).length > 0 &&
          Io(e[n], t[n]);
    });
}
const Md = {
  body: {},
  addEventListener() {},
  removeEventListener() {},
  activeElement: { blur() {}, nodeName: "" },
  querySelector() {
    return null;
  },
  querySelectorAll() {
    return [];
  },
  getElementById() {
    return null;
  },
  createEvent() {
    return { initEvent() {} };
  },
  createElement() {
    return {
      children: [],
      childNodes: [],
      style: {},
      setAttribute() {},
      getElementsByTagName() {
        return [];
      },
    };
  },
  createElementNS() {
    return {};
  },
  importNode() {
    return null;
  },
  location: {
    hash: "",
    host: "",
    hostname: "",
    href: "",
    origin: "",
    pathname: "",
    protocol: "",
    search: "",
  },
};
function In() {
  const e = typeof document < "u" ? document : {};
  return Io(e, Md), e;
}
const Sh = {
  document: Md,
  navigator: { userAgent: "" },
  location: {
    hash: "",
    host: "",
    hostname: "",
    href: "",
    origin: "",
    pathname: "",
    protocol: "",
    search: "",
  },
  history: { replaceState() {}, pushState() {}, go() {}, back() {} },
  CustomEvent: function () {
    return this;
  },
  addEventListener() {},
  removeEventListener() {},
  getComputedStyle() {
    return {
      getPropertyValue() {
        return "";
      },
    };
  },
  Image() {},
  Date() {},
  screen: {},
  setTimeout() {},
  clearTimeout() {},
  matchMedia() {
    return {};
  },
  requestAnimationFrame(e) {
    return typeof setTimeout > "u" ? (e(), null) : setTimeout(e, 0);
  },
  cancelAnimationFrame(e) {
    typeof setTimeout > "u" || clearTimeout(e);
  },
};
function Me() {
  const e = typeof window < "u" ? window : {};
  return Io(e, Sh), e;
}
function Eh(e) {
  return (
    e === void 0 && (e = ""),
    e
      .trim()
      .split(" ")
      .filter((t) => !!t.trim())
  );
}
function Ch(e) {
  const t = e;
  Object.keys(t).forEach((n) => {
    try {
      t[n] = null;
    } catch {}
    try {
      delete t[n];
    } catch {}
  });
}
function Ls(e, t) {
  return t === void 0 && (t = 0), setTimeout(e, t);
}
function _i() {
  return Date.now();
}
function Th(e) {
  const t = Me();
  let n;
  return (
    t.getComputedStyle && (n = t.getComputedStyle(e, null)),
    !n && e.currentStyle && (n = e.currentStyle),
    n || (n = e.style),
    n
  );
}
function Ph(e, t) {
  t === void 0 && (t = "x");
  const n = Me();
  let r, i, l;
  const s = Th(e);
  return (
    n.WebKitCSSMatrix
      ? ((i = s.transform || s.webkitTransform),
        i.split(",").length > 6 &&
          (i = i
            .split(", ")
            .map((a) => a.replace(",", "."))
            .join(", ")),
        (l = new n.WebKitCSSMatrix(i === "none" ? "" : i)))
      : ((l =
          s.MozTransform ||
          s.OTransform ||
          s.MsTransform ||
          s.msTransform ||
          s.transform ||
          s
            .getPropertyValue("transform")
            .replace("translate(", "matrix(1, 0, 0, 1,")),
        (r = l.toString().split(","))),
    t === "x" &&
      (n.WebKitCSSMatrix
        ? (i = l.m41)
        : r.length === 16
        ? (i = parseFloat(r[12]))
        : (i = parseFloat(r[4]))),
    t === "y" &&
      (n.WebKitCSSMatrix
        ? (i = l.m42)
        : r.length === 16
        ? (i = parseFloat(r[13]))
        : (i = parseFloat(r[5]))),
    i || 0
  );
}
function Yr(e) {
  return (
    typeof e == "object" &&
    e !== null &&
    e.constructor &&
    Object.prototype.toString.call(e).slice(8, -1) === "Object"
  );
}
function Nh(e) {
  return typeof window < "u" && typeof window.HTMLElement < "u"
    ? e instanceof HTMLElement
    : e && (e.nodeType === 1 || e.nodeType === 11);
}
function Te() {
  const e = Object(arguments.length <= 0 ? void 0 : arguments[0]),
    t = ["__proto__", "constructor", "prototype"];
  for (let n = 1; n < arguments.length; n += 1) {
    const r = n < 0 || arguments.length <= n ? void 0 : arguments[n];
    if (r != null && !Nh(r)) {
      const i = Object.keys(Object(r)).filter((l) => t.indexOf(l) < 0);
      for (let l = 0, s = i.length; l < s; l += 1) {
        const a = i[l],
          o = Object.getOwnPropertyDescriptor(r, a);
        o !== void 0 &&
          o.enumerable &&
          (Yr(e[a]) && Yr(r[a])
            ? r[a].__swiper__
              ? (e[a] = r[a])
              : Te(e[a], r[a])
            : !Yr(e[a]) && Yr(r[a])
            ? ((e[a] = {}), r[a].__swiper__ ? (e[a] = r[a]) : Te(e[a], r[a]))
            : (e[a] = r[a]));
      }
    }
  }
  return e;
}
function br(e, t, n) {
  e.style.setProperty(t, n);
}
function Id(e) {
  let { swiper: t, targetPosition: n, side: r } = e;
  const i = Me(),
    l = -t.translate;
  let s = null,
    a;
  const o = t.params.speed;
  (t.wrapperEl.style.scrollSnapType = "none"),
    i.cancelAnimationFrame(t.cssModeFrameID);
  const u = n > l ? "next" : "prev",
    d = (m, g) => (u === "next" && m >= g) || (u === "prev" && m <= g),
    f = () => {
      (a = new Date().getTime()), s === null && (s = a);
      const m = Math.max(Math.min((a - s) / o, 1), 0),
        g = 0.5 - Math.cos(m * Math.PI) / 2;
      let y = l + g * (n - l);
      if ((d(y, n) && (y = n), t.wrapperEl.scrollTo({ [r]: y }), d(y, n))) {
        (t.wrapperEl.style.overflow = "hidden"),
          (t.wrapperEl.style.scrollSnapType = ""),
          setTimeout(() => {
            (t.wrapperEl.style.overflow = ""), t.wrapperEl.scrollTo({ [r]: y });
          }),
          i.cancelAnimationFrame(t.cssModeFrameID);
        return;
      }
      t.cssModeFrameID = i.requestAnimationFrame(f);
    };
  f();
}
function tt(e, t) {
  t === void 0 && (t = "");
  const n = [...e.children];
  return (
    e instanceof HTMLSlotElement && n.push(...e.assignedElements()),
    t ? n.filter((r) => r.matches(t)) : n
  );
}
function kh(e, t) {
  const n = t.contains(e);
  return !n && t instanceof HTMLSlotElement
    ? [...t.assignedElements()].includes(e)
    : n;
}
function zi(e) {
  try {
    console.warn(e);
    return;
  } catch {}
}
function Ms(e, t) {
  t === void 0 && (t = []);
  const n = document.createElement(e);
  return n.classList.add(...(Array.isArray(t) ? t : Eh(t))), n;
}
function jh(e, t) {
  const n = [];
  for (; e.previousElementSibling; ) {
    const r = e.previousElementSibling;
    t ? r.matches(t) && n.push(r) : n.push(r), (e = r);
  }
  return n;
}
function Ah(e, t) {
  const n = [];
  for (; e.nextElementSibling; ) {
    const r = e.nextElementSibling;
    t ? r.matches(t) && n.push(r) : n.push(r), (e = r);
  }
  return n;
}
function gt(e, t) {
  return Me().getComputedStyle(e, null).getPropertyValue(t);
}
function $a(e) {
  let t = e,
    n;
  if (t) {
    for (n = 0; (t = t.previousSibling) !== null; )
      t.nodeType === 1 && (n += 1);
    return n;
  }
}
function Lh(e, t) {
  const n = [];
  let r = e.parentElement;
  for (; r; ) n.push(r), (r = r.parentElement);
  return n;
}
function eu(e, t, n) {
  const r = Me();
  return (
    e[t === "width" ? "offsetWidth" : "offsetHeight"] +
    parseFloat(
      r
        .getComputedStyle(e, null)
        .getPropertyValue(t === "width" ? "margin-right" : "margin-top")
    ) +
    parseFloat(
      r
        .getComputedStyle(e, null)
        .getPropertyValue(t === "width" ? "margin-left" : "margin-bottom")
    )
  );
}
let jl;
function Mh() {
  const e = Me(),
    t = In();
  return {
    smoothScroll:
      t.documentElement &&
      t.documentElement.style &&
      "scrollBehavior" in t.documentElement.style,
    touch: !!(
      "ontouchstart" in e ||
      (e.DocumentTouch && t instanceof e.DocumentTouch)
    ),
  };
}
function _d() {
  return jl || (jl = Mh()), jl;
}
let Al;
function Ih(e) {
  let { userAgent: t } = e === void 0 ? {} : e;
  const n = _d(),
    r = Me(),
    i = r.navigator.platform,
    l = t || r.navigator.userAgent,
    s = { ios: !1, android: !1 },
    a = r.screen.width,
    o = r.screen.height,
    u = l.match(/(Android);?[\s\/]+([\d.]+)?/);
  let d = l.match(/(iPad).*OS\s([\d_]+)/);
  const f = l.match(/(iPod)(.*OS\s([\d_]+))?/),
    m = !d && l.match(/(iPhone\sOS|iOS)\s([\d_]+)/),
    g = i === "Win32";
  let y = i === "MacIntel";
  const w = [
    "1024x1366",
    "1366x1024",
    "834x1194",
    "1194x834",
    "834x1112",
    "1112x834",
    "768x1024",
    "1024x768",
    "820x1180",
    "1180x820",
    "810x1080",
    "1080x810",
  ];
  return (
    !d &&
      y &&
      n.touch &&
      w.indexOf(`${a}x${o}`) >= 0 &&
      ((d = l.match(/(Version)\/([\d.]+)/)),
      d || (d = [0, 1, "13_0_0"]),
      (y = !1)),
    u && !g && ((s.os = "android"), (s.android = !0)),
    (d || m || f) && ((s.os = "ios"), (s.ios = !0)),
    s
  );
}
function zd(e) {
  return e === void 0 && (e = {}), Al || (Al = Ih(e)), Al;
}
let Ll;
function _h() {
  const e = Me(),
    t = zd();
  let n = !1;
  function r() {
    const a = e.navigator.userAgent.toLowerCase();
    return (
      a.indexOf("safari") >= 0 &&
      a.indexOf("chrome") < 0 &&
      a.indexOf("android") < 0
    );
  }
  if (r()) {
    const a = String(e.navigator.userAgent);
    if (a.includes("Version/")) {
      const [o, u] = a
        .split("Version/")[1]
        .split(" ")[0]
        .split(".")
        .map((d) => Number(d));
      n = o < 16 || (o === 16 && u < 2);
    }
  }
  const i = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(
      e.navigator.userAgent
    ),
    l = r(),
    s = l || (i && t.ios);
  return {
    isSafari: n || l,
    needPerspectiveFix: n,
    need3dFix: s,
    isWebView: i,
  };
}
function zh() {
  return Ll || (Ll = _h()), Ll;
}
function Oh(e) {
  let { swiper: t, on: n, emit: r } = e;
  const i = Me();
  let l = null,
    s = null;
  const a = () => {
      !t || t.destroyed || !t.initialized || (r("beforeResize"), r("resize"));
    },
    o = () => {
      !t ||
        t.destroyed ||
        !t.initialized ||
        ((l = new ResizeObserver((f) => {
          s = i.requestAnimationFrame(() => {
            const { width: m, height: g } = t;
            let y = m,
              w = g;
            f.forEach((E) => {
              let { contentBoxSize: p, contentRect: h, target: v } = E;
              (v && v !== t.el) ||
                ((y = h ? h.width : (p[0] || p).inlineSize),
                (w = h ? h.height : (p[0] || p).blockSize));
            }),
              (y !== m || w !== g) && a();
          });
        })),
        l.observe(t.el));
    },
    u = () => {
      s && i.cancelAnimationFrame(s),
        l && l.unobserve && t.el && (l.unobserve(t.el), (l = null));
    },
    d = () => {
      !t || t.destroyed || !t.initialized || r("orientationchange");
    };
  n("init", () => {
    if (t.params.resizeObserver && typeof i.ResizeObserver < "u") {
      o();
      return;
    }
    i.addEventListener("resize", a), i.addEventListener("orientationchange", d);
  }),
    n("destroy", () => {
      u(),
        i.removeEventListener("resize", a),
        i.removeEventListener("orientationchange", d);
    });
}
function Dh(e) {
  let { swiper: t, extendParams: n, on: r, emit: i } = e;
  const l = [],
    s = Me(),
    a = function (d, f) {
      f === void 0 && (f = {});
      const m = s.MutationObserver || s.WebkitMutationObserver,
        g = new m((y) => {
          if (t.__preventObserver__) return;
          if (y.length === 1) {
            i("observerUpdate", y[0]);
            return;
          }
          const w = function () {
            i("observerUpdate", y[0]);
          };
          s.requestAnimationFrame
            ? s.requestAnimationFrame(w)
            : s.setTimeout(w, 0);
        });
      g.observe(d, {
        attributes: typeof f.attributes > "u" ? !0 : f.attributes,
        childList: t.isElement || (typeof f.childList > "u" ? !0 : f).childList,
        characterData: typeof f.characterData > "u" ? !0 : f.characterData,
      }),
        l.push(g);
    },
    o = () => {
      if (t.params.observer) {
        if (t.params.observeParents) {
          const d = Lh(t.hostEl);
          for (let f = 0; f < d.length; f += 1) a(d[f]);
        }
        a(t.hostEl, { childList: t.params.observeSlideChildren }),
          a(t.wrapperEl, { attributes: !1 });
      }
    },
    u = () => {
      l.forEach((d) => {
        d.disconnect();
      }),
        l.splice(0, l.length);
    };
  n({ observer: !1, observeParents: !1, observeSlideChildren: !1 }),
    r("init", o),
    r("destroy", u);
}
var Rh = {
  on(e, t, n) {
    const r = this;
    if (!r.eventsListeners || r.destroyed || typeof t != "function") return r;
    const i = n ? "unshift" : "push";
    return (
      e.split(" ").forEach((l) => {
        r.eventsListeners[l] || (r.eventsListeners[l] = []),
          r.eventsListeners[l][i](t);
      }),
      r
    );
  },
  once(e, t, n) {
    const r = this;
    if (!r.eventsListeners || r.destroyed || typeof t != "function") return r;
    function i() {
      r.off(e, i), i.__emitterProxy && delete i.__emitterProxy;
      for (var l = arguments.length, s = new Array(l), a = 0; a < l; a++)
        s[a] = arguments[a];
      t.apply(r, s);
    }
    return (i.__emitterProxy = t), r.on(e, i, n);
  },
  onAny(e, t) {
    const n = this;
    if (!n.eventsListeners || n.destroyed || typeof e != "function") return n;
    const r = t ? "unshift" : "push";
    return n.eventsAnyListeners.indexOf(e) < 0 && n.eventsAnyListeners[r](e), n;
  },
  offAny(e) {
    const t = this;
    if (!t.eventsListeners || t.destroyed || !t.eventsAnyListeners) return t;
    const n = t.eventsAnyListeners.indexOf(e);
    return n >= 0 && t.eventsAnyListeners.splice(n, 1), t;
  },
  off(e, t) {
    const n = this;
    return (
      !n.eventsListeners ||
        n.destroyed ||
        !n.eventsListeners ||
        e.split(" ").forEach((r) => {
          typeof t > "u"
            ? (n.eventsListeners[r] = [])
            : n.eventsListeners[r] &&
              n.eventsListeners[r].forEach((i, l) => {
                (i === t || (i.__emitterProxy && i.__emitterProxy === t)) &&
                  n.eventsListeners[r].splice(l, 1);
              });
        }),
      n
    );
  },
  emit() {
    const e = this;
    if (!e.eventsListeners || e.destroyed || !e.eventsListeners) return e;
    let t, n, r;
    for (var i = arguments.length, l = new Array(i), s = 0; s < i; s++)
      l[s] = arguments[s];
    return (
      typeof l[0] == "string" || Array.isArray(l[0])
        ? ((t = l[0]), (n = l.slice(1, l.length)), (r = e))
        : ((t = l[0].events), (n = l[0].data), (r = l[0].context || e)),
      n.unshift(r),
      (Array.isArray(t) ? t : t.split(" ")).forEach((o) => {
        e.eventsAnyListeners &&
          e.eventsAnyListeners.length &&
          e.eventsAnyListeners.forEach((u) => {
            u.apply(r, [o, ...n]);
          }),
          e.eventsListeners &&
            e.eventsListeners[o] &&
            e.eventsListeners[o].forEach((u) => {
              u.apply(r, n);
            });
      }),
      e
    );
  },
};
function Bh() {
  const e = this;
  let t, n;
  const r = e.el;
  typeof e.params.width < "u" && e.params.width !== null
    ? (t = e.params.width)
    : (t = r.clientWidth),
    typeof e.params.height < "u" && e.params.height !== null
      ? (n = e.params.height)
      : (n = r.clientHeight),
    !((t === 0 && e.isHorizontal()) || (n === 0 && e.isVertical())) &&
      ((t =
        t -
        parseInt(gt(r, "padding-left") || 0, 10) -
        parseInt(gt(r, "padding-right") || 0, 10)),
      (n =
        n -
        parseInt(gt(r, "padding-top") || 0, 10) -
        parseInt(gt(r, "padding-bottom") || 0, 10)),
      Number.isNaN(t) && (t = 0),
      Number.isNaN(n) && (n = 0),
      Object.assign(e, {
        width: t,
        height: n,
        size: e.isHorizontal() ? t : n,
      }));
}
function Fh() {
  const e = this;
  function t(P, I) {
    return parseFloat(P.getPropertyValue(e.getDirectionLabel(I)) || 0);
  }
  const n = e.params,
    { wrapperEl: r, slidesEl: i, size: l, rtlTranslate: s, wrongRTL: a } = e,
    o = e.virtual && n.virtual.enabled,
    u = o ? e.virtual.slides.length : e.slides.length,
    d = tt(i, `.${e.params.slideClass}, swiper-slide`),
    f = o ? e.virtual.slides.length : d.length;
  let m = [];
  const g = [],
    y = [];
  let w = n.slidesOffsetBefore;
  typeof w == "function" && (w = n.slidesOffsetBefore.call(e));
  let E = n.slidesOffsetAfter;
  typeof E == "function" && (E = n.slidesOffsetAfter.call(e));
  const p = e.snapGrid.length,
    h = e.slidesGrid.length;
  let v = n.spaceBetween,
    x = -w,
    S = 0,
    T = 0;
  if (typeof l > "u") return;
  typeof v == "string" && v.indexOf("%") >= 0
    ? (v = (parseFloat(v.replace("%", "")) / 100) * l)
    : typeof v == "string" && (v = parseFloat(v)),
    (e.virtualSize = -v),
    d.forEach((P) => {
      s ? (P.style.marginLeft = "") : (P.style.marginRight = ""),
        (P.style.marginBottom = ""),
        (P.style.marginTop = "");
    }),
    n.centeredSlides &&
      n.cssMode &&
      (br(r, "--swiper-centered-offset-before", ""),
      br(r, "--swiper-centered-offset-after", ""));
  const j = n.grid && n.grid.rows > 1 && e.grid;
  j ? e.grid.initSlides(d) : e.grid && e.grid.unsetSlides();
  let k;
  const L =
    n.slidesPerView === "auto" &&
    n.breakpoints &&
    Object.keys(n.breakpoints).filter(
      (P) => typeof n.breakpoints[P].slidesPerView < "u"
    ).length > 0;
  for (let P = 0; P < f; P += 1) {
    k = 0;
    let I;
    if (
      (d[P] && (I = d[P]),
      j && e.grid.updateSlide(P, I, d),
      !(d[P] && gt(I, "display") === "none"))
    ) {
      if (n.slidesPerView === "auto") {
        L && (d[P].style[e.getDirectionLabel("width")] = "");
        const D = getComputedStyle(I),
          z = I.style.transform,
          V = I.style.webkitTransform;
        if (
          (z && (I.style.transform = "none"),
          V && (I.style.webkitTransform = "none"),
          n.roundLengths)
        )
          k = e.isHorizontal() ? eu(I, "width") : eu(I, "height");
        else {
          const te = t(D, "width"),
            ge = t(D, "padding-left"),
            It = t(D, "padding-right"),
            A = t(D, "margin-left"),
            _ = t(D, "margin-right"),
            O = D.getPropertyValue("box-sizing");
          if (O && O === "border-box") k = te + A + _;
          else {
            const { clientWidth: Y, offsetWidth: J } = I;
            k = te + ge + It + A + _ + (J - Y);
          }
        }
        z && (I.style.transform = z),
          V && (I.style.webkitTransform = V),
          n.roundLengths && (k = Math.floor(k));
      } else
        (k = (l - (n.slidesPerView - 1) * v) / n.slidesPerView),
          n.roundLengths && (k = Math.floor(k)),
          d[P] && (d[P].style[e.getDirectionLabel("width")] = `${k}px`);
      d[P] && (d[P].swiperSlideSize = k),
        y.push(k),
        n.centeredSlides
          ? ((x = x + k / 2 + S / 2 + v),
            S === 0 && P !== 0 && (x = x - l / 2 - v),
            P === 0 && (x = x - l / 2 - v),
            Math.abs(x) < 1 / 1e3 && (x = 0),
            n.roundLengths && (x = Math.floor(x)),
            T % n.slidesPerGroup === 0 && m.push(x),
            g.push(x))
          : (n.roundLengths && (x = Math.floor(x)),
            (T - Math.min(e.params.slidesPerGroupSkip, T)) %
              e.params.slidesPerGroup ===
              0 && m.push(x),
            g.push(x),
            (x = x + k + v)),
        (e.virtualSize += k + v),
        (S = k),
        (T += 1);
    }
  }
  if (
    ((e.virtualSize = Math.max(e.virtualSize, l) + E),
    s &&
      a &&
      (n.effect === "slide" || n.effect === "coverflow") &&
      (r.style.width = `${e.virtualSize + v}px`),
    n.setWrapperSize &&
      (r.style[e.getDirectionLabel("width")] = `${e.virtualSize + v}px`),
    j && e.grid.updateWrapperSize(k, m),
    !n.centeredSlides)
  ) {
    const P = [];
    for (let I = 0; I < m.length; I += 1) {
      let D = m[I];
      n.roundLengths && (D = Math.floor(D)),
        m[I] <= e.virtualSize - l && P.push(D);
    }
    (m = P),
      Math.floor(e.virtualSize - l) - Math.floor(m[m.length - 1]) > 1 &&
        m.push(e.virtualSize - l);
  }
  if (o && n.loop) {
    const P = y[0] + v;
    if (n.slidesPerGroup > 1) {
      const I = Math.ceil(
          (e.virtual.slidesBefore + e.virtual.slidesAfter) / n.slidesPerGroup
        ),
        D = P * n.slidesPerGroup;
      for (let z = 0; z < I; z += 1) m.push(m[m.length - 1] + D);
    }
    for (let I = 0; I < e.virtual.slidesBefore + e.virtual.slidesAfter; I += 1)
      n.slidesPerGroup === 1 && m.push(m[m.length - 1] + P),
        g.push(g[g.length - 1] + P),
        (e.virtualSize += P);
  }
  if ((m.length === 0 && (m = [0]), v !== 0)) {
    const P =
      e.isHorizontal() && s ? "marginLeft" : e.getDirectionLabel("marginRight");
    d.filter((I, D) =>
      !n.cssMode || n.loop ? !0 : D !== d.length - 1
    ).forEach((I) => {
      I.style[P] = `${v}px`;
    });
  }
  if (n.centeredSlides && n.centeredSlidesBounds) {
    let P = 0;
    y.forEach((D) => {
      P += D + (v || 0);
    }),
      (P -= v);
    const I = P > l ? P - l : 0;
    m = m.map((D) => (D <= 0 ? -w : D > I ? I + E : D));
  }
  if (n.centerInsufficientSlides) {
    let P = 0;
    y.forEach((D) => {
      P += D + (v || 0);
    }),
      (P -= v);
    const I = (n.slidesOffsetBefore || 0) + (n.slidesOffsetAfter || 0);
    if (P + I < l) {
      const D = (l - P - I) / 2;
      m.forEach((z, V) => {
        m[V] = z - D;
      }),
        g.forEach((z, V) => {
          g[V] = z + D;
        });
    }
  }
  if (
    (Object.assign(e, {
      slides: d,
      snapGrid: m,
      slidesGrid: g,
      slidesSizesGrid: y,
    }),
    n.centeredSlides && n.cssMode && !n.centeredSlidesBounds)
  ) {
    br(r, "--swiper-centered-offset-before", `${-m[0]}px`),
      br(
        r,
        "--swiper-centered-offset-after",
        `${e.size / 2 - y[y.length - 1] / 2}px`
      );
    const P = -e.snapGrid[0],
      I = -e.slidesGrid[0];
    (e.snapGrid = e.snapGrid.map((D) => D + P)),
      (e.slidesGrid = e.slidesGrid.map((D) => D + I));
  }
  if (
    (f !== u && e.emit("slidesLengthChange"),
    m.length !== p &&
      (e.params.watchOverflow && e.checkOverflow(),
      e.emit("snapGridLengthChange")),
    g.length !== h && e.emit("slidesGridLengthChange"),
    n.watchSlidesProgress && e.updateSlidesOffset(),
    e.emit("slidesUpdated"),
    !o && !n.cssMode && (n.effect === "slide" || n.effect === "fade"))
  ) {
    const P = `${n.containerModifierClass}backface-hidden`,
      I = e.el.classList.contains(P);
    f <= n.maxBackfaceHiddenSlides
      ? I || e.el.classList.add(P)
      : I && e.el.classList.remove(P);
  }
}
function Vh(e) {
  const t = this,
    n = [],
    r = t.virtual && t.params.virtual.enabled;
  let i = 0,
    l;
  typeof e == "number"
    ? t.setTransition(e)
    : e === !0 && t.setTransition(t.params.speed);
  const s = (a) => (r ? t.slides[t.getSlideIndexByData(a)] : t.slides[a]);
  if (t.params.slidesPerView !== "auto" && t.params.slidesPerView > 1)
    if (t.params.centeredSlides)
      (t.visibleSlides || []).forEach((a) => {
        n.push(a);
      });
    else
      for (l = 0; l < Math.ceil(t.params.slidesPerView); l += 1) {
        const a = t.activeIndex + l;
        if (a > t.slides.length && !r) break;
        n.push(s(a));
      }
  else n.push(s(t.activeIndex));
  for (l = 0; l < n.length; l += 1)
    if (typeof n[l] < "u") {
      const a = n[l].offsetHeight;
      i = a > i ? a : i;
    }
  (i || i === 0) && (t.wrapperEl.style.height = `${i}px`);
}
function Hh() {
  const e = this,
    t = e.slides,
    n = e.isElement
      ? e.isHorizontal()
        ? e.wrapperEl.offsetLeft
        : e.wrapperEl.offsetTop
      : 0;
  for (let r = 0; r < t.length; r += 1)
    t[r].swiperSlideOffset =
      (e.isHorizontal() ? t[r].offsetLeft : t[r].offsetTop) -
      n -
      e.cssOverflowAdjustment();
}
const tu = (e, t, n) => {
  t && !e.classList.contains(n)
    ? e.classList.add(n)
    : !t && e.classList.contains(n) && e.classList.remove(n);
};
function Gh(e) {
  e === void 0 && (e = (this && this.translate) || 0);
  const t = this,
    n = t.params,
    { slides: r, rtlTranslate: i, snapGrid: l } = t;
  if (r.length === 0) return;
  typeof r[0].swiperSlideOffset > "u" && t.updateSlidesOffset();
  let s = -e;
  i && (s = e), (t.visibleSlidesIndexes = []), (t.visibleSlides = []);
  let a = n.spaceBetween;
  typeof a == "string" && a.indexOf("%") >= 0
    ? (a = (parseFloat(a.replace("%", "")) / 100) * t.size)
    : typeof a == "string" && (a = parseFloat(a));
  for (let o = 0; o < r.length; o += 1) {
    const u = r[o];
    let d = u.swiperSlideOffset;
    n.cssMode && n.centeredSlides && (d -= r[0].swiperSlideOffset);
    const f =
        (s + (n.centeredSlides ? t.minTranslate() : 0) - d) /
        (u.swiperSlideSize + a),
      m =
        (s - l[0] + (n.centeredSlides ? t.minTranslate() : 0) - d) /
        (u.swiperSlideSize + a),
      g = -(s - d),
      y = g + t.slidesSizesGrid[o],
      w = g >= 0 && g <= t.size - t.slidesSizesGrid[o],
      E =
        (g >= 0 && g < t.size - 1) ||
        (y > 1 && y <= t.size) ||
        (g <= 0 && y >= t.size);
    E && (t.visibleSlides.push(u), t.visibleSlidesIndexes.push(o)),
      tu(u, E, n.slideVisibleClass),
      tu(u, w, n.slideFullyVisibleClass),
      (u.progress = i ? -f : f),
      (u.originalProgress = i ? -m : m);
  }
}
function Uh(e) {
  const t = this;
  if (typeof e > "u") {
    const d = t.rtlTranslate ? -1 : 1;
    e = (t && t.translate && t.translate * d) || 0;
  }
  const n = t.params,
    r = t.maxTranslate() - t.minTranslate();
  let { progress: i, isBeginning: l, isEnd: s, progressLoop: a } = t;
  const o = l,
    u = s;
  if (r === 0) (i = 0), (l = !0), (s = !0);
  else {
    i = (e - t.minTranslate()) / r;
    const d = Math.abs(e - t.minTranslate()) < 1,
      f = Math.abs(e - t.maxTranslate()) < 1;
    (l = d || i <= 0), (s = f || i >= 1), d && (i = 0), f && (i = 1);
  }
  if (n.loop) {
    const d = t.getSlideIndexByData(0),
      f = t.getSlideIndexByData(t.slides.length - 1),
      m = t.slidesGrid[d],
      g = t.slidesGrid[f],
      y = t.slidesGrid[t.slidesGrid.length - 1],
      w = Math.abs(e);
    w >= m ? (a = (w - m) / y) : (a = (w + y - g) / y), a > 1 && (a -= 1);
  }
  Object.assign(t, { progress: i, progressLoop: a, isBeginning: l, isEnd: s }),
    (n.watchSlidesProgress || (n.centeredSlides && n.autoHeight)) &&
      t.updateSlidesProgress(e),
    l && !o && t.emit("reachBeginning toEdge"),
    s && !u && t.emit("reachEnd toEdge"),
    ((o && !l) || (u && !s)) && t.emit("fromEdge"),
    t.emit("progress", i);
}
const Ml = (e, t, n) => {
  t && !e.classList.contains(n)
    ? e.classList.add(n)
    : !t && e.classList.contains(n) && e.classList.remove(n);
};
function Wh() {
  const e = this,
    { slides: t, params: n, slidesEl: r, activeIndex: i } = e,
    l = e.virtual && n.virtual.enabled,
    s = e.grid && n.grid && n.grid.rows > 1,
    a = (f) => tt(r, `.${n.slideClass}${f}, swiper-slide${f}`)[0];
  let o, u, d;
  if (l)
    if (n.loop) {
      let f = i - e.virtual.slidesBefore;
      f < 0 && (f = e.virtual.slides.length + f),
        f >= e.virtual.slides.length && (f -= e.virtual.slides.length),
        (o = a(`[data-swiper-slide-index="${f}"]`));
    } else o = a(`[data-swiper-slide-index="${i}"]`);
  else
    s
      ? ((o = t.filter((f) => f.column === i)[0]),
        (d = t.filter((f) => f.column === i + 1)[0]),
        (u = t.filter((f) => f.column === i - 1)[0]))
      : (o = t[i]);
  o &&
    (s ||
      ((d = Ah(o, `.${n.slideClass}, swiper-slide`)[0]),
      n.loop && !d && (d = t[0]),
      (u = jh(o, `.${n.slideClass}, swiper-slide`)[0]),
      n.loop && !u === 0 && (u = t[t.length - 1]))),
    t.forEach((f) => {
      Ml(f, f === o, n.slideActiveClass),
        Ml(f, f === d, n.slideNextClass),
        Ml(f, f === u, n.slidePrevClass);
    }),
    e.emitSlidesClasses();
}
const li = (e, t) => {
    if (!e || e.destroyed || !e.params) return;
    const n = () => (e.isElement ? "swiper-slide" : `.${e.params.slideClass}`),
      r = t.closest(n());
    if (r) {
      let i = r.querySelector(`.${e.params.lazyPreloaderClass}`);
      !i &&
        e.isElement &&
        (r.shadowRoot
          ? (i = r.shadowRoot.querySelector(`.${e.params.lazyPreloaderClass}`))
          : requestAnimationFrame(() => {
              r.shadowRoot &&
                ((i = r.shadowRoot.querySelector(
                  `.${e.params.lazyPreloaderClass}`
                )),
                i && i.remove());
            })),
        i && i.remove();
    }
  },
  Il = (e, t) => {
    if (!e.slides[t]) return;
    const n = e.slides[t].querySelector('[loading="lazy"]');
    n && n.removeAttribute("loading");
  },
  Is = (e) => {
    if (!e || e.destroyed || !e.params) return;
    let t = e.params.lazyPreloadPrevNext;
    const n = e.slides.length;
    if (!n || !t || t < 0) return;
    t = Math.min(t, n);
    const r =
        e.params.slidesPerView === "auto"
          ? e.slidesPerViewDynamic()
          : Math.ceil(e.params.slidesPerView),
      i = e.activeIndex;
    if (e.params.grid && e.params.grid.rows > 1) {
      const s = i,
        a = [s - t];
      a.push(...Array.from({ length: t }).map((o, u) => s + r + u)),
        e.slides.forEach((o, u) => {
          a.includes(o.column) && Il(e, u);
        });
      return;
    }
    const l = i + r - 1;
    if (e.params.rewind || e.params.loop)
      for (let s = i - t; s <= l + t; s += 1) {
        const a = ((s % n) + n) % n;
        (a < i || a > l) && Il(e, a);
      }
    else
      for (let s = Math.max(i - t, 0); s <= Math.min(l + t, n - 1); s += 1)
        s !== i && (s > l || s < i) && Il(e, s);
  };
function Yh(e) {
  const { slidesGrid: t, params: n } = e,
    r = e.rtlTranslate ? e.translate : -e.translate;
  let i;
  for (let l = 0; l < t.length; l += 1)
    typeof t[l + 1] < "u"
      ? r >= t[l] && r < t[l + 1] - (t[l + 1] - t[l]) / 2
        ? (i = l)
        : r >= t[l] && r < t[l + 1] && (i = l + 1)
      : r >= t[l] && (i = l);
  return n.normalizeSlideIndex && (i < 0 || typeof i > "u") && (i = 0), i;
}
function bh(e) {
  const t = this,
    n = t.rtlTranslate ? t.translate : -t.translate,
    { snapGrid: r, params: i, activeIndex: l, realIndex: s, snapIndex: a } = t;
  let o = e,
    u;
  const d = (g) => {
    let y = g - t.virtual.slidesBefore;
    return (
      y < 0 && (y = t.virtual.slides.length + y),
      y >= t.virtual.slides.length && (y -= t.virtual.slides.length),
      y
    );
  };
  if ((typeof o > "u" && (o = Yh(t)), r.indexOf(n) >= 0)) u = r.indexOf(n);
  else {
    const g = Math.min(i.slidesPerGroupSkip, o);
    u = g + Math.floor((o - g) / i.slidesPerGroup);
  }
  if ((u >= r.length && (u = r.length - 1), o === l && !t.params.loop)) {
    u !== a && ((t.snapIndex = u), t.emit("snapIndexChange"));
    return;
  }
  if (o === l && t.params.loop && t.virtual && t.params.virtual.enabled) {
    t.realIndex = d(o);
    return;
  }
  const f = t.grid && i.grid && i.grid.rows > 1;
  let m;
  if (t.virtual && i.virtual.enabled && i.loop) m = d(o);
  else if (f) {
    const g = t.slides.filter((w) => w.column === o)[0];
    let y = parseInt(g.getAttribute("data-swiper-slide-index"), 10);
    Number.isNaN(y) && (y = Math.max(t.slides.indexOf(g), 0)),
      (m = Math.floor(y / i.grid.rows));
  } else if (t.slides[o]) {
    const g = t.slides[o].getAttribute("data-swiper-slide-index");
    g ? (m = parseInt(g, 10)) : (m = o);
  } else m = o;
  Object.assign(t, {
    previousSnapIndex: a,
    snapIndex: u,
    previousRealIndex: s,
    realIndex: m,
    previousIndex: l,
    activeIndex: o,
  }),
    t.initialized && Is(t),
    t.emit("activeIndexChange"),
    t.emit("snapIndexChange"),
    (t.initialized || t.params.runCallbacksOnInit) &&
      (s !== m && t.emit("realIndexChange"), t.emit("slideChange"));
}
function Qh(e, t) {
  const n = this,
    r = n.params;
  let i = e.closest(`.${r.slideClass}, swiper-slide`);
  !i &&
    n.isElement &&
    t &&
    t.length > 1 &&
    t.includes(e) &&
    [...t.slice(t.indexOf(e) + 1, t.length)].forEach((a) => {
      !i && a.matches && a.matches(`.${r.slideClass}, swiper-slide`) && (i = a);
    });
  let l = !1,
    s;
  if (i) {
    for (let a = 0; a < n.slides.length; a += 1)
      if (n.slides[a] === i) {
        (l = !0), (s = a);
        break;
      }
  }
  if (i && l)
    (n.clickedSlide = i),
      n.virtual && n.params.virtual.enabled
        ? (n.clickedIndex = parseInt(
            i.getAttribute("data-swiper-slide-index"),
            10
          ))
        : (n.clickedIndex = s);
  else {
    (n.clickedSlide = void 0), (n.clickedIndex = void 0);
    return;
  }
  r.slideToClickedSlide &&
    n.clickedIndex !== void 0 &&
    n.clickedIndex !== n.activeIndex &&
    n.slideToClickedSlide();
}
var Xh = {
  updateSize: Bh,
  updateSlides: Fh,
  updateAutoHeight: Vh,
  updateSlidesOffset: Hh,
  updateSlidesProgress: Gh,
  updateProgress: Uh,
  updateSlidesClasses: Wh,
  updateActiveIndex: bh,
  updateClickedSlide: Qh,
};
function Kh(e) {
  e === void 0 && (e = this.isHorizontal() ? "x" : "y");
  const t = this,
    { params: n, rtlTranslate: r, translate: i, wrapperEl: l } = t;
  if (n.virtualTranslate) return r ? -i : i;
  if (n.cssMode) return i;
  let s = Ph(l, e);
  return (s += t.cssOverflowAdjustment()), r && (s = -s), s || 0;
}
function qh(e, t) {
  const n = this,
    { rtlTranslate: r, params: i, wrapperEl: l, progress: s } = n;
  let a = 0,
    o = 0;
  const u = 0;
  n.isHorizontal() ? (a = r ? -e : e) : (o = e),
    i.roundLengths && ((a = Math.floor(a)), (o = Math.floor(o))),
    (n.previousTranslate = n.translate),
    (n.translate = n.isHorizontal() ? a : o),
    i.cssMode
      ? (l[n.isHorizontal() ? "scrollLeft" : "scrollTop"] = n.isHorizontal()
          ? -a
          : -o)
      : i.virtualTranslate ||
        (n.isHorizontal()
          ? (a -= n.cssOverflowAdjustment())
          : (o -= n.cssOverflowAdjustment()),
        (l.style.transform = `translate3d(${a}px, ${o}px, ${u}px)`));
  let d;
  const f = n.maxTranslate() - n.minTranslate();
  f === 0 ? (d = 0) : (d = (e - n.minTranslate()) / f),
    d !== s && n.updateProgress(e),
    n.emit("setTranslate", n.translate, t);
}
function Jh() {
  return -this.snapGrid[0];
}
function Zh() {
  return -this.snapGrid[this.snapGrid.length - 1];
}
function $h(e, t, n, r, i) {
  e === void 0 && (e = 0),
    t === void 0 && (t = this.params.speed),
    n === void 0 && (n = !0),
    r === void 0 && (r = !0);
  const l = this,
    { params: s, wrapperEl: a } = l;
  if (l.animating && s.preventInteractionOnTransition) return !1;
  const o = l.minTranslate(),
    u = l.maxTranslate();
  let d;
  if (
    (r && e > o ? (d = o) : r && e < u ? (d = u) : (d = e),
    l.updateProgress(d),
    s.cssMode)
  ) {
    const f = l.isHorizontal();
    if (t === 0) a[f ? "scrollLeft" : "scrollTop"] = -d;
    else {
      if (!l.support.smoothScroll)
        return (
          Id({ swiper: l, targetPosition: -d, side: f ? "left" : "top" }), !0
        );
      a.scrollTo({ [f ? "left" : "top"]: -d, behavior: "smooth" });
    }
    return !0;
  }
  return (
    t === 0
      ? (l.setTransition(0),
        l.setTranslate(d),
        n && (l.emit("beforeTransitionStart", t, i), l.emit("transitionEnd")))
      : (l.setTransition(t),
        l.setTranslate(d),
        n && (l.emit("beforeTransitionStart", t, i), l.emit("transitionStart")),
        l.animating ||
          ((l.animating = !0),
          l.onTranslateToWrapperTransitionEnd ||
            (l.onTranslateToWrapperTransitionEnd = function (m) {
              !l ||
                l.destroyed ||
                (m.target === this &&
                  (l.wrapperEl.removeEventListener(
                    "transitionend",
                    l.onTranslateToWrapperTransitionEnd
                  ),
                  (l.onTranslateToWrapperTransitionEnd = null),
                  delete l.onTranslateToWrapperTransitionEnd,
                  (l.animating = !1),
                  n && l.emit("transitionEnd")));
            }),
          l.wrapperEl.addEventListener(
            "transitionend",
            l.onTranslateToWrapperTransitionEnd
          ))),
    !0
  );
}
var ev = {
  getTranslate: Kh,
  setTranslate: qh,
  minTranslate: Jh,
  maxTranslate: Zh,
  translateTo: $h,
};
function tv(e, t) {
  const n = this;
  n.params.cssMode ||
    ((n.wrapperEl.style.transitionDuration = `${e}ms`),
    (n.wrapperEl.style.transitionDelay = e === 0 ? "0ms" : "")),
    n.emit("setTransition", e, t);
}
function Od(e) {
  let { swiper: t, runCallbacks: n, direction: r, step: i } = e;
  const { activeIndex: l, previousIndex: s } = t;
  let a = r;
  if (
    (a || (l > s ? (a = "next") : l < s ? (a = "prev") : (a = "reset")),
    t.emit(`transition${i}`),
    n && l !== s)
  ) {
    if (a === "reset") {
      t.emit(`slideResetTransition${i}`);
      return;
    }
    t.emit(`slideChangeTransition${i}`),
      a === "next"
        ? t.emit(`slideNextTransition${i}`)
        : t.emit(`slidePrevTransition${i}`);
  }
}
function nv(e, t) {
  e === void 0 && (e = !0);
  const n = this,
    { params: r } = n;
  r.cssMode ||
    (r.autoHeight && n.updateAutoHeight(),
    Od({ swiper: n, runCallbacks: e, direction: t, step: "Start" }));
}
function rv(e, t) {
  e === void 0 && (e = !0);
  const n = this,
    { params: r } = n;
  (n.animating = !1),
    !r.cssMode &&
      (n.setTransition(0),
      Od({ swiper: n, runCallbacks: e, direction: t, step: "End" }));
}
var iv = { setTransition: tv, transitionStart: nv, transitionEnd: rv };
function lv(e, t, n, r, i) {
  e === void 0 && (e = 0),
    n === void 0 && (n = !0),
    typeof e == "string" && (e = parseInt(e, 10));
  const l = this;
  let s = e;
  s < 0 && (s = 0);
  const {
    params: a,
    snapGrid: o,
    slidesGrid: u,
    previousIndex: d,
    activeIndex: f,
    rtlTranslate: m,
    wrapperEl: g,
    enabled: y,
  } = l;
  if (
    (!y && !r && !i) ||
    l.destroyed ||
    (l.animating && a.preventInteractionOnTransition)
  )
    return !1;
  typeof t > "u" && (t = l.params.speed);
  const w = Math.min(l.params.slidesPerGroupSkip, s);
  let E = w + Math.floor((s - w) / l.params.slidesPerGroup);
  E >= o.length && (E = o.length - 1);
  const p = -o[E];
  if (a.normalizeSlideIndex)
    for (let S = 0; S < u.length; S += 1) {
      const T = -Math.floor(p * 100),
        j = Math.floor(u[S] * 100),
        k = Math.floor(u[S + 1] * 100);
      typeof u[S + 1] < "u"
        ? T >= j && T < k - (k - j) / 2
          ? (s = S)
          : T >= j && T < k && (s = S + 1)
        : T >= j && (s = S);
    }
  if (
    l.initialized &&
    s !== f &&
    ((!l.allowSlideNext &&
      (m
        ? p > l.translate && p > l.minTranslate()
        : p < l.translate && p < l.minTranslate())) ||
      (!l.allowSlidePrev &&
        p > l.translate &&
        p > l.maxTranslate() &&
        (f || 0) !== s))
  )
    return !1;
  s !== (d || 0) && n && l.emit("beforeSlideChangeStart"), l.updateProgress(p);
  let h;
  s > f ? (h = "next") : s < f ? (h = "prev") : (h = "reset");
  const v = l.virtual && l.params.virtual.enabled;
  if (!(v && i) && ((m && -p === l.translate) || (!m && p === l.translate)))
    return (
      l.updateActiveIndex(s),
      a.autoHeight && l.updateAutoHeight(),
      l.updateSlidesClasses(),
      a.effect !== "slide" && l.setTranslate(p),
      h !== "reset" && (l.transitionStart(n, h), l.transitionEnd(n, h)),
      !1
    );
  if (a.cssMode) {
    const S = l.isHorizontal(),
      T = m ? p : -p;
    if (t === 0)
      v &&
        ((l.wrapperEl.style.scrollSnapType = "none"),
        (l._immediateVirtual = !0)),
        v && !l._cssModeVirtualInitialSet && l.params.initialSlide > 0
          ? ((l._cssModeVirtualInitialSet = !0),
            requestAnimationFrame(() => {
              g[S ? "scrollLeft" : "scrollTop"] = T;
            }))
          : (g[S ? "scrollLeft" : "scrollTop"] = T),
        v &&
          requestAnimationFrame(() => {
            (l.wrapperEl.style.scrollSnapType = ""), (l._immediateVirtual = !1);
          });
    else {
      if (!l.support.smoothScroll)
        return (
          Id({ swiper: l, targetPosition: T, side: S ? "left" : "top" }), !0
        );
      g.scrollTo({ [S ? "left" : "top"]: T, behavior: "smooth" });
    }
    return !0;
  }
  return (
    l.setTransition(t),
    l.setTranslate(p),
    l.updateActiveIndex(s),
    l.updateSlidesClasses(),
    l.emit("beforeTransitionStart", t, r),
    l.transitionStart(n, h),
    t === 0
      ? l.transitionEnd(n, h)
      : l.animating ||
        ((l.animating = !0),
        l.onSlideToWrapperTransitionEnd ||
          (l.onSlideToWrapperTransitionEnd = function (T) {
            !l ||
              l.destroyed ||
              (T.target === this &&
                (l.wrapperEl.removeEventListener(
                  "transitionend",
                  l.onSlideToWrapperTransitionEnd
                ),
                (l.onSlideToWrapperTransitionEnd = null),
                delete l.onSlideToWrapperTransitionEnd,
                l.transitionEnd(n, h)));
          }),
        l.wrapperEl.addEventListener(
          "transitionend",
          l.onSlideToWrapperTransitionEnd
        )),
    !0
  );
}
function sv(e, t, n, r) {
  e === void 0 && (e = 0),
    n === void 0 && (n = !0),
    typeof e == "string" && (e = parseInt(e, 10));
  const i = this;
  if (i.destroyed) return;
  typeof t > "u" && (t = i.params.speed);
  const l = i.grid && i.params.grid && i.params.grid.rows > 1;
  let s = e;
  if (i.params.loop)
    if (i.virtual && i.params.virtual.enabled) s = s + i.virtual.slidesBefore;
    else {
      let a;
      if (l) {
        const m = s * i.params.grid.rows;
        a = i.slides.filter(
          (g) => g.getAttribute("data-swiper-slide-index") * 1 === m
        )[0].column;
      } else a = i.getSlideIndexByData(s);
      const o = l
          ? Math.ceil(i.slides.length / i.params.grid.rows)
          : i.slides.length,
        { centeredSlides: u } = i.params;
      let d = i.params.slidesPerView;
      d === "auto"
        ? (d = i.slidesPerViewDynamic())
        : ((d = Math.ceil(parseFloat(i.params.slidesPerView, 10))),
          u && d % 2 === 0 && (d = d + 1));
      let f = o - a < d;
      if (
        (u && (f = f || a < Math.ceil(d / 2)),
        r && u && i.params.slidesPerView !== "auto" && !l && (f = !1),
        f)
      ) {
        const m = u
          ? a < i.activeIndex
            ? "prev"
            : "next"
          : a - i.activeIndex - 1 < i.params.slidesPerView
          ? "next"
          : "prev";
        i.loopFix({
          direction: m,
          slideTo: !0,
          activeSlideIndex: m === "next" ? a + 1 : a - o + 1,
          slideRealIndex: m === "next" ? i.realIndex : void 0,
        });
      }
      if (l) {
        const m = s * i.params.grid.rows;
        s = i.slides.filter(
          (g) => g.getAttribute("data-swiper-slide-index") * 1 === m
        )[0].column;
      } else s = i.getSlideIndexByData(s);
    }
  return (
    requestAnimationFrame(() => {
      i.slideTo(s, t, n, r);
    }),
    i
  );
}
function ov(e, t, n) {
  t === void 0 && (t = !0);
  const r = this,
    { enabled: i, params: l, animating: s } = r;
  if (!i || r.destroyed) return r;
  typeof e > "u" && (e = r.params.speed);
  let a = l.slidesPerGroup;
  l.slidesPerView === "auto" &&
    l.slidesPerGroup === 1 &&
    l.slidesPerGroupAuto &&
    (a = Math.max(r.slidesPerViewDynamic("current", !0), 1));
  const o = r.activeIndex < l.slidesPerGroupSkip ? 1 : a,
    u = r.virtual && l.virtual.enabled;
  if (l.loop) {
    if (s && !u && l.loopPreventsSliding) return !1;
    if (
      (r.loopFix({ direction: "next" }),
      (r._clientLeft = r.wrapperEl.clientLeft),
      r.activeIndex === r.slides.length - 1 && l.cssMode)
    )
      return (
        requestAnimationFrame(() => {
          r.slideTo(r.activeIndex + o, e, t, n);
        }),
        !0
      );
  }
  return l.rewind && r.isEnd
    ? r.slideTo(0, e, t, n)
    : r.slideTo(r.activeIndex + o, e, t, n);
}
function av(e, t, n) {
  t === void 0 && (t = !0);
  const r = this,
    {
      params: i,
      snapGrid: l,
      slidesGrid: s,
      rtlTranslate: a,
      enabled: o,
      animating: u,
    } = r;
  if (!o || r.destroyed) return r;
  typeof e > "u" && (e = r.params.speed);
  const d = r.virtual && i.virtual.enabled;
  if (i.loop) {
    if (u && !d && i.loopPreventsSliding) return !1;
    r.loopFix({ direction: "prev" }), (r._clientLeft = r.wrapperEl.clientLeft);
  }
  const f = a ? r.translate : -r.translate;
  function m(p) {
    return p < 0 ? -Math.floor(Math.abs(p)) : Math.floor(p);
  }
  const g = m(f),
    y = l.map((p) => m(p));
  let w = l[y.indexOf(g) - 1];
  if (typeof w > "u" && i.cssMode) {
    let p;
    l.forEach((h, v) => {
      g >= h && (p = v);
    }),
      typeof p < "u" && (w = l[p > 0 ? p - 1 : p]);
  }
  let E = 0;
  if (
    (typeof w < "u" &&
      ((E = s.indexOf(w)),
      E < 0 && (E = r.activeIndex - 1),
      i.slidesPerView === "auto" &&
        i.slidesPerGroup === 1 &&
        i.slidesPerGroupAuto &&
        ((E = E - r.slidesPerViewDynamic("previous", !0) + 1),
        (E = Math.max(E, 0)))),
    i.rewind && r.isBeginning)
  ) {
    const p =
      r.params.virtual && r.params.virtual.enabled && r.virtual
        ? r.virtual.slides.length - 1
        : r.slides.length - 1;
    return r.slideTo(p, e, t, n);
  } else if (i.loop && r.activeIndex === 0 && i.cssMode)
    return (
      requestAnimationFrame(() => {
        r.slideTo(E, e, t, n);
      }),
      !0
    );
  return r.slideTo(E, e, t, n);
}
function uv(e, t, n) {
  t === void 0 && (t = !0);
  const r = this;
  if (!r.destroyed)
    return (
      typeof e > "u" && (e = r.params.speed), r.slideTo(r.activeIndex, e, t, n)
    );
}
function cv(e, t, n, r) {
  t === void 0 && (t = !0), r === void 0 && (r = 0.5);
  const i = this;
  if (i.destroyed) return;
  typeof e > "u" && (e = i.params.speed);
  let l = i.activeIndex;
  const s = Math.min(i.params.slidesPerGroupSkip, l),
    a = s + Math.floor((l - s) / i.params.slidesPerGroup),
    o = i.rtlTranslate ? i.translate : -i.translate;
  if (o >= i.snapGrid[a]) {
    const u = i.snapGrid[a],
      d = i.snapGrid[a + 1];
    o - u > (d - u) * r && (l += i.params.slidesPerGroup);
  } else {
    const u = i.snapGrid[a - 1],
      d = i.snapGrid[a];
    o - u <= (d - u) * r && (l -= i.params.slidesPerGroup);
  }
  return (
    (l = Math.max(l, 0)),
    (l = Math.min(l, i.slidesGrid.length - 1)),
    i.slideTo(l, e, t, n)
  );
}
function dv() {
  const e = this;
  if (e.destroyed) return;
  const { params: t, slidesEl: n } = e,
    r = t.slidesPerView === "auto" ? e.slidesPerViewDynamic() : t.slidesPerView;
  let i = e.clickedIndex,
    l;
  const s = e.isElement ? "swiper-slide" : `.${t.slideClass}`;
  if (t.loop) {
    if (e.animating) return;
    (l = parseInt(e.clickedSlide.getAttribute("data-swiper-slide-index"), 10)),
      t.centeredSlides
        ? i < e.loopedSlides - r / 2 ||
          i > e.slides.length - e.loopedSlides + r / 2
          ? (e.loopFix(),
            (i = e.getSlideIndex(
              tt(n, `${s}[data-swiper-slide-index="${l}"]`)[0]
            )),
            Ls(() => {
              e.slideTo(i);
            }))
          : e.slideTo(i)
        : i > e.slides.length - r
        ? (e.loopFix(),
          (i = e.getSlideIndex(
            tt(n, `${s}[data-swiper-slide-index="${l}"]`)[0]
          )),
          Ls(() => {
            e.slideTo(i);
          }))
        : e.slideTo(i);
  } else e.slideTo(i);
}
var fv = {
  slideTo: lv,
  slideToLoop: sv,
  slideNext: ov,
  slidePrev: av,
  slideReset: uv,
  slideToClosest: cv,
  slideToClickedSlide: dv,
};
function pv(e) {
  const t = this,
    { params: n, slidesEl: r } = t;
  if (!n.loop || (t.virtual && t.params.virtual.enabled)) return;
  const i = () => {
      tt(r, `.${n.slideClass}, swiper-slide`).forEach((f, m) => {
        f.setAttribute("data-swiper-slide-index", m);
      });
    },
    l = t.grid && n.grid && n.grid.rows > 1,
    s = n.slidesPerGroup * (l ? n.grid.rows : 1),
    a = t.slides.length % s !== 0,
    o = l && t.slides.length % n.grid.rows !== 0,
    u = (d) => {
      for (let f = 0; f < d; f += 1) {
        const m = t.isElement
          ? Ms("swiper-slide", [n.slideBlankClass])
          : Ms("div", [n.slideClass, n.slideBlankClass]);
        t.slidesEl.append(m);
      }
    };
  if (a) {
    if (n.loopAddBlankSlides) {
      const d = s - (t.slides.length % s);
      u(d), t.recalcSlides(), t.updateSlides();
    } else
      zi(
        "Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)"
      );
    i();
  } else if (o) {
    if (n.loopAddBlankSlides) {
      const d = n.grid.rows - (t.slides.length % n.grid.rows);
      u(d), t.recalcSlides(), t.updateSlides();
    } else
      zi(
        "Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)"
      );
    i();
  } else i();
  t.loopFix({
    slideRealIndex: e,
    direction: n.centeredSlides ? void 0 : "next",
  });
}
function mv(e) {
  let {
    slideRealIndex: t,
    slideTo: n = !0,
    direction: r,
    setTranslate: i,
    activeSlideIndex: l,
    byController: s,
    byMousewheel: a,
  } = e === void 0 ? {} : e;
  const o = this;
  if (!o.params.loop) return;
  o.emit("beforeLoopFix");
  const {
      slides: u,
      allowSlidePrev: d,
      allowSlideNext: f,
      slidesEl: m,
      params: g,
    } = o,
    { centeredSlides: y } = g;
  if (
    ((o.allowSlidePrev = !0),
    (o.allowSlideNext = !0),
    o.virtual && g.virtual.enabled)
  ) {
    n &&
      (!g.centeredSlides && o.snapIndex === 0
        ? o.slideTo(o.virtual.slides.length, 0, !1, !0)
        : g.centeredSlides && o.snapIndex < g.slidesPerView
        ? o.slideTo(o.virtual.slides.length + o.snapIndex, 0, !1, !0)
        : o.snapIndex === o.snapGrid.length - 1 &&
          o.slideTo(o.virtual.slidesBefore, 0, !1, !0)),
      (o.allowSlidePrev = d),
      (o.allowSlideNext = f),
      o.emit("loopFix");
    return;
  }
  let w = g.slidesPerView;
  w === "auto"
    ? (w = o.slidesPerViewDynamic())
    : ((w = Math.ceil(parseFloat(g.slidesPerView, 10))),
      y && w % 2 === 0 && (w = w + 1));
  const E = g.slidesPerGroupAuto ? w : g.slidesPerGroup;
  let p = E;
  p % E !== 0 && (p += E - (p % E)),
    (p += g.loopAdditionalSlides),
    (o.loopedSlides = p);
  const h = o.grid && g.grid && g.grid.rows > 1;
  u.length < w + p
    ? zi(
        "Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled and not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters"
      )
    : h &&
      g.grid.fill === "row" &&
      zi(
        "Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`"
      );
  const v = [],
    x = [];
  let S = o.activeIndex;
  typeof l > "u"
    ? (l = o.getSlideIndex(
        u.filter((z) => z.classList.contains(g.slideActiveClass))[0]
      ))
    : (S = l);
  const T = r === "next" || !r,
    j = r === "prev" || !r;
  let k = 0,
    L = 0;
  const P = h ? Math.ceil(u.length / g.grid.rows) : u.length,
    D = (h ? u[l].column : l) + (y && typeof i > "u" ? -w / 2 + 0.5 : 0);
  if (D < p) {
    k = Math.max(p - D, E);
    for (let z = 0; z < p - D; z += 1) {
      const V = z - Math.floor(z / P) * P;
      if (h) {
        const te = P - V - 1;
        for (let ge = u.length - 1; ge >= 0; ge -= 1)
          u[ge].column === te && v.push(ge);
      } else v.push(P - V - 1);
    }
  } else if (D + w > P - p) {
    L = Math.max(D - (P - p * 2), E);
    for (let z = 0; z < L; z += 1) {
      const V = z - Math.floor(z / P) * P;
      h
        ? u.forEach((te, ge) => {
            te.column === V && x.push(ge);
          })
        : x.push(V);
    }
  }
  if (
    ((o.__preventObserver__ = !0),
    requestAnimationFrame(() => {
      o.__preventObserver__ = !1;
    }),
    j &&
      v.forEach((z) => {
        (u[z].swiperLoopMoveDOM = !0),
          m.prepend(u[z]),
          (u[z].swiperLoopMoveDOM = !1);
      }),
    T &&
      x.forEach((z) => {
        (u[z].swiperLoopMoveDOM = !0),
          m.append(u[z]),
          (u[z].swiperLoopMoveDOM = !1);
      }),
    o.recalcSlides(),
    g.slidesPerView === "auto"
      ? o.updateSlides()
      : h &&
        ((v.length > 0 && j) || (x.length > 0 && T)) &&
        o.slides.forEach((z, V) => {
          o.grid.updateSlide(V, z, o.slides);
        }),
    g.watchSlidesProgress && o.updateSlidesOffset(),
    n)
  ) {
    if (v.length > 0 && j) {
      if (typeof t > "u") {
        const z = o.slidesGrid[S],
          te = o.slidesGrid[S + k] - z;
        a
          ? o.setTranslate(o.translate - te)
          : (o.slideTo(S + Math.ceil(k), 0, !1, !0),
            i &&
              ((o.touchEventsData.startTranslate =
                o.touchEventsData.startTranslate - te),
              (o.touchEventsData.currentTranslate =
                o.touchEventsData.currentTranslate - te)));
      } else if (i) {
        const z = h ? v.length / g.grid.rows : v.length;
        o.slideTo(o.activeIndex + z, 0, !1, !0),
          (o.touchEventsData.currentTranslate = o.translate);
      }
    } else if (x.length > 0 && T)
      if (typeof t > "u") {
        const z = o.slidesGrid[S],
          te = o.slidesGrid[S - L] - z;
        a
          ? o.setTranslate(o.translate - te)
          : (o.slideTo(S - L, 0, !1, !0),
            i &&
              ((o.touchEventsData.startTranslate =
                o.touchEventsData.startTranslate - te),
              (o.touchEventsData.currentTranslate =
                o.touchEventsData.currentTranslate - te)));
      } else {
        const z = h ? x.length / g.grid.rows : x.length;
        o.slideTo(o.activeIndex - z, 0, !1, !0);
      }
  }
  if (
    ((o.allowSlidePrev = d),
    (o.allowSlideNext = f),
    o.controller && o.controller.control && !s)
  ) {
    const z = {
      slideRealIndex: t,
      direction: r,
      setTranslate: i,
      activeSlideIndex: l,
      byController: !0,
    };
    Array.isArray(o.controller.control)
      ? o.controller.control.forEach((V) => {
          !V.destroyed &&
            V.params.loop &&
            V.loopFix({
              ...z,
              slideTo: V.params.slidesPerView === g.slidesPerView ? n : !1,
            });
        })
      : o.controller.control instanceof o.constructor &&
        o.controller.control.params.loop &&
        o.controller.control.loopFix({
          ...z,
          slideTo:
            o.controller.control.params.slidesPerView === g.slidesPerView
              ? n
              : !1,
        });
  }
  o.emit("loopFix");
}
function hv() {
  const e = this,
    { params: t, slidesEl: n } = e;
  if (!t.loop || (e.virtual && e.params.virtual.enabled)) return;
  e.recalcSlides();
  const r = [];
  e.slides.forEach((i) => {
    const l =
      typeof i.swiperSlideIndex > "u"
        ? i.getAttribute("data-swiper-slide-index") * 1
        : i.swiperSlideIndex;
    r[l] = i;
  }),
    e.slides.forEach((i) => {
      i.removeAttribute("data-swiper-slide-index");
    }),
    r.forEach((i) => {
      n.append(i);
    }),
    e.recalcSlides(),
    e.slideTo(e.realIndex, 0);
}
var vv = { loopCreate: pv, loopFix: mv, loopDestroy: hv };
function gv(e) {
  const t = this;
  if (
    !t.params.simulateTouch ||
    (t.params.watchOverflow && t.isLocked) ||
    t.params.cssMode
  )
    return;
  const n = t.params.touchEventsTarget === "container" ? t.el : t.wrapperEl;
  t.isElement && (t.__preventObserver__ = !0),
    (n.style.cursor = "move"),
    (n.style.cursor = e ? "grabbing" : "grab"),
    t.isElement &&
      requestAnimationFrame(() => {
        t.__preventObserver__ = !1;
      });
}
function yv() {
  const e = this;
  (e.params.watchOverflow && e.isLocked) ||
    e.params.cssMode ||
    (e.isElement && (e.__preventObserver__ = !0),
    (e[
      e.params.touchEventsTarget === "container" ? "el" : "wrapperEl"
    ].style.cursor = ""),
    e.isElement &&
      requestAnimationFrame(() => {
        e.__preventObserver__ = !1;
      }));
}
var wv = { setGrabCursor: gv, unsetGrabCursor: yv };
function xv(e, t) {
  t === void 0 && (t = this);
  function n(r) {
    if (!r || r === In() || r === Me()) return null;
    r.assignedSlot && (r = r.assignedSlot);
    const i = r.closest(e);
    return !i && !r.getRootNode ? null : i || n(r.getRootNode().host);
  }
  return n(t);
}
function nu(e, t, n) {
  const r = Me(),
    { params: i } = e,
    l = i.edgeSwipeDetection,
    s = i.edgeSwipeThreshold;
  return l && (n <= s || n >= r.innerWidth - s)
    ? l === "prevent"
      ? (t.preventDefault(), !0)
      : !1
    : !0;
}
function Sv(e) {
  const t = this,
    n = In();
  let r = e;
  r.originalEvent && (r = r.originalEvent);
  const i = t.touchEventsData;
  if (r.type === "pointerdown") {
    if (i.pointerId !== null && i.pointerId !== r.pointerId) return;
    i.pointerId = r.pointerId;
  } else
    r.type === "touchstart" &&
      r.targetTouches.length === 1 &&
      (i.touchId = r.targetTouches[0].identifier);
  if (r.type === "touchstart") {
    nu(t, r, r.targetTouches[0].pageX);
    return;
  }
  const { params: l, touches: s, enabled: a } = t;
  if (
    !a ||
    (!l.simulateTouch && r.pointerType === "mouse") ||
    (t.animating && l.preventInteractionOnTransition)
  )
    return;
  !t.animating && l.cssMode && l.loop && t.loopFix();
  let o = r.target;
  if (
    (l.touchEventsTarget === "wrapper" && !kh(o, t.wrapperEl)) ||
    ("which" in r && r.which === 3) ||
    ("button" in r && r.button > 0) ||
    (i.isTouched && i.isMoved)
  )
    return;
  const u = !!l.noSwipingClass && l.noSwipingClass !== "",
    d = r.composedPath ? r.composedPath() : r.path;
  u && r.target && r.target.shadowRoot && d && (o = d[0]);
  const f = l.noSwipingSelector ? l.noSwipingSelector : `.${l.noSwipingClass}`,
    m = !!(r.target && r.target.shadowRoot);
  if (l.noSwiping && (m ? xv(f, o) : o.closest(f))) {
    t.allowClick = !0;
    return;
  }
  if (l.swipeHandler && !o.closest(l.swipeHandler)) return;
  (s.currentX = r.pageX), (s.currentY = r.pageY);
  const g = s.currentX,
    y = s.currentY;
  if (!nu(t, r, g)) return;
  Object.assign(i, {
    isTouched: !0,
    isMoved: !1,
    allowTouchCallbacks: !0,
    isScrolling: void 0,
    startMoving: void 0,
  }),
    (s.startX = g),
    (s.startY = y),
    (i.touchStartTime = _i()),
    (t.allowClick = !0),
    t.updateSize(),
    (t.swipeDirection = void 0),
    l.threshold > 0 && (i.allowThresholdMove = !1);
  let w = !0;
  o.matches(i.focusableElements) &&
    ((w = !1), o.nodeName === "SELECT" && (i.isTouched = !1)),
    n.activeElement &&
      n.activeElement.matches(i.focusableElements) &&
      n.activeElement !== o &&
      n.activeElement.blur();
  const E = w && t.allowTouchMove && l.touchStartPreventDefault;
  (l.touchStartForcePreventDefault || E) &&
    !o.isContentEditable &&
    r.preventDefault(),
    l.freeMode &&
      l.freeMode.enabled &&
      t.freeMode &&
      t.animating &&
      !l.cssMode &&
      t.freeMode.onTouchStart(),
    t.emit("touchStart", r);
}
function Ev(e) {
  const t = In(),
    n = this,
    r = n.touchEventsData,
    { params: i, touches: l, rtlTranslate: s, enabled: a } = n;
  if (!a || (!i.simulateTouch && e.pointerType === "mouse")) return;
  let o = e;
  if (
    (o.originalEvent && (o = o.originalEvent),
    o.type === "pointermove" &&
      (r.touchId !== null || o.pointerId !== r.pointerId))
  )
    return;
  let u;
  if (o.type === "touchmove") {
    if (
      ((u = [...o.changedTouches].filter((T) => T.identifier === r.touchId)[0]),
      !u || u.identifier !== r.touchId)
    )
      return;
  } else u = o;
  if (!r.isTouched) {
    r.startMoving && r.isScrolling && n.emit("touchMoveOpposite", o);
    return;
  }
  const d = u.pageX,
    f = u.pageY;
  if (o.preventedByNestedSwiper) {
    (l.startX = d), (l.startY = f);
    return;
  }
  if (!n.allowTouchMove) {
    o.target.matches(r.focusableElements) || (n.allowClick = !1),
      r.isTouched &&
        (Object.assign(l, { startX: d, startY: f, currentX: d, currentY: f }),
        (r.touchStartTime = _i()));
    return;
  }
  if (i.touchReleaseOnEdges && !i.loop) {
    if (n.isVertical()) {
      if (
        (f < l.startY && n.translate <= n.maxTranslate()) ||
        (f > l.startY && n.translate >= n.minTranslate())
      ) {
        (r.isTouched = !1), (r.isMoved = !1);
        return;
      }
    } else if (
      (d < l.startX && n.translate <= n.maxTranslate()) ||
      (d > l.startX && n.translate >= n.minTranslate())
    )
      return;
  }
  if (
    t.activeElement &&
    o.target === t.activeElement &&
    o.target.matches(r.focusableElements)
  ) {
    (r.isMoved = !0), (n.allowClick = !1);
    return;
  }
  r.allowTouchCallbacks && n.emit("touchMove", o),
    (l.previousX = l.currentX),
    (l.previousY = l.currentY),
    (l.currentX = d),
    (l.currentY = f);
  const m = l.currentX - l.startX,
    g = l.currentY - l.startY;
  if (n.params.threshold && Math.sqrt(m ** 2 + g ** 2) < n.params.threshold)
    return;
  if (typeof r.isScrolling > "u") {
    let T;
    (n.isHorizontal() && l.currentY === l.startY) ||
    (n.isVertical() && l.currentX === l.startX)
      ? (r.isScrolling = !1)
      : m * m + g * g >= 25 &&
        ((T = (Math.atan2(Math.abs(g), Math.abs(m)) * 180) / Math.PI),
        (r.isScrolling = n.isHorizontal()
          ? T > i.touchAngle
          : 90 - T > i.touchAngle));
  }
  if (
    (r.isScrolling && n.emit("touchMoveOpposite", o),
    typeof r.startMoving > "u" &&
      (l.currentX !== l.startX || l.currentY !== l.startY) &&
      (r.startMoving = !0),
    r.isScrolling ||
      (o.type === "touchmove" && r.preventTouchMoveFromPointerMove))
  ) {
    r.isTouched = !1;
    return;
  }
  if (!r.startMoving) return;
  (n.allowClick = !1),
    !i.cssMode && o.cancelable && o.preventDefault(),
    i.touchMoveStopPropagation && !i.nested && o.stopPropagation();
  let y = n.isHorizontal() ? m : g,
    w = n.isHorizontal() ? l.currentX - l.previousX : l.currentY - l.previousY;
  i.oneWayMovement &&
    ((y = Math.abs(y) * (s ? 1 : -1)), (w = Math.abs(w) * (s ? 1 : -1))),
    (l.diff = y),
    (y *= i.touchRatio),
    s && ((y = -y), (w = -w));
  const E = n.touchesDirection;
  (n.swipeDirection = y > 0 ? "prev" : "next"),
    (n.touchesDirection = w > 0 ? "prev" : "next");
  const p = n.params.loop && !i.cssMode,
    h =
      (n.touchesDirection === "next" && n.allowSlideNext) ||
      (n.touchesDirection === "prev" && n.allowSlidePrev);
  if (!r.isMoved) {
    if (
      (p && h && n.loopFix({ direction: n.swipeDirection }),
      (r.startTranslate = n.getTranslate()),
      n.setTransition(0),
      n.animating)
    ) {
      const T = new window.CustomEvent("transitionend", {
        bubbles: !0,
        cancelable: !0,
        detail: { bySwiperTouchMove: !0 },
      });
      n.wrapperEl.dispatchEvent(T);
    }
    (r.allowMomentumBounce = !1),
      i.grabCursor &&
        (n.allowSlideNext === !0 || n.allowSlidePrev === !0) &&
        n.setGrabCursor(!0),
      n.emit("sliderFirstMove", o);
  }
  let v;
  if (
    (new Date().getTime(),
    r.isMoved &&
      r.allowThresholdMove &&
      E !== n.touchesDirection &&
      p &&
      h &&
      Math.abs(y) >= 1)
  ) {
    Object.assign(l, {
      startX: d,
      startY: f,
      currentX: d,
      currentY: f,
      startTranslate: r.currentTranslate,
    }),
      (r.loopSwapReset = !0),
      (r.startTranslate = r.currentTranslate);
    return;
  }
  n.emit("sliderMove", o),
    (r.isMoved = !0),
    (r.currentTranslate = y + r.startTranslate);
  let x = !0,
    S = i.resistanceRatio;
  if (
    (i.touchReleaseOnEdges && (S = 0),
    y > 0
      ? (p &&
          h &&
          !v &&
          r.allowThresholdMove &&
          r.currentTranslate >
            (i.centeredSlides
              ? n.minTranslate() -
                n.slidesSizesGrid[n.activeIndex + 1] -
                (i.slidesPerView !== "auto" &&
                n.slides.length - i.slidesPerView >= 2
                  ? n.slidesSizesGrid[n.activeIndex + 1] + n.params.spaceBetween
                  : 0) -
                n.params.spaceBetween
              : n.minTranslate()) &&
          n.loopFix({
            direction: "prev",
            setTranslate: !0,
            activeSlideIndex: 0,
          }),
        r.currentTranslate > n.minTranslate() &&
          ((x = !1),
          i.resistance &&
            (r.currentTranslate =
              n.minTranslate() -
              1 +
              (-n.minTranslate() + r.startTranslate + y) ** S)))
      : y < 0 &&
        (p &&
          h &&
          !v &&
          r.allowThresholdMove &&
          r.currentTranslate <
            (i.centeredSlides
              ? n.maxTranslate() +
                n.slidesSizesGrid[n.slidesSizesGrid.length - 1] +
                n.params.spaceBetween +
                (i.slidesPerView !== "auto" &&
                n.slides.length - i.slidesPerView >= 2
                  ? n.slidesSizesGrid[n.slidesSizesGrid.length - 1] +
                    n.params.spaceBetween
                  : 0)
              : n.maxTranslate()) &&
          n.loopFix({
            direction: "next",
            setTranslate: !0,
            activeSlideIndex:
              n.slides.length -
              (i.slidesPerView === "auto"
                ? n.slidesPerViewDynamic()
                : Math.ceil(parseFloat(i.slidesPerView, 10))),
          }),
        r.currentTranslate < n.maxTranslate() &&
          ((x = !1),
          i.resistance &&
            (r.currentTranslate =
              n.maxTranslate() +
              1 -
              (n.maxTranslate() - r.startTranslate - y) ** S))),
    x && (o.preventedByNestedSwiper = !0),
    !n.allowSlideNext &&
      n.swipeDirection === "next" &&
      r.currentTranslate < r.startTranslate &&
      (r.currentTranslate = r.startTranslate),
    !n.allowSlidePrev &&
      n.swipeDirection === "prev" &&
      r.currentTranslate > r.startTranslate &&
      (r.currentTranslate = r.startTranslate),
    !n.allowSlidePrev &&
      !n.allowSlideNext &&
      (r.currentTranslate = r.startTranslate),
    i.threshold > 0)
  )
    if (Math.abs(y) > i.threshold || r.allowThresholdMove) {
      if (!r.allowThresholdMove) {
        (r.allowThresholdMove = !0),
          (l.startX = l.currentX),
          (l.startY = l.currentY),
          (r.currentTranslate = r.startTranslate),
          (l.diff = n.isHorizontal()
            ? l.currentX - l.startX
            : l.currentY - l.startY);
        return;
      }
    } else {
      r.currentTranslate = r.startTranslate;
      return;
    }
  !i.followFinger ||
    i.cssMode ||
    (((i.freeMode && i.freeMode.enabled && n.freeMode) ||
      i.watchSlidesProgress) &&
      (n.updateActiveIndex(), n.updateSlidesClasses()),
    i.freeMode && i.freeMode.enabled && n.freeMode && n.freeMode.onTouchMove(),
    n.updateProgress(r.currentTranslate),
    n.setTranslate(r.currentTranslate));
}
function Cv(e) {
  const t = this,
    n = t.touchEventsData;
  let r = e;
  r.originalEvent && (r = r.originalEvent);
  let i;
  if (r.type === "touchend" || r.type === "touchcancel") {
    if (
      ((i = [...r.changedTouches].filter((S) => S.identifier === n.touchId)[0]),
      !i || i.identifier !== n.touchId)
    )
      return;
  } else {
    if (n.touchId !== null || r.pointerId !== n.pointerId) return;
    i = r;
  }
  if (
    ["pointercancel", "pointerout", "pointerleave", "contextmenu"].includes(
      r.type
    ) &&
    !(
      ["pointercancel", "contextmenu"].includes(r.type) &&
      (t.browser.isSafari || t.browser.isWebView)
    )
  )
    return;
  (n.pointerId = null), (n.touchId = null);
  const {
    params: s,
    touches: a,
    rtlTranslate: o,
    slidesGrid: u,
    enabled: d,
  } = t;
  if (!d || (!s.simulateTouch && r.pointerType === "mouse")) return;
  if (
    (n.allowTouchCallbacks && t.emit("touchEnd", r),
    (n.allowTouchCallbacks = !1),
    !n.isTouched)
  ) {
    n.isMoved && s.grabCursor && t.setGrabCursor(!1),
      (n.isMoved = !1),
      (n.startMoving = !1);
    return;
  }
  s.grabCursor &&
    n.isMoved &&
    n.isTouched &&
    (t.allowSlideNext === !0 || t.allowSlidePrev === !0) &&
    t.setGrabCursor(!1);
  const f = _i(),
    m = f - n.touchStartTime;
  if (t.allowClick) {
    const S = r.path || (r.composedPath && r.composedPath());
    t.updateClickedSlide((S && S[0]) || r.target, S),
      t.emit("tap click", r),
      m < 300 &&
        f - n.lastClickTime < 300 &&
        t.emit("doubleTap doubleClick", r);
  }
  if (
    ((n.lastClickTime = _i()),
    Ls(() => {
      t.destroyed || (t.allowClick = !0);
    }),
    !n.isTouched ||
      !n.isMoved ||
      !t.swipeDirection ||
      (a.diff === 0 && !n.loopSwapReset) ||
      (n.currentTranslate === n.startTranslate && !n.loopSwapReset))
  ) {
    (n.isTouched = !1), (n.isMoved = !1), (n.startMoving = !1);
    return;
  }
  (n.isTouched = !1), (n.isMoved = !1), (n.startMoving = !1);
  let g;
  if (
    (s.followFinger
      ? (g = o ? t.translate : -t.translate)
      : (g = -n.currentTranslate),
    s.cssMode)
  )
    return;
  if (s.freeMode && s.freeMode.enabled) {
    t.freeMode.onTouchEnd({ currentPos: g });
    return;
  }
  const y = g >= -t.maxTranslate() && !t.params.loop;
  let w = 0,
    E = t.slidesSizesGrid[0];
  for (
    let S = 0;
    S < u.length;
    S += S < s.slidesPerGroupSkip ? 1 : s.slidesPerGroup
  ) {
    const T = S < s.slidesPerGroupSkip - 1 ? 1 : s.slidesPerGroup;
    typeof u[S + T] < "u"
      ? (y || (g >= u[S] && g < u[S + T])) && ((w = S), (E = u[S + T] - u[S]))
      : (y || g >= u[S]) && ((w = S), (E = u[u.length - 1] - u[u.length - 2]));
  }
  let p = null,
    h = null;
  s.rewind &&
    (t.isBeginning
      ? (h =
          s.virtual && s.virtual.enabled && t.virtual
            ? t.virtual.slides.length - 1
            : t.slides.length - 1)
      : t.isEnd && (p = 0));
  const v = (g - u[w]) / E,
    x = w < s.slidesPerGroupSkip - 1 ? 1 : s.slidesPerGroup;
  if (m > s.longSwipesMs) {
    if (!s.longSwipes) {
      t.slideTo(t.activeIndex);
      return;
    }
    t.swipeDirection === "next" &&
      (v >= s.longSwipesRatio
        ? t.slideTo(s.rewind && t.isEnd ? p : w + x)
        : t.slideTo(w)),
      t.swipeDirection === "prev" &&
        (v > 1 - s.longSwipesRatio
          ? t.slideTo(w + x)
          : h !== null && v < 0 && Math.abs(v) > s.longSwipesRatio
          ? t.slideTo(h)
          : t.slideTo(w));
  } else {
    if (!s.shortSwipes) {
      t.slideTo(t.activeIndex);
      return;
    }
    t.navigation &&
    (r.target === t.navigation.nextEl || r.target === t.navigation.prevEl)
      ? r.target === t.navigation.nextEl
        ? t.slideTo(w + x)
        : t.slideTo(w)
      : (t.swipeDirection === "next" && t.slideTo(p !== null ? p : w + x),
        t.swipeDirection === "prev" && t.slideTo(h !== null ? h : w));
  }
}
function ru() {
  const e = this,
    { params: t, el: n } = e;
  if (n && n.offsetWidth === 0) return;
  t.breakpoints && e.setBreakpoint();
  const { allowSlideNext: r, allowSlidePrev: i, snapGrid: l } = e,
    s = e.virtual && e.params.virtual.enabled;
  (e.allowSlideNext = !0),
    (e.allowSlidePrev = !0),
    e.updateSize(),
    e.updateSlides(),
    e.updateSlidesClasses();
  const a = s && t.loop;
  (t.slidesPerView === "auto" || t.slidesPerView > 1) &&
  e.isEnd &&
  !e.isBeginning &&
  !e.params.centeredSlides &&
  !a
    ? e.slideTo(e.slides.length - 1, 0, !1, !0)
    : e.params.loop && !s
    ? e.slideToLoop(e.realIndex, 0, !1, !0)
    : e.slideTo(e.activeIndex, 0, !1, !0),
    e.autoplay &&
      e.autoplay.running &&
      e.autoplay.paused &&
      (clearTimeout(e.autoplay.resizeTimeout),
      (e.autoplay.resizeTimeout = setTimeout(() => {
        e.autoplay &&
          e.autoplay.running &&
          e.autoplay.paused &&
          e.autoplay.resume();
      }, 500))),
    (e.allowSlidePrev = i),
    (e.allowSlideNext = r),
    e.params.watchOverflow && l !== e.snapGrid && e.checkOverflow();
}
function Tv(e) {
  const t = this;
  t.enabled &&
    (t.allowClick ||
      (t.params.preventClicks && e.preventDefault(),
      t.params.preventClicksPropagation &&
        t.animating &&
        (e.stopPropagation(), e.stopImmediatePropagation())));
}
function Pv() {
  const e = this,
    { wrapperEl: t, rtlTranslate: n, enabled: r } = e;
  if (!r) return;
  (e.previousTranslate = e.translate),
    e.isHorizontal()
      ? (e.translate = -t.scrollLeft)
      : (e.translate = -t.scrollTop),
    e.translate === 0 && (e.translate = 0),
    e.updateActiveIndex(),
    e.updateSlidesClasses();
  let i;
  const l = e.maxTranslate() - e.minTranslate();
  l === 0 ? (i = 0) : (i = (e.translate - e.minTranslate()) / l),
    i !== e.progress && e.updateProgress(n ? -e.translate : e.translate),
    e.emit("setTranslate", e.translate, !1);
}
function Nv(e) {
  const t = this;
  li(t, e.target),
    !(
      t.params.cssMode ||
      (t.params.slidesPerView !== "auto" && !t.params.autoHeight)
    ) && t.update();
}
function kv() {
  const e = this;
  e.documentTouchHandlerProceeded ||
    ((e.documentTouchHandlerProceeded = !0),
    e.params.touchReleaseOnEdges && (e.el.style.touchAction = "auto"));
}
const Dd = (e, t) => {
  const n = In(),
    { params: r, el: i, wrapperEl: l, device: s } = e,
    a = !!r.nested,
    o = t === "on" ? "addEventListener" : "removeEventListener",
    u = t;
  !i ||
    typeof i == "string" ||
    (n[o]("touchstart", e.onDocumentTouchStart, { passive: !1, capture: a }),
    i[o]("touchstart", e.onTouchStart, { passive: !1 }),
    i[o]("pointerdown", e.onTouchStart, { passive: !1 }),
    n[o]("touchmove", e.onTouchMove, { passive: !1, capture: a }),
    n[o]("pointermove", e.onTouchMove, { passive: !1, capture: a }),
    n[o]("touchend", e.onTouchEnd, { passive: !0 }),
    n[o]("pointerup", e.onTouchEnd, { passive: !0 }),
    n[o]("pointercancel", e.onTouchEnd, { passive: !0 }),
    n[o]("touchcancel", e.onTouchEnd, { passive: !0 }),
    n[o]("pointerout", e.onTouchEnd, { passive: !0 }),
    n[o]("pointerleave", e.onTouchEnd, { passive: !0 }),
    n[o]("contextmenu", e.onTouchEnd, { passive: !0 }),
    (r.preventClicks || r.preventClicksPropagation) &&
      i[o]("click", e.onClick, !0),
    r.cssMode && l[o]("scroll", e.onScroll),
    r.updateOnWindowResize
      ? e[u](
          s.ios || s.android
            ? "resize orientationchange observerUpdate"
            : "resize observerUpdate",
          ru,
          !0
        )
      : e[u]("observerUpdate", ru, !0),
    i[o]("load", e.onLoad, { capture: !0 }));
};
function jv() {
  const e = this,
    { params: t } = e;
  (e.onTouchStart = Sv.bind(e)),
    (e.onTouchMove = Ev.bind(e)),
    (e.onTouchEnd = Cv.bind(e)),
    (e.onDocumentTouchStart = kv.bind(e)),
    t.cssMode && (e.onScroll = Pv.bind(e)),
    (e.onClick = Tv.bind(e)),
    (e.onLoad = Nv.bind(e)),
    Dd(e, "on");
}
function Av() {
  Dd(this, "off");
}
var Lv = { attachEvents: jv, detachEvents: Av };
const iu = (e, t) => e.grid && t.grid && t.grid.rows > 1;
function Mv() {
  const e = this,
    { realIndex: t, initialized: n, params: r, el: i } = e,
    l = r.breakpoints;
  if (!l || (l && Object.keys(l).length === 0)) return;
  const s = e.getBreakpoint(l, e.params.breakpointsBase, e.el);
  if (!s || e.currentBreakpoint === s) return;
  const o = (s in l ? l[s] : void 0) || e.originalParams,
    u = iu(e, r),
    d = iu(e, o),
    f = e.params.grabCursor,
    m = o.grabCursor,
    g = r.enabled;
  u && !d
    ? (i.classList.remove(
        `${r.containerModifierClass}grid`,
        `${r.containerModifierClass}grid-column`
      ),
      e.emitContainerClasses())
    : !u &&
      d &&
      (i.classList.add(`${r.containerModifierClass}grid`),
      ((o.grid.fill && o.grid.fill === "column") ||
        (!o.grid.fill && r.grid.fill === "column")) &&
        i.classList.add(`${r.containerModifierClass}grid-column`),
      e.emitContainerClasses()),
    f && !m ? e.unsetGrabCursor() : !f && m && e.setGrabCursor(),
    ["navigation", "pagination", "scrollbar"].forEach((v) => {
      if (typeof o[v] > "u") return;
      const x = r[v] && r[v].enabled,
        S = o[v] && o[v].enabled;
      x && !S && e[v].disable(), !x && S && e[v].enable();
    });
  const y = o.direction && o.direction !== r.direction,
    w = r.loop && (o.slidesPerView !== r.slidesPerView || y),
    E = r.loop;
  y && n && e.changeDirection(), Te(e.params, o);
  const p = e.params.enabled,
    h = e.params.loop;
  Object.assign(e, {
    allowTouchMove: e.params.allowTouchMove,
    allowSlideNext: e.params.allowSlideNext,
    allowSlidePrev: e.params.allowSlidePrev,
  }),
    g && !p ? e.disable() : !g && p && e.enable(),
    (e.currentBreakpoint = s),
    e.emit("_beforeBreakpoint", o),
    n &&
      (w
        ? (e.loopDestroy(), e.loopCreate(t), e.updateSlides())
        : !E && h
        ? (e.loopCreate(t), e.updateSlides())
        : E && !h && e.loopDestroy()),
    e.emit("breakpoint", o);
}
function Iv(e, t, n) {
  if ((t === void 0 && (t = "window"), !e || (t === "container" && !n))) return;
  let r = !1;
  const i = Me(),
    l = t === "window" ? i.innerHeight : n.clientHeight,
    s = Object.keys(e).map((a) => {
      if (typeof a == "string" && a.indexOf("@") === 0) {
        const o = parseFloat(a.substr(1));
        return { value: l * o, point: a };
      }
      return { value: a, point: a };
    });
  s.sort((a, o) => parseInt(a.value, 10) - parseInt(o.value, 10));
  for (let a = 0; a < s.length; a += 1) {
    const { point: o, value: u } = s[a];
    t === "window"
      ? i.matchMedia(`(min-width: ${u}px)`).matches && (r = o)
      : u <= n.clientWidth && (r = o);
  }
  return r || "max";
}
var _v = { setBreakpoint: Mv, getBreakpoint: Iv };
function zv(e, t) {
  const n = [];
  return (
    e.forEach((r) => {
      typeof r == "object"
        ? Object.keys(r).forEach((i) => {
            r[i] && n.push(t + i);
          })
        : typeof r == "string" && n.push(t + r);
    }),
    n
  );
}
function Ov() {
  const e = this,
    { classNames: t, params: n, rtl: r, el: i, device: l } = e,
    s = zv(
      [
        "initialized",
        n.direction,
        { "free-mode": e.params.freeMode && n.freeMode.enabled },
        { autoheight: n.autoHeight },
        { rtl: r },
        { grid: n.grid && n.grid.rows > 1 },
        {
          "grid-column": n.grid && n.grid.rows > 1 && n.grid.fill === "column",
        },
        { android: l.android },
        { ios: l.ios },
        { "css-mode": n.cssMode },
        { centered: n.cssMode && n.centeredSlides },
        { "watch-progress": n.watchSlidesProgress },
      ],
      n.containerModifierClass
    );
  t.push(...s), i.classList.add(...t), e.emitContainerClasses();
}
function Dv() {
  const e = this,
    { el: t, classNames: n } = e;
  !t ||
    typeof t == "string" ||
    (t.classList.remove(...n), e.emitContainerClasses());
}
var Rv = { addClasses: Ov, removeClasses: Dv };
function Bv() {
  const e = this,
    { isLocked: t, params: n } = e,
    { slidesOffsetBefore: r } = n;
  if (r) {
    const i = e.slides.length - 1,
      l = e.slidesGrid[i] + e.slidesSizesGrid[i] + r * 2;
    e.isLocked = e.size > l;
  } else e.isLocked = e.snapGrid.length === 1;
  n.allowSlideNext === !0 && (e.allowSlideNext = !e.isLocked),
    n.allowSlidePrev === !0 && (e.allowSlidePrev = !e.isLocked),
    t && t !== e.isLocked && (e.isEnd = !1),
    t !== e.isLocked && e.emit(e.isLocked ? "lock" : "unlock");
}
var Fv = { checkOverflow: Bv },
  _s = {
    init: !0,
    direction: "horizontal",
    oneWayMovement: !1,
    swiperElementNodeName: "SWIPER-CONTAINER",
    touchEventsTarget: "wrapper",
    initialSlide: 0,
    speed: 300,
    cssMode: !1,
    updateOnWindowResize: !0,
    resizeObserver: !0,
    nested: !1,
    createElements: !1,
    eventsPrefix: "swiper",
    enabled: !0,
    focusableElements: "input, select, option, textarea, button, video, label",
    width: null,
    height: null,
    preventInteractionOnTransition: !1,
    userAgent: null,
    url: null,
    edgeSwipeDetection: !1,
    edgeSwipeThreshold: 20,
    autoHeight: !1,
    setWrapperSize: !1,
    virtualTranslate: !1,
    effect: "slide",
    breakpoints: void 0,
    breakpointsBase: "window",
    spaceBetween: 0,
    slidesPerView: 1,
    slidesPerGroup: 1,
    slidesPerGroupSkip: 0,
    slidesPerGroupAuto: !1,
    centeredSlides: !1,
    centeredSlidesBounds: !1,
    slidesOffsetBefore: 0,
    slidesOffsetAfter: 0,
    normalizeSlideIndex: !0,
    centerInsufficientSlides: !1,
    watchOverflow: !0,
    roundLengths: !1,
    touchRatio: 1,
    touchAngle: 45,
    simulateTouch: !0,
    shortSwipes: !0,
    longSwipes: !0,
    longSwipesRatio: 0.5,
    longSwipesMs: 300,
    followFinger: !0,
    allowTouchMove: !0,
    threshold: 5,
    touchMoveStopPropagation: !1,
    touchStartPreventDefault: !0,
    touchStartForcePreventDefault: !1,
    touchReleaseOnEdges: !1,
    uniqueNavElements: !0,
    resistance: !0,
    resistanceRatio: 0.85,
    watchSlidesProgress: !1,
    grabCursor: !1,
    preventClicks: !0,
    preventClicksPropagation: !0,
    slideToClickedSlide: !1,
    loop: !1,
    loopAddBlankSlides: !0,
    loopAdditionalSlides: 0,
    loopPreventsSliding: !0,
    rewind: !1,
    allowSlidePrev: !0,
    allowSlideNext: !0,
    swipeHandler: null,
    noSwiping: !0,
    noSwipingClass: "swiper-no-swiping",
    noSwipingSelector: null,
    passiveListeners: !0,
    maxBackfaceHiddenSlides: 10,
    containerModifierClass: "swiper-",
    slideClass: "swiper-slide",
    slideBlankClass: "swiper-slide-blank",
    slideActiveClass: "swiper-slide-active",
    slideVisibleClass: "swiper-slide-visible",
    slideFullyVisibleClass: "swiper-slide-fully-visible",
    slideNextClass: "swiper-slide-next",
    slidePrevClass: "swiper-slide-prev",
    wrapperClass: "swiper-wrapper",
    lazyPreloaderClass: "swiper-lazy-preloader",
    lazyPreloadPrevNext: 0,
    runCallbacksOnInit: !0,
    _emitClasses: !1,
  };
function Vv(e, t) {
  return function (r) {
    r === void 0 && (r = {});
    const i = Object.keys(r)[0],
      l = r[i];
    if (typeof l != "object" || l === null) {
      Te(t, r);
      return;
    }
    if (
      (e[i] === !0 && (e[i] = { enabled: !0 }),
      i === "navigation" &&
        e[i] &&
        e[i].enabled &&
        !e[i].prevEl &&
        !e[i].nextEl &&
        (e[i].auto = !0),
      ["pagination", "scrollbar"].indexOf(i) >= 0 &&
        e[i] &&
        e[i].enabled &&
        !e[i].el &&
        (e[i].auto = !0),
      !(i in e && "enabled" in l))
    ) {
      Te(t, r);
      return;
    }
    typeof e[i] == "object" && !("enabled" in e[i]) && (e[i].enabled = !0),
      e[i] || (e[i] = { enabled: !1 }),
      Te(t, r);
  };
}
const _l = {
    eventsEmitter: Rh,
    update: Xh,
    translate: ev,
    transition: iv,
    slide: fv,
    loop: vv,
    grabCursor: wv,
    events: Lv,
    breakpoints: _v,
    checkOverflow: Fv,
    classes: Rv,
  },
  zl = {};
let _o = class qe {
  constructor() {
    let t, n;
    for (var r = arguments.length, i = new Array(r), l = 0; l < r; l++)
      i[l] = arguments[l];
    i.length === 1 &&
    i[0].constructor &&
    Object.prototype.toString.call(i[0]).slice(8, -1) === "Object"
      ? (n = i[0])
      : ([t, n] = i),
      n || (n = {}),
      (n = Te({}, n)),
      t && !n.el && (n.el = t);
    const s = In();
    if (
      n.el &&
      typeof n.el == "string" &&
      s.querySelectorAll(n.el).length > 1
    ) {
      const d = [];
      return (
        s.querySelectorAll(n.el).forEach((f) => {
          const m = Te({}, n, { el: f });
          d.push(new qe(m));
        }),
        d
      );
    }
    const a = this;
    (a.__swiper__ = !0),
      (a.support = _d()),
      (a.device = zd({ userAgent: n.userAgent })),
      (a.browser = zh()),
      (a.eventsListeners = {}),
      (a.eventsAnyListeners = []),
      (a.modules = [...a.__modules__]),
      n.modules && Array.isArray(n.modules) && a.modules.push(...n.modules);
    const o = {};
    a.modules.forEach((d) => {
      d({
        params: n,
        swiper: a,
        extendParams: Vv(n, o),
        on: a.on.bind(a),
        once: a.once.bind(a),
        off: a.off.bind(a),
        emit: a.emit.bind(a),
      });
    });
    const u = Te({}, _s, o);
    return (
      (a.params = Te({}, u, zl, n)),
      (a.originalParams = Te({}, a.params)),
      (a.passedParams = Te({}, n)),
      a.params &&
        a.params.on &&
        Object.keys(a.params.on).forEach((d) => {
          a.on(d, a.params.on[d]);
        }),
      a.params && a.params.onAny && a.onAny(a.params.onAny),
      Object.assign(a, {
        enabled: a.params.enabled,
        el: t,
        classNames: [],
        slides: [],
        slidesGrid: [],
        snapGrid: [],
        slidesSizesGrid: [],
        isHorizontal() {
          return a.params.direction === "horizontal";
        },
        isVertical() {
          return a.params.direction === "vertical";
        },
        activeIndex: 0,
        realIndex: 0,
        isBeginning: !0,
        isEnd: !1,
        translate: 0,
        previousTranslate: 0,
        progress: 0,
        velocity: 0,
        animating: !1,
        cssOverflowAdjustment() {
          return Math.trunc(this.translate / 2 ** 23) * 2 ** 23;
        },
        allowSlideNext: a.params.allowSlideNext,
        allowSlidePrev: a.params.allowSlidePrev,
        touchEventsData: {
          isTouched: void 0,
          isMoved: void 0,
          allowTouchCallbacks: void 0,
          touchStartTime: void 0,
          isScrolling: void 0,
          currentTranslate: void 0,
          startTranslate: void 0,
          allowThresholdMove: void 0,
          focusableElements: a.params.focusableElements,
          lastClickTime: 0,
          clickTimeout: void 0,
          velocities: [],
          allowMomentumBounce: void 0,
          startMoving: void 0,
          pointerId: null,
          touchId: null,
        },
        allowClick: !0,
        allowTouchMove: a.params.allowTouchMove,
        touches: { startX: 0, startY: 0, currentX: 0, currentY: 0, diff: 0 },
        imagesToLoad: [],
        imagesLoaded: 0,
      }),
      a.emit("_swiper"),
      a.params.init && a.init(),
      a
    );
  }
  getDirectionLabel(t) {
    return this.isHorizontal()
      ? t
      : {
          width: "height",
          "margin-top": "margin-left",
          "margin-bottom ": "margin-right",
          "margin-left": "margin-top",
          "margin-right": "margin-bottom",
          "padding-left": "padding-top",
          "padding-right": "padding-bottom",
          marginRight: "marginBottom",
        }[t];
  }
  getSlideIndex(t) {
    const { slidesEl: n, params: r } = this,
      i = tt(n, `.${r.slideClass}, swiper-slide`),
      l = $a(i[0]);
    return $a(t) - l;
  }
  getSlideIndexByData(t) {
    return this.getSlideIndex(
      this.slides.filter(
        (n) => n.getAttribute("data-swiper-slide-index") * 1 === t
      )[0]
    );
  }
  recalcSlides() {
    const t = this,
      { slidesEl: n, params: r } = t;
    t.slides = tt(n, `.${r.slideClass}, swiper-slide`);
  }
  enable() {
    const t = this;
    t.enabled ||
      ((t.enabled = !0),
      t.params.grabCursor && t.setGrabCursor(),
      t.emit("enable"));
  }
  disable() {
    const t = this;
    t.enabled &&
      ((t.enabled = !1),
      t.params.grabCursor && t.unsetGrabCursor(),
      t.emit("disable"));
  }
  setProgress(t, n) {
    const r = this;
    t = Math.min(Math.max(t, 0), 1);
    const i = r.minTranslate(),
      s = (r.maxTranslate() - i) * t + i;
    r.translateTo(s, typeof n > "u" ? 0 : n),
      r.updateActiveIndex(),
      r.updateSlidesClasses();
  }
  emitContainerClasses() {
    const t = this;
    if (!t.params._emitClasses || !t.el) return;
    const n = t.el.className
      .split(" ")
      .filter(
        (r) =>
          r.indexOf("swiper") === 0 ||
          r.indexOf(t.params.containerModifierClass) === 0
      );
    t.emit("_containerClasses", n.join(" "));
  }
  getSlideClasses(t) {
    const n = this;
    return n.destroyed
      ? ""
      : t.className
          .split(" ")
          .filter(
            (r) =>
              r.indexOf("swiper-slide") === 0 ||
              r.indexOf(n.params.slideClass) === 0
          )
          .join(" ");
  }
  emitSlidesClasses() {
    const t = this;
    if (!t.params._emitClasses || !t.el) return;
    const n = [];
    t.slides.forEach((r) => {
      const i = t.getSlideClasses(r);
      n.push({ slideEl: r, classNames: i }), t.emit("_slideClass", r, i);
    }),
      t.emit("_slideClasses", n);
  }
  slidesPerViewDynamic(t, n) {
    t === void 0 && (t = "current"), n === void 0 && (n = !1);
    const r = this,
      {
        params: i,
        slides: l,
        slidesGrid: s,
        slidesSizesGrid: a,
        size: o,
        activeIndex: u,
      } = r;
    let d = 1;
    if (typeof i.slidesPerView == "number") return i.slidesPerView;
    if (i.centeredSlides) {
      let f = l[u] ? Math.ceil(l[u].swiperSlideSize) : 0,
        m;
      for (let g = u + 1; g < l.length; g += 1)
        l[g] &&
          !m &&
          ((f += Math.ceil(l[g].swiperSlideSize)), (d += 1), f > o && (m = !0));
      for (let g = u - 1; g >= 0; g -= 1)
        l[g] &&
          !m &&
          ((f += l[g].swiperSlideSize), (d += 1), f > o && (m = !0));
    } else if (t === "current")
      for (let f = u + 1; f < l.length; f += 1)
        (n ? s[f] + a[f] - s[u] < o : s[f] - s[u] < o) && (d += 1);
    else for (let f = u - 1; f >= 0; f -= 1) s[u] - s[f] < o && (d += 1);
    return d;
  }
  update() {
    const t = this;
    if (!t || t.destroyed) return;
    const { snapGrid: n, params: r } = t;
    r.breakpoints && t.setBreakpoint(),
      [...t.el.querySelectorAll('[loading="lazy"]')].forEach((s) => {
        s.complete && li(t, s);
      }),
      t.updateSize(),
      t.updateSlides(),
      t.updateProgress(),
      t.updateSlidesClasses();
    function i() {
      const s = t.rtlTranslate ? t.translate * -1 : t.translate,
        a = Math.min(Math.max(s, t.maxTranslate()), t.minTranslate());
      t.setTranslate(a), t.updateActiveIndex(), t.updateSlidesClasses();
    }
    let l;
    if (r.freeMode && r.freeMode.enabled && !r.cssMode)
      i(), r.autoHeight && t.updateAutoHeight();
    else {
      if (
        (r.slidesPerView === "auto" || r.slidesPerView > 1) &&
        t.isEnd &&
        !r.centeredSlides
      ) {
        const s = t.virtual && r.virtual.enabled ? t.virtual.slides : t.slides;
        l = t.slideTo(s.length - 1, 0, !1, !0);
      } else l = t.slideTo(t.activeIndex, 0, !1, !0);
      l || i();
    }
    r.watchOverflow && n !== t.snapGrid && t.checkOverflow(), t.emit("update");
  }
  changeDirection(t, n) {
    n === void 0 && (n = !0);
    const r = this,
      i = r.params.direction;
    return (
      t || (t = i === "horizontal" ? "vertical" : "horizontal"),
      t === i ||
        (t !== "horizontal" && t !== "vertical") ||
        (r.el.classList.remove(`${r.params.containerModifierClass}${i}`),
        r.el.classList.add(`${r.params.containerModifierClass}${t}`),
        r.emitContainerClasses(),
        (r.params.direction = t),
        r.slides.forEach((l) => {
          t === "vertical" ? (l.style.width = "") : (l.style.height = "");
        }),
        r.emit("changeDirection"),
        n && r.update()),
      r
    );
  }
  changeLanguageDirection(t) {
    const n = this;
    (n.rtl && t === "rtl") ||
      (!n.rtl && t === "ltr") ||
      ((n.rtl = t === "rtl"),
      (n.rtlTranslate = n.params.direction === "horizontal" && n.rtl),
      n.rtl
        ? (n.el.classList.add(`${n.params.containerModifierClass}rtl`),
          (n.el.dir = "rtl"))
        : (n.el.classList.remove(`${n.params.containerModifierClass}rtl`),
          (n.el.dir = "ltr")),
      n.update());
  }
  mount(t) {
    const n = this;
    if (n.mounted) return !0;
    let r = t || n.params.el;
    if ((typeof r == "string" && (r = document.querySelector(r)), !r))
      return !1;
    (r.swiper = n),
      r.parentNode &&
        r.parentNode.host &&
        r.parentNode.host.nodeName ===
          n.params.swiperElementNodeName.toUpperCase() &&
        (n.isElement = !0);
    const i = () =>
      `.${(n.params.wrapperClass || "").trim().split(" ").join(".")}`;
    let s =
      r && r.shadowRoot && r.shadowRoot.querySelector
        ? r.shadowRoot.querySelector(i())
        : tt(r, i())[0];
    return (
      !s &&
        n.params.createElements &&
        ((s = Ms("div", n.params.wrapperClass)),
        r.append(s),
        tt(r, `.${n.params.slideClass}`).forEach((a) => {
          s.append(a);
        })),
      Object.assign(n, {
        el: r,
        wrapperEl: s,
        slidesEl:
          n.isElement && !r.parentNode.host.slideSlots ? r.parentNode.host : s,
        hostEl: n.isElement ? r.parentNode.host : r,
        mounted: !0,
        rtl: r.dir.toLowerCase() === "rtl" || gt(r, "direction") === "rtl",
        rtlTranslate:
          n.params.direction === "horizontal" &&
          (r.dir.toLowerCase() === "rtl" || gt(r, "direction") === "rtl"),
        wrongRTL: gt(s, "display") === "-webkit-box",
      }),
      !0
    );
  }
  init(t) {
    const n = this;
    if (n.initialized || n.mount(t) === !1) return n;
    n.emit("beforeInit"),
      n.params.breakpoints && n.setBreakpoint(),
      n.addClasses(),
      n.updateSize(),
      n.updateSlides(),
      n.params.watchOverflow && n.checkOverflow(),
      n.params.grabCursor && n.enabled && n.setGrabCursor(),
      n.params.loop && n.virtual && n.params.virtual.enabled
        ? n.slideTo(
            n.params.initialSlide + n.virtual.slidesBefore,
            0,
            n.params.runCallbacksOnInit,
            !1,
            !0
          )
        : n.slideTo(
            n.params.initialSlide,
            0,
            n.params.runCallbacksOnInit,
            !1,
            !0
          ),
      n.params.loop && n.loopCreate(),
      n.attachEvents();
    const i = [...n.el.querySelectorAll('[loading="lazy"]')];
    return (
      n.isElement && i.push(...n.hostEl.querySelectorAll('[loading="lazy"]')),
      i.forEach((l) => {
        l.complete
          ? li(n, l)
          : l.addEventListener("load", (s) => {
              li(n, s.target);
            });
      }),
      Is(n),
      (n.initialized = !0),
      Is(n),
      n.emit("init"),
      n.emit("afterInit"),
      n
    );
  }
  destroy(t, n) {
    t === void 0 && (t = !0), n === void 0 && (n = !0);
    const r = this,
      { params: i, el: l, wrapperEl: s, slides: a } = r;
    return (
      typeof r.params > "u" ||
        r.destroyed ||
        (r.emit("beforeDestroy"),
        (r.initialized = !1),
        r.detachEvents(),
        i.loop && r.loopDestroy(),
        n &&
          (r.removeClasses(),
          l && typeof l != "string" && l.removeAttribute("style"),
          s && s.removeAttribute("style"),
          a &&
            a.length &&
            a.forEach((o) => {
              o.classList.remove(
                i.slideVisibleClass,
                i.slideFullyVisibleClass,
                i.slideActiveClass,
                i.slideNextClass,
                i.slidePrevClass
              ),
                o.removeAttribute("style"),
                o.removeAttribute("data-swiper-slide-index");
            })),
        r.emit("destroy"),
        Object.keys(r.eventsListeners).forEach((o) => {
          r.off(o);
        }),
        t !== !1 &&
          (r.el && typeof r.el != "string" && (r.el.swiper = null), Ch(r)),
        (r.destroyed = !0)),
      null
    );
  }
  static extendDefaults(t) {
    Te(zl, t);
  }
  static get extendedDefaults() {
    return zl;
  }
  static get defaults() {
    return _s;
  }
  static installModule(t) {
    qe.prototype.__modules__ || (qe.prototype.__modules__ = []);
    const n = qe.prototype.__modules__;
    typeof t == "function" && n.indexOf(t) < 0 && n.push(t);
  }
  static use(t) {
    return Array.isArray(t)
      ? (t.forEach((n) => qe.installModule(n)), qe)
      : (qe.installModule(t), qe);
  }
};
Object.keys(_l).forEach((e) => {
  Object.keys(_l[e]).forEach((t) => {
    _o.prototype[t] = _l[e][t];
  });
});
_o.use([Oh, Dh]);
const Rd = [
  "eventsPrefix",
  "injectStyles",
  "injectStylesUrls",
  "modules",
  "init",
  "_direction",
  "oneWayMovement",
  "swiperElementNodeName",
  "touchEventsTarget",
  "initialSlide",
  "_speed",
  "cssMode",
  "updateOnWindowResize",
  "resizeObserver",
  "nested",
  "focusableElements",
  "_enabled",
  "_width",
  "_height",
  "preventInteractionOnTransition",
  "userAgent",
  "url",
  "_edgeSwipeDetection",
  "_edgeSwipeThreshold",
  "_freeMode",
  "_autoHeight",
  "setWrapperSize",
  "virtualTranslate",
  "_effect",
  "breakpoints",
  "breakpointsBase",
  "_spaceBetween",
  "_slidesPerView",
  "maxBackfaceHiddenSlides",
  "_grid",
  "_slidesPerGroup",
  "_slidesPerGroupSkip",
  "_slidesPerGroupAuto",
  "_centeredSlides",
  "_centeredSlidesBounds",
  "_slidesOffsetBefore",
  "_slidesOffsetAfter",
  "normalizeSlideIndex",
  "_centerInsufficientSlides",
  "_watchOverflow",
  "roundLengths",
  "touchRatio",
  "touchAngle",
  "simulateTouch",
  "_shortSwipes",
  "_longSwipes",
  "longSwipesRatio",
  "longSwipesMs",
  "_followFinger",
  "allowTouchMove",
  "_threshold",
  "touchMoveStopPropagation",
  "touchStartPreventDefault",
  "touchStartForcePreventDefault",
  "touchReleaseOnEdges",
  "uniqueNavElements",
  "_resistance",
  "_resistanceRatio",
  "_watchSlidesProgress",
  "_grabCursor",
  "preventClicks",
  "preventClicksPropagation",
  "_slideToClickedSlide",
  "_loop",
  "loopAdditionalSlides",
  "loopAddBlankSlides",
  "loopPreventsSliding",
  "_rewind",
  "_allowSlidePrev",
  "_allowSlideNext",
  "_swipeHandler",
  "_noSwiping",
  "noSwipingClass",
  "noSwipingSelector",
  "passiveListeners",
  "containerModifierClass",
  "slideClass",
  "slideActiveClass",
  "slideVisibleClass",
  "slideFullyVisibleClass",
  "slideNextClass",
  "slidePrevClass",
  "slideBlankClass",
  "wrapperClass",
  "lazyPreloaderClass",
  "lazyPreloadPrevNext",
  "runCallbacksOnInit",
  "observer",
  "observeParents",
  "observeSlideChildren",
  "a11y",
  "_autoplay",
  "_controller",
  "coverflowEffect",
  "cubeEffect",
  "fadeEffect",
  "flipEffect",
  "creativeEffect",
  "cardsEffect",
  "hashNavigation",
  "history",
  "keyboard",
  "mousewheel",
  "_navigation",
  "_pagination",
  "parallax",
  "_scrollbar",
  "_thumbs",
  "virtual",
  "zoom",
  "control",
];
function Qt(e) {
  return (
    typeof e == "object" &&
    e !== null &&
    e.constructor &&
    Object.prototype.toString.call(e).slice(8, -1) === "Object" &&
    !e.__swiper__
  );
}
function yn(e, t) {
  const n = ["__proto__", "constructor", "prototype"];
  Object.keys(t)
    .filter((r) => n.indexOf(r) < 0)
    .forEach((r) => {
      typeof e[r] > "u"
        ? (e[r] = t[r])
        : Qt(t[r]) && Qt(e[r]) && Object.keys(t[r]).length > 0
        ? t[r].__swiper__
          ? (e[r] = t[r])
          : yn(e[r], t[r])
        : (e[r] = t[r]);
    });
}
function Bd(e) {
  return (
    e === void 0 && (e = {}),
    e.navigation &&
      typeof e.navigation.nextEl > "u" &&
      typeof e.navigation.prevEl > "u"
  );
}
function Fd(e) {
  return e === void 0 && (e = {}), e.pagination && typeof e.pagination.el > "u";
}
function Vd(e) {
  return e === void 0 && (e = {}), e.scrollbar && typeof e.scrollbar.el > "u";
}
function Hd(e) {
  e === void 0 && (e = "");
  const t = e
      .split(" ")
      .map((r) => r.trim())
      .filter((r) => !!r),
    n = [];
  return (
    t.forEach((r) => {
      n.indexOf(r) < 0 && n.push(r);
    }),
    n.join(" ")
  );
}
function Hv(e) {
  return (
    e === void 0 && (e = ""),
    e
      ? e.includes("swiper-wrapper")
        ? e
        : `swiper-wrapper ${e}`
      : "swiper-wrapper"
  );
}
function Gv(e) {
  let {
    swiper: t,
    slides: n,
    passedParams: r,
    changedParams: i,
    nextEl: l,
    prevEl: s,
    scrollbarEl: a,
    paginationEl: o,
  } = e;
  const u = i.filter(
      (L) => L !== "children" && L !== "direction" && L !== "wrapperClass"
    ),
    {
      params: d,
      pagination: f,
      navigation: m,
      scrollbar: g,
      virtual: y,
      thumbs: w,
    } = t;
  let E, p, h, v, x, S, T, j;
  i.includes("thumbs") &&
    r.thumbs &&
    r.thumbs.swiper &&
    d.thumbs &&
    !d.thumbs.swiper &&
    (E = !0),
    i.includes("controller") &&
      r.controller &&
      r.controller.control &&
      d.controller &&
      !d.controller.control &&
      (p = !0),
    i.includes("pagination") &&
      r.pagination &&
      (r.pagination.el || o) &&
      (d.pagination || d.pagination === !1) &&
      f &&
      !f.el &&
      (h = !0),
    i.includes("scrollbar") &&
      r.scrollbar &&
      (r.scrollbar.el || a) &&
      (d.scrollbar || d.scrollbar === !1) &&
      g &&
      !g.el &&
      (v = !0),
    i.includes("navigation") &&
      r.navigation &&
      (r.navigation.prevEl || s) &&
      (r.navigation.nextEl || l) &&
      (d.navigation || d.navigation === !1) &&
      m &&
      !m.prevEl &&
      !m.nextEl &&
      (x = !0);
  const k = (L) => {
    t[L] &&
      (t[L].destroy(),
      L === "navigation"
        ? (t.isElement && (t[L].prevEl.remove(), t[L].nextEl.remove()),
          (d[L].prevEl = void 0),
          (d[L].nextEl = void 0),
          (t[L].prevEl = void 0),
          (t[L].nextEl = void 0))
        : (t.isElement && t[L].el.remove(),
          (d[L].el = void 0),
          (t[L].el = void 0)));
  };
  i.includes("loop") &&
    t.isElement &&
    (d.loop && !r.loop ? (S = !0) : !d.loop && r.loop ? (T = !0) : (j = !0)),
    u.forEach((L) => {
      if (Qt(d[L]) && Qt(r[L]))
        Object.assign(d[L], r[L]),
          (L === "navigation" || L === "pagination" || L === "scrollbar") &&
            "enabled" in r[L] &&
            !r[L].enabled &&
            k(L);
      else {
        const P = r[L];
        (P === !0 || P === !1) &&
        (L === "navigation" || L === "pagination" || L === "scrollbar")
          ? P === !1 && k(L)
          : (d[L] = r[L]);
      }
    }),
    u.includes("controller") &&
      !p &&
      t.controller &&
      t.controller.control &&
      d.controller &&
      d.controller.control &&
      (t.controller.control = d.controller.control),
    i.includes("children") && n && y && d.virtual.enabled
      ? ((y.slides = n), y.update(!0))
      : i.includes("virtual") &&
        y &&
        d.virtual.enabled &&
        (n && (y.slides = n), y.update(!0)),
    i.includes("children") && n && d.loop && (j = !0),
    E && w.init() && w.update(!0),
    p && (t.controller.control = d.controller.control),
    h &&
      (t.isElement &&
        (!o || typeof o == "string") &&
        ((o = document.createElement("div")),
        o.classList.add("swiper-pagination"),
        o.part.add("pagination"),
        t.el.appendChild(o)),
      o && (d.pagination.el = o),
      f.init(),
      f.render(),
      f.update()),
    v &&
      (t.isElement &&
        (!a || typeof a == "string") &&
        ((a = document.createElement("div")),
        a.classList.add("swiper-scrollbar"),
        a.part.add("scrollbar"),
        t.el.appendChild(a)),
      a && (d.scrollbar.el = a),
      g.init(),
      g.updateSize(),
      g.setTranslate()),
    x &&
      (t.isElement &&
        ((!l || typeof l == "string") &&
          ((l = document.createElement("div")),
          l.classList.add("swiper-button-next"),
          (l.innerHTML = t.hostEl.constructor.nextButtonSvg),
          l.part.add("button-next"),
          t.el.appendChild(l)),
        (!s || typeof s == "string") &&
          ((s = document.createElement("div")),
          s.classList.add("swiper-button-prev"),
          (s.innerHTML = t.hostEl.constructor.prevButtonSvg),
          s.part.add("button-prev"),
          t.el.appendChild(s))),
      l && (d.navigation.nextEl = l),
      s && (d.navigation.prevEl = s),
      m.init(),
      m.update()),
    i.includes("allowSlideNext") && (t.allowSlideNext = r.allowSlideNext),
    i.includes("allowSlidePrev") && (t.allowSlidePrev = r.allowSlidePrev),
    i.includes("direction") && t.changeDirection(r.direction, !1),
    (S || j) && t.loopDestroy(),
    (T || j) && t.loopCreate(),
    t.update();
}
function Uv(e, t) {
  e === void 0 && (e = {}), t === void 0 && (t = !0);
  const n = { on: {} },
    r = {},
    i = {};
  yn(n, _s), (n._emitClasses = !0), (n.init = !1);
  const l = {},
    s = Rd.map((o) => o.replace(/_/, "")),
    a = Object.assign({}, e);
  return (
    Object.keys(a).forEach((o) => {
      typeof e[o] > "u" ||
        (s.indexOf(o) >= 0
          ? Qt(e[o])
            ? ((n[o] = {}), (i[o] = {}), yn(n[o], e[o]), yn(i[o], e[o]))
            : ((n[o] = e[o]), (i[o] = e[o]))
          : o.search(/on[A-Z]/) === 0 && typeof e[o] == "function"
          ? t
            ? (r[`${o[2].toLowerCase()}${o.substr(3)}`] = e[o])
            : (n.on[`${o[2].toLowerCase()}${o.substr(3)}`] = e[o])
          : (l[o] = e[o]));
    }),
    ["navigation", "pagination", "scrollbar"].forEach((o) => {
      n[o] === !0 && (n[o] = {}), n[o] === !1 && delete n[o];
    }),
    { params: n, passedParams: i, rest: l, events: r }
  );
}
function Wv(e, t) {
  let {
    el: n,
    nextEl: r,
    prevEl: i,
    paginationEl: l,
    scrollbarEl: s,
    swiper: a,
  } = e;
  Bd(t) &&
    r &&
    i &&
    ((a.params.navigation.nextEl = r),
    (a.originalParams.navigation.nextEl = r),
    (a.params.navigation.prevEl = i),
    (a.originalParams.navigation.prevEl = i)),
    Fd(t) &&
      l &&
      ((a.params.pagination.el = l), (a.originalParams.pagination.el = l)),
    Vd(t) &&
      s &&
      ((a.params.scrollbar.el = s), (a.originalParams.scrollbar.el = s)),
    a.init(n);
}
function Yv(e, t, n, r, i) {
  const l = [];
  if (!t) return l;
  const s = (o) => {
    l.indexOf(o) < 0 && l.push(o);
  };
  if (n && r) {
    const o = r.map(i),
      u = n.map(i);
    o.join("") !== u.join("") && s("children"),
      r.length !== n.length && s("children");
  }
  return (
    Rd.filter((o) => o[0] === "_")
      .map((o) => o.replace(/_/, ""))
      .forEach((o) => {
        if (o in e && o in t)
          if (Qt(e[o]) && Qt(t[o])) {
            const u = Object.keys(e[o]),
              d = Object.keys(t[o]);
            u.length !== d.length
              ? s(o)
              : (u.forEach((f) => {
                  e[o][f] !== t[o][f] && s(o);
                }),
                d.forEach((f) => {
                  e[o][f] !== t[o][f] && s(o);
                }));
          } else e[o] !== t[o] && s(o);
      }),
    l
  );
}
const bv = (e) => {
  !e ||
    e.destroyed ||
    !e.params.virtual ||
    (e.params.virtual && !e.params.virtual.enabled) ||
    (e.updateSlides(),
    e.updateProgress(),
    e.updateSlidesClasses(),
    e.parallax &&
      e.params.parallax &&
      e.params.parallax.enabled &&
      e.parallax.setTranslate());
};
function Oi() {
  return (
    (Oi = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Oi.apply(this, arguments)
  );
}
function Gd(e) {
  return (
    e.type && e.type.displayName && e.type.displayName.includes("SwiperSlide")
  );
}
function Ud(e) {
  const t = [];
  return (
    Z.Children.toArray(e).forEach((n) => {
      Gd(n)
        ? t.push(n)
        : n.props &&
          n.props.children &&
          Ud(n.props.children).forEach((r) => t.push(r));
    }),
    t
  );
}
function Qv(e) {
  const t = [],
    n = {
      "container-start": [],
      "container-end": [],
      "wrapper-start": [],
      "wrapper-end": [],
    };
  return (
    Z.Children.toArray(e).forEach((r) => {
      if (Gd(r)) t.push(r);
      else if (r.props && r.props.slot && n[r.props.slot])
        n[r.props.slot].push(r);
      else if (r.props && r.props.children) {
        const i = Ud(r.props.children);
        i.length > 0 ? i.forEach((l) => t.push(l)) : n["container-end"].push(r);
      } else n["container-end"].push(r);
    }),
    { slides: t, slots: n }
  );
}
function Xv(e, t, n) {
  if (!n) return null;
  const r = (d) => {
      let f = d;
      return (
        d < 0 ? (f = t.length + d) : f >= t.length && (f = f - t.length), f
      );
    },
    i = e.isHorizontal()
      ? { [e.rtlTranslate ? "right" : "left"]: `${n.offset}px` }
      : { top: `${n.offset}px` },
    { from: l, to: s } = n,
    a = e.params.loop ? -t.length : 0,
    o = e.params.loop ? t.length * 2 : t.length,
    u = [];
  for (let d = a; d < o; d += 1) d >= l && d <= s && u.push(t[r(d)]);
  return u.map((d, f) =>
    Z.cloneElement(d, {
      swiper: e,
      style: i,
      key: d.props.virtualIndex || d.key || `slide-${f}`,
    })
  );
}
function er(e, t) {
  return typeof window > "u" ? C.useEffect(e, t) : C.useLayoutEffect(e, t);
}
const lu = C.createContext(null),
  Kv = C.createContext(null),
  Wd = C.forwardRef(function (e, t) {
    let {
        className: n,
        tag: r = "div",
        wrapperTag: i = "div",
        children: l,
        onSwiper: s,
        ...a
      } = e === void 0 ? {} : e,
      o = !1;
    const [u, d] = C.useState("swiper"),
      [f, m] = C.useState(null),
      [g, y] = C.useState(!1),
      w = C.useRef(!1),
      E = C.useRef(null),
      p = C.useRef(null),
      h = C.useRef(null),
      v = C.useRef(null),
      x = C.useRef(null),
      S = C.useRef(null),
      T = C.useRef(null),
      j = C.useRef(null),
      { params: k, passedParams: L, rest: P, events: I } = Uv(a),
      { slides: D, slots: z } = Qv(l),
      V = () => {
        y(!g);
      };
    Object.assign(k.on, {
      _containerClasses(_, O) {
        d(O);
      },
    });
    const te = () => {
      Object.assign(k.on, I), (o = !0);
      const _ = { ...k };
      if (
        (delete _.wrapperClass,
        (p.current = new _o(_)),
        p.current.virtual && p.current.params.virtual.enabled)
      ) {
        p.current.virtual.slides = D;
        const O = {
          cache: !1,
          slides: D,
          renderExternal: m,
          renderExternalUpdate: !1,
        };
        yn(p.current.params.virtual, O),
          yn(p.current.originalParams.virtual, O);
      }
    };
    E.current || te(), p.current && p.current.on("_beforeBreakpoint", V);
    const ge = () => {
        o ||
          !I ||
          !p.current ||
          Object.keys(I).forEach((_) => {
            p.current.on(_, I[_]);
          });
      },
      It = () => {
        !I ||
          !p.current ||
          Object.keys(I).forEach((_) => {
            p.current.off(_, I[_]);
          });
      };
    C.useEffect(() => () => {
      p.current && p.current.off("_beforeBreakpoint", V);
    }),
      C.useEffect(() => {
        !w.current &&
          p.current &&
          (p.current.emitSlidesClasses(), (w.current = !0));
      }),
      er(() => {
        if ((t && (t.current = E.current), !!E.current))
          return (
            p.current.destroyed && te(),
            Wv(
              {
                el: E.current,
                nextEl: x.current,
                prevEl: S.current,
                paginationEl: T.current,
                scrollbarEl: j.current,
                swiper: p.current,
              },
              k
            ),
            s && !p.current.destroyed && s(p.current),
            () => {
              p.current && !p.current.destroyed && p.current.destroy(!0, !1);
            }
          );
      }, []),
      er(() => {
        ge();
        const _ = Yv(L, h.current, D, v.current, (O) => O.key);
        return (
          (h.current = L),
          (v.current = D),
          _.length &&
            p.current &&
            !p.current.destroyed &&
            Gv({
              swiper: p.current,
              slides: D,
              passedParams: L,
              changedParams: _,
              nextEl: x.current,
              prevEl: S.current,
              scrollbarEl: j.current,
              paginationEl: T.current,
            }),
          () => {
            It();
          }
        );
      }),
      er(() => {
        bv(p.current);
      }, [f]);
    function A() {
      return k.virtual
        ? Xv(p.current, D, f)
        : D.map((_, O) =>
            Z.cloneElement(_, { swiper: p.current, swiperSlideIndex: O })
          );
    }
    return Z.createElement(
      r,
      Oi({ ref: E, className: Hd(`${u}${n ? ` ${n}` : ""}`) }, P),
      Z.createElement(
        Kv.Provider,
        { value: p.current },
        z["container-start"],
        Z.createElement(
          i,
          { className: Hv(k.wrapperClass) },
          z["wrapper-start"],
          A(),
          z["wrapper-end"]
        ),
        Bd(k) &&
          Z.createElement(
            Z.Fragment,
            null,
            Z.createElement("div", { ref: S, className: "swiper-button-prev" }),
            Z.createElement("div", { ref: x, className: "swiper-button-next" })
          ),
        Vd(k) &&
          Z.createElement("div", { ref: j, className: "swiper-scrollbar" }),
        Fd(k) &&
          Z.createElement("div", { ref: T, className: "swiper-pagination" }),
        z["container-end"]
      )
    );
  });
Wd.displayName = "Swiper";
const si = C.forwardRef(function (e, t) {
  let {
    tag: n = "div",
    children: r,
    className: i = "",
    swiper: l,
    zoom: s,
    lazy: a,
    virtualIndex: o,
    swiperSlideIndex: u,
    ...d
  } = e === void 0 ? {} : e;
  const f = C.useRef(null),
    [m, g] = C.useState("swiper-slide"),
    [y, w] = C.useState(!1);
  function E(x, S, T) {
    S === f.current && g(T);
  }
  er(() => {
    if (
      (typeof u < "u" && (f.current.swiperSlideIndex = u),
      t && (t.current = f.current),
      !(!f.current || !l))
    ) {
      if (l.destroyed) {
        m !== "swiper-slide" && g("swiper-slide");
        return;
      }
      return (
        l.on("_slideClass", E),
        () => {
          l && l.off("_slideClass", E);
        }
      );
    }
  }),
    er(() => {
      l && f.current && !l.destroyed && g(l.getSlideClasses(f.current));
    }, [l]);
  const p = {
      isActive: m.indexOf("swiper-slide-active") >= 0,
      isVisible: m.indexOf("swiper-slide-visible") >= 0,
      isPrev: m.indexOf("swiper-slide-prev") >= 0,
      isNext: m.indexOf("swiper-slide-next") >= 0,
    },
    h = () => (typeof r == "function" ? r(p) : r),
    v = () => {
      w(!0);
    };
  return Z.createElement(
    n,
    Oi(
      {
        ref: f,
        className: Hd(`${m}${i ? ` ${i}` : ""}`),
        "data-swiper-slide-index": o,
        onLoad: v,
      },
      d
    ),
    s &&
      Z.createElement(
        lu.Provider,
        { value: p },
        Z.createElement(
          "div",
          {
            className: "swiper-zoom-container",
            "data-swiper-zoom": typeof s == "number" ? s : void 0,
          },
          h(),
          a &&
            !y &&
            Z.createElement("div", { className: "swiper-lazy-preloader" })
        )
      ),
    !s &&
      Z.createElement(
        lu.Provider,
        { value: p },
        h(),
        a &&
          !y &&
          Z.createElement("div", { className: "swiper-lazy-preloader" })
      )
  );
});
si.displayName = "SwiperSlide";
const qv = () => {
    const e = C.useRef(null),
      [t, n] = C.useState(!0),
      [r, i] = C.useState(!0),
      l = () => {
        e.current && e.current.swiper.slideNext();
      },
      s = () => {
        e.current && e.current.swiper.slidePrev();
      };
    return c.jsxs("div", {
      className: "home-swiper",
      children: [
        c.jsx(Wd, {
          ref: e,
          speed: 0,
          className: "swiper-container",
          loop: !0,
          children: c.jsxs("div", {
            className: "swiper-list",
            children: [
              c.jsx(si, {
                className: "swiper-list_item",
                children: c.jsx("div", {
                  className: "swiper-list_item__content",
                  children: c.jsx("img", {
                    className: "swiper-img",
                    src: "/images/swiper/swiper01.png",
                    alt: "swiper-item",
                  }),
                }),
              }),
              c.jsx(si, {
                className: "swiper-list_item",
                children: c.jsx("div", {
                  className: "swiper-list_item__content",
                  children: c.jsx("img", {
                    className: "swiper-img",
                    src: "/images/swiper/swiper02.png",
                    alt: "swiper-item",
                  }),
                }),
              }),
              c.jsx(si, {
                className: "swiper-list_item",
                children: c.jsx("div", {
                  className: "swiper-list_item__content",
                  children: c.jsx("img", {
                    className: "swiper-img",
                    src: "/images/swiper/swiper03.png",
                    alt: "swiper-item",
                  }),
                }),
              }),
            ],
          }),
        }),
        c.jsx("button", {
          className: "swiper-button-prev",
          onMouseEnter: () => i(!r),
          onMouseLeave: () => i(!r),
          onClick: s,
          children: r
            ? c.jsx("img", {
                src: "/images/all/arrow-right-svg.svg",
                alt: "arrow",
              })
            : c.jsx("img", {
                src: "/images/all/arrow-hover.svg",
                alt: "arrow",
              }),
        }),
        c.jsx("button", {
          className: "swiper-button-next",
          onMouseEnter: () => n(!t),
          onMouseLeave: () => n(!t),
          onClick: l,
          children: t
            ? c.jsx("img", {
                src: "/images/all/arrow-right-svg.svg",
                alt: "arrow",
              })
            : c.jsx("img", {
                src: "/images/all/arrow-hover.svg",
                alt: "arrow",
              }),
        }),
      ],
    });
  },
  su = () => {
    const e = Mo();
    return (
      C.useEffect(() => {
        window.scrollTo(0, 0);
      }, []),
      c.jsxs(c.Fragment, {
        children: [
          c.jsxs("div", {
            className: "container",
            children: [
              c.jsx(Ln, {}),
              c.jsx(qv, {}),
              c.jsxs("div", {
                className: "home-content",
                children: [
                  c.jsx("div", {
                    className: "home-content_audit",
                    children: c.jsx("div", {
                      className: "home-content_audit__text",
                      children:
                        "Аудит не завершується підтвердженням, він також підвищує обізнаність про приховані проблеми",
                    }),
                  }),
                  c.jsxs("div", {
                    className: "home-content_options",
                    children: [
                      c.jsxs(Pe, {
                        to: "/about",
                        className: "home-content_options__item",
                        children: [
                          c.jsx("p", {
                            className: "home-content_options__item-text",
                            children: "Про нас",
                          }),
                          c.jsx("img", {
                            src: "/images/home/home-about.png",
                            alt: "option",
                          }),
                        ],
                      }),
                      c.jsxs(Pe, {
                        to: "/partners",
                        className: "home-content_options__item",
                        children: [
                          c.jsx("p", {
                            className: "home-content_options__item-text",
                            children: "Партнери",
                          }),
                          c.jsx("img", {
                            src: "/images/home/home-partners.png",
                            alt: "option",
                          }),
                        ],
                      }),
                      c.jsxs(Pe, {
                        to: "/audit",
                        className: "home-content_options__item",
                        children: [
                          c.jsx("p", {
                            className: "home-content_options__item-text",
                            children: "Аудит",
                          }),
                          c.jsx("img", {
                            src: "/images/home/audit.png",
                            alt: "option",
                          }),
                        ],
                      }),
                      c.jsxs(Pe, {
                        to: "/consulting",
                        className: "home-content_options__item",
                        children: [
                          c.jsx("p", {
                            className: "home-content_options__item-text",
                            children: "Консалтинг",
                          }),
                          c.jsx("img", {
                            src: "/images/home/consulting.png",
                            alt: "option",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              c.jsxs("div", {
                className: "home-about",
                children: [
                  c.jsx("div", {
                    className: "home-about_image",
                    children: c.jsx("img", {
                      src: "/images/home/home-empacta.jpg",
                      alt: "empacta",
                    }),
                  }),
                  c.jsxs("div", {
                    className: "home-about_info",
                    children: [
                      c.jsx("p", {
                        className: "home-about_info__title",
                        children: "Про нас",
                      }),
                      c.jsxs("div", {
                        className: "home-about_info__text",
                        children: [
                          c.jsx("p", {
                            children:
                              "Під назвою Емпакта розуміється асоціація фірм і",
                          }),
                          c.jsx("p", {
                            children:
                              "приватних осіб, яка пропонує незалежні аудиторські,",
                          }),
                          c.jsx("p", {
                            children:
                              "податкові, бухгалтерські та консалтингові послуги.",
                          }),
                          c.jsx("p", {
                            children:
                              "Кожен учасник є окремою організацією, і жодна",
                          }),
                          c.jsx("p", {
                            children:
                              "фірма-учасник не несе відповідальності за",
                          }),
                          c.jsx("p", {
                            children:
                              "діяльність, роботу, думки чи послуги будь-якого",
                          }),
                          c.jsx("p", {
                            children:
                              "іншого члена. Асоціація заснована на принципах спільного, рівноправного та вільного від насильства діалогу.",
                          }),
                        ],
                      }),
                      c.jsx("div", {
                        className: "home-about_info__btn",
                        children: c.jsx("button", {
                          onClick: () => {
                            e("/about");
                          },
                          children: "перейти до розділу про нас",
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              c.jsx("div", {
                className: "home-partners",
                children: c.jsxs("div", {
                  className: "home-partners_info",
                  children: [
                    c.jsx("p", {
                      className: "home-partners_info__title",
                      children: "Наші партнери",
                    }),
                    c.jsxs("div", {
                      className: "home-partners_info__text",
                      children: [
                        c.jsx("p", {
                          children:
                            "ТОВ «Аудиторська фірма «Емпакта» є членом міжнародної",
                        }),
                        c.jsx("p", {
                          children: "асоціації аудиторів Емпакта.",
                        }),
                      ],
                    }),
                    c.jsx("button", {
                      className: "home-partners_info__btn",
                      onClick: () => e("/partners"),
                      children: "перейти до розділу наші партнери",
                    }),
                  ],
                }),
              }),
            ],
          }),
          c.jsx(Mn, {}),
        ],
      })
    );
  },
  zo = ({ image: e, title: t }) =>
    c.jsxs("div", {
      className: "banner",
      children: [
        c.jsx("div", { className: "banner-title", children: t }),
        c.jsx("img", { className: "banner-img", src: e, alt: t.toLowerCase() }),
      ],
    }),
  Jv = () => (
    C.useEffect(() => {
      window.scrollTo(0, 0);
    }, []),
    c.jsxs(c.Fragment, {
      children: [
        c.jsxs("div", {
          className: "container",
          children: [
            c.jsx(Ln, {}),
            c.jsx(zo, {
              title: "Аудит",
              image: "/images/audit/audit-banner.png",
            }),
            c.jsxs("div", {
              className: "audit-info",
              children: [
                c.jsx("p", {
                  className: "audit-info__title",
                  children:
                    "Аудит – ефективна форма фінансово-економічного контролю господарської діяльності підприємства в умовах ринкової економіки",
                }),
                c.jsxs("div", {
                  className: "audit-info__box",
                  children: [
                    c.jsxs("div", {
                      className: "audit-info__box-text",
                      children: [
                        c.jsxs("p", {
                          className: "audit-info__box-text_item",
                          children: [
                            c.jsx("span", { children: "Аудит" }),
                            " – це процедура оцінки відповідності компанії встановленим стандартам.",
                          ],
                        }),
                        c.jsxs("p", {
                          className: "audit-info__box-text_item",
                          children: [
                            c.jsx("span", { children: "Наша місія" }),
                            " — надавати компаніям аудиторскі послуги високої якості, що підвищать цінність їх бізнесу.",
                          ],
                        }),
                        c.jsxs("p", {
                          className: "audit-info__box-text_item",
                          children: [
                            c.jsx("span", { children: "Наша ціль" }),
                            " — допомагати підприємcтвам в їх зростанні та можливості підвищити свою конкурентноздатність. Незалежний аудит є фундаментом довіри до фінансової звітності усіх її користувачів.",
                          ],
                        }),
                        c.jsxs("p", {
                          className: "audit-info__box-text_item",
                          children: [
                            c.jsx("span", { children: "Наша мета" }),
                            " – найвищий рівень довіри до фінансової звітності наших Клієнтів.",
                          ],
                        }),
                      ],
                    }),
                    c.jsxs("div", {
                      className: "audit-info__box-images",
                      children: [
                        c.jsx("img", {
                          src: "/images/audit/audit-01.png",
                          alt: "audit-info1",
                          className: "audit-info__box-images_img",
                        }),
                        c.jsx("img", {
                          src: "/images/audit/audit-02.png",
                          alt: "audit-info2",
                          className: "audit-info__box-images_img",
                        }),
                        c.jsx("img", {
                          src: "/images/audit/audit-03.png",
                          alt: "audit-info3",
                          className: "audit-info__box-images_img",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            c.jsxs("div", {
              className: "audit-plans",
              children: [
                c.jsx("p", {
                  className: "audit-plans__title",
                  children: "Ми пропонуємо:",
                }),
                c.jsxs("div", {
                  className: "audit-plans__content",
                  children: [
                    c.jsx("div", {
                      className: "audit-plans__content-img",
                      children: c.jsx("img", {
                        src: "/images/audit/audit-we.png",
                        alt: "image",
                      }),
                    }),
                    c.jsxs("div", {
                      className: "audit-plans__content-text",
                      children: [
                        c.jsxs("p", {
                          className: "audit-plans__content-text__item",
                          children: [
                            c.jsx("span", {
                              children: "Аудит фінансової звітності",
                            }),
                            " (індивідуальної, комбінованої, консолідованої) складеної відповідно до МСФЗ або П(с)БО або US GAAP (або іншої концептуальної основи).",
                          ],
                        }),
                        c.jsxs("p", {
                          className: "audit-plans__content-text__item",
                          children: [
                            c.jsx("span", {
                              children: "Огляд фінансової звітності",
                            }),
                            " складеної відповідно до МСФЗ або П(с)БО або US GAAP (або іншої концептуальної основи).",
                          ],
                        }),
                        c.jsxs("p", {
                          className: "audit-plans__content-text__item",
                          children: [
                            c.jsx("span", { children: "Податковий аудит" }),
                            " (перевірка податкового обліку) – різновид ініціативної перевірки.",
                          ],
                        }),
                        c.jsxs("p", {
                          className: "audit-plans__content-text__item",
                          children: [
                            c.jsx("span", { children: "Операційний аудит" }),
                            " – перевірка будь-якої частини процедур і методів функціонування підприємства для оцінки продуктивності та ефективності.",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                c.jsxs("div", {
                  className: "audit-plans__priorities",
                  children: [
                    c.jsx("p", {
                      className: "audit-plans__priorities__title",
                      children:
                        "Пріоритетним напрямком нашої діяльності є аудит грантових програм благодійних та громадських організацій.",
                    }),
                    c.jsx("p", {
                      className: "audit-plans__priorities__main",
                      children:
                        "Чим ми керуємося при наданні аудиторських послуг?",
                    }),
                    c.jsxs("ul", {
                      className: "audit-plans__priorities__list",
                      children: [
                        c.jsxs("li", {
                          className: "audit-plans__priorities__list-item",
                          children: [
                            c.jsx("img", {
                              src: "/images/all/checked.svg",
                              alt: "checked",
                              className: "checked-svg",
                            }),
                            "Міжнародними стандартами аудиту",
                          ],
                        }),
                        c.jsxs("li", {
                          className: "audit-plans__priorities__list-item",
                          children: [
                            c.jsx("img", {
                              src: "/images/all/checked.svg",
                              alt: "checked",
                              className: "checked-svg",
                            }),
                            "Кодексом етики професійних бухгалтерів",
                          ],
                        }),
                        c.jsxs("li", {
                          className: "audit-plans__priorities__list-item",
                          children: [
                            c.jsx("img", {
                              src: "/images/all/checked.svg",
                              alt: "checked",
                              className: "checked-svg",
                            }),
                            "Національним законодавством",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        c.jsx(Mn, {}),
      ],
    })
  ),
  Zv = () => (
    C.useEffect(() => {
      window.scrollTo(0, 0);
    }, []),
    c.jsxs("div", {
      className: "about-page",
      children: [
        c.jsx("div", {
          className: "container about-container",
          children: c.jsx(Ln, {}),
        }),
        c.jsxs("div", {
          className: "about-image",
          children: [
            c.jsx("div", {
              className: "about-image__text",
              children: "Про нас",
            }),
            c.jsx("img", {
              className: "about-image__img",
              src: "/images/about/pro-nas.png",
              alt: "about-us",
            }),
          ],
        }),
        c.jsxs("div", {
          className: "about-info",
          children: [
            c.jsx("p", {
              className: "about-info__text about-info__main",
              children:
                "ТОВ «Аудиторська фірма «Емпакта» є членом міжнародної асоціації аудиторів Empacta. Усі члени вже мають багаторічний досвід міжнародних аудитів.",
            }),
            c.jsxs("p", {
              className: "about-info__text about-info__main-bottom",
              children: [
                "ТОВ «Аудиторська фірма «Емпакта» – незалежна українська компанія, створена",
                c.jsx("br", {}),
                "досвідченими фахівцями, що надає послуги в сфері аудиту та консалтингу.",
              ],
            }),
            c.jsx("p", {
              className: "about-info__text about-info__number",
              children:
                "Номер реєстрації у Реєстрі аудиторів та суб’єктів аудиторської діяльності № 4897",
            }),
            c.jsxs("p", {
              className: "about-info__text about-info__bottom",
              children: [
                "Предметом гордості є успішний досвід команди щодо аудиту грантових програм благодійних",
                c.jsx("br", {}),
                "та громадських організацій. Наші фахівці мають вдалу практику виконання аудиторських",
                c.jsx("br", {}),
                "завдань різного рівня складності спільно з аудиторами та консультантами з інших країн як то",
                c.jsx("br", {}),
                "Бельгія, Казахстан, Молдова та Литва, в тому числі з нашими партнерами з Німеччини.",
              ],
            }),
          ],
        }),
        c.jsxs("div", {
          className: "about-ourteam",
          children: [
            c.jsxs("div", {
              className: "about-ourteam__image",
              children: [
                c.jsx("span", { className: "about-ourteam__bg-green" }),
                c.jsx("span", { className: "about-ourteam__bg-blue" }),
                c.jsx("img", {
                  src: "/images/about/our-team.png",
                  alt: "Наша команда",
                  className: "about-ourteam__photo",
                }),
              ],
            }),
            c.jsxs("div", {
              className: "about-ourteam__info",
              children: [
                c.jsxs("h2", {
                  className: "about-ourteam__title",
                  children: [
                    "Наша ",
                    c.jsx("span", { children: "команда" }),
                  ],
                }),
                c.jsx("p", {
                  className: "about-ourteam__text",
                  children:
                    "Ми — команда професіоналів із різним досвідом та експертизою, яких об’єднують спільні цінності й прагнення створювати реальні результати",
                }),
              ],
            }),
          ],
        }),
        c.jsxs("div", {
          className: "about-team",
          children: [
            c.jsx("p", {
              className: "about-team__title",
              children: "Управлінська команда:",
            }),
            c.jsxs("div", {
              className: "about-team__card",
              children: [
                c.jsx("div", {
                  className: "about-team__card-text",
                  children: c.jsxs("p", {
                    className:
                      "about-team__card-text_info team-member1 left-info",
                    children: [
                      c.jsx("span", { children: "Ватаманюк Марія Михайлівна" }),
                      c.jsx("br", {}),
                      "український партнер Емпрастa Україна/сертифікований аудитор",
                      c.jsx("br", {}),
                      "(номер реєстрації у реєстрі аудиторів та суб’єктів аудиторської",
                      c.jsx("br", {}),
                      " діяльності - 100583). Стаж роботи за фахом понад 25 років у",
                      c.jsx("br", {}),
                      " різних секторах економіки, таких як виробництво, будівництво,",
                      c.jsx("br", {}),
                      " сільське господарство, торгівля, послуги тощо.",
                    ],
                  }),
                }),
                c.jsxs("div", {
                  className: "about-team__card-box",
                  children: [
                    c.jsx("img", {
                      src: "/images/about/member1.png",
                      alt: "member",
                      className: "about-team__card-box_photo",
                    }),
                    c.jsx("img", {
                      src: "/images/about/blue-bar.png",
                      alt: "pillar",
                      className: "about-team__card-box_pillar",
                    }),
                  ],
                }),
              ],
            }),
            c.jsxs("div", {
              className: "about-team__card",
              children: [
                c.jsxs("div", {
                  className: "about-team__card_right-box",
                  children: [
                    c.jsx("img", {
                      src: "/images/about/member2.png",
                      alt: "member",
                      className: "about-team__card_right-box_photo",
                    }),
                    c.jsx("img", {
                      src: "/images/about/blue-bar.png",
                      alt: "pillar",
                      className: "about-team__card_right-box_pillar",
                    }),
                  ],
                }),
                c.jsx("div", {
                  className: "about-team__card-text",
                  children: c.jsxs("p", {
                    className: "about-team__card-text_info team-member2",
                    children: [
                      c.jsx("span", {
                        children: "Мялковський Андрій Андрійович",
                      }),
                      c.jsx("br", {}),
                      "директор Empacta Україна/сертифікований аудитор (номер реєстрації у реєстрі аудиторів та суб’єктів аудиторської діяльності - 100581). Стаж роботи за фахом понад 25 років. Багаторічний досвід роботи зі спеціалізацією на аудиті фінансової звітності згідно з П(С)БО та МСФЗ, участь у спільних проектах з іноземними аудиторами.",
                    ],
                  }),
                }),
              ],
            }),
            c.jsxs("div", {
              className: "about-team__card",
              children: [
                c.jsx("div", {
                  className: "about-team__card-text",
                  children: c.jsxs("p", {
                    className:
                      "about-team__card-text_info team-member3 left-info",
                    children: [
                      c.jsx("span", { children: "Мокан Наталія Іванівна" }),
                      c.jsx("br", {}),
                      "український партнер Empacta Україна/досвідчений фахівець у",
                      c.jsx("br", {}),
                      " галузі бухгалтерського обліку та консалтингу. Стаж роботи ",
                      c.jsx("br", {}),
                      " понад 15 років. Досвід податкового аудиту фінансової звітності,",
                      c.jsx("br", {}),
                      " аудит компаній - нерезидентів, благодійних організацій, аудит",
                      c.jsx("br", {}),
                      " отриманих державних грантів та грантів іноземних компаній.",
                    ],
                  }),
                }),
                c.jsxs("div", {
                  className: "about-team__card-box",
                  children: [
                    c.jsx("img", {
                      src: "/images/about/member3.png",
                      alt: "member",
                      className: "about-team__card-box_photo",
                    }),
                    c.jsx("img", {
                      src: "/images/about/blue-bar.png",
                      alt: "pillar",
                      className: "about-team__card-box_pillar",
                    }),
                  ],
                }),
              ],
            }),
            c.jsxs("div", {
              className: "about-wish",
              children: [
                c.jsxs("p", {
                  className: "about-wish__text wish-main",
                  children: [
                    "Ми прагнемо бути кращими в тому, що ми робимо, фокусуємось на цінності наших ",
                    c.jsx("br", {}),
                    " послуг для замовників, якості та прозорості. За весь період на ринку аудиту маємо ",
                    c.jsx("br", {}),
                    " бездоганну репутацію, не отримали жодної претензії ні від замовників послуг, ні від регулюючих органів.",
                  ],
                }),
                c.jsx("p", {
                  className: "about-wish__text",
                  children:
                    "Підхід аудиторської фірми полягає в комплексному вирішенні проблем замовників із застосуванням індивідуального підходу з метою збільшення прибутковості фінансово - господарської діяльності та зменшення фінансових ризиків.",
                }),
              ],
            }),
          ],
        }),
        c.jsx(Mn, {}),
      ],
    })
  ),
  $v = () => {
    const [e, t] = C.useState({ width: window.innerWidth });
    C.useEffect(() => {
      const r = () => {
        t({ width: window.innerWidth });
      };
      return (
        window.addEventListener("resize", r),
        () => {
          window.removeEventListener("resize", r);
        }
      );
    }, []);
    const n = e.width > 1300;
    return c.jsx("div", {
      className: "map-google",
      children: c.jsx("iframe", {
        src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2541.1637184322626!2d30.486787175991974!3d50.43805108825728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4ceeda9eea19f%3A0x5c6508ad5a5066b6!2z0YPQuy4g0JPQtdC-0YDQs9C40Y8g0JrQuNGA0L_RiywgMtCQLCDQmtC40LXQsiwg0KPQutGA0LDQuNC90LAsIDAyMDAw!5e0!3m2!1sru!2sde!4v1744130473384!5m2!1sru!2sde",
        width: "100%",
        height: n ? "700px" : "400px",
        loading: "lazy",
        title: "Google Map",
      }),
    });
  },
  eg = () => (
    C.useEffect(() => {
      window.scrollTo(0, 0);
    }, []),
    c.jsxs(c.Fragment, {
      children: [
        c.jsxs("div", {
          className: "container",
          children: [
            c.jsx(Ln, {}),
            c.jsx(zo, {
              title: "Наші контакти",
              image: "/images/contacts/contacts-bg.png",
            }),
            c.jsx("div", {
              className: "contact",
              children: c.jsxs("div", {
                className: "contact__content",
                children: [
                  c.jsx("div", {
                    className: "contact__content-img",
                    children: c.jsx("img", {
                      src: "/images/contacts/office.png",
                      alt: "image",
                    }),
                  }),
                  c.jsxs("div", {
                    className: "contact__content-text",
                    children: [
                      c.jsx("p", {
                        className: "contact__content-text__item",
                        children: c.jsx("span", { children: "Наша адреса:" }),
                      }),
                      c.jsx("p", {
                        className: "contact__content-text__item",
                        children:
                          "03035 Київ, Україна вул. Георгія Кірпи, 2-А, оф. 409",
                      }),
                      c.jsx("p", {
                        className: "contact__content-text__item",
                        children: c.jsx("span", { children: "Напишіть нам: " }),
                      }),
                      c.jsx("p", {
                        className: "contact__content-text__item",
                        children: "empacta@ukr.net",
                      }),
                      c.jsx("p", {
                        className: "contact__content-text__item",
                        children: c.jsx("span", {
                          children: "Зателефонуйте нам: ",
                        }),
                      }),
                      c.jsx("p", {
                        className: "contact__content-text__item",
                        children: "+38 096 748 64 35",
                      }),
                      c.jsx("p", {
                        className: "contact__content-text__item",
                        children: "+38 099 224 28 72",
                      }),
                      c.jsx("p", {
                        className: "contact__content-text__item",
                        children: "+38 097 704 78 58",
                      }),
                    ],
                  }),
                ],
              }),
            }),
            c.jsxs("div", {
              className: "location",
              children: [
                c.jsx("p", {
                  className: "location-title",
                  children: "Як нас знайти?",
                }),
                c.jsx($v, { address: "Heorhiia Kirpy St, 2А, 409 Kyiv" }),
              ],
            }),
          ],
        }),
        c.jsx(Mn, {}),
      ],
    })
  ),
  tg = () => (
    C.useEffect(() => {
      window.scrollTo(0, 0);
    }, []),
    c.jsxs(c.Fragment, {
      children: [
        c.jsxs("div", {
          className: "container",
          children: [
            c.jsx(Ln, {}),
            c.jsx(zo, {
              title: "Консалтинг",
              image: "/images/consulting/consulting-bg.png",
            }),
            c.jsxs("div", {
              className: "consulting-info",
              children: [
                c.jsx("p", {
                  className: "consulting-info__title",
                  children:
                    "Консалтинг - це послуга формату B2B (business for business), яка полягає у наданні експертних рекомендацій щодо тих чи інших аспектів ведення бізнесу",
                }),
                c.jsxs("div", {
                  className: "consulting-info__box",
                  children: [
                    c.jsxs("div", {
                      className: "consulting-info__box-text",
                      children: [
                        c.jsxs("p", {
                          className: "consulting-info__box-text_item",
                          children: [
                            c.jsx("span", { children: "Консалтинг " }),
                            "є процес консультування окремих підприємців та співробітників компаній (як правило, керівництва) з юридичних, управлінських, фінансових, кадрових, інвестиційних та інших питань. Послуги консалтингу можуть бути корисні як для підприємців-початківців, так і для середніх або великих компаній.",
                          ],
                        }),
                        c.jsxs("p", {
                          className: "consulting-info__box-text_item",
                          children: [
                            c.jsx("span", { children: "Метою консалтингу " }),
                            "є оптимізація бізнес-процесів, вирішення проблем розвитку та покращення показників діяльності компанії: ліквідності, прибутковості, рентабельності, ринкової вартості тощо.",
                          ],
                        }),
                      ],
                    }),
                    c.jsxs("div", {
                      className: "consulting-info__box-images",
                      children: [
                        c.jsx("img", {
                          src: "/images/consulting/image-01.png",
                          alt: "con-info1",
                          className: "consulting-info__box-images_img",
                        }),
                        c.jsx("img", {
                          src: "/images/consulting/image-02.png",
                          alt: "con-info2",
                          className: "consulting-info__box-images_img",
                        }),
                        c.jsx("img", {
                          src: "/images/consulting/image-03.png",
                          alt: "con-info3",
                          className: "consulting-info__box-images_img",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            c.jsxs("div", {
              className: "consulting-plans",
              children: [
                c.jsx("p", {
                  className: "consulting-plans__title",
                  children:
                    "Більш виваженим та розумним вибором буде звернення за консультаціями до експертів нашої аудиторської фірми із необхідних питань",
                }),
                c.jsxs("div", {
                  className: "consulting-plans__content",
                  children: [
                    c.jsx("div", {
                      className: "consulting-plans__content-img",
                      children: c.jsx("img", {
                        src: "/images/consulting/consulting-info.png",
                        alt: "image",
                      }),
                    }),
                    c.jsx("div", {
                      className: "consulting-plans__content-text",
                      children: c.jsxs("p", {
                        className: "consulting-plans__content-text__item",
                        children: [
                          c.jsx("span", { children: "Фінансовий консалтинг" }),
                          " - це популярний вид ",
                          c.jsx("br", {}),
                          " консалтингових послуг, під час якого експерти",
                          c.jsx("br", {}),
                          " допомагають підприємцям створити надійну та",
                          c.jsx("br", {}),
                          " ефективну систему управління фінансами. Він",
                          c.jsx("br", {}),
                          " складається з таких заходів, як проведення аналізу",
                          c.jsx("br", {}),
                          "фінансового стану компанії, консультації з планування",
                          c.jsx("br", {}),
                          " бюджету, упорядкування фінансової документації",
                          c.jsx("br", {}),
                          "тощо.",
                        ],
                      }),
                    }),
                  ],
                }),
                c.jsxs("div", {
                  className: "consulting-plans__priorities",
                  children: [
                    c.jsx("p", {
                      className: "consulting-plans__priorities__main",
                      children: "Послуги консалтингу які ми пропонуємо:",
                    }),
                    c.jsxs("ul", {
                      className: "consulting-plans__priorities__list",
                      children: [
                        c.jsxs("li", {
                          className: "consulting-plans__priorities__list-item",
                          children: [
                            c.jsx("img", {
                              src: "/images/all/checked.svg",
                              alt: "checked",
                              className: "checked-svg",
                            }),
                            "Податкове планування",
                          ],
                        }),
                        c.jsxs("li", {
                          className: "consulting-plans__priorities__list-item",
                          children: [
                            c.jsx("img", {
                              src: "/images/all/checked.svg",
                              alt: "checked",
                              className: "checked-svg",
                            }),
                            "Міжнародний консалтинг",
                          ],
                        }),
                        c.jsxs("li", {
                          className: "consulting-plans__priorities__list-item",
                          children: [
                            c.jsx("img", {
                              src: "/images/all/checked.svg",
                              alt: "checked",
                              className: "checked-svg",
                            }),
                            "Облікова політика",
                          ],
                        }),
                        c.jsxs("li", {
                          className: "consulting-plans__priorities__list-item",
                          children: [
                            c.jsx("img", {
                              src: "/images/all/checked.svg",
                              alt: "checked",
                              className: "checked-svg",
                            }),
                            "Бізнес аналіз",
                          ],
                        }),
                        c.jsxs("li", {
                          className: "consulting-plans__priorities__list-item",
                          children: [
                            c.jsx("img", {
                              src: "/images/all/checked.svg",
                              alt: "checked",
                              className: "checked-svg",
                            }),
                            "Аутсорсинг",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            c.jsx("div", {
              className: "consulting-assume",
              children: c.jsx("p", {
                className: "consulting-assume__text",
                children:
                  "Фінансовий консалтинг також включає консультації щодо формування системи бухгалтерського обліку, допомогу у підготовці бухгалтерської та податкової звітності, ведення обліку в автоматизованих інформаційних системах, супровід податкових перевірок тощо. Крім того, наші фахівці надають допомогу у питаннях постановки та відновлення обліку, консультують з питань оподаткування, аналізують та корегують податкову звітність, проводять роз’яснення щодо нормативних документів та спірних ситуацій у сфері бухгалтерського обліку та оподаткування.",
              }),
            }),
          ],
        }),
        c.jsx(Mn, {}),
      ],
    })
  ),
  ng = () => (
    C.useEffect(() => {
      window.scrollTo(0, 0);
    }, []),
    c.jsxs(c.Fragment, {
      children: [
        c.jsxs("div", {
          className: "container",
          children: [
            c.jsx(Ln, {}),
            c.jsxs("div", {
              className: "partners",
              children: [
                c.jsxs("div", {
                  className: "partners-content",
                  children: [
                    c.jsx("p", {
                      className: "partners-content__title",
                      children: "Чудові партнери створюють великі можливості",
                    }),
                    c.jsx("p", {
                      className: "partners-content__text middle-text",
                      children:
                        "Empacta є міжнародною асоціацією аудиторів. Члени-засновники діють на підставі статуту.",
                    }),
                    c.jsx("p", {
                      className: "partners-content__text partners-bottom-text",
                      children:
                        "Основою асоціації є її внутрішня демократичність і суворий міжнародний підхід. Немає преференцій чи привілеїв для певних країн чи регіонів - усі учасники рівні. Усі члени мають багаторічний досвід міжнародних аудитів.",
                    }),
                  ],
                }),
                c.jsx("div", {
                  className: "partners-box",
                  children: c.jsx("img", {
                    src: "/images/partners/partners-bg.png",
                    className: "partners-box__img",
                    alt: "none",
                  }),
                }),
              ],
            }),
            c.jsxs("div", {
              className: "partners-info",
              children: [
                c.jsxs("div", {
                  className: "partners-info__maintext",
                  children: [
                    c.jsx("p", {
                      children:
                        "Асоціація заснована на принципах спільного, рівноправного та вільного від насильства",
                    }),
                    c.jsx("p", {
                      children:
                        "діалогу. Діалог означає не тільки спілкування між професійними аудиторами з різних",
                    }),
                    c.jsx("p", {
                      children:
                        "країн і різних культур; діалог означає також певну культуру спілкування між аудиторами",
                    }),
                    c.jsx("p", {
                      children:
                        "та суб’єктами аудиту. Асоціація була юридично зареєстрована в Берліні (Німеччина).",
                    }),
                  ],
                }),
                c.jsxs("div", {
                  className: "partners-info__about",
                  children: [
                    c.jsx("div", {
                      className: "partners-info__about-img",
                      children: c.jsx("img", {
                        src: "/images/partners/empacta-black.png",
                        alt: "img-about",
                      }),
                    }),
                    c.jsx("div", {
                      className: "partners-info__about-text",
                      children: c.jsx("p", {
                        children:
                          "Під назвою Емпакта розуміється асоціація фірм і приватних осіб різних країн світу, яка пропонує незалежні аудиторські, податкові, бухгалтерські та консалтингові послуги.",
                      }),
                    }),
                  ],
                }),
                c.jsxs("div", {
                  className: "partners-info__meet",
                  children: [
                    c.jsxs("div", {
                      className: "partners-info__meet-item",
                      children: [
                        c.jsx("img", {
                          src: "/images/partners/vilnuce.png",
                          alt: "meet-img",
                          className: "partners-info__meet-item_img",
                        }),
                        c.jsxs("p", {
                          className: "partners-info__meet-item_text",
                          children: [
                            "Зустріч з партнером",
                            c.jsx("br", {}),
                            " Серпень, 2023",
                            c.jsx("br", {}),
                            " Вильнюс",
                          ],
                        }),
                      ],
                    }),
                    c.jsxs("div", {
                      className: "partners-info__meet-item",
                      children: [
                        c.jsx("img", {
                          src: "/images/partners/brussels.png",
                          alt: "meet-img",
                          className: "partners-info__meet-item_img",
                        }),
                        c.jsxs("p", {
                          className: "partners-info__meet-item_text",
                          children: [
                            "Зустріч з нашими партнерами ",
                            c.jsx("br", {}),
                            "Липень, 2023 ",
                            c.jsx("br", {}),
                            "Брюсель",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                c.jsxs("div", {
                  className: "partners-info__ukraine",
                  children: [
                    c.jsx("p", {
                      className: "partners-info__ukraine-title",
                      children: "Empacta в Україні",
                    }),
                    c.jsx("p", {
                      className: "partners-info__ukraine-middle_text",
                      children:
                        "Міжнародну асоціацію аудиторів Empacta в Україні представляє ТОВ «Аудиторська фірма «Емпакта».",
                    }),
                    c.jsxs("p", {
                      className: "partners-info__ukraine-bottom_text",
                      children: [
                        "Нашими партнерами є аудитори - члени асоціації Empacta з країн Європи, Азії та Африки.",
                        c.jsx("br", {}),
                        "З метою підвищення якості послуг, що надаються, ми щорічно збираємося в обумовленій",
                        c.jsx("br", {}),
                        " країні для обговорення спільних проблем та знаходження шляхів їх вирішення.",
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        c.jsx(Mn, {}),
      ],
    })
  ),
  rg = () =>
    c.jsxs(ah, {
      children: [
        c.jsx(ut, {
          path: "/",
          element: c.jsx(su, {}),
          children: c.jsx(ut, { path: "/home", element: c.jsx(su, {}) }),
        }),
        c.jsx(ut, { path: "/about", element: c.jsx(Zv, {}) }),
        c.jsx(ut, { path: "/audit", element: c.jsx(Jv, {}) }),
        c.jsx(ut, { path: "/contacts", element: c.jsx(eg, {}) }),
        c.jsx(ut, { path: "/consulting", element: c.jsx(tg, {}) }),
        c.jsx(ut, { path: "/partners", element: c.jsx(ng, {}) }),
      ],
    });
function ig() {
  return c.jsx(c.Fragment, { children: c.jsx(rg, {}) });
}
wd(document.getElementById("root")).render(
  c.jsx(C.StrictMode, { children: c.jsx(hh, { children: c.jsx(ig, {}) }) })
);
