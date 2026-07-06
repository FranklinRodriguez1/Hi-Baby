import Image from "next/image";
import ShopComponents from "./src/views/shop/ShopComponents";

export default function Home() {
  return (
    <div className="w-screen h-screen flex items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ShopComponents />
    </div>
  );
}
