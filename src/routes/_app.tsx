import {
  SessionRecoveryNotice,
  useIdentitySync,
} from "@omnidotdev/providers/react";
import { createLowercaseRedirect } from "@omnidotdev/providers/seo";
import { Badge } from "@omnidotdev/thornberry/badge";
import { buttonVariants } from "@omnidotdev/thornberry/button";
import { openCommandPalette } from "@omnidotdev/thornberry/command-palette";
import { LogoLockup } from "@omnidotdev/thornberry/logo-lockup";
import {
  SheetBackdrop,
  SheetContent,
  SheetPortal,
  SheetPositioner,
  SheetRoot,
  SheetTitle,
} from "@omnidotdev/thornberry/sheet";
import {
  GLOBAL_HOTKEYS,
  hotkeyLabel,
  useHotkey,
} from "@omnidotdev/thornberry/use-hotkeys";
import {
  createFileRoute,
  Link,
  Outlet,
  redirect,
  useParams,
  useRouter,
} from "@tanstack/react-router";
import {
  BanknoteIcon,
  BarChart3Icon,
  BitcoinIcon,
  BookOpenIcon,
  CarIcon,
  ClipboardListIcon,
  ClockIcon,
  FileMinusIcon,
  FileTextIcon,
  FolderIcon,
  HardDriveIcon,
  LandmarkIcon,
  LayoutDashboardIcon,
  LockIcon,
  MenuIcon,
  MoonIcon,
  PackageIcon,
  PieChartIcon,
  PiggyBankIcon,
  ReceiptIcon,
  RepeatIcon,
  ScaleIcon,
  SearchIcon,
  SettingsIcon,
  SunIcon,
  UsersIcon,
  WalletIcon,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Toaster } from "sonner";
import ErrorBoundary from "@/components/core/ErrorBoundary";
import AccountMenu from "@/components/layout/AccountMenu";
import WorkspaceBookGuard from "@/components/layout/WorkspaceBookGuard";
import WorkspaceSwitcher from "@/components/layout/WorkspaceSwitcher";
import MyfiMark from "@/components/MyfiMark";
import { followSignOut, followSwitch } from "@/lib/auth/followIdentity";
import { isSessionDegraded } from "@/lib/auth/sessionState";
import appConfig from "@/lib/config/app.config";
import useActiveBook from "@/lib/hooks/useActiveBook";
import { filterNavForBook } from "@/lib/nav/filterNavForBook";
import { useTheme } from "@/providers/ThemeProvider";
import { WorkspaceProvider } from "@/providers/WorkspaceProvider";

// every page here sits under `/@{workspaceSlug}/~`, so segment 0 is always the
// handle: `/@Acme/~/ledger` moves to `/@acme/~/ledger` for good
const toLowercase = createLowercaseRedirect({ redirect });

export const Route = createFileRoute("/_app")({
  beforeLoad: ({ context: { session }, location }) => {
    toLowercase({ location });

    // keep the page asked for (an email link, say) through sign-in
    if (!session?.user) {
      throw redirect({ to: "/signin", search: { redirect: location.href } });
    }
  },
  component: AuthLayout,
});

