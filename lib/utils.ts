import { interviewCovers, mappings } from "@/constants";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const techIconBaseURL = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

const normalizeTechName = (tech: string) => {
  const key = tech.toLowerCase().replace(/\.js$/, "").replace(/\s+/g, "");
  return mappings[key as keyof typeof mappings];
};

const checkIconExists = async (url: string) => {
  try {
    const response = await fetch(url, { method: "HEAD" });
    return response.ok; // Returns true if the icon exists
  } catch {
    return false;
  }
};

const resolveTechIconUrl = async (tech: string) => {
  const normalized = normalizeTechName(tech);
  if (!normalized) return "/tech.svg";
  if (normalized.startsWith("/")) return normalized;

  const candidates = [
    `${techIconBaseURL}/${normalized}/${normalized}-original.svg`,
    `${techIconBaseURL}/${normalized}/${normalized}-plain.svg`,
  ];

  for (const url of candidates) {
    if (await checkIconExists(url)) {
      return url;
    }
  }

  return "/tech.svg";
};

export const getTechLogos = async (techArray: string[]) => {
  return Promise.all(
    techArray.map(async (tech) => ({
      tech,
      url: await resolveTechIconUrl(tech),
    }))
  );
};

export const getRandomInterviewCover = () => {
  const randomIndex = Math.floor(Math.random() * interviewCovers.length);
  return `/covers${interviewCovers[randomIndex]}`;
};