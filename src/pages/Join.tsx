import { useEffect, useRef, useState } from 'react'
import { say } from '../content/site'
import { useT } from '../lang'
import { usePageMotion } from '../motion'
import { Closing } from '../components/Closing'
import { PageHero } from '../components/PageHero'
import { Title } from '../components/Title'

const copy = {
  label: say('Election day', 'Ranar zaɓe'),
  posterLabel: say('Share', 'Yaɗa'),
  title: say('Saturday, 16 January.', 'Asabar, 16 ga Janairu.'),
  lead: say('Three things to do before then, and a poster with your name on it.', 'Abubuwa uku kafin ranar, da fosta mai sunanka.'),
  posterTitle: say('Make your poster', 'Yi fostarka'),
  posterBody: say('Type your name, download the poster, and post it to your status. Your name stays on your phone.', 'Rubuta sunanka, sauke fosta, ka saka a status. Sunanka yana wayarka kawai.'),
  nameLabel: say('Your name', 'Sunanka'),
  download: say('Download poster', 'Sauke fosta'),
  yourName: say('Your name', 'Sunanka'),
  voting: say('is voting for Bichi', 'zai zaɓi Bichi'),
  date: say('16 January 2027', '16 ga Janairu 2027'),
}

const VOTING_STEPS = [
  { title: say('Find your card', 'Nemo katinka'), body: say('You need your Permanent Voter Card. Put it somewhere safe today.', 'Kana buƙatar katin zaɓe (PVC). Ajiye shi a wuri mai kyau yau.') },
  { title: say('Know your polling unit', 'San rumfar zaɓenka'), body: say('Check where you’re registered with INEC, along with the voting hours.', 'Duba inda aka yi maka rajista a INEC, da lokacin zaɓe.'), link: 'https://www.inecnigeria.org' },
  { title: say('Go early, go together', 'Je da wuri, ku tafi tare'), body: say('Offer a neighbour a ride, especially the elderly.', 'Ɗauki maƙwabci, musamman tsofaffi.') },
]

const POSTER = { width: 1080, height: 1350 }
const MAX_NAME_LENGTH = 28

type PosterText = { name: string; line: string; date: string }

const fitFont = (context: CanvasRenderingContext2D, text: string, size: number, maxWidth: number) => {
  context.font = `900 ${size}px "Archivo Variable", sans-serif`
  const width = context.measureText(text).width
  if (width > maxWidth) context.font = `900 ${Math.floor((size * maxWidth) / width)}px "Archivo Variable", sans-serif`
}

const drawPoster = (context: CanvasRenderingContext2D, logo: HTMLImageElement, { name, line, date }: PosterText) => {
  const { width, height } = POSTER
  context.fillStyle = '#00703c'
  context.fillRect(0, 0, width, height)
  context.save()
  context.translate(width / 2, 660)
  context.strokeStyle = 'rgb(255 255 255 / 0.2)'
  context.lineWidth = 5
  for (let petal = 0; petal < 12; petal += 1) {
    context.rotate(Math.PI / 6)
    context.beginPath()
    context.ellipse(0, -330, 110, 270, 0, 0, Math.PI * 2)
    context.stroke()
  }
  context.restore()

  context.textAlign = 'center'
  context.fillStyle = '#ffffff'
  fitFont(context, 'BICHI', 420, width - 90)
  context.fillText('BICHI', width / 2, 400)
  context.fillStyle = '#ffffff'
  fitFont(context, name, 150, width - 140)
  context.fillText(name, width / 2, 720)
  context.fillStyle = '#ffffff'
  fitFont(context, line, 76, width - 140)
  context.fillText(line, width / 2, 830)
  context.fillStyle = '#d7262e'
  context.fillRect(0, height - 150, width, 150)
  context.fillStyle = '#ffffff'
  fitFont(context, date, 72, width - 140)
  context.fillText(date, width / 2, height - 52)
  context.fillStyle = '#ffffff'
  context.beginPath()
  context.roundRect(width / 2 - 125, 920, 250, 225, 40)
  context.fill()
  context.drawImage(logo, width / 2 - 100, 942, 200, 180)
}

const PosterMaker = () => {
  const t = useT()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [name, setName] = useState('')
  const text = { name: name.trim() || t(copy.yourName), line: t(copy.voting), date: t(copy.date) }

  useEffect(() => {
    let isCurrent = true
    const logo = new Image()
    logo.src = '/img/apc.png'
    Promise.all([logo.decode(), document.fonts.ready]).then(() => {
      const context = canvasRef.current?.getContext('2d')
      if (isCurrent && context) drawPoster(context, logo, text)
    })
    return () => {
      isCurrent = false
    }
  }, [text.name, text.line, text.date])

  const download = () => {
    const link = document.createElement('a')
    link.download = 'bichi-2027.png'
    link.href = canvasRef.current?.toDataURL('image/png') ?? ''
    link.click()
  }

  return (
    <section className="section section--tint poster">
      <div>
        <Title text={copy.posterTitle} label={copy.posterLabel} />
        <p data-reveal>{t(copy.posterBody)}</p>
        <label htmlFor="poster-name">{t(copy.nameLabel)}</label>
        <input id="poster-name" value={name} maxLength={MAX_NAME_LENGTH} autoComplete="given-name" onChange={(event) => setName(event.target.value)} />
        <button className="pill" type="button" onClick={download}>{t(copy.download)}</button>
      </div>
      <canvas ref={canvasRef} width={POSTER.width} height={POSTER.height} role="img" aria-label={`${text.name} ${text.line}, ${text.date}`} />
    </section>
  )
}

export const Join = () => {
  const t = useT()
  const ref = useRef<HTMLDivElement>(null)
  usePageMotion(ref)

  return (
    <div ref={ref}>
      <PageHero title={copy.title} lead={copy.lead} label={copy.label} />
      <section className="section">
        <ol className="rows rows--steps">
          {VOTING_STEPS.map(({ title, body, link }, position) => (
            <li className="rows__item" key={title.en} data-reveal>
              <span className="rows__number">0{position + 1}</span>
              <h2>{t(title)}</h2>
              <p>{t(body)} {link && <a href={link} target="_blank" rel="noreferrer">inecnigeria.org</a>}</p>
            </li>
          ))}
        </ol>
      </section>
      <PosterMaker />
      <Closing />
    </div>
  )
}
