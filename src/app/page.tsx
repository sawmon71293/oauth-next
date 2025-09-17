import { getUserSession } from "@/lib/session";

export default async function Home() {
  const user = await getUserSession();
  return <main className="">Hello {JSON.stringify(user)}</main>;
}
