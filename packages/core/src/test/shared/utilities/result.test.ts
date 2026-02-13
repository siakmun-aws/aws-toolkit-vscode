/*!
 * Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

import assert from 'assert'
import { Ok, Err, Result, ResultError } from '../../../shared/utilities/result'

describe('Ok', function () {
    it('type is "ok"', function () {
        const ok = new Ok(42)
        assert.strictEqual(ok.type, 'ok')
    })

    it('isOk() returns true', function () {
        const ok = new Ok(42)
        assert.strictEqual(ok.isOk(), true)
    })

    it('isErr() returns false', function () {
        const ok = new Ok(42)
        assert.strictEqual(ok.isErr(), false)
    })

    it('unwrap() returns the value', function () {
        const ok = new Ok(42)
        assert.strictEqual(ok.unwrap(), 42)
    })

    it('ok() returns the value', function () {
        const ok = new Ok('hello')
        assert.strictEqual(ok.ok(), 'hello')
    })

    it('map() transforms the value', function () {
        const ok = new Ok(10)
        const mapped = ok.map((v) => v * 2)
        assert.strictEqual(mapped.isOk(), true)
        assert.strictEqual(mapped.unwrap(), 20)
    })

    it('mapOr() applies fn to Ok value', function () {
        const ok = new Ok(5)
        const result = ok.mapOr('default', (v) => v + 1)
        assert.strictEqual(result, 6)
    })

    it('mapOrElse() applies okFn', function () {
        const ok = new Ok(5)
        const result = ok.mapOrElse(
            (v) => v * 3,
            (_e) => 0
        )
        assert.strictEqual(result, 15)
    })

    it('mapErr() returns Ok unchanged', function () {
        const ok = new Ok(42)
        const mapped = ok.mapErr((_e) => 'transformed error')
        assert.strictEqual(mapped.isOk(), true)
        assert.strictEqual(mapped.unwrap(), 42)
    })

    it('unwrapOr() returns the Ok value (not default)', function () {
        const ok = new Ok(42)
        assert.strictEqual(ok.unwrapOr(0), 42)
    })

    it('unwrapOrElse() returns the Ok value (not fn result)', function () {
        const ok = new Ok(42)
        assert.strictEqual(ok.unwrapOrElse((_e) => 0), 42)
    })

    it('expect() returns the value', function () {
        const ok = new Ok(42)
        assert.strictEqual(ok.expect('should not throw'), 42)
    })

    it('maybeOk() returns the value', function () {
        const ok = new Ok(42)
        assert.strictEqual(ok.maybeOk(), 42)
    })

    it('and() returns the second result', function () {
        const ok = new Ok(1)
        const other = new Ok(2)
        const result = ok.and(other)
        assert.strictEqual(result.isOk(), true)
        assert.strictEqual(result.unwrap(), 2)
    })

    it('andThen() applies fn', function () {
        const ok = new Ok(10)
        const result = ok.andThen((v) => new Ok(v + 5))
        assert.strictEqual(result.isOk(), true)
        assert.strictEqual(result.unwrap(), 15)
    })

    it('or() returns the Ok itself', function () {
        const ok = new Ok(1)
        const other = new Ok(2)
        const result = ok.or(other)
        assert.strictEqual(result.isOk(), true)
        assert.strictEqual(result.unwrap(), 1)
    })

    it('orElse() returns the Ok itself', function () {
        const ok = new Ok(1)
        const result = ok.orElse((_e) => new Ok(99))
        assert.strictEqual(result.isOk(), true)
        assert.strictEqual(result.unwrap(), 1)
    })
})

describe('Err', function () {
    it('type is "err"', function () {
        const err = new Err('error')
        assert.strictEqual(err.type, 'err')
    })

    it('isOk() returns false', function () {
        const err = new Err('error')
        assert.strictEqual(err.isOk(), false)
    })

    it('isErr() returns true', function () {
        const err = new Err('error')
        assert.strictEqual(err.isErr(), true)
    })

    it('unwrap() throws the error value', function () {
        const err = new Err('boom')
        assert.throws(() => err.unwrap(), (thrown: unknown) => thrown === 'boom')
    })

    it('err() returns the error value', function () {
        const err = new Err('some error')
        assert.strictEqual(err.err(), 'some error')
    })

    it('map() returns Err unchanged', function () {
        const err = new Err('error')
        const mapped = err.map((v) => (v as number) * 2)
        assert.strictEqual(mapped.isErr(), true)
        assert.strictEqual((mapped as Err<string>).err(), 'error')
    })

    it('mapOr() returns default value', function () {
        const err = new Err('error')
        const result = err.mapOr('default', (_v) => 'transformed')
        assert.strictEqual(result, 'default')
    })

    it('mapOrElse() applies errFn', function () {
        const err = new Err('error')
        const result = err.mapOrElse(
            (_v) => 'ok result',
            (e) => `got: ${e}`
        )
        assert.strictEqual(result, 'got: error')
    })

    it('mapErr() transforms the error', function () {
        const err = new Err('original')
        const mapped = err.mapErr((e) => `wrapped: ${e}`)
        assert.strictEqual(mapped.isErr(), true)
        assert.strictEqual((mapped as Err<string>).err(), 'wrapped: original')
    })

    it('unwrapOr() returns the default', function () {
        const err = new Err('error')
        assert.strictEqual(err.unwrapOr(42), 42)
    })

    it('unwrapOrElse() applies fn to err', function () {
        const err = new Err('error')
        const result = err.unwrapOrElse((e) => `fallback: ${e}`)
        assert.strictEqual(result, 'fallback: error')
    })

    it('expect() throws ResultError with message', function () {
        const err = new Err('inner error')
        assert.throws(
            () => err.expect('custom message'),
            (thrown: unknown) => {
                return thrown instanceof ResultError && thrown.message === 'custom message'
            }
        )
    })

    it('maybeOk() returns undefined', function () {
        const err = new Err('error')
        assert.strictEqual(err.maybeOk(), undefined)
    })

    it('and() returns the Err', function () {
        const err = new Err('error')
        const other = new Ok(42)
        const result = err.and(other)
        assert.strictEqual(result.isErr(), true)
        assert.strictEqual((result as Err<string>).err(), 'error')
    })

    it('andThen() returns the Err', function () {
        const err = new Err('error')
        const result = err.andThen((_v) => new Ok(99))
        assert.strictEqual(result.isErr(), true)
        assert.strictEqual((result as Err<string>).err(), 'error')
    })

    it('or() returns the second result', function () {
        const err = new Err('error')
        const other = new Ok(42)
        const result = err.or(other)
        assert.strictEqual(result.isOk(), true)
        assert.strictEqual(result.unwrap(), 42)
    })

    it('orElse() applies fn to err value', function () {
        const err = new Err('error')
        const result = err.orElse((e) => new Ok(`recovered: ${e}`))
        assert.strictEqual(result.isOk(), true)
        assert.strictEqual(result.unwrap(), 'recovered: error')
    })
})

describe('Result', function () {
    it('Result.ok() creates Ok<void>', function () {
        const ok = Result.ok()
        assert.strictEqual(ok.isOk(), true)
        assert.strictEqual(ok.unwrap(), undefined)
    })

    it('Result.ok(val) creates Ok with value', function () {
        const ok = Result.ok(42)
        assert.strictEqual(ok.isOk(), true)
        assert.strictEqual(ok.unwrap(), 42)
    })

    it('Result.err(val) creates Err with value', function () {
        const err = Result.err('fail')
        assert.strictEqual(err.isErr(), true)
        assert.strictEqual(err.err(), 'fail')
    })

    it('Result.promise() wraps resolved promise as Ok', async function () {
        const result = await Result.promise(Promise.resolve(42))
        assert.strictEqual(result.isOk(), true)
        assert.strictEqual(result.unwrap(), 42)
    })

    it('Result.promise() wraps rejected promise as Err', async function () {
        const result = await Result.promise(Promise.reject('rejected'))
        assert.strictEqual(result.isErr(), true)
        assert.strictEqual((result as Err<string>).err(), 'rejected')
    })
})

describe('ResultError', function () {
    it('constructor stores message and cause', function () {
        const error = new ResultError('msg', 'cause-value')
        assert.strictEqual(error.message, 'msg')
        assert.strictEqual(error.cause, 'cause-value')
        assert.ok(error instanceof Error)
    })

    it('cast() with Error returns it as-is', function () {
        const original = new Error('original')
        const result = ResultError.cast(original)
        assert.strictEqual(result, original)
    })

    it('cast() with string returns ResultError', function () {
        const result = ResultError.cast('some string')
        assert.ok(result instanceof ResultError)
        assert.strictEqual(result.message, 'some string')
    })

    it('cast() with non-Error/non-string returns an Error instance', function () {
        const result = ResultError.cast(12345)
        assert.ok(result instanceof Error)
    })
})
