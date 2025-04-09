// API per ottenere un contenuto specifico 
import { NextRequest, NextResponse } from 'next/server' 
import { getContent } from '@/lib/content' 
 
export async function GET(request: NextRequest, { params }: { params: { id: string } }) { 
  try { 
    const { id } = params 
    const content = await getContent(id) 
 
    if (!content) { 
      return NextResponse.json({ error: 'Contenuto non trovato' }, { status: 404 }) 
    } 
 
    return NextResponse.json(content) 
  } catch (error) { 
    console.error('Errore durante il recupero del contenuto:', error) 
    return NextResponse.json({ error: 'Errore durante il recupero del contenuto' }, { status: 500 }) 
  } 
} 
