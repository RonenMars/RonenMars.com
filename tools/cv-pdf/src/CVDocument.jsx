import { S } from './styles.js';
import { GitHubIcon, LinkedInIcon, YouTubeIcon, MediumIcon } from './icons.jsx';

const Separator = () => <span style={{ margin: '0 8pt', color: '#c2c9d0' }}>/</span>;

const TalkLink = ({ href, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener"
    title={label}
    style={{ display: 'inline-flex', alignItems: 'center', gap: '2.5pt' }}
  >
    <YouTubeIcon />
    <span style={S.linkSmall}>{label}</span>
  </a>
);

const Job = ({ job, last }) => (
  <div style={{ marginBottom: last ? 0 : '2pt' }}>
    <div style={S.jobRow}>
      <div style={S.jobTitle}>
        {job.title} <span style={S.dot}>·</span>{' '}
        {job.companyUrl ? (
          <a href={job.companyUrl} style={S.companyLink}>
            <GitHubIcon />
            {job.company}
          </a>
        ) : (
          <span style={S.company}>{job.company}</span>
        )}
      </div>
      <div style={S.dates}>{job.dates}</div>
    </div>
    <ul style={{ margin: '3pt 0 0' }}>
      {job.bullets.map((text, i) => (
        <li key={i} style={{ ...S.bullet, marginBottom: i === job.bullets.length - 1 ? 0 : '1pt' }}>
          <span style={S.chevron}>›</span>
          {text}
        </li>
      ))}
    </ul>
  </div>
);

export default function CVDocument({ cv }) {
  return (
    <div
      className="cv-page"
      style={{
        width: '210mm',
        minHeight: 0,
        margin: '28px auto',
        padding: '7mm 14mm 5mm',
        background: '#fff',
        boxShadow: '0 4px 32px rgba(15,23,32,.14)',
        color: '#1f2933',
        fontSize: '8.7pt',
        lineHeight: 1.5,
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      <header style={{ marginBottom: '4pt' }}>
        <h1
          style={{
            margin: 0,
            fontSize: '26pt',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1,
            color: '#10171f',
          }}
        >
          {cv.name}
        </h1>
        <div
          style={{
            marginTop: '5pt',
            fontSize: '12.5pt',
            fontWeight: 600,
            letterSpacing: '-0.01em',
            color: '#075985',
          }}
        >
          {cv.headline}
        </div>
        <p
          style={{
            margin: '3pt 0 0',
            maxWidth: '165mm',
            fontSize: '9pt',
            lineHeight: 1.4,
            color: '#4a5560',
          }}
        >
          {cv.tagline}
        </p>
        <div
          style={{
            marginTop: '6pt',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '6pt 0',
            fontSize: '8pt',
            color: '#5b6770',
          }}
        >
          <span>{cv.location}</span>
          <Separator />
          <a href={`mailto:${cv.email}`} style={S.link}>
            {cv.email}
          </a>
          <Separator />
          <a href={`tel:${cv.phoneHref}`} style={S.link}>
            {cv.phone}
          </a>
          <Separator />
          <a href={`https://${cv.linkedin}`} style={{ ...S.link, display: 'inline-flex', alignItems: 'center', gap: '3.5pt' }}>
            <LinkedInIcon />
            {cv.linkedin}
          </a>
          <Separator />
          <a href={`https://${cv.github}`} style={{ ...S.link, display: 'inline-flex', alignItems: 'center', gap: '3.5pt' }}>
            <GitHubIcon size={9} />
            {cv.github}
          </a>
        </div>
      </header>

      <div style={S.rule} />

      <section style={S.section}>
        <h2 style={S.h2}>Profile</h2>
        <p style={{ margin: 0, fontSize: '8.8pt', lineHeight: 1.4, color: '#3a4651' }}>{cv.profile}</p>
      </section>

      <div style={S.rule} />

      <section style={{ padding: '3pt 0 2pt' }}>
        <h2 style={{ ...S.h2, margin: '0 0 5pt' }}>Work Experience</h2>
        {cv.jobs.map((job, i) => (
          <Job key={job.company} job={job} last={i === cv.jobs.length - 1} />
        ))}
      </section>

      <div style={S.rule} />

      <section style={S.section}>
        <h2 style={{ ...S.h2, margin: '0 0 4pt' }}>Open-Source, Talks &amp; Community</h2>
        <div style={{ marginBottom: '3pt' }}>
          <a
            href={cv.openSource.url}
            target="_blank"
            rel="noopener"
            style={{ ...S.companyLink, fontSize: '9pt', fontWeight: 700 }}
          >
            <GitHubIcon />
            {cv.openSource.name}
          </a>
          <span style={S.body}> - {cv.openSource.description}</span>
        </div>
        <div>
          <span style={{ fontSize: '9pt', fontWeight: 700, color: '#10171f' }}>Community</span>
          <span style={S.body}> - {cv.community.summary}</span>
          <span style={{ display: 'inline-flex', gap: '4pt', verticalAlign: 'middle', marginLeft: '4pt' }}>
            {cv.community.talks.map((talk) => (
              <TalkLink key={talk.href} {...talk} />
            ))}
          </span>
          <span style={S.body}> {cv.community.writing}</span>
          <a
            href={cv.community.article.href}
            target="_blank"
            rel="noopener"
            title="Read on Medium"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '2.5pt',
              verticalAlign: 'middle',
              marginLeft: '4pt',
            }}
          >
            <MediumIcon />
            <span style={S.linkSmall}>{cv.community.article.label}</span>
          </a>
          .
        </div>
      </section>

      <div style={S.rule} />

      <section style={S.section}>
        <h2 style={S.h2}>Technical Expertise</h2>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2.5pt',
            fontSize: '8pt',
            lineHeight: 1.4,
          }}
        >
          {cv.skills.map(([label, items]) => (
            <div key={label}>
              <span style={S.skillLabel}>{label}</span>
              <span style={{ color: '#3a4651' }}>{items}</span>
            </div>
          ))}
        </div>
      </section>

      <div style={S.rule} />

      <section style={{ padding: '3pt 0 0' }}>
        <h2 style={S.h2}>{cv.military ? 'Education & Military Service' : 'Education'}</h2>
        <div style={S.jobRow}>
          <div>
            <span style={{ fontSize: '9.5pt', fontWeight: 700, color: '#10171f' }}>
              {cv.education.degree}
            </span>
            <span style={S.body}> - {cv.education.school}</span>
          </div>
          <div style={S.dates}>{cv.education.dates}</div>
        </div>
        {(cv.military || cv.languages) && (
          <div style={{ fontSize: '8pt', color: '#3a4651', marginTop: '3pt' }}>
            {cv.military && (
              <>
                <span style={S.skillLabel}>Military Service</span>
                {cv.military}
              </>
            )}
            {cv.military && cv.languages && <Separator />}
            {cv.languages && (
              <>
                <span style={S.skillLabel}>Languages</span>
                {cv.languages}
              </>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
