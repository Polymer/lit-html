/**
 * @license
 * Copyright The Lit Project Contributors.
 * SPDX-License-Identifier: BSD-3-Clause
 */

// These checks run against the published type declarations, so they verify
// that the members of DirectiveResult are visible to consumers of Lit.

import type {DirectiveResult} from 'lit/directive.js';
import {
  classMap,
  type ClassInfo,
  type ClassMapDirective,
} from 'lit/directives/class-map.js';

export const directiveResultTests = () => {
  const result = classMap({foo: true});

  result satisfies DirectiveResult;
  result satisfies DirectiveResult<typeof ClassMapDirective>;
  result['_$litDirective$'] satisfies typeof ClassMapDirective;
  result.values satisfies [ClassInfo];

  // @ts-expect-error a string is not a DirectiveResult
  'foo' satisfies DirectiveResult;

  // @ts-expect-error an empty object is not a DirectiveResult
  ({}) satisfies DirectiveResult;
};
