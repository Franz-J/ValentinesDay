import React, { useState } from 'react'
import './App.css'
import backgroundImg from './assets/background.png'
import img1_1 from './assets/images/1.1.JPG'
import img1_2 from './assets/images/1.2.JPG'
import img1_3 from './assets/images/1.3.jpg'
import img2_1 from './assets/images/2.1.jpg'
import img2_2 from './assets/images/2.2.jpg'
import img2_3 from './assets/images/2.3.JPG'
import img3_1 from './assets/images/3.1.jpg'
import img3_2 from './assets/images/3.2.jpg'
import img3_3 from './assets/images/3.3.jpg'
import StorySegment from './components/StorySegment'
import Confetti from './components/Confetti'
import FloatingHearts from './components/FloatingHearts'

export default function App() {
  const [showConfetti, setShowConfetti] = useState(false)

  const segments = [
    {
      id: 1,
      title: "",
      subtitle: "",
      storyText: "",
      images: [
        { id: 1, alt: "Memory 1", src: img1_1 },
        { id: 2, alt: "Memory 2", src: img1_2 },
        { id: 3, alt: "Memory 3", src: img1_3 }
      ],
      letterContent: "hi, you're probably wondering kung bakit sinulat ko pa to, kung binabasa mo to, patay na siguro ako... charot lang, It's been a while since we first talked (3 months, 2 days, 3 hours, 26 minutes to be specific), first of all, at una sa lahat, I just want you to know that I like you so much ever since I first laid my eyes on you (pucha ang cornyyyy, sasabihin pa naman na oa ako, kainis), pero Ayun, i know that you've heard it from me so many times that you don't want to hear it anymore since masyado ngang cheesy, with that, I just want to clearly draw things out, I know you still don't believe me that I like you so much kasi nga puro nalang ako joke, but the word 'I like you' I really mean it from the bottom of my heart ('from the bottom of my heart!?????). Happy Valentines, wag kana magbalachuchaiiii mwapppssss"
    },
    {
      id: 2,
      title: "",
      subtitle: "",
      storyText: "",
      images: [
        { id: 4, alt: "Memory 4", src: img2_1 },
        { id: 5, alt: "Memory 5", src: img2_2 },
        { id: 6, alt: "Memory 6", src: img2_3 }
      ],
      letterContent: "<iframe data-testid='embed-iframe' style='border-radius:12px; margin-bottom: 20px;' src='https://open.spotify.com/embed/playlist/7hStjTPMsz44qf99QYOrmt?utm_source=generator' width='100%' height='152' frameBorder='0' allowfullscreen='' allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture' loading='lazy'></iframe><p style='color: #5a2d5a;'>Oh i sit and laugh and figure out all the things that flows from your smiling mouth... I know it sounds cheesy pero yeah, I really felt that this song is specifically made when I'm looking at you. Sabihan mo man akong baliw paulit ulit, I won't stop smiling, laughing, and of course admiring when I look at you specially when you're beside me, alam mo naman na gusto kong i-assure ka lang na ganito nga na gusto kita ganyan, I just want to remind you everyday that you matter (kahit minsan masungit ako, inaaway mo aksi ako eh, hmph), I just want to show you clarity as it is one of the things you probably needs the most because it's hard to be stucked on uncertainty/ambiguity. Binabasa mo pa din kahit cornyhan ko haha, thankyou so much!</p>"
    },
    {
      id: 3,
      title: "",
      subtitle: "",
      storyText: "",
      images: [
        { id: 7, alt: "Memory 7", src: img3_1 },
        { id: 8, alt: "Memory 8", src: img3_2 },
        { id: 9, alt: "Memory 9", src: img3_3 }
      ],
      letterContent: "Hi.\n\nKung umabot ka dito, ibig sabihin tinapos mo talaga basahin lahat ng kalokohan ko. Una sa lahat… thank you for staying.\n\nAlam mo, I joke a lot. I laugh a lot. Minsan ang OA ko. Minsan corny. Minsan sabog mag-English. Pero if there's one thing I'm never joking about, it's how I feel about you.\n\nHindi ko man masabi nang sobrang straight palagi, hindi man ako perfect mag-express, pero every time I look at you, there's this calm feeling. Parang everything slows down a little. Parang okay lang lahat.\n\nI don't just like you because you're pretty, or cute, or masungit in a funny way. I like you because you make ordinary days feel different. Because when you talk, I actually listen. Because when you smile, I feel proud for no reason.\n\nAnd if there's one thing I want you to be sure of — it's this, I'm not here to confuse you. I'm not here to play around. I'm here because I choose you. Kahit minsan inaaway mo ako (at syempre kasalanan ko din minsan), I still end up wanting to stay.\n\nYou matter to me. More than you think. More than I probably show sometimes.\n\nAnd if one day magdoubt ka ulit, just come back here and read this again.\n\nI like you.\nNot as a joke.\nNot as a 'charot.'\n\nI like you because it's you.\n\nHappy Valentine's ulit.\nWag ka na magbalachuchai. 💗"
    }
  ]

  const handleLetterOpen = () => {
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 2000)
  }
  return (
    <div className="app" style={{ backgroundImage: `url(${backgroundImg})` }}>
      <FloatingHearts />
      {showConfetti && <Confetti />}

      <div className="story-container">
        <div className="header">
          <h1>happy valentines day, balachu-CHAIII!</h1>
        </div>

        {segments.map((segment) => (
          <StorySegment
            key={segment.id}
            segment={segment}
            onLetterOpen={handleLetterOpen}
          />
        ))}

        <div className="footer">
          <p>made with love by masungit mong "happy friend"</p>
        </div>
      </div>
    </div>
  )
}
