'use strict';
// A small JSON Schema validator: the subset report-schema.json and the check
// schema use (type, enum, const, required, properties, additionalProperties,
// items, minItems, minLength, pattern, $ref to #/definitions).

/** @typedef {import('./types').JsonSchema} JsonSchema */

/**
 * @param {unknown} value
 * @returns {string}
 */
function typeOf(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  if (Number.isInteger(value)) return 'integer';
  return typeof value;
}

/**
 * @param {string} type
 * @param {unknown} value
 * @returns {boolean}
 */
function typeMatches(type, value) {
  const actual = typeOf(value);
  return actual === type || (type === 'number' && actual === 'integer');
}

/**
 * @param {JsonSchema} schema
 * @param {unknown} value
 * @param {JsonSchema} [root]
 * @param {string} [at]
 * @param {string[]} [errors]
 * @returns {string[]} the errors found; empty when the value matches
 */
function validate(schema, value, root = schema, at = '$', errors = []) {
  if (schema.$ref) {
    const name = schema.$ref.replace('#/definitions/', '');
    const target = root.definitions && root.definitions[name];
    if (!target) throw new Error(`unknown $ref: ${schema.$ref}`);
    return validate(target, value, root, at, errors);
  }
  if (schema.type) {
    const types = Array.isArray(schema.type) ? schema.type : [schema.type];
    if (!types.some((t) => typeMatches(t, value))) {
      errors.push(`${at}: expected ${types.join(' or ')}, got ${typeOf(value)}`);
      return errors;
    }
  }
  if (schema.enum && !schema.enum.includes(value)) {
    errors.push(`${at}: must be one of ${schema.enum.map((v) => JSON.stringify(v)).join(', ')}`);
  }
  if (schema.const !== undefined && value !== schema.const) {
    errors.push(`${at}: must be ${JSON.stringify(schema.const)}`);
  }
  if (typeof value === 'string') {
    if (schema.minLength !== undefined && value.length < schema.minLength) {
      errors.push(`${at}: must be at least ${schema.minLength} characters`);
    }
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) {
      errors.push(`${at}: must match ${schema.pattern}`);
    }
  }
  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) {
      errors.push(`${at}: needs at least ${schema.minItems} item(s)`);
    }
    if (schema.items) value.forEach((v, i) => validate(/** @type {JsonSchema} */ (schema.items), v, root, `${at}[${i}]`, errors));
  }
  if (typeOf(value) === 'object') {
    // typeOf says "object" only for a non-null, non-array object.
    const object = /** @type {Record<string, unknown>} */ (value);
    for (const key of schema.required || []) {
      if (!(key in object)) errors.push(`${at}: missing "${key}"`);
    }
    const props = schema.properties || {};
    for (const [key, v] of Object.entries(object)) {
      if (props[key]) validate(props[key], v, root, `${at}.${key}`, errors);
      else if (schema.additionalProperties === false) errors.push(`${at}: unexpected "${key}"`);
      else if (typeof schema.additionalProperties === 'object') {
        validate(schema.additionalProperties, v, root, `${at}.${key}`, errors);
      }
    }
  }
  return errors;
}

module.exports = { validate };
