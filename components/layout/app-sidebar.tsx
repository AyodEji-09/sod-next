import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  BookOpen,
  CreditCard,
  LayoutDashboard,
  Users,
  Settings,
  GraduationCap,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { logout } from "@/app/(auth)/login/actions";

type Role = "admin" | "coordinator" | "user";

interface AppSidebarProps {
  role?: Role;
}

const adminLinks = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Students", href: "/dashboard/students", icon: Users },
  { title: "Courses", href: "/dashboard/courses", icon: BookOpen },
  { title: "Payments", href: "/dashboard/payments", icon: CreditCard },
  { title: "Settings", href: "/dashboard/settings", icon: Settings },
];

const coordinatorLinks = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Students", href: "/dashboard/students", icon: Users },
  { title: "Payments", href: "/dashboard/payments", icon: CreditCard },
  { title: "Settings", href: "/dashboard/settings", icon: Settings },
];

const userLinks = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "My Courses", href: "/dashboard/my-courses", icon: GraduationCap },
  { title: "Payments", href: "/dashboard/my-payments", icon: CreditCard },
  { title: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function AppSidebar({ role = "user" }: AppSidebarProps) {
  const links =
    role === "admin"
      ? adminLinks
      : role === "coordinator"
        ? coordinatorLinks
        : userLinks;

  return (
    <Sidebar>
      <SidebarHeader className="border-b p-4">
        <div className="flex items-center">
          <Image
            src="/images/logo.png"
            alt="logo"
            width={48}
            height={48}
            className="h-12 w-auto"
          />
          <Image
            src="/images/rcg.png"
            alt="rcg"
            width={48}
            height={48}
            className="h-12 w-auto"
          />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {links.map((link) => (
                <SidebarMenuItem key={link.href}>
                  <SidebarMenuButton tooltip={link.title} asChild>
                    <Link href={link.href}>
                      <div className="flex items-center gap-2">
                        <link.icon className="h-4 w-4" />
                        <span>{link.title}</span>
                      </div>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <form action={logout}>
              <SidebarMenuButton tooltip="Logout" type="submit">
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </SidebarMenuButton>
            </form>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
