import { Logo } from "@/components/logo";
import { ThemeToggle } from "./theme-toggle";

export const Header = () => {
  return (
    <header className="items-center my-5 px-2">
      <div className="flex items-center gap-3">
        <Logo />
        <ThemeToggle />
      </div>
    </header>
  );
};
