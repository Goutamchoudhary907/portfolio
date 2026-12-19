import { cn } from '@/lib/utils';
import Skill from '../common/Skill';
import Github from '../svgs/Github';
import LinkedIn from '../svgs/LinkedIn';
import Website from '../svgs/Website';
import X from '../svgs/X.jsx';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

const parseDescription = (text) => {
  return text.replace(/\*(.*?)\*/g, '<b>$1</b>');
};

export function ExperienceCard({ experience }) {
  return (
    <div className="flex flex-col gap-4">
      {/* Company Header */}
      <div className="flex flex-col gap-2 md:flex-row md:justify-between">
        {/* Left Side */}
        <div className="flex items-center gap-4">
          <img
            src={experience.image}
            alt={experience.company}
            width={100}
            height={100}
            className="size-12 rounded-md"
          />
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h3 className={cn('text-lg font-bold', experience.isBlur ? 'blur-[5px]' : 'blur-none')}>
                {experience.company}
              </h3>
              {experience.website && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href={experience.website} target="_blank" rel="noopener noreferrer" className="size-4 text-neutral-500">
                      <Website />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>Visit Website</TooltipContent>
                </Tooltip>
              )}
              {experience.x && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href={experience.x} target="_blank" rel="noopener noreferrer" className="size-4 text-neutral-500">
                      <X />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>Follow on X</TooltipContent>
                </Tooltip>
              )}
              {experience.linkedin && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href={experience.linkedin} target="_blank" rel="noopener noreferrer" className="size-4 text-neutral-500">
                      <LinkedIn />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>Connect on LinkedIn</TooltipContent>
                </Tooltip>
              )}
              {experience.github && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href={experience.github} target="_blank" rel="noopener noreferrer" className="size-4 text-neutral-500">
                      <Github />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>View GitHub</TooltipContent>
                </Tooltip>
              )}
              {experience.isCurrent && (
                <div className="flex items-center gap-1 rounded-md border-green-300 bg-green-500/10 px-2 py-1 text-xs">
                  <div className="size-2 animate-pulse rounded-full bg-green-500"></div>
                  Working
                </div>
              )}
            </div>
            <p>{experience.position}</p>
          </div>
        </div>

        {/* Right Side */}
        <div className="text-secondary flex flex-col md:text-right">
          <p>{experience.startDate} — {experience.isCurrent ? 'Present' : experience.endDate}</p>
          <p>{experience.location}</p>
        </div>
      </div>

      {/* Technologies */}
      <div>
        <h4 className="text-md mt-4 mb-2 font-semibold">Technologies</h4>
        <div className="flex flex-wrap gap-2">
          {experience.technologies.map((technology, techIndex) => (
            <Skill key={techIndex} name={technology.name} href={technology.href}>
              {technology.icon}
            </Skill>
          ))}
        </div>
      </div>

      {/* Business Analysis skills */}
      {experience.skills?.length > 0 && (
        <div>
          <h4 className="text-md mb-2 font-semibold">Business Analysis</h4>
          <div className="flex flex-wrap gap-2">
            {experience.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-gray-200 px-2 py-0.5 text-xs font-medium dark:border-gray-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Description */}
      <div className="text-secondary flex flex-col">
        {experience.description.map((description, descIndex) => (
          <p
            key={descIndex}
            dangerouslySetInnerHTML={{ __html: `• ${parseDescription(description)}` }}
          />
        ))}
      </div>
    </div>
  );
}