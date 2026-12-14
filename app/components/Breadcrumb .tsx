import { NavLink } from "react-router";
import { IoChevronForward } from "react-icons/io5";
import type { IconType } from "react-icons";
export type BreadcrumbProps = {
  label: string;
  path?: string;
  icon?: IconType;
};
export function Breadcrumb({ navItem }: { navItem: BreadcrumbProps[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center">
        {navItem.map((item, index) => (
          <li className="group flex items-center" key={item.label}>
            {index > 0 && (
              <IoChevronForward className="w-4 h-4 mx-1.5 text-gray-400 dark:text-gray-500" />
            )}
            {item.path ? (
              <NavLink
                to={item.path}
                className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-accent-600 dark:hover:text-accent-400"
              >
                {" "}
                {item.icon ? <item.icon className="w-4 h-4 me-1.5" /> : null}
                {item.label}
              </NavLink>
            ) : (
              <span className="flex items-center text-sm font-medium text-gray-500 dark:text-gray-400">
                {" "}
                {item.icon ? <item.icon className="w-4 h-4 me-1.5" /> : null}
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
