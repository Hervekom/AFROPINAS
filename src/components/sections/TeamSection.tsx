import { BRANCH_LOCATIONS, TEAM_MEMBERS } from '../../data/brand';
import { t } from '../../data/siteTexts';
import { SectionHeading } from '../brand/SectionHeading';
import { tr } from '../../lib/i18n';

/** The team, as entered in the admin area. Hidden while nobody has been added. */
export function TeamSection() {
  if (TEAM_MEMBERS.length === 0) return null;
  return (
    <section id="team" aria-label={tr('AFROPINAS team')} className="bg-[#050403] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t('team.eyebrow')} title={t('team.title')} align="center" />
        {t('team.text') ? (
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-[#E5DDD0]">{t('team.text')}</p>
        ) : null}
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => {
            const branch = BRANCH_LOCATIONS.find((item) => item.id === member.branchId);
            return (
              <li key={member.id} className="overflow-hidden rounded-[8px] border border-[#D4AA56]/32 bg-[#0A0806]">
                <img
                  src={member.photoSrc}
                  alt={`${member.name}, ${member.role}`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/5] w-full bg-[#120E0A] object-cover object-top"
                />
                <div className="p-3 sm:p-4">
                  <p className="font-display text-xl text-[#FFFFFF]">{member.name}</p>
                  <p className="text-xs text-[#D4AA56]">
                    {member.role}
                    {branch ? <span className="text-[#9A9082]"> · {branch.city.replace(/\s*City$/i, '')}</span> : null}
                  </p>
                  {member.bio ? <p className="mt-2 text-xs leading-relaxed text-[#D0C8BC]">{member.bio}</p> : null}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
