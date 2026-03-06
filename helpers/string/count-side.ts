/**
 * Counts the number of consecutive occurrences of a specific character 
 * at the beginning or end of a string.
 * 
 * @param side - Which side to check: 'start' (leading) or 'end' (trailing).
 * @param char - The character to count (e.g., "\n", " ", "-").
 * @param str - The target string to analyze.
 * @returns The number of consecutive occurrences found.
 */
export default function countSide( side: Side = "start", char: string = "\n", str: string )
{
	if( ! str )
	{
		return 0;
	}

	const escapedChar = char.replace( /[.*+?^${}()|[\]\\]/g, '\\$&' );
	const regex = side === "start" 
		? new RegExp( `^(${ escapedChar })*` ) 
		: new RegExp( `(${ escapedChar })*$` );

	const match = str.match( regex );

	return match
		? match[ 0 ].length / char.length
		: 0;
}

export type Side = "start" | "end";
