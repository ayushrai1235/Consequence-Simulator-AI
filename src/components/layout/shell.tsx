"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, FileText, Activity, ShieldAlert, Settings, Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> { }

export function Sidebar({ className }: SidebarProps) {
    const pathname = usePathname();

    const routes = [
        {
            href: "/",
            label: "Dashboard",
            icon: LayoutDashboard,
            active: pathname === "/",
        },
        {
            href: "/feed",
            label: "Policy Feed",
            icon: FileText,
            active: pathname === "/feed" || pathname.startsWith("/policy"),
        },
        {
            href: "/simulate",
            label: "Simulation",
            icon: Activity,
            active: pathname === "/simulate",
        },
        {
            href: "/risks",
            label: "High Risk Alerts",
            icon: ShieldAlert,
            active: pathname === "/risks",
        },
    ];

    return (
        <div className={cn("pb-12 w-64 border-r bg-background/95 backdrop-blur hidden md:block", className)}>
            <div className="space-y-4 py-4">
                <div className="px-3 py-2">
                    <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight text-primary">
                        Consequence AI
                    </h2>
                    <div className="space-y-1">
                        {routes.map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                className={cn(
                                    "flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors",
                                    route.active ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                                )}
                            >
                                <route.icon className="mr-2 h-4 w-4" />
                                {route.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export function Shell({ children }: { children: React.ReactNode }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="flex min-h-screen flex-col md:flex-row">
            <Sidebar className="h-screen sticky top-0" />

            {/* Mobile Header */}
            <div className="md:hidden border-b p-4 flex items-center justify-between bg-background">
                <span className="font-bold text-primary">Consequence AI</span>
                <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    <Menu />
                </Button>
            </div>

            {/* Main Content */}
            <main className="flex-1 space-y-4 p-8 pt-6 overflow-y-auto h-screen">
                {children}
            </main>
        </div>
    );
}
