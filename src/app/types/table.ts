import { User } from "./user";
export type TablesProps = {
  users: User[];
  loading: boolean;
  hasMore: boolean;
  onDelete: (id: number) => void;
  containerRef: React.RefObject<HTMLDivElement | null>;
};