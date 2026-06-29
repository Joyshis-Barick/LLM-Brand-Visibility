export default function Breadcrumb() {
  return (
    <nav aria-label="Breadcrumb" className="py-3 px-4 max-w-7xl mx-auto text-xs text-gray-500 flex items-center gap-1.5 overflow-x-auto whitespace-nowrap">
      <a href="#" className="hover:text-blue-600 transition-colors font-medium">Home</a>
      <span className="text-gray-400">/</span>
      <a href="#variants" className="hover:text-blue-600 transition-colors font-medium">Cars</a>
      <span className="text-gray-400">/</span>
      <span className="text-gray-800 font-semibold">Maruti Suzuki Grand Vitara Specs</span>
    </nav>
  );
}
