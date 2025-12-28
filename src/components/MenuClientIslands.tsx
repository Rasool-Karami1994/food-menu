"use client";

import dynamic from "next/dynamic";

const ScrollSpy = dynamic(() => import("./ScrollSpy.client"), { ssr: false });
const ScrollToTop = dynamic(() => import("./ScrollToTop.client"), {
  ssr: false,
});
const MenuTabs = dynamic(() => import("./MenuTabs.client"), { ssr: false });

type Cat = { id: string; title: string; emoji?: string };

export default function MenuClientIslands(
  props: { mode: "tabs"; categories: Cat[] } | { mode: "helpers" }
) {
  if (props.mode === "tabs") {
    return <MenuTabs categories={props.categories} />;
  }

  return (
    <>
      <ScrollSpy />
      <ScrollToTop />
    </>
  );
}
