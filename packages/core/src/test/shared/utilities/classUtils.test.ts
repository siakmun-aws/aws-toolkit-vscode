/*!
 * Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

import assert from 'assert'
import { getFunctions } from '../../../shared/utilities/classUtils'

describe('getFunctions', function () {
    it('returns functions from a basic class prototype', function () {
        class MyClass {
            greet() {
                return 'hello'
            }
            farewell() {
                return 'bye'
            }
        }

        const fns = getFunctions(MyClass)
        assert.strictEqual(typeof fns['greet' as keyof MyClass], 'function')
        assert.strictEqual(typeof fns['farewell' as keyof MyClass], 'function')
    })

    it('includes inherited methods from parent class', function () {
        class Parent {
            parentMethod() {
                return 'parent'
            }
        }
        class Child extends Parent {
            childMethod() {
                return 'child'
            }
        }

        const fns = getFunctions(Child)
        assert.strictEqual(typeof fns['parentMethod' as keyof Child], 'function')
        assert.strictEqual(typeof fns['childMethod' as keyof Child], 'function')
    })

    it('child class methods override parent methods with the same name', function () {
        class Parent {
            method() {
                return 'parent'
            }
        }
        class Child extends Parent {
            method() {
                return 'child'
            }
        }

        const fns = getFunctions(Child)
        const method = fns['method' as keyof Child] as unknown as () => string
        assert.strictEqual(method(), 'child')
    })

    it('does NOT include non-function properties', function () {
        class MyClass {
            myProp = 'value'
            myMethod() {
                return 42
            }
        }

        const fns = getFunctions(MyClass)
        // myProp is an instance property set in the constructor, not on the prototype
        assert.strictEqual(fns['myProp' as keyof MyClass], undefined)
        assert.strictEqual(typeof fns['myMethod' as keyof MyClass], 'function')
    })

    it('empty class returns only constructor', function () {
        class Empty {}

        const fns = getFunctions(Empty)
        const keys = Object.keys(fns)
        assert.strictEqual(keys.length, 1)
        assert.ok(keys.includes('constructor'))
    })
})
