
export type PageProps = {
  params: Promise<{ [key: string]: any }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
};
