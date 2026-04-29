import { useRouter } from "./miniRouter";

export default function Route({ path, element }) {
  const { path: currentPath } = useRouter();

  return currentPath === path ? element : null;
}