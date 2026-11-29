import { SideBar } from "@/components/cart/sidebar";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "./theme-toggle";

export const Header = () => {
  return (
    <header className="items-center flex justify-between my-5 px-2">
      <div className="flex items-center gap-3">
        <Logo />
        <ThemeToggle />
      </div>
      <div>
        <SideBar />
      </div>
    </header>
  );
};
