import { useState } from 'react'
import PageBio, { Mark } from '../components/PageBio'
import Tabs from '../components/Tabs'
import ProductCard from '../components/ProductCard'
import Container from '../components/Container'
import Section from '../components/Section'
import { workProjects, experiments } from '../data/design'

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
        <Section>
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
    </>
  )
}
