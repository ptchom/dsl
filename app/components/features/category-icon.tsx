import {
  CodeBracketIcon,
  NewspaperIcon,
  BoltIcon,
  PresentationChartBarIcon,
  MagnifyingGlassIcon,
  ServerStackIcon,
  DocumentTextIcon,
  DevicePhoneMobileIcon,
  SpeakerWaveIcon,
  DeviceTabletIcon,
} from "@heroicons/react/24/solid";
import React from "react";

import { Category } from "@/app/_lib_/types";

const categoryColors = {
  [Category.Git]: "text-orange-500",
  [Category.JavaScript]: "text-yellow-500",
  [Category.TypeScript]: "text-blue-500",
  [Category.Dart]: "text-teal-500",
  [Category.Flutter]: "text-indigo-500",
  [Category.Java]: "text-red-500",
  [Category.ProjectManagement]: "text-green-500",
  [Category.SEO]: "text-purple-500",
  [Category.News]: "text-gray-500",
  [Category.Advertisement]: "text-pink-500",
};

const generateRandomColor = () => {
  const colors = [
    "text-red-500",
    "text-blue-500",
    "text-green-500",
    "text-yellow-500",
    "text-purple-500",
    "text-pink-500",
    "text-indigo-500",
    "text-teal-500",
    "text-orange-500",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

export const CategoryIcon = ({
  category,
  randomColor = false,
}: {
  category: Category;
  randomColor?: boolean;
}) => {
  const iconMap = {
    [Category.Git]: CodeBracketIcon,
    [Category.JavaScript]: ServerStackIcon,
    [Category.TypeScript]: DocumentTextIcon,
    [Category.Dart]: DevicePhoneMobileIcon,
    [Category.Flutter]: DeviceTabletIcon,
    [Category.Java]: CodeBracketIcon,
    [Category.ProjectManagement]: PresentationChartBarIcon,
    [Category.SEO]: MagnifyingGlassIcon,
    [Category.News]: NewspaperIcon,
    [Category.Advertisement]: SpeakerWaveIcon,
  };

  const DefaultIcon = BoltIcon;
  const IconComponent = iconMap[category] || DefaultIcon;

  const colorClass = randomColor
    ? generateRandomColor()
    : categoryColors[category] || "text-gray-500";

  return (
    <div className="min-w-1">
      <IconComponent className={`h-6 w-6 ${colorClass}`} />
    </div>
  );
};
