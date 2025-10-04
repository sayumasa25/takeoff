'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import LogoAssembleAnimation from '@/components/LogoAssembleAnimation'
import HeroSection from '@/components/HeroSection'
import NewsSection from '@/components/NewsSection'
import WorksSection from '@/components/WorksSection'
import CatalogSection from '@/components/CatalogSection'
import AboutSection from '@/components/AboutSection'
import RecruitSection from '@/components/RecruitSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  const [showContent, setShowContent] = useState(false)

  const handleAnimationComplete = () => {
    setShowContent(true)
  }

  return (
    <main className="min-h-screen">
      {/* ロゴ分割アニメーション */}
      {!showContent && (
        <LogoAssembleAnimation onComplete={handleAnimationComplete} />
      )}

      {/* メインコンテンツ */}
      {showContent && (
        <>
          <Header />
          <HeroSection />
          <NewsSection />
          <WorksSection />
          <CatalogSection />
          <AboutSection />
          <RecruitSection />
          <ContactSection />
          <Footer />
        </>
      )}
    </main>
  )
}
