export default function Footer() {
  return (
    <footer className="w-full border-t bg-gray-50 ">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center py-6 px-6 text-sm text-gray-600">
        <p>© {new Date().getFullYear()} Meal Explorer. All rights reserved.</p>
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            Twitter
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
