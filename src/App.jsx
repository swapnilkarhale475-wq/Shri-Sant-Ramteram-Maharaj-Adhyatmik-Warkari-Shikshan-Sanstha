import { HashRouter, Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import {
  BookOpen, Building2, CalendarDays, ChevronLeft, ChevronRight, GalleryHorizontal,
  HeartHandshake, Landmark, Languages, Mail, MapPin, Menu, Phone, ShieldCheck,
  Play, Users, X
} from 'lucide-react'
import './App.css'
import { supabase } from './lib/supabase'
import AdminManager from './components/AdminManager'
import institutionLogo from './assets/institution-logo.png'

const PHONE = '7798559997'
const ADDRESS = 'श्री क्षेत्र कडोळी, ता. सेनगाव, जि. हिंगोली, महाराष्ट्र.'

const content = {
  mr: {
    nav: ['मुख्यपृष्ठ', 'आमच्याबद्दल', 'शिक्षण', 'गुरुकुल', 'शिक्षक', 'गॅलरी', 'प्रवेश', 'शुल्क', 'संपर्क'],
    links: ['/', '/about', '/education', '/facilities', '/teachers', '/gallery', '/admission', '/fees', '/contact'],
    admission: 'प्रवेश चौकशी',
    explore: 'शिक्षण पहा',
    slogan: 'संस्कारयुक्त शिक्षण, आध्यात्मिक ज्ञान आणि विद्यार्थ्यांचा सर्वांगीण विकास.',
    institute: 'श्री संत रमतेराम महाराज आध्यात्मिक वारकरी शिक्षण संस्था',
    intro: 'वारकरी परंपरेला आधुनिक शालेय शिक्षण आणि आध्यात्मिक मूल्यांसह जोडणारी गुरुकुलशैलीची शिक्षण संस्था.',
  },
  en: {
    nav: ['Home', 'About', 'Education', 'Gurukul', 'Teachers', 'Gallery', 'Admission', 'Fees', 'Contact'],
    links: ['/', '/about', '/education', '/facilities', '/teachers', '/gallery', '/admission', '/fees', '/contact'],
    admission: 'Admission Enquiry',
    explore: 'Explore Education',
    slogan: 'Value-based education, spiritual knowledge and holistic development of students.',
    institute: 'Shri Sant Ramteram Maharaj Adhyatmik Warkari Shikshan Sanstha',
    intro: 'An institution connecting the Warkari tradition with modern school education and spiritual values.',
  },
}

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [pathname])
  return null
}

function Layout({ children, lang, setLang }) {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const t = content[lang]

  useEffect(() => setOpen(false), [location.pathname])

  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="announcement">
          <CalendarDays size={16} />
          <span>{lang === 'mr' ? 'प्रवेश चौकशीसाठी आमच्याशी संपर्क करा' : 'Contact us for admission enquiries'}</span>
        </div>
        <div className="container nav-wrap">
          <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
            <img className="brand-logo" src={institutionLogo} alt="" />
            <div>
              <strong>{lang === 'mr' ? 'श्री संत रमतेराम महाराज' : 'Shri Sant Ramteram Maharaj'}</strong>
              <span>{lang === 'mr' ? 'आध्यात्मिक वारकरी शिक्षण संस्था' : 'Adhyatmik Warkari Shikshan Sanstha'}</span>
            </div>
          </NavLink>
          <button
            type="button"
            className="menu-button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav className={open ? 'nav-links open' : 'nav-links'}>
            {t.nav.map((label, i) => (
              <NavLink key={t.links[i]} to={t.links[i]} className={({ isActive }) => isActive ? 'active' : ''}>
                {label}
              </NavLink>
            ))}
          </nav>
          <button
            type="button"
            className="language-button"
            onClick={() => setLang(lang === 'mr' ? 'en' : 'mr')}
          >
            <Languages size={17} /> {lang === 'mr' ? 'EN' : 'मराठी'}
          </button>
        </div>
      </header>
      <main>{children}</main>
      <Footer lang={lang} />
      <a
        className="whatsapp-float"
        href={`https://wa.me/91${PHONE}?text=${encodeURIComponent(lang === 'mr' ? 'नमस्कार, प्रवेश चौकशीसाठी संपर्क करतो आहे.' : 'Hello, I would like admission information.')}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
      >
        <Phone size={22} /> <span>WhatsApp</span>
      </a>
    </div>
  )
}

function Footer({ lang }) {
  const t = content[lang]
  const [links, setLinks] = useState([])

  useEffect(() => {
    if (!supabase) return
    supabase
      .from('social_links')
      .select('platform,url')
      .eq('is_published', true)
      .then(({ data }) => setLinks(data || []))
  }, [])

  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            <div className="brand-mark">ॐ</div>
            <strong>{t.institute}</strong>
          </div>
          <p>{ADDRESS}</p>
        </div>
        <div>
          <h3>{lang === 'mr' ? 'महत्वाचे दुवे' : 'Quick links'}</h3>
          {t.nav.slice(1, 5).map((n, i) => <NavLink key={n} to={t.links[i + 1]}>{n}</NavLink>)}
          {[
            ['/students', lang === 'mr' ? 'विद्यार्थी' : 'Students'],
            ['/events', lang === 'mr' ? 'कार्यक्रम' : 'Events'],
            ['/videos', lang === 'mr' ? 'व्हिडिओ' : 'Videos'],
            ['/notices', lang === 'mr' ? 'सूचना' : 'Notices']
          ].map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        </div>
        <div>
          <h3>{lang === 'mr' ? 'संपर्क' : 'Contact'}</h3>
          <a href={`tel:+91${PHONE}`}><Phone size={16} /> +91 {PHONE}</a>
          <a href="mailto:"><Mail size={16} /> {lang === 'mr' ? 'ईमेल अद्याप उपलब्ध नाही' : 'Email not yet provided'}</a>
        </div>
        <div>
          <h3>{lang === 'mr' ? 'सोशल मीडिया' : 'Social media'}</h3>
          {links.map(link => (
            <a key={link.platform} href={link.url} target="_blank" rel="noreferrer">
              {link.platform}
            </a>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {t.institute}</span>
        <span><ShieldCheck size={15} /> {lang === 'mr' ? 'संरक्षित संकेतस्थळ' : 'Secure website'}</span>
      </div>
    </footer>
  )
}

function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  )
}

const galleryCategories = [
  { value: 'गुरुकुल', mr: 'गुरुकुल', en: 'Gurukul' },
  { value: 'विद्यार्थी', mr: 'विद्यार्थी', en: 'Students' },
  { value: 'कीर्तन व भजन', mr: 'कीर्तन व भजन', en: 'Keertan and Bhajan' },
  { value: 'सांस्कृतिक कार्यक्रम', mr: 'सांस्कृतिक कार्यक्रम', en: 'Cultural programs' },
  { value: 'सण आणि उत्सव', mr: 'सण आणि उत्सव', en: 'Festivals' },
  { value: 'इतर उपक्रम', mr: 'इतर उपक्रम', en: 'Other activities' },
]

function getYouTubeId(value) {
  try {
    const url = new URL(value)
    const host = url.hostname.replace(/^www\./, '').toLowerCase()

    if (host === 'youtu.be') {
      return url.pathname.split('/').filter(Boolean)[0] || ''
    }

    if (!['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)) {
      return ''
    }

    return url.searchParams.get('v') ||
      url.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1] ||
      ''
  } catch {
    return ''
  }
}

function getVideoEmbedUrl(video) {
  try {
    const url = new URL(video.url)

    if (!['https:', 'http:'].includes(url.protocol)) return ''

    const host = url.hostname.replace(/^www\./, '').toLowerCase()
    const platform = String(video.platform || '').toLowerCase()

    if (
      ['youtube', 'youtube_shorts'].includes(platform) ||
      ['youtube.com', 'm.youtube.com', 'youtu.be', 'youtube-nocookie.com'].includes(host)
    ) {
      const id = getYouTubeId(url.href)
      return id
        ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=0&rel=0`
        : ''
    }

    if (['instagram.com', 'm.instagram.com'].includes(host)) {
      const post = url.pathname.match(/^\/(p|reel|tv)\/([^/]+)/)
      return post
        ? `https://www.instagram.com/${post[1]}/${encodeURIComponent(post[2])}/embed/`
        : ''
    }

    if (['facebook.com', 'm.facebook.com', 'fb.watch'].includes(host)) {
      return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url.href)}&show_text=false&autoplay=false`
    }
  } catch {
    return ''
  }

  return ''
}

function getVideoThumbnail(video) {
  if (video.thumbnail_url) return video.thumbnail_url

  const id = getYouTubeId(video.url)
  return id
    ? `https://img.youtube.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`
    : ''
}

