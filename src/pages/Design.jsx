import { useState } from 'react'
import PageBio, { Mark } from '../components/PageBio'
import Tabs from '../components/Tabs'
import ProductCard from '../components/ProductCard'
import Card from '../components/Card'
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
      <div className="py-sp-24">
        <Container>
          <div className="flex justify-center">
            <Tabs
              tabs={TAB_OPTIONS}
              active={activeTab}
              onChange={setActiveTab}
            />
          </div>
        </Container>
      </div>

      {/* ── Tab content ───────────────────────────────────────────────────── */}
      <Section>
        <Container>
          {activeTab === 'work' ? (
            <div className="flex flex-col">
              {workProjects.map((project) => (
                <ProductCard
                  key={project.id}
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                  year={project.year}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-sp-24">
              {experiments.map((item) => (
                <Card key={item.id}>
                  <Card.Image alt={item.title} />
                  <div className="flex items-center justify-between">
                    <Card.Title>{item.title}</Card.Title>
                    <span className="type-body-sm text-text-highlight opacity-60">
                      {item.year}
                    </span>
                  </div>
                  <Card.Body>{item.description}</Card.Body>
                </Card>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  )
}
