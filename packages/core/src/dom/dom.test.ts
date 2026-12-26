import { focusOrReport } from "./dom";

describe("focusOrReport", () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  it.each(["checkbox", "radio"])(
    "scrolls an invalid %s into view if the browser ignores focus",
    (type) => {
      const input = document.createElement("input");
      input.type = type;
      input.focus = vi.fn();
      input.scrollIntoView = vi.fn();
      document.body.append(input);

      focusOrReport([input]);

      expect(input.focus).toHaveBeenCalledOnce();
      expect(input.scrollIntoView).toHaveBeenCalledWith({ block: "nearest" });
    },
  );

  it("leaves scrolling to the browser when focus succeeds", () => {
    const input = document.createElement("input");
    input.type = "checkbox";
    input.scrollIntoView = vi.fn();
    document.body.append(input);

    focusOrReport([input]);

    expect(document.activeElement).toBe(input);
    expect(input.scrollIntoView).not.toHaveBeenCalled();
  });
});

it("reports native errors before scrolling an unfocused radio", () => {
  const radio = document.createElement("input");
  radio.type = "radio";
  radio.required = true;
  radio.reportValidity = vi.fn(() => false);
  radio.scrollIntoView = vi.fn();

  focusOrReport([radio]);

  expect(radio.reportValidity).toHaveBeenCalledOnce();
  expect(radio.scrollIntoView).toHaveBeenCalledWith({ block: "nearest" });
});
