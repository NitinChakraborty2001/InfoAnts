export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground md:flex-row">
        <span className="font-display text-base font-semibold text-foreground">
          Info<span className="text-gradient">Ants</span>
        </span>
        <span>Copyright © {new Date().getFullYear()} InfoAnts - All Rights Reserved!</span>
        <span>
          Powered By <a href="https://www.nexadigitalservices.agency">Nexa</a>, A Digital Agency By{" "}
          <a href="https://www.linkedin.com/in/NitinChakraborty2001/">Nitin Chakraborty</a>.
        </span>
      </div>
    </footer>
  );
}
