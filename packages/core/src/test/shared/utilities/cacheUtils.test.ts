/*!
 * Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

import assert from 'assert'
import { KeyedCache, loadOr, mapCache } from '../../../shared/utilities/cacheUtils'

function createMockCache<V>(): KeyedCache<V, string> & { store: Map<string, V> } {
    const store = new Map<string, V>()
    return {
        store,
        load: async (key) => store.get(key),
        save: async (key, data) => {
            store.set(key, data)
        },
        clear: async (key, _reason) => {
            store.delete(key)
        },
    }
}

describe('loadOr', function () {
    it('returns cached value when key exists in cache', async function () {
        const cache = createMockCache<string>()
        cache.store.set('myKey', 'cachedValue')

        const result = await loadOr(cache, 'myKey', async () => 'computedValue')
        assert.strictEqual(result, 'cachedValue')
    })

    it('computes, saves, and returns value when key is missing', async function () {
        const cache = createMockCache<string>()

        const result = await loadOr(cache, 'myKey', async () => 'computedValue')
        assert.strictEqual(result, 'computedValue')
        assert.strictEqual(cache.store.get('myKey'), 'computedValue')
    })

    it('does not call fn when cache hit', async function () {
        const cache = createMockCache<string>()
        cache.store.set('myKey', 'cachedValue')

        let fnCalled = false
        await loadOr(cache, 'myKey', async () => {
            fnCalled = true
            return 'computedValue'
        })
        assert.strictEqual(fnCalled, false)
    })
})

describe('mapCache', function () {
    it('load() applies loadTransform to cached data', async function () {
        const cache = createMockCache<number>()
        cache.store.set('myKey', 42)

        const mapped = mapCache(
            cache,
            (n) => `value:${n}`,
            (s) => parseInt(s.split(':')[1])
        )

        const result = await mapped.load('myKey')
        assert.strictEqual(result, 'value:42')
    })

    it('load() returns undefined for missing key (does not call transform)', async function () {
        const cache = createMockCache<number>()

        let transformCalled = false
        const mapped = mapCache(
            cache,
            (_n) => {
                transformCalled = true
                return 'transformed'
            },
            (_s) => 0
        )

        const result = await mapped.load('nonexistent')
        assert.strictEqual(result, undefined)
        assert.strictEqual(transformCalled, false)
    })

    it('save() applies saveTransform before saving', async function () {
        const cache = createMockCache<number>()

        const mapped = mapCache(
            cache,
            (n: number) => `value:${n}`,
            (s: string) => parseInt(s.split(':')[1])
        )

        await mapped.save('myKey', 'value:99')
        assert.strictEqual(cache.store.get('myKey'), 99)
    })

    it('clear() delegates to underlying cache', async function () {
        const cache = createMockCache<number>()
        cache.store.set('myKey', 10)

        const mapped = mapCache(
            cache,
            (n: number) => `value:${n}`,
            (s: string) => parseInt(s.split(':')[1])
        )

        await mapped.clear('myKey', 'test reason')
        assert.strictEqual(cache.store.has('myKey'), false)
    })
})
