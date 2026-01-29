import { useEffect, useState } from "react";
import Stack from "../services/contentstack";

const LandingPage = () => {
  const [page, setPage] = useState(null);

  const fetchLandingPage = async () => {
    try {
      const Query = Stack.ContentType("landing_page")
        .Query()
        .includeReference(["image"]);

      const result = await Query.toJSON().find();
      setPage(result[0][0]);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchLandingPage();
  }, []);

  if (!page) return <p>Loading...</p>;
  console.log("ENTRY:", page);
  return (
    <section>
      <h1>{page.title}</h1>

      {page.description && (
        <div dangerouslySetInnerHTML={{ __html: page.description }} />
      )}

      {page.image?.url && (
        <img
          src={page.image.url}
          alt={page.image.title}
          style={{ maxWidth: "100%" }}
        />
      )}
    </section>
  );
};

export default LandingPage;
