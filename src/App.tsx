import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Brain, Check, ChevronDown,
  Clock3, Heart, HeartHandshake, Leaf, Menu, MessageCircleHeart, Moon,
  Pause, Play, RotateCcw, Send, ShieldCheck, Sparkles, Sun, Wind, X,
  Smile, CloudRain, Coffee, Zap, CircleHelp, Flower2, Phone, GraduationCap,
  Users, NotebookPen, HandHeart, ExternalLink, Quote, HeartPulse
} from 'lucide-react'

type Mood = 'Feliz' | 'Triste' | 'Ansioso' | 'Cansado' | 'Estressado' | 'Preocupado' | 'Confuso' | 'Tranquilo'
const moods: { name: Mood; icon: typeof Smile; color: string; message: string }[] = [
  { name:'Feliz', icon:Smile, color:'mood-yellow', message:'Que bom que você está se sentindo assim! Aproveite esse momento e valorize as pequenas coisas que fazem seu dia especial.' },
  { name:'Triste', icon:CloudRain, color:'mood-blue', message:'Está tudo bem não estar bem o tempo todo. Respeite seus sentimentos e, se sentir necessidade, converse com alguém de confiança.' },
  { name:'Ansioso', icon:Wind, color:'mood-lilac', message:'Respire um pouco. Você não precisa resolver tudo de uma vez. Tente organizar seus pensamentos e respeitar seu próprio ritmo.' },
  { name:'Cansado', icon:Coffee, color:'mood-peach', message:'Você também precisa descansar. Fazer uma pausa não significa desistir, significa cuidar de si mesmo.' },
  { name:'Estressado', icon:Zap, color:'mood-pink', message:'Quando tudo parecer demais, tente parar por alguns minutos, respirar e organizar uma coisa de cada vez.' },
  { name:'Preocupado', icon:CircleHelp, color:'mood-blue', message:'É compreensível ter preocupações. Que tal conversar com alguém de confiança e pensar apenas no próximo passo possível?' },
  { name:'Confuso', icon:Flower2, color:'mood-lilac', message:'Você não precisa ter todas as respostas agora. Dê a si mesmo tempo para compreender o que está sentindo.' },
  { name:'Tranquilo', icon:Leaf, color:'mood-green', message:'Que bom encontrar um momento de tranquilidade. Permita-se aproveitar essa sensação e reconhecer o cuidado que existe nisso.' },
]
const quotes = [
  'Você é importante.', 'Seus sentimentos merecem atenção.', 'Não existe problema em pedir ajuda.',
  'Você não precisa ser forte o tempo inteiro.', 'Cada pessoa tem seu próprio tempo.',
  'Pequenos passos também são conquistas.', 'Você merece respeito e acolhimento.',
  'Não se compare com a jornada de outras pessoas.'
]
const nav = [
  ['Início','inicio'], ['Check-in emocional','checkin'], ['Reflexão','reflexao'],
  ['Autocuidado','autocuidado'], ['Pausa e respiração','respiracao'], ['Apoio','apoio'], ['Sobre o projeto','sobre']
]

