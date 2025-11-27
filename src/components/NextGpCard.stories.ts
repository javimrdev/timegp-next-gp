import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import "../components/NextGpCard";


// Import the template HTML to make it available in the DOM
const templateHtml = `
<template id="next-gp-card-template">
  <style>
    :host {
      display: block;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }

    .next-gp-info {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border-radius: 16px;
      padding: 2rem;
      margin-bottom: 2rem;
      border: 1px solid rgba(255, 255, 255, 0.2);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 2rem;
      color: #e6e6e6;
    }

    @media (max-width: 1024px) {
      .next-gp-info {
        flex-direction: column;
        align-items: stretch;
      }
    }

    .gp-details {
      flex: 1;
    }

    .gp-name {
      font-size: 1.8rem;
      margin: 0 0 1rem 0;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .gp-location {
      font-size: 1.2rem;
      opacity: 0.8;
      margin: 0 0 1.5rem 0;
    }

    .gp-dates {
      font-size: 1.1rem;
      opacity: 0.9;
      margin: 0;
    }

    /* Counter Styles */
    .counter-container {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 1rem;
      justify-content: center;
      color: white;
      font-size: 1.5rem;
      font-variant-numeric: tabular-nums;
    }

    .counter-item {
      white-space: nowrap;
      margin: 0;
    }

    .label-short {
      display: none;
    }

    @media (max-width: 768px) {
      .counter-container {
        font-size: 1rem;
        gap: 0.5rem;
        flex-wrap: wrap;
      }

      .label-full {
        display: none;
      }

      .label-short {
        display: inline;
      }
    }
  </style>

  <div class="next-gp-info">
    <div class="gp-details">
      <h2 class="gp-name">
        <span class="flag"></span>
        <span class="gp-name-text"></span>
      </h2>
      <p class="gp-location"></p>
      <p class="gp-dates"></p>
    </div>
    <div class="counter-container">
      <p class="counter-item days">
        <span class="days-value">0</span>
        <span class="label-full days-label-full"></span>
        <span class="label-short days-label-short"></span>
      </p>
      <p class="counter-item hours">
        <span class="hours-value">0</span>
        <span class="label-full hours-label-full"></span>
        <span class="label-short hours-label-short"></span>
      </p>
      <p class="counter-item minutes">
        <span class="minutes-value">0</span>
        <span class="label-full minutes-label-full"></span>
        <span class="label-short minutes-label-short"></span>
      </p>
      <p class="counter-item seconds">
        <span class="seconds-value">0</span>
        <span class="label-full seconds-label-full"></span>
        <span class="label-short seconds-label-short"></span>
      </p>
    </div>
  </div>
</template>
`;

// Inject the template into the document
if (typeof document !== "undefined" && !document.getElementById("next-gp-card-template")) {
    const div = document.createElement("div");
    div.innerHTML = templateHtml;
    document.body.appendChild(div);
}

const meta: Meta = {
    title: "Components/NextGpCard",
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
        backgrounds: {
            default: "dark",
            values: [
                { name: "dark", value: "#1a1a1a" },
                { name: "light", value: "#ffffff" },
            ],
        },
    },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
    render: () => html`<next-gp-card></next-gp-card>`,
};

export const WithCustomBackground: Story = {
    render: () => html`
    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 2rem; border-radius: 8px;">
      <next-gp-card></next-gp-card>
    </div>
  `,
    parameters: {
        backgrounds: { disable: true },
    },
};

export const Responsive: Story = {
    render: () => html`
    <div style="max-width: 600px;">
      <next-gp-card></next-gp-card>
    </div>
  `,
    parameters: {
        viewport: {
            defaultViewport: "mobile1",
        },
    },
};
