import { describe, it, expect, vi, beforeEach } from "vitest";
import { memoize } from "..";

describe( "memoize helper", () =>
{
	beforeEach(() =>
	{
		vi.useFakeTimers();
	});

	it( "should cache simple function results", () =>
	{
		const add = vi.fn(( a, b ) => a + b );
		const cacheAdd = memoize( add );

		expect( cacheAdd( 2, 3 )).toBe( 5 );
		expect( cacheAdd( 2, 3 )).toBe( 5 );
		expect( add ).toHaveBeenCalledTimes( 1 );

		expect( cacheAdd( 3, 3 )).toBe( 6 );
		expect( add ).toHaveBeenCalledTimes( 2 );
	});

	it( "should respect the maxSize (LRU Eviction)", () =>
	{
		const identity = vi.fn( x => x );
		const cachedIdentity = memoize( identity, { maxSize: 3 });

		cachedIdentity( 1 ); // [1]
		cachedIdentity( 2 ); // [1,2]
		cachedIdentity( 3 ); // [1,2,3]

		expect( identity ).toHaveBeenCalledTimes( 3 );

		cachedIdentity( 1 ); // [2,3,1]
		expect( identity ).toHaveBeenCalledTimes( 3 );

		cachedIdentity( 4 ); // [3,1,4]
		cachedIdentity( 2 ); // [1,4,2]
		expect( identity ).toHaveBeenCalledTimes( 5 );

		cachedIdentity( 1 ); // [4,2,1]
		cachedIdentity( 3 ); // [2,1,3]
		expect( identity ).toHaveBeenCalledTimes( 6 );
	});

	it( "should respect TTL config", () =>
	{
		const greet = vi.fn( name => `Hello ${name}` );
		const cachedGreet = memoize( greet, { ttl: 5000 });

		expect( cachedGreet( "Alice" )).toBe( "Hello Alice" );
		expect( cachedGreet( "Alice" )).toBe( "Hello Alice" );
		expect( greet ).toHaveBeenCalledTimes( 1 );

		vi.advanceTimersByTime( 4900 );
		expect( cachedGreet( "Alice" )).toBe( "Hello Alice" );
		expect( greet ).toHaveBeenCalledTimes( 1 );

		vi.advanceTimersByTime( 200 );
		expect( cachedGreet( "Alice" )).toBe( "Hello Alice" );
		expect( greet ).toHaveBeenCalledTimes( 2 );
	});

	it( "should use a custom key resolver when provided", () =>
	{
		const getLength = vi.fn( str => str.length );
		const cachedGetLength = memoize( getLength,
		{
			keyResolver: str => str.charAt( 0 )
		});

		expect( cachedGetLength( "apple" )).toBe( 5 );
		expect( cachedGetLength( "appricot" )).toBe( 5 );
		expect( getLength ).toHaveBeenCalledTimes( 1 );

		expect( cachedGetLength( "banana" )).toBe( 6 );
		expect( getLength ).toHaveBeenCalledTimes( 2 );
	});

	it( "should remove rejected promises from the cache", async () =>
	{
		let shouldFail = true;
		
		const fetchData = vi.fn( async () =>
		{
			if( shouldFail )
			{
				throw new Error( "Network Error" );
			}

			return "Success Data";
		});

		const cachedFetch = memoize( fetchData );

		await expect( cachedFetch()).rejects.toThrow( "Network Error" );
		expect( fetchData ).toHaveBeenCalledTimes( 1 );

		shouldFail = false;

		const result = await cachedFetch();
		expect( result ).toBe( "Success Data" );
		expect( fetchData ).toHaveBeenCalledTimes( 2 );

		const cachedResult = await cachedFetch();
		expect( cachedResult ).toBe( "Success Data" );
		expect( fetchData ).toHaveBeenCalledTimes( 2 );
	});
});
