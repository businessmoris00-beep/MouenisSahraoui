import {
  Compass,
  BarChart3,
  CheckSquare,
  Globe,
  Target,
  Cpu,
  TrendingUp,
  Layers,
  FileText,
  GraduationCap,
  Award,
  Bookmark,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Mail,
  Linkedin,
  MapPin,
  Calendar,
  Send,
  ArrowUpRight,
  Menu,
  X,
  ExternalLink,
  Check,
  Loader2,
  Briefcase
} from "lucide-react";

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export function Icon({ name, className = "", size = 20 }: IconProps) {
  switch (name) {
    case "Compass":
      return <Compass className={className} size={size} id={`icon-compass-${size}`} />;
    case "BarChart3":
      return <BarChart3 className={className} size={size} id={`icon-barchart-${size}`} />;
    case "CheckSquare":
      return <CheckSquare className={className} size={size} id={`icon-checksquare-${size}`} />;
    case "Globe":
      return <Globe className={className} size={size} id={`icon-globe-${size}`} />;
    case "Target":
      return <Target className={className} size={size} id={`icon-target-${size}`} />;
    case "Cpu":
      return <Cpu className={className} size={size} id={`icon-cpu-${size}`} />;
    case "TrendingUp":
      return <TrendingUp className={className} size={size} id={`icon-trendingup-${size}`} />;
    case "Layers":
      return <Layers className={className} size={size} id={`icon-layers-${size}`} />;
    case "FileText":
      return <FileText className={className} size={size} id={`icon-filetext-${size}`} />;
    case "Globe2":
      return <Globe className={className} size={size} id={`icon-globe2-${size}`} />;
    case "GraduationCap":
      return <GraduationCap className={className} size={size} id={`icon-gradcap-${size}`} />;
    case "Award":
      return <Award className={className} size={size} id={`icon-award-${size}`} />;
    case "Bookmark":
      return <Bookmark className={className} size={size} id={`icon-bookmark-${size}`} />;
    case "ShieldCheck":
      return <ShieldCheck className={className} size={size} id={`icon-shield-${size}`} />;
    case "ChevronDown":
      return <ChevronDown className={className} size={size} id={`icon-chevdown-${size}`} />;
    case "ChevronUp":
      return <ChevronUp className={className} size={size} id={`icon-chevup-${size}`} />;
    case "Mail":
      return <Mail className={className} size={size} id={`icon-mail-${size}`} />;
    case "Linkedin":
      return <Linkedin className={className} size={size} id={`icon-linkedin-${size}`} />;
    case "MapPin":
      return <MapPin className={className} size={size} id={`icon-mappin-${size}`} />;
    case "Calendar":
      return <Calendar className={className} size={size} id={`icon-calendar-${size}`} />;
    case "Send":
      return <Send className={className} size={size} id={`icon-send-${size}`} />;
    case "ArrowUpRight":
      return <ArrowUpRight className={className} size={size} id={`icon-arrowupright-${size}`} />;
    case "Menu":
      return <Menu className={className} size={size} id={`icon-menu-${size}`} />;
    case "X":
      return <X className={className} size={size} id={`icon-x-${size}`} />;
    case "ExternalLink":
      return <ExternalLink className={className} size={size} id={`icon-extlink-${size}`} />;
    case "Check":
      return <Check className={className} size={size} id={`icon-check-${size}`} />;
    case "Loader2":
      return <Loader2 className={className} size={size} id={`icon-loader-${size}`} />;
    default:
      return <Briefcase className={className} size={size} id={`icon-briefcase-${size}`} />;
  }
}
