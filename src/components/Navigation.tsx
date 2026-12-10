import { Link, useLocation, type LinkProps } from "@tanstack/react-router";

import {
  User,
  Code2,
  FolderCode,
  HardHat,
  MessageSquareMore,
  LogOut,
} from "lucide-react";

import { useLogout } from "@/hooks/use-logout";

import { AppLinks } from "@/components/AppLinks";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

type NavigationOption = {
  title: string;
  url: LinkProps["to"];
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

const items = [
  { title: "About", url: "/about", icon: User },
  { title: "Technologies", url: "/technologies", icon: Code2 },
  { title: "Projects", url: "/projects", icon: FolderCode },
  { title: "Experience", url: "/experiences", icon: HardHat },
  { title: "Messages", url: "/messages", icon: MessageSquareMore },
] as const satisfies ReadonlyArray<NavigationOption>;

export function Navigation() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const { setOpenMobile } = useSidebar();
  const { logout, isPending } = useLogout();

  return (
    <Sidebar
      collapsible="icon"
      className="border-r-neutral-800 bg-neutral-950 text-white"
    >
      <SidebarContent className="bg-neutral-950 py-1">
        <SidebarGroup>
          <SidebarGroupLabel className="mb-2 text-lg text-neutral-400 group-data-[collapsible=icon]:mb-0">
            Links
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    tooltip={item.title}
                    isActive={pathname === item.url}
                    className="gap-4 text-base hover:bg-neutral-800"
                    render={
                      <Link
                        onClick={() => setOpenMobile(false)}
                        to={item.url}
                        aria-current={
                          pathname === item.url ? "page" : undefined
                        }
                      />
                    }
                  >
                    <item.icon
                      aria-hidden="true"
                      className="size-10 text-sky-500"
                    />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="bg-neutral-950">
        <AppLinks accent="text-sky-500" />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Logout"
              className="gap-3 text-base text-red-500 hover:bg-red-500/10 hover:text-red-600 hover:ring hover:ring-red-500"
              onClick={logout}
              disabled={isPending}
            >
              <LogOut aria-hidden="true" className="size-10" />
              <span>{isPending ? "Logging Out…" : "Logout"}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
