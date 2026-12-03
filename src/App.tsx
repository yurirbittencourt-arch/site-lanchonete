import { useEffect, useState } from 'react'

const menu = [
  ['X-Salada', 'O clássico que salva qualquer fome.', 18],
  ['X-Bacon', 'Crocância com superpoderes.', 22],
  ['Batata frita', 'Douradas, crocantes e imbatíveis.', 12],
  ['Refrigerante lata', 'Um reforço gelado para a missão.', 6],
  ['Suco natural', 'Energia natural para o seu dia.', 8],
] as const
const heroes = ['Superman', 'Batman', 'Homem-Aranha', 'Homem de Ferro', 'Lanterna Verde', 'Aquaman']
const links = [['cardapio','Cardápio'],['brindes','Bonecos Brinde'],['pedido','Pedido'],['festas','Festas']]
const money = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const button = 'inline-flex min-h-11 items-center justify-center bg-[#DC2626] px-5 py-2 font-bold text-white hover:bg-red-800'
const field = 'mt-1 min-h-11 w-full rounded border border-slate-500 bg-white px-3 py-2 text-[#111827]'

function Picture({src, alt, className}: {src: string; alt: string; className: string}) {
  const [failed, setFailed] = useState(false)
  return failed ? <span className={`grid place-items-center bg-slate-800 p-2 text-center text-white ${className}`}>{alt || 'Ilustração indisponível'}</span> : <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />
}

function Heading({tag, title, text}: {tag: string; title: string; text?: string}) {
  return <div className="mb-7 text-center"><span className="tag">{tag}</span><h2 className="mt-3 text-4xl sm:text-5xl">{title}</h2>{text && <p className="mt-2">{text}</p>}</div>
}

