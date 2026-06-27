import { skills } from "@/content/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import type { IconType } from "react-icons";
import {
  SiJavascript, SiDart, SiDotnet,
  SiReact, SiFlutter, SiUnity,
  SiRedux, SiReactquery,
  SiFirebase, SiGithubactions, SiFastlane, SiJenkins,
  SiFacebook, SiDatadog,
} from "react-icons/si";
import {
  MdPhoneAndroid, MdSpeed, MdExtension, MdShoppingCart,
  MdSync, MdStorage, MdApi, MdAutoGraph,
  MdSmartToy, MdGroups, MdPsychology, MdChatBubble,
  MdBuild,
} from "react-icons/md";
import { VscAzureDevops } from "react-icons/vsc";

const iconMap: Record<string, IconType> = {
  "JavaScript / TypeScript": SiJavascript,
  "Dart": SiDart,
  "C#": SiDotnet,
  "React Native": SiReact,
  "Flutter": SiFlutter,
  "Unity": SiUnity,
  "Phát triển ứng dụng / game đa nền tảng": MdPhoneAndroid,
  "Tích hợp Unity vào mobile app": SiUnity,
  "Tối ưu hiệu năng": MdSpeed,
  "Tích hợp Native Module": MdExtension,
  "In-App Purchase": MdShoppingCart,
  "Redux Toolkit": SiRedux,
  "Bloc (Flutter)": SiFlutter,
  "React Query": SiReactquery,
  "Caching": MdStorage,
  "Synchronization": MdSync,
  "Firebase (Firestore, Cloud Messaging, Functions, Remote Config)": SiFirebase,
  "REST API integration": MdApi,
  "WebSocket": MdSync,
  "GitHub Actions, Xcode Cloud": SiGithubactions,
  "CI/CD automation": VscAzureDevops,
  "Fastlane": SiFastlane,
  "Jenkins": SiJenkins,
  "Firebase: A/B Testing, Remote Config": SiFirebase,
  "CleverTap": MdAutoGraph,
  "Airbridge": MdAutoGraph,
  "Facebook SDK": SiFacebook,
  "DataDog": SiDatadog,
  "Kỹ năng sử dụng AI tối ưu công việc": MdSmartToy,
  "Kỹ năng quản lý đội nhóm": MdGroups,
  "Kỹ năng xử lý vấn đề khó": MdPsychology,
  "Kỹ năng giao tiếp và làm việc đa team": MdChatBubble,
};

const colorMap: Record<string, string> = {
  "JavaScript / TypeScript": "#F7DF1E",
  "Dart": "#0175C2",
  "C#": "#512BD4",
  "React Native": "#61DAFB",
  "Flutter": "#02569B",
  "Unity": "#5C5C5C",
  "Phát triển ứng dụng / game đa nền tảng": "#6366F1",
  "Tích hợp Unity vào mobile app": "#5C5C5C",
  "Tối ưu hiệu năng": "#F59E0B",
  "Tích hợp Native Module": "#10B981",
  "In-App Purchase": "#EF4444",
  "Redux Toolkit": "#764ABC",
  "Bloc (Flutter)": "#02569B",
  "React Query": "#FF4154",
  "Caching": "#06B6D4",
  "Synchronization": "#8B5CF6",
  "Firebase (Firestore, Cloud Messaging, Functions, Remote Config)": "#FF6D00",
  "REST API integration": "#10B981",
  "WebSocket": "#06B6D4",
  "GitHub Actions, Xcode Cloud": "#2088FF",
  "CI/CD automation": "#3B82F6",
  "Fastlane": "#00B0FF",
  "Jenkins": "#D33833",
  "Firebase: A/B Testing, Remote Config": "#FF6D00",
  "CleverTap": "#F97316",
  "Airbridge": "#3B82F6",
  "Facebook SDK": "#1877F2",
  "DataDog": "#632CA6",
  "Kỹ năng sử dụng AI tối ưu công việc": "#7C3AED",
  "Kỹ năng quản lý đội nhóm": "#10B981",
  "Kỹ năng xử lý vấn đề khó": "#F59E0B",
  "Kỹ năng giao tiếp và làm việc đa team": "#3B82F6",
};

export default function Skills() {
  return (
    <Section id="skills" index="05" eyebrow="Tech stack" title="Kỹ năng & Công nghệ">
      <div className="flex flex-col gap-6">
        {skills.map((g, gi) => (
          <Reveal key={g.label} delay={gi * 0.06}>
            <div>
              <h4 className="mb-3 text-sm text-muted">{g.label}</h4>
              <div className="flex flex-wrap gap-3">
                {g.items.map((item) => {
                  const Icon = iconMap[item] ?? MdBuild;
                  const color = colorMap[item] ?? "#6B7280";
                  return (
                    <span
                      key={item}
                      className="flex items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2.5 text-[13px] font-medium"
                    >
                      <Icon style={{ color, flexShrink: 0, width: 16, height: 16 }} />
                      {item}
                    </span>
                  );
                })}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
