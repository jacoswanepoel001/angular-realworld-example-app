export interface Errors {
  errors?: { [key: string]: string };
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
}
