import Link from 'next/link';

export default function SidebarTeamList({ teams }) {
  return (
    <ul role="list" className="-mx-2 mt-2 space-y-1">
      {teams.map((team, index) => (
        <li key={index}>
          <Link
            href={team.href}
            className={`group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 ${
              team.current
                ? 'bg-gray-50 text-black'
                : 'text-black hover:text-gray-700'
            }`}
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border bg-white text-[0.9rem] font-medium ${
                team.current
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-gray-200 text-gray-600 group-hover:border-indigo-600 group-hover:text-indigo-600'
              }`}
            >
              {team.initial}
            </span>
            <span className="truncate">{team.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
