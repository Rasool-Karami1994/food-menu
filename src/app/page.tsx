import MenuShell from "@/components/MenuShell";
import { menu } from "./data/menu";

export const dynamic = "force-static";

export default function Page() {
  return <MenuShell menu={menu} />;
}