export default function App() {
  useEffect(() => {
    document.documentElement.lang = 'pt-BR'
    document.title = 'Sabor da Ilha | Lanchonete em São José'
  }, [])
  const [counts, setCounts] = useState([0,0,0,0,0])
  const [submitted, setSubmitted] = useState(false)
  const subtotal = menu.reduce((sum, item, i) => sum + item[2] * counts[i], 0)
  const discount = subtotal > 50 ? subtotal / 10 : 0
  const count = counts.reduce((sum, n) => sum + n, 0)
  const today = new Date()
  const minDate = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`
  function quantity(i: number, n: number) {
    setCounts(previous => previous.map((value, index) => index === i ? Math.min(99, Math.max(0, Math.trunc(n) || 0)) : value))
  }
  return <>
    <header className="border-b-4 border-[#FACC15] bg-[#1E3A8A] text-white">
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 py-2">
        <a href="#" className="flex min-h-11 items-center gap-3" aria-label="Sabor da Ilha, início"><span className="bolt" aria-hidden="true">ϟ</span><span><strong className="brand block">Sabor da Ilha</strong><span className="block text-xs font-bold tracking-[.18em] text-yellow-300">LANCHONETE</span></span></a>
        <nav aria-label="Menu principal" className="flex flex-wrap items-center gap-x-4 sm:gap-x-7">{links.map(([id,label]) => <a className="flex min-h-11 items-center text-sm font-bold hover:text-yellow-300" key={id} href={`#${id}`}>{label}{id === 'pedido' && count > 0 ? ` (${count})` : ''}</a>)}</nav>
      </div>
    </header>
    <main>
      <section className="hero overflow-hidden bg-[#142963] text-white">
        <div className="shell relative grid items-center md:min-h-[450px] md:grid-cols-[1fr_1fr]">
          <div className="relative z-10 py-10 md:py-14">
            <span className="tag">ϟ &nbsp; O QG DA MELHOR FOME</span>
            <h1 className="mt-5 text-[clamp(3rem,6.4vw,5.6rem)] leading-[.92]">O QG dos Melhores<br className="hidden lg:block" /> Lanches <em>de São José!</em></h1>
            <p className="mt-5 max-w-sm text-base sm:text-lg">Peça seu lanche e colecione os bonecos oficiais dos heróis!</p>
            <div className="mt-6 flex flex-wrap gap-3"><a className={`${button} punch`} href="#cardapio">Ver cardápio <span aria-hidden="true">&nbsp; →</span></a><a className="inline-flex min-h-11 items-center border-2 border-white px-4 font-bold hover:bg-white hover:text-[#111827]" href="#brindes">Ver coleção</a></div>
          </div>
          <div className="hero-art relative h-[255px] md:h-full" aria-hidden="true">
            <div className="burst" />
            <Picture src="/hero-2.webp" alt="" className="absolute bottom-0 left-[-3%] h-[86%] w-[60%] object-contain object-bottom drop-shadow-xl" />
            <Picture src="/hero-1.webp" alt="" className="absolute bottom-[-12%] left-[15%] h-[111%] w-[65%] object-contain object-bottom drop-shadow-xl" />
            <Picture src="/hero-3.webp" alt="" className="absolute bottom-[-2%] right-[-7%] h-[65%] w-[65%] object-contain object-bottom drop-shadow-xl" />
            <span className="brand absolute right-1 top-[13%] rotate-12 text-4xl text-yellow-300 md:text-6xl">POW!</span>
          </div>
        </div>
      </section>
      <aside className="border-y-2 border-[#111827] bg-[#FACC15] px-4 py-3 text-center font-extrabold uppercase tracking-wide">ϟ &nbsp; Sabor épico <span className="mx-2" aria-hidden="true">✦</span> Brindes lendários</aside>
      <section id="cardapio" className="shell py-12 sm:py-16">
        <Heading tag="01 / O CARDÁPIO" title="Cardápio dos Heróis" text="Escolha seu reforço e derrote a fome." />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {menu.map(([name, desc, price], i) => <article key={name} className="comic flex min-w-0 flex-col bg-white">
            <div className="relative"><Picture src={`/food-${i}.webp`} alt={name} className="aspect-[1.28] w-full border-b-2 border-[#111827] object-cover" /><span className="tag absolute left-2 top-2">0{i+1}</span></div>
            <div className="flex flex-1 flex-col p-3"><h3 className="text-2xl leading-none">{name}</h3><p className="mb-3 mt-2 text-sm">{desc}</p><div className="mt-auto flex flex-wrap items-center justify-between gap-x-1"><strong className="text-lg text-[#B91C1C]">{money(price)}</strong><button type="button" className={`${button} w-11 !px-0 text-xl`} aria-label={`Adicionar ${name} ao pedido`} onClick={() => quantity(i,counts[i]+1)}>+</button></div></div>
          </article>)}
        </div>
        <p className="mt-4 text-center text-sm font-bold" aria-live="polite">{count > 0 && <a href="#pedido" className="underline">{count} {count === 1 ? 'item no pedido' : 'itens no pedido'} · Ver pedido →</a>}</p>
      </section>
      <section id="brindes" className="dots border-y-2 border-[#111827] bg-[#DBEAFE] py-12 sm:py-16">
        <div className="shell"><Heading tag="02 / A COLEÇÃO" title="🎁 Colecione os Bonecos dos Heróis de Brinde!" text="Seis heróis para formar a sua própria equipe." />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">{heroes.map((name,i) => <article key={name} className="comic overflow-hidden bg-white"><div className={`relative hero-tile tile-${i}`}><span className="tag absolute left-2 top-2 z-10">0{i+1}</span><Picture src={`/hero-${i+1}.webp`} alt={name} className={`h-full w-full ${i === 3 || i === 4 ? 'object-cover object-[center_24%]' : 'object-contain object-bottom pt-3'}`} /></div><h3 className="border-t-2 border-[#111827] px-3 py-2 text-center text-2xl leading-none sm:text-3xl">{name}</h3></article>)}</div>
        </div>
      </section>
      <section id="pedido" className="shell py-12 sm:py-16">
        <Heading tag="03 / A MISSÃO" title="Monte seu Pedido" />
        <p className="comic mb-6 bg-[#FACC15] p-4 font-bold">ϟ &nbsp; PODER EXTRA: Pedidos acima de R$ 50,00 ganham 10% de desconto!</p>
        <div className="grid items-start gap-5 md:grid-cols-[1.5fr_1fr]">
          <div className="comic divide-y divide-slate-300 bg-white px-4">{menu.map(([name,,price],i) => <label key={name} className="flex items-center justify-between gap-3 py-3"><span className="font-bold">{name}<span className="block text-sm font-normal">{money(price)}</span></span><input aria-label={`Quantidade de ${name}`} type="number" min="0" max="99" step="1" className="min-h-11 w-20 rounded border border-slate-500 px-2 text-center" value={counts[i]} onChange={e=>quantity(i,Number(e.target.value))} /></label>)}</div>
          <div className="comic bg-[#1E3A8A] p-5 text-white"><h3 className="mb-4 text-3xl">Resumo do pedido</h3><dl aria-live="polite" className="space-y-3"><div className="flex justify-between gap-2"><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div><div className="flex justify-between gap-2"><dt>Desconto (10%)</dt><dd>{discount ? '− ' : ''}{money(discount)}</dd></div><div className="flex justify-between gap-2 border-t border-blue-300 pt-3 text-lg font-bold text-yellow-300"><dt>Total a pagar</dt><dd>{money(subtotal-discount)}</dd></div></dl><p className="mt-4 text-sm">Simulação: nenhum pedido é enviado.</p></div>
        </div>
      </section>
      <section id="festas" className="dots border-t-2 border-[#111827] bg-blue-100 py-12 sm:py-16">
        <div className="shell"><Heading tag="04 / EVENTO ESPECIAL" title="Orçamento para Festas" text="Planeje sua próxima festa com sabor de aventura." />
          <form className="comic mx-auto grid max-w-2xl gap-4 bg-white p-4 sm:grid-cols-2 sm:p-7" onChange={() => setSubmitted(false)} onSubmit={e=>{e.preventDefault(); setSubmitted(true)}}>
            <label className="text-sm font-bold">Nome<input name="nome" autoComplete="name" required className={field} /></label>
            <label className="text-sm font-bold">E-mail<input name="email" type="email" autoComplete="email" required className={field} /></label>
            <label className="text-sm font-bold">Data do evento<input name="data" type="date" min={minDate} required className={field} /></label>
            <label className="text-sm font-bold sm:col-span-2">Mensagem<textarea name="mensagem" rows={4} required className={field} /></label>
            <button className={`${button} sm:justify-self-start`} type="submit">Solicitar Orçamento</button>
            <p role="status" className="text-sm sm:col-span-2">{submitted ? 'Dados validados nesta sessão. Nenhuma solicitação foi enviada.' : 'Formulário demonstrativo: os dados não são enviados nem armazenados.'}</p>
          </form>
        </div>
      </section>
    </main>
    <footer className="bg-[#0F172A] py-8 text-white"><div className="shell grid gap-5 sm:grid-cols-3"><div><p className="brand text-yellow-300">ϟ Sabor da Ilha</p><p>São José – SC</p></div><div><strong>Horário de funcionamento</strong><p>A confirmar com a lanchonete.</p></div><div><strong>Créditos das imagens</strong><p>Ilustrações fornecidas no projeto. Fotos ilustrativas do cardápio geradas por IA.</p></div></div></footer>
  </>
}