function FloatingVideoWidget({ videos, socialLinks, lang, activeVideo, setActiveVideo }) {
  const [open, setOpen] = useState(false)
  const mr = lang === 'mr'

  const selectVideo = video => {
    setActiveVideo(video)
    setOpen(false)
  }

  return (
    <>
      <div className="video-widget">
        {open && (
          <section
            className="video-widget-panel"
            aria-label={mr ? 'व्हिडिओ आणि सोशल मीडिया' : 'Videos and social media'}
          >
            <div className="video-widget-heading">
              <strong>{mr ? 'आमचे व्हिडिओ' : 'Our videos'}</strong>
              <button
                type="button"
                className="video-widget-close"
                onClick={() => setOpen(false)}
                aria-label={mr ? 'बंद करा' : 'Close'}
              >
                <X size={18} />
              </button>
            </div>

            {videos.length ? (
              <div className="video-widget-list">
                {videos.slice(0, 8).map(video => (
                  <button
                    type="button"
                    className="video-widget-item"
                    key={video.id}
                    onClick={() => selectVideo(video)}
                  >
                    <Play size={16} />
                    <span>
                      <strong>{video.title || (mr ? 'संस्थेचा व्हिडिओ' : 'Institution video')}</strong>
                      <small>{video.platform}</small>
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="video-widget-empty">
                {mr ? 'प्रकाशित व्हिडिओ उपलब्ध नाहीत.' : 'No published videos yet.'}
              </p>
            )}

            {socialLinks.length > 0 && (
              <div className="video-widget-socials">
                {socialLinks.map(link => (
                  <a
                    key={`${link.platform}-${link.url}`}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.platform}
                  </a>
                ))}
              </div>
            )}
          </section>
        )}

        <button
          type="button"
          className="video-widget-toggle"
          onClick={() => setOpen(value => !value)}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Play size={20} />}
          <span>{mr ? 'व्हिडिओ' : 'Videos'}</span>
        </button>
      </div>

      {activeVideo && (
        <div
          className="video-player-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title || (mr ? 'व्हिडिओ प्लेयर' : 'Video player')}
        >
          <div className="video-player-dialog">
            <div className="video-player-heading">
              <strong>{activeVideo.title || (mr ? 'संस्थेचा व्हिडिओ' : 'Institution video')}</strong>
              <button
                type="button"
                className="video-widget-close"
                onClick={() => setActiveVideo(null)}
                aria-label={mr ? 'बंद करा' : 'Close'}
              >
                <X size={20} />
              </button>
            </div>

            {getVideoEmbedUrl(activeVideo) ? (
              <iframe
                src={getVideoEmbedUrl(activeVideo)}
                title={activeVideo.title || 'Institution video'}
                loading="lazy"
                allow="encrypted-media; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <div className="video-external-link">
                <p>{mr ? 'हा व्हिडिओ बाह्य संकेतस्थळावर पाहा.' : 'Open this video on its original platform.'}</p>
                <a className="btn primary" href={activeVideo.url} target="_blank" rel="noreferrer">
                  <Play size={17} /> {mr ? 'व्हिडिओ उघडा' : 'Open video'}
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

function Home({ lang }) {
  const mr = lang === 'mr'

  const [homeData, setHomeData] = useState({
    gallery: [],
    courses: [],
    facilities: [],
    teachers: [],
    students: [],
    events: [],
    videos: [],
    socialLinks: []
  })
  const [homeLoading, setHomeLoading] = useState(Boolean(supabase))
  const [homeError, setHomeError] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [activeVideo, setActiveVideo] = useState(null)
  const [slideIndex, setSlideIndex] = useState(0)
  const [failedPhotoIds, setFailedPhotoIds] = useState(() => new Set())

  useEffect(() => {
    if (!supabase) return

    let active = true

    const loadHomeData = async () => {
      const results = await Promise.all([
        supabase
          .from('gallery')
          .select('id,title,category,image_url,created_at')
          .eq('is_published', true)
          .order('created_at', { ascending: false })
          .limit(24),
        supabase
          .from('courses')
          .select('id,title_marathi,title_english,description_marathi,description_english,display_order')
          .eq('is_published', true)
          .order('display_order', { ascending: true })
          .limit(8),
        supabase
          .from('facilities')
          .select('id,title_marathi,title_english,description_marathi,description_english,display_order')
          .eq('is_published', true)
          .order('display_order', { ascending: true })
          .limit(6),
        supabase
          .from('teachers')
          .select('id,name,designation,subject,photograph_url,created_at')
          .eq('is_published', true)
          .order('created_at', { ascending: false })
          .limit(4),
        supabase
          .from('students')
          .select('id,name,category,description,photograph_url,created_at')
          .eq('is_published', true)
          .order('created_at', { ascending: false })
          .limit(4),
        supabase
          .from('events')
          .select('id,title,event_date,description,image_url,created_at')
          .eq('is_published', true)
          .order('event_date', { ascending: false })
          .limit(3),
        supabase
          .from('videos')
          .select('id,title,url,platform,category,thumbnail_url,created_at')
          .eq('is_published', true)
          .order('created_at', { ascending: false })
          .limit(8),
        supabase
          .from('social_links')
          .select('platform,url')
          .eq('is_published', true)
          .order('platform')
      ])

      if (!active) return

      const errors = results
        .filter(result => result.error)
        .map(result => result.error.message)

      setHomeError(errors.join(' '))

      setHomeData({
        gallery: results[0].data || [],
        courses: results[1].data || [],
        facilities: results[2].data || [],
        teachers: results[3].data || [],
        students: results[4].data || [],
        events: results[5].data || [],
        videos: results[6].data || [],
        socialLinks: results[7].data || []
      })

      setHomeLoading(false)
    }

    loadHomeData()

    const refreshTimer = window.setInterval(loadHomeData, 60000)

    let galleryChannel = null
    let videoChannel = null
    let socialChannel = null

    if (typeof supabase.channel === 'function') {
      galleryChannel = supabase
        .channel('homepage-gallery-live')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'gallery' }, loadHomeData)
        .subscribe()

      videoChannel = supabase
        .channel('homepage-videos-live')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'videos' }, loadHomeData)
        .subscribe()

      socialChannel = supabase
        .channel('homepage-social-live')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'social_links' }, loadHomeData)
        .subscribe()
    }

    return () => {
      active = false
      window.clearInterval(refreshTimer)

      if (galleryChannel) supabase.removeChannel(galleryChannel)
      if (videoChannel) supabase.removeChannel(videoChannel)
      if (socialChannel) supabase.removeChannel(socialChannel)
    }
  }, [])

  useEffect(() => {
    if (!selectedPhoto && !activeVideo) return

    const closeOnEscape = event => {
      if (event.key === 'Escape') {
        setSelectedPhoto(null)
        setActiveVideo(null)
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [selectedPhoto, activeVideo])

  const highlights = mr
    ? [
        ['१२ वी पर्यंत शालेय शिक्षण', '4th से 12th standard'],
        ['आध्यात्मिक अभ्यास', 'गीता, ज्ञानेश्वरी, गाथा आणि संत वाङ्मय'],
        ['वारकरी कला', 'कीर्तन, भजन, गायन आणि हार्मोनियम']
      ]
    : [
        ['School education', 'Standards 4 to 12'],
        ['Spiritual studies', 'Gita, Dnyaneshwari, Gatha and saint literature'],
        ['Warkari arts', 'Keertan, bhajan, singing and harmonium']
      ]

  const visiblePhotos = homeData.gallery
    .filter(photo => !selectedCategory || photo.category === selectedCategory)
    .filter(photo => photo.image_url && !failedPhotoIds.has(photo.id))

  const currentSlide = visiblePhotos.length
    ? visiblePhotos[slideIndex % visiblePhotos.length]
    : null

  useEffect(() => {
    if (!visiblePhotos.length) {
      setSlideIndex(0)
      return
    }

    setSlideIndex(index => index % visiblePhotos.length)
  }, [visiblePhotos.length, selectedCategory])

  useEffect(() => {
    if (visiblePhotos.length < 2) return

    const timer = window.setInterval(() => {
      setSlideIndex(index => (index + 1) % visiblePhotos.length)
    }, 4500)

    return () => window.clearInterval(timer)
  }, [visiblePhotos.length])

  const courseTitle = course => mr
    ? course.title_marathi || course.title_english
    : course.title_english || course.title_marathi

  const courseDescription = course => mr
    ? course.description_marathi || course.description_english
    : course.description_english || course.description_marathi

  const facilityTitle = facility => mr
    ? facility.title_marathi || facility.title_english
    : facility.title_english || facility.title_marathi

  const facilityDescription = facility => mr
    ? facility.description_marathi || facility.description_english
    : facility.description_english || facility.description_marathi

  return (
    <>
      <section className="hero-section">
        <div className="hero-pattern" />

        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              {mr ? 'कडोळी • हिंगोली • महाराष्ट्र' : 'Kadoli • Hingoli • Maharashtra'}
            </span>
            <h1>
              {mr
                ? <>वारकरी संस्कृतीतून<br /><em>सुजाण भविष्य</em></>
                : <>A thoughtful future<br /><em>rooted in Warkari tradition</em></>}
            </h1>
            <p>{content[lang].slogan}</p>
            <div className="hero-actions">
              <NavLink className="btn primary" to="/admission">
                {content[lang].admission}
                <ChevronRight size={18} />
              </NavLink>
              <NavLink className="btn outline" to="/education">
                {content[lang].explore}
              </NavLink>
            </div>
          </div>

          <div className="hero-visual">
            <button
              type="button"
              className="hero-institution-image"
              onClick={() => setSelectedPhoto({ image_url: institutionLogo })}
              aria-label={mr ? 'संस्थेचा लोगो मोठा करून पाहा' : 'View the institution logo larger'}
            >
              <img
                src={institutionLogo}
                alt={content[lang].institute}
                fetchPriority="high"
              />
            </button>
          </div>
        </div>
      </section>

      <section className="section home-intro">
        <div className="container home-intro-inner">
          <span className="eyebrow">{mr ? 'आमची ओळख' : 'Who we are'}</span>
          <h2>{content[lang].institute}</h2>
          <p>{content[lang].intro}</p>
          <NavLink className="text-link" to="/about">
            {mr ? 'संस्थेबद्दल अधिक जाणून घ्या' : 'Learn more about the institution'}
            <ChevronRight size={16} />
          </NavLink>
        </div>
      </section>

      <section className="section home-gallery-section">
        <div className="container">
          <div className="section-heading-row">
            <div className="section-heading">
              <span className="eyebrow">
                {mr ? 'गुरुकुलाचे क्षण' : 'Life at the Gurukul'}
              </span>
              <h2>{mr ? 'आमची छायाचित्रे' : 'Gurukul photo gallery'}</h2>
            </div>

            <NavLink className="btn outline" to="/gallery">
              {mr ? 'सर्व छायाचित्रे पाहा' : 'View all photos'}
              <ChevronRight size={17} />
            </NavLink>
          </div>

          <div
            className="gallery-filters"
            role="group"
            aria-label={mr ? 'छायाचित्र प्रवर्ग निवडा' : 'Filter photos by category'}
          >
            <button
              type="button"
              className={!selectedCategory ? 'filter-chip active' : 'filter-chip'}
              aria-pressed={!selectedCategory}
              onClick={() => setSelectedCategory('')}
            >
              {mr ? 'सर्व' : 'All'}
            </button>

            {galleryCategories.map(category => (
              <button
                type="button"
                className={selectedCategory === category.value ? 'filter-chip active' : 'filter-chip'}
                aria-pressed={selectedCategory === category.value}
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
              >
                {mr ? category.mr : category.en}
              </button>
            ))}
          </div>

          {currentSlide ? (
            <div
              className="home-gallery-slideshow"
              role="region"
              aria-roledescription="carousel"
              aria-label={mr
                ? 'प्रकाशित संस्थेच्या छायाचित्रांची स्लाइडशो'
                : 'Published institution photo slideshow'}
            >
              <div className="home-gallery-slide" key={currentSlide.id}>
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(currentSlide)}
                  aria-label={
                    currentSlide.title ||
                    currentSlide.category ||
                    (mr ? 'छायाचित्र मोठे करून पाहा' : 'View photo larger')
                  }
                >
                  <img
                    src={currentSlide.image_url}
                    alt={
                      currentSlide.title ||
                      currentSlide.category ||
                      content[lang].institute
                    }
                    onError={() => setFailedPhotoIds(ids =>
                      new Set([...ids, currentSlide.id])
                    )}
                  />
                </button>

                {(currentSlide.title || currentSlide.category) && (
                  <div className="home-gallery-slide-caption">
                    {currentSlide.title || currentSlide.category}
                  </div>
                )}
              </div>

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    className="home-gallery-arrow previous"
                    onClick={() => setSlideIndex(index =>
                      (index - 1 + visiblePhotos.length) % visiblePhotos.length
                    )}
                    aria-label={mr ? 'मागील छायाचित्र' : 'Previous photo'}
                  >
                    <ChevronLeft size={24} />
                  </button>

                  <button
                    type="button"
                    className="home-gallery-arrow next"
                    onClick={() => setSlideIndex(index =>
                      (index + 1) % visiblePhotos.length
                    )}
                    aria-label={mr ? 'पुढील छायाचित्र' : 'Next photo'}
                  >
                    <ChevronRight size={24} />
                  </button>

                  <div
                    className="home-gallery-dots"
                    role="tablist"
                    aria-label={mr ? 'छायाचित्र निवडा' : 'Choose photo'}
                  >
                    {visiblePhotos.map((photo, index) => (
                      <button
                        type="button"
                        key={photo.id}
                        className={index === slideIndex % visiblePhotos.length ? 'active' : ''}
                        onClick={() => setSlideIndex(index)}
                        aria-label={`${mr ? 'छायाचित्र' : 'Photo'} ${index + 1}`}
                        aria-selected={index === slideIndex % visiblePhotos.length}
                        role="tab"
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="home-empty-state">
              <GalleryHorizontal size={34} />
              <p>
                {homeLoading
                  ? (mr ? 'छायाचित्रे लोड होत आहेत…' : 'Loading photos…')
                  : selectedCategory
                    ? (mr
                        ? 'या प्रवर्गात प्रकाशित छायाचित्रे उपलब्ध नाहीत.'
                        : 'No published photos in this category yet.')
                    : (mr
                        ? 'प्रकाशित छायाचित्रे लवकरच येथे दिसतील.'
                        : 'Published photos will appear here once added by the institution.')
                }
              </p>
            </div>
          )}

          {homeError && (
            <p className="home-data-error" role="status">
              {mr ? 'काही माहिती लोड झाली नाही:' : 'Some homepage information failed to load:'}
              {' '}
              {homeError}
            </p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading centered">
            <span className="eyebrow">
              {mr ? 'शिक्षणातील वैशिष्ट्ये' : 'Educational highlights'}
            </span>
            <h2>{mr ? 'ज्ञान, संस्कार आणि कला' : 'Knowledge, values and arts'}</h2>
          </div>

          <div className="highlight-grid">
            {highlights.map((highlight, i) => (
              <article className="highlight-card" key={highlight[0]}>
                <div className="icon-box">
                  {i === 0 ? <BookOpen /> : i === 1 ? <Landmark /> : <HeartHandshake />}
                </div>
                <h3>{highlight[0]}</h3>
                <p>{highlight[1]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="container split-section">
          <div>
            <span className="eyebrow">
              {mr ? 'गुरुकुल जीवन' : 'Gurukul life'}
            </span>
            <h2>
              {mr
                ? 'गुरुकुलातील उपक्रम आणि सुविधा'
                : 'Gurukul activities and facilities'}
            </h2>
            <p>
              {mr
                ? 'संस्थेने सार्वजनिक म्हणून प्रकाशित केलेल्या सुविधांची माहिती येथे पाहा.'
                : 'Explore facilities the institution has approved for public display.'}
            </p>
            <NavLink className="text-link" to="/facilities">
              {mr ? 'सर्व सुविधा पाहा' : 'View all facilities'}
              <ChevronRight size={16} />
            </NavLink>
          </div>

          <div className="feature-list">
            {homeData.facilities.length
              ? homeData.facilities.map(facility => (
                  <div key={facility.id}>
                    <ShieldCheck size={18} />
                    <span>
                      <strong>{facilityTitle(facility)}</strong>
                      {facilityDescription(facility) && (
                        <small>{facilityDescription(facility)}</small>
                      )}
                    </span>
                  </div>
                ))
              : (
                  <p className="home-section-note">
                    {homeLoading
                      ? (mr ? 'सुविधा लोड होत आहेत…' : 'Loading facilities…')
                      : (mr
                          ? 'प्रकाशित सुविधांची माहिती उपलब्ध नाही.'
                          : 'No published facilities yet.')}
                  </p>
                )}
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="container">
          <div className="section-heading-row">
            <div className="section-heading">
              <span className="eyebrow">{mr ? 'अभ्यासक्रम' : 'Learning'}</span>
              <h2>{mr ? 'कार्यक्रम आणि अभ्यासक्रम' : 'Programs and courses'}</h2>
            </div>
            <NavLink className="text-link" to="/education">
              {mr ? 'सर्व अभ्यासक्रम' : 'All programs'}
              <ChevronRight size={16} />
            </NavLink>
          </div>

          {homeData.courses.length ? (
            <div className="home-course-grid">
              {homeData.courses.map((course, index) => (
                <article key={course.id}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{courseTitle(course)}</h3>
                  {courseDescription(course) && (
                    <p>{courseDescription(course)}</p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <p className="home-section-note">
              {homeLoading
                ? (mr ? 'अभ्यासक्रम लोड होत आहेत…' : 'Loading courses…')
                : (mr
                    ? 'अभ्यासक्रमाची माहिती लवकरच उपलब्ध होईल.'
                    : 'Published course information will appear here.')}
            </p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="home-profile-sections">
            <div>
              <div className="section-heading-row">
                <div className="section-heading">
                  <span className="eyebrow">{mr ? 'मार्गदर्शक' : 'Our guides'}</span>
                  <h2>{mr ? 'शिक्षक' : 'Teachers'}</h2>
                </div>
                <NavLink className="text-link" to="/teachers">
                  {mr ? 'सर्व शिक्षक' : 'All teachers'}
                  <ChevronRight size={16} />
                </NavLink>
              </div>

              {homeData.teachers.length ? (
                <div className="home-people-grid">
                  {homeData.teachers.slice(0, 3).map(teacher => (
                    <article className="home-person-card" key={teacher.id}>
                      {teacher.photograph_url && (
                        <img
                          src={teacher.photograph_url}
                          alt={teacher.name}
                          loading="lazy"
                        />
                      )}
                      <h3>{teacher.name}</h3>
                      {teacher.designation && <p>{teacher.designation}</p>}
                      {teacher.subject && <small>{teacher.subject}</small>}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="home-section-note">
                  {homeLoading
                    ? (mr ? 'शिक्षकांची माहिती लोड होत आहे…' : 'Loading teachers…')
                    : (mr
                        ? 'प्रकाशित शिक्षकांची माहिती उपलब्ध नाही.'
                        : 'No published teacher profiles yet.')}
                </p>
              )}
            </div>

            <div>
              <div className="section-heading-row">
                <div className="section-heading">
                  <span className="eyebrow">{mr ? 'विद्यार्थी जीवन' : 'Student life'}</span>
                  <h2>{mr ? 'विद्यार्थी' : 'Students'}</h2>
                </div>
                <NavLink className="text-link" to="/students">
                  {mr ? 'सर्व विद्यार्थी' : 'All students'}
                  <ChevronRight size={16} />
                </NavLink>
              </div>

              {homeData.students.length ? (
                <div className="home-people-grid">
                  {homeData.students.slice(0, 3).map(student => (
                    <article className="home-person-card" key={student.id}>
                      {student.photograph_url && (
                        <img
                          src={student.photograph_url}
                          alt={student.name}
                          loading="lazy"
                        />
                      )}
                      <h3>{student.name}</h3>
                      {student.category && <small>{student.category}</small>}
                      {student.description && <p>{student.description}</p>}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="home-section-note">
                  {homeLoading
                    ? (mr ? 'विद्यार्थ्यांची माहिती लोड होत आहे…' : 'Loading students…')
                    : (mr
                        ? 'प्रकाशित विद्यार्थ्यांची माहिती उपलब्ध नाही.'
                        : 'No published student profiles yet.')}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="container">
          <div className="section-heading-row">
            <div className="section-heading">
              <span className="eyebrow">
                {mr ? 'संस्थेतील उपक्रम' : 'Around the institution'}
              </span>
              <h2>{mr ? 'अलीकडील कार्यक्रम' : 'Recent events and activities'}</h2>
            </div>
            <NavLink className="text-link" to="/events">
              {mr ? 'सर्व कार्यक्रम' : 'All events'}
              <ChevronRight size={16} />
            </NavLink>
          </div>

          {homeData.events.length ? (
            <div className="home-event-grid">
              {homeData.events.map(event => (
                <article className="home-event-card" key={event.id}>
                  {event.image_url && (
                    <img src={event.image_url} alt={event.title} loading="lazy" />
                  )}
                  <div>
                    <small>{event.event_date}</small>
                    <h3>{event.title}</h3>
                    {event.description && <p>{event.description}</p>}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="home-section-note">
              {homeLoading
                ? (mr ? 'कार्यक्रम लोड होत आहेत…' : 'Loading events…')
                : (mr
                    ? 'प्रकाशित कार्यक्रम उपलब्ध नाहीत.'
                    : 'No published events yet.')}
            </p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading-row">
            <div className="section-heading">
              <span className="eyebrow">{mr ? 'आमचे व्हिडिओ' : 'Our videos'}</span>
              <h2>{mr ? 'व्हिडिओ आणि सोशल मीडिया' : 'Latest videos and social media'}</h2>
            </div>
            <NavLink className="text-link" to="/videos">
              {mr ? 'सर्व व्हिडिओ' : 'All videos'}
              <ChevronRight size={16} />
            </NavLink>
          </div>

          {homeData.videos.length ? (
            <div className="home-video-grid">
              {homeData.videos.slice(0, 3).map(video => (
                <button
                  type="button"
                  className="home-video-card"
                  key={video.id}
                  onClick={() => setActiveVideo(video)}
                >
                  {getVideoThumbnail(video)
                    ? (
                        <img
                          src={getVideoThumbnail(video)}
                          alt=""
                          loading="lazy"
                        />
                      )
                    : (
                        <span className="home-video-placeholder">
                          <Play size={28} />
                        </span>
                      )
                  }
                  <span className="home-video-caption">
                    <small>{video.platform}</small>
                    <strong>
                      {video.title ||
                        (mr ? 'संस्थेचा व्हिडिओ' : 'Institution video')}
                    </strong>
                    <span>
                      <Play size={15} />
                      {mr ? 'पाहा' : 'Watch'}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="home-section-note">
              {homeLoading
                ? (mr ? 'व्हिडिओ लोड होत आहेत…' : 'Loading videos…')
                : (mr
                    ? 'प्रकाशित व्हिडिओ उपलब्ध नाहीत.'
                    : 'No published videos yet.')}
            </p>
          )}

          {homeData.socialLinks.length > 0 && (
            <div className="home-social-links">
              <strong>{mr ? 'आम्हाला येथे भेटा' : 'Find us on'}</strong>
              {homeData.socialLinks.map(link => (
                <a
                  key={`${link.platform}-${link.url}`}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.platform}
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section home-contact-section">
        <div className="container home-contact">
          <div>
            <span className="eyebrow">
              {mr ? 'संपर्क आणि ठिकाण' : 'Contact and location'}
            </span>
            <h2>
              {mr
                ? 'आम्हाला भेट द्या किंवा संपर्क करा'
                : 'Visit us or get in touch'}
            </h2>
            <p><MapPin size={19} />{ADDRESS}</p>
            <p>
              <Phone size={19} />
              <a href={`tel:+91${PHONE}`}>+91 {PHONE}</a>
            </p>
          </div>

          <div className="home-contact-actions">
            <a className="btn primary" href={`tel:+91${PHONE}`}>
              <Phone size={17} />
              {mr ? 'आता कॉल करा' : 'Call now'}
            </a>
            <NavLink className="btn outline" to="/contact">
              {mr ? 'संपर्क माहिती' : 'Contact details'}
              <ChevronRight size={17} />
            </NavLink>
            <a
              className="text-link"
              href="https://www.google.com/maps/search/?api=1&query=%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A5%80%20%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A5%87%E0%A4%A4%E0%A5%8D%E0%A4%B0%20%E0%A4%95%E0%A4%BE%E0%A4%A1%E0%A5%8B%E0%A4%B3%E0%A5%80%20%E0%A4%B8%E0%A5%87%E0%A4%A8%E0%A4%97%E0%A4%BE%E0%A4%B5%20%E0%A4%B9%E0%A4%BF%E0%A4%82%E0%A4%97%E0%A5%8B%E0%A4%B2%E0%A5%80"
              target="_blank"
              rel="noreferrer"
            >
              {mr ? 'Google Maps मध्ये पाहा' : 'View on Google Maps'}
              <ChevronRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {selectedPhoto && (
        <div
          className="image-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={
            selectedPhoto.title ||
            (mr ? 'छायाचित्र पूर्वावलोकन' : 'Photo preview')
          }
        >
          <button
            type="button"
            className="media-modal-close"
            onClick={() => setSelectedPhoto(null)}
            aria-label={mr ? 'बंद करा' : 'Close'}
          >
            <X size={24} />
          </button>
          <img
            src={selectedPhoto.image_url}
            alt={
              selectedPhoto.title ||
              selectedPhoto.category ||
              content[lang].institute
            }
          />
          {(selectedPhoto.title || selectedPhoto.category) && (
            <p>{selectedPhoto.title || selectedPhoto.category}</p>
          )}
        </div>
      )}

      <FloatingVideoWidget
        videos={homeData.videos}
        socialLinks={homeData.socialLinks}
        lang={lang}
        activeVideo={activeVideo}
        setActiveVideo={setActiveVideo}
      />
    </>
  )
}

function About({ lang }) {
  const mr = lang === 'mr'

  return (
    <>
      <PageHero
        eyebrow={mr ? 'संस्थेची ओळख' : 'About the institution'}
        title={mr ? 'परंपरेशी नाते, शिक्षणाकडे प्रगती' : 'Tradition with a path to progress'}
        subtitle={mr
          ? 'श्री क्षेत्र कडोळी, ता. सेनगाव, जि. हिंगोली, महाराष्ट्र'
          : 'Kadoli, Sengao Taluka, Hingoli District, Maharashtra'}
      />
      <section className="section">
        <div className="container prose">
          <h2>{mr ? 'संस्थेची ओळख' : 'Institution overview'}</h2>
          <p>{content[lang].intro}</p>

          <div className="info-grid">
            <article>
              <Landmark />
              <h3>{mr ? 'वारकरी संप्रदाय' : 'Warkari tradition'}</h3>
              <p>
                {mr
                  ? 'भक्ती, साधना, सेवा आणि अध्यात्मावर आधारित मूल्यशिक्षण.'
                  : 'Education based on devotion, practice, service and spiritual values.'}
              </p>
            </article>

            <article>
              <Users />
              <h3>{mr ? 'सर्वांगीण विकास' : 'Holistic development'}</h3>
              <p>
                {mr
                  ? 'शालेय शिक्षणासोबत सांस्कृतिक आणि आध्यात्मिक उपक्रम.'
                  : 'School education together with cultural and spiritual activities.'}
              </p>
            </article>

            <article>
              <ShieldCheck />
              <h3>{mr ? 'विश्वासार्ह माहिती' : 'Verified information'}</h3>
              <p>
                {mr
                  ? 'संस्थापक व संस्थेने प्रमाणित केलेली माहितीच प्रकाशित करा.'
                  : 'Only information verified by the institution and founder will be published.'}
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}

const coursesMr = [
  'श्रीमद्भगवद्गीता',
  'कीर्तन',
  'प्रवचन',
  'हार्मोनियम',
  'गायन',
  'तबला',
  'ज्ञानेश्वरी',
  'गाथा',
  'विचारसागर',
  'वारकरी भजन',
  'चाली',
  'रामायण',
  'भागवत',
  'संत वाङ्मय'
]

const coursesEn = [
  'Bhagavad Gita',
  'Keertan',
  'Pravachan',
  'Harmonium',
  'Vocal music',
  'Tabla',
  'Dnyaneshwari',
  'Gatha',
  'Vicharasagar',
  'Warkari bhajan',
  'Abhang and chaali',
  'Ramayana',
  'Bhagavata',
  'Saint literature'
]

function Education({ lang }) {
  const mr = lang === 'mr'
  const courses = mr ? coursesMr : coursesEn

  return (
    <>
      <PageHero
        eyebrow={mr ? 'शैक्षणिक उपक्रम' : 'Education and courses'}
        title={mr ? 'शालेय आणि आध्यात्मिक शिक्षण' : 'School and spiritual education'}
      />
      <section className="section">
        <div className="container">
          <div className="course-banner">
            <BookOpen />
            <div>
              <h2>{mr ? 'शालेय शिक्षण' : 'School education'}</h2>
              <p>
                {mr
                  ? 'चौथी ते बारावी इयत्तांतील शालेय शिक्षण'
                  : 'School education from standard 4 through standard 12'}
              </p>
            </div>
          </div>

          <div className="course-grid">
            {courses.map((course, i) => (
              <article key={course}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <h3>{course}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function Facilities({ lang }) {
  const mr = lang === 'mr'

  const items = mr
    ? [
        'विद्यार्थ्यांसाठी निवास व्यवस्था',
        'सात्त्विक आणि पौष्टिक भोजन',
        'नाश्ता आणि दूध',
        'RO शुद्ध पाणी',
        'गरम पाण्याची सुविधा',
        'सुरक्षित निवास',
        'CCTV निगराणी',
        'विद्यार्थ्यांच्या बौद्धिक विकासासाठी उपक्रम'
      ]
    : [
        'Student residential facilities',
        'Satvik and nutritious meals',
        'Breakfast and milk',
        'RO purified water',
        'Hot water facility',
        'Safe accommodation',
        'CCTV monitoring',
        'Activities for intellectual development'
      ]

  return (
    <>
      <PageHero
        eyebrow={mr ? 'गुरुकुल सुविधा' : 'Gurukul facilities'}
        title={mr ? 'सुरक्षित आणि पोषक वातावरण' : 'A safe and nurturing environment'}
        subtitle={mr
          ? 'खालील सुविधा संस्थेने नोंदविल्याप्रमाणे प्रशासनाद्वारे पडताळणी करण्यासाठी सूचीबद्ध आहेत'
          : 'The following are listed for verification by the institution administration'}
      />
      <section className="section">
        <div className="container">
          <div className="facility-grid">
            {items.map(item => (
              <article key={item}>
                <div className="icon-box"><Building2 /></div>
                <h3>{item}</h3>
                <p>
                  {mr
                    ? 'स्थळावरील सत्यापनानंतर अधिकृत स्थिती प्रकाशित केली जाईल.'
                    : 'Official status will be published after on-site verification.'}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function Teachers({ lang }) {
  const [rows, setRows] = useState([])

  useEffect(() => {
    if (supabase) {
      supabase
        .from('teachers')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false })
        .then(({ data }) => setRows(data || []))
    }
  }, [])

  return (
    <>
      <PageHero
        eyebrow={lang === 'mr' ? 'आमचे मार्गदर्शक' : 'Our teachers'}
        title={lang === 'mr' ? 'शिक्षक आणि मार्गदर्शक' : 'Teachers and guides'}
      />
      <section className="section">
        <div className="container">
          {rows.length ? (
            <div className="profile-grid">
              {rows.map(row => (
                <article className="profile-card" key={row.id}>
                  {row.photograph_url && (
                    <img src={row.photograph_url} alt={row.name} loading="lazy" />
                  )}
                  <h3>{row.name}</h3>
                  {row.designation && <p>{row.designation}</p>}
                  {row.subject && <small>{row.subject}</small>}
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Users />
              <h2>
                {lang === 'mr'
                  ? 'शिक्षकांची माहिती उपलब्ध नाही'
                  : 'Teacher profiles are not available yet'}
              </h2>
              <p>
                {lang === 'mr'
                  ? 'पद, विषय आणि अनुमतीनंतरच माहिती प्रदर्शित केली जाईल.'
                  : 'Profiles will be published with approved names, designations and subjects.'}
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

function Gallery({ lang }) {
  const [rows, setRows] = useState([])

  useEffect(() => {
    if (supabase) {
      supabase
        .from('gallery')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false })
        .then(({ data }) => setRows(data || []))
    }
  }, [])

  return (
    <>
      <PageHero
        eyebrow={lang === 'mr' ? 'क्षणांची नोंद' : 'Photo gallery'}
        title={lang === 'mr'
          ? 'गुरुकुल जीवनाचे छायाचित्र'
          : 'Photographs of Gurukul life'}
      />
      <section className="section">
        <div className="container">
          {rows.length ? (
            <div className="gallery-grid">
              {rows.map(row => (
                <article key={row.id}>
                  <img
                    src={row.image_url}
                    alt={row.title || row.category}
                    loading="lazy"
                  />
                  {row.title && <h3>{row.title}</h3>}
                  <small>{row.category}</small>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <GalleryHorizontal />
              <h2>
                {lang === 'mr'
                  ? 'अधिकृत छायाचित्र अद्याप उपलब्ध नाहीत'
                  : 'Verified photographs are not available yet'}
              </h2>
              <p>
                {lang === 'mr'
                  ? 'अधिसूचित संस्थेची छायाचित्र मिळाल्यावर गॅलरी अपडेट केली जाईल.'
                  : 'The gallery will be updated with photographs provided and approved by the institution.'}
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

function Students({ lang }) {
  const [rows, setRows] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    if (supabase) {
      supabase
        .from('students')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false })
        .then(({ data, error: queryError }) => {
          if (queryError) setError(queryError.message)
          else setRows(data || [])
        })
    }
  }, [])

  return (
    <>
      <PageHero
        eyebrow={lang === 'mr' ? 'आमचे विद्यार्थी' : 'Our students'}
        title={lang === 'mr' ? 'विद्यार्थी परिचय' : 'Student profiles'}
      />
      <section className="section">
        <div className="container">
          {error ? (
            <div className="form-status error" role="alert">{error}</div>
          ) : rows.length ? (
            <div className="profile-grid">
              {rows.map(row => (
                <article className="profile-card" key={row.id}>
                  {row.photograph_url && (
                    <img src={row.photograph_url} alt={row.name} loading="lazy" />
                  )}
                  <h3>{row.name}</h3>
                  {row.category && <small>{row.category}</small>}
                  {row.description && <p>{row.description}</p>}
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Users />
              <h2>
                {lang === 'mr'
                  ? 'विद्यार्थ्यांची माहिती उपलब्ध नाही'
                  : 'Student profiles are not available yet'}
              </h2>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

function Events({ lang }) {
  const [rows, setRows] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    if (supabase) {
      supabase
        .from('events')
        .select('*')
        .eq('is_published', true)
        .order('event_date', { ascending: false })
        .then(({ data, error: queryError }) => {
          if (queryError) setError(queryError.message)
          else setRows(data || [])
        })
    }
  }, [])

  return (
    <>
      <PageHero
        eyebrow={lang === 'mr' ? 'संस्थेतील उपक्रम' : 'Institution activities'}
        title={lang === 'mr' ? 'कार्यक्रम' : 'Events'}
      />
      <section className="section">
        <div className="container">
          {error ? (
            <div className="form-status error" role="alert">{error}</div>
          ) : rows.length ? (
            <div className="profile-grid">
              {rows.map(row => (
                <article className="profile-card" key={row.id}>
                  {row.image_url && (
                    <img src={row.image_url} alt={row.title} loading="lazy" />
                  )}
                  <h3>{row.title}</h3>
                  {row.event_date && <small>{row.event_date}</small>}
                  {row.description && <p>{row.description}</p>}
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <CalendarDays />
              <h2>
                {lang === 'mr'
                  ? 'कार्यक्रमांची माहिती उपलब्ध नाही'
                  : 'No events are available yet'}
              </h2>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

function Videos({ lang }) {
  const [rows, setRows] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    if (supabase) {
      supabase
        .from('videos')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false })
        .then(({ data, error: queryError }) => {
          if (queryError) setError(queryError.message)
          else setRows(data || [])
        })
    }
  }, [])

  return (
    <>
      <PageHero
        eyebrow={lang === 'mr' ? 'संस्थेचे व्हिडिओ' : 'Institution videos'}
        title={lang === 'mr' ? 'व्हिडिओ आणि रील्स' : 'Videos and reels'}
      />
      <section className="section">
        <div className="container">
          {error ? (
            <div className="form-status error" role="alert">{error}</div>
          ) : rows.length ? (
            <div className="gallery-grid">
              {rows.map(row => (
                <article key={row.id}>
                  {row.thumbnail_url
                    ? <img src={row.thumbnail_url} alt={row.title} loading="lazy" />
                    : <div className="short-placeholder">Video</div>}
                  <h3>{row.title}</h3>
                  <small>{row.category}</small>
                  <a
                    className="text-link"
                    href={row.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {lang === 'mr' ? 'व्हिडिओ उघडा' : 'Open Video'}
                    <ChevronRight size={16} />
                  </a>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <CalendarDays />
              <h2>
                {lang === 'mr'
                  ? 'व्हिडिओ उपलब्ध नाहीत'
                  : 'No videos are available yet'}
              </h2>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

function Notices({ lang }) {
  const [rows, setRows] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    if (supabase) {
      supabase
        .from('notices')
        .select('*')
        .eq('is_published', true)
        .order('published_at', { ascending: false })
        .then(({ data, error: queryError }) => {
          if (queryError) setError(queryError.message)
          else setRows(data || [])
        })
    }
  }, [])

  return (
    <>
      <PageHero
        eyebrow={lang === 'mr' ? 'महत्वाच्या सूचना' : 'Important notices'}
        title={lang === 'mr' ? 'सूचना फलक' : 'Notice board'}
      />
      <section className="section">
        <div className="container">
          {error ? (
            <div className="form-status error" role="alert">{error}</div>
          ) : rows.length ? (
            <div className="notice-list">
              {rows.map(row => (
                <article key={row.id}>
                  <h2>{lang === 'mr' ? row.title : row.title_english || row.title}</h2>
                  {(lang === 'mr'
                    ? row.body
                    : row.body_english || row.body) && (
                    <p>
                      {lang === 'mr'
                        ? row.body
                        : row.body_english || row.body}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <CalendarDays />
              <h2>
                {lang === 'mr'
                  ? 'सूचना उपलब्ध नाहीत'
                  : 'No notices are available yet'}
              </h2>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

function Admission({ lang }) {
  const mr = lang === 'mr'

  return (
    <>
      <PageHero
        eyebrow={mr ? 'प्रवेश माहिती' : 'Admission information'}
        title={mr ? 'ऑफलाइन प्रवेश चौकशी' : 'Offline admission enquiry'}
        subtitle={mr
          ? 'प्रवेश संस्थेशी प्रत्यक्ष किंवा फोनद्वारे करा'
          : 'Admission is handled directly with the institution'}
      />
      <section className="section">
        <div className="container form-layout">
          <div className="info-card">
            <h2>{mr ? 'प्रवेश प्रक्रिया' : 'Admission process'}</h2>
            <ol>
              <li>{mr
                ? 'शाळेशी प्रत्यक्ष भेट घ्या किंवा फोन करा'
                : 'Visit the institution or call directly'}</li>
              <li>{mr
                ? 'उपलब्ध इयत्ता आणि प्रवेश वेळ संस्थेकडून पडताळून घ्या'
                : 'Confirm available classes and timing with the institution'}</li>
              <li>{mr
                ? 'आवश्यक कागदपत्रांची यादी संस्थेकडून घ्या'
                : 'Get the required document list from the institution'}</li>
              <li>{mr
                ? 'संस्थेच्या अधिकृत निर्देशांनुसार प्रवेश पूर्ण करा'
                : 'Complete admission according to institutional instructions'}</li>
            </ol>
            <div className="notice-box">
              {mr
                ? 'ही वेबसाइट ऑनलाईन प्रवेश किंवा ऑनलाईन शुल्क स्वीकारत नाही.'
                : 'This website does not accept online admission or online payments.'}
            </div>
          </div>

          <div className="form-card">
            <h2>{mr ? 'संपर्क करा' : 'Contact the institution'}</h2>
            <p>{ADDRESS}</p>
            <p><Phone size={18} /> +91 {PHONE}</p>
            <div className="contact-actions">
              <a className="btn primary" href={`tel:+91${PHONE}`}>
                <Phone size={18} />
                {mr ? 'आता कॉल करा' : 'Call now'}
              </a>
              <a
                className="btn outline"
                href={`https://wa.me/91${PHONE}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function Fees({ lang }) {
  const mr = lang === 'mr'

  return (
    <>
      <PageHero
        eyebrow={mr ? 'शुल्क माहिती' : 'Fee information'}
        title={mr ? 'वार्षिक शुल्क' : 'Annual fee'}
      />
      <section className="section">
        <div className="container">
          <div className="fee-card">
            <span>{mr ? 'वार्षिक शुल्क' : 'Annual fee'}</span>
            <strong>₹25,000</strong>
            <div className="installments">
              <article>
                <small>{mr ? 'पहिली हप्त्याची रक्कम' : 'First installment'}</small>
                <b>₹15,000</b>
              </article>
              <article>
                <small>{mr ? 'दिवाळीनंतर दुसरी रक्कम' : 'Second installment after Diwali'}</small>
                <b>₹10,000</b>
              </article>
            </div>
            <p>
              {mr
                ? 'भरणा पद्धत: ऑफलाइन. संस्थेशी प्रत्यक्ष संपर्क करून शुल्कासंबंधी माहिती घ्या.'
                : 'Payment method: Offline. Contact the institution directly for fee-related information.'}
            </p>
            <a
              className="btn outline"
              href={`https://wa.me/91${PHONE}`}
              target="_blank"
              rel="noreferrer"
            >
              {mr ? 'शुल्क चौकशी' : 'Ask about fees'}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

function Contact({ lang }) {
  const mr = lang === 'mr'

  return (
    <>
      <PageHero
        eyebrow={mr ? 'संपर्क साधा' : 'Contact us'}
        title={mr ? 'संस्थेशी संपर्क' : 'Get in touch'}
      />
      <section className="section">
        <div className="container form-layout">
          <div className="info-card">
            <h2>{content[lang].institute}</h2>
            <p><MapPin /> {ADDRESS}</p>
            <p><Phone /> +91 {PHONE}</p>

            <div className="contact-actions">
              <a className="btn primary" href={`tel:+91${PHONE}`}>
                <Phone size={18} />
                {mr ? 'आता कॉल करा' : 'Call now'}
              </a>
              <a
                className="btn outline"
                href={`https://wa.me/91${PHONE}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </div>

            <a
              className="maps-link"
              href="https://www.google.com/maps/search/?api=1&query=%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A5%80%20%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A5%87%E0%A4%A4%E0%A5%8D%E0%A4%B0%20%E0%A4%95%E0%A4%BE%E0%A4%A1%E0%A5%8B%E0%A4%B3%E0%A5%80%20%E0%A4%B8%E0%A5%87%E0%A4%A8%E0%A4%97%E0%A4%BE%E0%A4%B5%20%E0%A4%B9%E0%A4%BF%E0%A4%82%E0%A4%97%E0%A5%8B%E0%A4%B2%E0%A5%80"
              target="_blank"
              rel="noreferrer"
            >
              {mr ? 'Google Maps मध्ये पाहा' : 'View on Google Maps'}
              <ChevronRight size={16} />
            </a>
          </div>

          <div className="form-card">
            <h2>{mr ? 'प्रत्यक्ष संपर्कासाठी' : 'For direct contact'}</h2>
            <p>
              {mr
                ? 'फोन किंवा संस्थेच्या पत्त्यावर प्रत्यक्ष भेट देऊन संस्थेच्या अधिकृत माहितीची चौकशी करा.'
                : 'Call or visit the institution directly for verified information.'}
            </p>
            <a className="btn primary" href={`tel:+91${PHONE}`}>
              {mr ? 'फोन करा' : 'Call'}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

function AdminLogin({ lang }) {
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const submit = async event => {
    event.preventDefault()
    setStatus('')

    if (!supabase) {
      setStatus('Supabase configuration is required.')
      return
    }

    setLoading(true)
    const data = new FormData(event.currentTarget)

    const { error: loginError } = await supabase.auth.signInWithPassword({
      email: data.get('email'),
      password: data.get('password')
    })

    if (loginError) {
      setLoading(false)
      setStatus(loginError.message)
      return
    }

    const { data: access, error: accessError } = await supabase.rpc('is_admin')

    if (accessError || access !== true) {
      await supabase.auth.signOut()
      setLoading(false)
      setStatus(
        accessError
          ? 'Unable to verify administrator access.'
          : 'This account is not authorized to access the admin panel.'
      )
      return
    }

    setLoading(false)
    navigate('/admin/dashboard', { replace: true })
  }

  useEffect(() => {
    let mounted = true

    const check = async () => {
      if (!supabase) return

      const { data } = await supabase.auth.getSession()
      if (!mounted || !data.session) return

      const { data: allowed } = await supabase.rpc('is_admin')

      if (mounted && allowed === true) {
        navigate('/admin/dashboard', { replace: true })
      }
    }

    check()
    return () => { mounted = false }
  }, [navigate])

  return (
    <section className="admin-login">
      <form className="form-card" onSubmit={submit}>
        <div className="brand-mark">ॐ</div>
        <h1>{lang === 'mr' ? 'प्रशासक प्रवेश' : 'Administrator login'}</h1>
        <p>{lang === 'mr'
          ? 'फक्त अधिकृत संस्थापक प्रवेश'
          : 'Authorized founder/admin access only'}</p>

        <label>
          ईमेल / Email
          <input name="email" type="email" autoComplete="username" required />
        </label>

        <label>
          {lang === 'mr' ? 'पासवर्ड' : 'Password'}
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>

        <button className="btn primary" disabled={loading}>
          {loading ? '...' : 'Login'}
        </button>

        {status && (
          <div className="form-status error" role="alert">
            {status}
          </div>
        )}
      </form>
    </section>
  )
}

function ProtectedAdmin({ children }) {
  const [ready, setReady] = useState(false)
  const [allowed, setAllowed] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    let mounted = true

    const check = async () => {
      if (!supabase) {
        if (mounted) setReady(true)
        return
      }

      const { data, error: sessionError } = await supabase.auth.getSession()
      if (!mounted) return

      if (sessionError) {
        setReady(true)
        return
      }

      if (!data.session) {
        setReady(true)
        return
      }

      const { data: authorized, error: authorizationError } =
        await supabase.rpc('is_admin')

      if (!mounted) return

      setAllowed(!authorizationError && authorized === true)
      setReady(true)
    }

    check()

    const { data: listener } =
      supabase?.auth.onAuthStateChange((_event, session) => {
        if (!session) {
          setAllowed(false)
          setReady(true)
          navigate('/admin/login', { replace: true })
        }
      }) || { data: { subscription: null } }

    return () => {
      mounted = false
      listener?.subscription?.unsubscribe()
    }
  }, [navigate])

  if (!ready) {
    return <div className="loading" role="status">Loading...</div>
  }

  if (!allowed) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}

function Dashboard({ lang }) {
  const [stats, setStats] = useState({
    gallery: '—',
    teachers: '—',
    students: '—',
    events: '—',
    videos: '—'
  })
  const [loadError, setLoadError] = useState('')
  const [tab, setTab] = useState('overview')
  const navigate = useNavigate()

  useEffect(() => {
    if (!supabase) return

    const load = async () => {
      const tables = ['gallery', 'teachers', 'students', 'events', 'videos']

      const results = await Promise.all(
        tables.map(table =>
          supabase.from(table).select('*', { count: 'exact', head: true })
        )
      )

      const failed = results.find(result => result.error)
      if (failed) {
        setLoadError(failed.error.message)
        return
      }

      setStats(Object.fromEntries(
        tables.map((table, index) => [table, results[index].count ?? 0])
      ))
    }

    load()
  }, [])

  const logout = async () => {
    if (!supabase) return

    const { error } = await supabase.auth.signOut()
    if (error) {
      setLoadError(error.message)
      return
    }

    navigate('/admin/login', { replace: true })
  }

  const tabs = [
    'overview',
    'gallery',
    'teachers',
    'students',
    'events',
    'videos',
    'social',
    'notices',
    'courses',
    'facilities',
    'fees',
    'settings',
    'enquiries',
    'messages'
  ]

  const names = {
    gallery: lang === 'mr' ? 'छायाचित्रे' : 'Photos',
    teachers: lang === 'mr' ? 'शिक्षक' : 'Teachers',
    students: lang === 'mr' ? 'विद्यार्थी' : 'Students',
    events: lang === 'mr' ? 'कार्यक्रम' : 'Events',
    videos: lang === 'mr' ? 'व्हिडिओ' : 'Videos'
  }

  const managed = [
    'gallery',
    'teachers',
    'students',
    'events',
    'videos',
    'social',
    'notices',
    'courses',
    'facilities'
  ]

  return (
    <div className="admin-shell">
      <aside>
        <div className="admin-brand">
          <span className="brand-mark">ॐ</span>
          <b>{lang === 'mr' ? 'संस्थापक प्रशासन' : 'Institution Admin'}</b>
        </div>

        <nav>
          {tabs.map(x => (
            <button
              type="button"
              key={x}
              className={tab === x ? 'active' : ''}
              onClick={() => setTab(x)}
            >
              {names[x] || x}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="logout"
          onClick={logout}
        >
          {lang === 'mr' ? 'बाहेर पडा' : 'Logout'}
        </button>
      </aside>

      <main>
        <header>
          <div>
            <span>{lang === 'mr' ? 'नियंत्रण कक्ष' : 'Control panel'}</span>
            <h1>{names[tab] || tab}</h1>
          </div>
        </header>

        <section className="admin-content">
          {loadError && (
            <div className="form-status error" role="alert">
              {loadError}
            </div>
          )}

          {tab === 'overview' ? (
            <div className="stat-grid">
              {Object.entries(stats).map(([key, val]) => (
                <button
                  type="button"
                  className="dashboard-card"
                  key={key}
                  onClick={() => setTab(key)}
                >
                  <strong>{val}</strong>
                  <span>{names[key]}</span>
                </button>
              ))}
            </div>
          ) : managed.includes(tab) ? (
            <AdminManager key={tab} tab={tab} lang={lang} />
          ) : (
            <AdminManagerLegacy tab={tab} lang={lang} />
          )}
        </section>
      </main>
    </div>
  )
}

function AdminManagerLegacy({ tab, lang }) {
  const [rows, setRows] = useState([])
  const [error, setError] = useState('')

  const table = {
    enquiries: 'admission_enquiries',
    messages: 'contact_messages',
    gallery: 'gallery',
    notices: 'notices',
    teachers: 'teachers',
    courses: 'courses',
    facilities: 'facilities',
    fees: 'fee_information',
    settings: 'site_settings'
  }[tab]

  useEffect(() => {
    if (!supabase || !table) return

    supabase
      .from(table)
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error: queryError }) => {
        if (queryError) setError(queryError.message)
        else setRows(data || [])
      })
  }, [table])

  const updateStatus = async (id, status) => {
    const { error: updateError } = await supabase
      .from(table)
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)

    if (updateError) {
      setError(updateError.message)
    } else {
      setRows(rows =>
        rows.map(row => row.id === id ? { ...row, status } : row)
      )
    }
  }

  return (
    <div className="manager">
      <div className="manager-head">
        <h2>{tab}</h2>
        <span>{lang === 'mr'
          ? 'वास्तविक डेटाबेस नोंदी'
          : 'Live database records'}</span>
      </div>

      {error && <div className="form-status">{error}</div>}

      <div className="records">
        {rows.length ? rows.map(row => (
          <article key={row.id}>
            {Object.entries(row)
              .filter(([key]) => [
                'id',
                'status',
                'title',
                'name',
                'marathi_title',
                'enquiry_number',
                'reference_number',
                'mobile',
                'email',
                'is_published',
                'created_at'
              ].includes(key))
              .map(([key, value]) => (
                <div key={key}>
                  <small>{key}</small>
                  <span>{typeof value === 'boolean' ? String(value) : String(value ?? '—')}</span>
                </div>
              ))
            }

            {tab === 'enquiries' && (
              <select
                value={row.status || 'new'}
                onChange={event => updateStatus(row.id, event.target.value)}
              >
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="closed">Closed</option>
              </select>
            )}
          </article>
        )) : (
          <p>{lang === 'mr'
            ? 'नोंदी उपलब्ध नाहीत.'
            : 'No records found.'}</p>
        )}
      </div>
    </div>
  )
}

function LegalPage({ lang, kind }) {
  const mr = lang === 'mr'
  const privacy = kind === 'privacy'

  if (privacy) {
    return (
      <>
        <PageHero
          eyebrow={mr ? 'महत्वाची माहिती' : 'Important information'}
          title={mr ? 'गोपनीयता धोरण' : 'Privacy Policy'}
        />
        <section className="section">
          <div className="container prose">
            <h2>{mr ? 'माहितीचा वापर' : 'Information use'}</h2>
            <p>
              {mr
                ? 'ही संस्था आवश्यक संपर्क आणि शैक्षणिक माहिती संस्थेच्या अधिकृत कार्यासाठी वापरते. तृतीय पक्षावरील दुवे किंवा सोशल मीडिया सेवा बाहेरच्या वेबसाइटवर उघडू शकतात.'
                : 'The institution uses necessary contact and educational information for official activities. Third-party links and social media services may open outside this website.'}
            </p>
            <h2>{mr ? 'आम्ही कोणती माहिती संकलित करू' : 'Data we collect'}</h2>
            <p>
              {mr
                ? 'वेबसाइट ऑनलाईन प्रवेश किंवा ऑनलाईन शुल्क स्वीकारत नाही. संस्थात्मक प्रशासकीय माहिती फक्त अधिकृत प्रशासक व्यवस्थापित करू शकतो.'
                : 'The website does not accept online admission or online payments. Institutional administrative records are managed only by authorized administrators.'}
            </p>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <PageHero
        eyebrow={mr ? 'महत्वाची माहिती' : 'Important information'}
        title={mr ? 'नियम आणि अटी' : 'Terms and Conditions'}
      />
      <section className="section">
        <div className="container prose">
          <h2>{mr ? 'वेबसाइटचा वापर' : 'Website use'}</h2>
          <p>
            {mr
              ? 'या वेबसाइटवरील माहिती संस्थेचे शैक्षणिक आणि आध्यात्मिक उद्देश दर्शवते. प्रवेश व शुल्क याबाबत अंतिम निर्णय संस्थेकडून प्रत्यक्ष दिला जातो.'
              : 'Information on this website represents the institution educational and spiritual purpose. Final admission and fee decisions are confirmed directly by the institution.'}
          </p>
          <h2>{mr ? 'वाह्य सेवा' : 'External services'}</h2>
          <p>
            {mr
              ? 'व्हिडिओ आणि सोशल मीडिया दुवे बाह्य संकेतस्थळांवर कार्यरत असू शकतात; त्या सेवांच्या उपलब्धतेवर संस्थेचे नियंत्रण नाही.'
              : 'Video and social media links may lead to external websites; the institution does not control the availability or policies of those services.'}
          </p>
        </div>
      </section>
    </>
  )
}

function NavigateToMain() {
  return null
}

function AppRoutes() {
  const [lang, setLang] = useState(
    () => localStorage.getItem('institution-language') || 'mr'
  )

  useEffect(() => {
    localStorage.setItem('institution-language', lang)
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en'
  }, [lang])

  useEffect(() => {
    if (window.location.hash) return

    const adminIndex = window.location.pathname.lastIndexOf('/admin')
    if (adminIndex < 0) return

    const requestedRoute =
      window.location.pathname
        .slice(adminIndex)
        .replace(/\/+$/, '') || '/admin'

    if (!/^\/admin(?:\/(?:login|dashboard))?$/.test(requestedRoute)) return

    const basePath = window.location.pathname.slice(0, adminIndex)

    window.location.replace(
      `${basePath ? `${basePath}/` : '/'}#${requestedRoute}`
    )
  }, [])

  return (
    <HashRouter>
      <ScrollTop />
      <Routes>
        <Route
          element={
            <Layout lang={lang} setLang={setLang}>
              <NavigateToMain />
            </Layout>
          }
        />
        <Route
          path="/"
          element={<Layout lang={lang} setLang={setLang}><Home lang={lang} /></Layout>}
        />
        <Route
          path="/about"
          element={<Layout lang={lang} setLang={setLang}><About lang={lang} /></Layout>}
        />
        <Route
          path="/education"
          element={<Layout lang={lang} setLang={setLang}><Education lang={lang} /></Layout>}
        />
        <Route
          path="/facilities"
          element={<Layout lang={lang} setLang={setLang}><Facilities lang={lang} /></Layout>}
        />
        <Route
          path="/teachers"
          element={<Layout lang={lang} setLang={setLang}><Teachers lang={lang} /></Layout>}
        />
        <Route
          path="/gallery"
          element={<Layout lang={lang} setLang={setLang}><Gallery lang={lang} /></Layout>}
        />
        <Route
          path="/students"
          element={<Layout lang={lang} setLang={setLang}><Students lang={lang} /></Layout>}
        />
        <Route
          path="/events"
          element={<Layout lang={lang} setLang={setLang}><Events lang={lang} /></Layout>}
        />
        <Route
          path="/videos"
          element={<Layout lang={lang} setLang={setLang}><Videos lang={lang} /></Layout>}
        />
        <Route
          path="/admission"
          element={<Layout lang={lang} setLang={setLang}><Admission lang={lang} /></Layout>}
        />
        <Route
          path="/fees"
          element={<Layout lang={lang} setLang={setLang}><Fees lang={lang} /></Layout>}
        />
        <Route
          path="/contact"
          element={<Layout lang={lang} setLang={setLang}><Contact lang={lang} /></Layout>}
        />
        <Route
          path="/privacy"
          element={
            <Layout lang={lang} setLang={setLang}>
              <LegalPage lang={lang} kind="privacy" />
            </Layout>
          }
        />
        <Route
          path="/terms"
          element={
            <Layout lang={lang} setLang={setLang}>
              <LegalPage lang={lang} kind="terms" />
            </Layout>
          }
        />
        <Route
          path="/notices"
          element={<Layout lang={lang} setLang={setLang}><Notices lang={lang} /></Layout>}
        />
        <Route
          path="/admin"
          element={
            <ProtectedAdmin>
              <Dashboard lang={lang} />
            </ProtectedAdmin>
          }
        />
        <Route
          path="/admin/login"
          element={<AdminLogin lang={lang} />}
        />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedAdmin>
              <Dashboard lang={lang} />
            </ProtectedAdmin>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}

export default AppRoutes
