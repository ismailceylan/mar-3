import { describe, it, expect } from "vitest";
import { truncateWords } from ".."; // Adjust the import path based on your file structure

describe("truncateWords", () =>
{
	it("should return the original text if it is shorter than maxLength", () =>
	{
		const text = "Hello world";
		expect(truncateWords(text, { maxLength: 50 })).toBe("Hello world");
	});

	it("should return an empty string if input is empty", () =>
	{
		expect(truncateWords("", { maxLength: 50 })).toBe("");
	});

	it("should truncate text at a word boundary and append default suffix", () =>
	{
		const text = "biliyon.net is an open wiki and community network platform";
		const result = truncateWords(text, { maxLength: 35, suffix: "..." });

		expect(result).toBe("biliyon.net is an open wiki and...");
		expect(result.length).toBeLessThanOrEqual(35);
	});

	it("should respect custom suffix and custom maxLength", () =>
	{
		const text = "Frontend development requires robust utility packages like mark-3";
		const result = truncateWords(text, { maxLength: 30, suffix: " [Read More]" });
		
		expect(result).toMatch( / \[Read More\]$/ );
		expect(result.length).toBeLessThanOrEqual(30);
	});

	it("should clean up trailing punctuation before adding the suffix", () =>
	{
		const text = "Hello world, this is a beautiful day!";
		const result = truncateWords(text, { maxLength: 16, suffix: "..." }); // "Hello world,..." -> "Hello world..."
		
		expect(result).toBe("Hello world...");
	});

	it("should fallback gracefully if maxLength is smaller than suffix length", () =>
	{
		const text = "Some long text";
		const result = truncateWords(text, { maxLength: 2, suffix: "..." });
		
		expect(result).toBe("..");
	});

	it("should handle strings with no spaces correctly", () =>
	{
		const longWord = "Supercalifragilisticexpialidocious";
		const result = truncateWords(longWord, { maxLength: 10, suffix: "..." });
		
		expect(result).toBe("Superca...");
		expect(result.length).toBe(10);
	});
});
