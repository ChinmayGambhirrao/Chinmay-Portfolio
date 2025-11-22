const Footer = () => {
  const currentYear: number = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-100 dark:border-gray-800 py-8 px-6 transition-colors duration-300">
      <div className="container mx-auto text-center">
        <p className="text-gray-600 dark:text-gray-400 text-sm transition-colors duration-300">
          © {currentYear} Chinmay Gambhirrao. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;