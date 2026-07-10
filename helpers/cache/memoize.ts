export default function memoize<T extends (...args: any[]) => any>(
	fn: T,
	options: MemoizeOptions<Parameters<T>> = {}
): (...args: Parameters<T>) => ReturnType<T>
{
	const { ttl, keyResolver, maxSize = 150 } = options;
	const cache = new Map<string, CacheEntry<ReturnType<T>>>;

	return function( this: any, ...args: Parameters<T>): ReturnType<T>
	{
		const now = Date.now();
		const key = keyResolver
			? keyResolver( ...args )
			: JSON.stringify( args );
		
		if( cache.has( key ))
		{
			const cached = cache.get( key ) !;

			if( ttl && now - cached.timestamp > ttl )
			{
				cache.delete( key );
			}
			else
			{
				// make it newest item
				cache.delete( key );
				cache.set( key, cached );

				return cached.value;
			}
		}

		const result = fn.apply( this, args );

		if( result instanceof Promise )
		{
			result.catch(() => cache.delete( key ));
		}

		if( cache.size >= maxSize )
		{
			const firstKey = cache.keys().next().value;

			if( firstKey !== undefined )
			{
				cache.delete( firstKey );
			}
		}

		cache.set( key,
		{
			value: result,
			timestamp: now
		});

		return result;
	}
}

interface CacheEntry<T>
{
	value: T;
	timestamp: number;
}

export interface MemoizeOptions<Args extends any[]>
{
	/* Cache life in miliseconds */
	ttl?: number;
	/* Max item number that can be live in the cache */
	maxSize?: number;
	/* Special cache key generator method */
	keyResolver?: ( ...args: Args ) => string;
}
