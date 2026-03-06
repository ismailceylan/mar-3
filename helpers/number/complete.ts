/**
 * Calculates the required padding to reach a minimum threshold.
 * 
 * This utility determines the positive difference needed to bring the `currentValue` 
 * up to the `to` level. It is particularly useful for text editors, layout 
 * spacing, or any logic requiring a minimum amount of "filler."
 * 
 * - Returns the difference if `currentValue` is less than `to`.
 * - Returns 0 if `currentValue` is equal to `to`.
 * - Returns 0 if `currentValue` exceeds `to` (no padding required).
 * 
 * @param to - The minimum desired threshold or target length.
 * @param currentValue - The current measured value or length.
 * @returns The non-negative amount needed to satisfy the minimum threshold.
 * @example
 * const gap = padding( 3, 1 ); // returns 2 (required padding to reach 3)
 */
export default function complete( to: number, currentValue: number ): number
{
    return Math.max( 0, to - currentValue );
}
