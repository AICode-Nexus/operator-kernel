export interface Task {
  id: string;
  input: {
    goal: string;
    [key: string]: unknown;
  };
}
