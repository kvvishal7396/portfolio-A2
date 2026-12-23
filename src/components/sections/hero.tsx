import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File, Github, Linkedin } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";
import ProfileTiltBadge from "../profile-tilt-badge";

// preloader overlay covers hero while loading -> render plain so server html carries the text,
// then swap to the animated wrappers at the same moment they used to mount
const Blur = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.ReactNode }) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;
const Box = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.JSX.Element }) =>
  animate ? (
    <BoxReveal delay={delay} width="100%">{children}</BoxReveal>
  ) : (
    <div style={{ width: "100%" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-24 sm:pb-12 md:pl-12 lg:pl-20 xl:pl-24 md:pr-4"
          )}
        >
          <div className="flex flex-col md:flex-row md:items-center gap-6 lg:gap-8">
            <Blur animate={!isLoading} delay={0.5}>
              <div className="shrink-0 flex justify-center">
                <ProfileTiltBadge />
              </div>
            </Blur>

            <div className="flex flex-col items-center md:items-start">
              <div>
                <Blur animate={!isLoading} delay={0.7}>
                  <p
                    className={cn(
                      "md:self-start font-medium text-md text-slate-500 dark:text-zinc-400",
                      "cursor-default sm:text-lg md:text-xl whitespace-nowrap bg-clip-text "
                    )}
                  >
                    Hi, I am
                  </p>
                </Blur>

                <Blur animate={!isLoading} delay={1}>
                  <h1
                    className={cn(
                      "-ml-[2px] leading-[1.02] text-transparent text-slate-800 text-center md:text-left",
                      "font-bold text-4xl sm:text-5xl md:text-4xl lg:text-5xl xl:text-6xl",
                      "cursor-default text-edge-outline font-display "
                    )}
                  >
                    {config.author.split(" ")[0]}
                    <br className="hidden md:block" />
                    {" "}
                    {config.author.split(" ")[1]}
                  </h1>
                </Blur>
                <Blur animate={!isLoading} delay={1.2}>
                  <p
                    className={cn(
                      "md:self-start mt-3 font-medium text-sm sm:text-base text-slate-500 dark:text-zinc-400",
                      "cursor-default max-w-xs bg-clip-text leading-snug text-center md:text-left"
                    )}
                  >
                    {config.tagline}
                  </p>
                </Blur>
              </div>
              <div className="mt-6 flex flex-col gap-3 w-fit">
              <a
                href="/Venkata_Vishaleswar_Reddy_Resume.pdf"
                download="Venkata_Vishaleswar_Reddy_Resume.pdf"
                className="flex-1"
              >
                <Box animate={!isLoading} delay={2}>
                  <Button className="flex items-center gap-2 w-full">
                    <File size={20} />
                    <p>Resume</p>
                  </Button>
                </Box>
              </a>
              <div className="md:self-start flex gap-3">
                <Link href={"#contact"}>
                  <Button
                    variant={"outline"}
                    className="block w-full overflow-hidden"
                  >
                    Contact Me
                  </Button>
                </Link>
                <div className="flex items-center h-full gap-2">
                  {config.social.twitter && (
                    <Link href={config.social.twitter} target="_blank">
                      <Button variant={"outline"}>
                        <SiX size={24} />
                      </Button>
                    </Link>
                  )}
                  <Link
                    href={config.social.github}
                    target="_blank"
                    className="cursor-can-hover"
                  >
                    <Button variant={"outline"}>
                      <SiGithub size={24} />
                    </Button>
                  </Link>
                  {config.social.linkedin && (
                    <Link
                      href={config.social.linkedin}
                      target="_blank"
                      className="cursor-can-hover"
                    >
                      <Button variant={"outline"}>
                        <SiLinkedin size={24} />
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
