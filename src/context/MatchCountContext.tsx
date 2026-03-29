import { createContext, useContext, useState, type ReactNode } from "react";

interface MatchCountContextType {
  matchCount: number;
  incrementMatch: () => void;
}

const MatchCountContext = createContext<MatchCountContextType>({
  matchCount: 0,
  incrementMatch: () => {},
});

export function MatchCountProvider({ children }: { children: ReactNode }) {
  const [matchCount, setMatchCount] = useState(0);

  const incrementMatch = () => {
    setMatchCount((previous) => previous + 1);
  };

  return (
    <MatchCountContext.Provider value={{ matchCount, incrementMatch }}>
      {children}
    </MatchCountContext.Provider>
  );
}

export function useMatchCount() {
  return useContext(MatchCountContext);
}
