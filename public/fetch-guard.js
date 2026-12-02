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
    }
  } catch (e) {}
})();
