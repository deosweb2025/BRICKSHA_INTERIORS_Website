import React from "react";
import Container from "../components/common/Container";
import Button from "../components/common/Button";
import SEO from "../components/common/SEO";

const NotFound = () => {
  return (
    <>
      <SEO title="Page Not Found" canonicalPath="/404" />
      <section className="min-h-[75vh] flex items-center justify-center pt-28 pb-20 bg-[#F7F4EF]">
        <Container className="text-center max-w-xl space-y-6">
          <span className="text-xs uppercase tracking-[0.26em] font-semibold text-[#A65D3B]">
            Error 404
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl font-medium text-[#16261E]">
            Space Not Found
          </h1>
          <p className="text-sm sm:text-base text-[#615D56] leading-relaxed">
            The page you are looking for may have been moved or does not exist. Let us guide you back to our studio showcase.
          </p>
          <div className="pt-2">
            <Button to="/" variant="primary" icon>
              Return Home
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
};

export default NotFound;
