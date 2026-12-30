// Completa funções que faltam no navegador interno de TVs e celulares mais antigos.
Object.hasOwn = Object.hasOwn || function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
Object.fromEntries = Object.fromEntries || function (l) { var o = {}; Array.from(l).forEach(function (x) { o[x[0]] = x[1]; }); return o; };
if (!Array.prototype.at) Array.prototype.at = function (i) { return this[i < 0 ? this.length + i : i]; };
if (!Element.prototype.replaceChildren) Element.prototype.replaceChildren = function () { this.innerHTML = ''; this.append.apply(this, arguments); };
