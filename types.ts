
export type TabId = 'Home' | 'About' | 'Resume';

export interface NavItem {
  id: TabId;
  label: string;
}

export interface Task {
  id: string;
  title: string;
  date: string;
  project: string;
  status: 'Open' | 'Merged';
  changes: {
    add: number;
    del: number;
  };
}
