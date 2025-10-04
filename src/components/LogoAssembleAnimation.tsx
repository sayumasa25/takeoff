'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

interface LogoAssembleAnimationProps {
  onComplete: () => void
}

export default function LogoAssembleAnimation({ onComplete }: LogoAssembleAnimationProps) {
  const [isAnimating, setIsAnimating] = useState(true)
  const [showOverlay, setShowOverlay] = useState(true)

  useEffect(() => {
    // ロゴアニメーション完了後のタイマー
    const assembleTimer = setTimeout(() => {
      setIsAnimating(false)
    }, 1200) // 1.2秒でロゴ組み立て完了

    // オーバーレイフェードアウトのタイマー
    const fadeTimer = setTimeout(() => {
      setShowOverlay(false)
      setTimeout(() => {
        onComplete()
      }, 300) // フェードアウト完了後にコールバック実行
    }, 1700) // 1.7秒後にフェードアウト開始

    return () => {
      clearTimeout(assembleTimer)
      clearTimeout(fadeTimer)
    }
  }, [onComplete])

  if (!showOverlay) return null

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-gray-100 to-blue-50 transition-opacity duration-300 ${
        showOverlay ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="relative">
        {/* ロゴ分割アニメーション */}
        <div className={`transition-all duration-1200 ease-out ${isAnimating ? 'scale-0 rotate-180' : 'scale-100 rotate-0'}`}>
          <Image
            src="/logo.svg"
            alt="テイクオフ有限会社"
            width={200}
            height={80}
            className="w-48 h-auto"
            priority
          />
        </div>
        
        {/* 分割されたブロックのアニメーション効果 */}
        {isAnimating && (
          <>
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className={`absolute w-6 h-6 bg-brand-navy rounded-sm animate-pulse`}
                style={{
                  left: `${Math.random() * 200 - 50}px`,
                  top: `${Math.random() * 80 - 20}px`,
                  animationDelay: `${i * 0.1}s`,
                  animationDuration: '1.2s',
                }}
              />
            ))}
          </>
        )}
      </div>
      
      {/* ローディングテキスト */}
      <div className="absolute bottom-1/3 text-brand-navy font-medium text-lg animate-pulse">
        Loading...
      </div>
    </div>
  )
}
