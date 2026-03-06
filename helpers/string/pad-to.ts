import { complete } from "../number";
import countSide, { type Side } from "./count-side";

/**
 * Generates the required padding string (repeated characters) needed 
 * to reach a minimum threshold on the specified side of a string.
 * 
 * - *Note: This does not return the full string, only the generated padding.*
 * 
 * @param str - The target string to analyze.
 * @param side - Which side to check: 'start' (leading) or 'end' (trailing).
 * @param min - The minimum number of consecutive characters required.
 * @param char - The character to use for padding (default: "\n").
 * @returns The padding string to be added to the target string.
 */
export default function padTo( str: string, side: Side, min: number, char: string = "\n" )
{
    const currentCount = countSide( side, char, str );
    const needed = complete( min, currentCount );

    return char.repeat( needed );
}
