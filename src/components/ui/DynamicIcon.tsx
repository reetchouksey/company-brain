import React from 'react';
import {
  Bot,
  Network,
  FileText,
  Compass,
  ShieldCheck,
  BarChart3,
  Users,
  Headphones,
  Cog,
  Briefcase,
  PlayCircle,
  Layers,
  HelpCircle,
  Lock,
  MessageSquare,
  Mail,
  LifeBuoy,
  HardDrive,
  BookOpen,
  Code,
  Table,
  Presentation,
  Database,
  Calendar,
  CheckSquare,
  LucideIcon,
} from 'lucide-react';

const ICON_REGISTRY: Record<string, LucideIcon> = {
  Bot,
  Network,
  FileText,
  Compass,
  ShieldCheck,
  BarChart3,
  Users,
  Headphones,
  Cog,
  Briefcase,
  PlayCircle,
  Layers,
  HelpCircle,
  Lock,
  MessageSquare,
  Mail,
  LifeBuoy,
  HardDrive,
  BookOpen,
  Code,
  Table,
  Presentation,
  Database,
  Calendar,
  CheckSquare,
};

interface DynamicIconProps extends React.SVGProps<SVGSVGElement> {
  name: string;
  className?: string;
  size?: number;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({
  name,
  className = '',
  size = 20,
  ...props
}) => {
  const IconComponent = ICON_REGISTRY[name] || HelpCircle;
  return <IconComponent size={size} className={className} {...props} />;
};
