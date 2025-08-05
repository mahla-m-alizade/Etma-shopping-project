import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { text } = await req.json();

    // Simple fallback translation mapping for common cities
    const cityTranslations = {
      'Tehran': 'تهران',
      'Mashhad': 'مشهد',
      'Isfahan': 'اصفهان',
      'Shiraz': 'شیراز',
      'Tabriz': 'تبریز',
      'Ahvaz': 'اهواز',
      'Karaj': 'کرج',
      'Urmia': 'ارومیه',
      'Qom': 'قم',
      'Rasht': 'رشت',
      'Kerman': 'کرمان',
      'Zahedan': 'زاهدان',
      'Sanandaj': 'سنندج',
      'Bandar Abbas': 'بندرعباس',
      'Yazd': 'یزد',
      'Hamadan': 'همدان',
      'Gorgan': 'گرگان',
      'Khorramabad': 'خرم‌آباد',
      'Ardabil': 'اردبیل',
      'Bushehr': 'بوشهر'
    };

    // Check if we have a direct translation
    if (cityTranslations[text]) {
      return NextResponse.json({ translated: cityTranslations[text] });
    }

    // If no direct translation, try the external API with timeout
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout

      const res = await fetch(`https://translate.plausibility.cloud/api/v1/en/fa/${text}`, {
        headers: {
          'Content-Type': 'application/json'
        },
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!res.ok) {
        throw new Error('API error');
      }

      const data = await res.json();
      return NextResponse.json({ translated: data.translation });
    } catch (apiError) {
      console.error('Translation API failed:', apiError);
      // Return the original text if translation fails
      return NextResponse.json({ translated: text });
    }
  } catch (error) {
    console.error('Translation API failed:', error);
    return NextResponse.json({ error: 'Failed to translate' }, { status: 500 });
  }
}
