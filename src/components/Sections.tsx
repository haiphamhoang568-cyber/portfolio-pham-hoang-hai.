import { BookOpen, CircuitBoard, Code2, Search, Wrench } from 'lucide-react';
import { useState } from 'react';
import DetailDialog from './DetailDialog';
import { disciplines, education, notes, projects, skills, ui } from '../data';
import type { Discipline, Lang, Note, Project } from '../data';

const disciplineNames = Object.keys(disciplines) as Discipline[];
const icons = { mechanical: Wrench, controls: CircuitBoard, software: Code2 };
type FieldFilter = Discipline | 'all';

const comparable = (value: string) =>
  value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd').trim();

function matches(query: string, fields: readonly string[]) {
  return fields.some(field => comparable(field).includes(comparable(query)));
}

function Tags({ tags }: { tags: readonly string[] }) {
  return <ul className="tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>;
}

export function About({ lang }: { lang: Lang }) {
  return (
    <section className="section about-section" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="wrap about-layout">
        <div className="section-heading">
          <h2 id="about-title">{ui.about[lang]}</h2>
          <p>{ui.aboutText[lang]}</p>
        </div>
        <dl className="about-stats">
          <div><dt>{ui.projectCount[lang]}</dt><dd>{projects.length}</dd></div>
          <div><dt>{ui.skillCount[lang]}</dt><dd>{skills.length}</dd></div>
        </dl>
      </div>
    </section>
  );
}

