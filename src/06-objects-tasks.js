function Rectangle(width, height) {
  this.width = width;
  this.height = height;
  this.getArea = () => this.width * this.height;
}

function getJSON(obj) {
  return JSON.stringify(obj);
}

function fromJSON(proto, json) {
  const obj = JSON.parse(json);
  return Object.setPrototypeOf(obj, proto);
}

class CssSelector {
  constructor() {
    this.value = '';
    this.order = 0;
  }

  checkOrder(order, single = false) {
    if (single && this.order === order) {
      throw new Error('Element, id and pseudo-element should not occur more then one time inside the selector');
    }
    if (this.order > order) {
      throw new Error('Selector parts should be arranged in the following order: element, id, class, attribute, pseudo-class, pseudo-element');
    }
    this.order = order;
  }

  element(value) {
    this.checkOrder(1, true);
    this.value += value;
    return this;
  }

  id(value) {
    this.checkOrder(2, true);
    this.value += `#${value}`;
    return this;
  }

  class(value) {
    this.checkOrder(3);
    this.value += `.${value}`;
    return this;
  }

  attr(value) {
    this.checkOrder(4);
    this.value += `[${value}]`;
    return this;
  }

  pseudoClass(value) {
    this.checkOrder(5);
    this.value += `:${value}`;
    return this;
  }

  pseudoElement(value) {
    this.checkOrder(6, true);
    this.value += `::${value}`;
    return this;
  }

  stringify() {
    return this.value;
  }
}

const cssSelectorBuilder = {
  element(value) {
    return new CssSelector().element(value);
  },

  id(value) {
    return new CssSelector().id(value);
  },

  class(value) {
    return new CssSelector().class(value);
  },

  attr(value) {
    return new CssSelector().attr(value);
  },

  pseudoClass(value) {
    return new CssSelector().pseudoClass(value);
  },

  pseudoElement(value) {
    return new CssSelector().pseudoElement(value);
  },

  combine(selector1, combinator, selector2) {
    const combined = new CssSelector();
    combined.value = `${selector1.stringify()} ${combinator} ${selector2.stringify()}`;
    return combined;
  },
};

module.exports = {
  Rectangle,
  getJSON,
  fromJSON,
  cssSelectorBuilder,
};
