// Small adapter so the imported pages keep their react-router-style Link/NavLink API on TanStack Router.
import { Link as TLink, useLocation as useTLocation } from "@tanstack/react-router";

export const Link = ({ to, ...props }) => <TLink to={to} {...props} />;

export const NavLink = ({ to, end, className, children, ...props }) => {
  const { pathname } = useTLocation();
  const isActive = end ? pathname === to : pathname === to || pathname.startsWith(`${to}/`);
  const cls = typeof className === "function" ? className({ isActive }) : className;
  return (
    <TLink to={to} className={cls} aria-current={isActive ? "page" : undefined} {...props}>
      {typeof children === "function" ? children({ isActive }) : children}
    </TLink>
  );
};

export const useLocation = () => {
  const { pathname } = useTLocation();
  return { pathname };
};
