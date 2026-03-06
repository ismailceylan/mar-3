import { describe, it, expect } from "vitest";
import { complete } from "..";

describe("complete() helper", () =>
{
    it("should return the difference when current value is less than threshold", () =>
	{
        expect(complete(2, 0)).toBe(2);
        expect(complete(2, 1)).toBe(1);
    });

    it("should return 0 when current value equals the threshold", () =>
	{
        expect(complete(2, 2)).toBe(0);
        expect(complete(0, 0)).toBe(0);
    });

    it("should return 0 when current value exceeds the threshold", () => 
	{
        expect(complete(2, 5)).toBe(0);
        expect(complete(10, 100)).toBe(0);
    });

    it("should handle negative current values correctly", () =>
	{
        expect(complete(2, -5)).toBe(7);
    });

    it("should handle negative threshold values", () =>
	{
        expect(complete(-2, -5)).toBe(3);
        expect(complete(-10, 0)).toBe(0);
    });

    it("should work with floating point numbers", () => 
	{
        expect(complete(2, 1.5)).toBe(0.5);
        expect(complete(0.8, 0.2)).toBeCloseTo(0.6);
    });

    it("should return 0 if both values are the same large numbers", () =>
	{
        expect(complete(999999, 999999)).toBe(0);
    });
});
