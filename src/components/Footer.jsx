export default function Footer() {
  return (
    <footer className="bg-navy text-white py-6 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <div className="w-6 h-6 bg-lightning-gold rounded-full flex items-center justify-center">
            <span className="text-navy font-bold text-sm">⚡</span>
          </div>
          <span className="font-bold text-lg">Blue Lightning 8U</span>
        </div>
        <p className="text-sm text-gray-300">Fall 2025 Season</p>
      </div>
    </footer>
  );
}