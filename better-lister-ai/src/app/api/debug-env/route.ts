import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const ebayToken = process.env.EBAY_ACCESS_TOKEN;

  return NextResponse.json({
    message: 'Environment Debug Endpoint',
    envVars: {
      openaiKeyConfigured: !!process.env.OPENAI_API_KEY,
      openaiKeyLength: process.env.OPENAI_API_KEY?.length || 0,
      ebayTokenConfigured: !!ebayToken,
      ebayTokenLength: ebayToken?.length || 0,
      ebayTokenStart: ebayToken?.substring(0, 20) || 'NOT_FOUND',
      ebayTokenEnd: ebayToken?.substring(ebayToken.length - 20) || 'NOT_FOUND',
      ebayTokenFull: ebayToken?.substring(0, 50) + '...' || 'NOT_FOUND',
      nextAuthUrlConfigured: !!process.env.NEXTAUTH_URL,
      nodeEnv: process.env.NODE_ENV,
      allEnvKeys: Object.keys(process.env).filter(key =>
        key.startsWith('OPENAI') ||
        key.startsWith('EBAY') ||
        key.startsWith('NEXT')
      )
    },
    timestamp: new Date().toISOString()
  });
}
