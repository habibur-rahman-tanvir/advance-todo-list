import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const AppContext = ({ children }: Props) => {
  return <>{children}</>;
};

export default AppContext;
