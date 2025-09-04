import { Suspense } from "react";
import { fetchUsers } from "./services";
import { ClientTable } from "./components/ClientTable";


export default async function Home() {
 const page = 1;
  const perPage = 6;
  const data = await fetchUsers(page, perPage);

  return (
   <Suspense fallback={<div>Loading...</div>}>
      <ClientTable
        initialUsers={data.data}
        initialTotalPages={data.total_pages}
        perPage={perPage}
      />
    </Suspense>
  );
}
