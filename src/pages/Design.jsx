import { useState } from 'react'
import PageBio, { Mark } from '../components/PageBio'
import Tabs from '../components/Tabs'
import ProductCard from '../components/ProductCard'
import Container, { PageColumns } from '../components/Container'
import Section from '../components/Section'
import { workProjects, experiments } from '../data/design'

const TESTIMONIALS = [
  {
    id: 1,
    quote:
      '"Martina is a very talented and hard working Product designer.\n\nI also admire her personal drawing practice, and advise you to look through her wonderful drawings."',
    credit: 'Kathy Kavan, Bauer Media',
  },
  {
    id: 2,
    quote:
      '"Martina is an excellent Senior UX designer. She is always able to offer a collaborative solution with the many stakeholders she has worked with from product leads to developers.\n\nShe is detailed in her research and presents her findings and design artefacts clearly and effectively to all levels of seniority. I can highly recommend Martina and know she will go on to do great things in the future."',
    credit: 'Aimee Parkes, Sky',
  },
  {
    id: 3,
    quote:
      '"Martina\'s work is world-class.\n\nShe has brought Green Lemon Company into line with all the latest trends in CX/UX as well as contribute significantly to our accessibility and usability programmes."',
    credit: 'Matt Thompsett, Green Lemon Company',
  },
]

const TAB_OPTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'experiments', label: 'Experiments' },
]

export default function Design() {
  const [activeTab, setActiveTab] = useState('work')

  return (
    <>
      {/* ── Centred bio statement ──────────────────────────────────────────── */}
      <PageBio>
        I've been designing for the past <Mark>6+</Mark> years. I specialise in{' '}
        <Mark>mapping complex ecosystems</Mark>. I help shape{' '}
        <Mark>product strategy</Mark>. I define{' '}
        <Mark>software/hardware interplay</Mark>. I design{' '}
        <Mark>creative workflows</Mark>. I balance{' '}
        <Mark>user needs &amp; business vision</Mark>. I{' '}
        <Mark>vibe code</Mark> and ship products.
      </PageBio>

      {/* ── Tab toggle ────────────────────────────────────────────────────── */}
      <Container>
        <div className="py-sp-24 flex justify-center">
          <Tabs
            tabs={TAB_OPTIONS}
            active={activeTab}
            onChange={setActiveTab}
          />
        </div>
      </Container>

      {/* ── Tab content ───────────────────────────────────────────────────── */}
      <Container>
        <Section className="!pb-0">
          {activeTab === 'work' ? (
            <div className="flex flex-col">
              {workProjects.map((project) => (
                <ProductCard
                  key={project.id}
                  title={project.title}
                  company={project.company}
                  to={project.to}
                  image={project.image}
                  imageContain={project.imageContain}
                  containBackgroundClass={project.containBackgroundClass}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col">
              {experiments.map((item) => (
                <ProductCard
                  key={item.id}
                  title={item.title}
                  company={item.company}
                  year={item.year}
                  image={item.image}
                  imageContain={item.imageContain}
                  containBackgroundClass={item.containBackgroundClass}
                  containImageClassName={item.containImageClassName}
                />
              ))}
            </div>
          )}
        </Section>
      </Container>

      <div className="py-[100px]">
        <Container>
          <div className="h-px w-full bg-brand-accent" aria-hidden />
        </Container>
      </div>

      {/* ── Testimonials ─────────────────────────────────────────────────────── */}
      <section className="pt-0 pb-[100px]">
        <Container>
          <h2 className="font-heading text-h2 leading-h2 font-regular text-text-base text-center mb-[50px]">
            What people are saying
          </h2>

          <PageColumns columns={3}>
            {TESTIMONIALS.map(({ id, quote, credit }) => (
              <div key={id} className="flex flex-col gap-sp-16">
                <p className="type-body-sm text-text-base whitespace-pre-line">
                  {quote}
                </p>
                <p className="type-body-sm text-text-highlight">— {credit}</p>
              </div>
            ))}
          </PageColumns>
        </Container>
      </section>
    </>
  )
}
