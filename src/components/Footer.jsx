export default function Footer() {
  return (
    <footer className="w-full bg-[#0b0b0b] border-t border-gray-800 mt-10">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-gray-400">

        {/* About Section */}
        <div>
          <h2 className="text-white text-lg font-semibold mb-3">
            Sorting Visualizer
          </h2>
          <p className="text-sm leading-relaxed">
            Visualize how different sorting algorithms work step-by-step.
            Experiment with inputs, control speed, and understand complexity in action.
          </p>
        </div>

        {/* Learning Links */}
        <div>
          <h2 className="text-white text-lg font-semibold mb-3">
            Learn More
          </h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="https://www.geeksforgeeks.org/sorting-algorithms/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                GeeksforGeeks - Sorting
              </a>
            </li>
            <li>
              <a
                href="https://www.w3schools.com/dsa/dsa_sorting.asp"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                W3Schools - Sorting Basics
              </a>
            </li>
          </ul>
        </div>

        {/* Creator / Extra */}
        <div>
          <h2 className="text-white text-lg font-semibold mb-3">
            Extras
          </h2>
          <p className="text-sm mb-3">
            Want to see how "unsort" works internally? Check out the explanation video 👇
          </p>

          {/* Placeholder for video */}
          <div className="w-full h-32 bg-[#111] border border-gray-700 rounded-lg flex items-center justify-center text-xs text-gray-500">
            Video coming soon
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 text-center text-gray-500 text-xs py-4">
        © {new Date().getFullYear()} Sorting Visualizer •
      </div>
    </footer>
  );
}