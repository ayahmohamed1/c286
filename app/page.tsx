import giftData from '@/lib/giftData'
import GiftClient from '@/components/GiftClient'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Happy anniversary !🎂',
  description: '',
}

export default function Home() {
  const data = giftData.yahya || giftData.aya
  return <GiftClient data={data} />
}
