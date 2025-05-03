import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Globe,
  Moon,
  Sun,
  Menu,
  X,
  User,
  LogOut,
  Home,
  LayoutDashboard,
  Search,
} from "lucide-react";
import { useAuth } from "@/contexts/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useTheme } from "@/contexts/theme";
import { Coins } from "lucide-react";
import { Languages } from "lucide-react";
import { Code } from "lucide-react";
import LogoutAlertDialog from "./LogoutDialog";

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);

  const handleScroll = () => {
    const offset = window.scrollY;
    setScrolled(offset > 50);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const commonNavItems = [
    { path: "/", label: "Home", icon: <Home className="h-4 w-4 mr-2" /> },
  ];

  const authNavItems = [
    {
      path: "/filters",
      label: "Filter",
      icon: <LayoutDashboard className="h-4 w-4 mr-2" />,
    },
    {
      path: "/codes",
      label: "Code",
      icon: <Code className="h-4 w-4 mr-2" />,
    },
    {
      path: "/languages",
      label: "Language",
      icon: <Languages className="h-4 w-4 mr-2" />,
    },
    {
      path: "/currencies",
      label: "Currency",
      icon: <Coins className="h-4 w-4 mr-2" />,
    },
  ];

  const guestNavItems = [
    { path: "/login", label: "Login", icon: <User className="h-4 w-4 mr-2" /> },
    {
      path: "/register",
      label: "Register",
      icon: <User className="h-4 w-4 mr-2" />,
    },
  ];

  const navItems = [
    ...commonNavItems,
    ...(currentUser ? authNavItems : guestNavItems),
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        scrolled ? "bg-muted/40 backdrop-blur-sm shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4 md:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 font-bold text-xl">
          <img src="/favicon.ico" alt="Logo" className="h-8 w-8" />
          <span className="hidden sm:inline">Atlaso</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-5">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`relative inline-flex flex-col items-center px-3 py-2 text-base font-medium transition-colors group
        ${
          isActive(item.path) ? "text-primary" : "dark:text-white text-black hover:text-primary"
        }`}
            >
              {item.label}

              {/* Animated underline */}
              <div
                className={`
        absolute bottom-0 left-0 h-[2px] bg-primary transition-all duration-300 origin-left
         w-0 group-hover:w-full`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            className={`cursor-pointer`}
            size="icon"
            onClick={toggleTheme}
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </Button>

          {currentUser && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="md"
                  className="hidden md:flex text-base py-2 px-3"
                >
                  {currentUser.email
                    ? currentUser.email.split("@")[0]
                    : "Account"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={() => navigate("/profile")}>
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => setIsLogoutDialogOpen(true)}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className={"p-4"}>
              <div className="flex flex-col gap-6 pt-10">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    <span className="font-bold">Atlaso</span>
                  </div>
                </div>
                <nav className="flex flex-col gap-1">
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`inline-flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors ${
                        isActive(item.path)
                          ? "bg-primary-foreground text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.icon}
                      {item.label}
                    </Link>
                  ))}
                  {currentUser && (
                    <button
                      className="inline-flex items-center px-3 py-2 rounded-md text-base font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                      onClick={() => {
                        setIsLogoutDialogOpen(true);
                        setMobileMenuOpen(false);
                      }}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </button>
                  )}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <LogoutAlertDialog
        isOpen={isLogoutDialogOpen}
        onClose={() => setIsLogoutDialogOpen(false)}
      />
    </header>
  );
}
