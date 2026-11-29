import type { ComponentProps } from "react";
function LogoMark(props: ComponentProps<"svg">) {
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M8 31 32 9 56 31M15 28v27h34V28M26 55V38h12v17"/><path d="M32 20v6m-3-3h6"/></svg>;
}
export default LogoMark;
