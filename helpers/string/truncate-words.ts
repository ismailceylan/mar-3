import { trimCustom } from ".";

/**
 * Safely truncates a string to a specific length without
 * breaking words or leaving punctiations at the and.
 * 
 * It will find the closest word boundary that fits within
 * the `maxLength` limit.
 * 
 * @param text The raw input string to be truncated.
 * @param options Configuration options
 * @returns The truncated string with the suffix applied if clipped.
 */
export default function truncateWords( text: string, options: TruncateOptions = {})
{
	const { maxLength = 155, suffix = "" } = options;

	if( ! text || text.length <= maxLength )
	{
		return text || "";
	}

	const maxWordLength = maxLength - suffix.length;

	if( maxWordLength <= 0 )
	{
		return suffix.substring( 0, maxLength );
	}

	let clippedText = text.substring( 0, maxWordLength );
	const lastSpaceIndex = clippedText.lastIndexOf( " " );

	if( lastSpaceIndex !== -1 )
	{
		clippedText = clippedText.substring( 0, lastSpaceIndex );
	}

	const cleanedText = trimCustom( clippedText, " ,.:;!?-", { end: true });

	return cleanedText + suffix;
}

interface TruncateOptions
{
	/** The max character length allowed (including the suffix) */
	maxLength?: number;
	/** Custom suffix to append at the end of the truncated string */
	suffix?: string;
}
