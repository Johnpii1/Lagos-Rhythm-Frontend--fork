
import NavBar from "@/components/navbar/NavBar";


export default function WebsiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main>
        <NavBar/>
        {children}</main>
       
    </>
  );
}
