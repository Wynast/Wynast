import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import { InputPathToUrlTransformPlugin } from "@11ty/eleventy";
import { HtmlBasePlugin } from "@11ty/eleventy";
import markdownIt from "markdown-it";
import markdownItAttrs from "markdown-it-attrs";
import { imageSize } from "image-size";
import markdownItImageFigures from "markdown-it-image-figures";

export default function(eleventyConfig) {
	const md = markdownIt({ html: true }).use(markdownItAttrs);
	//image plugin below
	eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
  widths: [400, 600, 800, 1000, 1200,], // "auto" for original i think
  formats: ["avif", "webp", "jpeg"],
  htmlOptions: {
    imgAttributes: {
      loading: "lazy",
      decoding: "async",
      sizes: "(max-width: 800px) 100vw, 800px",
    },
  },
});
	//markdownit below
	
	const mdLib = markdownIt({
		html: true,
		breaks: true,
		linkify: true,
	})
		.use(markdownItImageFigures, {
			figcaption: true, //"..." as the caption inside location image
			lazy: true,
			async: true,
		})
	.use(markdownItAttrs);
	eleventyConfig.setLibrary("md", mdLib);
	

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
