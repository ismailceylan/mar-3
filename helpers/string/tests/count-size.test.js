import { describe, it, expect } from "vitest";
import { countSide } from "..";

describe("countSide() utility", () =>
{
    describe("Standard Newline Usage", () =>
	{
        it("should count trailing newlines by default (end)", () =>
		{
            expect(countSide("end", "\n", "Hello World\n\n" )).toBe(2);
        });

        it("should count leading newlines (start)", () =>
		{
            expect(countSide("start", "\n", "\n\n\nHello World" )).toBe(3);
        });

        it("should return 0 if no newlines are present at the specified side", () =>
		{
            const text = "Hello\nWorld";

            expect(countSide("start", "\n", text)).toBe(0);
            expect(countSide("end", "\n", text)).toBe(0);
        });
    });

    describe("Custom Character Usage", () =>
	{
        it("should count spaces correctly", () =>
		{
            expect(countSide("start", " ", "   Trim me")).toBe(3);
        });

        it("should handle special regex characters by escaping them", () =>
		{
            expect(countSide("start", ".", "...Points")).toBe(3);
            expect(countSide("end", "*", "End***" )).toBe(3);
        });

        it("should count multi-character sequences", () =>
		{
            // Matches "ab" twice at the start
            expect(countSide("start", "ab", "ababcde")).toBe(2);
        });
    });

    describe("Edge Cases", () =>
	{
        it("should return 0 for an empty string", () =>
		{
            expect(countSide("start", "\n", "" )).toBe(0);
        });

        it("should return 0 if the string is just one different character", () =>
		{
            expect(countSide("start", "\n", "A" )).toBe(0);
        });

        it("should count correctly if the entire string consists of the target character", () =>
		{
            expect(countSide("start", "\n", "\n\n\n" )).toBe(3);
            expect(countSide("end", "v", "vvv" )).toBe(3);
        });
    });
});
