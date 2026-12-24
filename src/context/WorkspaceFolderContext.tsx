import React, { createContext, useContext } from 'react';

export type SubFolderCreateMode = 'copy' | 'blank';

interface WorkspaceFolderContextValue {
  onAddSubFolder?: (parentId: string, mode: SubFolderCreateMode) => void | Promise<void>;
}

const WorkspaceFolderContext = createContext<WorkspaceFolderContextValue>({});

export const WorkspaceFolderProvider: React.FC<{
  value: WorkspaceFolderContextValue;
  children: React.ReactNode;
}> = ({ value, children }) => (
  <WorkspaceFolderContext.Provider value={value}>
    {children}
  </WorkspaceFolderContext.Provider>
);

export const useWorkspaceFolderContext = () => useContext(WorkspaceFolderContext);
