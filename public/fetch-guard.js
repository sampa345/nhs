(function () {
  try {
    var target = window;
    var desc = Object.getOwnPropertyDescriptor(target, 'fetch');
    if (!desc) {
      var proto = Object.getPrototypeOf(target);
      while (proto && !desc) {
        desc = Object.getOwnPropertyDescriptor(proto, 'fetch');
        proto = Object.getPrototypeOf(proto);
      }
    }
    if (desc && desc.get && !desc.set) {
      var origGet = desc.get;
      var overrideFetch;
      var ownDesc = Object.getOwnPropertyDescriptor(target, 'fetch');
      if (!ownDesc || ownDesc.configurable) {
        Object.defineProperty(target, 'fetch', {
          configurable: true,
          enumerable: Boolean(desc.enumerable),
          get: function () {
            return overrideFetch !== undefined ? overrideFetch : origGet.call(window);
          },
          set: function (fn) {
            overrideFetch = fn;
          },
        });
      }
    } else if (desc && !desc.get && !desc.set && desc.writable === false) {
      var origVal = desc.value;
      var ownDataDesc = Object.getOwnPropertyDescriptor(target, 'fetch');
      if (!ownDataDesc || ownDataDesc.configurable) {
        var overrideVal;
        Object.defineProperty(target, 'fetch', {
          configurable: true,
          enumerable: Boolean(desc.enumerable),
          get: function () {
            return overrideVal !== undefined ? overrideVal : origVal;
          },
          set: function (fn) {
            overrideVal = fn;
          },
        });
      }
    }
  } catch (e) {}
})();
