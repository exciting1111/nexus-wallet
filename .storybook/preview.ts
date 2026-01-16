import type { Preview } from "@storybook/react";
import "../client/src/index.css"; // Import global styles with Tailwind

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "dark",
      values: [
        {
          name: "dark",
          value: "#09090B",
        },
        {
          name: "light",
          value: "#FFFFFF",
        },
      ],
    },
    a11y: {
      test: "todo",
    },
  },
  tags: ["autodocs"],
};

export default preview;
