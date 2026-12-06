import { NavigateFunction } from "react-router-dom";

let navigateFn: NavigateFunction | null = null;

export const setNavigate = (fn: NavigateFunction) => {
  navigateFn = fn;
};

export const navigate = (path: string, options?: object) => {
  navigateFn?.(path, options);
};
