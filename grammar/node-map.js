/// <reference types="tree-sitter-cli/dsl" />

/**
 * A paired conditional directive, e.g. `@auth` and `@endauth`. `param` says
 * whether the opening directive takes a parameter: "required", "optional" or
 * "none". Pairs are strict, so a missing `@end…` is an error. `ifEnd` also accepts `@endif`.
 *
 * @typedef {{ start: string, end: string, param: "required" | "optional" | "none", ifEnd?: boolean }} ConditionalSpec
 */

/** The node choices of the grammar, keyed by rule name. */
class NodeMap {
  /** @param {ConditionalSpec[]} conditionalSpec */
  constructor(conditionalSpec) {
    this.cachedNodes = new Map();
    this.extraNodes = new Set();
    this.conditionalSpec = conditionalSpec;
  }

  /** Caches the nodes not already cached and returns all of them. */
  add(...nodes) {
    for (const node of nodes) {
      if (!this.cachedNodes.has(node.name)) {
        this.cachedNodes.set(node.name, node);
      }
    }
    return this.cachedNodes.values();
  }

  /** Adds nodes to the next `all` or `without` result only. */
  with(...nodes) {
    nodes.forEach((node) => this.extraNodes.add(node));
    return this;
  }

  /** The cached nodes. */
  all() {
    return this.merged(this.cachedNodes);
  }

  /** The cached nodes except the given ones. */
  without(...nodes) {
    const rest = new Map(this.cachedNodes);
    nodes.forEach((node) => rest.delete(node.name));
    return this.merged(rest);
  }

  /** One paired rule per conditional directive, around the given body. */
  getConditionalsUsing($, body) {
    return this.conditionalSpec.map((spec) => {
      const start = alias(spec.start, $.directive_start);
      const end = alias(spec.ifEnd ? choice(spec.end, "@endif") : spec.end, $.directive_end);
      if (spec.param === "none") {
        return seq(start, optional(body), end);
      }
      if (spec.param === "optional") {
        return seq(start, optional($._directive_parameter), optional(body), end);
      }
      return seq(start, $._directive_parameter, optional(body), end);
    });
  }

  merged(cached) {
    if (this.extraNodes.size === 0) {
      return cached.values();
    }
    const nodes = new Set([...this.extraNodes, ...cached.values()]);
    this.extraNodes.clear();
    return nodes;
  }
}

module.exports = NodeMap;