// The active workspace is carried in the URL (`/@{slug}/~/...`), so every nav
// target is a workspace-scoped template filled with the current slug at render.
// Nav is grouped by use case; a group without a label renders its items with no
// section heading (used for the top-level Dashboard and the trailing Settings)
const navGroups = [
  {
    label: undefined,
    items: [
      {
        label: appConfig.modules.dashboard.label,
        to: "/@{$workspaceSlug}/~",
        icon: LayoutDashboardIcon,
      },
    ],
  },
  {
    label: "Sales",
    items: [
      {
        label: "Estimates",
        to: "/@{$workspaceSlug}/~/estimates",
        icon: ClipboardListIcon,
        businessOnly: true,
      },
      {
        label: "Invoices",
        to: "/@{$workspaceSlug}/~/invoices",
        icon: FileTextIcon,
        businessOnly: true,
      },
      {
        label: "Credit Memos",
        to: "/@{$workspaceSlug}/~/credit-memos",
        icon: FileMinusIcon,
        businessOnly: true,
      },
      {
        label: "Customers",
        to: "/@{$workspaceSlug}/~/customers",
        icon: UsersIcon,
        businessOnly: true,
      },
      {
        label: "Time Tracking",
        to: "/@{$workspaceSlug}/~/time",
        icon: ClockIcon,
        businessOnly: true,
      },
    ],
  },
  {
    label: "Expenses",
    items: [
      {
        label: "Bills",
        to: "/@{$workspaceSlug}/~/bills",
        icon: ReceiptIcon,
        businessOnly: true,
      },
      {
        label: "Recurring",
        to: "/@{$workspaceSlug}/~/recurring",
        icon: RepeatIcon,
      },
      {
        label: appConfig.modules.mileage.label,
        to: "/@{$workspaceSlug}/~/mileage",
        icon: CarIcon,
        businessOnly: true,
      },
    ],
  },
  {
    label: "Banking",
    items: [
      {
        label: "Deposits",
        to: "/@{$workspaceSlug}/~/deposits",
        icon: BanknoteIcon,
        businessOnly: true,
      },
      {
        label: "Reconciliation",
        to: "/@{$workspaceSlug}/~/reconciliation",
        icon: ScaleIcon,
        businessOnly: true,
      },
      {
        label: "Spending",
        to: "/@{$workspaceSlug}/~/spending",
        icon: PieChartIcon,
      },
      {
        label: "Savings",
        to: "/@{$workspaceSlug}/~/savings",
        icon: PiggyBankIcon,
      },
    ],
  },
  {
    label: "Accounting",
    items: [
      {
        label: appConfig.modules.ledger.label,
        to: "/@{$workspaceSlug}/~/ledger",
        icon: BookOpenIcon,
        businessOnly: true,
      },
      {
        label: appConfig.modules.accounts.label,
        to: "/@{$workspaceSlug}/~/accounts",
        icon: LandmarkIcon,
        businessOnly: true,
      },
      {
        label: appConfig.modules.loans.label,
        to: "/@{$workspaceSlug}/~/loans",
        icon: BanknoteIcon,
      },
      {
        label: appConfig.modules.projects.label,
        to: "/@{$workspaceSlug}/~/projects",
        icon: FolderIcon,
        businessOnly: true,
      },
      {
        label: appConfig.modules.reports.label,
        to: "/@{$workspaceSlug}/~/reports",
        icon: BarChart3Icon,
        businessOnly: true,
      },
      {
        label: appConfig.modules.documents.label,
        to: "/@{$workspaceSlug}/~/documents",
        icon: FileTextIcon,
      },
      {
        label: appConfig.modules.close.label,
        to: "/@{$workspaceSlug}/~/close",
        icon: LockIcon,
        businessOnly: true,
      },
    ],
  },
  {
    label: "Assets & Budgeting",
    items: [
      {
        label: "Inventory",
        to: "/@{$workspaceSlug}/~/items",
        icon: PackageIcon,
        businessOnly: true,
      },
      {
        label: appConfig.modules.assets.label,
        to: "/@{$workspaceSlug}/~/assets",
        icon: HardDriveIcon,
        businessOnly: true,
      },
      {
        label: appConfig.modules.crypto.label,
        to: "/@{$workspaceSlug}/~/crypto",
        icon: BitcoinIcon,
      },
      {
        label: appConfig.modules.budgets.label,
        to: "/@{$workspaceSlug}/~/budgets",
        icon: WalletIcon,
      },
    ],
  },
  {
    label: undefined,
    items: [
      {
        label: "Settings",
        to: "/@{$workspaceSlug}/~/settings",
        icon: SettingsIcon,
      },
    ],
  },
] as const;

/**
 * The grouped sidebar links, shared by the desktop sidebar and the mobile
 * overlay. `onNavigate` lets the mobile menu close itself on selection
 */
