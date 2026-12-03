'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import contentData from '../../../src/data/content.json';

const DEFAULT_PROJECTS = [
  {
    title: 'SHATRIP - Smart City Hub',
    category: 'Intelligent Transportation',
    tech: ['Python', 'OpenCV', 'Deep Learning'],
    desc: 'A comprehensive multidisciplinary traffic management platform focusing on autonomous signal control and data orchestration.',
    gh: '#',
    demo: '#',
  },
];

const DEFAULT_CATEGORIES = [
  {
    label: 'Materials',
    iconName: 'FolderOpen',
    resources: [],
  },
];

export default function PortfolioPage() {
  const projects = contentData.projects.projects?.length
    ? contentData.projects.projects
    : DEFAULT_PROJECTS;
  const categories = contentData.contents.categories?.length
    ? contentData.contents.categories
    : DEFAULT_CATEGORIES;
  const projectTab = { key: 'projects', label: 'Projects', iconName: 'FolderGit2', count: projects.length };
  const resourceTabs = categories.map((category) => ({
    key: category.label.trim(),
    label: category.label.trim(),
    iconName: category.iconName,
    count: category.resources?.length ?? 0,
  }));
  const tabs = [
    ...resourceTabs.filter((tab) => tab.key === 'Materials'),
    projectTab,
    ...resourceTabs.filter((tab) => tab.key !== 'Materials'),
  ];
  const [activeCategory, setActiveCategory] = useState(tabs[0].key);
  const selectedCategory = categories.find((category: any) => category.label.trim() === activeCategory);

  return (
    <div className="inner-page-lansman animate-in">
      <div className="container">
        <header className="page-header-minimal">
          <h1 className="page-title-display">Portfolio.</h1>
          <p className="page-sub-display">
            Materials, projects, publications, and technical resources.
          </p>
        </header>

        <section className="portfolio-section portfolio-resources">
          <nav className="portfolio-category-tabs" aria-label="Portfolio categories">
            {tabs.map(({ key, label, iconName, count }) => {
              const Icon = (LucideIcons as any)[iconName] || LucideIcons.ExternalLink;
              return (
                <button
                  type="button"
                  key={key}
                  className={`portfolio-category-tab ${activeCategory === key ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(key)}
                  aria-selected={activeCategory === key}
                >
                  <Icon size={20} />
                  <span>{label}</span>
                  <small>{count}</small>
                </button>
              );
            })}
          </nav>

          {activeCategory === 'projects' ? (
            <div className="portfolio-tab-content">
              <div className="projects-launch-grid">
                {projects.map((project: any, index: number) => (
                  <article key={index} className="project-launch-card">
                    <h3 className="project-launch-title">{project.title}</h3>
                    <p className="project-launch-desc">{project.desc}</p>
                    <div className="project-tech-stack">
                      {(Array.isArray(project.tech) ? project.tech : String(project.tech || '').split(',')).map((technology: string, techIndex: number) =>
                        technology.trim() ? <span key={techIndex} className="tech-pill-tag">{technology.trim()}</span> : null
                      )}
                    </div>
                    <div className="portfolio-card-actions">
                      <a
                        href={project.gh && project.gh !== '#' ? project.gh : project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="portfolio-card-link"
                        aria-label={`Go to ${project.title}`}
                      >
                        Visit <ArrowRight size={16} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : selectedCategory ? (
            <div className="portfolio-tab-content content-category-group">
              <div className="category-items-grid">
                {(selectedCategory.resources || []).map((resource: any, resourceIndex: number) => (
                  <a key={resourceIndex} href={resource.link} target="_blank" rel="noopener noreferrer" className="resource-card-modern">
                    <div className="resource-info">
                      <h3 className="resource-title">{resource.title}</h3>
                      <p className="resource-desc text-muted">{resource.desc}</p>
                      <div className="resource-tags">
                        {(resource.tags || []).map((tag: string, tagIndex: number) => (
                          <span key={tagIndex} className="resource-tag-pill">{tag}</span>
                        ))}
                      </div>
                    </div>
                    <span className="resource-action-link" aria-label={`Go to ${resource.title}`}>
                      <span>Visit</span>
                      <ArrowRight size={18} />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
