import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import { InputPathToUrlTransformPlugin } from "@11ty/eleventy";
import { HtmlBasePlugin } from "@11ty/eleventy";

export default function(eleventyConfig) {
	//image plugin below
	eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
  widths: [400, 800, "auto"], // auto for original i think
  formats: ["avif", "webp", "jpeg"],
  htmlOptions: {
    imgAttributes: {
      loading: "lazy",
      decoding: "async",
      sizes: "(max-width: 800px) 100vw, 800px",
    },
  },
});
	//css below
	eleventyConfig.addPassthroughCopy("src/css");
	//url plugin below
	eleventyConfig.addPlugin(InputPathToUrlTransformPlugin);
	//idek
	// css i think??? below
	eleventyConfig.addWatchTarget("src/css");
	//idk liquid stuff??? below
	eleventyConfig.addLiquidFilter("safe", (value) => value);
	eleventyConfig.addPlugin(HtmlBasePlugin);

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",

    },
    templateFormats: ["html", "liquid", "md", "njk"],
    htmlTemplateEngine: "liquid",
    markdownTemplateEngine: "liquid",
    dataTemplateEngine: "liquid",
	pathPrefix: "/"
	
};
};
