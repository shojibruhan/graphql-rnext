import Socials from "./Socials";

const Footer = () => {
  return (
    <footer className="flex justify-between items-center px-8 py-4 text-white bg-[#010617]">
      <p> © 2026 BlogCast</p>
      <div className="flex items-center space-x-4">
        <Socials />
      </div>
    </footer>
  );
};

export default Footer;
