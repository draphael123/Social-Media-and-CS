interface ContentSectionProps {
  title: string;
  icon: string;
  content: string[];
}

export default function ContentSection({ title, icon, content }: ContentSectionProps) {
  if (content.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
          <span>{icon}</span>
          {title}
        </h2>
        <p className="text-gray-500 dark:text-gray-400 italic">No relevant content found</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
        <span>{icon}</span>
        {title}
      </h2>
      <ul className="space-y-3">
        {content.map((item, index) => (
          <li
            key={index}
            className="text-gray-700 dark:text-gray-300 pl-4 border-l-4 border-indigo-500 py-2 bg-gray-50 dark:bg-gray-700 rounded-r"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