function App() {
  const [active, setActive] = useState('inicio')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null)
  const [quoteIndex, setQuoteIndex] = useState(0)
  const [reflection, setReflection] = useState({ day:'', happy:'', worry:'', change:'', note:'' })
  const [saved, setSaved] = useState(false)
  const [breathing, setBreathing] = useState(false)
  const [phase, setPhase] = useState<'Inspire'|'Pause'|'Expire'>('Inspire')
  const [seconds, setSeconds] = useState(4)
  const [cycles, setCycles] = useState(0)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    const savedReflection = localStorage.getItem('entre-nos-reflection')
    if (savedReflection) { try { setReflection(JSON.parse(savedReflection)) } catch { /* ignore invalid local data */ } }
  }, [])
  useEffect(() => {
    if (!breathing) return
    timer.current = window.setTimeout(() => {
      if (seconds > 1) {
        setSeconds(seconds - 1)
      } else if (phase === 'Inspire') {
        setPhase('Pause'); setSeconds(2)
      } else if (phase === 'Pause') {
        setPhase('Expire'); setSeconds(4)
      } else {
        setCycles(c => c + 1); setPhase('Inspire'); setSeconds(4)
      }
    }, 1000)
    return () => { if (timer.current) window.clearTimeout(timer.current) }
  }, [breathing, phase, seconds])
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin:'-25% 0px -60% 0px' })
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  const mood = useMemo(() => moods.find(m => m.name === selectedMood), [selectedMood])

  const go = (id: string) => {
    setMobileOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior:'smooth', block:'start' })
  }
  const saveReflection = () => {
    localStorage.setItem('entre-nos-reflection', JSON.stringify(reflection))
    setSaved(true)
    window.setTimeout(() => setSaved(false), 3500)
  }
  const resetBreathing = () => { setBreathing(false); setPhase('Inspire'); setSeconds(4); setCycles(0) }
  const nextQuote = () => setQuoteIndex(i => (i + 1 + Math.floor(Math.random() * (quotes.length - 1))) % quotes.length)

  return <div className="site-shell">
    <header className="header">
      <div className="nav-wrap">
        <button className="brand" onClick={() => go('inicio')} aria-label="Entre Nós — início">
          <span className="brand-mark"><Heart size={19} fill="currentColor" /></span>
          <span>entre nós<span className="brand-dot">.</span><small>UM ESPAÇO PARA VOCÊ</small></span>
        </button>
        <nav className={`nav-links ${mobileOpen ? 'open' : ''}`} aria-label="Navegação principal">
          {nav.map(([label,id]) => <button key={id} className={active === id ? 'nav-link active' : 'nav-link'} onClick={() => go(id)}>{label}</button>)}
          <button className="nav-mobile-cta" onClick={() => go('apoio')}>Encontrar apoio <ArrowUpRight size={15}/></button>
        </nav>
        <button className="header-cta" onClick={() => go('checkin')}>Como você está? <ArrowUpRight size={15}/></button>
        <button className="mobile-toggle" onClick={() => setMobileOpen(v => !v)} aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={mobileOpen}>{mobileOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section id="inicio" className="hero section-anchor">
        <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line"/> UM CANTINHO DE ACOLHIMENTO</div>
            <h1>Você não precisa<br/>enfrentar tudo <em>sozinho.</em></h1>
            <p className="hero-lead">Um espaço para compreender seus sentimentos, cuidar da sua saúde mental e lembrar que você merece ser ouvido.</p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => go('checkin')}>Como estou me sentindo? <ArrowRight size={17}/></button>
              <button className="btn btn-quiet" onClick={() => go('sobre')}>Conhecer o projeto <ArrowUpRight size={16}/></button>
            </div>
            <div className="hero-note"><span className="avatar-stack"><i>♡</i><i>✳</i><i>☼</i></span><span>Um espaço seguro para <strong>ser você.</strong></span></div>
          </div>
          <div className="hero-art" aria-label="Ilustração abstrata de acolhimento e tranquilidade">
            <div className="art-orbit orbit-a"/><div className="art-orbit orbit-b"/>
            <div className="art-sun"><Sun size={27}/></div>
            <div className="art-flower flower-a">✿</div><div className="art-flower flower-b">✳</div>
            <div className="art-card"><div className="art-card-top"><span>um lembrete gentil</span><Heart size={17}/></div><div className="art-card-quote">Respire.<br/><em>Você está</em><br/>no seu tempo.</div><div className="art-card-bottom"><span/><span/><span/></div></div>
            <div className="art-pill pill-a"><Sparkles size={15}/> acolhimento</div><div className="art-pill pill-b"><Heart size={14}/> autocuidado</div>
            <div className="art-leaf leaf-a">〰</div><div className="art-leaf leaf-b">〰</div>
          </div>
        </div>
        <div className="hero-bottom container"><span>UM ESPAÇO PARA SENTIR, REFLETIR E CUIDAR DE VOCÊ.</span><button onClick={() => go('boas-vindas')}>DESCUBRA <ArrowDown size={14}/></button></div>
      </section>

      <section id="boas-vindas" className="welcome section-anchor">
        <div className="container welcome-grid">
          <div className="welcome-label"><span className="section-kicker">01 / UM RESPIRO</span><span className="vertical-word">ENTRE NÓS</span></div>
          <div className="welcome-content"><div className="eyebrow">QUE BOM TER VOCÊ AQUI</div><h2>Antes de qualquer coisa,<br/><em>como você está?</em></h2><p>Às vezes, a rotina, os estudos, as cobranças e as preocupações podem parecer difíceis demais. Aqui, você encontra um espaço para respirar, refletir e lembrar que seus sentimentos importam.</p><button className="text-link" onClick={() => go('checkin')}>Comece por você <ArrowRight size={16}/></button></div>
          <div className="welcome-aside"><div className="aside-icon"><MessageCircleHeart size={26}/></div><p>Não existe um jeito certo de sentir. Existe o seu jeito — e ele merece cuidado.</p><span>COM CARINHO, ENTRE NÓS ♡</span></div>
        </div>
      </section>

      <section className="why section-pad">
        <div className="container why-grid"><div><span className="section-kicker">SAÚDE MENTAL TAMBÉM É ASSUNTO DE ESCOLA</span><h2>Cuidar da mente<br/>faz parte de <em>aprender.</em></h2></div><div className="why-text"><p>A vida de estudante é feita de descobertas, amizades e conquistas — mas também pode trazer provas, cobranças, inseguranças e preocupações com o futuro.</p><p>A saúde mental influencia a forma como pensamos, sentimos, nos relacionamos e enfrentamos os desafios. Falar sobre ela é abrir espaço para mais respeito, compreensão e apoio dentro e fora da escola.</p><div className="mini-stat"><span><HeartPulse size={18}/></span><strong>Seu bem-estar importa.</strong><small>Hoje e todos os dias.</small></div></div></div>
      </section>

      <section id="checkin" className="checkin section-pad section-anchor">
        <div className="container"><div className="section-heading centered"><span className="section-kicker">02 / CHECK-IN EMOCIONAL</span><h2>Como você está se sentindo <em>hoje?</em></h2><p>Não precisa pensar muito. Escolha a emoção que mais se aproxima do que você sente agora.</p></div>
          <div className="mood-grid">{moods.map(({name,icon:Icon,color}) => <button key={name} onClick={() => setSelectedMood(name)} className={`mood-card ${color} ${selectedMood === name ? 'selected' : ''}`} aria-pressed={selectedMood === name}><span className="mood-icon"><Icon size={24}/></span><span>{name}</span>{selectedMood === name && <Check className="mood-check" size={16}/>}</button>)}</div>
          {mood && <div className="mood-response" role="status"><div className="response-heart"><Heart size={21}/></div><div><span>UM RECADO PARA VOCÊ</span><p>{mood.message}</p></div><button aria-label="Fechar mensagem" onClick={() => setSelectedMood(null)}><X size={17}/></button></div>}
          <p className="disclaimer"><ShieldCheck size={15}/> Este check-in é um convite à reflexão, não é um teste nem realiza diagnósticos.</p>
        </div>
      </section>

      <section id="reflexao" className="reflection section-pad section-anchor">
        <div className="container reflection-grid"><div className="reflection-intro"><span className="section-kicker">03 / UM MOMENTO PARA VOCÊ</span><h2>Coloque em palavras.<br/><em>Sem pressa.</em></h2><p>Às vezes, escrever ajuda a organizar o que está passando por dentro. Este espaço é seu. Não existe resposta certa ou errada.</p><div className="reflection-quote"><Quote size={22}/><p>“Escrever também pode ser uma forma de se escutar.”</p></div></div>
          <div className="reflection-form"><div className="form-top"><span><NotebookPen size={18}/> MINHA REFLEXÃO</span><span className="private-tag"><ShieldCheck size={13}/> SÓ SUA</span></div>
            <label>Como foi seu dia hoje?<textarea value={reflection.day} onChange={e => setReflection({...reflection,day:e.target.value})} placeholder="Conte um pouquinho..." rows={2}/></label>
            <div className="form-two"><label>O que deixou você feliz?<textarea value={reflection.happy} onChange={e => setReflection({...reflection,happy:e.target.value})} placeholder="Uma pequena alegria..." rows={2}/></label><label>O que mais preocupou você?<textarea value={reflection.worry} onChange={e => setReflection({...reflection,worry:e.target.value})} placeholder="O que está na sua cabeça?" rows={2}/></label></div>
            <label>Existe algo que gostaria de mudar?<textarea value={reflection.change} onChange={e => setReflection({...reflection,change:e.target.value})} placeholder="Pode ser algo pequeno..." rows={2}/></label>
            <label>O que você gostaria de dizer a si mesmo neste momento?<textarea value={reflection.note} onChange={e => setReflection({...reflection,note:e.target.value})} placeholder="Escreva uma mensagem para você..." rows={2}/></label>
            <div className="form-footer"><span><LockIcon/> Suas palavras ficam neste dispositivo.</span><button className="btn btn-primary" onClick={saveReflection}><Send size={15}/> {saved ? 'Reflexão salva!' : 'Salvar minha reflexão'}</button></div>
            <p className="privacy-note">A reflexão é armazenada apenas no armazenamento local deste navegador (localStorage). Não é enviada a servidores. Em dispositivos compartilhados, outras pessoas com acesso ao navegador podem conseguir visualizá-la. Você pode apagar os campos quando quiser.</p>
          </div>
        </div>
      </section>

      <section id="autocuidado" className="care section-pad section-anchor"><div className="container"><div className="section-heading"><span className="section-kicker">04 / PEQUENOS GESTOS, GRANDE CARINHO</span><h2>Autocuidado é feito<br/>de <em>pequenas escolhas.</em></h2><p>Não precisa mudar tudo de uma vez. Comece pelo que é possível hoje.</p></div>
        <div className="care-grid">
          <article className="care-card care-lilac"><div className="care-card-head"><span>01</span><BookOpen size={22}/></div><h3>Organização<br/>dos estudos</h3><p>Um passo de cada vez também leva você adiante.</p><ul><li>Organize suas tarefas.</li><li>Divida atividades grandes em pequenas etapas.</li><li>Evite deixar tudo para a última hora.</li><li>Respeite seu ritmo de aprendizagem.</li></ul></article>
          <article className="care-card care-peach"><div className="care-card-head"><span>02</span><Moon size={22}/></div><h3>Descanso</h3><p>Descansar não é perder tempo. É recarregar.</p><ul><li>Mantenha uma rotina de sono.</li><li>Faça pequenas pausas durante os estudos.</li><li>Reconheça quando seu corpo precisa descansar.</li></ul></article>
          <article className="care-card care-green"><div className="care-card-head"><span>03</span><Users size={22}/></div><h3>Relações<br/>interpessoais</h3><p>Conexões saudáveis fazem diferença.</p><ul><li>Converse com pessoas de confiança.</li><li>Respeite as diferenças.</li><li>Evite comparações excessivas.</li><li>Procure apoio diante de conflitos.</li></ul></article>
          <article className="care-card care-pink"><div className="care-card-head"><span>04</span><Heart size={22}/></div><h3>Bem-estar<br/>emocional</h3><p>Se acolher também é uma forma de coragem.</p><ul><li>Reconheça seus sentimentos.</li><li>Respeite seus limites.</li><li>Reserve momentos para atividades prazerosas.</li><li>Não tenha vergonha de pedir ajuda.</li></ul></article>
        </div>
      </div></section>

      <section id="respiracao" className="breath section-pad section-anchor"><div className="container breath-grid"><div className="breath-copy"><span className="section-kicker">05 / UMA PAUSA CONSCIENTE</span><h2>Respire.<br/><em>Você merece<br/>uma pausa.</em></h2><p>Se for confortável para você, experimente acompanhar este ritmo por alguns ciclos. Não force a respiração: se sentir desconforto, volte ao seu ritmo natural e pare quando quiser.</p><div className="breath-steps"><div><span>01</span><b>Inspire</b><small>4 segundos</small></div><i/><div><span>02</span><b>Pausa</b><small>2 segundos</small></div><i/><div><span>03</span><b>Expire</b><small>4 segundos</small></div></div></div>
          <div className="breath-tool"><div className="breath-orbit"><div className={`breath-circle ${breathing ? phase.toLowerCase() : ''}`}><div><Wind size={26}/><strong>{breathing ? seconds : '4–2–4'}</strong><span>{breathing ? phase === 'Pause' ? 'se quiser, faça uma pausa' : phase === 'Inspire' ? 'puxe o ar suavemente' : 'solte o ar devagar' : 'no seu ritmo'}</span></div></div></div><div className="breath-status">{breathing ? `CICLO ${cycles + 1} · ${phase.toUpperCase()}` : 'UM CONVITE PARA DESACELERAR'}</div><div className="breath-controls"><button className="btn btn-primary" onClick={() => setBreathing(v => !v)}>{breathing ? <><Pause size={16}/> Pausar</> : <><Play size={16}/> {cycles > 0 ? 'Continuar' : 'Iniciar'}</>}</button><button className="btn btn-outline" onClick={resetBreathing}><RotateCcw size={15}/> Reiniciar</button></div><p className="breath-footnote">Você pode interromper a qualquer momento. Não é necessário prender a respiração.</p></div>
        </div></section>

      <section className="quote-section"><div className="container quote-inner"><div className="quote-icon"><Sparkles size={25}/></div><span className="section-kicker">UM LEMBRETE PARA LEVAR COM VOCÊ</span><blockquote>“{quotes[quoteIndex]}”</blockquote><button className="btn btn-quote" onClick={nextQuote}>Nova mensagem <RotateCcw size={15}/></button><span className="quote-decoration">✳</span></div></section>

      <section id="apoio" className="support section-pad section-anchor"><div className="container"><div className="support-heading"><div><span className="section-kicker">06 / VOCÊ NÃO PRECISA PASSAR POR ISSO SOZINHO</span><h2>Estender a mão<br/>também é <em>coragem.</em></h2></div><p>Conversar com alguém pode ser um primeiro passo importante. Você merece ser ouvido com respeito e sem julgamentos.</p></div>
        <div className="support-grid"><div className="support-card support-people"><div className="support-card-icon"><HeartHandshake size={25}/></div><h3>Comece com alguém<br/>em quem confia.</h3><p>Pode ser um familiar, professor, coordenação escolar, pessoa adulta de confiança ou profissional de saúde.</p><div className="people-chips"><span><Users size={14}/> Família</span><span><GraduationCap size={14}/> Escola</span><span><Brain size={14}/> Psicólogo</span></div></div>
          <div className="support-card support-health"><div className="support-card-icon"><HandHeart size={25}/></div><h3>Onde buscar<br/>atendimento?</h3><p>As Unidades Básicas de Saúde (UBS) são uma porta de entrada para o SUS. Uma equipe de saúde pode acolher você e orientar os próximos passos, inclusive encaminhamentos quando necessários.</p><a href="https://meususdigital.saude.gov.br/" target="_blank" rel="noreferrer" className="text-link">Acesse o Meu SUS Digital <ArrowUpRight size={15}/></a></div>
        </div>
        <div className="urgent"><div className="urgent-icon"><Phone size={22}/></div><div className="urgent-copy"><span>SE VOCÊ ESTÁ EM PERIGO OU PENSA EM SE MACHUCAR</span><h3>Procure ajuda agora. Você não precisa lidar com isso sozinho.</h3><p>Se houver risco imediato, procure um pronto-socorro ou peça a alguém de confiança para ficar com você e ajudar a buscar atendimento.</p><div className="urgent-numbers"><a href="tel:192"><strong>192</strong><span>SAMU · urgência médica</span></a><a href="https://cvv.org.br/ligue-188-3/" target="_blank" rel="noreferrer"><strong>188</strong><span>CVV · apoio emocional</span></a><a href="tel:190"><strong>190</strong><span>Polícia · perigo imediato</span></a></div><small>O CVV oferece apoio emocional gratuito. Em emergência médica, ligue 192 ou vá a um serviço de urgência. Se possível, conte a alguém próximo o que está acontecendo.</small></div></div>
        <p className="support-disclaimer"><ShieldCheck size={15}/> O Entre Nós é um projeto educativo. Não substitui acompanhamento psicológico, médico ou atendimento de emergência.</p>
      </div></section>

      <section id="sobre" className="about section-pad section-anchor"><div className="container about-grid"><div className="about-main"><span className="section-kicker">07 / DE ONDE VEM ESTE ACOLHIMENTO</span><h2>Conheça o<br/><em>Entre Nós.</em></h2><p>O projeto Entre Nós surgiu com o objetivo de promover a conscientização sobre saúde mental na vida dos estudantes, considerando os desafios enfrentados no ambiente escolar, como cobranças acadêmicas, provas, dificuldades de relacionamento, inseguranças, preocupações com o futuro e pressão social.</p><p>A plataforma utiliza a tecnologia como ferramenta de informação, conscientização e acolhimento, oferecendo conteúdos educativos e recursos interativos que incentivam o autoconhecimento, o autocuidado e a busca por ajuda.</p><div className="objective"><span>OBJETIVO GERAL</span><p>Desenvolver um site interativo de conscientização e acolhimento sobre saúde mental na vida do estudante, promovendo o autocuidado, a reflexão emocional e o acesso a informações sobre apoio psicológico.</p></div><div className="objective"><span>OBJETIVOS ESPECÍFICOS</span><ul><li>Informar sobre a importância da saúde mental.</li><li>Apresentar fatores que influenciam o bem-estar no ambiente escolar.</li><li>Disponibilizar orientações e mensagens acolhedoras.</li><li>Incentivar o autocuidado e a busca por ajuda.</li></ul></div></div>
          <aside className="about-side"><div className="school-mark"><GraduationCap size={29}/><span>PROJETO INTEGRADOR</span></div><h3>Feito com propósito,<br/>pensado com carinho.</h3><div className="academic-info"><span>ESCOLA</span><strong>CETI Desembargador José de Arimathéa Tito</strong></div><div className="academic-info"><span>CURSO</span><strong>Técnico em Informática para Internet</strong></div><div className="academic-info"><span>PROFESSOR</span><strong>Fábio Mamede</strong></div><div className="academic-info"><span>INTEGRANTES</span><strong>Ellane Mikele<br/>Francisca Vitória<br/>Letícia Emanuela<br/>Letícia Gabrielly<br/>Maria Viviane</strong></div><div className="about-stamp">COM AFETO <Heart size={14} fill="currentColor"/></div></aside>
        </div></section>

      <section className="sources section-pad"><div className="container sources-inner"><div><span className="section-kicker">PARA SABER MAIS</span><h2>Informação também<br/>é uma forma de <em>cuidado.</em></h2><p>Consulte fontes institucionais para ampliar seus conhecimentos sobre saúde mental e políticas de cuidado.</p></div><div className="source-links"><a href="https://www.paho.org/pt/topicos/saude-mental" target="_blank" rel="noreferrer"><span>01</span> Organização Pan-Americana da Saúde (OPAS) <ExternalLink size={15}/></a><a href="https://www.gov.br/mec/pt-br" target="_blank" rel="noreferrer"><span>02</span> Ministério da Educação (MEC) <ExternalLink size={15}/></a><a href="https://www.unicef.org/brazil/saude-mental" target="_blank" rel="noreferrer"><span>03</span> UNICEF Brasil <ExternalLink size={15}/></a><a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14819.htm" target="_blank" rel="noreferrer"><span>04</span> Lei nº 14.819, de 16 de janeiro de 2024 <ExternalLink size={15}/></a><a href="https://www.gov.br/saude/pt-br/composicao/saes/samu-192/samu-192" target="_blank" rel="noreferrer"><span>05</span> Ministério da Saúde · SAMU 192 <ExternalLink size={15}/></a></div></div></section>
    </main>

    <footer className="footer"><div className="container footer-top"><button className="brand footer-brand" onClick={() => go('inicio')}><span className="brand-mark"><Heart size={19} fill="currentColor"/></span><span>entre nós<span className="brand-dot">.</span><small>UM ESPAÇO PARA VOCÊ</small></span></button><p>Um espaço para sentir, refletir<br/>e cuidar de você.</p><button className="back-top" onClick={() => go('inicio')}>VOLTAR AO TOPO <ArrowUpRight size={15}/></button></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} ENTRE NÓS · PROJETO INTEGRADOR</span><span>FEITO COM <Heart size={12} fill="currentColor"/> E ACOLHIMENTO</span></div></footer>
  </div>
}

function LockIcon() { return <ShieldCheck size={13}/> }

export default App