export function Skills({ lang }: { lang: Lang }) {
  const [field, setField] = useState<FieldFilter>('all');
  const visible = skills.filter(skill => field === 'all' || skill.field === field);

  return (
    <section className="section" id="skills" tabIndex={-1} aria-labelledby="skills-title">
      <div className="wrap">
        <div className="section-heading section-tools">
          <h2 id="skills-title">{ui.skills[lang]}</h2>
          <div className="filter-buttons" role="group" aria-label={ui.projectFilter[lang]}>
            <button type="button" aria-pressed={field === 'all'} onClick={() => setField('all')}>{ui.all[lang]}</button>
            {disciplineNames.map(name => (
              <button type="button" key={name} aria-pressed={field === name} onClick={() => setField(name)}>
                {disciplines[name][lang]}
              </button>
            ))}
          </div>
        </div>
        <ul className="skills-list">
          {visible.map(skill => {
            const Icon = icons[skill.field];
            return (
              <li key={skill.name.en}>
                <span className="skill-icon"><Icon size={21} aria-hidden="true" /></span>
                <div><h3>{skill.name[lang]}</h3><p>{skill.description[lang]}</p></div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Projects({ lang }: { lang: Lang }) {
  const [query, setQuery] = useState('');
  const [field, setField] = useState<FieldFilter>('all');
  const [selected, setSelected] = useState<Project | null>(null);
  const visible = projects.filter(project =>
    (field === 'all' || project.field === field) &&
    matches(query, [project.title[lang], project.summary[lang], disciplines[project.field][lang], ...project.tags]),
  );

  return (
    <section className="section projects-section" id="projects" tabIndex={-1} aria-labelledby="projects-title">
      <div className="wrap">
        <div className="section-heading section-tools">
          <h2 id="projects-title">{ui.projects[lang]}</h2>
          <div className="field-controls">
            <label className="search-field">
              <Search size={19} aria-hidden="true" />
              <input type="search" value={query} onChange={event => setQuery(event.target.value)} aria-label={ui.projectSearch[lang]} placeholder={ui.projectSearch[lang]} />
            </label>
            <label className="select-field">
              <select value={field} onChange={event => setField(event.target.value as FieldFilter)} aria-label={ui.projectFilter[lang]}>
                <option value="all">{ui.all[lang]}</option>
                {disciplineNames.map(name => <option key={name} value={name}>{disciplines[name][lang]}</option>)}
              </select>
            </label>
          </div>
        </div>
        {visible.length === 0 && <p className="empty" role="status">{ui.projectEmpty[lang]}</p>}
        <div className="project-grid">
          {visible.map(project => {
            const Icon = icons[project.field];
            return (
              <article className="project-card" key={project.id}>
                <div className="project-meta">
                  <span className="discipline"><Icon size={17} aria-hidden="true" />{disciplines[project.field][lang]}</span>
                  <span className="project-status">{project.status[lang]}</span>
                </div>
                <h3>{project.title[lang]}</h3>
                <p>{project.summary[lang]}</p>
                <Tags tags={project.tags} />
                <button className="text-button" type="button" onClick={() => setSelected(project)} aria-haspopup="dialog" aria-label={ui.projectDetails[lang] + ' · ' + project.title[lang]}>
                  {ui.projectDetails[lang]}
                </button>
              </article>
            );
          })}
        </div>
        {selected && (
          <DetailDialog key={selected.id} title={selected.title[lang]} closeLabel={ui.close[lang]} onDismiss={() => setSelected(null)}>
            <p className="dialog-intro">{selected.summary[lang]}</p>
            <ul className="detail-list">{selected.details.map(detail => <li key={detail.en}>{detail[lang]}</li>)}</ul>
            <Tags tags={selected.tags} />
            <div className="detail-actions">
              {selected.demo && (
                <a className="button primary" href="#telemetry" onClick={() => setSelected(null)}>{ui.plcDemo[lang]}</a>
              )}
              {selected.liveUrl && <a className="button primary" href={selected.liveUrl}>{ui.liveProject[lang]}</a>}
              {selected.sourceUrl && <a className="button secondary" href={selected.sourceUrl}>GitHub</a>}
            </div>
          </DetailDialog>
        )}
      </div>
    </section>
  );
}

export function Education({ lang }: { lang: Lang }) {
  return (
    <section className="section" id="experience" tabIndex={-1} aria-labelledby="education-title">
      <div className="wrap education-layout">
        <div className="section-heading"><h2 id="education-title">{ui.education[lang]}</h2></div>
        <ol className="timeline">
          {education.map(item => (
            <li key={item.label.en}>
              <span className="timeline-label">{item.label[lang]}</span>
              <div><h3>{item.title[lang]}</h3><p>{item.body[lang]}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Notes({ lang }: { lang: Lang }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Note | null>(null);
  const visible = notes.filter(note => matches(query, [note.topic[lang], note.title[lang], note.preview[lang]]));

  return (
    <section className="section notes-section" id="blog" tabIndex={-1} aria-labelledby="notes-title">
      <div className="wrap">
        <div className="section-heading section-tools">
          <h2 id="notes-title">{ui.notes[lang]}</h2>
          <label className="search-field notes-search">
            <Search size={19} aria-hidden="true" />
            <input type="search" value={query} onChange={event => setQuery(event.target.value)} aria-label={ui.noteSearch[lang]} placeholder={ui.noteSearch[lang]} />
          </label>
        </div>
        {visible.length === 0 && <p className="empty" role="status">{ui.noteEmpty[lang]}</p>}
        <div className="notes-grid">
          {visible.map(note => (
            <article className="note-card" key={note.id}>
              <p className="discipline"><BookOpen size={17} aria-hidden="true" />{note.topic[lang]}</p>
              <h3>{note.title[lang]}</h3>
              <p>{note.preview[lang]}</p>
              <button className="text-button" type="button" onClick={() => setSelected(note)} aria-haspopup="dialog" aria-label={ui.noteDetails[lang] + ' · ' + note.title[lang]}>
                {ui.noteDetails[lang]}
              </button>
            </article>
          ))}
        </div>
        {selected && (
          <DetailDialog key={selected.id} title={selected.title[lang]} closeLabel={ui.close[lang]} onDismiss={() => setSelected(null)}>
            {selected.paragraphs.map(paragraph => <p key={paragraph.en}>{paragraph[lang]}</p>)}
          </DetailDialog>
        )}
      </div>
    </section>
  );
}
