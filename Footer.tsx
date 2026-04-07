import logo from "@/assets/logo-arrobas-pro.jpg";

const Footer = () => (
  <footer className="border-t border-border py-8 px-4">
    <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <img src={logo} alt="Arrobas PRO" className="h-10 rounded-lg" />
      <div className="flex gap-6 text-sm text-muted-foreground">
        <a href="#" className="hover:text-primary transition-colors">Termos</a>
        <a href="#" className="hover:text-primary transition-colors">Privacidade</a>
        <a href="#" className="hover:text-primary transition-colors">Suporte</a>
        <a href="#" className="hover:text-primary transition-colors">Contato</a>
      </div>
      <p className="text-muted-foreground text-sm">© 2026 Arrobas PRO</p>
    </div>
  </footer>
);

export default Footer;
