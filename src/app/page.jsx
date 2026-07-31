"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const Page = () => {
  const { push } = useRouter();
  return <Button onClick={() => push("/users")}>Admin table</Button>;
};

export default Page;