function NavLinks({
  navSlug,
  onNavigate,
}: {
  navSlug: string;
  onNavigate?: () => void;
}) {
  // Personal books get a simplified nav; business/unknown books see everything.
  // Hold rendering until books resolve so the full nav does not flash and then
  // collapse to the simplified one on a personal book
  const { activeBook, isLoading } = useActiveBook();
  if (isLoading) return null;
  const groups = filterNavForBook(navGroups, activeBook?.type);

  return (
    <div className="space-y-4">
      {groups.map((group, index) => (
        <div key={group.label ?? `group-${index}`} className="space-y-1">
          {group.label && (
            <p className="px-3 pb-0.5 font-medium text-[11px] text-sidebar-foreground/50 uppercase tracking-wider">
              {group.label}
            </p>
          )}
          {group.items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              params={{ workspaceSlug: navSlug }}
              onClick={onNavigate}
              activeOptions={{ exact: item.to === "/@{$workspaceSlug}/~" }}
              activeProps={{
                className: "bg-sidebar-accent text-sidebar-accent-foreground",
              }}
              className="flex items-center gap-3 rounded-md px-3 py-2 font-medium text-sidebar-foreground text-sm transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}

function AuthLayout() {
  const { session, authBaseUrl, authStatus, idpSessionHash } =
    Route.useRouteContext();
  const router = useRouter();

  // Stay signed in as the same account as Omni (follow a switch or sign-out
  // made in another app), and restore a sign-in Omni ended (signed out and in
  // again elsewhere), once across every tab so tabs never race each other's
  // sign-in
  const { recovery, signInAgain } = useIdentitySync({
    authBaseUrl,
    subject: session?.user?.identityProviderId,
    authStatus,
    idpSessionHash,
    onSignedOut: followSignOut,
    onSwitched: followSwitch,
    recheck: () => router.invalidate(),
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { theme, setTheme } = useTheme();

  // Close the menu drawer when the window widens to the desktop sidebar, so
  // its page scroll lock never outlives the drawer it belongs to
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onChange = () => desktop.matches && setMobileMenuOpen(false);
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  // `b` collapses the desktop sidebar, or opens and closes the mobile menu
  useHotkey(GLOBAL_HOTKEYS.toggleSidebar, () => {
    if (window.matchMedia("(min-width: 48rem)").matches) {
      setSidebarCollapsed((collapsed) => !collapsed);
    } else {
      setMobileMenuOpen((open) => !open);
    }
  });

  const toggleTheme = useCallback(
    () => setTheme(theme === "dark" ? "light" : "dark"),
    [theme, setTheme],
  );

  const organizations = useMemo(
    () => session?.organizations ?? [],
    [session?.organizations],
  );

  // The URL owns the active workspace; the provider resolves it (falling back to
  // last-used, then first org). For nav link params we need a concrete slug, so
  // mirror that fallback here (personal org preferred)
  const { workspaceSlug } = useParams({ strict: false });
  const navSlug =
    workspaceSlug ??
    organizations.find((o) => o.type === "personal")?.slug ??
    organizations[0]?.slug ??
    "";

  // A sign-in that ended shows a short wait while it is restored, or a "Sign
  // in again" prompt, never empty workspace pages
  if (recovery !== "idle") {
    return (
      <SessionRecoveryNotice
        recovery={recovery}
        onSignIn={signInAgain}
        className="container mx-auto flex flex-col items-center gap-3 px-4 py-24 text-center"
        titleClassName="font-semibold text-lg"
        textClassName="max-w-sm text-muted-foreground text-sm"
        buttonClassName={buttonVariants({ className: "mt-2" })}
      />
    );
  }

  return (
    <WorkspaceProvider
      workspaces={organizations}
      activeSlug={workspaceSlug}
      isDegraded={isSessionDegraded(session)}
    >
      <div className="flex h-dvh w-full">
        {/* Mobile top bar */}
        <div className="fixed inset-x-0 top-0 z-40 flex h-14 items-center gap-3 border-sidebar-border border-b bg-sidebar px-4 md:hidden print:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
            className="text-sidebar-foreground"
          >
            <MenuIcon className="size-5" />
          </button>
          <LogoLockup
            logo={<MyfiMark className="size-6 shrink-0 text-foreground" />}
            name={appConfig.name}
            nameClassName="font-medium font-serif text-foreground text-xl tracking-tight"
          />
          <Badge className="border-primary/20 bg-primary/10 text-primary">
            Early Access
          </Badge>
          <button
            type="button"
            onClick={() => openCommandPalette()}
            aria-label="Search"
            className="ml-auto text-sidebar-foreground"
          >
            <SearchIcon className="size-5" />
          </button>
        </div>

        {/* Mobile menu drawer: the shared sheet portals out of the shell,
            locks the page behind it, and scrolls its own content */}
        <SheetRoot
          open={mobileMenuOpen}
          onOpenChange={({ open }) => setMobileMenuOpen(open)}
        >
          <SheetPortal>
            <SheetBackdrop className="md:hidden print:hidden" />
            <SheetPositioner>
              <SheetContent
                side="left"
                className="flex w-72 max-w-5/6 flex-col border-sidebar-border bg-sidebar md:hidden print:hidden"
              >
                <SheetTitle className="sr-only">Menu</SheetTitle>
                {organizations.length > 0 && (
                  <div className="shrink-0 border-sidebar-border border-b p-3">
                    <WorkspaceSwitcher />
                  </div>
                )}

                <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3">
                  <NavLinks
                    navSlug={navSlug}
                    onNavigate={() => setMobileMenuOpen(false)}
                  />
                </nav>

                <div className="shrink-0 border-sidebar-border border-t p-3">
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="flex w-full items-center gap-3 rounded-md px-3 py-2 font-medium text-sidebar-foreground text-sm transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  >
                    {theme === "dark" ? (
                      <MoonIcon className="size-4" />
                    ) : (
                      <SunIcon className="size-4" />
                    )}
                    Toggle Theme
                    <kbd className="ml-auto rounded border border-sidebar-border px-1.5 py-0.5 font-mono text-[10px] text-sidebar-foreground/50">
                      T
                    </kbd>
                  </button>

                  <AccountMenu
                    user={session?.user}
                    onSelect={() => setMobileMenuOpen(false)}
                  />
                </div>
              </SheetContent>
            </SheetPositioner>
          </SheetPortal>
        </SheetRoot>

        {/* Sidebar */}
        <aside
          className={`hidden w-64 shrink-0 flex-col border-sidebar-border border-r bg-sidebar print:hidden ${sidebarCollapsed ? "" : "md:flex"}`}
        >
          {/* Brand */}
          <div className="flex h-16 shrink-0 items-center gap-2 border-sidebar-border border-b px-4">
            <LogoLockup
              logo={<MyfiMark className="size-6 shrink-0 text-foreground" />}
              name={appConfig.name}
              nameClassName="font-medium font-serif text-foreground text-xl tracking-tight"
            />
            <Badge className="ml-auto border-primary/20 bg-primary/10 text-primary">
              Early Access
            </Badge>
          </div>

          {/* Global search */}
          <div className="shrink-0 px-3 pt-3">
            <button
              type="button"
              onClick={() => openCommandPalette()}
              className="flex w-full items-center gap-2 rounded-md border border-sidebar-border bg-sidebar-accent/40 px-3 py-2 text-sidebar-foreground/60 text-sm transition-colors hover:text-sidebar-foreground"
            >
              <SearchIcon className="size-4" />
              <span>Search</span>
              <kbd className="ml-auto rounded border border-sidebar-border px-1.5 py-0.5 font-mono text-[10px] text-sidebar-foreground/50">
                {hotkeyLabel(GLOBAL_HOTKEYS.commandPalette)}
              </kbd>
            </button>
          </div>

          {/* Workspace switcher */}
          {organizations.length > 0 && (
            <div className="shrink-0 border-sidebar-border p-3">
              <WorkspaceSwitcher />
            </div>
          )}

          {/* Nav */}
          <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3">
            <NavLinks navSlug={navSlug} />
          </nav>

          {/* Footer */}
          <div className="shrink-0 border-sidebar-border border-t p-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex w-full items-center gap-3 rounded-md px-3 py-2 font-medium text-sidebar-foreground text-sm transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              {theme === "dark" ? (
                <MoonIcon className="size-4" />
              ) : (
                <SunIcon className="size-4" />
              )}
              Toggle Theme
              <kbd className="ml-auto rounded border border-sidebar-border px-1.5 py-0.5 font-mono text-[10px] text-sidebar-foreground/50">
                T
              </kbd>
            </button>

            <AccountMenu user={session?.user} />
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto pt-14 md:pt-0">
          <ErrorBoundary>
            <WorkspaceBookGuard>
              <Outlet />
            </WorkspaceBookGuard>
          </ErrorBoundary>
        </main>
      </div>
      <Toaster position="bottom-right" richColors />
    </WorkspaceProvider>
  );
}
