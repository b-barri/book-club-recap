import { NextRequest, NextResponse } from 'next/server';
import { generateGammaDocument } from '@/lib/gamma';
import {
  buildBookClubPrompt,
  getThemeForVibe,
  getImageStyleDescription,
  getImageSource,
  type BookClubInput
} from '@/lib/prompt-builder';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.bookTitle || !body.discussionNotes) {
      return NextResponse.json(
        { error: 'Book title and discussion notes are required' },
        { status: 400 }
      );
    }

    // Build the input for prompt generation
    const bookClubInput: BookClubInput = {
      mode: body.mode || 'bookclub',
      bookTitle: body.bookTitle,
      author: body.author || undefined,
      discussionNotes: body.discussionNotes,
      clubName: body.clubName || undefined,
      meetingDate: body.meetingDate || undefined,
      vibe: body.vibe || 'cozy',
    };

    // Generate the structured prompt
    const prompt = buildBookClubPrompt(bookClubInput);

    // Get the appropriate theme based on vibe
    const theme = getThemeForVibe(bookClubInput.vibe);

    // Get image style settings
    const imageSource = getImageSource(body.imageStyle);
    const imageStyleDescription = getImageStyleDescription(body.imageStyle);

    // Call Gamma API to generate the document
    const gammaResponse = await generateGammaDocument({
      inputText: prompt,
      format: 'document',
      textMode: 'preserve', // Preserve quotes exactly
      themeName: theme,
      numCards: 6, // Title + 5 sections
      cardSplit: 'inputTextBreaks', // Use our section breaks
      imageOptions: {
        source: imageSource as any,
        style: imageStyleDescription,
      },
    });

    // Check if generation was successful
    if (!gammaResponse.generationId) {
      throw new Error('Failed to get generation ID from Gamma');
    }

    // Poll for completion (with timeout)
    const maxAttempts = 120; // 2 minutes max (Gamma can take time to generate)
    let attempts = 0;
    let finalResponse = gammaResponse;

    while (attempts < maxAttempts && finalResponse.status !== 'completed' && finalResponse.status !== 'failed') {
      // Wait 2 seconds before checking again
      await new Promise(resolve => setTimeout(resolve, 2000));

      const { checkGenerationStatus } = await import('@/lib/gamma');
      finalResponse = await checkGenerationStatus(gammaResponse.generationId);
      attempts++;
    }

    if (finalResponse.status === 'failed') {
      throw new Error(finalResponse.error || 'Gamma generation failed');
    }

    if (finalResponse.status !== 'completed') {
      throw new Error('Generation timed out. Please try again.');
    }

    if (!finalResponse.gammaUrl) {
      throw new Error('No URL returned from Gamma');
    }

    // Return the final URL
    return NextResponse.json({
      success: true,
      url: finalResponse.gammaUrl,
      generationId: gammaResponse.generationId,
      credits: finalResponse.credits,
    });

  } catch (error) {
    console.error('Error generating book club recap:', error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
        success: false,
      },
      { status: 500 }
    );
  }
}
