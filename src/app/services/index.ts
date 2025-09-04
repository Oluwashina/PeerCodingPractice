import { User } from "../types/user";

export async function fetchUsers(page: number, perPage: number): Promise<{
  data: User[];
  total_pages: number;
}> {
  const res = await fetch(`https://reqres.in/api/users?page=${page}&per_page=${perPage}`, {
    method: "GET",
    headers: {
      "x-api-key": "reqres-free-v1",
    },
  });
  const data = await res.json();
  return {
    data: data.data || [],
    total_pages: data.total_pages || 1,
  };
}