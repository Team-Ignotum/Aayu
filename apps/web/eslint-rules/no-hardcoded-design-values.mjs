const HEX_COLOR_PATTERN = /#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b/i;

const RGB_COLOR_PATTERN = /\b(?:rgb|rgba|hsl|hsla)\s*\(/i;

const TAILWIND_COLOR_PATTERN =
  /\b(?:bg|text|border|ring|outline|fill|stroke)-(?:red|blue|green|yellow|orange|purple|violet|pink|indigo|cyan|teal|emerald|lime|amber|rose|slate|gray|zinc|neutral|stone)-\d{2,3}\b/i;

const FONT_PATTERN = /font-\[(?:family-name:)?|font-family\s*:/i;

const ALTERNATIVE_FONT_PATTERN =
  /\b(?:Arial|Helvetica|Verdana|Georgia|Tahoma|Roboto|Poppins|Montserrat)\b/i;

function inspectValue(value) {
  if (typeof value !== "string") return null;

  if (
    HEX_COLOR_PATTERN.test(value) ||
    RGB_COLOR_PATTERN.test(value) ||
    TAILWIND_COLOR_PATTERN.test(value)
  ) {
    return "color";
  }

  if (FONT_PATTERN.test(value) || ALTERNATIVE_FONT_PATTERN.test(value)) {
    return "font";
  }

  return null;
}

const noHardcodedDesignValues = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Enforce centralized Aayu design tokens for colors and typography.",
    },
    messages: {
      color:
        "Avoid hardcoded colors. Use approved Aayu design-system color tokens.",
      font: "Avoid custom font definitions. Use the approved Aayu typography tokens.",
    },
    schema: [],
  },

  create(context) {
    function check(node, value) {
      const violation = inspectValue(value);

      if (violation) {
        context.report({
          node,
          messageId: violation,
        });
      }
    }

    return {
      Literal(node) {
        check(node, node.value);
      },

      TemplateElement(node) {
        check(node, node.value.cooked);
      },
    };
  },
};

export default noHardcodedDesignValues;
