import {
  Settings,
  LayoutGrid,
  BookOpen,
  GoalIcon,
  VideoIcon,
  Trophy,
  LucideHelpCircle,
  CalendarDays
} from "lucide-react";

export function getMenuList(pathname) {
  return [
    {
      groupLabel: "",
      menus: [
        {
          to: "/dashboard",
          label: "Dashboard",
          active: pathname.includes("/dashboard"),
          icon: LayoutGrid,
          submenus: [],
        },
      ],
    },
    {
      groupLabel: "Contents",
      menus: [
        {
          to: "/mycourse",
          label: "My Course",
          active: pathname.includes("/mycourse"),
          icon: BookOpen,
          submenus: [
            {
              to: "/mycourse/allcourse",
              label: "All Course",
              active: pathname === "/mycourse/allcourse",
            },
            {
              to: "/mycourse/videolectures",
              label: "Video Lectures",
              active: pathname === "/mycourse/videolectures",
            },
            {
              to: "/mycourse/notes",
              label: "Notes",
              active: pathname === "/mycourse/notes"
            },
          ],
        },
        {
          to: "/Myprogram",
          label: "My program",
          active: pathname.includes("/Myprogram"),
          icon: GoalIcon,
          submenus: [],
        },
        {
          to: "/Liveclass",
          label: "Live Class",
          active: pathname.includes("/Liveclass"),
          icon: VideoIcon,
          submenus: [],
        },
        {
          to: "/Mycalender",
          label: "My Calender",
          active: pathname.includes("/Mycalender"),
          icon: CalendarDays,
          submenus: [],
        },
        {
          to: "/Achivements",
          label: "Achivements",
          active: pathname.includes("/Achivements"),
          icon: Trophy,
          submenus: [],
        },
      ],
    },

    {
      groupLabel: "Settings",
      menus: [
        {
          to: "/account",
          label: "Account",
          active: pathname.includes("/account"),
          icon: Settings,
          submenus: [],
        },
      ],
    },

    {
      groupLabel: "Help",
      menus: [
        {
          to: "/Help",
          label: "Help",
          active: pathname.includes("/Help"),
          icon: LucideHelpCircle,
          submenus: [],
        },
      ],
    },
  ];
}