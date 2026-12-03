# SciLite

A **scientific computing environment** similar to Octave/Matlab/SciPy, in pure JavaScript, for browser and nodejs.

![SciLite](./scilite.png)

**v.0.12.4** (209 kB minified)

[![SciLite](./demo.gif)](https://foo123.github.io/examples/scilite/)

[SciLite Live](https://foo123.github.io/examples/scilite/)

SciLite includes an optional interpreter that handles (almost) all of Octave/Matlab syntax (see demo), however one can use the SciLite methods directly in JavaScript as well.

**example**

Octave syntax:
```octave
A = 4*ones(2, 2)+1;
B = [1 2;3 4];
A(:,[1 2]) = B(end:-1:1, 1);
C = [A; B]; % similar to C = vertcat(A, B)
D = C'; % conjugate transpose
E = D(:); % colon operator
F = A.*B; % dotmul operator
Ref = rref(A); % default output
[Ref, Pivots] = rref(A); % variable output
```

JavaScript syntax:
```js
const {add, dotmul, mul, get, set} = SciLite._;
const fn = SciLite.fn;

// TensorView.js needed for array and nd-array support
SciLite._.tensorview(TensorView);

// optionally for arbitrary precision support use Decimal.js
//SciLite._.decimal(Decimal);

let A = add(mul(4, fn.ones(2, 2)), 1);
let B = [[1, 2], [3, 4]];
set(A, ':', '0,1', get(B, '-1:-1:0', '0'));
let C = fn.vertcat(A, B);
let D = fn.ctranspose(C); // conjugate transpose
let E = fn.colon(D); // colon function
let F = dotmul(A, B); // dotmul operator
let Ref = fn.rref(A); // default output
let [Ref, Pivots] = fn.rref.nargout(2)(A); // variable output
```

### Todo
* support complex arithmetic **[DONE]**
* support arbitrary precision computations (w/ `Decimal`) **[DONE]**
* support real interval arithmetic and complex interval arithmetic (IN PROGRESS)
* support multi-dimensional nd-arrays (w/ `TensorView`) **[DONE]**
* support cell arrays **[DONE]**
* support user defined functions similar to Octave/Matlab **[DONE]**
* support anonymous functions similar to Octave/Matlab **[DONE]**
* support interval linear algebra (IN PROGRESS)
* implement more builtin functions from Octave/Matlab **[DONE PARTIALLY]**
* complete implementation of the usual matrix decompositions, eg `lu`, `qr`, `schur`, `eig`, `svd` **[DONE]**
* complete implementation of the usual matrix functions, eg `sqrtm`, `expm`, `logm` **[DONE]**
* complete implementation of extra matrix functions, eg `cosm`, `acosm`, .. **[DONE]**
* implement generalized `schur`/`qz` decomposition (TODO)
* implement generalized/polynomial `eig` decomposition (TODO)
* implement more special functions **[DONE PARTIALLY]**
* implement more signal processing functions **[DONE PARTIALLY]**
* implement more statistical functions and distributions **[DONE PARTIALLY]**
* implement more machine learning functions **[DONE PARTIALLY]**
* implement some independent component/subspace analysis functions **[DONE PARTIALLY]**
* implement some linear optimization/linear programming functions (TODO)
* support symbolic computations (TODO)
* support GPU computations and mix of CPU/GPU computations (TODO)

**see also:**

* [Abacus](https://github.com/foo123/Abacus) Computer Algebra and Symbolic Computation System for Combinatorics and Algebraic Number Theory for JavaScript
* [SciLite](https://github.com/foo123/SciLite) Scientific Computing Environment similar to Octave/Matlab/SciPy in pure JavaScript
* [TensorView](https://github.com/foo123/TensorView) view array data as multidimensional tensors of various shapes efficiently
* [FILTER.js](https://github.com/foo123/FILTER.js) Video and Image Processing and Computer Vision Library similar to OpenCV in pure JavaScript (browser and nodejs)
* [HAAR.js](https://github.com/foo123/HAAR.js) image feature detection based on Haar Cascades in JavaScript (Viola-Jones-Lienhart et al Algorithm)
* [HAARPHP](https://github.com/foo123/HAARPHP) image feature detection based on Haar Cascades in PHP (Viola-Jones-Lienhart et al Algorithm)
* [MOD3](https://github.com/foo123/MOD3) 3D Modifier Library in JavaScript
* [Geometrize](https://github.com/foo123/Geometrize) Computational Geometry and Rendering Library for JavaScript
* [Fuzzion](https://github.com/foo123/Fuzzion) a library of fuzzy / approximate string metrics for PHP, JavaScript, Python
* [Matchy](https://github.com/foo123/Matchy) a library of string matching algorithms for PHP, JavaScript, Python
* [Regex Analyzer/Composer](https://github.com/foo123/RegexAnalyzer) Regular Expression Analyzer and Composer for PHP, JavaScript, Python
* [PatternMatchingAlgorithms](https://github.com/foo123/PatternMatchingAlgorithms) library of Pattern Matching Algorithms in JavaScript using [Matchy](https://github.com/foo123/Matchy)
* [SortingAlgorithms](https://github.com/foo123/SortingAlgorithms) library of Sorting Algorithms in JavaScript
* [Xpresion](https://github.com/foo123/Xpresion) a simple and flexible eXpression parser engine (with custom functions and variables support), based on [GrammarTemplate](https://github.com/foo123/GrammarTemplate), for PHP, JavaScript, Python
* [GrammarTemplate](https://github.com/foo123/GrammarTemplate) grammar-based templating for PHP, JavaScript, Python
* [codemirror-grammar](https://github.com/foo123/codemirror-grammar) transform a formal grammar in JSON format into a syntax-highlight parser for CodeMirror editor
* [ace-grammar](https://github.com/foo123/ace-grammar) transform a formal grammar in JSON format into a syntax-highlight parser for ACE editor
* [prism-grammar](https://github.com/foo123/prism-grammar) transform a formal grammar in JSON format into a syntax-highlighter for Prism code highlighter
* [highlightjs-grammar](https://github.com/foo123/highlightjs-grammar) transform a formal grammar in JSON format into a syntax-highlight mode for Highlight.js code highlighter
* [syntaxhighlighter-grammar](https://github.com/foo123/syntaxhighlighter-grammar) transform a formal grammar in JSON format to a highlight brush for SyntaxHighlighter code highlighter
