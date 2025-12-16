"use client";

import {
  SquareTerminal,
  Users,
} from "lucide-react";
import * as React from "react";

import { NavMain } from "~/app-sidebar/nav-main";
import { NavUser } from "~/app-sidebar/nav-user";
import { TeamSwitcher } from "~/app-sidebar/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "~/components/ui/sidebar";
import { useAuth } from "~/context/auth/context";

const navBst = [
  {
    title: "Home",
    url: "/",
    icon: SquareTerminal,
    isActive: true,
  },
  {
    title: "Leads",
    url: "/leads",
    icon: Users,
    items: [
      {
        title: "All Leads",
        url: "/leads",
        icon: Users,
      },
      {
        title: "Dashboard",
        url: "/leads/dashboard",
        icon: SquareTerminal,
      },
      {
        title: "Report",
        url: "/leads/reports",
        icon: SquareTerminal,
      },
      {
        title: "Configuration",
        url: "/leads/facebook/forms",
      }
    ]
  },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useAuth();

  const data = {
    user: {
      name: user?.name || "User",
      email: user?.email || "user@example.com",
      avatar: "/avatars/shadcn.jpg",
    },
    teams: [
      {
        _id: "1",
        name: "BST Studio",
        logo: SquareTerminal,
        plan: "Lead Management",
      },
    ],
    navMain: navBst,
  };

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
