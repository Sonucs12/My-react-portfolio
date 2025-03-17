import { Helmet } from "react-helmet-async";

const SEO = ({
  title = "Sonu Kumar - Frontend Developer Portfolio",
  description = "Frontend Developer with 2 years of experience in React, Tailwind CSS, and JavaScript. Explore my projects and skills.",
  image = "https://onlysonu-portfolio.netlify.app/portfolio_react.png",
  url = "https://onlysonu-portfolio.netlify.app/",
}) => {
  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content="Frontend Developer, React, JavaScript, Tailwind CSS, Web Developer, Portfolio, Hiring" />
      <meta name="author" content="Sonu Kumar" />
      <meta name="robots" content="index, follow" />

      {/* Open Graph / Facebook */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Sonu Kumar Portfolio" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:site" content="@Sonu96657119" />

      {/* JSON-LD Structured Data for Google */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Sonu Kumar",
          "jobTitle": "Frontend Developer",
          "url": url,
          "sameAs": [
            "https://github.com/Sonucs12",
            "https://www.linkedin.com/in/sonu-kumar-15b6b3239/",
            "https://x.com/Sonu96657119"
          ]
        })}
      </script>
    </Helmet>
  );
};

export default SEO;
