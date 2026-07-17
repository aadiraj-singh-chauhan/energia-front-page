import Banner from "./homePage/components/banner";
import Commitment from "./homePage/components/commitment";
import Impact from "./homePage/components/impact";
import Offerings from "./homePage/components/offerings";
import Success from "./homePage/components/success";
import Clientale from "./homePage/components/clientale";
import OldUncle from "./homePage/components/oldUncle";
import Footer from "./homePage/components/footer";

export default async function Home() {
  const response = await fetch(process.env.WORDPRESS_PAGE_API_URL, {
    next: { revalidate: 60 },
  });

  if (!response.ok) throw new Error("Could not load WordPress page");

  const page = await response.json();

  console.log(page.acf);

  return (
    <>
      <Banner data={page.acf} />
      <Commitment data={page.acf} />
      <Offerings data={page.acf} />
      <Impact data={page.acf} />
      <Success data={page.acf} />
      <Clientale data={page.acf} />
      <OldUncle data={page.acf} />
      <Footer />
    </>
  );
}