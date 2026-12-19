import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ArrowRight from '../svgs/ArrowRight';
import Github from '../svgs/Github';
import PlayCircle from '../svgs/PlayCircle';
import Website from '../svgs/Website';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

export function ProjectCard({ project }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <Card className="group flex h-full w-full flex-col overflow-hidden border-gray-100 p-0 shadow-none transition-all dark:border-gray-800">
      <CardHeader className="p-0">
        <div className="group relative aspect-video overflow-hidden">
          <img
            className="h-full w-full object-contain"
            src={project.image}
            alt={project.title}
            width={1920}
            height={1080}
          />
          {project.video && (
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <div className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:backdrop-blur-xs">
                  <button className="flex size-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-colors duration-200 group-hover:cursor-pointer hover:bg-white/30">
                    <PlayCircle />
                  </button>
                </div>
              </DialogTrigger>
              <DialogContent className="w-full max-w-4xl border-0 p-0">
                <div className="aspect-video w-full">
                  <video className="h-full w-full rounded-lg object-cover" src={project.video} autoPlay loop controls />
                </div>
                <DialogTitle className="sr-only">{project.title}</DialogTitle>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1 px-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h3
              className="group-hover:text-primary text-xl leading-tight font-semibold hover:cursor-pointer"
              onClick={() => navigate(project.projectDetailsPageSlug)}
            >
              {project.title}
            </h3>
            <div className="flex items-center gap-2">
              {project.link && (
              <Tooltip>
                <TooltipTrigger>
                  <a
                    className="text-secondary hover:text-primary flex size-6 items-center justify-center transition-colors"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Website />
                  </a>
                </TooltipTrigger>
                <TooltipContent><p>View Website</p></TooltipContent>
              </Tooltip>
              )}
              {project.github && (
                <Tooltip>
                  <TooltipTrigger>
                    <a
                      className="text-secondary hover:text-primary flex size-6 items-center justify-center transition-colors"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent><p>View GitHub</p></TooltipContent>
                </Tooltip>
              )}
            </div>
          </div>

          <p className="text-secondary line-clamp-3">{project.description}</p>

          <div>
            <h4 className="text-secondary mb-2 text-sm font-medium">Technologies</h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((technology, index) => (
                <Tooltip key={index}>
                  <TooltipTrigger>
                    {technology.icon && !technology.showLabel ? (
                      <div className="size-6 transition-all duration-300 hover:scale-120 hover:cursor-pointer">
                        {technology.icon}
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 rounded-md border border-gray-200 px-2 py-0.5 text-xs font-medium dark:border-gray-700">
                        {technology.icon && <span className="size-4 [&>svg]:size-full">{technology.icon}</span>}
                        {technology.name}
                      </div>
                    )}
                  </TooltipTrigger>
                  <TooltipContent><p>{technology.name}</p></TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>
        </div>
      </CardContent>

      {project.details && (
        <CardFooter className="flex justify-between p-6 pt-0">
          <div className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs ${project.isWorking ? 'border-green-300 bg-green-500/10' : 'border-red-300 bg-red-500/10'}`}>
            {project.isWorking ? (
              <><div className="size-2 animate-pulse rounded-full bg-green-500" />All Systems Operational</>
            ) : (
              <><div className="size-2 animate-pulse rounded-full bg-red-500" />Building</>
            )}
          </div>
          <button
            onClick={() => navigate(project.projectDetailsPageSlug)}
            className="text-secondary hover:text-primary flex items-center gap-2 text-sm underline-offset-4 transition-colors hover:underline"
          >
            View Details <ArrowRight className="size-4" />
          </button>
        </CardFooter>
      )}
    </Card>
  );
}