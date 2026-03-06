import { describe, it, expect } from "vitest";
import { padTo } from "..";

describe("padTo() utility", () =>
{
    describe("Newline Padding (Default Behavior)", () =>
	{
        it("should return 2 newlines if the end of string is empty and min is 2", () =>
		{
            expect(padTo("Hello", "end", 2)).toBe("\n\n");
        });

        it("should return only 1 newline if the string already has 1 and min is 2", () =>
		{
            expect(padTo("Hello\n", "end", 2)).toBe("\n");
        });

        it("should return an empty string if the threshold is already met", () =>
		{
            expect(padTo("Hello\n\n\n", "end", 2)).toBe("");
        });
    });

    describe("Leading Padding (Start Side)", () =>
	{
        it("should provide leading padding for the start of the string", () =>
		{
            expect(padTo("\nWorld", "start", 3)).toBe("\n\n");
        });
    });

    describe("Custom Character Padding", () =>
	{
        it("should work with spaces", () =>
		{
            expect(padTo("Text", "start", 4, " ")).toBe("    ");
        });

        it("should work with special characters like dashes", () =>
		{
            expect(padTo("---Header", "start", 5, "-")).toBe("--");
        });

        it("should handle multi-character padding strings", () =>
		{
            expect(padTo("abab", "start", 4, "ab")).toBe("abab");
        });
    });

    describe("Edge Cases", () =>
	{
        it("should return the full min count if the string is empty", () =>
		{
            expect(padTo("", "end", 2, "\n")).toBe("\n\n");
        });

        it("should return empty string if min is 0 or negative", () =>
		{
            expect(padTo("Hello", "end", 0)).toBe("");
            expect(padTo("Hello", "end", -5)).toBe("");
        });

        it("should handle cases where char is not present at all", () =>
		{
            expect(padTo("Hello", "end", 2, "-")).toBe("--");
        });
    });
});
